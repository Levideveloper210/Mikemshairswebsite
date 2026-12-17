import { MessageCircle } from 'lucide-react';
import { whatsappLink } from '../data/siteData.js';

export default function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Mikems Hair on WhatsApp"
      className="fixed bottom-5 right-5 z-[60] inline-flex items-center gap-2 rounded-full bg-[#1FA855] px-4 py-3.5 font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-[#178a45] focus:outline-none focus-visible:ring-2 focus-visible:ring-charcoal"
    >
      <MessageCircle size={24} aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp us</span>
    </a>
  );
}
