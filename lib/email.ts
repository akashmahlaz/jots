import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
})

export const sendProjectNotification = async (projectData: any) => {
  const teamEmails = process.env.TEAM_EMAILS?.split(',') || []
  
  const emailTemplate = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>New Project Submission</title>
      <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; margin: 0; padding: 0; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 12px 12px 0 0; }
        .content { background: #ffffff; padding: 30px; border-radius: 0 0 12px 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
        .info-row { display: flex; margin-bottom: 15px; padding: 10px; background: #f8f9fa; border-radius: 6px; }
        .info-label { font-weight: 600; color: #495057; min-width: 120px; }
        .info-value { color: #212529; flex: 1; }
        .services { display: flex; flex-wrap: wrap; gap: 8px; }
        .service-tag { background: #e9ecef; padding: 4px 12px; border-radius: 20px; font-size: 14px; }
        .cta { text-align: center; margin: 30px 0; }
        .btn { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block; font-weight: 600; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🚀 New Project Submission</h1>
          <p>A new client has submitted a project request</p>
        </div>
        <div class="content">
          <div class="info-row">
            <div class="info-label">Client Name:</div>
            <div class="info-value"><strong>${projectData.name}</strong></div>
          </div>
          <div class="info-row">
            <div class="info-label">Email:</div>
            <div class="info-value">${projectData.email}</div>
          </div>
          <div class="info-row">
            <div class="info-label">Phone:</div>
            <div class="info-value">${projectData.phone || 'Not provided'}</div>
          </div>
          <div class="info-row">
            <div class="info-label">Company:</div>
            <div class="info-value">${projectData.company || 'Not provided'}</div>
          </div>
          <div class="info-row">
            <div class="info-label">Project Type:</div>
            <div class="info-value"><strong>${projectData.projectType}</strong></div>
          </div>
          <div class="info-row">
            <div class="info-label">Services:</div>
            <div class="info-value">
              <div class="services">
                ${projectData.services?.map((service: string) => `<span class="service-tag">${service}</span>`).join('') || ''}
              </div>
            </div>
          </div>
          <div class="info-row">
            <div class="info-label">Budget:</div>
            <div class="info-value"><strong>${projectData.budget}</strong></div>
          </div>
          <div class="info-row">
            <div class="info-label">Timeline:</div>
            <div class="info-value">${projectData.timeline}</div>
          </div>
          <div class="info-row">
            <div class="info-label">Description:</div>
            <div class="info-value">${projectData.description}</div>
          </div>
          ${projectData.requirements ? `
          <div class="info-row">
            <div class="info-label">Requirements:</div>
            <div class="info-value">${projectData.requirements}</div>
          </div>
          ` : ''}
          <div class="cta">
            <a href="${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/admin/projects" class="btn">
              View in Admin Panel
            </a>
          </div>
          <p style="color: #6c757d; font-size: 14px; text-align: center; margin-top: 30px;">
            Submitted on ${new Date().toLocaleString()}
          </p>
        </div>
      </div>
    </body>
    </html>
  `

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
      to: teamEmails,
      subject: `🚀 New Project: ${projectData.projectType} - ${projectData.name}`,
      html: emailTemplate,
    })
    console.log('Project notification sent successfully to:', teamEmails)
  } catch (error) {
    console.error('Failed to send project notification:', error)
    throw error
  }
}

export const sendClientConfirmation = async (projectData: any) => {
  const confirmationTemplate = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Project Submission Confirmed</title>
      <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; margin: 0; padding: 0; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #28a745 0%, #20c997 100%); color: white; padding: 30px; text-align: center; border-radius: 12px 12px 0 0; }
        .content { background: #ffffff; padding: 30px; border-radius: 0 0 12px 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
        .highlight { background: #d4edda; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #28a745; }
        .next-steps { background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0; }
        .step { display: flex; align-items: center; margin-bottom: 10px; }
        .step-number { background: #28a745; color: white; width: 24px; height: 24px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-right: 15px; font-size: 12px; font-weight: bold; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>✅ Project Submitted Successfully!</h1>
          <p>Thank you for choosing us for your project</p>
        </div>
        <div class="content">
          <p>Hi <strong>${projectData.name}</strong>,</p>
          
          <div class="highlight">
            <h3>🎉 We've received your project submission!</h3>
            <p>Your <strong>${projectData.projectType}</strong> project has been successfully submitted and assigned tracking ID: <strong>#${Date.now().toString().slice(-6)}</strong></p>
          </div>

          <div class="next-steps">
            <h3>What happens next?</h3>
            <div class="step">
              <div class="step-number">1</div>
              <div>Our team will review your project within 24 hours</div>
            </div>
            <div class="step">
              <div class="step-number">2</div>
              <div>We'll prepare a custom quote and project timeline</div>
            </div>
            <div class="step">
              <div class="step-number">3</div>
              <div>You'll receive a detailed proposal via email</div>
            </div>
            <div class="step">
              <div class="step-number">4</div>
              <div>We'll schedule a consultation call to discuss details</div>
            </div>
          </div>

          <p><strong>Project Summary:</strong></p>
          <ul>
            <li><strong>Services:</strong> ${projectData.services?.join(', ') || 'Not specified'}</li>
            <li><strong>Budget Range:</strong> ${projectData.budget}</li>
            <li><strong>Timeline:</strong> ${projectData.timeline}</li>
          </ul>

          <p>If you have any questions or need to add more details to your project, feel free to reply to this email or call us directly.</p>

          <p>Best regards,<br>
          <strong>The Punjab Tech Team</strong><br>
          <a href="mailto:${process.env.EMAIL_FROM || process.env.EMAIL_USER}">${process.env.EMAIL_FROM || process.env.EMAIL_USER}</a></p>
        </div>
      </div>
    </body>
    </html>
  `

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
      to: projectData.email,
      subject: `✅ Project Submission Confirmed - We'll be in touch soon!`,
      html: confirmationTemplate,
    })
    console.log('Client confirmation sent successfully to:', projectData.email)
  } catch (error) {
    console.error('Failed to send client confirmation:', error)
    throw error
  }
}
