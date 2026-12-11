export type PortfolioCategory = 'Editorial' | 'Moda' | 'Belleza' | 'Still life' | 'Documental'

export interface PortfolioWork {
  id: string
  title: string
  client: string
  year: string
  category: PortfolioCategory
  cover: string
  alt: string
  description: string
  tags: string[]
  palette: string[]
  location: string
  credits: string
  shotCode: string
  camera: string
  lens: string
  aperture: string
  lightingScheme: string
  heroId?: string
}

export interface PortfolioProfile {
  name: string
  role: string
  location: string
  availability: string
  email: string
  instagram: string
  portrait: string
  quote: string
  bio: string
  longBio: string
  stats: { value: string; label: string }[]
  services: { title: string; description: string }[]
  clients: string[]
}

export const portfolioProfile: PortfolioProfile = {
  name: 'Lucía Marín',
  role: 'Fotógrafa editorial & de moda',
  location: 'Madrid · disponible en toda Europa',
  availability: 'Agenda abierta para otoño 2026',
  email: 'hola@luciamarin.studio',
  instagram: '@luciamarin.studio',
  portrait: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1200&q=80',
  quote: 'La luz no se improvisa: se escucha, se mide y se deja caer en el lugar exacto.',
  bio: 'Construyo imágenes editoriales desde la luz, el color y una dirección de arte muy física. Trabajo con marcas y publicaciones que necesitan una mirada cálida, precisa y con carácter.',
  longBio:
    'Llevo más de una década moviéndome entre el estudio y la localización. Mi proceso empieza mucho antes del disparo: moodboard, pruebas de iluminación, paleta y un plan de set que permita improvisar sin perder la intención. Me interesa el retrato que se siente cercano, la moda que cuenta algo y las imágenes que siguen funcionando cuando la tendencia pasa.',
  stats: [
    { value: '12', label: 'años de oficio' },
    { value: '140+', label: 'editoriales' },
    { value: '38', label: 'marcas' },
  ],
  services: [
    { title: 'Editorial & campaña', description: 'Dirección de fotografía, set design y acompañamiento de arte de principio a fin.' },
    { title: 'Retrato de marca', description: 'Retratos con luz construida para equipos, fundadores y perfiles creativos.' },
    { title: 'Contenido de producto', description: 'Bodegón y still life con una paleta coherente y acabado editorial.' },
    { title: 'Consultoría de luz', description: 'Diseño de esquemas de iluminación y preproducción 3D para otras productoras.' },
  ],
  clients: ['Maison Lune', 'Atelier Sol', 'Neon District', 'Kroma Collective', 'Revista Sur', 'Estudio Norte'],
}

export const portfolioWorks: PortfolioWork[] = [
  {
    id: 'aurora-editorial',
    title: 'Aurora Editorial',
    client: 'Maison Lune',
    year: '2026',
    category: 'Editorial',
    cover: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1800&q=85',
    alt: 'Retrato editorial de perfil con luz cálida y fondo oscuro',
    description: 'Un retrato de piel y ámbar para la campaña de otoño de Maison Lune. Luz lateral, sombra limpia y una paleta que huele a estudio.',
    tags: ['Retrato', 'Key light', 'Otoño'],
    palette: ['#1C1714', '#E8D8C3', '#C89B6D', '#8A5A44', '#F5F1EA'],
    location: 'Estudio A · Madrid',
    credits: 'Fotografía: Lucía Marín · Arte: Iker Vidal · Estilismo: Vera Cruz',
    shotCode: 'SHOT 01 · 85MM',
    camera: 'Hasselblad X2D 100C',
    lens: '85mm Prime',
    aperture: 'f/1.8 · 1/160s',
    lightingScheme: 'Key 3200K · Rim 5600K',
    heroId: 'aurora-editorial',
  },
  {
    id: 'nocturna-studio',
    title: 'Nocturna Studio',
    client: 'Neon District',
    year: '2025',
    category: 'Moda',
    cover: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1800&q=85',
    alt: 'Editorial de moda con luz de color azul y magenta',
    description: 'Cobalto y magenta para una colección que vive de noche. Un set de gels cruzados, reflejos húmedos y movimiento controlado.',
    tags: ['Color', 'Dual gel', 'Movimiento'],
    palette: ['#080B1A', '#4D7CFF', '#FF4FD8', '#7C5CFF', '#DCE6FF'],
    location: 'Nave 12 · Barcelona',
    credits: 'Fotografía: Lucía Marín · Arte: Teo Navarro · Talento: Nadia Cruz',
    shotCode: 'SHOT 02 · 50MM',
    camera: 'Leica SL3',
    lens: '50mm APO',
    aperture: 'f/1.4 · 1/250s',
    lightingScheme: 'Dual Gel 3200K/5600K',
    heroId: 'nocturna-studio',
  },
  {
    id: 'solstice-vogue',
    title: 'Solstice Vogue',
    client: 'Atelier Sol',
    year: '2025',
    category: 'Editorial',
    cover: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1800&q=85',
    alt: 'Retrato de moda con luz suave y fondo neutro',
    description: 'Luz suave, tejidos naturales y una calma que se sostiene sola. La versión más luminosa del universo Atelier Sol.',
    tags: ['Natural', 'Soft light', 'Beauty'],
    palette: ['#17130F', '#F5F1EA', '#E3D5C3', '#BFA98F', '#8C7459'],
    location: 'Casa del Lago · Madrid',
    credits: 'Fotografía: Lucía Marín · Arte: Hugo Sanz · Estilismo: Alba Reyes',
    shotCode: 'SHOT 03 · 85MM',
    camera: 'Phase One IQ4',
    lens: '85mm LS',
    aperture: 'f/2.0 · 1/200s',
    lightingScheme: 'Octabox 5200K · Fill 5600K',
    heroId: 'solstice-vogue',
  },
  {
    id: 'kroma-lab',
    title: 'Kroma Lab',
    client: 'Kroma Collective',
    year: '2026',
    category: 'Belleza',
    cover: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=1800&q=85',
    alt: 'Retrato de belleza con claroscuro frío de alto contraste',
    description: 'Un estudio de piel y textura con claroscuro frío. Menos relleno, más borde: la belleza aparece en el contraste.',
    tags: ['Beauty', 'Chiaroscuro', 'Textura'],
    palette: ['#07090C', '#E8F0FF', '#5B7A99', '#22303F', '#94A9BF'],
    location: 'Kroma Lab · Valencia',
    credits: 'Fotografía: Lucía Marín · Arte: Oriol Pons · Makeup: Mara Llorens',
    shotCode: 'SHOT 04 · 105MM',
    camera: 'Sony A7R V',
    lens: '105mm Macro',
    aperture: 'f/2.8 · 1/125s',
    lightingScheme: 'Snoot 3200K · Edge 5600K',
    heroId: 'kroma-lab',
  },
  {
    id: 'costa-salvaje',
    title: 'Costa Salvaje',
    client: 'Revista Sur',
    year: '2024',
    category: 'Documental',
    cover: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1800&q=85',
    alt: 'Editorial de exterior con luz de atardecer y movimiento',
    description: 'Un diario visual de verano rodado entre roca, sal y último sol. Menos producción, más presencia: la cámara como cuaderno.',
    tags: ['Localización', 'Golden hour', 'Diario'],
    palette: ['#2A2118', '#F2C48B', '#C97A4A', '#6E4B35', '#F7E9D4'],
    location: 'Costa Brava · Girona',
    credits: 'Fotografía: Lucía Marín · Producción: Estudio Norte',
    shotCode: 'SHOT 05 · 35MM',
    camera: 'Leica M11',
    lens: '35mm Summilux',
    aperture: 'f/2.0 · 1/500s',
    lightingScheme: 'Golden 3200K · Sky 5600K',
  },
  {
    id: 'materia',
    title: 'Materia',
    client: 'Estudio Norte',
    year: '2024',
    category: 'Still life',
    cover: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=1800&q=85',
    alt: 'Bodegón editorial de cámara y objetos con luz dura',
    description: 'Objetos que hablan de oficio. Un bodegón de herramientas, papel y metal con una sola fuente dura y mucho espacio negativo.',
    tags: ['Still life', 'Producto', 'Luz dura'],
    palette: ['#11100E', '#D9C8B2', '#9A7A55', '#4D3A2A', '#F1E8DC'],
    location: 'Estudio Norte · Madrid',
    credits: 'Fotografía: Lucía Marín · Set: Estudio Norte',
    shotCode: 'SHOT 06 · 90MM',
    camera: 'Hasselblad X2D 100C',
    lens: '90mm Macro',
    aperture: 'f/5.6 · 1/125s',
    lightingScheme: 'Fresnel 3200K · Specular 5600K',
  },
]

export const portfolioCategories = ['Todos', ...Array.from(new Set(portfolioWorks.map((work) => work.category)))]
