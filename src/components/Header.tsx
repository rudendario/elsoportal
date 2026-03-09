"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { restaurante } from "@/data/restaurante";
import { PhoneIcon } from "@/components/Icons";

const nav = [
  { label: "Inicio",    href: "/" },
  { label: "Carta",     href: "/carta" },
  { label: "Menús",     href: "/menus" },
  { label: "Reservas",  href: "/reservas" },
  { label: "Contacto",  href: "/contacto" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-brand-warm/95 backdrop-blur border-b border-brand-cream shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16 md:h-20">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 shrink-0" aria-label="El Soportal Pedraza — Inicio">
          <Image
            src="/img/logo.png"
            alt="Logo El Soportal Pedraza"
            width={64}
            height={64}
            className="w-9 h-9 md:w-14 md:h-14 object-contain"
          />
          <span className="font-serif text-lg text-brand-dark leading-tight">
            El Soportal<br />
            <span className="text-brand-olive text-xs tracking-widest font-sans uppercase">Pedraza</span>
          </span>
        </Link>

        {/* Nav desktop */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Navegación principal">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-brand-dark hover:text-brand-olive transition-colors tracking-wide uppercase"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* CTA teléfono desktop */}
        <a
          href={`tel:${restaurante.contacto.telefonoRaw}`}
          className="hidden md:inline-flex items-center gap-2 bg-brand-dark text-brand-warm px-4 py-2 text-sm font-semibold tracking-wide hover:bg-brand-brown transition-colors"
          aria-label={`Llamar al ${restaurante.contacto.telefono}`}
        >
          <PhoneIcon />
          {restaurante.contacto.telefono}
        </a>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 text-brand-dark"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
        >
          {open ? <XIcon /> : <MenuIcon />}
        </button>
      </div>

      {/* Mobile nav */}
      {open && (
        <div className="md:hidden border-t border-brand-cream bg-brand-warm px-4 pb-4">
          <nav className="flex flex-col gap-1 pt-2" aria-label="Menú móvil">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-3 text-brand-dark font-medium border-b border-brand-cream/60 hover:text-brand-olive transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <a
            href={`tel:${restaurante.contacto.telefonoRaw}`}
            className="mt-4 flex items-center justify-center gap-2 bg-brand-dark text-brand-warm py-3 font-semibold text-sm tracking-wide"
          >
            <PhoneIcon />
            {restaurante.contacto.telefono}
          </a>
        </div>
      )}
    </header>
  );
}

function MenuIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}
