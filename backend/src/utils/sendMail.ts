import nodemailer from 'nodemailer';
import ejs from 'ejs';
import path from 'path';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT) || 587,
  service: process.env.SMTP_SERVICE,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
});

const renderEmailTemplate = async (template: string, data: Record<string, any>): Promise<string> => {
    const templatePath = path.join(
        process.cwd(),
        "src",
        "utils",
        "email-templates",
        `${template}.ejs`
    )
    return ejs.renderFile(templatePath, data);
}

export const sendMail = async (to: string, subject: string, template: string, data: Record<string, any>) => {
  try {
    const html = await renderEmailTemplate(template, data);
    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to,
      subject,
      html
    })
  }
  catch (error) {
    console.log(error)
  }
}