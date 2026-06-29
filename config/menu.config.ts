// Especialidades 2x1
export const especialidades2x1 = [
  {
    name: "Al PASTOR OLIVER",
    ingredients: "Carne , Piña , Cebolla y Chipotle",
    prices: { CH: 140, MED: 235, GDE: 275, FAM: 325 },
  },
  {
    name: "HAWAIANA",
    ingredients: "Piña, Jamón ,Tocino",
    prices: { CH: 140, MED: 235, GDE: 275, FAM: 325 },
  },
  {
    name: "OLIVER ESPECIAL",
    ingredients: "Atun,Salami,Pimiento Verde,Cebolla,Aguacate,Champiñones y Tocino-",
    prices: { CH: 140, MED: 235, GDE: 275, FAM: 325 },
  },
  
  {
    name: "RANCHERA",
    ingredients: "Frijol,Jalapeños,Chorizo y Cebolla",
    prices: { CH: 140, MED: 235, GDE: 275, FAM: 325 },
  },
  {
    name: "COMBINADA",
    ingredients: "Jamòn,Salami,Pimiento Verde,Champiñones,Chorizo y Cebolla",
    prices: { CH: 140, MED: 235, GDE: 275, FAM: 325 },
  },
  {
    name: "MEXICANA",
    ingredients: "Jañapeños,frijol,Chorizo,Pierna,Jitomate y Aguacate.",
    prices: { CH: 140, MED: 235, GDE: 275, FAM: 325 },
  },
  {
    name: "AL PASTOR",
    ingredients: "Jamon,Piña,Chorizo y Tocino",
    prices: { CH: 140, MED: 235, GDE: 275, FAM: 325 },
  },
  {
    name: "CUBANA",
    ingredients: "Jamòn,Pierna,Aguacate,Tocino,Jitomate y Atun",
    prices: { CH: 140, MED: 235, GDE: 275, FAM: 325 },
  },
  {
    name: "SUCULENTA",
    ingredients: "Chorizo,Aguacate,Pierna y Jalapeños",
    prices: { CH: 140, MED: 235, GDE: 275, FAM: 325 },
  },
  {
    name: "AZTECA",
    ingredients: "Champiñones, Frijol,Jalapeños y Tocino",
    prices: { CH: 140, MED: 235, GDE: 275, FAM: 325 },
  },
  {
    name: "VEGETARIANA",
    ingredients: "Pimiento Verde,Cebolla,Champiñones y Aceitunas",
    prices: { CH: 140, MED: 235, GDE: 275, FAM: 325 },
  },
  {
    name: "MAFIOSA",
    ingredients: "Champiñones,Peperoni,Salami,Chorizo ySalchicha",
    prices: { CH: 140, MED: 235, GDE: 275, FAM: 325 },
  },
  {
    name: "CARNES FRIAS",
    ingredients: "Jamòn,Salami,Pierna,Chorizo y Salchicha.",
    prices: { CH: 140, MED: 235, GDE: 275, FAM: 325 },
  },
  {
    name: "MARINERA",
    ingredients: "Camanron,aceituna,Calamar,Atùn y Cebolla",
    prices: { CH: 210, MED: 260, GDE: 320, FAM: 410 },
  },
  {
    name: "MARISCOS",
    ingredients: "Atùn,Aceitunas,Calamar en su Tinta",
    prices: { CH: 200, MED: 250, GDE: 300, FAM: 375 },
  },
]
 export const UnIngrediente = [
   {
    name: "PEPERONI",
    ingredients: "Peperoni",
    prices: { CH: 130, MED: 220, GDE: 250, FAM: 300 },
  },
   {
    name: "PIERNA",
    ingredients: "Pierna",
    prices: { CH: 130, MED: 220, GDE: 250, FAM: 300 },
  },
   {
    name: "JAMON",
    ingredients: "Jampòn",
    prices: { CH: 130, MED: 220, GDE: 250, FAM: 300 },
  },
   {
    name: "TOCINO",
    ingredients: "Tocino",
    prices: { CH: 130, MED: 220, GDE: 250, FAM: 300 },
  },
   {
    name: "SALAMI",
    ingredients: "Salami",
    prices: { CH: 130, MED: 220, GDE: 250, FAM: 300 },
  },
   {
    name: "CHORIZO",
    ingredients: "Chorizo",
    prices: { CH: 130, MED: 220, GDE: 250, FAM: 300 },
  }, 
  {
    name: "SALCHICHA",
    ingredients: "Salchicha",
    prices: { CH: 130, MED: 220, GDE: 250, FAM: 300 },
  },
   {
    name: "CHAMPIÑONES",
    ingredients: "Champiñones",
    prices: { CH: 130, MED: 220, GDE: 250, FAM: 300 },
  },
 ]
// Especialidades 3x1
export const especialidades3x1 = especialidades2x1

// Paquetes
export const paquetes = [
  {
    id: "pkg-1",
    name: "MEGA OLIVER",
    description: "Pizza cuadrada 4 Especiliades a escojer 38 x 52 cm.",
    image: "/family-pizza-package-with-drinks.jpg",
    price: 315,
  },
 
]

// Complementos
export const complementos = {
  bebidas: [
    { id: "refrescos", name: "Refresco", price: 15, description: "" },
    
  ],
  spaguetti: [
    { id: "Spaguetti", name: "Spaguetti", price:70, description: " Para 2 Personas Ingredientes: Salsa, carne molida y queso" },

  ],
}

// Cupones de descuento
export const cupones: Record<string, { discount: number; description: string }> = {
  "PZD-50": { discount: 50, description: "50% de descuento" },
  "PZD-25": { discount: 25, description: "25% de descuento" },
  "PZD-10": { discount: 10, description: "10% de descuento" },
}

// Alias para el carrusel de pizzas (misma data, estructura con id y sizes)
export const pizzas2x1 = especialidades2x1.map((e) => ({
  id: e.name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, ""),
  name: e.name,
  description: e.ingredients,
  sizes: e.prices,
  category: "2x1" as const,
}))

// Complementos con imagen para el carrusel visual
export const complementosCarrusel = [
  { id: "paquete-alla-bolognese", name: "Spaguetti Alla Bolognese", description: "Salsa, Carne Molida y Queso", price: 109, image: "/spaguetti-bolognese.jpg", category: "Spaguetti" },
  { id: "paquete-della-casa", name: "Spaguetti de la Casa", description: "Jamón, Champiñones y Queso", price: 109, image: "/spaguetti-with-ham.jpg", category: "Spaguetti" },
  { id: "paquete-napoli", name: "Spaguetti Napoli", description: "Salsa Napoli y Queso", price: 109, image: "/spaguetti-napoli.jpg", category: "Spaguetti" },
  { id: "paquete-carbonarina", name: "Spaguetti Alla Carbonarina", description: "Tocino, Champiñones, Cebolla y Queso", price: 109, image: "/spaguetti-carbonara.jpg", category: "Spaguetti" },
]
