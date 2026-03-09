export interface ImagenGaleria {
  id: number;
  src: string;
  alt: string;
  categoria: "exterior" | "interior" | "platos" | "horno";
}

export const galeria: ImagenGaleria[] = [
  { id: 1,  src: "/img/fachada-restaurante-el-soportal-pedraza.jpg",          alt: "Fachada del Restaurante El Soportal en la Plaza Mayor de Pedraza",          categoria: "exterior" },
  { id: 2,  src: "/img/exterior-restaurante-el-soportal-plaza-mayor.jpg",     alt: "Vista exterior del edificio El Soportal, Plaza Mayor de Pedraza",          categoria: "exterior" },
  { id: 3,  src: "/img/plaza-mayor-pedraza-vista-desde-puerta.jpg",           alt: "Vista de la Plaza Mayor de Pedraza desde la puerta del restaurante",       categoria: "exterior" },
  { id: 4,  src: "/img/soportal-portico-plaza-mayor-pedraza.jpg",             alt: "Soportal y pórtico de piedra de la Plaza Mayor de Pedraza",               categoria: "exterior" },
  { id: 5,  src: "/img/salon-principal-chimenea-restaurante-el-soportal.jpg", alt: "Salón principal con chimenea del Restaurante El Soportal",                 categoria: "interior" },
  { id: 6,  src: "/img/salon-comedor-mesas-restaurante-el-soportal.jpg",      alt: "Salón comedor con mesas preparadas",                                       categoria: "interior" },
  { id: 7,  src: "/img/sala-comedor-con-vistas-pedraza.jpg",                  alt: "Sala comedor con vistas al pueblo de Pedraza",                             categoria: "interior" },
  { id: 8,  src: "/img/mesa-restaurante-vistas-plaza-mayor-pedraza.jpg",      alt: "Mesa del restaurante con vistas a la Plaza Mayor",                         categoria: "interior" },
  { id: 9,  src: "/img/barra-bar-restaurante-el-soportal.jpg",                alt: "Barra de madera del bar de El Soportal",                                   categoria: "interior" },
  { id: 10, src: "/img/cordero-lechal-asado-horno-lena.jpg",                  alt: "Cordero lechal asado en horno de leña",                                    categoria: "platos" },
  { id: 11, src: "/img/cordero-lechal-en-horno-lena-con-fuego.jpg",           alt: "Cordero lechal asándose en horno de leña con fuego vivo",                  categoria: "horno" },
  { id: 12, src: "/img/cordero-lechal-crudo-cazuela-barro.jpg",               alt: "Cuarto de cordero lechal crudo en cazuela de barro",                       categoria: "horno" },
  { id: 13, src: "/img/lena-cazuelas-barro-horno-asador.jpg",                 alt: "Leña y cazuelas de barro en el horno asador",                              categoria: "horno" },
  { id: 14, src: "/img/entrantes-queso-croquetas-pimientos-ventresca.jpg",    alt: "Variedad de entrantes: queso, croquetas, pimientos con ventresca",          categoria: "platos" },
  { id: 15, src: "/img/judiones-granja-sopa-castellana-el-soportal.jpg",      alt: "Judiones de la Granja, sopa castellana y sopa de cocido",                  categoria: "platos" },
  { id: 16, src: "/img/judiones-granja-cazuela-barro-el-soportal.jpg",        alt: "Judiones de la Granja en cazuela de barro",                                categoria: "platos" },
  { id: 17, src: "/img/pimientos-rojos-asados-horno-lena.jpg",                alt: "Pimientos rojos asados frente al horno de leña",                           categoria: "platos" },
  { id: 18, src: "/img/flan-huevo-casero-postre-el-soportal.jpg",             alt: "Flan de huevo casero, postre de El Soportal",                              categoria: "platos" },
  { id: 19, src: "/img/tarta-san-marcos-casera-el-soportal.jpg",              alt: "Tarta de San Marcos casera",                                               categoria: "platos" },
  { id: 20, src: "/img/cartel-casa-de-comidas-el-soportal.jpg",               alt: "Cartel de madera Casa de Comidas El Soportal",                             categoria: "exterior" },
  { id: 21, src: "/img/detalle-interior-rustico-restaurante-el-soportal.jpg", alt: "Detalle de decoración interior rústica del restaurante",                   categoria: "interior" },
  { id: 22, src: "/img/suelo-barro-cocido-tradicional-restaurante.jpg",       alt: "Suelo de barro cocido tradicional del restaurante",                        categoria: "interior" },
];

export const heroImages = [
  galeria[9],  // cordero lechal asado
  galeria[10], // horno con fuego
  galeria[0],  // fachada
];

export const especialidadesImages = {
  cordero: galeria[9],
  horno:   galeria[10],
  sala:    galeria[4],
  entrantes: galeria[13],
};
