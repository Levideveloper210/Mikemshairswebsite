import { useEffect, useState } from 'react';
import { Clock, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { navLinks, site, whatsappLink } from '../data/siteData.js';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <div className="bg-burgundy text-cream">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-1 px-5 py-2 text-center text-xs tracking-wide md:justify-between lg:px-8">
          <p>Hair Extensions Supplier · Ikenegbu Layout, Owerri</p>
          <p className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <Clock size={14} aria-hidden="true" /> {site.hours}
            </span>
            <a href={site.phoneHref} className="inline-flex items-center gap-1.5 hover:text-goldLight">
              <Phone size={14} aria-hidden="true" /> {site.phoneDisplay}
            </a>
          </p>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 bg-charcoal/95 backdrop-blur transition-shadow ${
          scrolled ? 'shadow-soft' : ''
        }`}
      >
        <nav
          className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 lg:px-8"
          aria-label="Main navigation"
        >
          <a href="#home" className="flex flex-col leading-none" aria-label="Mikems Hair home">
            <span className="font-script text-4xl text-gold">Mikems Hair</span>
            <span className="mt-1 text-[10px] font-semibold tracking-[0.4em] text-cream/70">
              OWERRI
            </span>
          </a>

          <div className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium tracking-wide text-cream/85 transition hover:text-goldLight focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-charcoal transition hover:bg-goldLight focus:outline-none focus-visible:ring-2 focus-visible:ring-cream sm:inline-flex"
            >
              <MessageCircle size={18} aria-hidden="true" />
              Shop Now
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="inline-flex rounded-full border border-white/20 p-2.5 text-cream transition hover:border-gold hover:text-goldLight focus:outline-none focus-visible:ring-2 focus-visible:ring-gold lg:hidden"
            >
              {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </nav>

        {open ? (
          <div className="border-t border-white/10 px-5 pb-6 pt-2 lg:hidden">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="block border-b border-white/5 py-3.5 text-base font-medium text-cream/90 hover:text-goldLight"
              >
                {link.label}
              </a>
            ))}
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
              className="mt-5 flex items-center justify-center gap-2 rounded-full bg-gold px-5 py-3 font-semibold text-charcoal"
            >
              <MessageCircle size={19} aria-hidden="true" />
              Shop via WhatsApp
            </a>
          </div>
        ) : null}
      </header>
    </>
  );
}
