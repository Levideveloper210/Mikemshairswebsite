import { ArrowRight, Instagram, MessageCircle } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import { products, site, whatsappLink } from '../data/siteData.js';

const steps = [
  {
    title: 'Browse the collection',
    text: 'Look through the collection here and on Instagram until a look catches your eye.',
  },
  {
    title: 'Tap enquire on WhatsApp',
    text: 'Your message is already written and already names the look you selected.',
  },
  {
    title: 'Confirm with Mikems Hair',
    text: 'Confirm current availability and pricing directly with the team before you decide.',
  },
];

export default function Collection() {
  return (
    <section id="collection" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Our Collection"
          title="Find a look you love"
          copy="See a look you love? Tap enquire and we will confirm current availability and pricing on WhatsApp."
        />

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, index) => {
            const message = `Hello Mikems Hair, I am interested in ${product.name} from your website. Please send me more information about availability and price.`;
            return (
              <article
                key={product.id}
                className="reveal group overflow-hidden rounded-[1.75rem] bg-cream shadow-card transition duration-500 hover:-translate-y-1.5 hover:shadow-soft"
                style={{ transitionDelay: `${index * 60}ms` }}
              >
                <div className="overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.alt}
                    className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-display text-2xl font-bold text-charcoal">{product.name}</h3>
                    <span className="h-px w-10 shrink-0 bg-gold" aria-hidden="true" />
                  </div>
                  <p className="mt-3 leading-relaxed text-charcoal/70">{product.description}</p>
                  <p className="mt-5 text-sm font-semibold uppercase tracking-[0.2em] text-burgundy">
                    {product.price}
                  </p>
                  <a
                    href={whatsappLink(message)}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 flex items-center justify-center gap-2 rounded-full bg-burgundy px-5 py-3 font-semibold text-cream transition hover:bg-charcoal focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                    aria-label={`Enquire about ${product.name} on WhatsApp`}
                  >
                    <MessageCircle size={19} aria-hidden="true" />
                    Enquire on WhatsApp
                  </a>
                </div>
              </article>
            );
          })}

          <article className="reveal flex flex-col justify-center rounded-[1.75rem] bg-charcoal p-8 text-cream shadow-card">
            <p className="font-script text-5xl text-gold">Mikems Hair</p>
            <h3 className="mt-5 font-display text-3xl font-bold">Looking for something specific?</h3>
            <p className="mt-4 leading-relaxed text-cream/75">
              Tell us what you have in mind, or send a screenshot from Instagram, and ask what is
              currently available.
            </p>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-gold px-5 py-3 font-semibold text-charcoal transition hover:bg-goldLight focus:outline-none focus-visible:ring-2 focus-visible:ring-cream"
            >
              <MessageCircle size={19} aria-hidden="true" />
              Ask on WhatsApp
            </a>
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-full border border-cream/30 px-5 py-3 font-semibold text-cream transition hover:border-gold hover:text-goldLight focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <Instagram size={19} aria-hidden="true" />
              See {site.instagramHandle}
            </a>
          </article>
        </div>

        <ol className="reveal mt-16 grid gap-6 rounded-[2rem] bg-cream p-8 md:grid-cols-3 md:p-10">
          {steps.map((step, index) => (
            <li key={step.title} className="flex gap-4">
              <span className="font-display text-4xl font-bold text-gold">{index + 1}</span>
              <span>
                <span className="flex items-center gap-2 font-display text-xl font-bold text-charcoal">
                  {step.title}
                  {index < steps.length - 1 ? (
                    <ArrowRight size={17} className="hidden text-gold md:block" aria-hidden="true" />
                  ) : null}
                </span>
                <span className="mt-2 block leading-relaxed text-charcoal/70">{step.text}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
