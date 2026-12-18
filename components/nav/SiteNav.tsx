'use client';

import { useEffect, useState } from 'react';
import { portfolioData } from '@/lib/data';
import { netflix, rahul } from '@/lib/tokens';

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Work' },
  { href: '#timeline', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
] as const;

/**
 * Minimal fixed top navigation bar ("minimal chrome").
 * Logo left, 4 anchor links right, fades behind content and adapts
 * cleanly when scrolled into the dark Contact bookend.
 */
export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [overDark, setOverDark] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const contactEl = document.getElementById('contact');
      if (contactEl) {
        const rect = contactEl.getBoundingClientRect();
        setOverDark(rect.top <= 64);
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className="fixed inset-x-0 top-0 z-40 transition-colors duration-300"
      style={{
        backgroundColor: overDark
          ? 'rgba(32, 28, 27, 0.92)'
          : 'rgba(250, 250, 249, 0.88)',
        backdropFilter: 'blur(8px)',
        borderBottom: scrolled
          ? `1px solid ${overDark ? 'rgba(232, 232, 227, 0.14)' : rahul.border}`
          : '1px solid transparent',
      }}
    >
      <div
        className="portfolio-container flex items-center justify-between"
        style={{
          height: rahul.spacing.s64,
        }}
      >
        <a
          href="#hero"
          aria-label={`${portfolioData.profile.fullName} home`}
          className="font-bold tracking-[-0.02em] no-underline transition-opacity duration-300 hover:opacity-80"
          style={{
            fontFamily: rahul.fonts.display,
            fontSize: rahul.type.lg,
            color: overDark ? netflix.textLight : rahul.text,
          }}
        >
          {portfolioData.profile.shortName}.
        </a>

        <nav aria-label="Primary navigation">
          <ul className="nav-links-list">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="nav-underline-link nav-link-text font-medium no-underline"
                  style={{
                    fontFamily: rahul.fonts.body,
                    color: overDark ? netflix.textLight : rahul.text,
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
