import { MessageCircle } from "lucide-react";
import { waLink } from "@/lib/site";

export function WhatsAppFab() {
  return (
    <a
      href={waLink("Halo admin, saya ingin berkonsultasi mengenai service.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Konsultasi gratis via WhatsApp"
      className="fixed right-4 bottom-4 z-30 flex items-center gap-2 rounded-full bg-[#25D366] py-3 pr-5 pl-4 font-semibold text-white shadow-lg shadow-black/20 transition-transform hover:-translate-y-0.5 sm:right-6 sm:bottom-6"
    >
      <MessageCircle className="size-5" aria-hidden />
      <span className="hidden sm:inline">Konsultasi Gratis</span>
    </a>
  );
}
