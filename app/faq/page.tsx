import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { buildWhatsAppLink } from '@/data/config';

const faqs = [
  { q: 'Apa itu cajon?', a: 'Cajon adalah alat musik perkusi berbentuk kotak yang dimainkan dengan tangan. Bunyi dihasilkan dari pukulan pada bagian depan (tapa) dan samping.' },
  { q: 'Apakah cajon MANG ECI CAJON handmade?', a: 'Ya, setiap cajon dibuat dengan tangan dan penuh perhatian pada detail material serta kualitas suara.' },
  { q: 'Bagaimana cara memesan?', a: 'Pilih produk, klik tombol WhatsApp, lalu tentukan model dan detail pemesanan bersama tim kami.' },
  { q: 'Kategori pengiriman ke mana saja?', a: '[Placeholder — isi cakupan pengiriman]. Untuk saat ini bisa dikonfirmasi via WhatsApp sesuai lokasi Anda.' },
  { q: 'Apakah tersedia custom cajon?', a: 'Ya, kami melayani custom model, finishing, dan desain. Hubungi kami untuk konsultasi kebutuhan Anda.' },
  { q: 'Bagaimana jika ada pertanyaan/garansi?', a: '[Placeholder — isi kebijakan garansi]. Hubungi kami via WhatsApp untuk info lebih lanjut.' },
];

export default function FaqPage() {
  return (
    <div className="grain min-h-screen bg-[#171009] text-[#f5efe6]">
      <Header />
      <main className="container-site py-16">
        <div className="mb-12 text-center">
          <h1 className="font-heading text-4xl font-bold">Pertanyaan Umum</h1>
          <p className="mt-3 text-white/60">Informasi seputar produk dan pemesanan MANG ECI CAJON.</p>
        </div>

        <div className="mx-auto grid max-w-3xl gap-4">
          {faqs.map((f, i) => (
            <details key={i} className="card p-5">
              <summary className="cursor-pointer font-heading text-lg font-bold text-white/90">{f.q}</summary>
              <p className="mt-3 text-white/70 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>

        <div className="mt-12 text-center">
          <h2 className="font-heading text-2xl font-bold">Masih ada pertanyaan?</h2>
          <a href={buildWhatsAppLink('Halo MANG ECI CAJON, saya punya pertanyaan.')} target="_blank" rel="noopener noreferrer" className="btn-whatsapp mt-6 px-8 py-4 text-lg">Tanya via WhatsApp</a>
        </div>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}