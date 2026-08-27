import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { cajons, formatPrice } from '@/data/cajons';
import { buildWhatsAppLink } from '@/data/config';

export default function Home() {
  const featured = cajons.slice(0, 3);
  return (
    <div className="grain min-h-screen bg-[#171009] text-[#f5efe6]">
      <Header />

      <main className="relative">
        {/* HERO */}
        <section className="relative overflow-hidden border-b border-white/10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(201,111,27,0.18),transparent_50%),radial-gradient(circle_at_bottom_left,rgba(58,35,15,0.5),transparent_60%)]"></div>
          <div className="container-site relative grid items-center gap-10 py-16 md:grid-cols-2 md:py-24">
            <div>
              <span className="badge"><span className="h-2 w-2 rounded-full bg-brand-400 animate-pulse"></span> Cajon Handmade · Jakarta</span>
              <h1 className="font-heading mt-6 text-4xl font-bold leading-[1.1] md:text-6xl">
                MANG ECI <span className="text-brand-400">CAJON</span>
              </h1>
              <p className="font-heading mt-3 text-xl text-brand-300 md:text-2xl">Kayu Terbaik. Karakter Penuh.</p>
              <p className="mt-6 max-w-lg text-base text-white/70 leading-relaxed md:text-lg">
                Cajon handmade dengan karakter suara kaya dan craftsmanship kayu premium.
                Dibuat dengan detail untuk menemani latihan, panggung, hingga rekaman.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Link href="/cajon" className="btn-primary">Lihat Produk</Link>
                <a href={buildWhatsAppLink('Halo MANG ECI CAJON, saya ingin bertanya tentang cajon.')} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">Pesan via WhatsApp</a>
              </div>
              <div className="mt-10 flex flex-wrap gap-8">
                {[
                  { n: '100%', l: 'Handmade' },
                  { n: '3+', l: 'Seri Produk' },
                  { n: 'Khas', l: 'Karakter Suara' },
                ].map((s) => (
                  <div key={s.l}>
                    <div className="font-heading text-2xl font-bold text-brand-300">{s.n}</div>
                    <div className="text-sm text-white/60">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="mx-auto aspect-square max-w-md overflow-hidden rounded-3xl border border-white/10 bg-[#0f0a06] shadow-2xl shadow-black/40">
                <img src="/images/cajons/cajon-classic-1.jpg" alt="Cajon handmade MANG ECI CAJON" className="h-full w-full object-contain p-8" />
              </div>
              <div className="pointer-events-none absolute -right-4 -top-4 h-24 w-24 rounded-full bg-brand-500/20 blur-2xl"></div>
            </div>
          </div>
        </section>

        {/* KEUNGGULAN */}
        <section className="section-pad">
          <div className="container-site grid gap-6 md:grid-cols-3">
            {[
              { icon: '🎵', title: 'Suara Kaya', desc: 'Karakter hangat, dalam, dan responsif dalam setiap ketukan.' },
              { icon: '🪵', title: 'Kayu Premium', desc: 'Material kayu pilihan untuk resonansi terbaik dan tahan lama.' },
              { icon: '🖐️', title: 'Handmade', desc: 'Dibuat dengan tangan dan penuh detail dalam setiap proses.' },
            ].map((f) => (
              <div key={f.title} className="card p-6 md:p-8">
                <div className="mb-3 text-3xl">{f.icon}</div>
                <h3 className="font-heading text-lg font-bold">{f.title}</h3>
                <p className="mt-1 text-sm text-white/60">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* PRODUK BEST SELLER */}
        <section className="border-y border-white/10 bg-[#120c07] py-16 md:py-24">
          <div className="container-site">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="mb-2 inline-block text-sm text-brand-300">Koleksi</span>
                <h2 className="section-title">Produk MANG ECI CAJON</h2>
                <p className="section-sub mt-2">Pilih cajon yang sesuai dengan kebutuhan musik Anda.</p>
              </div>
              <Link href="/cajon" className="btn-outline">Lihat Semua</Link>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {featured.map((c) => (
                <Link key={c.slug} href={`/cajon/${c.slug}`} className="group card">
                  <div className="aspect-square overflow-hidden bg-[#0f0a06]">
                    <img src={`/images/cajons/${c.image}`} alt={`${c.name} cajon`} loading="lazy" className="h-full w-full object-contain p-6 transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-5">
                    <div className="mb-1 flex items-center justify-between">
                      <h3 className="font-heading text-lg font-bold">{c.name}</h3>
                      <span className={`rounded-full px-2 py-0.5 text-xs ${c.status === 'pre-order' ? 'bg-brand-500/20 text-brand-300' : c.status === 'ready' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                        {c.status === 'pre-order' ? 'Pre-order' : c.status === 'ready' ? 'Ready' : 'Terjual'}
                      </span>
                    </div>
                    <p className="text-sm text-white/60 line-clamp-2">{c.tagline}</p>
                    <div className="mt-3 flex items-center justify-between">
                      <p className="font-heading text-lg font-bold text-brand-300">{formatPrice(c.price)}</p>
                      <span className="text-sm text-brand-400 group-hover:translate-x-1 transition-transform">Lihat →</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* BRAND PROMISE / TENTANG */}
        <section className="section-pad">
          <div className="container-site grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <span className="badge">Tentang Kami</span>
              <h2 className="section-title mt-4">Di Balik Setiap Cajon</h2>
              <p className="mt-4 text-white/70 leading-relaxed">
                <strong>MANG ECI CAJON</strong> lahir dari kecintaan pada kayu dan musik. Kami percaya
                setiap cajon adalah karya—dibuat satu per satu dengan penuh perhatian, mencari
                keseimbangan antara material terbaik dan karakter suara yang tulus.
              </p>
              <p className="mt-3 text-white/60 leading-relaxed">
                [Visi-misi & proses pembuatan — placeholder]. Kami berkomitmen menghadirkan cajon
                berkualitas dengan semangat lokal, untuk menemani perjalanan musik Anda.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link href="/tentang" className="btn-outline">Kenali Kami</Link>
                <Link href="/galeri" className="btn-outline">Lihat Galeri</Link>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0f0a06]">
              <div className="aspect-square p-8">
                <img src="/images/cajons/cajon-pro-1.jpg" alt="Cajon MANG ECI CAJON" className="h-full w-full object-contain" />
              </div>
            </div>
          </div>
        </section>

        {/* CARA PEMBELIAN */}
        <section className="border-y border-white/10 bg-[#120c07] py-16 md:py-24">
          <div className="container-site">
            <div className="mb-10 text-center">
              <span className="badge mt-0">Cara Pembelian</span>
              <h2 className="section-title mt-4">Mudah, Langsung via WhatsApp</h2>
              <p className="section-sub mt-2">Proses pemesanan cajon MANG ECI CAJON</p>
            </div>
            <div className="grid gap-6 md:grid-cols-4">
              {[
                { n: '01', t: 'Pilih Cajon', d: 'Tentukan model cajon yang Anda inginkan dari halaman produk.' },
                { n: '02', t: 'Hubungi WhatsApp', d: 'Chat kami untuk cek ketersediaan dan pesan via WhatsApp.' },
                { n: '03', t: 'Konfirmasi & Bayar', d: 'Selesaikan pembayaran sesuai instruksi yang kami kirim.' },
                { n: '04', t: 'Cajon Dikirim', d: 'Cajon siap dikirim ke alamat Anda dengan aman.' },
              ].map((s) => (
                <div key={s.n} className="card p-6">
                  <div className="font-heading text-3xl font-bold text-brand-400">{s.n}</div>
                  <h3 className="font-heading mt-3 text-lg font-bold">{s.t}</h3>
                  <p className="mt-1 text-sm text-white/60">{s.d}</p>
                </div>
              ))}
            </div>
            <div className="mt-10 text-center">
              <a href={buildWhatsAppLink('Halo MANG ECI CAJON, saya ingin order cajon.')} target="_blank" rel="noopener noreferrer" className="btn-whatsapp px-8 py-4 text-lg">Mulai Pesan via WhatsApp</a>
            </div>
          </div>
        </section>

        {/* TESTIMONI */}
        <section className="section-pad">
          <div className="container-site">
            <div className="mb-10 text-center">
              <span className="badge">Kata Mereka</span>
              <h2 className="section-title mt-4">Mereka yang Sudah Bermain</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {[
                { q: 'Suara cajon-nya hangat dan punchy, nyaman dimainkan.', p: '— Musisi akustik, [nama akan diisi]' },
                { q: 'Kualitas kayu dan finishing-nya benar-benar premium.', p: '— [Nama], Jakarta' },
                { q: 'Cocok untuk latihan dan panggung, karakter suaranya khas.', p: '— [Nama], Tangerang' },
              ].map((t, i) => (
                <div key={i} className="card p-6">
                  <div className="mb-3 text-brand-400">★★★★★</div>
                  <p className="text-white/80 italic">"{t.q}"</p>
                  <p className="mt-3 text-sm text-white/50">{t.p}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="border-t border-white/10 bg-gradient-to-b from-[#241608] to-[#171009] py-20 text-center">
          <div className="container-site">
            <span className="badge">Hubungi Kami</span>
            <h2 className="section-title mt-4">Butuh Cajon untuk Kebutuhan Anda?</h2>
            <p className="mx-auto mt-3 max-w-xl text-white/60">Konsultasi, custom cajon, atau pemesanan — MANG ECI CAJON siap membantu Anda.</p>
            <a href={buildWhatsAppLink('Halo MANG ECI CAJON, saya ingin memesan cajon.')} target="_blank" rel="noopener noreferrer" className="btn-whatsapp mt-8 px-8 py-4 text-lg">Hubungi via WhatsApp</a>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}