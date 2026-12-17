import { ArrowRight, Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { site, whatsappLink } from '../data/siteData.js';

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-[92svh] items-end overflow-hidden bg-charcoal">
      <img
        src="/images/mikems-shop-hero.jpg"
        alt="Inside Mikems Hair shop in Ikenegbu Layout, Owerri, with hair extensions on display under the gold Mikems Hair sign"
        className="absolute inset-0 h-full w-full object-cover object-[center_18%] md:object-[center_28%]"
        loading="eager"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/55 to-charcoal/15"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-charcoal/70 via-charcoal/25 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-10 pt-40 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-goldLight">
            Mikems Hair · Owerri
          </p>
          <h1 className="mt-5 font-display text-5xl font-bold leading-[1.05] text-cream md:text-7xl">
            Elevate Your Beauty. Experience the Difference.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream/85 md:text-xl">
            Discover beautiful hair extensions with Mikems Hair. Explore our collection and get in
            touch to find the right option for you.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href="#collection"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 font-semibold text-charcoal transition hover:bg-goldLight focus:outline-none focus-visible:ring-2 focus-visible:ring-cream"
            >
              Explore Our Collection
              <ArrowRight size={19} aria-hidden="true" />
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/50 bg-charcoal/35 px-7 py-3.5 font-semibold text-cream backdrop-blur transition hover:border-gold hover:text-goldLight focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <MessageCircle size={19} aria-hidden="true" />
              Shop via WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-14 grid gap-3 border-t border-white/20 pt-6 text-sm text-cream/90 backdrop-blur-sm md:grid-cols-3">
          <p className="flex items-center gap-2.5">
            <MapPin size={18} className="shrink-0 text-gold" aria-hidden="true" />
            {site.shortAddress}
          </p>
          <p className="flex items-center gap-2.5">
            <Clock size={18} className="shrink-0 text-gold" aria-hidden="true" />
            {site.hours}
          </p>
          <a href={site.phoneHref} className="flex items-center gap-2.5 hover:text-goldLight">
            <Phone size={18} className="shrink-0 text-gold" aria-hidden="true" />
            WhatsApp {site.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
