import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { buildWhatsAppLink } from '@/data/config';

export default function CaraPembelianPage() {
  return (
    <div className="grain min-h-screen bg-[#171009] text-[#f5efe6]">
      <Header />
      <main className="container-site py-16">
        <div className="mb-12 text-center">
          <h1 className="font-heading text-4xl font-bold">Cara Pembelian</h1>
          <p className="mt-3 text-white/60">Proses mudah memesan cajon MANG ECI CAJON via WhatsApp.</p>
        </div>

        <div className="mx-auto grid max-w-3xl gap-8">
          {[
            { n: '01', t: 'Pilih Cajon', d: 'Pilih model cajon yang Anda inginkan dari halaman Produk, lihat detail harga, material, dan karakter suara.' },
            { n: '02', t: 'Hubungi Kami via WhatsApp', d: 'Klik tombol WhatsApp pada produk pilihan. Tanyakan ketersediaan dan detail pemesanan.' },
            { n: '03', t: 'Tentukan Pesanan', d: 'Sepakati model, jumlah, pilihan custom (jika ada), dan tujuan pengiriman.' },
            { n: '04', t: 'Pembayaran', d: 'Kami kirimkan instruksi pembayaran. Setelah pembayaran dikonfirmasi, pesanan diproses.' },
            { n: '05', t: 'Pengiriman', d: 'Cajon dikemas aman dan dikirim ke alamat Anda. Anda bisa melacak status pengiriman.' },
          ].map((s) => (
            <div key={s.n} className="card flex gap-5 p-6">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand-500/15 font-heading text-xl font-bold text-brand-300">{s.n}</div>
              <div>
                <h2 className="font-heading text-xl font-bold">{s.t}</h2>
                <p className="mt-1 text-white/70">{s.d}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="mb-4 text-white/60">Siap memulai?</p>
          <a href={buildWhatsAppLink('Halo MANG ECI CAJON, saya ingin order cajon.')} target="_blank" rel="noopener noreferrer" className="btn-whatsapp px-8 py-4 text-lg">Order via WhatsApp</a>
        </div>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}