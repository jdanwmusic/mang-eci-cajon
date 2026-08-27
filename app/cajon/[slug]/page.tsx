import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import CajonGallery from '@/components/CajonGallery';
import { cajons, formatPrice } from '@/data/cajons';
import { buildWhatsAppLink } from '@/data/config';

export default function cajon({ params }: { params: { slug: string } }) {
  const cajon = cajons.find((c) => c.slug === params.slug);
  if (!cajon) return notFound();

  const allImages = [cajon.image, ...(cajon.gallery ?? [])];
  const waLink = buildWhatsAppLink(
    `Halo MANG ECI CAJON, saya tertarik dengan ${cajon.name}. Apakah tersedia?`
  );

  return (
    <div className="grain min-h-screen bg-[#171009] text-[#f5efe6]">
      <Header />
      <main className="container-site py-12 md:py-20">
        <div className="grid gap-10 md:grid-cols-2 md:gap-16">
          {/* Gallery */}
          <div>
            <CajonGallery name={cajon.name} images={allImages} />
          </div>

          {/* Info */}
          <div>
            <div className="mb-4 flex items-center gap-3">
              {cajon.status === 'pre-order' ? (
                <span className="badge-warning">Pre-order</span>
              ) : cajon.status === 'ready' ? (
                <span className="badge-success">Ready</span>
              ) : (
                <span className="badge-soldout">Terjual</span>
              )}
            </div>
            <h1 className="font-heading text-3xl font-bold md:text-4xl">{cajon.name}</h1>
            <p className="mt-2 text-lg text-[#f5efe6]/70">{cajon.tagline}</p>

            <div className="mt-6">
              <p className="text-sm text-white/50">Harga</p>
              <p className="font-heading text-3xl font-extrabold text-brand-400">{formatPrice(cajon.price)}</p>
            </div>

            <div className="mt-6">
              <h2 className="font-heading text-lg font-bold">Deskripsi</h2>
              <p className="mt-2 text-base leading-relaxed text-white/70">{cajon.fullDescription}</p>
            </div>

            {cajon.materials && cajon.materials.length > 0 && (
              <div className="mt-6">
                <h2 className="font-heading text-lg font-bold">Material</h2>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {cajon.materials.map((m) => (
                    <li key={m} className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-sm text-white/70">{m}</li>
                  ))}
                </ul>
              </div>
            )}

            {cajon.sound && cajon.sound.length > 0 && (
              <div className="mt-6">
                <h2 className="font-heading text-lg font-bold">Karakter Suara</h2>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {cajon.sound.map((s) => (
                    <li key={s} className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-sm text-white/70">{s}</li>
                  ))}
                </ul>
              </div>
            )}

            {cajon.dimensions && (
              <div className="mt-6">
                <h2 className="font-heading text-lg font-bold">Dimensi</h2>
                <p className="mt-1 text-sm text-white/70">{cajon.dimensions}</p>
              </div>
            )}

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn-whatsapp text-base">
                Pesan via WhatsApp
              </a>
              <a href="/cajon" className="btn-outline text-base" style={{ background: '#fff', color: '#171009', border: '1px solid #e5e5e5', borderRadius: '9999px', padding: '0.75rem 1.5rem', fontWeight: 700, display: 'inline-flex', alignItems: 'center' }}>
                Kembali ke Katalog
              </a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export function generateStaticParams() {
  return cajons.map((c) => ({ slug: c.slug }));
}