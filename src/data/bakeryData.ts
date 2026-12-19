export type ProductCategory = 'Navidad 2026' | 'Clásicos Peruanos' | 'Tortas de Fiesta';

export interface ProductOption {
  label: string;
  servings: string;
  priceLabel: string;
  numericPrice?: number;
}

export interface BakeryProduct {
  id: string;
  name: string;
  category: ProductCategory;
  badge?: string;
  image: string;
  description: string;
  options: ProductOption[];
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  optionLabel: string;
  priceLabel: string;
  numericPrice?: number;
  quantity: number;
}

export interface BranchInfo {
  id: string;
  name: string;
  neighborhood: string;
  address: string;
  hoursWeek: string;
  hoursSunday: string;
  note: string;
  mapsUrl: string;
}

export const BAKERY_INFO = {
  brand: 'Pastelería Fina D. Guerreros',
  shortBrand: 'D. Guerreros',
  slogan: 'Los Reyes de las Tres Leches',
  subtitle: 'Tortas Peruanas y Argentinas • Especial Navidad',
  instagramHandle: '@pasteleriadguerreros',
  instagramUrl: 'https://www.instagram.com/pasteleriadguerreros/',
  instagramFollowers: '6.000+',
  whatsappRaw: '5491150622251',
  whatsappDisplay: '11 5062-2251',
  rating: '4.4',
  reviewsCount: 25,
  mapsUrl: 'https://maps.app.goo.gl/NPD6G8qfJceWP7ST7',
};

export const BRANCHES: BranchInfo[] = [
  {
    id: 'once',
    name: 'Sucursal Once (Casa Central)',
    neighborhood: 'Balvanera / Once, CABA',
    address: 'La Rioja 92, Once, CABA',
    hoursWeek: 'Lunes a Sábado: 11:00 – 21:00 hs',
    hoursSunday: 'Domingos: 11:00 – 17:00 hs',
    note: 'A pasos de Av. Rivadavia y Plaza Miserere. Retiro de pedidos navideños y venta en mostrador.',
    mapsUrl: 'https://maps.app.goo.gl/NPD6G8qfJceWP7ST7',
  },
  {
    id: 'bajo-flores',
    name: 'Sucursal Bajo Flores',
    neighborhood: 'Bajo Flores, CABA',
    address: 'Av. Varela y Pasaje San Juan, Bajo Flores',
    hoursWeek: 'Lunes a Sábado: 11:00 – 21:00 hs',
    hoursSunday: 'Domingos: 11:00 – 17:00 hs',
    note: 'Retiro coordinado de tortas artesanales, Tres Leches y pedidos especiales.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Av+Varela+y+Pasaje+San+Juan+CABA',
  },
];

export const PRODUCTS: BakeryProduct[] = [
  {
    id: 'mini-torta-navidad',
    name: 'Mini Torta Navideña (Regalo Ideal)',
    category: 'Navidad 2026',
    badge: 'Precio Especial $15.000',
    image: 'images/mini-torta.jpg',
    description:
      'Nuestra mini torta navideña con ganache drip de chocolate brillante, frutilla fresca y detalles dorados. Perfecta para regalar o compartir en la sobremesa.',
    options: [
      { label: 'Mini Torta', servings: '4 porciones', priceLabel: '$15.000', numericPrice: 15000 },
    ],
  },
  {
    id: 'tres-leches-real',
    name: 'Torta Tres Leches — La Reina de la Casa',
    category: 'Clásicos Peruanos',
    badge: 'Más Vendida',
    image: 'images/tres-leches.jpg',
    description:
      'Bizcochuelo artesanal ultra húmedo en mezcla de tres leches, cubierto con merengue suave, toque de canela y frutos rojos navideños. ¡Navidad sin torta no es Navidad!',
    options: [
      { label: 'Pequeña', servings: '8 – 10 porc.', priceLabel: 'Consultar' },
      { label: 'Mediana', servings: '14 – 16 porc.', priceLabel: 'Consultar' },
      { label: 'Grande', servings: '20 – 25 porc.', priceLabel: 'Consultar' },
    ],
  },
  {
    id: 'red-velvet-navidad',
    name: 'Red Velvet Edición Navidad',
    category: 'Navidad 2026',
    badge: 'Edición Limitada',
    image: 'images/hero-cakes.jpg',
    description:
      'Bizcochuelo aterciopelado rojo rubí con frosting cremoso, detalles de Oreo, chocolate y decoración festiva para brillar en tu mesa de Nochebuena.',
    options: [
      { label: 'Pequeña', servings: '8 – 10 porc.', priceLabel: 'Consultar' },
      { label: 'Mediana', servings: '14 – 16 porc.', priceLabel: 'Consultar' },
      { label: 'Grande', servings: '20 – 25 porc.', priceLabel: 'Consultar' },
    ],
  },
  {
    id: 'torta-helada-navidad',
    name: 'Torta Helada Peruana Navideña',
    category: 'Clásicos Peruanos',
    badge: 'Fresca para Diciembre',
    image: 'images/torta-helada.jpg',
    description:
      'El clásico infaltable de la pastelería peruana en colores navideños: gelatina rojo rubí, mousse suave y bizcochuelo esponjoso. Refrescante y liviana para el verano.',
    options: [
      { label: 'Pequeña', servings: '8 – 10 porc.', priceLabel: 'Consultar' },
      { label: 'Mediana', servings: '14 – 16 porc.', priceLabel: 'Consultar' },
      { label: 'Grande', servings: '20 – 25 porc.', priceLabel: 'Consultar' },
    ],
  },
  {
    id: 'selva-negra',
    name: 'Torta Selva Negra Artesanal',
    category: 'Tortas de Fiesta',
    badge: 'Favorita de Clientes',
    image: 'images/mini-torta.jpg',
    description:
      'Capas de bizcochuelo intenso de chocolate, crema chantilly fresca, cerezas y virutas de chocolate semiamargo. Elogiada por su frescura inigualable.',
    options: [
      { label: 'Pequeña', servings: '8 – 10 porc.', priceLabel: 'Consultar' },
      { label: 'Mediana', servings: '14 – 16 porc.', priceLabel: 'Consultar' },
      { label: 'Grande', servings: '20 – 25 porc.', priceLabel: 'Consultar' },
    ],
  },
  {
    id: 'torta-eventos',
    name: 'Tortas Personalizadas para Eventos',
    category: 'Tortas de Fiesta',
    badge: 'A Medida',
    image: 'images/tres-leches.jpg',
    description:
      'Casamientos, bautismos, revelación de género y cumpleaños. Diseños temáticos artesanales con sabores peruanos y argentinos a elección.',
    options: [
      { label: '15 – 20 invitados', servings: '1 piso', priceLabel: 'A cotizar' },
      { label: '30 – 45 invitados', servings: '2 pisos', priceLabel: 'A cotizar' },
      { label: '50+ invitados', servings: 'Evento especial', priceLabel: 'A cotizar' },
    ],
  },
];

export const CLIENT_QUOTES = [
  {
    name: 'Jackeline T.',
    branch: 'Bajo Flores',
    quote:
      'La torta Selva Negra estuvo muy rica, agradable y súper fresca para mi cumple. ¡Deliciosa!',
    item: 'Torta Selva Negra',
  },
  {
    name: 'Cliente verificado',
    branch: 'Once, CABA',
    quote:
      'Excelente calidad, buena atención y sobre todo muy ricas tortas. La Tres Leches es espectacular.',
    item: 'Torta Tres Leches',
  },
  {
    name: 'Cliente verificado',
    branch: 'Balvanera',
    quote:
      'Exquisitas las tortas y la atención excelente. Siempre elegimos D. Guerreros para los festejos familiares.',
    item: 'Tortas de Fiesta',
  },
];
