import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

export const transporter = nodemailer.createTransport({
  host: "smtp.zoho.com", // use smtp.zoho.eu or smtp.zoho.in if your account is on those regions
  port: 465,
  secure: true, // true for port 465, false for port 587
  auth: {
    user: process.env.ZOHO_EMAIL,       // e.g. contact@yourdomain.com
    pass: process.env.ZOHO_APP_PASSWORD, // app-specific password, NOT your login password
  },
});

transporter.verify((err, success) => {
  console.log(err || "Zoho SMTP connection OK");
});