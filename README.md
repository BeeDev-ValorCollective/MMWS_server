# mmws-server

## This backend supports the nodemailer system used by the 'Contact Us' form on the Metal Man Welding Services frontend app.

---

### Flow Summary:

1. The client sends a POST request to `/api/sendContactMail` with:

   - `userName`
   - `contact`
   - `message`
   - `subject`

2. The route defined in `routes/contact.routes.js` delegates the request to the controller in `controllers/contact.controller.js`.

3. The controller:

   - Validates incoming data.
   - Uses Nodemailer (configured in `services/mailer.js`) to send emails.
   - Formats the message with `mailer/contactEmail.js`.
   - Sends the email to both the admin and the user (confirmation).

4. The server responds with success or error messages depending on the send status.
