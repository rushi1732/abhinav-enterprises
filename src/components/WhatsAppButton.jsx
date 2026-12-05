import { MessageCircle } from 'lucide-react';
import { siteConfig } from '../data/siteData';

/**
 * Floating WhatsApp contact button with accessible label and 48px+ touch target.
 */
export function WhatsAppButton() {
  const { whatsappNumber, whatsappDefaultMessage } = siteConfig.contact;
  const href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappDefaultMessage
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Abhinav Enterprises on WhatsApp"
      className="fixed bottom-5 right-5 z-40 group inline-flex items-center gap-2.5 rounded-full bg-[#15803D] hover:bg-[#166534] text-white shadow-lg shadow-brand-green/20 px-4 py-3 min-h-[50px] min-w-[50px] border border-white/25 transition-all duration-200 hover:-translate-y-0.5"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline text-sm font-semibold tracking-tight pr-1">
        WhatsApp Us
      </span>
    </a>
  );
}
