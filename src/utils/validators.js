import { contactConfig } from '@/config/contact.config';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Validates the contact form. Returns { field: 'message' } for every problem found. */
export function validateContact(values) {
  const { subjectMaxLength, messageMinLength, messageMaxLength } = contactConfig.form;
  const errors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (!name) errors.name = 'Please enter your name.';
  else if (name.length < 2) errors.name = 'Your name looks too short.';
  else if (name.length > 80) errors.name = 'Please keep your name under 80 characters.';

  if (!email) errors.email = 'Please enter your email address.';
  else if (!EMAIL.test(email)) errors.email = 'Please enter a valid email address, like name@example.com.';

  if (!subject) errors.subject = 'Please add a subject.';
  else if (subject.length > subjectMaxLength) errors.subject = `Please keep the subject under ${subjectMaxLength} characters.`;

  if (!message) errors.message = 'Please write a message.';
  else if (message.length < messageMinLength) errors.message = `Please write at least ${messageMinLength} characters.`;
  else if (message.length > messageMaxLength) errors.message = `Please keep the message under ${messageMaxLength} characters.`;

  return errors;
}
