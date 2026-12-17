export const site = {
  name: 'Mikems Hair',
  category: 'Hair Extensions Supplier',
  address: 'Maris Junction, 273 Ikenegbu Layout, Owerri 460112, Imo State, Nigeria',
  shortAddress: 'Maris Junction, 273 Ikenegbu Layout, Owerri',
  phoneDisplay: '0813 507 9396',
  phoneHref: 'tel:+2348135079396',
  whatsappNumber: '2348135079396',
  email: 'mikemshair@gmail.com',
  instagramHandle: '@mikems__hair',
  instagramUrl: 'https://www.instagram.com/mikems__hair/',
  facebookName: 'Mikemshair',
  facebookUrl: 'https://www.facebook.com/search/top?q=Mikemshair',
  hours: 'Closes at 7 PM',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Mikems+Hair+273+Ikenegbu+Layout+Owerri',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Mikems+Hair+273+Ikenegbu+Layout+Owerri&output=embed',
};

export const generalWhatsAppMessage =
  'Hello Mikems Hair, I am interested in your hair extensions. Please send me more information about your available products and prices.';

export const whatsappLink = (message = generalWhatsAppMessage) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Our Collection', href: '#collection' },
  { label: 'Why Choose Us', href: '#why-choose-us' },
  { label: 'Contact', href: '#contact' },
];

// Replace the image, name, description and price line here when the real
// catalogue is ready. Keep "Contact us for pricing" until prices are confirmed.
export const products = [
  {
    id: 'look-01',
    name: 'Collection Look 01',
    image: '/images/collection-look-01.webp',
    alt: 'Collection Look 01 hair extensions from Mikems Hair in Owerri',
    description: 'See a look you love? Enquire and confirm current availability and pricing directly with Mikems Hair.',
    price: 'Contact us for pricing',
  },
  {
    id: 'look-02',
    name: 'Collection Look 02',
    image: '/images/collection-look-02.webp',
    alt: 'Collection Look 02 hair extensions from Mikems Hair in Owerri',
    description: 'A polished option to discuss with the team before you decide. Ask about availability on WhatsApp.',
    price: 'Contact us for pricing',
  },
  {
    id: 'look-03',
    name: 'Collection Look 03',
    image: '/images/collection-look-03.webp',
    alt: 'Collection Look 03 hair extensions from Mikems Hair in Owerri',
    description: 'Explore this look, then message Mikems Hair for the details that matter to you.',
    price: 'Contact us for pricing',
  },
  {
    id: 'look-04',
    name: 'Collection Look 04',
    image: '/images/collection-look-04.webp',
    alt: 'Collection Look 04 hair extensions from Mikems Hair in Owerri',
    description: 'Tap enquire and the message will already name this look, so the conversation starts in the right place.',
    price: 'Contact us for pricing',
  },
  {
    id: 'look-05',
    name: 'Collection Look 05',
    image: '/images/collection-look-05.webp',
    alt: 'Collection Look 05 hair extensions from Mikems Hair in Owerri',
    description: 'Not sure if this is the right option for you? Ask Mikems Hair directly on WhatsApp.',
    price: 'Contact us for pricing',
  },
];

export const galleryImages = [
  {
    src: '/images/mikems-shop-hero.jpg',
    alt: 'Inside Mikems Hair shop in Ikenegbu Layout, Owerri, with hair extensions on display',
    caption: 'Inside Mikems Hair, Ikenegbu Layout, Owerri',
  },
  {
    src: '/images/collection-look-01.webp',
    alt: 'Collection Look 01 at Mikems Hair, Owerri',
    caption: 'Collection Look 01',
  },
  {
    src: '/images/collection-look-02.webp',
    alt: 'Collection Look 02 at Mikems Hair, Owerri',
    caption: 'Collection Look 02',
  },
  {
    src: '/images/collection-look-03.webp',
    alt: 'Collection Look 03 at Mikems Hair, Owerri',
    caption: 'Collection Look 03',
  },
  {
    src: '/images/collection-look-04.webp',
    alt: 'Collection Look 04 at Mikems Hair, Owerri',
    caption: 'Collection Look 04',
  },
  {
    src: '/images/collection-look-05.webp',
    alt: 'Collection Look 05 at Mikems Hair, Owerri',
    caption: 'Collection Look 05',
  },
  {
    src: '/images/gallery-editorial.webp',
    alt: 'Hair extensions editorial look for Mikems Hair, Owerri',
    caption: 'Mikems Hair, Owerri',
  },
  {
    src: '/images/hair-detail.webp',
    alt: 'Hair extension bundles detail for Mikems Hair, Owerri',
    caption: 'Hair detail',
  },
];
