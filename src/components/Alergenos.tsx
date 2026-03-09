const ALERGENOS: Record<string, { label: string; icon: React.ReactNode }> = {
  gluten: {
    label: "Gluten",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <line x1="12" y1="21" x2="12" y2="4" />
        <path d="M12 9C11 7 9 6.5 7.5 7.5C6 8.5 6.5 10.5 8.5 11C10 11.5 11.5 10.5 12 9Z" />
        <path d="M12 9C13 7 15 6.5 16.5 7.5C18 8.5 17.5 10.5 15.5 11C14 11.5 12.5 10.5 12 9Z" />
        <path d="M12 15C11 13 9 12.5 7.5 13.5C6 14.5 6.5 16.5 8.5 17C10 17.5 11.5 16.5 12 15Z" />
        <path d="M12 15C13 13 15 12.5 16.5 13.5C18 14.5 17.5 16.5 15.5 17C14 17.5 12.5 16.5 12 15Z" />
      </svg>
    ),
  },
  crustáceos: {
    label: "Crustáceos",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 8 C9 8 7 10 7 13 C7 16 9 18 12 18 C15 18 17 16 17 13 C17 10 15 8 12 8Z" />
        <path d="M7 13 L3 11" /><path d="M7 14 L3 16" />
        <path d="M17 13 L21 11" /><path d="M17 14 L21 16" />
        <path d="M9 8 L7 5" /><path d="M15 8 L17 5" />
        <path d="M10 18 L9 21" /><path d="M14 18 L15 21" />
      </svg>
    ),
  },
  huevo: {
    label: "Huevo",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true">
        <path d="M12 3C8.5 3 5 8 5 13.5C5 17.6 8.1 21 12 21C15.9 21 19 17.6 19 13.5C19 8 15.5 3 12 3Z" />
      </svg>
    ),
  },
  pescado: {
    label: "Pescado",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 12C4 12 8 7 14 7C18.5 7 21 12 21 12C21 12 18.5 17 14 17C8 17 4 12 4 12Z" />
        <path d="M4 9L1 12L4 15" />
        <circle cx="16.5" cy="10.5" r="1.2" fill="white" stroke="none" />
      </svg>
    ),
  },
  cacahuetes: {
    label: "Cacahuetes",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M8 12C8 12 7 8 9.5 6.5C12 5 14.5 6.5 14.5 9C14.5 11 13 12 12 12" />
        <path d="M16 12C16 12 17 16 14.5 17.5C12 19 9.5 17.5 9.5 15C9.5 13 11 12 12 12" />
        <line x1="12" y1="11.5" x2="12" y2="12.5" />
      </svg>
    ),
  },
  soja: {
    label: "Soja",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 21C12 21 8 17 8 12C8 7 12 3 12 3C12 3 16 7 16 12C16 17 12 21 12 21Z" />
        <path d="M12 8C12 8 8.5 9 7 12" />
        <path d="M12 14C12 14 15.5 13 17 10" />
      </svg>
    ),
  },
  lácteos: {
    label: "Lácteos",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 3H15V6L17 9V20C17 20.6 16.6 21 16 21H8C7.4 21 7 20.6 7 20V9L9 6V3Z" />
        <line x1="9" y1="3" x2="15" y2="3" />
        <path d="M7 9H17" />
      </svg>
    ),
  },
  "frutos de cáscara": {
    label: "Frutos de cáscara",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 4C9 4 7 6 7 9C7 12 9 14 12 14C15 14 17 12 17 9C17 6 15 4 12 4Z" />
        <path d="M7 14C5 15 4 17 4 19H20C20 17 19 15 17 14" />
        <line x1="12" y1="14" x2="12" y2="19" />
      </svg>
    ),
  },
  apio: {
    label: "Apio",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 21V10" />
        <path d="M12 14C12 14 9 12 8 8C10 7 13 9 12 14Z" />
        <path d="M12 11C12 11 15 9 16 5C14 4 11 6 12 11Z" />
        <path d="M12 17C12 17 9 16 7 13" />
        <path d="M12 17C12 17 15 16 17 13" />
      </svg>
    ),
  },
  mostaza: {
    label: "Mostaza",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <line x1="12" y1="21" x2="12" y2="12" />
        <circle cx="12" cy="8" r="4" />
        <path d="M9 7C9 7 10 5 12 5C14 5 15 7 15 7" />
      </svg>
    ),
  },
  "granos de sésamo": {
    label: "Sésamo",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 4C9 4 8 7 9 9C10 11 12 11 12 11C12 11 14 11 15 9C16 7 15 4 15 4C13 3 11 3 9 4Z" />
        <path d="M7 13C7 13 6 16 7 18C8 20 10 20 10 20" />
        <path d="M17 13C17 13 18 16 17 18C16 20 14 20 14 20" />
        <line x1="12" y1="11" x2="12" y2="21" />
      </svg>
    ),
  },
  sulfitos: {
    label: "Sulfitos",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M7 3H17" />
        <path d="M7 3C7 3 5 8 5 11C5 15.4 8.1 19 12 19C15.9 19 19 15.4 19 11C19 8 17 3 17 3Z" />
        <line x1="12" y1="19" x2="12" y2="22" />
        <line x1="8" y1="22" x2="16" y2="22" />
      </svg>
    ),
  },
  altramuces: {
    label: "Altramuces",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="2.5" />
        <path d="M12 5V3" /><path d="M12 21V19" />
        <path d="M5 12H3" /><path d="M21 12H19" />
        <path d="M7.05 7.05L5.64 5.64" /><path d="M18.36 18.36L16.95 16.95" />
        <path d="M16.95 7.05L18.36 5.64" /><path d="M5.64 18.36L7.05 16.95" />
      </svg>
    ),
  },
  moluscos: {
    label: "Moluscos",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3C12 3 5 6 5 13C5 17.4 8.1 21 12 21C15.9 21 19 17.4 19 13C19 6 12 3 12 3Z" />
        <path d="M12 3L12 21" />
        <path d="M5 13C7 12 9 11 12 11C15 11 17 12 19 13" />
        <path d="M6 9C8 8.5 10 8 12 8C14 8 16 8.5 18 9" />
      </svg>
    ),
  },
};

export function AlergenoIcono({ alergeno }: { alergeno: string }) {
  const def = ALERGENOS[alergeno];
  if (!def) return null;
  return (
    <span
      title={def.label}
      aria-label={def.label}
      className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-brand-dark/70 shrink-0"
    >
      {def.icon}
    </span>
  );
}

export function LeyendaAlergenos({ alergenos }: { alergenos: string[] }) {
  const usados = alergenos.filter((a) => ALERGENOS[a]);
  if (usados.length === 0) return null;
  return (
    <div className="border-t border-brand-cream pt-8 mt-2">
      <p className="section-subtitle mb-5 text-center">Alérgenos</p>
      <div className="flex flex-wrap justify-center gap-x-6 gap-y-4">
        {usados.map((a) => (
          <div key={a} className="flex flex-col items-center gap-1.5">
            <AlergenoIcono alergeno={a} />
            <span className="text-[10px] uppercase tracking-wider text-brand-dark/50">{ALERGENOS[a].label}</span>
          </div>
        ))}
      </div>
      <p className="text-[11px] text-brand-dark/40 text-center mt-5 leading-relaxed max-w-lg mx-auto">
        Si tiene alguna alergia o intolerancia alimentaria, consulte con nuestro personal antes de pedir.
      </p>
    </div>
  );
}

export const ALERGENOS_CARTA = ["gluten", "lácteos", "huevo", "pescado", "sulfitos"];
