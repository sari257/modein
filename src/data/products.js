// Definimos los productos
const products = [
  {
    id: 1,
    name: "Vestido Floral Verano",
    price: 450.99,
    category: "Vestidos",
    stock: 15,
    description: "Vestido ligero con estampado floral.",
    images: ["https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=600&q=80"]
  },
  {
    id: 2,
    name: "Bolso Trenzado Camel",
    price: 350.50,
    category: "Bolsos",
    stock: 20,
    description: "Diseño tejido color camel con elegante cadena dorada.",
    images: ["https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?auto=format&fit=crop&w=600&q=80"]
  },
  {
    id: 3,
    name: "Aretes de Perlas",
    price: 180.00,
    category: "Accesorios",
    stock: 30,
    description: "Aretes elegantes para toda ocasión.",
    images: ["https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80"]
  },
  {
    id: 4,
    name: "Vestido de Noche morado",
    price: 890.99,
    category: "Vestidos",
    stock: 8,
    description: "Elegante vestido largo morado.",
    images: ["https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=600&q=80"]
  },
  {
    id: 5,
    name: "Collar de oro",
    price: 2200.50,
    category: "Accesorios",
    stock: 40,
    description: "Collar sencillo y moderno.",
    // IMAGEN NUEVA (Cadena plateada real):
    images: ["https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80"]
  },
  {
    id: 6,
    name: "Vestido Midi Estampado",
    price: 590.00,
    category: "Vestidos",
    stock: 12,
    description: "Vestido cómodo para el día a día.",
    images: ["https://images.unsplash.com/photo-1612336307429-8a898d10e223?auto=format&fit=crop&w=600&q=80"]
  },
  {
    id: 7,
    name: "Poncho Tejido Beige",
    price: 190.99,
    category: "Blusas",
    stock: 35,
    description: "Estilo bohemio fresco con flecos.",
    // IMAGEN NUEVA (Top blanco fresco):
    images: ["https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=600&q=80"]
  },
  {
    id: 8,
    name: "Mochila Urbana Negra",
    price: 240.00,
    category: "Accesorios",
    stock: 28,
    description: "Práctica y moderna para uso diario.",
    // IMAGEN NUEVA (Detalle de cuero/cinturón):
    images: ["https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80"]
  },
  {
    id: 9,
    name: "Vestido Rojo Elegante",
    price: 750.00,
    category: "Vestidos",
    stock: 5,
    description: "Vestido rojo largo para ocasiones especiales.",
    // IMAGEN NUEVA (Vestido rojo que sí carga):
    images: ["https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=600&q=80"]
  }
];

// ESTA ES LA CLAVE: Exportamos de las dos formas para evitar errores
export { products }; 
export default products;