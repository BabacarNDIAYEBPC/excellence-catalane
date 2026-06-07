import { useLocation } from "wouter";
import { Phone, MessageCircle } from "lucide-react";
import { PHONE_HREF, PHONE_DISPLAY, WHATSAPP_HREF } from "@/lib/constants";

export default function FloatingCTAs() {
  const [location] = useLocation();
  if (location.startsWith("/contact")) return null;

  return (
    <div className="fixed bottom-5 right-4 z-30 flex items-center gap-2">

      {/* WhatsApp */}
      <a
        href={WHATSAPP_HREF}
        target="_blank"
        rel="noopener noreferrer"
        className="relative w-14 h-14 rounded-full bg-[#25D366] text-white shadow-xl flex items-center justify-center hover:scale-105 transition-transform"
        aria-label="Écrire sur WhatsApp"
      >
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-25" />
        <MessageCircle className="w-6 h-6 relative z-10" />
      </a>

      {/* Téléphone — icône seule sur mobile, numéro visible sur desktop */}
      <a
        href={PHONE_HREF}
        className="relative flex items-center gap-2 h-14 w-14 lg:w-auto lg:px-5 rounded-full bg-primary text-white shadow-xl justify-center hover:scale-105 transition-transform"
        aria-label={`Appeler le ${PHONE_DISPLAY}`}
      >
        <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-25" />
        <Phone className="w-6 h-6 relative z-10 flex-shrink-0" />
        <span className="hidden lg:block relative z-10 font-semibold text-sm whitespace-nowrap pr-1">
          {PHONE_DISPLAY}
        </span>
      </a>
    </div>
  );
}
