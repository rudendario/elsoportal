export const restaurante = {
  nombre: "Restaurante El Soportal",
  nombreCorto: "El Soportal",
  nombreSitio: "El Soportal Pedraza",
  descripcion:
    "Asador tradicional en el corazón de Pedraza. Cordero lechal y cochinillo asados en horno de leña, en un entorno incomparable con vistas a la Plaza Mayor.",
  direccion: {
    calle: "Plaza Mayor, 7",
    localidad: "Pedraza",
    provincia: "Segovia",
    cp: "40172",
    pais: "España",
    coordenadas: { lat: 41.13090220000001, lng: -3.811593599999999 },
  },
  contacto: {
    telefono: "921 509 826",
    telefonoRaw: "921509826",
    whatsapp: "34921509826",
  },
  redesSociales: {
    instagram: "https://www.instagram.com/elsoportalpedraza/",
    instagramHandle: "@elsoportalpedraza",
  },
  seo: {
    titulo: "Restaurante El Soportal Pedraza | Asador de Cordero Lechal",
    descripcion:
      "Asador tradicional en la Plaza Mayor de Pedraza. Cordero lechal y cochinillo asados en horno de leña. Reservas: 921 509 826.",
    keywords: [
      "asador Pedraza",
      "cordero lechal Pedraza",
      "cochinillo asado Segovia",
      "restaurante Pedraza",
      "horno de leña",
      "menú degustación Pedraza",
    ],
  },
} as const;

export type Restaurante = typeof restaurante;
