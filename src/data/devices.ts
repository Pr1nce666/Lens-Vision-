export type DeviceCategory = 'iphone' | 'apple-watch' | 'galaxy-phone' | 'galaxy-watch'

export interface DeviceModel {
  id: string
  name: string
  category: DeviceCategory
  /** e.g. case/screen size label */
  sizes: string[]
  year: number
}

export interface CategoryInfo {
  id: DeviceCategory
  label: string
  blurb: string
}

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'iphone',
    label: 'iPhone',
    blurb: 'All current-generation and prior two years of iPhone models.',
  },
  {
    id: 'apple-watch',
    label: 'Apple Watch',
    blurb: 'Every case size across the current and prior two generations.',
  },
  {
    id: 'galaxy-phone',
    label: 'Samsung Galaxy',
    blurb: 'Galaxy S series, Plus, Ultra, FE, and Note variants.',
  },
  {
    id: 'galaxy-watch',
    label: 'Samsung Galaxy Watch',
    blurb: 'Current and prior two years, every case size.',
  },
]

/** 13 strengths: +1.00 to +4.00 in 0.25 increments */
export const STRENGTHS: string[] = Array.from({ length: 13 }, (_, i) => {
  const val = 1 + i * 0.25
  return `+${val.toFixed(2)}`
})

const iphoneModels: DeviceModel[] = [
  // Current gen: iPhone 17 series (6)
  { id: 'iphone-17-pro-max', name: 'iPhone 17 Pro Max', category: 'iphone', sizes: ['6.9"'], year: 2026 },
  { id: 'iphone-17-pro', name: 'iPhone 17 Pro', category: 'iphone', sizes: ['6.3"'], year: 2026 },
  { id: 'iphone-17-plus', name: 'iPhone 17 Plus', category: 'iphone', sizes: ['6.7"'], year: 2026 },
  { id: 'iphone-17', name: 'iPhone 17', category: 'iphone', sizes: ['6.3"'], year: 2026 },
  { id: 'iphone-17e', name: 'iPhone 17e', category: 'iphone', sizes: ['6.1"'], year: 2026 },
  { id: 'iphone-air', name: 'iPhone Air', category: 'iphone', sizes: ['6.5"'], year: 2026 },
  // Prior gen: iPhone 16 series (5)
  { id: 'iphone-16-pro-max', name: 'iPhone 16 Pro Max', category: 'iphone', sizes: ['6.9"'], year: 2025 },
  { id: 'iphone-16-pro', name: 'iPhone 16 Pro', category: 'iphone', sizes: ['6.3"'], year: 2025 },
  { id: 'iphone-16-plus', name: 'iPhone 16 Plus', category: 'iphone', sizes: ['6.7"'], year: 2025 },
  { id: 'iphone-16', name: 'iPhone 16', category: 'iphone', sizes: ['6.1"'], year: 2025 },
  { id: 'iphone-16e', name: 'iPhone 16e', category: 'iphone', sizes: ['6.1"'], year: 2025 },
  // Prior 2 gens: iPhone 15 series (5)
  { id: 'iphone-15-pro-max', name: 'iPhone 15 Pro Max', category: 'iphone', sizes: ['6.7"'], year: 2024 },
  { id: 'iphone-15-pro', name: 'iPhone 15 Pro', category: 'iphone', sizes: ['6.1"'], year: 2024 },
  { id: 'iphone-15-plus', name: 'iPhone 15 Plus', category: 'iphone', sizes: ['6.7"'], year: 2024 },
  { id: 'iphone-15', name: 'iPhone 15', category: 'iphone', sizes: ['6.1"'], year: 2024 },
  { id: 'iphone-se-3', name: 'iPhone SE (3rd gen)', category: 'iphone', sizes: ['4.7"'], year: 2024 },
]

const appleWatchModels: DeviceModel[] = [
  { id: 'watch-series-11', name: 'Apple Watch Series 11', category: 'apple-watch', sizes: ['41mm', '45mm'], year: 2026 },
  { id: 'watch-ultra-3', name: 'Apple Watch Ultra 3', category: 'apple-watch', sizes: ['49mm'], year: 2026 },
  { id: 'watch-se-3', name: 'Apple Watch SE 3', category: 'apple-watch', sizes: ['40mm', '44mm'], year: 2026 },
  { id: 'watch-series-10', name: 'Apple Watch Series 10', category: 'apple-watch', sizes: ['42mm', '46mm'], year: 2025 },
  { id: 'watch-ultra-2', name: 'Apple Watch Ultra 2', category: 'apple-watch', sizes: ['49mm'], year: 2025 },
  { id: 'watch-series-9', name: 'Apple Watch Series 9', category: 'apple-watch', sizes: ['41mm', '45mm'], year: 2024 },
  { id: 'watch-se-2', name: 'Apple Watch SE (2nd gen)', category: 'apple-watch', sizes: ['40mm', '44mm'], year: 2024 },
]

const galaxyPhoneModels: DeviceModel[] = [
  // Galaxy S25 series (5)
  { id: 'galaxy-s25-ultra', name: 'Galaxy S25 Ultra', category: 'galaxy-phone', sizes: ['6.9"'], year: 2026 },
  { id: 'galaxy-s25-plus', name: 'Galaxy S25+', category: 'galaxy-phone', sizes: ['6.7"'], year: 2026 },
  { id: 'galaxy-s25', name: 'Galaxy S25', category: 'galaxy-phone', sizes: ['6.2"'], year: 2026 },
  { id: 'galaxy-s25-edge', name: 'Galaxy S25 Edge', category: 'galaxy-phone', sizes: ['6.6"'], year: 2026 },
  { id: 'galaxy-s25-fe', name: 'Galaxy S25 FE', category: 'galaxy-phone', sizes: ['6.7"'], year: 2026 },
  // Galaxy S24 series (4)
  { id: 'galaxy-s24-ultra', name: 'Galaxy S24 Ultra', category: 'galaxy-phone', sizes: ['6.8"'], year: 2025 },
  { id: 'galaxy-s24-plus', name: 'Galaxy S24+', category: 'galaxy-phone', sizes: ['6.7"'], year: 2025 },
  { id: 'galaxy-s24', name: 'Galaxy S24', category: 'galaxy-phone', sizes: ['6.2"'], year: 2025 },
  { id: 'galaxy-s24-fe', name: 'Galaxy S24 FE', category: 'galaxy-phone', sizes: ['6.7"'], year: 2025 },
  // Galaxy S23 series + Note (5)
  { id: 'galaxy-s23-ultra', name: 'Galaxy S23 Ultra', category: 'galaxy-phone', sizes: ['6.8"'], year: 2024 },
  { id: 'galaxy-s23-plus', name: 'Galaxy S23+', category: 'galaxy-phone', sizes: ['6.6"'], year: 2024 },
  { id: 'galaxy-s23', name: 'Galaxy S23', category: 'galaxy-phone', sizes: ['6.1"'], year: 2024 },
  { id: 'galaxy-s23-fe', name: 'Galaxy S23 FE', category: 'galaxy-phone', sizes: ['6.4"'], year: 2024 },
  { id: 'galaxy-note-20-ultra', name: 'Galaxy Note 20 Ultra', category: 'galaxy-phone', sizes: ['6.9"'], year: 2024 },
]

const galaxyWatchModels: DeviceModel[] = [
  { id: 'galaxy-watch-8', name: 'Galaxy Watch 8', category: 'galaxy-watch', sizes: ['40mm', '44mm'], year: 2026 },
  { id: 'galaxy-watch-8-classic', name: 'Galaxy Watch 8 Classic', category: 'galaxy-watch', sizes: ['46mm'], year: 2026 },
  { id: 'galaxy-watch-ultra', name: 'Galaxy Watch Ultra', category: 'galaxy-watch', sizes: ['47mm'], year: 2026 },
  { id: 'galaxy-watch-7', name: 'Galaxy Watch 7', category: 'galaxy-watch', sizes: ['40mm', '44mm'], year: 2025 },
  { id: 'galaxy-watch-6', name: 'Galaxy Watch 6', category: 'galaxy-watch', sizes: ['40mm', '44mm'], year: 2024 },
  { id: 'galaxy-watch-6-classic', name: 'Galaxy Watch 6 Classic', category: 'galaxy-watch', sizes: ['43mm', '47mm'], year: 2024 },
]

export const ALL_DEVICES: DeviceModel[] = [
  ...iphoneModels,
  ...appleWatchModels,
  ...galaxyPhoneModels,
  ...galaxyWatchModels,
]

export function devicesByCategory(category: DeviceCategory): DeviceModel[] {
  return ALL_DEVICES.filter((d) => d.category === category)
}

/** Total SKU count = sum(sizes across all devices) * 13 strengths */
export function totalSkuCount(): number {
  const sizeCount = ALL_DEVICES.reduce((sum, d) => sum + d.sizes.length, 0)
  return sizeCount * STRENGTHS.length
}

export function skuId(deviceId: string, size: string, strength: string): string {
  return `${deviceId}__${size.replace(/[^\w.]/g, '')}__${strength.replace('+', 'p').replace('.', '')}`
}

/**
 * Placeholder launch pricing, flat per device category (consistent with how
 * most screen-protector brands price — same product regardless of the
 * specific model). Adjust once real pricing is set.
 */
const CATEGORY_PRICE: Record<DeviceCategory, number> = {
  iphone: 59.99,
  'apple-watch': 49.99,
  'galaxy-phone': 59.99,
  'galaxy-watch': 49.99,
}

export interface Product {
  /** unique per device + size, independent of strength */
  id: string
  deviceId: string
  name: string
  category: DeviceCategory
  size: string
  year: number
  price: number
}

/** One product per device + case/screen size — the unit a shopper actually buys, before picking a strength. */
export const PRODUCTS: Product[] = ALL_DEVICES.flatMap((device) =>
  device.sizes.map((size) => ({
    id: `${device.id}--${size.replace(/[^\w.]/g, '')}`,
    deviceId: device.id,
    name: device.name,
    category: device.category,
    size,
    year: device.year,
    price: CATEGORY_PRICE[device.category],
  })),
)

export function productsByCategory(category: DeviceCategory): Product[] {
  return PRODUCTS.filter((p) => p.category === category)
}
