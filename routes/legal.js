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
    <p class="updated">Journey Miles. Last updated 16 November 2026.</p>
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
      <p>Journey Miles is an app for finding buses and reserving a seat.</p>
      <h2>What you can do</h2>
      <ul>
        <li>Search buses by city, date, and bus type.</li>
        <li>See the seat layout and which seats are already booked.</li>
        <li>Book seats with an email account, Google sign-in, or as a guest.</li>
        <li>View the ticket, including the seat numbers and PNR.</li>
      </ul>
      <h2>The service</h2>
      <p>Search results and bookings come from the Journey Miles server. A booking is saved to the account or guest session that confirmed it.</p>
      `
    )
  );
});

router.get("/privacy", (_req, res) => {
  res.type("html").send(
    page(
      "Privacy Policy",
      `
      <p>Journey Miles does not ask you to create an account, and it does not take a username, email, or password.</p>
      <h2>Information we do not collect</h2>
      <ul>
        <li>Your name.</li>
        <li>Your email address.</li>
        <li>A password.</li>
        <li>A Google account, Google id, or profile photo.</li>
      </ul>
      <h2>What the app uses</h2>
      <p>When you search, the app sends the cities, date, and bus type you choose so the server can return matching buses. That search is not saved as a user profile.</p>
      <p>We do not sell personal information. The app does not build an account from your use of it.</p>
      <h2>Contact</h2>
      <p>Questions about this policy can be sent to the email address shown on the Journey Miles Play Store listing.</p>
      `
    )
  );
});

router.get("/terms", (_req, res) => {
  res.type("html").send(
    page(
      "Terms",
      `
      <p>These terms apply when you use the Journey Miles app to look up buses and book seats.</p>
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
