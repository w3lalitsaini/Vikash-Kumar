import { useState } from 'react';
import { CheckCircle2, Info, Loader2, Mail, MessageCircle, Send } from 'lucide-react';
import { getEnabledSocials } from '../../config/social';
import { SectionHeading } from '../common/SectionHeading';
import { Reveal } from '../common/Reveal';
import { Button } from '../common/Button';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | demo-submitted

  const socials = getEnabledSocials();
  const whatsapp = socials.find((s) => s.id === 'whatsapp');
  const emailChannel = socials.find((s) => s.id === 'email');

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      next.subject = 'Please add a short subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please enter a message (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus('loading');
    setTimeout(() => {
      setStatus('demo-submitted');
    }, 600);
  };

  const mailtoHref = emailChannel
    ? `${emailChannel.url}?subject=${encodeURIComponent(form.subject || 'Portfolio Inquiry')}&body=${encodeURIComponent(
        form.message
          ? `From: ${form.name} (${form.email})\n\n${form.message}`
          : ''
      )}`
    : '#';

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Direct Inquiry"
          title="Let's Start a Conversation."
          description="Reach out via WhatsApp or email directly, or preview the interactive contact form below."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Direct Channels Panel */}
          <Reveal className="lg:col-span-5 space-y-5">
            <div className="p-6 sm:p-8 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                  Direct Contact Options
                </h3>
                <p className="mt-1.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                  For immediate communication, use the verified WhatsApp or email links below.
                </p>
              </div>

              <div className="space-y-3">
                {whatsapp && (
                  <Button
                    href={whatsapp.url}
                    external
                    variant="primary"
                    className="w-full justify-between"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <MessageCircle className="w-4 h-4" />
                      <span>Message on WhatsApp</span>
                    </span>
                    <span className="text-xs font-mono-tabular opacity-85">
                      {whatsapp.handle}
                    </span>
                  </Button>
                )}

                {emailChannel && (
                  <Button
                    href={emailChannel.url}
                    variant="secondary"
                    className="w-full justify-between"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Mail className="w-4 h-4 text-[var(--accent)]" />
                      <span>Send Email</span>
                    </span>
                    <span className="text-xs font-mono-tabular text-[var(--text-secondary)] truncate max-w-[180px]">
                      {emailChannel.handle}
                    </span>
                  </Button>
                )}
              </div>

              <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-start gap-3">
                <Info className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  This portfolio is frontend-only. The form validates input locally and does not
                  transmit messages via a backend server.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Form Column */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-6 sm:p-8 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-mono-tabular uppercase tracking-wider text-[var(--text-secondary)] mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => {
                      setForm({ ...form, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: '' });
                    }}
                    placeholder="Your name"
                    className="w-full px-4 py-2.5 rounded-lg bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none focus:border-[var(--accent)]"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-[var(--chart-loss)]">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-mono-tabular uppercase tracking-wider text-[var(--text-secondary)] mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: '' });
                    }}
                    placeholder="you@example.com"
                    className="w-full px-4 py-2.5 rounded-lg bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none focus:border-[var(--accent)]"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-[var(--chart-loss)]">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-mono-tabular uppercase tracking-wider text-[var(--text-secondary)] mb-2"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => {
                    setForm({ ...form, subject: e.target.value });
                    if (errors.subject) setErrors({ ...errors, subject: '' });
                  }}
                  placeholder="Market discussion, collaboration, or inquiry"
                  className="w-full px-4 py-2.5 rounded-lg bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none focus:border-[var(--accent)]"
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-[var(--chart-loss)]">{errors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-mono-tabular uppercase tracking-wider text-[var(--text-secondary)] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => {
                    setForm({ ...form, message: e.target.value });
                    if (errors.message) setErrors({ ...errors, message: '' });
                  }}
                  placeholder="Write your message..."
                  className="w-full px-4 py-2.5 rounded-lg bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none focus:border-[var(--accent)] resize-y"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-[var(--chart-loss)]">{errors.message}</p>
                )}
              </div>

              {status === 'demo-submitted' && (
                <div
                  role="status"
                  className="p-4 rounded-xl bg-[var(--accent-muted)] border border-[var(--accent)]/35 space-y-2"
                >
                  <div className="flex items-center gap-2 text-sm font-medium text-[var(--accent)]">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Form validated (Frontend Demo Only)</span>
                  </div>
                  <p className="text-xs text-[var(--text-primary)] leading-relaxed">
                    No backend email service is connected, so this message has not been sent
                    automatically. Click below to open your email client with this message
                    pre-filled, or reach out via WhatsApp.
                  </p>
                  <div className="pt-1 flex flex-wrap gap-2.5">
                    <Button href={mailtoHref} size="sm" variant="primary">
                      Open in Email App
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="secondary"
                      onClick={() => {
                        setForm(INITIAL_FORM);
                        setStatus('idle');
                      }}
                    >
                      Reset Form
                    </Button>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-end">
                <Button type="submit" size="lg" disabled={status === 'loading'}>
                  {status === 'loading' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Validating...</span>
                    </>
                  ) : (
                    <>
                      <span>Validate &amp; Preview</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </Button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
