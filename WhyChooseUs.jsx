import { Images, MapPin, MessagesSquare, PhoneCall } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';

const items = [
  {
    icon: MapPin,
    title: 'Based in Owerri',
    text: 'Visit Mikems Hair at Maris Junction, 273 Ikenegbu Layout, and see the collection in person.',
  },
  {
    icon: MessagesSquare,
    title: 'Direct conversation',
    text: 'Ask your questions on WhatsApp and confirm availability and pricing before you decide.',
  },
  {
    icon: Images,
    title: 'Explore before you enquire',
    text: 'Browse the looks on this website and on Instagram, then enquire about the exact look you like.',
  },
  {
    icon: PhoneCall,
    title: 'Easy to reach',
    text: 'Phone, WhatsApp, email and social media are all in one place, so getting in touch is simple.',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="bg-charcoal py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Why choose Mikems Hair?"
          copy="A real shop in Owerri, a collection you can explore, and a direct line to the team."
          dark
        />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, index) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="reveal rounded-[1.75rem] border border-white/10 bg-white/5 p-7 transition duration-500 hover:-translate-y-1 hover:border-gold/60"
                style={{ transitionDelay: `${index * 60}ms` }}
              >
                <span className="inline-flex rounded-full bg-gold p-3 text-charcoal">
                  <Icon size={24} aria-hidden="true" />
                </span>
                <h3 className="mt-6 font-display text-2xl font-bold text-cream">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-cream/70">{item.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
