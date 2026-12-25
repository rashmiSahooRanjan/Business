"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface FloatingWhatsAppProps {
  whatsappNumber: string;
}

export function FloatingWhatsApp({ whatsappNumber }: FloatingWhatsAppProps) {
  const url = buildWhatsAppUrl(
    whatsappNumber,
    "Hello Sahoo Interior Solution, I would like to enquire about your products and interior services."
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Sahoo Interior Solution on WhatsApp"
      className="fixed bottom-5 right-5 z-40 group flex items-center gap-2.5 rounded-full bg-[#1F7A4D] text-white px-4 py-3 shadow-elevated hover:bg-[#196640] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#1F7A4D]"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="text-sm font-medium hidden sm:inline tracking-wide">
        WhatsApp Us
      </span>
    </a>
  );
}
