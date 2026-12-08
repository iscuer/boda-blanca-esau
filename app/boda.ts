type Hotel = { nombre: string; zona: string; url: string };

export const fechaBoda = {
  iso: "2027-06-19T12:30:00+02:00",
  fecha: "19 de junio de 2027",
  hora: "12:30 h",
};

export const boda = {
  fotosMenu: {
    enlace: { src: "/invitacion/menu/enlace.webp", encuadre: "50% 25%" },
    mensajes: { src: "/invitacion/menu/mensajes.webp", encuadre: "50% 58%" },
    talavera: { src: "/invitacion/menu/fotos.webp", encuadre: "50% 45%" },
    hoteles: { src: "/invitacion/menu/hoteles.webp", encuadre: "50% 55%" },
    regalo: { src: "/invitacion/menu/regalo.webp", encuadre: "50% 58%" },
    confirmacion: { src: "/invitacion/menu/confirmacion.webp", encuadre: "50% 54%" },
  },
  hoteles: [] as Hotel[],
  regalo: {
    texto: "Nos casamos nosotros, pero la mejor parte sois vosotros. Vuestra presencia es el mejor regalo. Si además queréis ayudarnos con nuestro proyecto en común, podéis hablar con nosotros.",
    enlace: "",
    entidad: "",
    titular: "",
    cuenta: "",
  },
  mensaje: "Hoy celebramos el amor, pero también la suerte de teneros cerca. Este día no tendría sentido sin las personas que nos han traído hasta aquí.",
  lugares: [
    { titulo: "Qué ver en Talavera", sitios: [
      { nombre: "Basílica y Jardines del Prado", detalle: "Un paseo entre jardines y azulejos talaveranos.", url: "https://www.turismocastillalamancha.es/es/cultura-y-patrimonio/iglesias/toledo/basilica-de-nuestra-senora-del-prado.html" },
      { nombre: "Museo de Cerámica Ruiz de Luna", detalle: "Para descubrir de cerca la cerámica que inspira esta invitación.", url: "https://cultura.castillalamancha.es/museos/nuestros-museos/museo-ruiz-de-luna" },
    ] },
    { titulo: "Cerca de Talavera", sitios: [
      { nombre: "Castillo de Oropesa", detalle: "Una escapada para pasear por el casco histórico y visitar el castillo.", url: "https://www.turismocastillalamancha.es/es/cultura-y-patrimonio/castillos/toledo/castillo-de-oropesa" },
    ] },
    { titulo: "Para tapear o comer", sitios: [
      { nombre: "Taberna Mingote", detalle: "Una taberna en Talavera.", url: "https://talavera.es/noticias/gregorio-continua-con-las-visitas-a-diferentes-establecimientos-y-empresas-de-la-ciudad/" },
      { nombre: "El Estu", detalle: "Barra para picar y restaurante de cocina de temporada.", url: "https://www.turismocastillalamancha.es/es/enogastronomia/restaurantes/toledo/restaurante-el-estu-talavera" },
    ] },
  ],
};
