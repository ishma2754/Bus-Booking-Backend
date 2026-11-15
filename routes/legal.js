import express from "express";

const router = express.Router();

const page = (title, body) => `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${title}</title>
  <style>
    body { font-family: Georgia, serif; line-height: 1.5; margin: 0; color: #111827; background: #fff; }
    main { max-width: 40rem; margin: 0 auto; padding: 2rem 1.25rem 3rem; }
    h1 { font-size: 1.75rem; margin-bottom: 0.25rem; }
    h2 { font-size: 1.15rem; margin-top: 1.75rem; }
    p, li { font-size: 1rem; }
    a { color: #9a3412; }
    .updated { color: #4b5563; }
  </style>
</head>
<body>
  <main>
    <h1>${title}</h1>
    <p class="updated">Bus Booking. Last updated 15 November 2026.</p>
    ${body}
    <p><a href="/about">About</a> · <a href="/privacy">Privacy Policy</a> · <a href="/terms">Terms</a></p>
  </main>
</body>
</html>`;

router.get("/about", (_req, res) => {
  res.type("html").send(
    page(
      "About",
      `
      <p>Bus Booking is an app for finding buses and reserving a seat.</p>
      <h2>What you can do</h2>
      <ul>
        <li>Search buses by city, date, and bus type.</li>
        <li>See the seat layout and which seats are already booked.</li>
        <li>Book seats with an email account, Google sign-in, or as a guest.</li>
        <li>View the ticket, including the seat numbers and PNR.</li>
      </ul>
      <h2>The service</h2>
      <p>Search results and bookings come from the Bus Booking server. A booking is saved to the account or guest session that confirmed it.</p>
      `
    )
  );
});

router.get("/privacy", (_req, res) => {
  res.type("html").send(
    page(
      "Privacy Policy",
      `
      <p>This policy explains what the Bus Booking app stores when you create an account, continue as a guest, or book a seat.</p>
      <h2>Information we store</h2>
      <ul>
        <li>Account name and email, if you register or sign in with email.</li>
        <li>A password hash, if you create a password. We do not store the password itself.</li>
        <li>Google account id, name, email, and profile photo, if you sign in with Google.</li>
        <li>A guest record with the name Guest, if you continue as a guest. The app does not ask you for an email.</li>
        <li>Bookings: journey date, seat numbers, fare, booking time, ticket status, and PNR. Each booking is saved to your account or guest record.</li>
        <li>A session token so you can stay signed in.</li>
      </ul>
      <h2>How we use it</h2>
      <p>We use this information to sign you in, show your account, and keep your bookings. We do not sell it.</p>
      <h2>How long we keep it</h2>
      <p>Account and booking records stay on the server until they are deleted. Signing out removes the session token from the app. The account and its bookings remain stored.</p>
      <h2>Contact</h2>
      <p>Questions about this policy can be sent to the email address shown on the Bus Booking Play Store listing.</p>
      `
    )
  );
});

router.get("/terms", (_req, res) => {
  res.type("html").send(
    page(
      "Terms",
      `
      <p>These terms apply when you use the Bus Booking app to look up buses and book seats.</p>
      <h2>Using the app</h2>
      <p>You can search for buses without an account. Booking a seat requires an account, including a guest account. You are responsible for checking the journey, date, and seat numbers before you confirm a booking.</p>
      <h2>Bookings</h2>
      <p>A confirmed booking stores the seats and fare shown in the app at that time. Seat availability can change if those seats were already booked.</p>
      <h2>Accounts</h2>
      <p>Keep your password private. A guest booking is tied to that guest record on this device's session. Signing out or clearing the app can remove access to that guest session.</p>
      <h2>Changes</h2>
      <p>We may update these terms by changing this page. The date at the top shows the latest version.</p>
      `
    )
  );
});

export default router;
