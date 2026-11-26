/**
 * EMAILJS CONFIG — powers the contact form (setup steps are in README.md → "EmailJS").
 *
 * These three values are PUBLIC identifiers. EmailJS is designed for them to live in frontend code.
 * NEVER put your EmailJS "Private Key" (Account → API Keys) anywhere in this project.
 *
 * You can paste the IDs below, OR put them in a .env file (see .env.example) — .env wins if set.
 * While any value still starts with "TODO", the form shows a friendly "not configured" message
 * instead of trying to send.
 */
const env = import.meta.env;

export const emailjsConfig = {
  serviceId: env.VITE_EMAILJS_SERVICE_ID || 'TODO_EMAILJS_SERVICE_ID',
  templateId: env.VITE_EMAILJS_TEMPLATE_ID || 'TODO_EMAILJS_TEMPLATE_ID',
  publicKey: env.VITE_EMAILJS_PUBLIC_KEY || 'TODO_EMAILJS_PUBLIC_KEY',

  /** Anti-spam options passed to emailjs.init(). */
  blockHeadless: true,
  limitRate: {
    id: 'fawad-contact',
    throttle: 30000, // one message per 30 seconds per browser
  },
};

export const isEmailjsConfigured = () =>
  [emailjsConfig.serviceId, emailjsConfig.templateId, emailjsConfig.publicKey].every(
    (v) => typeof v === 'string' && v.length > 0 && !v.startsWith('TODO'),
  );
