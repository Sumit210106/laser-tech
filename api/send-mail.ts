import nodemailer from "nodemailer";
import { VercelRequest, VercelResponse } from "@vercel/node";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST")
    return res.status(405).json({ message: "Method not allowed" });

  try {
    const body =
      typeof req.body === "string" ? JSON.parse(req.body) : req.body;

    const {
      name,
      company,
      email,
      phone,
      message,
      productName,
      categoryName,
    } = body;

    const formType =
      productName || categoryName
        ? "Product Enquiry Form"
        : "General Quote Form";

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const subject = `[Laser Technologies] ${formType} - ${name}`;

    const html = `
      <div style="font-family:Arial;background:#f6f6f6;padding:30px">
        <div style="max-width:650px;margin:auto;background:#fff;border-top:6px solid #f31524">
          <div style="padding:25px 30px;border-bottom:1px solid #eee">
            <h2 style="margin:0;color:#111">Laser Technologies</h2>
            <p style="margin:5px 0 0;color:#999;font-size:13px">${formType}</p>
          </div>

          <div style="padding:30px">
            ${row("Name", name)}
            ${row("Company", company || "—")}
            ${row("Email", email)}
            ${row("Phone", phone)}
            ${productName ? row("Product", productName) : ""}
            ${categoryName ? row("Category", categoryName) : ""}

            ${
              message
                ? `<div style="margin-top:20px;padding:15px;background:#fafafa;border-left:3px solid #f31524">${message}</div>`
                : ""
            }
          </div>

          <div style="background:#111;color:#fff;padding:15px;font-size:12px">
            Website lead submitted via ${formType}
          </div>
        </div>
      </div>
    `;

    // ⭐ ADMIN EMAIL
    await transporter.sendMail({
      from: `"Laser Technologies" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      replyTo: email,
      subject,
      html,
    });

    // ⭐ AUTO REPLY EMAIL TO USER
    await transporter.sendMail({
      from: `"Laser Technologies" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "We received your enquiry",
      html: `
        <div style="font-family:Arial;padding:30px;background:#f6f6f6">
          <div style="max-width:600px;margin:auto;background:#fff;border-top:5px solid #f31524;padding:30px">
            <h2 style="color:#111">Thank you ${name}</h2>
            <p style="color:#444">
              We have received your enquiry. Our team will contact you within 24 hours.
            </p>
            <p style="margin-top:20px;color:#888;font-size:13px">
              Laser Technologies Team
            </p>
          </div>
        </div>
      `,
    });

    return res.status(200).json({ success: true });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Email failed" });
  }
}

function row(label: string, value: string) {
  return `
    <div style="display:flex;margin:8px 0">
      <div style="width:130px;color:#777;font-size:13px">${label}</div>
      <div style="color:#111;font-weight:500">${value}</div>
    </div>
  `;
}