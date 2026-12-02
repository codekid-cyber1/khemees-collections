export type CategoryFilter =
  | 'All'
  | 'Abayas'
  | 'Jalabs'
  | 'Hijabs & Khimars'
  | 'Scarfs & Islamic Items';

export type ProductCategory = Exclude<CategoryFilter, 'All'>;

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  image: string | null;
  visualType?: 'photo' | 'swatch-trio';
  fabric: string;
  description: string;
  sizes: string[];
  colorName: string;
  tag?: string;
}

export interface BagItem {
  product: Product;
  quantity: number;
  size: string;
}

export const WHATSAPP_NUMBER = '2348131987226';
export const WHATSAPP_DISPLAY = '+234 813 198 7226';
export const STORE_NAME = 'Khemees Collections';
export const STORE_HANDLE = '@khemeescollections';
export const STORE_ADDRESS =
  'Shop 34, Hassanat Hospital Shopping Complex, Taiwo Oke, Ilorin';
export const CLIENT_PROOF = '10k+ Satisfied Clients';

export const CATEGORIES: CategoryFilter[] = [
  'All',
  'Abayas',
  'Jalabs',
  'Hijabs & Khimars',
  'Scarfs & Islamic Items',
];

export const PRODUCTS: Product[] = [
  {
    id: 'flowing-maroon-abaya',
    name: 'Flowing Maroon Abaya',
    category: 'Abayas',
    price: 15000,
    image: '/images/maroon-abaya.jpg',
    visualType: 'photo',
    fabric: 'Breathable Nidha Crepe',
    description:
      'Floor-length flowing maroon abaya with delicate tonal embroidery along the front placket and scalloped lace cuff finish. Includes matching chiffon wrap.',
    sizes: ['52', '54', '56', '58'],
    colorName: 'Deep Maroon',
    tag: 'Bestseller',
  },
  {
    id: 'rose-trim-kimono-abaya',
    name: 'Rose-Trim Kimono Abaya',
    category: 'Abayas',
    price: 18500,
    image: '/images/black-khimar-abaya.jpg',
    visualType: 'photo',
    fabric: 'Heavy Korean Crepe',
    description:
      'Open-front jet-black kimono abaya detailed with intricate dusty-rose embroidery along the lapel and wide bell sleeves for effortless layering.',
    sizes: ['52', '54', '56', '58'],
    colorName: 'Jet Black & Rose Gold',
    tag: 'New Arrival',
  },
  {
    id: 'pleated-everyday-jalab',
    name: 'Pleated Everyday Jalab',
    category: 'Jalabs',
    price: 14000,
    image: '/images/everyday-jalab.jpg',
    visualType: 'photo',
    fabric: 'Soft Cotton-Linen Blend',
    description:
      'Tailored everyday modest jalab featuring clean vertical front pleats, side panels in dusty rose, and breathable full-length comfort for daily wear.',
    sizes: ['S', 'M', 'L', 'XL'],
    colorName: 'Warm Taupe & Dusty Rose',
    tag: 'Everyday Essential',
  },
  {
    id: 'silk-blend-mauve-hijab',
    name: 'Silk Blend Mauve Hijab',
    category: 'Hijabs & Khimars',
    price: 3500,
    image: '/images/silk-hijab.jpg',
    visualType: 'photo',
    fabric: 'Medina Silk Blend',
    description:
      'Lustrous, non-slip silk-blend hijab with soft matte drape and opaque coverage. Generously sized at 180cm x 75cm for versatile styling.',
    sizes: ['One Size (180x75cm)'],
    colorName: 'Dusty Mauve',
  },
  {
    id: 'ivory-blush-prayer-khimar',
    name: 'Prayer Khimar & Tasbih Set',
    category: 'Hijabs & Khimars',
    price: 9500,
    image: '/images/islamic-khimar-set.jpg',
    visualType: 'photo',
    fabric: 'Soft Chiffon & Pearl Beads',
    description:
      'Full-coverage ivory and blush chiffon khimar paired with a 99-bead pearl tasbih and coordinating woven travel prayer mat.',
    sizes: ['Standard Fit'],
    colorName: 'Ivory & Soft Blush',
    tag: 'Gift Set',
  },
  {
    id: 'signature-chiffon-scarf-trio',
    name: 'Signature Chiffon Scarf Trio',
    category: 'Scarfs & Islamic Items',
    price: 7500,
    image: null,
    visualType: 'swatch-trio',
    fabric: 'Premium Bubble Chiffon',
    description:
      'Curated bundle of three lightweight, wrinkle-resistant everyday chiffon scarfs in Dusty Rose, Warm Sand, and Charcoal Black with magnetic snag-free pins.',
    sizes: ['3-Pack Bundle'],
    colorName: 'Rose · Sand · Charcoal',
    tag: 'Value Bundle',
  },
];

export function formatNaira(amount: number): string {
  return `₦${Math.round(amount).toLocaleString('en-NG')}`;
}

export function buildWhatsAppProductUrl(
  product: Pick<Product, 'name' | 'price' | 'category'>,
  selectedSize?: string
): string {
  const sizePart = selectedSize ? ` (Size: ${selectedSize})` : '';
  const message = `Assalamu Alaikum Khemees Collections! I would like to order:\n- ${product.name}${sizePart} — ${formatNaira(product.price)}\nCategory: ${product.category}\n\nPlease confirm availability and delivery details.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppBagUrl(items: BagItem[]): string {
  if (items.length === 0) {
    return buildWhatsAppGeneralUrl();
  }

  const lines = items.map(
    (item, idx) =>
      `${idx + 1}. ${item.product.name} (${item.size}) x${item.quantity} — ${formatNaira(item.product.price * item.quantity)}`
  );
  const { subtotal } = calculateBagTotals(items);
  const message = `Assalamu Alaikum Khemees Collections! I would like to place an order:\n\n${lines.join('\n')}\n\nTotal: ${formatNaira(subtotal)}\n\nPlease confirm availability and delivery/pickup from Taiwo Oke, Ilorin.`;

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppGeneralUrl(topic?: string): string {
  const suffix = topic ? ` regarding ${topic}` : '';
  const message = `Assalamu Alaikum Khemees Collections! I would like to make an inquiry${suffix}.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function filterProducts(
  products: Product[],
  category: CategoryFilter,
  query: string
): Product[] {
  const normalizedQuery = query.trim().toLowerCase();

  return products.filter((product) => {
    const matchesCategory =
      category === 'All' || product.category === category;
    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      product.name,
      product.category,
      product.fabric,
      product.colorName,
      product.description,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

export function calculateBagTotals(
  items: Array<{ product: Pick<Product, 'price'>; quantity: number }>
): { totalItems: number; subtotal: number } {
  return items.reduce(
    (acc, item) => ({
      totalItems: acc.totalItems + item.quantity,
      subtotal: acc.subtotal + item.product.price * item.quantity,
    }),
    { totalItems: 0, subtotal: 0 }
  );
}
