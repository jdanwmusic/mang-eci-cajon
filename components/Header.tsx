import Link from 'next/link';
import { config, buildWhatsAppLink } from '@/data/config';

export default function Header() {
  const links = [
    { href: '/', label: 'Beranda' },
    { href: '/cajon', label: 'Produk' },
    { href: '/cara-pembelian', label: 'Cara Pembelian' },
    { href: '/tentang', label: 'Tentang' },
    { href: '/galeri', label: 'Galeri' },
    { href: '/custom', label: 'Custom' },
    { href: '/faq', label: 'FAQ' },
  ];
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#171009]/90 backdrop-blur">
      <div className="container-site flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-brand-500 font-heading text-lg font-bold text-white">EC</span>
          <span className="font-heading text-lg font-bold tracking-wide text-white">MANG ECI<span className="text-brand-400"> CAJON</span></span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-sm text-white/80 hover:text-brand-400 transition-colors">{l.label}</Link>
          ))}
        </nav>
        <a href={buildWhatsAppLink(`Halo ${config.brand}, saya ingin bertanya tentang cajon.`)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp hidden px-4 py-2 text-sm md:inline-flex">
          WhatsApp
        </a>
        <details className="md:hidden">
          <summary className="flex h-10 w-10 cursor-pointer list-none items-center justify-center text-white">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
          </summary>
          <nav className="absolute left-0 right-0 top-16 flex flex-col gap-4 border-b border-white/10 bg-[#171009] p-6">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="text-white/90">{l.label}</Link>
            ))}
            <a href={buildWhatsAppLink('')} target="_blank" rel="noopener noreferrer" className="btn-whatsapp text-center">WhatsApp</a>
          </nav>
        </details>
      </div>
    </header>
  );
}