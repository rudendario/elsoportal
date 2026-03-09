export interface SubItem {
  nombre: string;
  alergenos?: string[];
}

export interface Plato {
  nombre: string;
  descripcion?: string;
  nota?: string;
  items?: SubItem[];
  alergenos?: string[];
  imagen?: string;
}

export interface Seccion {
  nombre: string;
  descripcion?: string;
  imagen?: string;
  platos: Plato[];
}

export interface Menu {
  nota: string;
  secciones: Seccion[];
}

export const menu: Menu = {
  nota: "Los precios no están publicados. Consulte disponibilidad estacional. Menú degustación mínimo para 2 personas.",
  secciones: [
    {
      nombre: "MENÚ DEGUSTACIÓN",
      descripcion: "Menú para compartir · Mínimo 2 personas",
      platos: [
        {
          nombre: "Entrantes para compartir",
          items: [
            { nombre: "Queso curado de oveja", alergenos: ["lácteos"] },
            { nombre: "Croquetas caseras de jamón", alergenos: ["gluten", "lácteos", "huevo"] },
            { nombre: "Picadillo de matanza" },
            { nombre: "Judiones de la Granja" },
          ],
        },
        {
          nombre: "Segundo plato",
          descripcion: "Cordero lechal en horno de leña acompañado de ensalada de la huerta",
          imagen: "/img/cordero-lechal-asado-horno-lena.jpg",
        },
        {
          nombre: "Postre",
          nota: "Elegir 1 por persona",
          items: [
            { nombre: "Tarta de San Marcos", alergenos: ["gluten", "huevo", "lácteos"] },
            { nombre: "Tarta de Chocolate", alergenos: ["gluten", "huevo", "lácteos"] },
            { nombre: "Flan de huevo", alergenos: ["huevo", "lácteos"] },
            { nombre: "Cuajada", alergenos: ["lácteos"] },
            { nombre: "Arroz con leche", alergenos: ["lácteos"] },
          ],
        },
        { nombre: "Bebida no incluida" },
      ],
    },
    {
      nombre: "DE CUCHARA",
      imagen: "/img/judiones-granja-sopa-castellana-el-soportal.jpg",
      platos: [
        {
          nombre: "Judiones de la Granja",
          imagen: "/img/judiones-granja-cazuela-barro-el-soportal.jpg",
        },
        { nombre: "Sopa castellana", alergenos: ["gluten", "huevo"] },
        { nombre: "Sopa de cocido", alergenos: ["gluten"] },
        { nombre: "Gazpacho", descripcion: "Solo en temporada" },
      ],
    },
    {
      nombre: "ENTRANTES",
      imagen: "/img/entrantes-queso-croquetas-pimientos-ventresca.jpg",
      platos: [
        { nombre: "Jamón ibérico de bellota" },
        { nombre: "Lomo ibérico de bellota" },
        {
          nombre: "Surtido ibéricos de bellota",
          descripcion: "Lomo, chorizo, salchichón y jamón",
        },
        { nombre: "Queso curado de oveja", alergenos: ["lácteos"] },
        { nombre: "Croquetas caseras de jamón", alergenos: ["gluten", "lácteos", "huevo"] },
        { nombre: "Picadillo de matanza" },
        { nombre: "Morcilla de arroz" },
        { nombre: "Chorizo al vino blanco", alergenos: ["sulfitos"] },
        {
          nombre: "Entremeses",
          descripcion: "Ibéricos, queso, croquetas y morcilla",
          alergenos: ["gluten", "lácteos", "huevo"],
        },
      ],
    },
    {
      nombre: "ENSALADAS",
      imagen: "/img/pimientos-rojos-asados-horno-lena.jpg",
      platos: [
        {
          nombre: "Ensalada de la huerta",
          descripcion: "Lechuga, tomate y cebolla",
        },
        {
          nombre: "Ensalada mixta",
          descripcion: "Lechuga, tomate, cebolla, atún, espárragos y aceitunas",
          alergenos: ["pescado", "sulfitos"],
        },
        {
          nombre: "Pimientos rojos asados",
          imagen: "/img/pimientos-rojos-asados-horno-lena.jpg",
        },
        {
          nombre: "Pimientos rojos asados con ventresca",
          alergenos: ["pescado"],
        },
        { nombre: "Espárragos blancos", alergenos: ["sulfitos"] },
      ],
    },
    {
      nombre: "NUESTRA ESPECIALIDAD",
      imagen: "/img/cordero-lechal-asado-horno-lena.jpg",
      platos: [
        {
          nombre: "Cuarto de cordero lechal",
          descripcion: "Asado en horno de leña",
          imagen: "/img/cordero-lechal-asado-horno-lena.jpg",
        },
        {
          nombre: "Ración de cochinillo asado",
          imagen: "/img/cordero-lechal-en-horno-lena-con-fuego.jpg",
        },
      ],
    },
    {
      nombre: "NUESTRAS CARNES",
      imagen: "/img/lena-cazuelas-barro-horno-asador.jpg",
      platos: [
        { nombre: "Chuletillas de lechal" },
        { nombre: "Caldereta de cordero" },
        { nombre: "Lomo de vaca" },
        { nombre: "Solomillo de vaca" },
        { nombre: "Lomo de cerdo" },
        { nombre: "Pescado del día", alergenos: ["pescado"] },
      ],
    },
    {
      nombre: "POSTRES",
      descripcion: "Todos los postres son caseros",
      imagen: "/img/tarta-san-marcos-casera-el-soportal.jpg",
      platos: [
        {
          nombre: "Tarta de San Marcos",
          alergenos: ["gluten", "huevo", "lácteos"],
          imagen: "/img/tarta-san-marcos-casera-el-soportal.jpg",
        },
        { nombre: "Tarta de chocolate", alergenos: ["gluten", "huevo", "lácteos"] },
        { nombre: "Tarta de queso con arándanos", alergenos: ["gluten", "huevo", "lácteos"] },
        {
          nombre: "Flan de huevo",
          alergenos: ["huevo", "lácteos"],
          imagen: "/img/flan-huevo-casero-postre-el-soportal.jpg",
        },
        { nombre: "Cuajada", alergenos: ["lácteos"] },
        { nombre: "Arroz con leche", alergenos: ["lácteos"] },
        { nombre: "Ponche Segoviano", alergenos: ["gluten", "huevo", "lácteos"] },
        { nombre: "Helados variados", alergenos: ["lácteos", "huevo"] },
        { nombre: "Fruta de temporada" },
      ],
    },
  ],
};
