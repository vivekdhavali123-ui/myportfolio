'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { EmberField } from '@/components/background/EmberField';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { portfolioData } from '@/lib/data';
import { fadeUp, staggerContainer, transitionSpin, viewportOnce } from '@/lib/motion';
import { easeBase, netflix, rahul } from '@/lib/tokens';

/**
 * Contact / CTA Footer (Theme Transition Moment — Design System A):
 * Background #201C1B, text #F7F5F5, CTA #E50914 with full 6 button states +
 * 1s linear infinite loading spin token. Paired with ContactCinematicDrift background.
 */
export function ContactDark() {
  const reduced = useReducedMotion();
  const { profile } = portfolioData;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [isLoading, setIsLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; email?: string; message?: string } = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 12) {
      nextErrors.message = 'Please include a message of at least 12 characters.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsLoading(true);
    window.setTimeout(() => {
      setIsLoading(false);
      setStatusMessage(
        `Thank you, ${name.trim()}. Your inquiry is prepared — send directly to ${profile.email}.`,
      );
      setName('');
      setEmail('');
      setMessage('');
    }, 900);
  };

  return (
    <motion.footer
      id="contact"
      aria-labelledby="contact-heading"
      variants={reduced ? undefined : staggerContainer}
      initial={reduced ? undefined : 'hidden'}
      whileInView={reduced ? undefined : 'show'}
      viewport={viewportOnce}
      className="section-rhythm relative overflow-hidden"
      style={{
        backgroundColor: netflix.bg,
        color: netflix.textLight,
      }}
    >
      <EmberField />

      <div className="portfolio-container relative z-10">
        <div
          className="flex flex-col md:flex-row md:items-end md:justify-between"
          style={{ gap: rahul.spacing.s12, marginBottom: rahul.spacing.s64 }}
        >
          <div>
            <motion.span
              variants={reduced ? undefined : fadeUp}
              custom={0}
              className="block font-bold"
              style={{
                fontFamily: netflix.fonts.sans,
                fontSize: netflix.type.sm,
                color: netflix.textSecondary,
                marginBottom: rahul.spacing.s8,
              }}
            >
              06 · Contact
            </motion.span>
            <motion.h2
              id="contact-heading"
              variants={reduced ? undefined : fadeUp}
              custom={1}
              className="section-display-heading font-bold leading-[1.05] tracking-[-0.03em]"
              style={{
                fontFamily: rahul.fonts.display,
                color: netflix.white,
              }}
            >
              Get in touch.
            </motion.h2>
          </div>

          <motion.p
            variants={reduced ? undefined : fadeUp}
            custom={2}
            style={{
              fontFamily: netflix.fonts.sans,
              fontSize: netflix.type.lg,
              color: netflix.textSecondary,
              maxWidth: '44ch',
            }}
          >
            Direct inquiries for Data Science, Applied ML, and Generative AI engineering roles.
          </motion.p>
        </div>

        <div
          className="grid grid-cols-1 lg:grid-cols-12"
          style={{
            gap: netflix.spacing.s60,
            paddingBottom: netflix.spacing.s60,
            borderBottom: `1px solid rgba(232, 232, 227, 0.14)`,
          }}
        >
          <motion.div
            variants={reduced ? undefined : fadeUp}
            custom={2}
            className="flex flex-col lg:col-span-5"
            style={{ gap: netflix.spacing.s20 }}
          >
            <p style={{ fontSize: netflix.type.base, color: netflix.textLight }}>
              Reach out directly via email or LinkedIn, or send a note using the inquiry form.
            </p>
            <div>
              <a
                href={`mailto:${profile.email}`}
                className="nav-underline-link font-bold no-underline"
                style={{
                  color: netflix.textLight,
                  fontSize: netflix.type.base,
                }}
              >
                {profile.email}
              </a>
            </div>
            <div>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="nav-underline-link font-bold no-underline"
                style={{
                  color: netflix.textLight,
                  fontSize: netflix.type.base,
                }}
              >
                {profile.linkedinHandle}
              </a>
            </div>
            <p
              style={{
                color: netflix.textSecondary,
                fontSize: netflix.type.sm,
              }}
            >
              {profile.location} · {profile.phone}
            </p>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            noValidate
            variants={reduced ? undefined : fadeUp}
            custom={3}
            className="flex flex-col lg:col-span-7"
            style={{ gap: netflix.spacing.s20 }}
          >
            <div
              className="grid grid-cols-1 sm:grid-cols-2"
              style={{ gap: netflix.spacing.s20 }}
            >
              <div className="flex flex-col" style={{ gap: netflix.spacing.s8 }}>
                <label
                  htmlFor="contact-name"
                  className="font-bold"
                  style={{ fontSize: netflix.type.sm, color: netflix.textLight }}
                >
                  Your name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  placeholder=""
                  style={{
                    backgroundColor: netflix.bg,
                    border: `1px solid ${errors.name ? netflix.accent : netflix.textSecondary}`,
                    borderRadius: netflix.radius.sm,
                    color: netflix.white,
                    padding: `${netflix.spacing.s12} ${netflix.spacing.s20}`,
                    fontSize: netflix.type.base,
                  }}
                />
                {errors.name && (
                  <span role="alert" style={{ fontSize: netflix.type.sm, color: netflix.textLight }}>
                    {errors.name}
                  </span>
                )}
              </div>

              <div className="flex flex-col" style={{ gap: netflix.spacing.s8 }}>
                <label
                  htmlFor="contact-email"
                  className="font-bold"
                  style={{ fontSize: netflix.type.sm, color: netflix.textLight }}
                >
                  Email address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  placeholder=""
                  style={{
                    backgroundColor: netflix.bg,
                    border: `1px solid ${errors.email ? netflix.accent : netflix.textSecondary}`,
                    borderRadius: netflix.radius.sm,
                    color: netflix.white,
                    padding: `${netflix.spacing.s12} ${netflix.spacing.s20}`,
                    fontSize: netflix.type.base,
                  }}
                />
                {errors.email && (
                  <span role="alert" style={{ fontSize: netflix.type.sm, color: netflix.textLight }}>
                    {errors.email}
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-col" style={{ gap: netflix.spacing.s8 }}>
              <label
                htmlFor="contact-message"
                className="font-bold"
                style={{ fontSize: netflix.type.sm, color: netflix.textLight }}
              >
                Project or role details
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                aria-invalid={Boolean(errors.message)}
                placeholder="Share your ML/AI problem scope, team context, or timeline..."
                style={{
                  backgroundColor: netflix.bg,
                  border: `1px solid ${errors.message ? netflix.accent : netflix.textSecondary}`,
                  borderRadius: netflix.radius.sm,
                  color: netflix.white,
                  padding: `${netflix.spacing.s12} ${netflix.spacing.s20}`,
                  fontSize: netflix.type.base,
                }}
              />
              {errors.message && (
                <span role="alert" style={{ fontSize: netflix.type.sm, color: netflix.textLight }}>
                  {errors.message}
                </span>
              )}
            </div>

            <motion.button
              type="submit"
              disabled={isLoading}
              aria-busy={isLoading}
              whileHover={reduced || isLoading ? undefined : { opacity: 0.9, y: -2 }}
              whileTap={reduced || isLoading ? undefined : { scale: 0.98 }}
              transition={{ duration: 0.3, ease: easeBase }}
              className="inline-flex cursor-pointer items-center justify-center self-start font-bold disabled:cursor-not-allowed disabled:opacity-50"
              style={{
                backgroundColor: netflix.accent,
                color: netflix.white,
                border: `1px solid ${netflix.accent}`,
                borderRadius: netflix.radius.sm,
                padding: `${netflix.spacing.s12} ${netflix.spacing.s29}`,
                gap: netflix.spacing.s10,
                fontFamily: netflix.fonts.sans,
                fontSize: netflix.type.base,
              }}
            >
              {isLoading && (
                <motion.span
                  aria-hidden="true"
                  animate={{ rotate: 360 }}
                  transition={transitionSpin}
                  style={{
                    width: netflix.spacing.s12,
                    height: netflix.spacing.s12,
                    border: `2px solid rgba(255, 255, 255, 0.35)`,
                    borderTopColor: netflix.white,
                    borderRadius: netflix.radius.circle,
                    display: 'inline-block',
                  }}
                />
              )}
              <span>{isLoading ? 'Preparing...' : 'Send inquiry'}</span>
            </motion.button>

            {statusMessage && (
              <div
                role="status"
                aria-live="polite"
                style={{
                  padding: netflix.spacing.s20,
                  border: `1px solid ${netflix.accent}`,
                  borderRadius: netflix.radius.sm,
                  color: netflix.white,
                  fontSize: netflix.type.base,
                }}
              >
                {statusMessage}
              </div>
            )}
          </motion.form>
        </div>

        <div
          className="flex flex-wrap items-center justify-between"
          style={{
            paddingTop: netflix.spacing.s30,
            gap: netflix.spacing.s20,
            fontSize: netflix.type.sm,
            color: netflix.textSecondary,
          }}
        >
          <p>© {new Date().getFullYear()} {profile.fullName}. All rights reserved.</p>
          <a
            href="#hero"
            className="nav-underline-link no-underline"
            style={{ color: netflix.textLight, fontSize: netflix.type.sm }}
          >
            Back to top
          </a>
        </div>
      </div>
    </motion.footer>
  );
}
