import { useState } from 'react';
import {
  Clock,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import { products, site, whatsappLink } from '../data/siteData.js';

const inputClass =
  'w-full rounded-2xl border border-charcoal/15 bg-cream px-4 py-3 text-charcoal placeholder:text-charcoal/40 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/40';

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', interest: 'General enquiry', message: '' });
  const [errors, setErrors] = useState({});

  const cards = [
    { icon: Phone, label: 'Phone', value: site.phoneDisplay, href: site.phoneHref },
    { icon: MessageCircle, label: 'WhatsApp', value: site.phoneDisplay, href: whatsappLink() },
    { icon: Mail, label: 'Email', value: site.email, href: `mailto:${site.email}` },
    { icon: Instagram, label: 'Instagram', value: site.instagramHandle, href: site.instagramUrl },
    { icon: Facebook, label: 'Facebook', value: site.facebookName, href: site.facebookUrl },
    { icon: MapPin, label: 'Visit us', value: site.address, href: site.mapsUrl },
  ];

  const update = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => ({ ...current, [field]: '' }));
  };

  const onSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (form.phone.trim() && form.phone.replace(/\D/g, '').length < 7) {
      nextErrors.phone = 'Please enter a valid phone number, or leave this blank.';
    }
    if (!form.message.trim()) nextErrors.message = 'Please write a short message.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const lines = [
      'Hello Mikems Hair, my name is ' + form.name.trim() + '.',
      'I am interested in: ' + form.interest + '.',
      form.message.trim(),
    ];
    if (form.phone.trim()) lines.push('My phone number is ' + form.phone.trim() + '.');
    window.open(whatsappLink(lines.join('\n')), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="bg-cream py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Talk to Mikems Hair"
          copy="Call, message, visit the shop in Ikenegbu Layout, or send the form and continue on WhatsApp."
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_1.05fr]">
          <div className="reveal">
            <div className="grid gap-4 sm:grid-cols-2">
              {cards.map((card) => {
                const Icon = card.icon;
                const external = card.href.startsWith('http');
                return (
                  <a
                    key={card.label}
                    href={card.href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noreferrer' : undefined}
                    className="rounded-[1.5rem] border border-charcoal/10 bg-white p-5 transition hover:-translate-y-0.5 hover:border-gold hover:shadow-card focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    <span className="inline-flex rounded-full bg-charcoal p-2.5 text-gold">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <span className="mt-4 block text-xs font-semibold uppercase tracking-[0.25em] text-charcoal/50">
                      {card.label}
                    </span>
                    <span className="mt-1.5 block font-medium leading-relaxed text-charcoal">
                      {card.value}
                    </span>
                  </a>
                );
              })}
            </div>

            <p className="mt-5 flex items-center gap-2.5 font-medium text-charcoal/75">
              <Clock size={19} className="text-gold" aria-hidden="true" />
              {site.hours}
            </p>

            <div className="mt-6 overflow-hidden rounded-[1.5rem] shadow-card">
              <iframe
                title="Map to Mikems Hair, 273 Ikenegbu Layout, Owerri"
                src={site.mapsEmbedUrl}
                className="h-72 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 font-semibold text-burgundy underline decoration-gold decoration-2 underline-offset-4 hover:text-charcoal"
            >
              <MapPin size={18} aria-hidden="true" />
              Get directions to Mikems Hair
            </a>
          </div>

          <form
            onSubmit={onSubmit}
            noValidate
            className="reveal rounded-[2rem] bg-white p-7 shadow-soft md:p-9"
          >
            <h3 className="font-display text-3xl font-bold text-charcoal">Send an enquiry</h3>
            <p className="mt-3 leading-relaxed text-charcoal/70">
              Fill this in and it opens WhatsApp with your message ready to send. Nothing is
              submitted silently.
            </p>

            <div className="mt-7 space-y-5">
              <div>
                <label htmlFor="name" className="mb-2 block font-medium text-charcoal">
                  Your name
                </label>
                <input
                  id="name"
                  name="name"
                  autoComplete="name"
                  value={form.name}
                  onChange={update('name')}
                  placeholder="e.g. Adaeze"
                  className={inputClass}
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name ? <p className="mt-2 text-sm text-red-700">{errors.name}</p> : null}
              </div>

              <div>
                <label htmlFor="phone" className="mb-2 block font-medium text-charcoal">
                  Phone number <span className="font-normal text-charcoal/50">(optional)</span>
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={update('phone')}
                  placeholder="e.g. 0803 000 0000"
                  className={inputClass}
                  aria-invalid={Boolean(errors.phone)}
                />
                {errors.phone ? <p className="mt-2 text-sm text-red-700">{errors.phone}</p> : null}
              </div>

              <div>
                <label htmlFor="interest" className="mb-2 block font-medium text-charcoal">
                  I am interested in
                </label>
                <select
                  id="interest"
                  name="interest"
                  value={form.interest}
                  onChange={update('interest')}
                  className={inputClass}
                >
                  <option>General enquiry</option>
                  {products.map((product) => (
                    <option key={product.id}>{product.name}</option>
                  ))}
                  <option>Something specific</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block font-medium text-charcoal">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={form.message}
                  onChange={update('message')}
                  placeholder="Hello Mikems Hair, please tell me more about availability and price."
                  className={inputClass}
                  aria-invalid={Boolean(errors.message)}
                />
                {errors.message ? (
                  <p className="mt-2 text-sm text-red-700">{errors.message}</p>
                ) : null}
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-burgundy px-6 py-4 font-semibold text-cream transition hover:bg-charcoal focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <MessageCircle size={20} aria-hidden="true" />
                Send via WhatsApp
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
