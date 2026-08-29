import { transporter } from "../utils/mailer.js";
import dotenv from "dotenv";
dotenv.config();

export const sendContactMessage = async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "All fields are required" });
  }

  // basic email format check
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: "Invalid email address" });
  }

  try {
    await transporter.sendMail({
      from: `"Website Contact Form" <${process.env.ZOHO_EMAIL}>`, // must be your own Zoho address
      to: process.env.ZOHO_EMAIL, // where you want to receive it
      replyTo: email, // so you can hit "reply" and respond to the sender directly
      subject: `New contact form message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: `
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, "<br>")}</p>
      `,
    });

    return res.status(200).json({ success: true });
  } catch (err) {
    console.error("Error sending contact email:", err);
    return res.status(500).json({ success: false, error: "Failed to send message" });
  }
};
