import type { MetadataRoute } from 'next';
import { cajons } from '@/data/cajons';

// TODO: ganti dengan domain asli saat tersedia
const BASE_URL = 'https://mang-eci-cajon.pages.dev';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, lastModified: new Date() },
    { url: `${BASE_URL}/cajon`, lastModified: new Date() },
    { url: `${BASE_URL}/cara-pembelian`, lastModified: new Date() },
    { url: `${BASE_URL}/tentang`, lastModified: new Date() },
    { url: `${BASE_URL}/galeri`, lastModified: new Date() },
    { url: `${BASE_URL}/custom`, lastModified: new Date() },
    { url: `${BASE_URL}/faq`, lastModified: new Date() },
  ];
  const productRoutes: MetadataRoute.Sitemap = cajons.map((c) => ({
    url: `${BASE_URL}/cajon/${c.slug}`,
    lastModified: new Date(),
  }));
  return [...staticRoutes, ...productRoutes];
}