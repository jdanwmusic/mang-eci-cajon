import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { cajons, formatPrice } from '@/data/cajons';

export default function CajonPage() {
  return (
    <div className="grain min-h-screen bg-[#171009] text-[#f5efe6]">
      <Header />
      <main className="container-site py-16">
        <div className="mb-12 text-center">
          <span className="mb-2 inline-block text-sm text-brand-300">Koleksi</span>
          <h1 className="font-heading text-4xl font-bold">Produk MANG ECI CAJON</h1>
          <p className="mt-3 text-white/60">Setiap cajon dibuat dengan perhatian pada suara dan karakter.</p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {cajons.map((c) => (
            <Link key={c.slug} href={`/cajon/${c.slug}`} className="group card">
              <div className="aspect-square overflow-hidden bg-[#0f0a06]">
                <img src={`/images/cajons/${c.image}`} alt={`${c.name} cajon`} loading="lazy" className="h-full w-full object-contain p-6 transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="p-5">
                <div className="mb-1 flex items-center justify-between">
                  <h2 className="font-heading text-lg font-bold">{c.name}</h2>
                  <span className={`rounded-full px-2 py-0.5 text-xs ${c.status === 'pre-order' ? 'bg-brand-500/20 text-brand-300' : c.status === 'ready' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                    {c.status === 'pre-order' ? 'Pre-order' : c.status === 'ready' ? 'Ready' : 'Terjual'}
                  </span>
                </div>
                <p className="text-sm text-white/60">{c.description}</p>
                <div className="mt-3 flex items-center justify-between">
                  <p className="font-heading text-lg font-bold text-brand-300">{formatPrice(c.price)}</p>
                  <span className="text-sm text-brand-400 group-hover:translate-x-1 transition-transform">Lihat →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}