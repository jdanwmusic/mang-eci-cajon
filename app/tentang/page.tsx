import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { config } from '@/data/config';

export default function TentangPage() {
  return (
    <div className="grain min-h-screen bg-[#171009] text-[#f5efe6]">
      <Header />
      <main className="container-site py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="font-heading text-4xl font-bold">Tentang MANG ECI CAJON</h1>
          <p className="mt-4 text-lg text-white/60">Cajon handmade dengan karakter kayu dan suara yang kuat.</p>
        </div>
        <div className="mx-auto mt-12 max-w-3xl space-y-10">
          <section>
            <h2 className="font-heading text-2xl font-bold text-brand-300">Cerita Brand</h2>
            <p className="mt-3 text-white/70 leading-relaxed">[Cerita brand akan diisi — placeholder]. MANG ECI CAJON hadir dari kecintaan pada kayu dan musik, menghadirkan cajon berkualitas dengan sentuhan tangan.</p>
          </section>
          <section>
            <h2 className="font-heading text-2xl font-bold text-brand-300">Filosofi</h2>
            <p className="mt-3 text-white/70 leading-relaxed">[Filosofi akan diisi — placeholder]. Kami percaya setiap cajon punya karakter suara unik dan menginspirasi kreativitas.</p>
          </section>
          <section>
            <h2 className="font-heading text-2xl font-bold text-brand-300">Proses Pembuatan</h2>
            <p className="mt-3 text-white/70 leading-relaxed">[Proses pembuatan akan diisi — placeholder]. Kami memperhatikan detail material dan konstruksi untuk suara yang konsisten dan tahan lama.</p>
          </section>
          <p className="pt-4 text-center text-xs text-white/40">* Konten placeholder, akan diperbarui dengan informasi resmi MANG ECI CAJON.</p>
        </div>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}