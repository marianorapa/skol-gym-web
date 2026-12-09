/* =========================================================
   CONFIGURACIÓN DE SKOL GYM
   Este es el único archivo que hace falta editar para
   cambiar contacto, horarios y planes.
   ========================================================= */
window.GYM = {
  name: "SKOL GYM",
  city: "General Rodríguez",
  tagline: "Musculación · Entrenamiento personalizado",

  // TODO: WhatsApp del gimnasio. Código de país + área + número, SIN 0 ni 15 ni signos.
  // Ejemplo (Buenos Aires): 54 9 11 1234 5678  ->  "5491112345678"
  whatsapp: "5491122972248",
  whatsappMsg: "Hola! vi la página y quiero info para empezar a entrenar en Skol",

  instagram: "skolgym",             // usuario, sin @
  email: "",                        // opcional: si lo dejás vacío no se muestra
  address: "Hipólito Yrigoyen 345, General Rodríguez",
  mapsQuery: "Hipólito Yrigoyen 345, General Rodríguez, Buenos Aires, Argentina",
  url: "https://tudominio.com.ar",  // TODO: poner el dominio real

  // Horarios (se muestran en "Horarios y ubicación")
  hours: [
    { days: "Lunes a viernes", time: "07:00 – 22:00" },
    { days: "Sábados",         time: "09:00 – 14:00" },
    { days: "Feriados",        time: "09:00 – 14:00" },
    { days: "Domingos",        time: "Cerrado" }
  ],

  // Planes. Mientras no estén definidos, se muestra una sola tarjeta que invita a consultar.
  // Para sumar planes con precio, agregá más objetos (price: "35.000", period: "/ mes").
  plansNote: "Escribinos y te pasamos valores y promociones vigentes.",
  plans: [
    {
      name: "Entrenamiento personalizado",
      price: "Consultá",
      period: "",
      desc: "Armamos tu plan según tu objetivo y tu nivel.",
      features: [
        "Rutina a tu medida",
        "Seguimiento y corrección de técnica",
        "Sala de musculación completa"
      ],
      featured: true,
      cta: "Consultar planes y precios"
    }
  ]
};
