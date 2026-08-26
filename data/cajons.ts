// DATA PRODUK CAJON — MANG ECI CAJON
// =========================================================
// Tambah produk baru cukup menambah object di array `cajons`.
// Setiap produk: image (foto utama) + gallery (array foto tambahan).
// =========================================================

export interface Cajon {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  fullDescription: string;
  materials: string[];
  sound: string[];
  dimensions?: string;
  price?: number | null;
  status: 'ready' | 'pre-order' | 'sold-out';
  image: string;
  gallery: string[];
}

export const cajons: Cajon[] = [
  {
    slug: 'cajon-classic',
    name: 'Cajon Classic',
    tagline: 'Serbaguna untuk semua genre.',
    description: 'Cajon all-around dengan suara seimbang—bass dalam dan snare jernih. Cocok untuk pemula hingga profesional.',
    fullDescription:
      'Cajon Classic dirancang sebagai cajon paling fleksibel dari MANG ECI CAJON. Dengan chamber optimal dan snare internal yang dapat disetel, cajon ini memberi keseimbangan antara bass solid dan snare responsif.',
    materials: ['MDF Premium', 'Mahogany Veneer', 'Snare internal'],
    sound: ['Bass dalam & solid', 'Snare responsif', 'Suara hangat & natural'],
    dimensions: '30 x 30 x 47 cm',
    price: 1250000,
    status: 'pre-order',
    image: 'cajon-classic-1.jpg',
    gallery: ['cajon-classic-1.jpg', 'cajon-classic-2.jpg'],
  },
  {
    slug: 'cajon-pro',
    name: 'Cajon Pro',
    tagline: 'Suara premium untuk panggung.',
    description: 'Cajon solid wood dengan sistem snare ganda untuk proyeksi maksimal di pertunjukan live.',
    fullDescription:
      'Cajon Pro dibangun dari solid wood pilihan dengan sistem snare ganda yang dapat disetel, memberikan proyeksi dan presisi untuk performa live maupun recording.',
    materials: ['Solid Wood', 'Birch Plywood', 'Snare Double System'],
    sound: ['Proyeksi kuat', 'Snare tajam & jelas', 'Bass punchy'],
    dimensions: '30 x 30 x 47 cm',
    price: 1900000,
    status: 'pre-order',
    image: 'cajon-pro-1.jpg',
    gallery: ['cajon-pro-1.jpg', 'cajon-pro-2.jpg'],
  },
  {
    slug: 'cajon-studio',
    name: 'Cajon Studio',
    tagline: 'Kontrol suara untuk rekaman.',
    description: 'Cajon dengan karakter suara terkontrol dan minim resonansi liar—ideal untuk recording.',
    fullDescription:
      'Cajon Studio difokuskan untuk kebutuhan rekaman. Dengan desain chamber ketat dan material yang mengurangi resonansi liar, menghasilkan suara bersih, fokus, dan mudah di-mix.',
    materials: ['Maple Plywood', 'Aluminium Tuning', 'Snare Custom'],
    sound: ['Suara fokus & bersih', 'Resonansi terkontrol', 'Ideal untuk recording'],
    dimensions: '28 x 28 x 45 cm',
    price: 1600000,
    status: 'pre-order',
    image: 'cajon-studio-1.jpg',
    gallery: ['cajon-studio-1.jpg', 'cajon-studio-2.jpg'],
  },
];

export function formatPrice(price: number | null | undefined): string {
  if (!price) return 'Hubungi kami';
  return 'Rp ' + price.toLocaleString('id-ID');
}