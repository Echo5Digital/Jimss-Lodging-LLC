'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Phone } from 'lucide-react';

interface NavLink {
  label: string;
  route: string;
}

interface HeaderProps {
  businessName?: string;
  tagline?: string;
  phoneNumber?: string;
  navLinks?: NavLink[];
  logoSrc?: string;
  /** When true, header starts transparent and floats over the hero, then solidifies on scroll. */
  transparentOverlay?: boolean;
  /** Extra className applied to the header root — used to scope alternate fonts on specific pages. */
  className?: string;
  /** Override the nav/label font (defaults to Jost). */
  navFontFamily?: string;
}

const defaultNavLinks: NavLink[] = [
  { label: 'Home', route: '/' },
  { label: 'Rooms & Rates', route: '/rooms-and-rates' },
  { label: 'Amenities', route: '/amenities' },
  { label: 'Gallery', route: '/gallery' },
  { label: 'Explore', route: '/unadilla-ga' },
  { label: 'Reviews', route: '/reviews' },
  { label: 'Contact', route: '/contact-and-location' },
  { label: 'Book Now', route: '/book-now' },
];

export default function Header({
  businessName = 'Scottish Inns',
  tagline = "Jimss Lodging LLC",
  phoneNumber = '+1 (478) 783-0000',
  navLinks = defaultNavLinks,
  logoSrc,
  transparentOverlay = false,
  className,
  navFontFamily = 'Jost, sans-serif',
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const mainLinks = navLinks.filter((l) => l.label !== 'Book Now');
  const ctaLink = navLinks.find((l) => l.label === 'Book Now');
  const overlayActive = transparentOverlay && !scrolled;

  return (
    <>
      <header
        className={className}
        style={{
          backgroundColor: overlayActive ? 'transparent' : scrolled ? 'rgba(45,74,53,0.98)' : '#2D4A35',
          transition: 'background-color 0.3s ease, box-shadow 0.3s ease',
          boxShadow: overlayActive ? 'none' : scrolled ? '0 4px 24px rgba(0,0,0,0.18)' : '0 2px 8px rgba(0,0,0,0.10)',
          fontFamily: navFontFamily,
          position: transparentOverlay ? 'fixed' : 'sticky',
          top: 0,
          left: 0,
          zIndex: 1000,
          width: '100%',
        }}
      >
        {/* Main Nav */}
        <div
          style={{
            maxWidth: '1400px',
            margin: '0 auto',
            padding: '0 1.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: '72px',
          }}
        >
          {/* Logo / Brand */}
          <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            {logoSrc ? (
              <img
                src={logoSrc}
                alt={`${businessName} logo`}
                style={{ height: '48px', width: 'auto', objectFit: 'contain' }}
              />
            ) : (
              <div
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '0.25rem',
                  background: 'linear-gradient(135deg, #C9A96E 60%, #a8834a 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  boxShadow: '0 2px 8px rgba(201,169,110,0.3)',
                }}
              >
                <span
                  style={{
                    fontFamily: 'Cormorant Garamond, serif',
                    color: '#2D4A35',
                    fontWeight: 700,
                    fontSize: '1.15rem',
                    lineHeight: 1,
                  }}
                >
                  SI
                </span>
              </div>
            )}
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span
                style={{
                  fontFamily: 'Cormorant Garamond, serif',
                  color: '#F5F0E8',
                  fontSize: '1.35rem',
                  fontWeight: 600,
                  lineHeight: 1.1,
                  letterSpacing: '0.04em',
                }}
              >
                {businessName}
              </span>
              <span
                style={{
                  color: '#C9A96E',
                  fontSize: '0.6rem',
                  letterSpacing: '0.18em',
                  fontWeight: 400,
                  textTransform: 'uppercase',
                  marginTop: '0.1rem',
                }}
              >
                {tagline}
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.25rem',
            }}
            aria-label="Main navigation"
            className="desktop-nav"
          >
            {mainLinks.map((link) => (
              <Link
                key={link.route}
                href={link.route}
                style={{
                  color: '#F5F0E8',
                  textDecoration: 'none',
                  fontSize: '0.88rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  fontWeight: 500,
                  padding: '0.45rem 0.65rem',
                  borderRadius: '0.25rem',
                  transition: 'color 0.2s ease, background-color 0.2s ease',
                  whiteSpace: 'nowrap',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.color = '#C9A96E';
                  (e.currentTarget as HTMLAnchorElement).style.backgroundColor = 'rgba(201,169,110,0.1)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.color = '#F5F0E8';
                  (e.currentTarget as HTMLAnchorElement).style.backgroundColor = 'transparent';
                }}
              >
                {link.label}
              </Link>
            ))}

            {ctaLink && (
              <Link
                href={ctaLink.route}
                style={{
                  marginLeft: '0.5rem',
                  backgroundColor: '#C9A96E',
                  color: '#1C1C1C',
                  textDecoration: 'none',
                  fontSize: '0.85rem',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  fontWeight: 700,
                  padding: '0.6rem 1.2rem',
                  borderRadius: '0.25rem',
                  boxShadow: '0 3px 10px rgba(201,169,110,0.35), 0 1px 3px rgba(0,0,0,0.15)',
                  transition: 'background-color 0.2s ease, box-shadow 0.2s ease, transform 0.15s ease',
                  whiteSpace: 'nowrap',
                  display: 'inline-block',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.backgroundColor = '#b8905a';
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 5px 16px rgba(201,169,110,0.45), 0 2px 4px rgba(0,0,0,0.2)';
                  (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-1px)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.backgroundColor = '#C9A96E';
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 3px 10px rgba(201,169,110,0.35), 0 1px 3px rgba(0,0,0,0.15)';
                  (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(0)';
                }}
              >
                {ctaLink.label}
              </Link>
            )}
          </nav>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            style={{
              display: 'none',
              background: 'none',
              border: '1px solid rgba(201,169,110,0.45)',
              borderRadius: '0.25rem',
              padding: '0.4rem',
              cursor: 'pointer',
              color: '#C9A96E',
              lineHeight: 0,
            }}
            className="mobile-menu-btn"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Decorative gold line */}
        <div
          style={{
            display: overlayActive ? 'none' : 'block',
            height: '2px',
            background: 'linear-gradient(90deg, transparent 0%, #C9A96E 30%, #C9A96E 70%, transparent 100%)',
            opacity: 0.6,
          }}
        />
      </header>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0,0,0,0.55)',
            zIndex: 999,
          }}
          aria-hidden="true"
        />
      )}

      {/* Mobile Drawer */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          right: 0,
          height: '100vh',
          width: '290px',
          backgroundColor: '#2D4A35',
          zIndex: 1001,
          transform: mobileOpen ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform 0.32s cubic-bezier(0.4,0,0.2,1)',
          display: 'flex',
          flexDirection: 'column',
          overflowY: 'auto',
          boxShadow: '-4px 0 24px rgba(0,0,0,0.3)',
        }}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation menu"
      >
        {/* Drawer Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '1.25rem 1.25rem 1rem',
            borderBottom: '1px solid rgba(201,169,110,0.2)',
          }}
        >
          <div>
            <div
              style={{
                fontFamily: 'Cormorant Garamond, serif',
                color: '#F5F0E8',
                fontSize: '1.2rem',
                fontWeight: 600,
                letterSpacing: '0.04em',
              }}
            >
              {businessName}
            </div>
            <div
              style={{
                color: '#C9A96E',
                fontSize: '0.58rem',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                marginTop: '0.15rem',
              }}
            >
              {tagline}
            </div>
          </div>
          <button
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
            style={{
              background: 'none',
              border: '1px solid rgba(201,169,110,0.4)',
              borderRadius: '0.25rem',
              padding: '0.35rem',
              cursor: 'pointer',
              color: '#C9A96E',
              lineHeight: 0,
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Drawer Links */}
        <nav
          style={{
            display: 'flex',
            flexDirection: 'column',
            padding: '1rem 0',
            flex: 1,
          }}
          aria-label="Mobile navigation"
        >
          {mainLinks.map((link, idx) => (
            <Link
              key={link.route}
              href={link.route}
              onClick={() => setMobileOpen(false)}
              style={{
                color: '#F5F0E8',
                textDecoration: 'none',
                fontSize: '0.8rem',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                fontWeight: 500,
                padding: '0.875rem 1.5rem',
                borderBottom: idx < mainLinks.length - 1 ? '1px solid rgba(201,169,110,0.1)' : 'none',
                transition: 'color 0.2s ease, background-color 0.2s ease',
                display: 'block',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color = '#C9A96E';
                (e.currentTarget as HTMLAnchorElement).style.backgroundColor = 'rgba(201,169,110,0.08)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color = '#F5F0E8';
                (e.currentTarget as HTMLAnchorElement).style.backgroundColor = 'transparent';
              }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Drawer CTA */}
        {ctaLink && (
          <div style={{ padding: '1.25rem 1.5rem', borderTop: '1px solid rgba(201,169,110,0.2)' }}>
            <Link
              href={ctaLink.route}
              onClick={() => setMobileOpen(false)}
              style={{
                display: 'block',
                textAlign: 'center',
                backgroundColor: '#C9A96E',
                color: '#1C1C1C',
                textDecoration: 'none',
                fontSize: '0.72rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                fontWeight: 700,
                padding: '0.85rem 1rem',
                borderRadius: '0.25rem',
                boxShadow: '0 3px 10px rgba(201,169,110,0.35)',
              }}
            >
              {ctaLink.label}
            </Link>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                marginTop: '1rem',
              }}
            >
              <Phone size={13} color="#C9A96E" />
              <a
                href={`tel:${phoneNumber.replace(/\D/g, '')}`}
                style={{
                  color: '#C9A96E',
                  fontSize: '0.75rem',
                  letterSpacing: '0.08em',
                  textDecoration: 'none',
                }}
              >
                {phoneNumber}
              </a>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-menu-btn {
            display: flex !important;
          }
        }
      `}</style>
    </>
  );
}