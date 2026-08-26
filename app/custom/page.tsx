import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { buildWhatsAppLink } from '@/data/config';

export default function CustomPage() {
  return (
    <div className="grain min-h-screen bg-[#171009] text-[#f5efe6]">
      <Header />
      <main className="container-site py-16">
        <div className="mb-12 text-center">
          <h1 className="font-heading text-4xl font-bold">Custom & Order</h1>
          <p className="mt-3 text-white/60">Cajon sesuai kebutuhan dan selera Anda.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { title: 'Custom Cajon', desc: 'Ukuran, material, dan karakter suara yang disesuaikan dengan kebutuhan bermain Anda.', icon: '🪵' },
            { title: 'Custom Finishing', desc: 'Pilihan finishing dan tampilan yang sesuai dengan estetika yang Anda inginkan.', icon: '🎨' },
            { title: 'Konsultasi', desc: 'Diskusikan kebutuhan permainan dan karakter suara yang Anda cari.', icon: '💬' },
          ].map((opt) => (
            <div key={opt.title} className="rounded-xl border border-white/10 bg-white/5 p-6">
              <div className="mb-3 text-3xl">{opt.icon}</div>
              <h3 className="font-heading text-lg font-bold">{opt.title}</h3>
              <p className="mt-2 text-sm text-white/60">{opt.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-14 rounded-2xl border border-brand-400/20 bg-brand-500/5 p-8 text-center">
          <h2 className="font-heading text-2xl font-bold">Siap Membuat Cajon Impian Anda?</h2>
          <p className="mx-auto mt-3 max-w-xl text-white/60">Hubungi kami untuk konsultasi dan pemesanan custom cajon.</p>
          <a href={buildWhatsAppLink('Halo MANG ECI CAJON, saya ingin konsultasi custom cajon.')} target="_blank" rel="noopener noreferrer" className="btn-whatsapp mt-6 px-8 py-4 text-lg">Konsultasi via WhatsApp</a>
        </div>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}