import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { cajons } from '@/data/cajons';

export default function GaleriPage() {
  return (
    <div className="grain min-h-screen bg-[#171009] text-[#f5efe6]">
      <Header />
      <main className="container-site py-16">
        <div className="mb-12 text-center">
          <h1 className="font-heading text-4xl font-bold">Galeri MANG ECI CAJON</h1>
          <p className="mt-3 text-white/60">Foto cajon, detail produk, dan momen musik.</p>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {cajons.map((c) => (
            <div key={c.slug} className="group overflow-hidden rounded-xl border border-white/10 bg-[#0f0a06]">
              <div className="aspect-square">
                <img src={`/images/cajons/${c.image}`} alt={`${c.name} galeri`} loading="lazy" className="h-full w-full object-contain p-4 transition-transform group-hover:scale-105" />
              </div>
              <p className="p-3 text-center text-xs text-white/50">{c.name}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 text-center text-xs text-white/40">* Gambar placeholder. Galeri diisi dengan foto produk dan aktivitas MANG ECI CAJON.</p>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}