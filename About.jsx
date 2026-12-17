import { Instagram, MapPin, MessageCircle } from 'lucide-react';
import { site, whatsappLink } from '../data/siteData.js';

export default function About() {
  const details = [
    { icon: MapPin, label: 'Visit us', value: site.address, href: site.mapsUrl },
    { icon: MessageCircle, label: 'WhatsApp', value: site.phoneDisplay, href: whatsappLink() },
    { icon: Instagram, label: 'Instagram', value: site.instagramHandle, href: site.instagramUrl },
  ];

  return (
    <section id="about" className="bg-cream py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:px-8">
        <figure className="reveal">
          <div className="overflow-hidden rounded-[2rem] shadow-soft">
            <img
              src="/images/mikems-shop-hero.jpg"
              alt="Inside Mikems Hair in Ikenegbu Layout, Owerri"
              className="aspect-[4/3] w-full object-cover object-[center_25%]"
              loading="lazy"
            />
          </div>
          <figcaption className="mt-4 text-center text-sm tracking-wide text-charcoal/60">
            Inside Mikems Hair, Ikenegbu Layout, Owerri
          </figcaption>
        </figure>

        <div className="reveal">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold">About Us</p>
          <h2 className="mt-4 font-display text-4xl font-bold leading-tight text-charcoal md:text-5xl">
            A hair extensions supplier in the heart of Owerri
          </h2>
          <div className="mt-6 h-px w-24 bg-gold" aria-hidden="true" />
          <p className="mt-7 text-lg leading-relaxed text-charcoal/75">
            Mikems Hair is a hair extensions supplier at Maris Junction, Ikenegbu Layout, Owerri.
            Browse the collection here, see more on Instagram, then speak directly with the team on
            WhatsApp, by phone, or in person to find the right option for you.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-charcoal/75">
            No guesswork and no pressure. Send a message with the look you are interested in and
            confirm current availability and pricing before you decide.
          </p>

          <div className="mt-9 space-y-4">
            {details.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-4 rounded-2xl border border-charcoal/10 bg-white/70 p-4 transition hover:border-gold hover:shadow-card focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <span className="rounded-full bg-charcoal p-2.5 text-gold">
                    <Icon size={19} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-[0.25em] text-charcoal/50">
                      {item.label}
                    </span>
                    <span className="mt-1 block font-medium text-charcoal">{item.value}</span>
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
