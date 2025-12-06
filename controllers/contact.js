import { Resend } from "resend";
import mailTransporter from "../utils/mailer.js";
import dotenv from "dotenv";
dotenv.config();

//const resend = new Resend(process.env.RESEND_API_KEY);

export const sendContactMessage = async (req, res) => {
  const { name, email, message } = req.body;
  console.log(name);
  
  if (!name || !email || !message) {
    return res.status(400).json({ error: "All fields are required" });
  }

  try {

    await mailTransporter.sendMail({
      from: '"Amittcsl Dev" <dev@amittcsl.com>',
      to: "dev@amittcsl.com",
      subject: `New Contact Message from ${name}`,
      html: `
        <h2>New Contact Message</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong><br>${message}</p>
      `,
    });

    // await resend.emails.send({
    //   from: "Acme <onboarding@resend.dev>",
    //   to: "dev@amittcsl.com",
    //   subject: "New Contact Message",
    //   html: `
    //      <h2>New Contact Message</h2>
    //      <p><strong>Name:</strong> ${name}</p>
    //      <p><strong>Email:</strong> ${email}</p>
    //      <p><strong>Message:</strong><br>${message}</p>
    //    `,
    // });

    console.log("sent.");
    
    res.json({ success: true, message: "Message sent successfully" });
  } catch (error) {
    console.log("Email Error:", error);
    res.status(500).json({ error: "Failed to send message" });
  }
};
