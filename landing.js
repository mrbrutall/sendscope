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
        headline: 'Send <span class="text-gradient">interactive proposal links</span> instead of static PDFs.',
        lead: 'Let clients pick add-ons themselves, see the total update live, and approve in one click.',
        ctaPrimary: 'Create Free Proposal',
        ctaSecondary: 'See Founder Deal',
        proof1: 'No signup needed to try',
        proof2: '1-click approval & A4 PDF',
        proof3: '4 ready-to-use templates'
      },
      showcase: {
        s1Kicker: '01 • SCOPE & ADD-ONS',
        s1Title: 'Let clients pick optional add-ons without back-and-forth emails',
        s1Desc: 'Turn static line items into interactive switches. Clients toggle what they need and watch their custom package take shape instantly.',
        s1Tag1: 'Interactive toggles',
        s1Tag2: 'Higher average deal value',
        s1Tag3: 'Zero PDF revisions',
        s1StageLabel: 'Live Add-On Selector',
        s1StageHint: 'Click or watch live',
        s1Items: [
          { title: 'Technical SEO & Analytics', desc: 'On-page SEO, sitemap & Search Console', price: '+$450', tone: 'tone-indigo' },
          { title: 'Multi-Language Support', desc: 'Bilingual switcher & localized pages', price: '+$600', tone: 'tone-emerald' },
          { title: '5-Day Express Delivery', desc: 'Priority slot to cut turnaround in half', price: '+$500', tone: 'tone-coral' }
        ],
        s2Kicker: '02 • LIVE PRICING ENGINE',
        s2Title: 'Totals recalculate smoothly the moment a client taps',
        s2Desc: 'Core scope, selected add-ons, discounts, and tax update in real time — giving clients total clarity before they approve.',
        s2Tag1: '$ USD / € EUR / ₺ TRY',
        s2Tag2: 'Auto Tax & Discounts',
        s2PanelLabel: 'Estimated Project Total',
        s2Base: 2800,
        s2UpsellSuffix: 'extra value',
        s2Chips: [
          { label: '+ SEO Setup', amount: 450 },
          { label: '+ Multi-Language', amount: 600 },
          { label: '+ Express Launch', amount: 500 }
        ],
        s3SealKicker: 'Instant Digital Sign-Off',
        s3SealDesc: 'When your client clicks Approve, a verified confirmation seal and code are generated immediately.',
        s3SealBadge: 'Proposal Approved ✓',
        s3SealCode: 'APPR-8X4K'
      },
      demo: {
        bannerTitle: 'What Your Client Sees',
        bannerSub: 'Switch sectors below & click add-ons — experience how your client reviews and approves.',
        sampleBadge: 'Sample Quote',
        validChip: 'Valid 14 days',
        currency: 'USD',
        locale: 'en-US',
        taxRate: 0,
        optHeading: 'Optional Add-Ons (Client Can Toggle)',
        optTip: 'Click to try',
        totalLabel: "Client's Sample Quote Total",
        upsellSuffix: 'extra deal value',
        approveBtn: 'Try Client Approval',
        bottomHint: 'Want to send a link like this with your own prices?',
        useTplLink: 'Build yours free →',
        approvedText: (total) => `Client approved ${total} — confirmation code: APPR-7K4M sent to you!`,
        sectors: [
          {
            id: 'web',
            tab: 'Web Design',
            accent: '#2563eb',
            accentSoft: 'rgba(37, 99, 235, 0.11)',
            url: 'sendscope.app/p/north-web',
            avatar: 'SN',
            sender: 'Studio Nova',
            clientLabel: 'Prepared for: North Coffee Roasters',
            title: 'Website Redesign & Conversion Sprint',
            coreTitle: 'Core Scope — UI/UX & Development',
            coreDesc: 'Responsive design, speed optimization, and live launch',
            basePrice: 2800,
            options: [
              { title: 'Technical SEO & Analytics Setup', desc: 'On-page SEO, sitemap, and conversion tracking', price: 450 },
              { title: 'Multi-Language Support (EN / DE)', desc: 'Full bilingual switcher and localized pages', price: 600 },
              { title: '5-Day Express Delivery', desc: 'Priority slot to cut turnaround in half', price: 500 }
            ]
          },
          {
            id: 'social',
            tab: 'Social Media',
            accent: '#e11d48',
            accentSoft: 'rgba(225, 29, 72, 0.1)',
            url: 'sendscope.app/p/vela-social',
            avatar: 'PG',
            sender: 'Pixel & Growth',
            clientLabel: 'Prepared for: Vela Pilates Club',
            title: 'Monthly Instagram & Growth Retainer',
            coreTitle: 'Core Retainer — 12 Posts + 6 Reels',
            coreDesc: 'Content calendar, branded designs, and monthly analytics',
            basePrice: 1700,
            options: [
              { title: 'Meta Paid Ads Management', desc: 'Audience testing and weekly optimization', price: 650 },
              { title: 'Half-Day Studio Content Shoot', desc: '4-hour on-site photo & video capture', price: 550 },
              { title: 'TikTok Cross-Posting Pack', desc: 'Re-formatted vertical clips for TikTok growth', price: 350 }
            ]
          },
          {
            id: 'brand',
            tab: 'Brand & Logo',
            accent: '#059669',
            accentSoft: 'rgba(5, 150, 105, 0.11)',
            url: 'sendscope.app/p/luma-brand',
            avatar: 'MK',
            sender: 'Mert Kaya Design',
            clientLabel: 'Prepared for: Luma Botanicals',
            title: 'Brand Identity & Logo System',
            coreTitle: 'Core Scope — Logo + Brand Guidelines',
            coreDesc: '3 original concepts, color palette, typography, vector files',
            basePrice: 1950,
            options: [
              { title: 'Social Media Kit (10 Templates)', desc: 'Editable Figma/Canva layouts for your team', price: 400 },
              { title: 'Packaging & Label Design (3 SKUs)', desc: 'Print-ready dieline packaging files', price: 850 },
              { title: 'Investor Pitch Deck Template', desc: '15 branded slides matching your new identity', price: 500 }
            ]
          },
          {
            id: 'video',
            tab: 'Video Editing',
            accent: '#7c3aed',
            accentSoft: 'rgba(124, 58, 237, 0.11)',
            url: 'sendscope.app/p/atlas-video',
            avatar: 'FC',
            sender: 'FrameCut Studio',
            clientLabel: 'Prepared for: Atlas Academy',
            title: 'Monthly Short-Form Video Package',
            coreTitle: 'Core Scope — 8 Reels / Shorts Edits',
            coreDesc: 'Dynamic cuts, sound design, and animated captions',
            basePrice: 1120,
            options: [
              { title: 'Custom Thumbnail Pack (8 Covers)', desc: 'High-CTR cover visuals for each video', price: 240 },
              { title: '24-Hour Priority Turnaround', desc: 'Next-day delivery for campaign clips', price: 320 },
              { title: 'YouTube Long-Form Cutdown (2 Videos)', desc: 'Turn webinars into 10-min polished episodes', price: 480 }
            ]
          }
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
        studio: 'Proposal Studio',
        terms: 'Terms of Service',
        privacy: 'Privacy Policy',
        refund: 'Refund Policy'
      },
      legal: {
        subtitle: 'SendScope Legal & Support • ercirpan@gmail.com',
        terms: {
          title: 'Terms of Service',
          paragraphs: [
            'By accessing or using SendScope, you agree to use the interactive proposal studio and hosted proposal links for lawful business and client communication purposes.',
            '<strong>Accounts & Access:</strong> Pro Monthly and Founder Lifetime plans unlock full studio features, branding removal, and priority updates. Access is granted immediately after Polar checkout confirmation.',
            '<strong>Responsibility:</strong> You are solely responsible for the accuracy of prices, tax rates, payment links, and contract terms included in proposals you send to clients.',
            '<strong>Contact:</strong> For support or licensing inquiries, reach us at ercirpan@gmail.com.'
          ]
        },
        privacy: {
          title: 'Privacy Policy',
          paragraphs: [
            'SendScope is designed with a privacy-first architecture. Proposal drafts you create in the studio are stored locally in your browser (localStorage) unless you explicitly generate a hosted short link.',
            '<strong>Shared Links:</strong> When you generate a short link, only the proposal data needed to render the client view is stored so your recipient can open it.',
            '<strong>Payments:</strong> All checkout transactions and billing details are processed securely by Polar (polar.sh). SendScope does not store your credit card information.',
            '<strong>Data Requests:</strong> You may request deletion of any shared proposal link or contact us anytime at ercirpan@gmail.com.'
          ]
        },
        refund: {
          title: 'Refund Policy',
          paragraphs: [
            '<strong>14-Day Unconditional Refund:</strong> If you are not satisfied with SendScope Pro Monthly or Founder Lifetime for any reason, you may request a full, unconditional refund within 14 days of purchase.',
            '<strong>How to Request:</strong> Email ercirpan@gmail.com with your Polar order or checkout ID, and your refund will be processed promptly with no questions asked.',
            '<strong>Subscriptions:</strong> You can cancel Pro Monthly anytime; cancellation stops future renewals immediately.'
          ]
        }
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
        headline: 'Müşterilerine PDF yerine <span class="text-gradient">interaktif teklif linki</span> gönder.',
        lead: 'Müşterin ek paketleri kendisi seçsin, toplam fiyatı anında görsün ve tek tıkla onaylasın.',
        ctaPrimary: 'Ücretsiz Teklif Oluştur',
        ctaSecondary: 'Kurucu Üye Paketini Gör',
        proof1: 'Hesap açmadan hemen dene',
        proof2: 'Tek tık onay & A4 PDF',
        proof3: '4 hazır sektör şablonu'
      },
      showcase: {
        s1Kicker: '01 • KAPSAM & EK PAKET SEÇİMİ',
        s1Title: 'Müşterin ek paketleri tek dokunuşla seçip çıkarsın',
        s1Desc: 'Sabit fiyat listeleri yerine interaktif paket anahtarları sun. Müşterin ihtiyacına göre kapsamı kendi oluştururken revize trafiği sıfıra insin.',
        s1Tag1: 'İnteraktif anahtarlar',
        s1Tag2: 'Daha yüksek teklif tutarı',
        s1Tag3: 'Sıfır PDF revizesi',
        s1StageLabel: 'Canlı Ek Paket Seçici',
        s1StageHint: 'Tıkla veya canlı izle',
        s1Items: [
          { title: 'Teknik SEO & Analitik Kurulumu', desc: 'Site içi SEO, site haritası ve Search Console', price: '+₺6.000', tone: 'tone-indigo' },
          { title: 'Çoklu Dil Desteği (TR / EN)', desc: 'Çift dilli arayüz ve çeviri altyapısı', price: '+₺7.500', tone: 'tone-emerald' },
          { title: '5 İş Günü Hızlı Teslimat', desc: 'Öncelikli takvimle yarı sürede canlı yayın', price: '+₺5.500', tone: 'tone-coral' }
        ],
        s2Kicker: '02 • ANLIK FİYAT HESAPLAMA',
        s2Title: 'Ek paket işaretlendikçe toplam tutar canlı güncellenir',
        s2Desc: 'Ana kapsam, seçilen ek paketler, indirim ve KDV oranları anında yeniden hesaplanır; müşteri onay öncesi net tutarı görür.',
        s2Tag1: '₺ TRY / $ USD / € EUR',
        s2Tag2: 'Otomatik KDV & İndirim',
        s2PanelLabel: 'Canlı Proje Toplamı',
        s2Base: 28000,
        s2UpsellSuffix: 'ek gelir',
        s2Chips: [
          { label: '+ Teknik SEO', amount: 6000 },
          { label: '+ Çoklu Dil', amount: 7500 },
          { label: '+ Hızlı Teslimat', amount: 5500 }
        ],
        s3SealKicker: 'Anında Dijital Onay Mührü',
        s3SealDesc: 'Müşterin Teklifi Onayla butonuna bastığında tarih damgalı onay rozeti ve doğrulama kodu anında oluşur.',
        s3SealBadge: 'Teklif Onaylandı ✓',
        s3SealCode: 'ONAY-8X4K'
      },
      demo: {
        bannerTitle: 'Müşterinin Göreceği Ekran',
        bannerSub: 'Aşağıdan kendi sektörünü seç, ek paketlere tıkla — müşterin teklifini böyle görür ve onaylar.',
        sampleBadge: 'Örnek Teklif',
        validChip: '14 gün geçerli',
        currency: 'TRY',
        locale: 'tr-TR',
        taxRate: 0.2,
        optHeading: 'Opsiyonel Ek Paketler (Müşterin Seçer)',
        optTip: 'Tıklayıp dene',
        totalLabel: 'Müşterine Çıkan Örnek Toplam',
        upsellSuffix: 'ek kazanç',
        approveBtn: 'Örnek Onayı Dene',
        bottomHint: 'Kendi fiyatlarınla böyle bir link göndermek ister misin?',
        useTplLink: 'Ücretsiz oluştur →',
        approvedText: (total) => `Müşterin ${total} tutarını onayladı — onay kodu: ONAY-7K4M sana iletildi!`,
        sectors: [
          {
            id: 'web',
            tab: 'Web Tasarım',
            accent: '#2563eb',
            accentSoft: 'rgba(37, 99, 235, 0.11)',
            url: 'sendscope.app/p/kuzey-web',
            avatar: 'SN',
            sender: 'Studio Nova',
            clientLabel: 'Hazırlanan: Kuzey Kahve Kavurucuları',
            title: 'Kurumsal Web Sitesi Yenilemesi',
            coreTitle: 'Ana Paket — UI/UX & Geliştirme',
            coreDesc: 'Mobil uyumlu tasarım, hız optimizasyonu ve canlı yayın',
            basePrice: 32500,
            options: [
              { title: 'Temel SEO & Analytics Kurulumu', desc: 'Arama motoru optimizasyonu ve dönüşüm takibi', price: 4500 },
              { title: 'İngilizce Dil Desteği (TR / EN)', desc: 'Tüm sayfalar için çift dil altyapısı', price: 6000 },
              { title: 'Ekspres Teslimat (5 İş Günü)', desc: 'Öncelikli takvimle yarı sürede teslim', price: 5500 }
            ]
          },
          {
            id: 'social',
            tab: 'Sosyal Medya',
            accent: '#e11d48',
            accentSoft: 'rgba(225, 29, 72, 0.1)',
            url: 'sendscope.app/p/vela-sosyal',
            avatar: 'PS',
            sender: 'Piksel & Strateji',
            clientLabel: 'Hazırlanan: Vela Pilates Studio',
            title: 'Aylık Instagram & Büyüme Yönetimi',
            coreTitle: 'Ana Paket — 12 Gönderi + 6 Reels',
            coreDesc: 'İçerik takvimi, özgün tasarımlar ve aylık raporlama',
            basePrice: 21000,
            options: [
              { title: 'Meta (Instagram) Reklam Yönetimi', desc: 'Hedef kitle testi ve haftalık optimizasyon', price: 7500 },
              { title: 'Yarım Gün Yerinde Çekim', desc: '4 saatlik profesyonel fotoğraf & video çekimi', price: 6500 },
              { title: 'TikTok İçerik Uyarlama Paketi', desc: 'Haftalık dikey içeriklerin TikTok yayını', price: 4000 }
            ]
          },
          {
            id: 'brand',
            tab: 'Marka & Logo',
            accent: '#059669',
            accentSoft: 'rgba(5, 150, 105, 0.11)',
            url: 'sendscope.app/p/luma-marka',
            avatar: 'MK',
            sender: 'Mert Kaya Design',
            clientLabel: 'Hazırlanan: Luma Doğal Kozmetik',
            title: 'Marka Kimliği ve Logo Tasarımı',
            coreTitle: 'Ana Paket — Logo + Marka Rehberi',
            coreDesc: '3 özgün konsept, renk/tipografi rehberi ve vektörel dosyalar',
            basePrice: 21000,
            options: [
              { title: 'Sosyal Medya Şablon Kiti (10 Adet)', desc: 'Ekibinizin düzenleyeceği Figma/Canva kiti', price: 4500 },
              { title: 'Ürün Ambalaj Tasarımı (3 Ürün)', desc: 'Baskıya hazır bıçak izli kutu ve etiket', price: 8500 },
              { title: 'Kurumsal Sunum Dosyası', desc: 'Yeni kimliğe uygun 15 slaytlık sunum şablonu', price: 5000 }
            ]
          },
          {
            id: 'video',
            tab: 'Video Kurgu',
            accent: '#7c3aed',
            accentSoft: 'rgba(124, 58, 237, 0.11)',
            url: 'sendscope.app/p/atlas-video',
            avatar: 'FC',
            sender: 'FrameCut Studio',
            clientLabel: 'Hazırlanan: Atlas Akademi',
            title: 'Aylık Reels / Shorts Kurgu Paketi',
            coreTitle: 'Ana Paket — 8 Dikey Video Kurgusu',
            coreDesc: 'Dinamik kesimler, ses düzenleme ve hareketli altyazı',
            basePrice: 12000,
            options: [
              { title: 'Özel Kapak (Thumbnail) Paketi', desc: 'Tıklanma artıran 8 adet video kapağı', price: 2800 },
              { title: '24 Saat Ekspres Teslimat', desc: 'Acil kampanya videoları için ertesi gün teslim', price: 3500 },
              { title: 'YouTube Uzun Video Kurgusu (2 Adet)', desc: 'Ham kayıtlardan 10 dakikalık YouTube bölümü', price: 5500 }
            ]
          }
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
        studio: 'Teklif Stüdyosu',
        terms: 'Kullanım Koşulları',
        privacy: 'Gizlilik Politikası',
        refund: 'İade Koşulları'
      },
      legal: {
        subtitle: 'SendScope Yasal Bilgiler & Destek • ercirpan@gmail.com',
        terms: {
          title: 'Kullanım Koşulları',
          paragraphs: [
            'SendScope uygulamasını kullanarak interaktif teklif stüdyosunu ve paylaşılan teklif bağlantılarını yalnızca yasal ticari faaliyetler ve müşteri iletişimi için kullanmayı kabul etmiş olursunuz.',
            '<strong>Planlar & Erişim:</strong> Pro Aylık ve Kurucu Üye paketleri tüm stüdyo özelliklerini ve marka imzasını kaldırma yetkisini açar. Polar ödemesi tamamlandığında erişiminiz anında aktif edilir.',
            '<strong>Sorumluluk:</strong> Müşterilerinize gönderdiğiniz tekliflerde yer alan fiyat, KDV oranı, ödeme bağlantısı ve teslim koşullarının doğruluğu sizin sorumluluğunuzdadır.',
            '<strong>İletişim:</strong> Her türlü destek veya lisans talebi için ercirpan@gmail.com adresinden ulaşabilirsiniz.'
          ]
        },
        privacy: {
          title: 'Gizlilik Politikası',
          paragraphs: [
            'SendScope gizlilik odaklı çalışır. Stüdyoda hazırladığınız teklif taslakları, siz kısa link oluşturmayı seçmedikçe yalnızca kendi tarayıcınızda (localStorage) saklanır.',
            '<strong>Paylaşılan Linkler:</strong> Kısa teklif linki oluşturduğunuzda, yalnızca müşterinizin teklifi görüntüleyebilmesi için gerekli teklif verisi barındırılır.',
            '<strong>Ödemeler:</strong> Tüm ödeme ve faturalandırma işlemleri Polar (polar.sh) altyapısı üzerinden güvenli şekilde gerçekleştirilir; kredi kartı bilgileriniz SendScope tarafından tutulmaz.',
            '<strong>Veri Talepleri:</strong> Paylaşılan bir teklifin kaldırılması veya veri talepleriniz için ercirpan@gmail.com adresine yazabilirsiniz.'
          ]
        },
        refund: {
          title: 'İade Koşulları',
          paragraphs: [
            '<strong>14 Gün İçinde Koşulsuz İade:</strong> SendScope Pro Aylık veya Kurucu Üye paketinden herhangi bir nedenle memnun kalmazsanız, satın alma tarihinden itibaren 14 gün içinde koşulsuz tam iade talep edebilirsiniz.',
            '<strong>Nasıl Başvurulur:</strong> Sipariş veya ödeme numaranızla ercirpan@gmail.com adresine e-posta göndermeniz yeterlidir; iadeniz hiçbir soru sorulmadan hızlıca işleme alınır.',
            '<strong>Abonelik İptali:</strong> Pro Aylık planınızı istediğiniz zaman iptal edebilirsiniz; bir sonraki dönem yenilemesi anında durdurulur.'
          ]
        }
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
  let activeSectorId = 'web';
  let selectedDemoIndices = new Set();
  let selectedPlanKey = 'founderLifetime';

  const els = {
    langBtns: document.querySelectorAll('.lang-btn'),
    studioLinks: document.querySelectorAll('.studio-link'),
    heroDemoCard: document.getElementById('heroDemoCard'),
    heroSectorTabs: document.getElementById('heroSectorTabs'),
    demoAvatar: document.getElementById('demoAvatar'),
    demoSenderName: document.getElementById('demoSenderName'),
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
    demoUseTemplateLink: document.getElementById('demoUseTemplateLink'),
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
    checkoutEmailFallback: document.getElementById('checkoutEmailFallback'),
    legalModal: document.getElementById('legalModal'),
    legalModalTitle: document.getElementById('legalModalTitle'),
    legalModalSub: document.getElementById('legalModalSub'),
    legalModalBody: document.getElementById('legalModalBody'),
    closeLegalModal: document.getElementById('closeLegalModal'),
    addonStage: document.getElementById('addonStage'),
    addonStageList: document.getElementById('addonStageList'),
    priceStage: document.getElementById('priceStage'),
    liveStageCounter: document.getElementById('liveStageCounter'),
    liveStageUpsell: document.getElementById('liveStageUpsell'),
    liveStageBar: document.getElementById('liveStageBar'),
    priceStageChips: document.getElementById('priceStageChips'),
    approvalSealStage: document.getElementById('approvalSealStage'),
    approvalSealBadge: document.getElementById('approvalSealBadge'),
    approvalSealCode: document.getElementById('approvalSealCode')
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
    const sector = d.sectors.find((s) => s.id === activeSectorId) || d.sectors[0];
    activeSectorId = sector.id;

    if (els.heroDemoCard) {
      els.heroDemoCard.style.setProperty('--demo-accent', sector.accent);
      els.heroDemoCard.style.setProperty('--demo-accent-soft', sector.accentSoft);
    }

    if (els.heroSectorTabs) {
      els.heroSectorTabs.innerHTML = '';
      d.sectors.forEach((sec) => {
        const tabBtn = document.createElement('button');
        tabBtn.type = 'button';
        tabBtn.className = `demo-sector-tab${sec.id === activeSectorId ? ' active' : ''}`;
        tabBtn.setAttribute('role', 'tab');
        tabBtn.setAttribute('aria-selected', String(sec.id === activeSectorId));
        tabBtn.textContent = sec.tab;
        tabBtn.addEventListener('click', () => {
          if (activeSectorId === sec.id) return;
          activeSectorId = sec.id;
          selectedDemoIndices.clear();
          els.heroDemoApprovedBar.classList.add('hidden');
          renderHeroDemo();
        });
        els.heroSectorTabs.appendChild(tabBtn);
      });
    }

    els.demoAvatar.textContent = sector.avatar;
    els.demoSenderName.textContent = sector.sender;
    els.demoUrlText.textContent = sector.url;
    els.demoClientLabel.textContent = sector.clientLabel;
    els.demoProposalTitle.textContent = sector.title;
    els.demoCoreTitle.textContent = sector.coreTitle;
    els.demoCoreDesc.textContent = sector.coreDesc;
    els.demoCorePrice.textContent = formatCompact(sector.basePrice, d.locale, d.currency);
    els.demoTotalLabel.textContent = d.totalLabel;
    if (els.demoUseTemplateLink) {
      els.demoUseTemplateLink.href = `app.html?lang=${currentLang}&template=${sector.id}`;
    }

    els.heroDemoOptions.innerHTML = '';
    let extras = 0;

    sector.options.forEach((opt, idx) => {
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

    const grand = (sector.basePrice + extras) * (1 + d.taxRate);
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
    renderShowcaseStages();
  }

  /* ---------- 4-Section Interactive Showcase Animations ---------- */
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const addonToggleState = new Set([0]);
  const priceChipState = new Set([0]);
  let addonUserPaused = false;
  let priceUserPaused = false;
  let addonTimer = null;
  let priceTimer = null;
  let addonCycleStep = 1;
  let priceCycleStep = 1;
  let displayedPriceVal = 0;
  let priceRafId = 0;

  function renderAddonStage() {
    if (!els.addonStageList) return;
    const sc = COPY[currentLang].showcase;
    els.addonStageList.innerHTML = '';
    sc.s1Items.forEach((item, idx) => {
      const isOn = addonToggleState.has(idx);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `addon-toggle-card ${item.tone}${isOn ? ' is-on' : ''}`;
      btn.setAttribute('aria-pressed', String(isOn));
      btn.innerHTML = `
        <span class="addon-toggle-meta">
          <strong>${item.title}</strong>
          <span>${item.desc}</span>
        </span>
        <span class="addon-toggle-right">
          <span class="addon-toggle-price">${item.price}</span>
          <span class="toggle-pill" aria-hidden="true"></span>
        </span>
      `;
      btn.addEventListener('click', () => {
        addonUserPaused = true;
        if (addonTimer) {
          clearInterval(addonTimer);
          addonTimer = null;
        }
        if (addonToggleState.has(idx)) addonToggleState.delete(idx);
        else addonToggleState.add(idx);
        renderAddonStage();
      });
      els.addonStageList.appendChild(btn);
    });
  }

  function animatePriceCounter(targetTotal, targetUpsell, maxTotal) {
    if (!els.liveStageCounter) return;
    const d = COPY[currentLang].demo;
    const sc = COPY[currentLang].showcase;
    const pct = maxTotal > 0 ? Math.min(100, Math.max(20, Math.round((targetTotal / maxTotal) * 100))) : 50;
    if (els.liveStageBar) els.liveStageBar.style.width = `${pct}%`;
    if (els.liveStageUpsell) {
      els.liveStageUpsell.textContent =
        targetUpsell > 0
          ? `+${formatCompact(targetUpsell, d.locale, d.currency)} ${sc.s2UpsellSuffix}`
          : `+${formatCompact(0, d.locale, d.currency)}`;
    }

    if (prefersReducedMotion || displayedPriceVal === 0) {
      displayedPriceVal = targetTotal;
      els.liveStageCounter.textContent = formatCompact(targetTotal, d.locale, d.currency);
      return;
    }

    if (priceRafId) cancelAnimationFrame(priceRafId);
    const startVal = displayedPriceVal;
    const diff = targetTotal - startVal;
    const duration = 480;
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(startVal + diff * eased);
      displayedPriceVal = current;
      els.liveStageCounter.textContent = formatCompact(current, d.locale, d.currency);
      if (progress < 1) {
        priceRafId = requestAnimationFrame(step);
      } else {
        displayedPriceVal = targetTotal;
        priceRafId = 0;
      }
    }

    priceRafId = requestAnimationFrame(step);
  }

  function renderPriceStage(instant) {
    if (!els.priceStageChips) return;
    const sc = COPY[currentLang].showcase;
    const maxExtra = sc.s2Chips.reduce((sum, c) => sum + c.amount, 0);
    let upsell = 0;
    els.priceStageChips.innerHTML = '';

    sc.s2Chips.forEach((chip, idx) => {
      const active = priceChipState.has(idx);
      if (active) upsell += chip.amount;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `price-stage-chip${active ? ' active' : ''}`;
      btn.setAttribute('aria-pressed', String(active));
      btn.textContent = chip.label;
      btn.addEventListener('click', () => {
        priceUserPaused = true;
        if (priceTimer) {
          clearInterval(priceTimer);
          priceTimer = null;
        }
        if (priceChipState.has(idx)) priceChipState.delete(idx);
        else priceChipState.add(idx);
        renderPriceStage(false);
      });
      els.priceStageChips.appendChild(btn);
    });

    const total = sc.s2Base + upsell;
    if (instant) displayedPriceVal = 0;
    animatePriceCounter(total, upsell, sc.s2Base + maxExtra);
  }

  function renderShowcaseStages() {
    const sc = COPY[currentLang].showcase;
    if (els.approvalSealCode) els.approvalSealCode.textContent = sc.s3SealCode;
    renderAddonStage();
    renderPriceStage(true);
  }

  function triggerApprovalSeal() {
    if (!els.approvalSealBadge) return;
    els.approvalSealBadge.classList.remove('is-stamped');
    void els.approvalSealBadge.offsetWidth;
    els.approvalSealBadge.classList.add('is-stamped');
  }

  function initShowcaseObservers() {
    if (els.approvalSealBadge) {
      els.approvalSealBadge.addEventListener('click', () => {
        triggerApprovalSeal();
        if (window.SendScopeMotion && typeof window.SendScopeMotion.celebrate === 'function') {
          const r = els.approvalSealBadge.getBoundingClientRect();
          window.SendScopeMotion.celebrate(r.left + r.width / 2, r.top + r.height / 2);
        }
      });
    }

    if (!('IntersectionObserver' in window)) {
      triggerApprovalSeal();
      return;
    }

    if (els.addonStage && !prefersReducedMotion) {
      const addonObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !addonUserPaused && !addonTimer) {
              addonTimer = setInterval(() => {
                if (addonUserPaused) return;
                const idx = addonCycleStep % 3;
                if (addonToggleState.has(idx)) addonToggleState.delete(idx);
                else addonToggleState.add(idx);
                if (addonToggleState.size === 0) addonToggleState.add(0);
                addonCycleStep++;
                renderAddonStage();
              }, 2200);
            } else if (!entry.isIntersecting && addonTimer) {
              clearInterval(addonTimer);
              addonTimer = null;
            }
          });
        },
        { threshold: 0.25 }
      );
      addonObs.observe(els.addonStage);
    }

    if (els.priceStage && !prefersReducedMotion) {
      const pricePatterns = [[0], [0, 1], [0, 1, 2], [1, 2]];
      const priceObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !priceUserPaused && !priceTimer) {
              priceTimer = setInterval(() => {
                if (priceUserPaused) return;
                const pattern = pricePatterns[priceCycleStep % pricePatterns.length];
                priceChipState.clear();
                pattern.forEach((i) => priceChipState.add(i));
                priceCycleStep++;
                renderPriceStage(false);
              }, 2400);
            } else if (!entry.isIntersecting && priceTimer) {
              clearInterval(priceTimer);
              priceTimer = null;
            }
          });
        },
        { threshold: 0.25 }
      );
      priceObs.observe(els.priceStage);
    }

    if (els.approvalSealStage) {
      const sealObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              triggerApprovalSeal();
              sealObs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.2 }
      );
      sealObs.observe(els.approvalSealStage);
    }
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

  function openLegalModal(type) {
    const legal = COPY[currentLang].legal;
    const doc = legal[type] || legal.terms;
    els.legalModalTitle.textContent = doc.title;
    els.legalModalSub.textContent = legal.subtitle;
    els.legalModalBody.innerHTML = doc.paragraphs.map((p) => `<p>${p}</p>`).join('');
    els.legalModal.classList.remove('hidden');
  }

  function closeLegalModal() {
    if (els.legalModal) els.legalModal.classList.add('hidden');
  }

  // Events
  els.langBtns.forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  els.heroDemoApproveBtn.addEventListener('click', () => {
    const d = COPY[currentLang].demo;
    const total = els.heroDemoTotal.textContent;
    const code = currentLang === 'tr' ? 'ONAY-7K4M' : 'APPR-7K4M';
    els.heroDemoApprovedText.innerHTML = '';
    const before = document.createTextNode(
      currentLang === 'tr'
        ? `Müşterin ${total} tutarını onayladı — onay kodu: `
        : `Client approved ${total} — verification code: `
    );
    const stamp = document.createElement('span');
    stamp.className = 'approval-code-stamp';
    stamp.textContent = code;
    const after = document.createTextNode(
      currentLang === 'tr' ? ' sana iletildi!' : ' sent to you!'
    );
    els.heroDemoApprovedText.append(before, stamp, after);
    els.heroDemoApprovedBar.classList.remove('hidden');
  });

  document.querySelectorAll('[data-checkout]').forEach((btn) => {
    btn.addEventListener('click', () => openCheckout(btn.dataset.checkout));
  });

  document.querySelectorAll('[data-legal]').forEach((btn) => {
    btn.addEventListener('click', () => openLegalModal(btn.dataset.legal));
  });

  if (els.closeLegalModal) {
    els.closeLegalModal.addEventListener('click', closeLegalModal);
  }
  if (els.legalModal) {
    els.legalModal.addEventListener('click', (e) => {
      if (e.target === els.legalModal) closeLegalModal();
    });
  }

  els.closeCheckoutModal.addEventListener('click', closeModal);
  els.checkoutModal.addEventListener('click', (e) => {
    if (e.target === els.checkoutModal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!els.checkoutModal.classList.contains('hidden')) closeModal();
      if (els.legalModal && !els.legalModal.classList.contains('hidden')) closeLegalModal();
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
  initShowcaseObservers();
})();
