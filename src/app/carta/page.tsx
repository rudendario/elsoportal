"use client";

import { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { menu, type Plato } from "@/data/menu";
import { restaurante } from "@/data/restaurante";
import { AlergenoIcono, LeyendaAlergenos, ALERGENOS_CARTA } from "@/components/Alergenos";
import { PhoneIcon } from "@/components/Icons";

const SECCIONES_CARTA = menu.secciones.filter((s) => s.nombre !== "MENÚ DEGUSTACIÓN");
const CATEGORIAS = [...SECCIONES_CARTA.map((s) => s.nombre)];

export default function CartaPage() {
  const [busqueda, setBusqueda] = useState("");
  const [categoriaActiva, setCategoriaActiva] = useState("Todo");
  const [platoModal, setPlatoModal] = useState<Plato | null>(null);

  const seccionesFiltradas = useMemo(() => {
    const q = busqueda.toLowerCase().trim();
    return SECCIONES_CARTA
      .filter((s) => categoriaActiva === "Todo" || s.nombre === categoriaActiva)
      .map((s) => ({
        ...s,
        platos: q
          ? s.platos.filter(
              (p) =>
                p.nombre.toLowerCase().includes(q) ||
                (p.descripcion?.toLowerCase().includes(q) ?? false)
            )
          : s.platos,
      }))
      .filter((s) => s.platos.length > 0);
  }, [busqueda, categoriaActiva]);

  return (
    <>
      {/* Hero */}
      <section className="relative h-64 md:h-80 flex items-end" aria-label="Nuestra carta">
        <Image
          src="/img/lena-cazuelas-barro-horno-asador.jpg"
          alt="Horno de leña con cazuelas de barro — El Soportal Pedraza"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pb-12 w-full">
          <p className="section-subtitle text-brand-cream/70 mb-2">Restaurante El Soportal · Pedraza</p>
          <h1 className="font-serif text-4xl md:text-5xl text-white">Nuestra Carta</h1>
        </div>
      </section>

      {/* Filtros */}
      <div className="sticky top-16 md:top-20 z-30 bg-brand-warm border-b border-brand-cream shadow-sm px-4 sm:px-6 py-3">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-dark/40 w-4 h-4" />
            <input
              type="search"
              placeholder="Buscar plato…"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 border border-brand-cream bg-white text-brand-dark text-sm focus:outline-none focus:ring-2 focus:ring-brand-olive"
              aria-label="Buscar plato en la carta"
            />
          </div>
          <nav className="flex gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none" aria-label="Filtrar por categoría">
            {CATEGORIAS.map((cat) => (
              <button
                key={cat}
                onClick={() => { setCategoriaActiva(cat); setBusqueda(""); }}
                className={`shrink-0 px-3 py-2 text-xs font-semibold uppercase tracking-wide border transition-colors whitespace-nowrap ${
                  categoriaActiva === cat
                    ? "bg-brand-dark text-brand-warm border-brand-dark"
                    : "border-brand-cream text-brand-dark/70 hover:border-brand-dark hover:text-brand-dark"
                }`}
                aria-pressed={categoriaActiva === cat}
              >
                {cat === "Todo" ? "Todo" : cat.split(" ").at(-1)}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Contenido */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 md:py-14 pb-32 md:pb-16">
        {seccionesFiltradas.length === 0 ? (
          <div className="text-center py-20 text-brand-dark/50">
            <p className="text-xl font-serif mb-2">Sin resultados</p>
            <p className="text-sm">Prueba con otro término o selecciona &quot;Todo&quot;.</p>
          </div>
        ) : (
          <div className="space-y-16">
            {seccionesFiltradas.map((seccion) => (
              <section key={seccion.nombre} aria-labelledby={`sec-${seccion.nombre}`}>

                {/* Cabecera de sección */}
                {seccion.imagen && (
                  <div className="relative h-40 md:h-52 overflow-hidden mb-6">
                    <Image
                      src={seccion.imagen}
                      alt={seccion.nombre}
                      fill
                      sizes="(max-width: 1024px) 100vw, 1024px"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-brand-dark/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 p-5">
                      <h2
                        id={`sec-${seccion.nombre}`}
                        className="font-serif text-2xl md:text-3xl text-white"
                      >
                        {seccion.nombre}
                      </h2>
                      {seccion.descripcion && (
                        <p className="text-brand-cream/70 text-sm mt-0.5">{seccion.descripcion}</p>
                      )}
                    </div>
                  </div>
                )}

                {!seccion.imagen && (
                  <div className="flex items-baseline gap-4 mb-5 border-b border-brand-cream pb-3">
                    <h2
                      id={`sec-${seccion.nombre}`}
                      className="font-serif text-2xl md:text-3xl text-brand-dark"
                    >
                      {seccion.nombre}
                    </h2>
                    {seccion.descripcion && (
                      <span className="text-brand-olive text-sm italic">{seccion.descripcion}</span>
                    )}
                  </div>
                )}

                {/* Lista de platos */}
                <ul className="divide-y divide-brand-cream/60">
                  {seccion.platos.map((plato, idx) => (
                    <li key={plato.nombre}>
                      <button
                        onClick={() => setPlatoModal(plato)}
                        className={`w-full text-left flex items-center justify-between gap-4 py-4 px-3 transition-colors hover:bg-brand-warm-2 group ${
                          idx % 2 === 0 ? "bg-white" : "bg-brand-warm"
                        }`}
                        aria-label={`Ver detalles de ${plato.nombre}`}
                      >
                        <div className="flex-1 min-w-0">
                          <span className="font-medium text-brand-dark group-hover:text-brand-brown transition-colors">
                            {plato.nombre}
                          </span>
                          {plato.descripcion && (
                            <p className="text-brand-dark/50 text-sm mt-0.5 leading-snug">{plato.descripcion}</p>
                          )}
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          {plato.alergenos?.map((a) => (
                            <AlergenoIcono key={a} alergeno={a} />
                          ))}
                          <ChevronIcon />
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}

        {/* Leyenda alérgenos */}
        <div className="mt-16">
          <LeyendaAlergenos alergenos={ALERGENOS_CARTA} />
        </div>

        {/* CTA */}
        <div className="mt-12 text-center border-t border-brand-cream pt-10">
          <p className="text-brand-dark/60 mb-4 text-sm">Los precios se consultan directamente en el restaurante.</p>
          <a
            href={`tel:${restaurante.contacto.telefonoRaw}`}
            className="btn-primary"
            aria-label={`Reservar llamando al ${restaurante.contacto.telefono}`}
          >
            <PhoneIcon /> Reservar: {restaurante.contacto.telefono}
          </a>
          <div className="mt-4">
            <Link href="/menus" className="text-brand-olive text-sm hover:underline">
              Ver menú degustación →
            </Link>
          </div>
        </div>
      </div>

      {/* Modal */}
      {platoModal && (
        <PlatoModal plato={platoModal} onClose={() => setPlatoModal(null)} />
      )}
    </>
  );
}

function PlatoModal({ plato, onClose }: { plato: Plato; onClose: () => void }) {
  // Cerrar con Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={plato.nombre}
    >
      <div
        className="bg-brand-warm w-full sm:max-w-md sm:rounded-none max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Imagen */}
        {plato.imagen ? (
          <div className="relative h-52 w-full">
            <Image src={plato.imagen} alt={plato.nombre} fill sizes="(max-width: 500px) 100vw, 500px" className="object-cover" />
            <button
              onClick={onClose}
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 flex items-center justify-center text-white hover:bg-black/70 transition-colors"
              aria-label="Cerrar"
            >
              <CloseIcon />
            </button>
          </div>
        ) : (
          <div className="flex items-center justify-between px-6 pt-6 pb-2">
            <div />
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center text-brand-dark/40 hover:text-brand-dark transition-colors"
              aria-label="Cerrar"
            >
              <CloseIcon />
            </button>
          </div>
        )}

        {/* Contenido */}
        <div className="px-6 py-5">
          <h3 className="font-serif text-2xl text-brand-dark mb-1">{plato.nombre}</h3>

          {plato.descripcion && (
            <p className="text-brand-dark/60 text-sm leading-relaxed mb-4">{plato.descripcion}</p>
          )}

          {plato.nota && (
            <p className="text-brand-olive text-xs uppercase tracking-widest mb-3">{plato.nota}</p>
          )}

          {/* Sub-ítems (menú degustación) */}
          {plato.items && (
            <ul className="mb-4 space-y-2">
              {plato.items.map((item) => (
                <li key={item.nombre} className="flex items-center gap-2">
                  <span className="text-sm text-brand-dark/70">{item.nombre}</span>
                  <div className="flex gap-1">
                    {item.alergenos?.map((a) => <AlergenoIcono key={a} alergeno={a} />)}
                  </div>
                </li>
              ))}
            </ul>
          )}

          {/* Alérgenos del plato */}
          {plato.alergenos && plato.alergenos.length > 0 && (
            <div className="border-t border-brand-cream pt-4 mt-2">
              <p className="text-xs uppercase tracking-widest text-brand-olive mb-3">Alérgenos</p>
              <div className="flex flex-wrap gap-3">
                {plato.alergenos.map((a) => (
                  <div key={a} className="flex flex-col items-center gap-1">
                    <AlergenoIcono alergeno={a} />
                    <span className="text-[10px] uppercase tracking-wide text-brand-dark/50">{a}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {!plato.alergenos?.length && !plato.items?.some(i => i.alergenos?.length) && (
            <div className="border-t border-brand-cream pt-4 mt-2">
              <p className="text-xs text-brand-dark/40 italic">Sin alérgenos de declaración obligatoria</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brand-dark/20 group-hover:text-brand-dark/50 transition-colors" aria-hidden="true">
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

