import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

const recipients = [
  "singh.lovepreet88@gmail.com",
  'akashdalla406@gmail.com',
  'akashdalla407@gmail.com',
  'akashdalla408@gmail.com',
  'info@punjabtech.online',
  'admin@punjabtech.online',
  'career@punjabtech.online',
]

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
})

export async function POST(request: NextRequest) {
  try {
    const { name, email, phone, message } = await request.json()
    if (!name || !email || !phone || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const mailOptions = {
      from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
      to: recipients,
      subject: `New Contact Message from ${name}`,
      html: `
        <h2>New Contact Message</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Message:</strong> ${message}</p>
      `,
    }

    await transporter.sendMail(mailOptions)

    // Send confirmation email to sender
    const confirmationOptions = {
      from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
      to: email,
      subject: `Thank you for contacting Punjab Tech!`,
      html: `
        <h2>Thank you for reaching out, ${name}!</h2>
        <p>We have received your message and our team will get back to you soon.</p>
        <p><strong>Your Details:</strong></p>
        <ul>
          <li><strong>Name:</strong> ${name}</li>
          <li><strong>Email:</strong> ${email}</li>
          <li><strong>Phone:</strong> ${phone}</li>
        </ul>
        <p>If you have any urgent queries, feel free to call us directly.</p>
        <p>Best regards,<br/>Punjab Tech Team</p>
      `,
    }
    await transporter.sendMail(confirmationOptions)

    return NextResponse.json({ success: true, message: 'Message sent successfully!' })
  } catch (error) {
    console.error('Contact email error:', error)
    return NextResponse.json({ error: 'Failed to send message' }, { status: 500 })
  }
}
