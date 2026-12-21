import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Check, Copy } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolio';

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sentNotice, setSentNotice] = useState(false);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard may be restricted in non-HTTPS contexts; ignore silently
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`;
    setSentNotice(true);
  };

  return (
    <section className="section" id="contact" style={{ paddingBottom: 56 }}>
      <div className="container">
        <motion.div
          className="studio-banner"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <h3>Ready to build something memorable?</h3>
            <p>
              Actively seeking full-time UI/UX Designer roles and select product
              collaborations.
            </p>
          </div>
          <a href={`mailto:${CONTACT_INFO.email}`} className="pill-cta">
            Start a conversation
            <span className="pill-cta__circle" aria-hidden="true">
              <ArrowRight size={15} />
            </span>
          </a>
        </motion.div>

        <div className="contact-grid">
          <motion.div
            className="panel"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <h3 style={{ margin: '0 0 18px', fontSize: '1.3rem' }}>Send a Message</h3>
            <form className="contact-form" onSubmit={handleSubmit}>
              <label className="field">
                Name
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="Your name"
                />
              </label>

              <label className="field">
                Email
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  placeholder="you@example.com"
                />
              </label>

              <label className="field">
                Message
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder="Tell me about your product or role..."
                />
              </label>

              <div>
                <button type="submit" className="pill-cta">
                  Send message
                  <span className="pill-cta__circle" aria-hidden="true">
                    <ArrowRight size={15} />
                  </span>
                </button>
              </div>

              {sentNotice && (
                <p role="status" style={{ margin: 0, fontSize: 13, color: 'var(--emerald)' }}>
                  Opening your email client to send the message.
                </p>
              )}
            </form>
          </motion.div>

          <motion.div
            className="panel"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            <h3 style={{ margin: '0 0 10px', fontSize: '1.3rem' }}>Direct Contact</h3>
            <p style={{ color: 'var(--text-muted)', margin: '0 0 20px' }}>
              {CONTACT_INFO.location} · Available worldwide (Remote &amp; On-site)
            </p>

            <div className="copy-row">
              <a href={`mailto:${CONTACT_INFO.email}`} style={{ fontSize: 14 }}>
                {CONTACT_INFO.email}
              </a>
              <button
                type="button"
                className="copy-btn"
                onClick={() => handleCopy(CONTACT_INFO.email, 'email')}
              >
                {copiedField === 'email' ? (
                  <Check size={13} color="var(--emerald)" />
                ) : (
                  <Copy size={13} />
                )}
                {copiedField === 'email' ? 'Copied' : 'Copy'}
              </button>
            </div>

            <div className="copy-row" style={{ marginBottom: 24 }}>
              <a
                href={`tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`}
                style={{ fontSize: 14 }}
              >
                {CONTACT_INFO.phone}
              </a>
              <button
                type="button"
                className="copy-btn"
                onClick={() => handleCopy(CONTACT_INFO.phone, 'phone')}
              >
                {copiedField === 'phone' ? (
                  <Check size={13} color="var(--emerald)" />
                ) : (
                  <Copy size={13} />
                )}
                {copiedField === 'phone' ? 'Copied' : 'Copy'}
              </button>
            </div>

            <div className="chip-wrap" style={{ marginBottom: 24 }}>
              <a
                className="chip"
                href={CONTACT_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>
              <a
                className="chip"
                href={CONTACT_INFO.portfolio}
                target="_blank"
                rel="noreferrer"
              >
                Old Portfolio ↗
              </a>
            </div>

            <a
              href={CONTACT_INFO.resume}
              download="Shaik_Safiudeen_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="pill-cta pill-cta--outline"
            >
              Download Resume (PDF)
              <span className="pill-cta__circle" aria-hidden="true">
                <ArrowDown size={15} />
              </span>
            </a>
          </motion.div>
        </div>

        <footer className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Shaik Safiudeen · UI/UX Designer
          </span>
          <a href="#home" className="chip">
            Back to top ↑
          </a>
        </footer>
      </div>
    </section>
  );
}
