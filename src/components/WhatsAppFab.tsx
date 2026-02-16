"use client";

import Link from "next/link";
import { FiMessageCircle } from "react-icons/fi";
import { site } from "@/data/site";

const whatsappUrl = `https://wa.me/${site.whatsapp.replace(/\D/g, "")}`;

export function WhatsAppFab() {
  return (
    <Link
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110 focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
      aria-label="Contactar por WhatsApp"
    >
      <FiMessageCircle className="h-7 w-7" aria-hidden />
    </Link>
  );
}
