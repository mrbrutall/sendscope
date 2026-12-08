// TeklifLink Ticari Ayarlar
// Shopier, Lemon Squeezy veya iyzico ödeme linklerini aldığında sadece buradaki URL'leri yapıştırman yeterli.
window.TEKLIFLINK_CONFIG = {
  brandName: 'TeklifLink',
  supportEmail: 'eren.ercirpan@outlook.com',
  // Örn: '905551234567' (Başında + olmadan)
  whatsappNumber: '905335731530',
  pricing: {
    proMonthly: {
      name: 'Pro Aylık',
      priceText: '₺299 / ay',
      // Shopier veya Lemon Squeezy linkini buraya yapıştır (boş bırakılırsa hızlı WhatsApp / erken erişim formu açılır)
      checkoutUrl: ''
    },
    founderLifetime: {
      name: 'Kurucu Üye (Ömür Boyu)',
      priceText: '₺1.490 tek seferlik',
      remainingSeats: 19,
      totalSeats: 25,
      // Shopier veya Lemon Squeezy linkini buraya yapıştır
      checkoutUrl: ''
    }
  }
};
