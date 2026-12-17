import { Instagram, MessageCircle, Quote } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import { site, whatsappLink } from '../data/siteData.js';

export default function Reviews() {
  return (
    <section id="reviews" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading eyebrow="Customer Reviews" title="Your experience matters" />
        <div className="reveal mx-auto mt-14 max-w-3xl rounded-[2rem] border border-dashed border-gold bg-cream px-7 py-12 text-center">
          <span className="inline-flex rounded-full bg-charcoal p-3.5 text-gold">
            <Quote size={26} aria-hidden="true" />
          </span>
          <h3 className="mt-6 font-display text-3xl font-bold text-charcoal">
            Shopped with Mikems Hair?
          </h3>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-charcoal/70">
            We would love to hear about your experience. Send us a message, and with your
            permission, your review can be featured here.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href={whatsappLink(
                'Hello Mikems Hair, I would like to share my experience shopping with you.',
              )}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-burgundy px-6 py-3 font-semibold text-cream transition hover:bg-charcoal focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <MessageCircle size={19} aria-hidden="true" />
              Message us on WhatsApp
            </a>
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-charcoal/20 px-6 py-3 font-semibold text-charcoal transition hover:border-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <Instagram size={19} aria-hidden="true" />
              See us on Instagram
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
