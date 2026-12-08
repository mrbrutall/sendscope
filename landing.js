(() => {
  'use strict';

  const LANG_KEY = 'sendscope_lang';

  // Forward shared client links (#scope= or legacy #teklif=) directly to app.html
  if (window.location.hash && (window.location.hash.startsWith('#scope=') || window.location.hash.startsWith('#teklif='))) {
    window.location.replace(`app.html${window.location.hash}`);
    return;
  }

  const config = window.SENDSCOPE_CONFIG || {
    supportEmail: 'eren.ercirpan@outlook.com',
    whatsappNumber: '905335731530',
    pricing: {
      tr: {
        proMonthly: { name: 'Pro Aylık', priceText: '₺299 / ay', checkoutUrl: '' },
        founderLifetime: { name: 'Kurucu Üye (Ömür Boyu)', priceText: '₺1.490 tek seferlik', remainingSeats: 19, totalSeats: 25, checkoutUrl: '' }
      },
      en: {
        proMonthly: { name: 'Pro Monthly', priceText: '$19 / mo', checkoutUrl: '' },
        founderLifetime: { name: 'Founder Lifetime', priceText: '$49 one-time', remainingSeats: 19, totalSeats: 25, checkoutUrl: '' }
      }
    }
  };

  const COPY = {
    en: {
      pageTitle: 'SendScope — Interactive Proposals That Close Deals Faster',
      nav: { how: 'How It Works', templates: 'Templates', pricing: 'Pricing', faq: 'FAQ', openStudio: 'Open Studio', createFree: 'Create Free Proposal' },
      hero: {
        eyebrow: 'For Freelancers & Boutique Agencies',
        headline: 'Ditch static PDFs. Send interactive proposals clients <span class="text-gradient">approve in one click.</span>',
        lead: 'Build a branded proposal link in 60 seconds. Clients toggle optional add-ons, watch totals update live, and sign off with a verified approval code.',
        ctaPrimary: 'Create Free Proposal',
        ctaSecondary: 'See Founder Deal',
        proof1: 'No signup needed to try',
        proof2: '1-click approval & A4 PDF',
        proof3: '4 ready-to-use templates'
      },
      demo: {
        url: 'sendscope.app/north-roasters',
        liveBadge: 'Live Demo',
        clientLabel: 'Prepared for: North Coffee Roasters',
        validChip: 'Valid 14 days',
        title: 'Website Redesign & Conversion Sprint',
        coreTitle: 'Core Scope — UI/UX & Development',
        coreDesc: 'Responsive design, speed optimization, and live deployment',
        currency: 'USD',
        locale: 'en-US',
        basePrice: 2800,
        taxRate: 0,
        optHeading: 'Optional Add-Ons',
        optTip: 'Click to test live pricing',
        totalLabel: 'Total Estimate',
        upsellSuffix: 'upsell',
        approveBtn: 'Approve Scope',
        approvedText: (total) => `${total} scope approved — verification code: APPR-7K4M`,
        options: [
          { title: 'Technical SEO & Analytics Setup', desc: 'On-page SEO, sitemap, and conversion tracking', price: 450 },
          { title: 'Multi-Language Support (EN / DE)', desc: 'Full bilingual switcher and localized pages', price: 600 },
          { title: '5-Day Express Delivery', desc: 'Priority production queue for half the timeline', price: 500 }
        ]
      },
      compare: {
        kicker: 'WHY SENDSCOPE?',
        title: 'Clients judge your work the second they open your quote.',
        sub: 'The fastest way to raise your close rate and average deal size is replacing static files with an interactive buying experience.',
        oldBadge: 'The Old Way',
        oldTitle: 'Static Word Docs, Clunky PDFs & Chat Text',
        oldItems: [
          'Every scope tweak forces you to edit, re-export, and resend files.',
          'Pinch-to-zoom PDF tables on mobile undermine agency credibility.',
          'No interactive add-ons means leaving easy upsell revenue on the table.',
          'Client approvals get buried inside WhatsApp or email threads.'
        ],
        newBadge: 'With SendScope',
        newTitle: 'One Interactive Link That Sells For You',
        newItems: [
          'Agency-grade mobile and desktop proposal page ready in 60 seconds.',
          'Clients toggle optional add-ons themselves, lifting deal value effortlessly.',
          'Taxes, discounts, and validity dates calculate automatically with zero errors.',
          'Instant digital approval code, ready WhatsApp/email confirmation, and A4 PDF.'
        ]
      },
      steps: {
        kicker: 'READY IN 3 STEPS',
        title: 'Send a client-ready proposal in 60 seconds',
        s1Title: 'Pick a Template & Customize',
        s1Desc: 'Load a sector template in one click, choose your accent color, and set core deliverables plus optional add-ons.',
        s2Title: 'Share One Live Link',
        s2Desc: 'Send via WhatsApp, Slack, LinkedIn, or email. No accounts or downloads required for your client.',
        s3Title: 'Capture Upsells & Sign-Off',
        s3Desc: 'Clients pick add-ons and approve in one click, sending you a clean confirmation summary instantly.'
      },
      templates: {
        kicker: 'READY TEMPLATES',
        title: 'Launch the studio with your exact service template',
        sub: 'Skip blank pages. Start with proven deliverables and high-margin optional add-ons.',
        cta: 'Start with template →',
        items: [
          { id: 'web', color: '#2563eb', title: 'Web Design & Development', desc: 'UI/UX design, frontend build + SEO, multi-language, and express delivery add-ons.' },
          { id: 'social', color: '#e11d48', title: 'Social Media Management', desc: 'Monthly content & Reels + paid ads management and studio shoot add-ons.' },
          { id: 'brand', color: '#059669', title: 'Brand Identity & Logo', desc: 'Logo concepts, brand guidelines + social kit and packaging add-ons.' },
          { id: 'video', color: '#7c3aed', title: 'Video Editing & Production', desc: 'Short-form Reels/Shorts package + custom thumbnails and 24h turnaround add-ons.' }
        ]
      },
      pricing: {
        kicker: 'PRICING',
        title: 'One closed deal pays for SendScope 10x over',
        sub: 'Start free today. Upgrade anytime for unlimited proposals and white-label branding.',
        freeName: 'Starter',
        freeDesc: 'Try the studio and ship your first interactive client quotes.',
        freeAmt: '$0',
        freeUnit: '/ free',
        freeCta: 'Start Free',
        freeFeatures: [
          'Up to 2 saved proposals',
          '4 ready-to-use sector templates',
          'Interactive optional add-ons & live totals',
          'Shareable client link & clean A4 PDF',
          '1-click digital approval & confirmation'
        ],
        founderRibbon: 'Best Value • First 25 Founders',
        founderName: 'Founder Lifetime',
        founderDesc: 'Pay once and lock in Pro forever — zero recurring subscription.',
        founderAmt: '$49',
        founderUnit: 'one-time',
        seatsText: (rem, tot) => `Remaining seats: ${rem} / ${tot}`,
        founderCta: 'Get Founder Access — $49',
        founderFeatures: [
          '<strong>Unlimited</strong> proposals and custom templates',
          'Remove "Prepared with SendScope" branding',
          'Custom brand colors & agency profile',
          'All upcoming Pro features included (short links, view alerts, custom domains)',
          'Priority template & feature requests'
        ],
        proName: 'Pro Monthly',
        proDesc: 'For active freelancers and boutique studios closing deals weekly.',
        proAmt: '$19',
        proUnit: '/ mo',
        proCta: 'Start Pro — $19/mo',
        proFeatures: [
          '<strong>Unlimited</strong> proposals and client records',
          'Remove SendScope footer branding',
          'Custom agency identity & color themes',
          'Multi-currency support ($ USD, € EUR, ₺ TRY)',
          'Cancel anytime in one click'
        ]
      },
      faq: {
        kicker: 'FAQ',
        title: 'Straight answers before you start',
        items: [
          { q: 'Does my client need an account to view or approve a proposal?', a: 'No. Your client opens the link directly, toggles any optional add-ons they want, enters their name, and approves in 10 seconds.' },
          { q: 'What if an enterprise client asks for a PDF copy?', a: 'Both the studio and the client view include a 1-click A4 PDF export. Once approved, the exported PDF also includes the approval code and timestamp.' },
          { q: 'Is the Founder Lifetime plan truly a one-time payment?', a: 'Yes. Limited to the first 25 buyers, $49 one-time unlocks lifetime Pro access including upcoming short links, view alerts, and custom domains.' },
          { q: 'Can I quote clients in USD, EUR, or TRY?', a: 'Yes. Switch between $ USD, € EUR, and ₺ TRY in one click, and set custom tax rates (0%, 10%, 20%) or discounts per proposal.' }
        ]
      },
      cta: {
        title: 'Send your next quote as an interactive link, not a PDF.',
        sub: 'Open the studio with zero signup and ship your first branded proposal in 60 seconds.',
        primary: 'Create Free Proposal',
        secondary: 'Get Founder Access ($49)'
      },
      footer: {
        tagline: 'Interactive proposal platform for freelancers & studios',
        studio: 'Proposal Studio'
      },
      modal: {
        titleSuffix: 'Activation',
        info: 'Leave your details below to receive your direct payment link and same-day Pro activation.',
        nameLabel: 'Your Full Name',
        namePlaceholder: 'e.g. Alex Morgan',
        contactLabel: 'Email or WhatsApp',
        contactPlaceholder: 'e.g. alex@studio.co',
        error: 'Please enter your name and contact details.',
        waBtn: 'Fast Activation via WhatsApp',
        emailBtn: 'Request Payment Link via Email',
        orderMsg: (plan, name, contact) =>
          `Hi, I'd like to activate SendScope ${plan.name} (${plan.priceText}).\nName: ${name}\nContact: ${contact}`,
        emailSubject: (plan) => `SendScope ${plan.name} Activation Request`
      }
    },
    tr: {
      pageTitle: 'SendScope — Freelancer ve Ajanslar İçin İnteraktif Teklif Aracı',
      nav: { how: 'Nasıl Çalışır', templates: 'Şablonlar', pricing: 'Fiyatlandırma', faq: 'SSS', openStudio: 'Stüdyoyu Aç', createFree: 'Ücretsiz Teklif Oluştur' },
      hero: {
        eyebrow: 'Freelancer ve Butik Ajanslar İçin',
        headline: 'Word ve PDF yerine, müşterinin <span class="text-gradient">tek tıkla onayladığı</span> teklifler gönderin.',
        lead: '60 saniyede markanıza özel interaktif teklif linki hazırlayın. Müşteriniz opsiyonel ek paketleri seçtikçe tutar canlı güncellensin, onay koduyla işi anında kapatın.',
        ctaPrimary: 'Ücretsiz Teklif Oluştur',
        ctaSecondary: 'Kurucu Üye Paketini Gör',
        proof1: 'Hesap açmadan hemen dene',
        proof2: 'Tek tık onay & A4 PDF',
        proof3: '4 hazır sektör şablonu'
      },
      demo: {
        url: 'sendscope.app/kuzey-kahve',
        liveBadge: 'Canlı Demo',
        clientLabel: 'Hazırlanan: Kuzey Kahve Kavurucuları',
        validChip: '14 gün geçerli',
        title: 'Kurumsal Web Sitesi Yenilemesi',
        coreTitle: 'Ana Paket — UI/UX & Geliştirme',
        coreDesc: 'Mobil uyumlu tasarım, hız optimizasyonu ve canlı yayın',
        currency: 'TRY',
        locale: 'tr-TR',
        basePrice: 32500,
        taxRate: 0.2,
        optHeading: 'Opsiyonel Ek Paketler',
        optTip: 'Tıklayıp canlı deneyin',
        totalLabel: 'KDV Dahil Genel Toplam',
        upsellSuffix: 'ek satış',
        approveBtn: 'Teklifi Onayla',
        approvedText: (total) => `${total} tutarındaki teklif onaylandı — onay kodu: ONAY-7K4M`,
        options: [
          { title: 'Temel SEO & Analytics Kurulumu', desc: 'Arama motoru optimizasyonu ve dönüşüm takibi', price: 4500 },
          { title: 'İngilizce Dil Desteği (TR / EN)', desc: 'Tüm sayfalar için çift dil altyapısı', price: 6000 },
          { title: 'Ekspres Teslimat (5 İş Günü)', desc: 'Öncelikli takvimle yarı sürede teslim', price: 5500 }
        ]
      },
      compare: {
        kicker: 'NEDEN SENDSCOPE?',
        title: 'İlk izlenim, teklifinizi gönderdiğiniz anda oluşur.',
        sub: 'Müşteri sizinle çalışıp çalışmayacağına yalnızca fiyata değil, işi ne kadar profesyonel sunduğunuza bakarak karar verir.',
        oldBadge: 'Eski Yöntem',
        oldTitle: 'WhatsApp Mesajı & Statik Word / PDF',
        oldItems: [
          'Müşteri ek hizmet istediğinde dosyayı baştan düzenleyip tekrar gönderirsiniz.',
          'Telefonda yakınlaştırıp okunmaya çalışılan sıkıcı tablolar güven vermez.',
          'Opsiyonel paket sunamadığınız için ortalama proje tutarınız sabit kalır.',
          '"Onaylıyorum" mesajı sohbet geçmişinde kaybolur, kapsam belirsizleşir.'
        ],
        newBadge: 'SendScope ile',
        newTitle: 'Canlı, İnteraktif ve Satış Kapatan Link',
        newItems: [
          'Tek linkle hem mobilde hem masaüstünde kurumsal ajans kalitesinde sunum.',
          'Müşteri ek paketleri kendi seçer; ekstra ikna olmadan ek satış (upsell) oluşur.',
          'KDV, indirim ve geçerlilik süresi otomatik hesaplanır; hata riski sıfırlanır.',
          'Tek tıkla dijital onay kodu, hazır WhatsApp/e-posta onayı ve A4 PDF çıktısı.'
        ]
      },
      steps: {
        kicker: '3 ADIMDA HAZIR',
        title: '60 saniyede profesyonel teklif gönderin',
        s1Title: 'Şablonu Seç ve Özelleştir',
        s1Desc: 'Sektörünüze uygun şablonu tek tıkla yükleyin; marka renginizi, ana kalemlerinizi ve opsiyonel paketlerinizi girin.',
        s2Title: 'Tek Linki Müşteriye Gönder',
        s2Desc: 'Hesap açtırmadan, dosya indirtmeden WhatsApp, LinkedIn veya e-posta üzerinden canlı teklif linkini paylaşın.',
        s3Title: 'Dijital Onay ve Ek Satışı Al',
        s3Desc: 'Müşteriniz paketlerini seçip onayladığında onay kodu ve seçilen kapsam özet olarak size düşsün.'
      },
      templates: {
        kicker: 'HAZIR ŞABLONLAR',
        title: 'Alanınızı seçin, stüdyoyu doğrudan o şablonla açın',
        sub: 'Boş sayfayla uğraşmayın. Gerçek fiyatlandırma kalemleri ve opsiyonel paketlerle hemen başlayın.',
        cta: 'Şablonla Başla →',
        items: [
          { id: 'web', color: '#2563eb', title: 'Web Tasarım & Geliştirme', desc: 'UI/UX tasarım, frontend geliştirme + SEO, çoklu dil ve ekspres teslimat opsiyonları.' },
          { id: 'social', color: '#e11d48', title: 'Sosyal Medya Yönetimi', desc: 'Aylık gönderi & Reels kurgusu + Meta reklam yönetimi ve fotoğraf çekimi opsiyonları.' },
          { id: 'brand', color: '#059669', title: 'Marka Kimliği & Logo', desc: 'Logo konseptleri, marka rehberi + sosyal medya şablon kiti ve ambalaj opsiyonları.' },
          { id: 'video', color: '#7c3aed', title: 'Video Kurgu & Prodüksiyon', desc: 'Dikey Reels/Shorts paketi + özel kapak tasarımı ve 24 saat hızlı kurgu opsiyonları.' }
        ]
      },
      pricing: {
        kicker: 'FİYATLANDIRMA',
        title: 'Tek bir müşteri işiyle maliyetini 10 kat çıkarır',
        sub: 'Ücretsiz başlayın, sınırsız teklif ve profesyonel marka kontrolü için istediğiniz zaman geçin.',
        freeName: 'Başlangıç',
        freeDesc: 'Ürünü hemen denemek ve ilk tekliflerini göndermek için.',
        freeAmt: '₺0',
        freeUnit: '/ ücretsiz',
        freeCta: 'Ücretsiz Başla',
        freeFeatures: [
          'İlk 2 aktif teklif kaydı',
          '4 hazır sektör şablonu',
          'Opsiyonel paketlerle canlı toplam hesabı',
          'Paylaşılabilir müşteri linki & A4 PDF',
          'Dijital onay ve WhatsApp bildirimi'
        ],
        founderRibbon: 'En Avantajlı • İlk 25 Kişiye Özel',
        founderName: 'Kurucu Üye',
        founderDesc: 'Tek sefer ödeyin, aylık fatura olmadan ömür boyu Pro kullanın.',
        founderAmt: '₺1.490',
        founderUnit: 'tek seferlik',
        seatsText: (rem, tot) => `Kalan kontenjan: ${rem} / ${tot} kişi`,
        founderCta: 'Kurucu Üye Ol — ₺1.490',
        founderFeatures: [
          '<strong>Sınırsız</strong> teklif oluşturma ve şablon',
          '"SendScope ile hazırlandı" imzasını kaldırma',
          'Özel marka rengi ve ajans profili',
          'Gelecek tüm Pro özellikler dahil (kısa link, açılma bildirimi, özel domain)',
          'Öncelikli şablon ve özellik talebi'
        ],
        proName: 'Pro Aylık',
        proDesc: 'Düzenli teklif gönderen aktif freelancer ve butik ajanslar için.',
        proAmt: '₺299',
        proUnit: '/ ay',
        proCta: 'Pro Aylık Başlat — ₺299/ay',
        proFeatures: [
          '<strong>Sınırsız</strong> teklif ve müşteri kaydı',
          'SendScope alt bilgisini kaldırma',
          'Özel marka rengi ve ajans bilgileri',
          'Çoklu para birimi (₺ TRY, $ USD, € EUR)',
          'İstediğiniz zaman tek tıkla iptal'
        ]
      },
      faq: {
        kicker: 'SIK SORULAN SORULAR',
        title: 'Aklınızdaki net sorulara kısa cevaplar',
        items: [
          { q: 'Müşterim teklifi görmek için hesap açmak zorunda mı?', a: 'Hayır. Paylaştığınız linke tıkladığında doğrudan teklif sayfası açılır. Opsiyonel paketleri seçip adını yazarak 10 saniyede onay verebilir.' },
          { q: 'Kurumsal müşterim PDF isterse ne yapacağım?', a: 'Hem stüdyo ekranında hem de müşterinin açtığı canlı sayfada tek tıkla çalışan A4 PDF çıktısı bulunur. Onaylandıktan sonra alınan PDF\'te onay kodu ve tarihi de görünür.' },
          { q: 'Kurucu Üye paketi gerçekten tek seferlik mi?', a: 'Evet. İlk 25 kullanıcıya özel ₺1.490 tek seferlik ödemeyle aylık ücret ödemeden ömür boyu Pro erişim ve eklenecek tüm yeni özellikleri alırsınız.' },
          { q: 'Dolar veya Euro ile yurt dışı müşterilere teklif hazırlayabilir miyim?', a: 'Evet. Tek tıkla para birimini ₺ TRY, $ USD veya € EUR yapabilir, teklif dilini de İngilizceye çevirebilirsiniz.' }
        ]
      },
      cta: {
        title: 'Bir sonraki teklifinizi Word yerine canlı linkle gönderin.',
        sub: 'Kayıt olmadan stüdyoyu açın, 60 saniyede ilk interaktif teklifinizi hazırlayın.',
        primary: 'Ücretsiz Teklif Oluştur',
        secondary: 'Kurucu Üye Ol (₺1.490)'
      },
      footer: {
        tagline: 'Freelancer ve ajanslar için interaktif teklif platformu',
        studio: 'Teklif Stüdyosu'
      },
      modal: {
        titleSuffix: 'Aktivasyonu',
        info: 'Bilgilerinizi girin; ödeme linkiniz ve Pro hesabınızın aktivasyonu aynı gün içinde doğrudan tarafınıza iletilsin.',
        nameLabel: 'Adınız Soyadınız',
        namePlaceholder: 'Örn: Ahmet Yılmaz',
        contactLabel: 'E-posta veya WhatsApp Numaranız',
        contactPlaceholder: 'Örn: ahmet@ajans.co veya 0555...',
        error: 'Lütfen adınızı ve iletişim bilginizi girin.',
        waBtn: 'WhatsApp ile Hızlı Aktivasyon Başlat',
        emailBtn: 'E-posta ile Talep Gönder',
        orderMsg: (plan, name, contact) =>
          `Merhaba, SendScope ${plan.name} (${plan.priceText}) paketini almak istiyorum.\nAd Soyad: ${name}\nİletişim: ${contact}`,
        emailSubject: (plan) => `SendScope ${plan.name} Aktivasyon Talebi`
      }
    }
  };

  function detectInitialLang() {
    const param = new URLSearchParams(window.location.search).get('lang');
    if (param === 'tr' || param === 'en') return param;
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === 'tr' || saved === 'en') return saved;
    } catch {
      // ignore
    }
    return (navigator.language || '').toLowerCase().startsWith('tr') ? 'tr' : 'en';
  }

  let currentLang = detectInitialLang();
  let selectedDemoIndices = new Set();
  let selectedPlanKey = 'founderLifetime';

  const els = {
    langBtns: document.querySelectorAll('.lang-btn'),
    studioLinks: document.querySelectorAll('.studio-link'),
    demoUrlText: document.getElementById('demoUrlText'),
    demoClientLabel: document.getElementById('demoClientLabel'),
    demoProposalTitle: document.getElementById('demoProposalTitle'),
    demoCoreTitle: document.getElementById('demoCoreTitle'),
    demoCoreDesc: document.getElementById('demoCoreDesc'),
    demoCorePrice: document.getElementById('demoCorePrice'),
    demoTotalLabel: document.getElementById('demoTotalLabel'),
    heroDemoOptions: document.getElementById('heroDemoOptions'),
    heroDemoTotal: document.getElementById('heroDemoTotal'),
    heroUpsellBadge: document.getElementById('heroUpsellBadge'),
    heroDemoApproveBtn: document.getElementById('heroDemoApproveBtn'),
    heroDemoApprovedBar: document.getElementById('heroDemoApprovedBar'),
    heroDemoApprovedText: document.getElementById('heroDemoApprovedText'),
    compareOldList: document.getElementById('compareOldList'),
    compareNewList: document.getElementById('compareNewList'),
    templatesShowcase: document.getElementById('templatesShowcase'),
    freePriceAmt: document.getElementById('freePriceAmt'),
    freeFeaturesList: document.getElementById('freeFeaturesList'),
    founderPriceAmt: document.getElementById('founderPriceAmt'),
    founderSeatsText: document.getElementById('founderSeatsText'),
    founderFeaturesList: document.getElementById('founderFeaturesList'),
    founderCtaBtn: document.getElementById('founderCtaBtn'),
    proPriceAmt: document.getElementById('proPriceAmt'),
    proFeaturesList: document.getElementById('proFeaturesList'),
    proCtaBtn: document.getElementById('proCtaBtn'),
    bottomFounderBtn: document.getElementById('bottomFounderBtn'),
    faqList: document.getElementById('faqList'),
    checkoutModal: document.getElementById('checkoutModal'),
    checkoutModalTitle: document.getElementById('checkoutModalTitle'),
    checkoutPlanBadge: document.getElementById('checkoutPlanBadge'),
    closeCheckoutModal: document.getElementById('closeCheckoutModal'),
    checkoutForm: document.getElementById('checkoutForm'),
    modalInfoText: document.getElementById('modalInfoText'),
    buyerName: document.getElementById('buyerName'),
    buyerContact: document.getElementById('buyerContact'),
    checkoutError: document.getElementById('checkoutError'),
    checkoutWaBtn: document.getElementById('checkoutWaBtn'),
    checkoutEmailFallback: document.getElementById('checkoutEmailFallback')
  };

  function formatMoney(amount, locale, currency) {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount);
  }

  function formatCompact(amount, locale, currency) {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
      maximumFractionDigits: 0
    }).format(amount);
  }

  function getNested(obj, path) {
    return path.split('.').reduce((acc, k) => (acc ? acc[k] : undefined), obj);
  }

  function renderHeroDemo() {
    const d = COPY[currentLang].demo;
    els.demoUrlText.textContent = d.url;
    els.demoClientLabel.textContent = d.clientLabel;
    els.demoProposalTitle.textContent = d.title;
    els.demoCoreTitle.textContent = d.coreTitle;
    els.demoCoreDesc.textContent = d.coreDesc;
    els.demoCorePrice.textContent = formatCompact(d.basePrice, d.locale, d.currency);
    els.demoTotalLabel.textContent = d.totalLabel;

    els.heroDemoOptions.innerHTML = '';
    let extras = 0;

    d.options.forEach((opt, idx) => {
      const isSelected = selectedDemoIndices.has(idx);
      if (isSelected) extras += opt.price;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `demo-opt-item${isSelected ? ' selected' : ''}`;
      btn.setAttribute('aria-pressed', String(isSelected));

      const check = document.createElement('span');
      check.className = 'demo-check';
      check.innerHTML = isSelected
        ? '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>'
        : '';

      const textWrap = document.createElement('span');
      textWrap.className = 'demo-opt-text';
      const strong = document.createElement('strong');
      strong.textContent = opt.title;
      const desc = document.createElement('span');
      desc.textContent = opt.desc;
      textWrap.append(strong, desc);

      const price = document.createElement('span');
      price.className = 'demo-opt-price';
      price.textContent = `+${formatCompact(opt.price, d.locale, d.currency)}`;

      btn.append(check, textWrap, price);
      btn.addEventListener('click', () => {
        if (selectedDemoIndices.has(idx)) {
          selectedDemoIndices.delete(idx);
        } else {
          selectedDemoIndices.add(idx);
        }
        els.heroDemoApprovedBar.classList.add('hidden');
        renderHeroDemo();
      });
      els.heroDemoOptions.appendChild(btn);
    });

    const grand = (d.basePrice + extras) * (1 + d.taxRate);
    els.heroDemoTotal.textContent = formatMoney(grand, d.locale, d.currency);

    if (extras > 0) {
      els.heroUpsellBadge.textContent = `+${formatMoney(extras * (1 + d.taxRate), d.locale, d.currency)} ${d.upsellSuffix}`;
      els.heroUpsellBadge.classList.remove('hidden');
    } else {
      els.heroUpsellBadge.classList.add('hidden');
    }
  }

  function applyLanguage(lang) {
    currentLang = lang === 'tr' ? 'tr' : 'en';
    document.documentElement.lang = currentLang;
    try {
      localStorage.setItem(LANG_KEY, currentLang);
    } catch {
      // ignore
    }

    const t = COPY[currentLang];
    document.title = t.pageTitle;

    els.langBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === currentLang);
    });

    els.studioLinks.forEach((a) => {
      a.href = `app.html?lang=${currentLang}`;
    });

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const val = getNested(t, el.dataset.i18n);
      if (typeof val === 'string') el.textContent = val;
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const val = getNested(t, el.dataset.i18nHtml);
      if (typeof val === 'string') el.innerHTML = val;
    });

    // Compare lists
    els.compareOldList.innerHTML = t.compare.oldItems.map((i) => `<li>${i}</li>`).join('');
    els.compareNewList.innerHTML = t.compare.newItems.map((i) => `<li>${i}</li>`).join('');

    // Sector templates
    els.templatesShowcase.innerHTML = t.templates.items
      .map(
        (item) => `
      <a href="app.html?lang=${currentLang}&template=${item.id}" class="showcase-card">
        <span class="showcase-dot" style="background:${item.color}"></span>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
        <span class="showcase-cta">${t.templates.cta}</span>
      </a>`
      )
      .join('');

    // Pricing
    const planCfg = config.pricing?.[currentLang] || config.pricing.en;
    els.freePriceAmt.textContent = t.pricing.freeAmt;
    els.freeFeaturesList.innerHTML = t.pricing.freeFeatures.map((f) => `<li>${f}</li>`).join('');
    els.founderPriceAmt.textContent = t.pricing.founderAmt;
    els.founderFeaturesList.innerHTML = t.pricing.founderFeatures.map((f) => `<li>${f}</li>`).join('');
    els.founderCtaBtn.textContent = t.pricing.founderCta;
    els.proPriceAmt.textContent = t.pricing.proAmt;
    els.proFeaturesList.innerHTML = t.pricing.proFeatures.map((f) => `<li>${f}</li>`).join('');
    els.proCtaBtn.textContent = t.pricing.proCta;
    els.bottomFounderBtn.textContent = t.cta.secondary;

    if (planCfg?.founderLifetime) {
      els.founderSeatsText.textContent = t.pricing.seatsText(
        planCfg.founderLifetime.remainingSeats,
        planCfg.founderLifetime.totalSeats
      );
    }

    // FAQ
    els.faqList.innerHTML = t.faq.items
      .map(
        (item, idx) => `
      <details class="faq-item"${idx === 0 ? ' open' : ''}>
        <summary>${item.q}</summary>
        <p>${item.a}</p>
      </details>`
      )
      .join('');

    // Modal copy
    els.modalInfoText.textContent = t.modal.info;
    els.buyerName.placeholder = t.modal.namePlaceholder;
    els.buyerContact.placeholder = t.modal.contactPlaceholder;
    els.checkoutWaBtn.textContent = t.modal.waBtn;
    els.checkoutEmailFallback.textContent = t.modal.emailBtn;

    els.heroDemoApprovedBar.classList.add('hidden');
    renderHeroDemo();
  }

  function getSelectedPlan() {
    const langPlans = config.pricing?.[currentLang] || config.pricing.en;
    return langPlans[selectedPlanKey] || langPlans.founderLifetime;
  }

  function updateEmailLink() {
    const t = COPY[currentLang].modal;
    const plan = getSelectedPlan();
    const name = els.buyerName.value.trim() || '-';
    const contact = els.buyerContact.value.trim() || '-';
    const msg = t.orderMsg(plan, name, contact);
    els.checkoutEmailFallback.href = `mailto:${encodeURIComponent(config.supportEmail)}?subject=${encodeURIComponent(t.emailSubject(plan))}&body=${encodeURIComponent(msg)}`;
  }

  function openCheckout(planKey) {
    selectedPlanKey = planKey;
    const plan = getSelectedPlan();

    if (plan.checkoutUrl && /^https?:\/\//i.test(plan.checkoutUrl)) {
      window.open(plan.checkoutUrl, '_blank', 'noopener,noreferrer');
      return;
    }

    const t = COPY[currentLang].modal;
    els.checkoutModalTitle.textContent = `${plan.name} ${t.titleSuffix}`;
    els.checkoutPlanBadge.textContent = plan.priceText;
    els.checkoutError.classList.add('hidden');
    updateEmailLink();
    els.checkoutModal.classList.remove('hidden');
    setTimeout(() => els.buyerName.focus(), 20);
  }

  function closeModal() {
    els.checkoutModal.classList.add('hidden');
  }

  // Events
  els.langBtns.forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  els.heroDemoApproveBtn.addEventListener('click', () => {
    const d = COPY[currentLang].demo;
    els.heroDemoApprovedText.textContent = d.approvedText(els.heroDemoTotal.textContent);
    els.heroDemoApprovedBar.classList.remove('hidden');
  });

  document.querySelectorAll('[data-checkout]').forEach((btn) => {
    btn.addEventListener('click', () => openCheckout(btn.dataset.checkout));
  });

  els.closeCheckoutModal.addEventListener('click', closeModal);
  els.checkoutModal.addEventListener('click', (e) => {
    if (e.target === els.checkoutModal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !els.checkoutModal.classList.contains('hidden')) {
      closeModal();
    }
  });

  els.buyerName.addEventListener('input', updateEmailLink);
  els.buyerContact.addEventListener('input', updateEmailLink);

  els.checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const t = COPY[currentLang].modal;
    const name = els.buyerName.value.trim();
    const contact = els.buyerContact.value.trim();
    if (!name || !contact) {
      els.checkoutError.textContent = t.error;
      els.checkoutError.classList.remove('hidden');
      return;
    }
    els.checkoutError.classList.add('hidden');
    const plan = getSelectedPlan();
    const msg = t.orderMsg(plan, name, contact);
    const cleanPhone = String(config.whatsappNumber || '').replace(/\D/g, '');
    window.open(`https://wa.me/${cleanPhone}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    closeModal();
  });

  applyLanguage(currentLang);
})();
