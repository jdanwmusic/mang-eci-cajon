// KONFIGURASI RESMI MANG ECI CAJON
// =========================================================
// Data bisnis resmi. Ganti di sini bila ada pembaruan.
// =========================================================

export const config = {
  brand: 'MANG ECI CAJON',

  // WhatsApp resmi
  whatsappNumber: '6287748514337', // internasional tanpa '+'
  whatsappDisplay: '0877-4851-4337',

  // Email resmi
  email: 'jdanwmusic@gmail.com',

  // Alamat resmi
  address: 'Jl. Semanan Pintu Air No. 37, RT 07/RW 12, Duri Kosambi, Cengkareng, Jakarta Barat',

  // Pesan default
  get waMessage(): string {
    return `Halo ${this.brand}, saya ingin bertanya tentang cajon.`;
  },

  buildWaLink(message: string = this.waMessage): string {
    return `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(message)}`;
  },
};

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(message)}`;
}