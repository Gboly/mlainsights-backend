import mailTransporter from "../utils/mailer.js";

export const sendBookingInfo = async (req, res) => {
  const { name, email, eventType, eventDate, organization, message } = req.body;

  if (!name || !email || !eventType) {
    return res.status(400).json({ error: "Required fields missing" });
  }

  try {
    await mailTransporter.sendMail({
      from: process.env.ZOHO_EMAIL,
      to: process.env.RECEIVER_EMAIL,
      subject: `New Booking Request from ${name}`,
      html: `
        <h2>New Booking Request</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Organization:</strong> ${organization}</p>
        <p><strong>Event Type:</strong> ${eventType}</p>
        <p><strong>Event Date:</strong> ${eventDate}</p>
        <p><strong>Message:</strong><br>${message}</p>
      `,
    });

    console.log("sent.");
    
    res.json({ success: true, message: "Booking sent successfully" });
  } catch (error) {
    console.log("Email Error:", error);
    res.status(500).json({ error: "Failed to send booking" });
  }
};
