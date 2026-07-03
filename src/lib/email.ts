// Email utility - In this sandbox environment, emails are logged to console
// In production, replace with actual Nodemailer + Gmail SMTP configuration

interface EmailOptions {
  to: string;
  subject: string;
  html: string;
}

export async function sendEmail({ to, subject, html }: EmailOptions): Promise<boolean> {
  // Log email to console for demo/development purposes
  console.log('\n=== EMAIL SENT ===');
  console.log(`To: ${to}`);
  console.log(`Subject: ${subject}`);
  console.log(`HTML: ${html}`);
  console.log('=== END EMAIL ===\n');

  // In production with Nodemailer + Gmail SMTP:
  // const transporter = nodemailer.createTransport({
  //   service: 'gmail',
  //   auth: {
  //     user: process.env.GMAIL_USER,
  //     pass: process.env.GMAIL_APP_PASSWORD,
  //   },
  // });
  // await transporter.sendMail({ from: process.env.GMAIL_USER, to, subject, html });

  return true;
}

export function buildVerificationEmail(name: string, token: string, baseUrl: string): string {
  const verifyUrl = `${baseUrl}/verify-email/${token}`;
  return `
    <div style="font-family: system-ui, -apple-system, sans-serif; max-width: 480px; margin: 0 auto; padding: 32px; background: #fafafa; border-radius: 12px;">
      <div style="text-align: center; margin-bottom: 32px;">
        <h1 style="color: #111; font-size: 24px; font-weight: 700; margin: 0;">AuthKit</h1>
        <p style="color: #666; font-size: 14px; margin-top: 4px;">Secure Authentication Starter</p>
      </div>
      <h2 style="color: #111; font-size: 20px; margin-bottom: 16px;">Welcome, ${name}!</h2>
      <p style="color: #444; font-size: 15px; line-height: 1.6; margin-bottom: 24px;">
        Thank you for registering. Please verify your email address to activate your account.
      </p>
      <a href="${verifyUrl}" style="display: inline-block; background: #111; color: #fff; padding: 12px 32px; border-radius: 8px; text-decoration: none; font-weight: 600; font-size: 15px;">
        Verify Email Address
      </a>
      <p style="color: #888; font-size: 13px; margin-top: 24px; text-align: center;">
        This link expires in 24 hours. If you didn't create an account, please ignore this email.
      </p>
    </div>
  `;
}

export function buildResetPasswordEmail(name: string, token: string, baseUrl: string): string {
  const resetUrl = `${baseUrl}/reset-password/${token}`;
  return `
    <div style="font-family: system-ui, -apple-system, sans-serif; max-width: 480px; margin: 0 auto; padding: 32px; background: #fafafa; border-radius: 12px;">
      <div style="text-align: center; margin-bottom: 32px;">
        <h1 style="color: #111; font-size: 24px; font-weight: 700; margin: 0;">AuthKit</h1>
        <p style="color: #666; font-size: 14px; margin-top: 4px;">Secure Authentication Starter</p>
      </div>
      <h2 style="color: #111; font-size: 20px; margin-bottom: 16px;">Reset Your Password</h2>
      <p style="color: #444; font-size: 15px; line-height: 1.6; margin-bottom: 24px;">
        Hi ${name}, we received a request to reset your password. Click the button below to choose a new one.
      </p>
      <a href="${resetUrl}" style="display: inline-block; background: #111; color: #fff; padding: 12px 32px; border-radius: 8px; text-decoration: none; font-weight: 600; font-size: 15px;">
        Reset Password
      </a>
      <p style="color: #888; font-size: 13px; margin-top: 24px; text-align: center;">
        This link expires in 1 hour. If you didn't request a password reset, please ignore this email.
      </p>
    </div>
  `;
}