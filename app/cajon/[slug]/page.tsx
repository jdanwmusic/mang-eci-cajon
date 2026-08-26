import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { cajons, formatPrice } from '@/data/cajons';
import { buildWhatsAppLink } from '@/data/config';

export function generateStaticParams() {
  return cajons.map((c) => ({ slug: c.slug }));
}

export default async function ProductDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cajon = cajons.find((c) => c.slug === slug);
  if (!cajon) notFound();

  const waLink = buildWhatsAppLink(`Halo MANG ECI CAJON, saya tertarik dengan ${cajon.name}. Apakah tersedia?`);

  return (
    <div className="grain min-h-screen bg-[#171009] text-[#f5efe6]">
      <Header />
      <main className="container-site py-12">
        <div className="grid gap-10 md:grid-cols-2">
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0f0a06]">
            <div className="aspect-square">
              <img src={`/images/cajons/${cajon.image}`} alt={`${cajon.name} cajon`} className="h-full w-full object-contain p-6" />
            </div>
          </div>
          <div>
            <span className={`rounded-full px-3 py-1 text-xs ${cajon.status === 'pre-order' ? 'bg-brand-500/20 text-brand-300' : cajon.status === 'ready' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
              {cajon.status === 'pre-order' ? 'Pre-order' : cajon.status === 'ready' ? 'Ready' : 'Terjual'}
            </span>
            <h1 className="font-heading mt-3 text-3xl font-bold md:text-4xl">{cajon.name}</h1>
            <p className="mt-2 font-heading text-xl text-brand-300">{cajon.tagline}</p>
            <p className="mt-4 font-heading text-2xl font-bold text-brand-300">{formatPrice(cajon.price)}</p>

            <div className="mt-6">
              <h3 className="font-heading text-lg font-bold">Deskripsi</h3>
              <p className="mt-2 text-white/70 leading-relaxed">{cajon.fullDescription}</p>
            </div>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div>
                <h4 className="font-heading font-bold text-brand-300">Material</h4>
                <ul className="mt-2 space-y-1">{cajon.materials.map((m) => <li key={m} className="text-sm text-white/70">• {m}</li>)}</ul>
              </div>
              <div>
                <h4 className="font-heading font-bold text-brand-300">Karakter Suara</h4>
                <ul className="mt-2 space-y-1">{cajon.sound.map((s) => <li key={s} className="text-sm text-white/70">• {s}</li>)}</ul>
              </div>
            </div>
            {cajon.dimensions && <p className="mt-4 text-sm text-white/50">Dimensi: {cajon.dimensions}</p>}

            <div className="mt-8">
              <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn-whatsapp w-full flex-1">Pesan via WhatsApp</a>
            </div>
            <p className="mt-3 text-xs text-white/40">* Gambar placeholder. Foto asli akan ditambahkan.</p>
          </div>
        </div>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}