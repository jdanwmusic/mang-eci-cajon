import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { cajons, formatPrice } from '@/data/cajons';
import { buildWhatsAppLink } from '@/data/config';

export default function Home() {
  const bestSeller = cajons.slice(0, 3);
  return (
    <div className="grain min-h-screen bg-[#171009] text-[#f5efe6]">
      <Header />

      <main className="relative">
        {/* HERO — 2-kolom, gambar kanan, teks kiri; background gelap tapi header putih */}
        <section className="relative overflow-hidden bg-[#171009]">
          {/* Subtle radial glows */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(201,152,60,0.18),transparent_60%)]"></div>
          <div className="container-site relative z-10 grid items-center gap-12 py-16 md:grid-cols-2 md:py-24">
            <div>
              <span className="badge">Handmade Cajon · Jakarta</span>
              <h1 className="font-heading mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
                MANG ECI
                <br />
                <span className="text-brand-500">CAJON</span>
              </h1>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/70 md:text-xl">
                Kayu Terbaik. Karakter Penuh. Setiap cajon dibuat dengan tangan — untuk latihan, panggung, dan rekaman.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/cajon" className="btn-pill bg-brand-500 text-white text-sm">Lihat Produk</Link>
                <a href={buildWhatsAppLink('Halo MANG ECI CAJON, saya ingin bertanya tentang cajon.')} target="_blank" rel="noopener noreferrer" className="btn-pill bg-[#25D366] text-white text-sm">Pesan via WhatsApp</a>
              </div>
            </div>

            {/* Hero visual — produk foto asli */}
            <div className="relative mx-auto max-w-md">
              <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#0f0a06] shadow-2xl shadow-black/40">
                <img src="/images/cajons/cajon-classic-1.jpg" alt="Cajon handmade MANG ECI CAJON" className="h-full w-full object-contain p-6 md:p-8" />
              </div>
              <div className="pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full bg-brand-500/15 blur-2xl"></div>
            </div>
          </div>
        </section>

        {/* TRUST BADGES — seperti Swee Lee (4 badge) */}
        <section className="border-y border-white/10 bg-[#0f0a06]/60 backdrop-blur-sm">
          <div className="container-site grid gap-4 py-10 md:grid-cols-4 md:gap-6 md:py-12">
            {[
              { icon: '🎵', title: 'Suara Kaya', desc: 'Karakter hangat dan responsif dalam setiap ketukan.' },
              { icon: '🪵', title: 'Kayu Premium', desc: 'Material kayu pilihan untuk resonansi terbaik.' },
              { icon: '🖐️', title: 'Handmade', desc: 'Dibuat satu per satu dengan perhatian penuh.' },
              { icon: '🚚', title: 'Pengiriman Aman', desc: 'Dikemas aman, dikirim ke seluruh Indonesia.' },
            ].map((b) => (
              <div key={b.title} className="flex items-center gap-4 rounded-2xl bg-[#171009] px-5 py-4 shadow-inner shadow-black/30 md:flex-col md:items-start md:p-6 md:shadow-none">
                <div className="text-3xl md:text-4xl">{b.icon}</div>
                <div>
                  <h3 className="font-heading text-base font-bold md:text-lg">{b.title}</h3>
                  <p className="mt-1 text-sm text-white/60 md:text-base">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* BEST SELLER — Produk utama */}
        <section className="section-pad container-site">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="badge mb-2">Koleksi</span>
              <h2 className="section-title">Produk MANG ECI CAJON</h2>
              <p className="mt-2 text-white/60">Pilih cajon yang sesuai dengan kebutuhan musik Anda.</p>
            </div>
            <Link href="/cajon" className="btn-pill bg-brand-500 text-white text-sm">Lihat Semua</Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {bestSeller.map((c) => (
              <Link key={c.slug} href={`/cajon/${c.slug}`} className="group card">
                <div className="relative bg-[#0f0a06]">
                  <img src={`/images/cajons/${c.image}`} alt={`${c.name}`} loading="lazy" className="aspect-square w-full object-contain p-6 transition-transform duration-500 group-hover:scale-[1.04]" />
                  <div className="absolute top-4 right-4">
                    {c.status === 'pre-order' ? <span className="badge-warning">Pre-order</span> : c.status === 'ready' ? <span className="badge-success">Ready</span> : <span className="badge-soldout">Terjual</span>}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-xl font-bold text-neutral-900">{c.name}</h3>
                  <p className="mt-1 text-sm text-neutral-600">{c.tagline}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <p className="font-heading text-xl font-extrabold text-brand-600">{formatPrice(c.price)}</p>
                    <span className="text-sm font-semibold text-brand-500 group-hover:translate-x-1 transition-transform">Lihat →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* BRAND PROMISE — tentang */}
        <section className="bg-[#0f0a06]/40 backdrop-blur-sm border-y border-white/10">
          <div className="container-site grid gap-10 py-16 md:grid-cols-2 md:items-center md:py-24">
            <div>
              <span className="badge">Tentang Kami</span>
              <h2 className="section-title mt-4">Di Balik Setiap Cajon</h2>
              <p className="mt-4 text-base leading-relaxed text-white/70">
                <strong>MANG ECI CAJON</strong> lahir dari kecintaan pada kayu dan musik. Kami percaya setiap cajon adalah karya — dibuat satu per satu dengan penuh perhatian, mencari keseimbangan antara material terbaik dan karakter suara yang tulus.
              </p>
              <p className="mt-3 text-sm text-white/50 leading-relaxed">[Visi-misi & proses pembuatan — placeholder].</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/tentang" className="btn-outline">Kenali Kami</Link>
                <Link href="/galeri" className="btn-outline">Lihat Galeri</Link>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#171009] shadow-xl shadow-black/30">
              <img src="/images/cajons/cajon-pro-1.jpg" alt="Cajon MANG ECI CAJON" className="h-full w-full object-contain p-8" />
            </div>
          </div>
        </section>

        {/* CARA PEMBELIAN — alur WhatsApp */}
        <section className="section-pad container-site">
          <div className="mb-10 text-center">
            <span className="badge">Cara Pembelian</span>
            <h2 className="section-title mt-4">Mudah, Langsung via WhatsApp</h2>
            <p className="mt-3 text-white/60">Proses pemesanan cajon MANG ECI CAJON</p>
          </div>
          <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-5 md:gap-3">
            {[
              { n: '01', t: 'Pilih Cajon', d: 'Pilih model dari halaman produk.' },
              { n: '02', t: 'Hubungi WhatsApp', d: 'Chat kami untuk cek ketersediaan.' },
              { n: '03', t: 'Konfirmasi', d: 'Sepakati detail pesanan & pengiriman.' },
              { n: '04', t: 'Pembayaran', d: 'Selesaikan pembayaran sesuai instruksi.' },
              { n: '05', t: 'Dikirim', d: 'Cajon dikemas dan dikirim ke Anda.' },
            ].map((s) => (
              <div key={s.n} className="rounded-2xl bg-[#171009] p-5 shadow-inner shadow-black/20 md:p-6">
                <div className="font-heading text-2xl font-extrabold text-brand-400 md:text-3xl">{s.n}</div>
                <h3 className="font-heading mt-2 text-base font-bold md:text-lg">{s.t}</h3>
                <p className="mt-2 text-sm text-white/60">{s.d}</p>
              </div>
            ))}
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
                { q: 'Suara cajonnya hangat dan punchy, nyaman dimainkan.', p: '— Musisi akustik, [nama akan diisi]' },
                { q: 'Kualitas kayu dan finishing-nya benar-benar premium.', p: '— [Nama], Jakarta' },
                { q: 'Cocok untuk latihan dan panggung, karakter suaranya khas.', p: '— [Nama], Tangerang' },
              ].map((t, i) => (
                <div key={i} className="card-dark p-6">
                  <div className="mb-3 text-brand-400">★★★★★</div>
                  <p className="text-white/80 italic">"{t.q}"</p>
                  <p className="mt-3 text-sm text-white/40">{t.p}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA besar — WhatsApp */}
        <section className="border-t border-white/10 bg-gradient-to-b from-[#231E18]/50 to-[#171009] py-20 text-center">
          <div className="container-site">
            <span className="badge">Hubungi Kami</span>
            <h2 className="section-title mt-4">Butuh Cajon untuk Kebutuhan Anda?</h2>
            <p className="mx-auto mt-3 max-w-xl text-white/60">Konsultasi, custom cajon, atau pemesanan — MANG ECI CAJON siap membantu.</p>
            <a href={buildWhatsAppLink('Halo MANG ECI CAJON, saya ingin memesan cajon.')} target="_blank" rel="noopener noreferrer" className="btn-whatsapp mt-8 px-8 py-4 text-lg shadow-lg shadow-[#25D366]/20">
              Hubungi via WhatsApp
            </a>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}