import crypto from "crypto";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { OAuth2Client } from "google-auth-library";
import User from "../models/user.js";

const publicUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.isGuest ? null : user.email,
  phone: user.phone || null,
  user_photo: user.user_photo || null,
  isGuest: Boolean(user.isGuest),
});

const hashToken = (token) =>
  crypto.createHash("sha256").update(token).digest("hex");

const signAccessToken = (userId) =>
  jwt.sign({ userId }, process.env.ACCESS_TOKEN_SECRET, {
    expiresIn: process.env.ACCESS_TOKEN_EXPIRY || "15m",
  });

const issueSession = async (res, user, isNewUser = false) => {
  const accessToken = signAccessToken(user._id);
  const refreshToken = jwt.sign(
    { userId: user._id },
    process.env.REFRESH_TOKEN_SECRET,
    { expiresIn: process.env.REFRESH_TOKEN_EXPIRY || "30d" }
  );

  user.refreshTokenHash = hashToken(refreshToken);
  user.updatedAt = new Date();
  await user.save();

  return res.status(200).json({
    user: publicUser(user),
    accessToken,
    refreshToken,
    isNewUser,
  });
};

const normalizeEmail = (email) => String(email || "").trim().toLowerCase();

export const register = async (req, res) => {
  const name = String(req.body?.name || "").trim();
  const email = normalizeEmail(req.body?.email);
  const password = String(req.body?.password || "");

  if (!name || !email || !password) {
    return res.status(400).json({ error: "Name, email, and password are required." });
  }
  if (password.length < 8) {
    return res.status(400).json({ error: "Password must be at least 8 characters." });
  }

  const existing = await User.findOne({ email });
  if (existing) {
    return res.status(409).json({ error: "An account with this email already exists." });
  }

  const user = await User.create({
    name,
    email,
    password: await bcrypt.hash(password, 10),
  });

  return issueSession(res, user, true);
};

export const continueAsGuest = async (_req, res) => {
  const id = crypto.randomBytes(6).toString("hex");
  const user = await User.create({
    name: "Guest",
    email: `guest-${id}@guest.local`,
    isGuest: true,
  });

  return issueSession(res, user, true);
};

export const login = async (req, res) => {
  const email = normalizeEmail(req.body?.email);
  const password = String(req.body?.password || "");

  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required." });
  }

  const user = await User.findOne({ email }).select("+password");
  const matches =
    user?.password && (await bcrypt.compare(password, user.password));

  if (!matches) {
    return res.status(401).json({ error: "Invalid email or password." });
  }

  return issueSession(res, user, false);
};

export const googleAuth = async (req, res) => {
  const { id_token: idToken } = req.body || {};
  if (!idToken) {
    return res.status(400).json({ error: "id_token is required." });
  }
  if (!process.env.GOOGLE_CLIENT_ID) {
    return res.status(500).json({ error: "Google sign-in is not configured." });
  }

  try {
    const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
    const ticket = await client.verifyIdToken({
      idToken,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    const payload = ticket.getPayload();
    const email = normalizeEmail(payload?.email);

    if (!payload?.email_verified || !email) {
      return res.status(400).json({ error: "Email not verified by Google." });
    }

    let user = await User.findOne({ email });
    let isNewUser = false;

    if (!user) {
      isNewUser = true;
      user = new User({
        google_id: payload.sub,
        email,
        name: payload.name,
        user_photo: payload.picture,
      });
      await user.save();
    } else if (!user.google_id) {
      user.google_id = payload.sub;
      user.user_photo = user.user_photo || payload.picture;
      user.name = user.name || payload.name;
      await user.save();
    }

    return issueSession(res, user, isNewUser);
  } catch (error) {
    console.error("Google login error:", error);
    return res.status(401).json({ error: "Failed to authenticate with Google." });
  }
};

export const refresh = async (req, res) => {
  const refreshToken = req.body?.refreshToken;
  if (!refreshToken) {
    return res.status(401).json({ error: "No refresh token provided." });
  }

  try {
    const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);
    const user = await User.findById(decoded.userId).select("+refreshTokenHash");

    if (!user || user.refreshTokenHash !== hashToken(refreshToken)) {
      return res.status(401).json({ error: "Session expired." });
    }

    return issueSession(res, user, false);
  } catch (error) {
    return res.status(401).json({ error: "Session expired." });
  }
};

export const logout = async (req, res) => {
  const refreshToken = req.body?.refreshToken;
  if (refreshToken) {
    try {
      const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);
      await User.updateOne(
        { _id: decoded.userId, refreshTokenHash: hashToken(refreshToken) },
        { $unset: { refreshTokenHash: 1 }, updatedAt: new Date() }
      );
    } catch {
      // An expired token can still be dropped by the app.
    }
  }

  return res.status(200).json({ success: true });
};

export const me = async (req, res) => {
  const user = await User.findById(req.userId);
  if (!user) {
    return res.status(401).json({ error: "Session expired." });
  }
  return res.status(200).json({ user: publicUser(user) });
};
