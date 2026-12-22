export type Brand = 'Samsung' | 'Apple' | 'Xiaomi';

export interface TabletProduct {
  id: string;
  brand: Brand;
  model: string;
  specs: string[];
  price: string;
  /** CSS 3D hardware dimensions (px) reflecting real screen proportions */
  width: number;
  height: number;
  depth: number;
  bezel: number;
  radius: number;
  /** Slight resting 3D orientation */
  rotateX: number;
  rotateY: number;
  rotateZ: number;
  /** Floating animation timing */
  floatDuration: number;
  floatDelay: number;
  /** Landscape camera placement & optional ultra-slim notch */
  landscape: boolean;
  hasNotch?: boolean;
  /** Distinct gradient screen wallpaper artwork (pure CSS) */
  screenBg: string;
  screenOrbA: string;
  screenOrbB: string;
  screenTime: string;
  /** Metallic chassis tones */
  metalLight: string;
  metalMid: string;
  metalDark: string;
  rim: string;
  /** Ambient halo color behind floating tablet */
  halo: string;
}

export const SHOP = {
  owner: 'IBRAHIM',
  displayName: 'Ibrahim',
  subtitle: 'Tablets: models and prices',
  phoneDisplay: '+92 337 3966780',
  phoneHref: 'tel:+923373966780',
  whatsappHref: 'https://wa.me/923373966780',
  footerDisclaimer:
    'Approximate market prices, December 2026. Message to confirm price and stock. Pictures are illustrations, not product photos.',
} as const;

export const TABLETS: TabletProduct[] = [
  {
    id: 'samsung-galaxy-tab-a11',
    brand: 'Samsung',
    model: 'Galaxy Tab A11',
    specs: ['4GB/64GB', '8.7 inch', 'Wi-Fi'],
    price: 'Rs 49,999',
    width: 132,
    height: 184,
    depth: 12,
    bezel: 8,
    radius: 15,
    rotateX: 11,
    rotateY: -22,
    rotateZ: -2,
    floatDuration: 5.4,
    floatDelay: 0,
    landscape: false,
    screenBg: 'linear-gradient(155deg, #0b2454 0%, #124d9c 45%, #19a1c9 100%)',
    screenOrbA: 'radial-gradient(circle, rgba(125, 226, 255, 0.72) 0%, transparent 70%)',
    screenOrbB: 'radial-gradient(circle, rgba(56, 114, 240, 0.65) 0%, transparent 70%)',
    screenTime: '10:08',
    metalLight: '#d8e0ec',
    metalMid: '#7c8ba3',
    metalDark: '#232c3d',
    rim: 'rgba(226, 236, 250, 0.45)',
    halo: 'rgba(25, 161, 201, 0.24)',
  },
  {
    id: 'samsung-galaxy-tab-s11-ultra',
    brand: 'Samsung',
    model: 'Galaxy Tab S11 Ultra',
    specs: ['12GB/256GB', '14.6 inch'],
    price: 'Rs 374,999',
    width: 242,
    height: 154,
    depth: 10,
    bezel: 5,
    radius: 12,
    rotateX: 12,
    rotateY: -18,
    rotateZ: 1.5,
    floatDuration: 6.1,
    floatDelay: -1.3,
    landscape: true,
    hasNotch: true,
    screenBg: 'linear-gradient(135deg, #062b2c 0%, #0f6b63 46%, #31c49f 100%)',
    screenOrbA: 'radial-gradient(circle, rgba(140, 245, 212, 0.68) 0%, transparent 68%)',
    screenOrbB: 'radial-gradient(circle, rgba(16, 128, 122, 0.7) 0%, transparent 70%)',
    screenTime: '10:08',
    metalLight: '#e3d5b2',
    metalMid: '#8a826f',
    metalDark: '#23211e',
    rim: 'rgba(243, 224, 174, 0.44)',
    halo: 'rgba(49, 196, 159, 0.2)',
  },
  {
    id: 'apple-ipad-11-a16',
    brand: 'Apple',
    model: 'iPad 11 (A16)',
    specs: ['128GB', '11 inch', 'Wi-Fi'],
    price: 'Rs 139,999',
    width: 152,
    height: 194,
    depth: 12,
    bezel: 8,
    radius: 18,
    rotateX: 10,
    rotateY: 19,
    rotateZ: 2,
    floatDuration: 5.7,
    floatDelay: -2.2,
    landscape: true,
    screenBg: 'linear-gradient(150deg, #4b1d1a 0%, #b84a2d 44%, #f4b24e 100%)',
    screenOrbA: 'radial-gradient(circle, rgba(255, 224, 138, 0.78) 0%, transparent 68%)',
    screenOrbB: 'radial-gradient(circle, rgba(235, 98, 64, 0.68) 0%, transparent 70%)',
    screenTime: '09:41',
    metalLight: '#f2e8d4',
    metalMid: '#9d9586',
    metalDark: '#2f2b26',
    rim: 'rgba(255, 240, 204, 0.5)',
    halo: 'rgba(244, 178, 78, 0.22)',
  },
  {
    id: 'apple-ipad-air-11-m4',
    brand: 'Apple',
    model: 'iPad Air 11 (M4)',
    specs: ['11 inch', 'Wi-Fi'],
    price: 'Rs 223,995',
    width: 154,
    height: 196,
    depth: 11,
    bezel: 7,
    radius: 18,
    rotateX: 12,
    rotateY: -19,
    rotateZ: -1.5,
    floatDuration: 5.9,
    floatDelay: -0.7,
    landscape: true,
    screenBg: 'linear-gradient(148deg, #161b47 0%, #374b9e 48%, #77b5f7 100%)',
    screenOrbA: 'radial-gradient(circle, rgba(190, 225, 255, 0.78) 0%, transparent 68%)',
    screenOrbB: 'radial-gradient(circle, rgba(84, 114, 232, 0.65) 0%, transparent 70%)',
    screenTime: '09:41',
    metalLight: '#d8e3f5',
    metalMid: '#73829f',
    metalDark: '#1f2636',
    rim: 'rgba(218, 232, 255, 0.48)',
    halo: 'rgba(119, 181, 247, 0.22)',
  },
  {
    id: 'xiaomi-redmi-pad-2-97',
    brand: 'Xiaomi',
    model: 'Redmi Pad 2 9.7',
    specs: ['9.7 inch', 'Wi-Fi'],
    price: 'Rs 55,799',
    width: 142,
    height: 186,
    depth: 13,
    bezel: 8,
    radius: 15,
    rotateX: 11,
    rotateY: 21,
    rotateZ: 1.8,
    floatDuration: 5.2,
    floatDelay: -1.9,
    landscape: false,
    screenBg: 'linear-gradient(155deg, #3c1623 0%, #8f2d49 46%, #e3825f 100%)',
    screenOrbA: 'radial-gradient(circle, rgba(255, 198, 168, 0.74) 0%, transparent 68%)',
    screenOrbB: 'radial-gradient(circle, rgba(212, 74, 108, 0.62) 0%, transparent 70%)',
    screenTime: '11:20',
    metalLight: '#e5d3cb',
    metalMid: '#917469',
    metalDark: '#2c201d',
    rim: 'rgba(248, 219, 206, 0.44)',
    halo: 'rgba(227, 130, 95, 0.2)',
  },
  {
    id: 'xiaomi-pad-8',
    brand: 'Xiaomi',
    model: 'Pad 8',
    specs: ['Wi-Fi'],
    price: 'Rs 144,999',
    width: 214,
    height: 152,
    depth: 11,
    bezel: 6,
    radius: 14,
    rotateX: 13,
    rotateY: -17,
    rotateZ: -1.2,
    floatDuration: 6.3,
    floatDelay: -2.8,
    landscape: true,
    screenBg: 'linear-gradient(142deg, #102333 0%, #1d5d73 48%, #77d4d8 100%)',
    screenOrbA: 'radial-gradient(circle, rgba(186, 245, 248, 0.74) 0%, transparent 68%)',
    screenOrbB: 'radial-gradient(circle, rgba(44, 148, 174, 0.62) 0%, transparent 70%)',
    screenTime: '11:20',
    metalLight: '#d5e2e8',
    metalMid: '#6b828e',
    metalDark: '#1c2830',
    rim: 'rgba(218, 240, 248, 0.46)',
    halo: 'rgba(119, 212, 216, 0.2)',
  },
];

export function getProductWhatsAppUrl(tablet: TabletProduct): string {
  const message = `Assalam-o-Alaikum Ibrahim, I want to confirm price and stock for ${tablet.brand} ${tablet.model} (${tablet.price}).`;
  return `${SHOP.whatsappHref}?text=${encodeURIComponent(message)}`;
}
