/** Contenido de la página de inicio. Solo datos. */

const u = (id: string, w = 600) => `https://images.unsplash.com/photo-${id}?w=${w}&q=70&auto=format&fit=crop`;

export const PHOTOS = {
  chef: u("1577219492769-b63a779fac28", 900),
  mesera: u("1775403834269-ca05a5d3609e", 900),
};

export type Example = {
  id: string;
  tag: string;
  name: string;
  schedule: string;
  photo: string;
  /** Colores de la pantalla: fondo, texto, acento y texto sobre el acento. */
  bg: string;
  fg: string;
  accent: string;
  onAccent: string;
  categories: string[];
  dishes: { name: string; price: string }[];
  table: number;
  total: string;
};

export const EXAMPLES: Example[] = [
  {
    id: "costeno", tag: "Comida de mar", name: "Mar y Coco", schedule: "Todos los días · 11 a. m.",
    photo: u("1697748836791-9ddf7e616ece"), bg: "#fffaf2", fg: "#1f2a37", accent: "#0f766e", onAccent: "#ffffff",
    categories: ["Del mar", "Arroces", "Jugos"],
    dishes: [{ name: "Mojarra frita", price: "$32.000" }, { name: "Arroz con coco", price: "$9.000" }, { name: "Limonada de coco", price: "$8.000" }],
    table: 4, total: "$49.000",
  },
  {
    id: "burger", tag: "Comida rápida", name: "Burger 10", schedule: "Jueves a domingo · 5 p. m.",
    photo: u("1568901346375-23c9450c58cd"), bg: "#1c1917", fg: "#fafaf9", accent: "#facc15", onAccent: "#1c1917",
    categories: ["Hamburguesas", "Papas", "Bebidas"],
    dishes: [{ name: "Doble queso", price: "$24.000" }, { name: "Papas criollas", price: "$9.000" }, { name: "Malteada", price: "$12.000" }],
    table: 7, total: "$45.000",
  },
  {
    id: "panaderia", tag: "Panadería", name: "La Espiga", schedule: "Lunes a sábado · 6 a. m.",
    photo: u("1583338917451-face2751d8d5"), bg: "#fdf4e7", fg: "#3b2414", accent: "#9a3412", onAccent: "#ffffff",
    categories: ["Panes", "Tortas", "Café"],
    dishes: [{ name: "Pan de bono", price: "$2.500" }, { name: "Almojábana", price: "$2.800" }, { name: "Torta de tres leches", price: "$7.500" }],
    table: 2, total: "$12.800",
  },
  {
    id: "cafe", tag: "Cafetería", name: "Café de la Plaza", schedule: "Todos los días · 7 a. m.",
    photo: u("1564327367919-cb377ea6a88f"), bg: "#f3efe9", fg: "#292524", accent: "#57534e", onAccent: "#ffffff",
    categories: ["Café", "Desayunos", "Postres"],
    dishes: [{ name: "Capuchino", price: "$6.500" }, { name: "Huevos pericos", price: "$11.000" }, { name: "Brownie", price: "$6.000" }],
    table: 1, total: "$23.500",
  },
  {
    id: "asadero", tag: "Asadero", name: "La Brasa", schedule: "Viernes a domingo · 12 m.",
    photo: u("1555939594-58d7cb561ad1"), bg: "#fff7ed", fg: "#292524", accent: "#b91c1c", onAccent: "#ffffff",
    categories: ["Carnes", "Picadas", "Bebidas"],
    dishes: [{ name: "Picada para 2", price: "$45.000" }, { name: "Churrasco", price: "$38.000" }, { name: "Cerveza", price: "$6.000" }],
    table: 9, total: "$89.000",
  },
  {
    id: "pizza", tag: "Pizzería", name: "Nonna", schedule: "Martes a domingo · 4 p. m.",
    photo: u("1513104890138-7c749659a591"), bg: "#f0fdf4", fg: "#14532d", accent: "#15803d", onAccent: "#ffffff",
    categories: ["Pizzas", "Pastas", "Bebidas"],
    dishes: [{ name: "Margarita mediana", price: "$28.000" }, { name: "Lasaña", price: "$26.000" }, { name: "Gaseosa", price: "$5.000" }],
    table: 3, total: "$59.000",
  },
];

export const TYPES = [
  "Corrientazo", "Comida de mar", "Panadería", "Asadero", "Cafetería", "Pizzería",
  "Comida rápida", "Heladería", "Restaurante familiar", "Fritanga",
];

export const STEPS = [
  { title: "Registra tu restaurante", text: "Con tu correo. Escribe el nombre, tu horario y cuántas mesas tienes." },
  { title: "Sube tus platos", text: "Nombre, precio y foto. Organízalos por categorías y cambia precios cuando quieras." },
  { title: "Imprime tus QR", text: "Un código por mesa, listo para recortar y pegar. Sale en PDF." },
  { title: "Recibe pedidos", text: "El cliente pide desde su celular y tú lo ves llegar al instante, con el número de la mesa." },
];

export const FEATURES = [
  { id: "vivo", icon: "BellRing", title: "Pedidos en tiempo real", text: "Llegan solos al panel, con la mesa y el total. Si quieres, suena un aviso." },
  { id: "qr", icon: "QrCode", title: "Un QR por mesa", text: "El pedido llega con su número de mesa." },
  { id: "fotos", icon: "Image", title: "Fotos de tus platos", text: "Se ven nítidas y cargan rápido." },
  { id: "agotado", icon: "CircleSlash", title: "Marca “agotado”", text: "Con un toque, sin borrar el plato." },
  { id: "pdf", icon: "Printer", title: "QR en PDF", text: "Cuatro por hoja, para imprimir." },
  { id: "app", icon: "Smartphone", title: "Sin instalar nada", text: "Tus clientes solo escanean el código con la cámara. Funciona en cualquier celular." },
] as const;

export const FAQS = [
  { q: "¿Cuánto cuesta?", a: "Nada. MenuQR es gratis y de código abierto." },
  { q: "¿Mis clientes tienen que instalar algo?", a: "No. Escanean el QR con la cámara del celular y el menú se abre en el navegador." },
  { q: "¿Cómo me llega el pedido?", a: "Aparece al instante en tu panel de pedidos, con el número de la mesa, los platos y el total." },
  { q: "¿Puedo cambiar precios o fotos después?", a: "Sí, cuando quieras. Los cambios se ven en el menú de inmediato, sin volver a imprimir los QR." },
  { q: "¿Y si se me acaba un plato?", a: "Lo marcas como “agotado” y tus clientes lo ven, pero no lo pueden pedir." },
];
