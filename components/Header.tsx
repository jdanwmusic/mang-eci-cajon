import Link from 'next/link';
import { config, buildWhatsAppLink } from '@/data/config';

const links = [
  { href: '/', label: 'Beranda' },
  { href: '/cajon', label: 'Produk' },
  { href: '/cara-pembelian', label: 'Cara Pembelian' },
  { href: '/tentang', label: 'Tentang' },
  { href: '/galeri', label: 'Galeri' },
  { href: '/custom', label: 'Custom' },
  { href: '/faq', label: 'FAQ' },
];

// Announcement bar
function Announcement() {
  return (
    <div className="bg-[#171009] px-3 py-2 text-center text-xs font-medium tracking-wide text-white/80">
      Cajon Handmade Lokal · Pesan mudah via WhatsApp
    </div>
  );
}

export default function Header() {
  return (
    <header className="sticky top-0 z-50 shadow-sm">
      <Announcement />
      {/* Main header — LIGHT background (readability, esp mobile) */}
      <div className="border-b border-neutral-200 bg-white">
        <div className="container-site flex h-16 items-center justify-between">
          {/* Left: hamburger (mobile) */}
          <details className="md:hidden relative">
            <summary className="flex h-10 w-10 cursor-pointer list-none items-center justify-center text-neutral-800">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
            </summary>
            <nav className="absolute left-0 top-16 flex min-w-[240px] flex-col gap-1 rounded-xl border border-neutral-200 bg-white p-3 shadow-xl">
              {links.map((l) => (
                <Link key={l.href} href={l.href} className="rounded-lg px-3 py-2 text-sm font-medium text-neutral-800 hover:bg-neutral-100">
                  {l.label}
                </Link>
              ))}
              <a href={buildWhatsAppLink('')} target="_blank" rel="noopener noreferrer" className="mt-1 rounded-lg bg-[#25D366] px-3 py-2 text-center text-sm font-bold text-white">
                WhatsApp
              </a>
            </nav>
          </details>

          {/* Logo — center on mobile */}
          <Link href="/" className="flex items-center gap-2 md:mr-4">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#171009] font-heading text-lg font-bold text-amber-400">EC</span>
            <span className="font-heading text-lg font-bold tracking-wide text-neutral-900">
              MANG ECI<span className="text-amber-600"> CAJON</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-5 lg:flex">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="text-sm font-medium text-neutral-700 hover:text-amber-600 transition-colors">
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Right: WhatsApp CTA (desktop) */}
          <a href={buildWhatsAppLink(`Halo ${config.brand}, saya ingin bertanya tentang cajon.`)} target="_blank" rel="noopener noreferrer" className="hidden rounded-full bg-[#25D366] px-5 py-2 text-sm font-bold text-white transition hover:bg-[#1fb558] lg:inline-flex">
            WhatsApp
          </a>

          {/* Right: WhatsApp icon (mobile, placeholder to keep logo centered) */}
          <a href={buildWhatsAppLink('')} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="md:hidden flex h-10 w-10 items-center justify-center">
            <svg viewBox="0 0 24 24" width="22" height="22" className="text-[#25D366]" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.008-.57-.008-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .162 5.331.165 11.885c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.822 11.822 0 005.683 1.448h.005c6.554 0 11.887-5.331 11.885-11.885a11.821 11.821 0 00-3.48-8.413Z"/></svg>
          </a>
        </div>
      </div>
    </header>
  );
}