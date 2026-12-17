import { Facebook, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { navLinks, site, whatsappLink } from '../data/siteData.js';

export default function Footer() {
  const year = new Date().getFullYear();
  const socials = [
    { icon: Instagram, label: 'Mikems Hair on Instagram', href: site.instagramUrl },
    { icon: Facebook, label: 'Mikemshair on Facebook', href: site.facebookUrl },
    { icon: MessageCircle, label: 'Mikems Hair on WhatsApp', href: whatsappLink() },
    { icon: Mail, label: 'Email Mikems Hair', href: `mailto:${site.email}` },
  ];

  return (
    <footer className="bg-charcoal text-cream">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-3 lg:px-8">
        <div>
          <p className="font-script text-5xl text-gold">Mikems Hair</p>
          <p className="mt-2 text-[10px] font-semibold tracking-[0.4em] text-cream/60">OWERRI</p>
          <p className="mt-5 max-w-sm leading-relaxed text-cream/70">
            Hair extensions supplier in Ikenegbu Layout, Owerri. Elevate Your Beauty. Experience
            the Difference.
          </p>
          <div className="mt-6 flex gap-3">
            {socials.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="rounded-full border border-white/20 p-3 text-cream transition hover:border-gold hover:text-goldLight focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <Icon size={20} aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>

        <nav aria-label="Footer navigation">
          <h3 className="text-xs font-semibold uppercase tracking-[0.35em] text-gold">Explore</h3>
          <ul className="mt-6 space-y-3.5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-cream/80 transition hover:text-goldLight">
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#gallery" className="text-cream/80 transition hover:text-goldLight">
                Gallery
              </a>
            </li>
          </ul>
        </nav>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.35em] text-gold">Contact</h3>
          <ul className="mt-6 space-y-4 text-cream/80">
            <li className="flex gap-3">
              <MapPin size={19} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
              <span>{site.address}</span>
            </li>
            <li>
              <a href={site.phoneHref} className="flex gap-3 hover:text-goldLight">
                <Phone size={19} className="shrink-0 text-gold" aria-hidden="true" />
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex gap-3 hover:text-goldLight">
                <Mail size={19} className="shrink-0 text-gold" aria-hidden="true" />
                {site.email}
              </a>
            </li>
          </ul>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noreferrer"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-semibold text-charcoal transition hover:bg-goldLight focus:outline-none focus-visible:ring-2 focus-visible:ring-cream"
          >
            <MessageCircle size={19} aria-hidden="true" />
            Shop via WhatsApp
          </a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-6 text-sm text-cream/55 lg:px-8">
          <p>© {year} Mikems Hair, Owerri. All rights reserved.</p>
          <p>{site.hours}</p>
        </div>
      </div>
    </footer>
  );
}
