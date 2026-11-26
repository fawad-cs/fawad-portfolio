import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, Loader2, Mail, TriangleAlert } from 'lucide-react';
import { Field } from '@/components/form/Field';
import { Button } from '@/components/ui/Button';
import { contactConfig } from '@/config/contact.config';
import { emailjsConfig, isEmailjsConfigured } from '@/config/emailjs.config';
import { validateContact } from '@/utils/validators';
import { useSound } from '@/context/SoundContext';
import { BEZIER } from '@/animations/presets';
import styles from './ContactForm.module.css';

const EMPTY = { name: '', email: '', subject: '', message: '', company: '' };

function mailtoLink(values) {
  const subject = encodeURIComponent(values.subject || 'Hello from your portfolio');
  const body = encodeURIComponent(
    `${values.message}\n\n— ${values.name}${values.email ? ` (${values.email})` : ''}`.trim(),
  );
  return `mailto:${contactConfig.email}?subject=${subject}&body=${body}`;
}

/**
 * Contact form powered by EmailJS (config: src/config/emailjs.config.js).
 * - validation on blur and on submit, first invalid field receives focus
 * - spam protection: hidden honeypot field, minimum time before sending, EmailJS
 *   blockHeadless + limitRate
 * - states: idle → sending (button disabled) → success | error
 * - if EmailJS is not configured yet, offers a ready-to-send email instead
 * `onStatus` reports the state (the beacon scene reacts to it).
 */
export function ContactForm({ onStatus }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error | unconfigured | tooFast
  const [openedAt] = useState(() => Date.now());
  const formRef = useRef(null);
  const { play } = useSound();
  const { form: limits } = contactConfig;

  const update = (next) => {
    setStatus(next);
    onStatus?.(next);
  };

  const onChange = (e) => {
    const { name, value } = e.target;
    const next = { ...values, [name]: value };
    setValues(next);
    if (touched[name]) setErrors(validateContact(next));
    if (status === 'error' || status === 'tooFast') update('idle');
  };

  const onBlur = (e) => {
    const { name } = e.target;
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors(validateContact(values));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;

    const found = validateContact(values);
    setErrors(found);
    setTouched({ name: true, email: true, subject: true, message: true });
    const firstInvalid = ['name', 'email', 'subject', 'message'].find((k) => found[k]);
    if (firstInvalid) {
      formRef.current?.querySelector(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    // Honeypot: real visitors never see or fill this field. Pretend success, send nothing.
    if (values.company) {
      update('success');
      setValues(EMPTY);
      return;
    }

    if ((Date.now() - openedAt) / 1000 < limits.minSecondsBeforeSubmit) {
      update('tooFast');
      return;
    }

    if (!isEmailjsConfigured()) {
      update('unconfigured');
      return;
    }

    update('sending');
    play('whoosh');
    try {
      const { send } = await import('@emailjs/browser');
      await send(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        {
          from_name: values.name.trim(),
          from_email: values.email.trim(),
          reply_to: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        },
        {
          publicKey: emailjsConfig.publicKey,
          blockHeadless: emailjsConfig.blockHeadless,
          limitRate: emailjsConfig.limitRate,
        },
      );
      update('success');
      play('open');
      setValues(EMPTY);
      setTouched({});
      setErrors({});
    } catch (err) {
      if (import.meta.env.DEV) console.error('EmailJS error:', err);
      update('error');
    }
  };

  const sending = status === 'sending';

  return (
    <form ref={formRef} className={styles.form} onSubmit={onSubmit} noValidate aria-describedby="form-status">
      <div className={styles.row}>
        <Field
          id="contact-name"
          name="name"
          label="Name"
          autoComplete="name"
          placeholder="Your name"
          value={values.name}
          onChange={onChange}
          onBlur={onBlur}
          error={touched.name && errors.name}
          disabled={sending}
          required
        />
        <Field
          id="contact-email"
          name="email"
          type="email"
          label="Email"
          autoComplete="email"
          inputMode="email"
          placeholder="you@example.com"
          value={values.email}
          onChange={onChange}
          onBlur={onBlur}
          error={touched.email && errors.email}
          disabled={sending}
          required
        />
      </div>
      <Field
        id="contact-subject"
        name="subject"
        label="Subject"
        placeholder="Internship, collaboration, a project…"
        value={values.subject}
        onChange={onChange}
        onBlur={onBlur}
        error={touched.subject && errors.subject}
        maxLength={limits.subjectMaxLength}
        disabled={sending}
        required
      />
      <Field
        id="contact-message"
        name="message"
        label="Message"
        multiline
        rows={7}
        placeholder="Tell me a little about what you have in mind."
        value={values.message}
        onChange={onChange}
        onBlur={onBlur}
        error={touched.message && errors.message}
        maxLength={limits.messageMaxLength}
        disabled={sending}
        required
      />

      {/* Honeypot — hidden from people and assistive tech, tempting for bots */}
      <div className={styles.trap} aria-hidden="true">
        <label htmlFor="contact-company">Company</label>
        <input id="contact-company" name="company" tabIndex={-1} autoComplete="off" value={values.company} onChange={onChange} />
      </div>

      <div className={styles.footer}>
        <Button type="submit" size="lg" disabled={sending} aria-disabled={sending} icon={sending ? undefined : ArrowUpRight} magnetic={!sending} className={styles.submit}>
          {sending ? (
            <>
              <Loader2 size={18} className={styles.spin} aria-hidden="true" /> Sending…
            </>
          ) : (
            'Send message'
          )}
        </Button>
        <p className={styles.small}>Your details are only used to reply to you.</p>
      </div>

      <div id="form-status" role="status" aria-live="polite" className={styles.statusWrap}>
        <AnimatePresence mode="wait">
          {status === 'success' && (
            <Notice key="success" tone="success" icon={CheckCircle2} title="Message sent — thank you!">
              I&apos;ll reply to your email as soon as I can.
            </Notice>
          )}
          {status === 'error' && (
            <Notice key="error" tone="error" icon={TriangleAlert} title="The message could not be sent">
              Please try again in a moment, or{' '}
              <a href={mailtoLink(values)} className="text-link">
                send it by email instead
              </a>
              .
            </Notice>
          )}
          {status === 'tooFast' && (
            <Notice key="fast" tone="error" icon={TriangleAlert} title="That was very quick">
              Please check your message and press send again.
            </Notice>
          )}
          {status === 'unconfigured' && (
            <Notice key="unconfigured" tone="info" icon={Mail} title="Send it by email">
              The contact form is being set up. Your message is ready to go in your email app:{' '}
              <a href={mailtoLink(values)} className="text-link">
                open email to {contactConfig.email}
              </a>
              .
            </Notice>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}

function Notice({ tone, icon: Icon, title, children }) {
  return (
    <motion.div
      className={`${styles.notice} ${styles[tone]}`}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: BEZIER.outExpo }}
    >
      <Icon size={20} aria-hidden="true" className={styles.noticeIcon} />
      <div>
        <p className={styles.noticeTitle}>{title}</p>
        <p className={styles.noticeText}>{children}</p>
      </div>
    </motion.div>
  );
}
