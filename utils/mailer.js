import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

// const mailTransporter = nodemailer.createTransport({
//   host: "smtp.zoho.com",
//   port: 587,
//   secure: true,
//   auth: {
//     user: process.env.ZOHO_EMAIL,
//     pass: process.env.ZOHO_PASSWORD,
//   },
// });

const mailTransporter = nodemailer.createTransport({
  service: "gmail",
  // host: "smtp.gmail.com",
  // port: 587,
  // secure: false,
  auth: {
    user: process.env.GMAIL_EMAIL,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

export default mailTransporter;
