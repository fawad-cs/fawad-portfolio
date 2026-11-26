import { lazy, useRef, useState } from 'react';
import { PageShell } from '@/layouts/PageShell';
import { PageHero } from '@/components/ui/PageHero';
import { SceneMount } from '@/components/media/SceneMount';
import { ContactForm } from '@/sections/contact/ContactForm';
import { ContactInfo } from '@/sections/contact/ContactInfo';
import { useScrollReveal } from '@/animations/reveals';
import styles from './Contact.module.css';

const ContactScene = lazy(() => import('@/three/scenes/ContactScene'));

/** PAGE 10 — Contact: EmailJS form, direct details and the transmission beacon. */
export default function Contact() {
  const ref = useRef(null);
  useScrollReveal(ref);
  const [status, setStatus] = useState('idle');

  return (
    <PageShell
      seo={{
        title: 'Contact',
        description: 'Get in touch with Fawad about internships, collaborations and web development projects.',
      }}
    >
      <PageHero
        log="10"
        label="Contact"
        note="Open channel"
        title={
          <>
            Let&apos;s build <span className="serif-accent">something</span>
          </>
        }
        lead="Have an internship, a collaboration or an idea in mind? Send a transmission — every message gets a reply."
        backdrop={<SceneMount scene={ContactScene} status={status} />}
      />
      <section ref={ref} className="section section--alt" aria-labelledby="contact-form-title">
        <div className={`container ${styles.layout}`}>
          <div className={styles.formCard} data-reveal>
            <h2 id="contact-form-title" className={styles.formTitle}>
              Send a message
            </h2>
            <ContactForm onStatus={setStatus} />
          </div>
          <div data-reveal>
            <ContactInfo />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
