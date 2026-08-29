import { transporter } from "../utils/mailer.js";
import dotenv from "dotenv";
dotenv.config();

const SERVICE_LABELS = {
  personalCoaching: "Personal Financial Coaching",
  corporateProgram: "Corporate Financial Wellness Program",
  consulting: "Consulting",
  speaking: "Speaking Session",
  workshop: "Workshop / Training",
};

export const sendBookingInfo = async (req, res) => {
  const { name, email, organization, serviceType, preferredDate, message } = req.body;

  if (!name || !email || !serviceType || !message) {
    return res.status(400).json({ error: "Please fill in all required fields." });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: "Invalid email address" });
  }

  const serviceLabel = SERVICE_LABELS[serviceType] || serviceType;

  try {
    await transporter.sendMail({
      from: `"Book Monsurat" <${process.env.ZOHO_EMAIL}>`,
      to: [process.env.ZOHO_DELIVERY, process.env.ZOHO_EMAIL], // send to both the main email and the delivery email
      replyTo: email,
      subject: `New booking request: ${serviceLabel} — ${name}`,
      text: `
Name: ${name}
Email: ${email}
Organization: ${organization || "—"}
Service Type: ${serviceLabel}
Preferred Date: ${preferredDate || "Not specified"}

Message:
${message}
      `.trim(),
      html: `
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Organization:</strong> ${organization || "—"}</p>
        <p><strong>Service Type:</strong> ${serviceLabel}</p>
        <p><strong>Preferred Date:</strong> ${preferredDate || "Not specified"}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, "<br>")}</p>
      `,
    });

    return res.status(200).json({ success: true });
  } catch (err) {
    console.error("Error sending booking email:", err);
    return res.status(500).json({ success: false, error: "Failed to send your request. Please try again." });
  }
};