import Link from 'next/link';
import { config, buildWhatsAppLink } from '@/data/config';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#120c07] py-12">
      <div className="container-site">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded bg-brand-500 font-heading font-bold text-white">EC</span>
              <span className="font-heading text-lg font-bold text-white">MANG ECI CAJON</span>
            </div>
            <p className="text-sm text-white/60">Cajon handmade dengan karakter suara kaya dan craftsmanship kayu premium.</p>
          </div>
          <div>
            <h4 className="mb-3 font-heading text-sm font-bold text-white">Navigasi</h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li><Link href="/" className="hover:text-brand-400">Beranda</Link></li>
              <li><Link href="/cajon" className="hover:text-brand-400">Produk</Link></li>
              <li><Link href="/cara-pembelian" className="hover:text-brand-400">Cara Pembelian</Link></li>
              <li><Link href="/tentang" className="hover:text-brand-400">Tentang</Link></li>
              <li><Link href="/galeri" className="hover:text-brand-400">Galeri</Link></li>
              <li><Link href="/custom" className="hover:text-brand-400">Custom</Link></li>
              <li><Link href="/faq" className="hover:text-brand-400">FAQ</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 font-heading text-sm font-bold text-white">Kontak</h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li><a href={buildWhatsAppLink('')} target="_blank" rel="noopener noreferrer" className="hover:text-brand-400">WhatsApp: {config.whatsappDisplay}</a></li>
              <li><a href={`mailto:${config.email}`} className="hover:text-brand-400">{config.email}</a></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 font-heading text-sm font-bold text-white">Alamat</h4>
            <p className="text-sm text-white/60">{config.address}</p>
          </div>
        </div>
        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-white/40">
          <p>&copy; {new Date().getFullYear()} MANG ECI CAJON. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}