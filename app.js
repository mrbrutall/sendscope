(() => {
  'use strict';

  const STORAGE_KEY = 'tekliflink_proposals_v1';

  const ACCENTS = [
    { id: 'blue', name: 'İndigo Mavi', color: '#2563eb', dark: '#1d4ed8', soft: 'rgba(37, 99, 235, 0.11)' },
    { id: 'emerald', name: 'Zümrüt', color: '#059669', dark: '#047857', soft: 'rgba(5, 150, 105, 0.12)' },
    { id: 'violet', name: 'Mürdüm Mor', color: '#7c3aed', dark: '#6d28d9', soft: 'rgba(124, 58, 237, 0.12)' },
    { id: 'rose', name: 'Mercan', color: '#e11d48', dark: '#be123c', soft: 'rgba(225, 29, 72, 0.11)' },
    { id: 'orange', name: 'Bakır Turuncu', color: '#ea580c', dark: '#c2410c', soft: 'rgba(234, 88, 12, 0.12)' },
    { id: 'slate', name: 'Antrasit', color: '#0f172a', dark: '#1e293b', soft: 'rgba(15, 23, 42, 0.1)' }
  ];

  const CURRENCIES = {
    TRY: { locale: 'tr-TR', currency: 'TRY' },
    USD: { locale: 'en-US', currency: 'USD' },
    EUR: { locale: 'de-DE', currency: 'EUR' }
  };

  function getFutureDateString(daysAhead = 14) {
    const d = new Date();
    d.setDate(d.getDate() + daysAhead);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function generateId(prefix = 'id') {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID().slice(0, 8);
    }
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
  }

  const TEMPLATES = [
    {
      id: 'web',
      label: 'Web Tasarım & Geliştirme',
      desc: 'Kurumsal site + dönüşüm paketi',
      build: () => ({
        senderName: 'Studio Nova',
        senderRole: 'Web Tasarım & Dijital Ürün Stüdyosu',
        senderEmail: 'merhaba@studionova.co',
        senderPhone: '905551234567',
        accent: 'blue',
        clientName: 'Kuzey Kahve Kavurucuları',
        clientContact: 'Selin Yılmaz',
        title: 'Kurumsal Web Sitesi & Online Sipariş Yenilemesi',
        proposalNumber: 'TKL-2026-001',
        validUntil: getFutureDateString(14),
        currency: 'TRY',
        summary:
          'Mevcut web sitenizi mobil öncelikli, yüksek hızlı ve satış dönüşümüne odaklı modern bir arayüzle yeniliyoruz. Ziyaretçilerin ürünlerinizi 3 saniyede anlayıp tek tıkla sipariş veya toptan teklif bırakabilmesini hedefliyoruz.',
        taxRate: 20,
        discountPercent: 0,
        deliveryTime: '10 iş günü',
        paymentTerms: '%50 proje başlangıcında, %50 teslimde',
        notes: 'Fiyata 2 tur tasarım revizyonu ve teslim sonrası 14 gün teknik destek dahildir.',
        items: [
          {
            id: generateId('it'),
            title: 'Özel UI/UX Tasarım & Mobil Uyumlu Arayüz',
            description: 'Ana sayfa, ürün vitrini, hakkımızda ve iletişim sayfalarının sıfırdan tasarımı',
            qty: 1,
            price: 18500,
            optional: false,
            selected: true
          },
          {
            id: generateId('it'),
            title: 'Frontend Geliştirme & Performans Optimizasyonu',
            description: 'Hızlı açılış, temiz kod yapısı ve canlı domain yayını',
            qty: 1,
            price: 14000,
            optional: false,
            selected: true
          },
          {
            id: generateId('it'),
            title: 'Temel SEO & Google Analytics Kurulumu',
            description: 'Meta etiketleri, site haritası ve dönüşüm ölçüm bağlantıları',
            qty: 1,
            price: 4500,
            optional: true,
            selected: false
          },
          {
            id: generateId('it'),
            title: 'İngilizce Dil Desteği (Çoklu Dil)',
            description: 'Tüm sayfalar için TR / EN dil geçiş altyapısı',
            qty: 1,
            price: 6000,
            optional: true,
            selected: false
          },
          {
            id: generateId('it'),
            title: 'Öncelikli Ekspres Teslimat (5 İş Günü)',
            description: 'Projenin öncelikli takvime alınarak yarı sürede teslimi',
            qty: 1,
            price: 5500,
            optional: true,
            selected: false
          }
        ]
      })
    },
    {
      id: 'social',
      label: 'Sosyal Medya Yönetimi',
      desc: 'Aylık içerik, Reels & reklam',
      build: () => ({
        senderName: 'Piksel & Strateji',
        senderRole: 'Sosyal Medya & Performans Ajansı',
        senderEmail: 'iletisim@pikselstrateji.com',
        senderPhone: '905551234567',
        accent: 'rose',
        clientName: 'Vela Pilates Studio',
        clientContact: 'Deniz Arslan',
        title: 'Aylık Instagram İçerik ve Büyüme Yönetimi',
        proposalNumber: 'TKL-2026-014',
        validUntil: getFutureDateString(10),
        currency: 'TRY',
        summary:
          'Markanızın Instagram hesabını düzenli, estetik ve yerel müşteri kazandıran bir vitrine dönüştürüyoruz. İçerik takvimi, Reels kurgusu ve aylık performans raporlaması tek pakette sunulur.',
        taxRate: 20,
        discountPercent: 0,
        deliveryTime: 'Aylık düzenli çalışma',
        paymentTerms: 'Her ayın 1. iş günü peşin',
        notes: 'İçerik takvimi her ayın başında onayınıza sunulur; onay sonrası planlanır.',
        items: [
          {
            id: generateId('it'),
            title: '12 Özgün Gönderi & Story Tasarımı',
            description: 'Marka renklerine uyumlu carousel, duyuru ve bilgilendirici içerikler',
            qty: 1,
            price: 12000,
            optional: false,
            selected: true
          },
          {
            id: generateId('it'),
            title: '6 Adet Reels Video Kurgusu',
            description: 'Trend ses, dinamik altyazı ve kapak görseli dahil kurgu',
            qty: 1,
            price: 9000,
            optional: false,
            selected: true
          },
          {
            id: generateId('it'),
            title: 'Meta (Instagram/Facebook) Reklam Yönetimi',
            description: 'Hedef kitle kurulumu, A/B testi ve haftalık optimizasyon (reklam bütçesi hariç)',
            qty: 1,
            price: 7500,
            optional: true,
            selected: false
          },
          {
            id: generateId('it'),
            title: 'Yerinde Aylık Fotoğraf & Video Çekimi (Yarım Gün)',
            description: 'Stüdyoda 4 saatlik profesyonel çekim ve ham arşiv teslimi',
            qty: 1,
            price: 6500,
            optional: true,
            selected: false
          }
        ]
      })
    },
    {
      id: 'brand',
      label: 'Marka Kimliği & Logo',
      desc: 'Logo, rehber & kurumsal kit',
      build: () => ({
        senderName: 'Mert Kaya Design',
        senderRole: 'Marka & Görsel Kimlik Tasarımcısı',
        senderEmail: 'mert@mertkayadesign.com',
        senderPhone: '905551234567',
        accent: 'emerald',
        clientName: 'Luma Doğal Kozmetik',
        clientContact: 'Ece Demir',
        title: 'Baştan Sona Marka Kimliği ve Logo Tasarımı',
        proposalNumber: 'TKL-2026-022',
        validUntil: getFutureDateString(14),
        currency: 'TRY',
        summary:
          'Rakiplerden ilk bakışta ayrışan, hem dijitalde hem baskıda sorunsuz çalışan zamansız bir marka kimliği oluşturuyoruz.',
        taxRate: 0,
        discountPercent: 0,
        deliveryTime: '7 iş günü',
        paymentTerms: '%50 başlangıç, %50 final dosyalar öncesi',
        notes: 'Tüm vektörel kaynak dosyalar (SVG, AI, PDF, PNG) eksiksiz teslim edilir.',
        items: [
          {
            id: generateId('it'),
            title: 'Logo Tasarımı (3 Özgün Konsept)',
            description: 'Ana logo, ikon varyasyonu ve açık/koyu zemin kullanımları',
            qty: 1,
            price: 15000,
            optional: false,
            selected: true
          },
          {
            id: generateId('it'),
            title: 'Marka Renk & Tipografi Rehberi',
            description: 'Web ve baskı renk kodları, yazı tipi hiyerarşisi PDF kılavuzu',
            qty: 1,
            price: 6000,
            optional: false,
            selected: true
          },
          {
            id: generateId('it'),
            title: 'Sosyal Medya Şablon Kiti (10 Figma/Canva Şablonu)',
            description: 'Ekibinizin kolayca düzenleyebileceği hazır paylaşım şablonları',
            qty: 1,
            price: 4500,
            optional: true,
            selected: false
          },
          {
            id: generateId('it'),
            title: 'Ürün Ambalaj / Etiket Tasarımı (3 SKU)',
            description: 'Baskıya hazır bıçak izli kutu ve şişe etiket tasarımları',
            qty: 1,
            price: 8500,
            optional: true,
            selected: false
          }
        ]
      })
    },
    {
      id: 'video',
      label: 'Video Kurgu & Prodüksiyon',
      desc: 'YouTube / Reels kurgu paketi',
      build: () => ({
        senderName: 'FrameCut Studio',
        senderRole: 'Video Kurgu & Motion Design',
        senderEmail: 'hello@framecut.co',
        senderPhone: '905551234567',
        accent: 'violet',
        clientName: 'Atlas Akademi',
        clientContact: 'Burak Şahin',
        title: 'Aylık Kısa Video (Reels / Shorts) Kurgu Paketi',
        proposalNumber: 'TKL-2026-031',
        validUntil: getFutureDateString(14),
        currency: 'TRY',
        summary:
          'Ham kayıtlarınızı izlenme süresini artıran dinamik kesimler, modern altyazılar, ses tasarımı ve renk düzenlemesiyle yayına hazır hale getiriyoruz.',
        taxRate: 20,
        discountPercent: 0,
        deliveryTime: 'Video başına 48 saat',
        paymentTerms: 'Aylık paket başlangıcında peşin',
        notes: 'Her video için 2 revizyon turu pakete dahildir.',
        items: [
          {
            id: generateId('it'),
            title: 'Kısa Dikey Video Kurgusu (60 sn’ye kadar)',
            description: 'Kurgu, ritim, ses temizleme, müzik ve dinamik Türkçe altyazı',
            qty: 8,
            price: 1500,
            optional: false,
            selected: true
          },
          {
            id: generateId('it'),
            title: 'Özel Kapak (Thumbnail) Tasarımı',
            description: 'Tıklanma oranını artıran 8 adet video kapak görseli',
            qty: 1,
            price: 2800,
            optional: true,
            selected: false
          },
          {
            id: generateId('it'),
            title: '24 Saat Ekspres Teslimat Opsiyonu',
            description: 'Acil kampanya videoları için ertesi gün teslim önceliği',
            qty: 1,
            price: 3500,
            optional: true,
            selected: false
          }
        ]
      })
    }
  ];

  // Durum
  const state = {
    proposals: [],
    activeId: null,
    proposal: null,
    clientMode: false,
    fromSharedLink: false,
    approval: null,
    toastTimer: null
  };

  // DOM
  const els = {
    previewReturnBar: document.getElementById('previewReturnBar'),
    returnCopyLinkBtn: document.getElementById('returnCopyLinkBtn'),
    returnToEditorBtn: document.getElementById('returnToEditorBtn'),

    savedProposalsSelect: document.getElementById('savedProposalsSelect'),
    newProposalBtn: document.getElementById('newProposalBtn'),
    deleteProposalBtn: document.getElementById('deleteProposalBtn'),
    clientPreviewBtn: document.getElementById('clientPreviewBtn'),
    printPdfBtn: document.getElementById('printPdfBtn'),
    copyShareLinkBtn: document.getElementById('copyShareLinkBtn'),
    mobileTabs: document.querySelectorAll('.mobile-tab'),

    templateGrid: document.getElementById('templateGrid'),
    senderName: document.getElementById('senderName'),
    senderRole: document.getElementById('senderRole'),
    senderEmail: document.getElementById('senderEmail'),
    senderPhone: document.getElementById('senderPhone'),
    accentPalette: document.getElementById('accentPalette'),

    clientName: document.getElementById('clientName'),
    clientContact: document.getElementById('clientContact'),
    proposalTitle: document.getElementById('proposalTitle'),
    proposalNumber: document.getElementById('proposalNumber'),
    validUntil: document.getElementById('validUntil'),
    currencySelect: document.getElementById('currencySelect'),
    proposalSummary: document.getElementById('proposalSummary'),

    itemsEditorList: document.getElementById('itemsEditorList'),
    addCoreItemBtn: document.getElementById('addCoreItemBtn'),
    addOptionalItemBtn: document.getElementById('addOptionalItemBtn'),

    taxRateSelect: document.getElementById('taxRateSelect'),
    discountPercent: document.getElementById('discountPercent'),
    deliveryTime: document.getElementById('deliveryTime'),
    paymentTerms: document.getElementById('paymentTerms'),
    additionalNotes: document.getElementById('additionalNotes'),

    liveTotalPill: document.getElementById('liveTotalPill'),
    docSenderAvatar: document.getElementById('docSenderAvatar'),
    docSenderName: document.getElementById('docSenderName'),
    docSenderRole: document.getElementById('docSenderRole'),
    docProposalNumber: document.getElementById('docProposalNumber'),
    docValidBadge: document.getElementById('docValidBadge'),
    docTitle: document.getElementById('docTitle'),
    docClientName: document.getElementById('docClientName'),
    docClientContactWrap: document.getElementById('docClientContactWrap'),
    docClientContact: document.getElementById('docClientContact'),
    docSummarySection: document.getElementById('docSummarySection'),
    docSummary: document.getElementById('docSummary'),
    docCoreCount: document.getElementById('docCoreCount'),
    docCoreList: document.getElementById('docCoreList'),
    docOptionalSection: document.getElementById('docOptionalSection'),
    docOptionalSelectedBadge: document.getElementById('docOptionalSelectedBadge'),
    docOptionalList: document.getElementById('docOptionalList'),

    docDeliveryTime: document.getElementById('docDeliveryTime'),
    docPaymentTerms: document.getElementById('docPaymentTerms'),
    docValidDateText: document.getElementById('docValidDateText'),
    docAdditionalNotes: document.getElementById('docAdditionalNotes'),
    docCoreSubtotal: document.getElementById('docCoreSubtotal'),
    docOptionalSubtotalRow: document.getElementById('docOptionalSubtotalRow'),
    docOptionalSubtotal: document.getElementById('docOptionalSubtotal'),
    docDiscountRow: document.getElementById('docDiscountRow'),
    docDiscountLabel: document.getElementById('docDiscountLabel'),
    docDiscountAmount: document.getElementById('docDiscountAmount'),
    docTaxRow: document.getElementById('docTaxRow'),
    docTaxLabel: document.getElementById('docTaxLabel'),
    docTaxAmount: document.getElementById('docTaxAmount'),
    docGrandTotal: document.getElementById('docGrandTotal'),

    approvalFormBox: document.getElementById('approvalFormBox'),
    approvalForm: document.getElementById('approvalForm'),
    approverName: document.getElementById('approverName'),
    approverNote: document.getElementById('approverNote'),
    approvalError: document.getElementById('approvalError'),
    docPrintInlineBtn: document.getElementById('docPrintInlineBtn'),
    approvalConfirmedBox: document.getElementById('approvalConfirmedBox'),
    confirmedMetaText: document.getElementById('confirmedMetaText'),
    confirmedSummaryLine: document.getElementById('confirmedSummaryLine'),
    whatsappConfirmLink: document.getElementById('whatsappConfirmLink'),
    emailConfirmLink: document.getElementById('emailConfirmLink'),
    confirmedPdfBtn: document.getElementById('confirmedPdfBtn'),
    resetApprovalBtn: document.getElementById('resetApprovalBtn'),
    docFooterContact: document.getElementById('docFooterContact'),

    toast: document.getElementById('toast')
  };

  // Yardımcılar
  function formatMoney(amount, currencyCode = 'TRY') {
    const cfg = CURRENCIES[currencyCode] || CURRENCIES.TRY;
    return new Intl.NumberFormat(cfg.locale, {
      style: 'currency',
      currency: cfg.currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount || 0);
  }

  function formatTurkishDate(dateStr) {
    if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return 'Belirtilmedi';
    const months = [
      'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
      'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'
    ];
    const [y, m, d] = dateStr.split('-').map(Number);
    return `${d} ${months[m - 1]} ${y}`;
  }

  function getDaysRemaining(dateStr) {
    if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return null;
    const [y, m, d] = dateStr.split('-').map(Number);
    const target = new Date(y, m - 1, d, 23, 59, 59);
    const now = new Date();
    return Math.ceil((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
  }

  function getInitials(name) {
    const parts = (name || 'TL').trim().split(/\s+/).filter(Boolean);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }

  function applyAccent(accentId) {
    const found = ACCENTS.find((a) => a.id === accentId) || ACCENTS[0];
    document.documentElement.style.setProperty('--accent', found.color);
    document.documentElement.style.setProperty('--accent-dark', found.dark);
    document.documentElement.style.setProperty('--accent-soft', found.soft);

    els.accentPalette.querySelectorAll('.accent-swatch').forEach((btn) => {
      const selected = btn.dataset.accentId === found.id;
      btn.classList.toggle('selected', selected);
      btn.setAttribute('aria-checked', String(selected));
    });
  }

  function calculateTotals(proposal) {
    const coreItems = proposal.items.filter((i) => !i.optional);
    const optionalItems = proposal.items.filter((i) => i.optional);
    const selectedOptionals = optionalItems.filter((i) => i.selected);

    const coreSubtotal = coreItems.reduce((sum, i) => sum + (Number(i.qty) || 0) * (Number(i.price) || 0), 0);
    const optionalSubtotal = selectedOptionals.reduce((sum, i) => sum + (Number(i.qty) || 0) * (Number(i.price) || 0), 0);
    const rawSubtotal = coreSubtotal + optionalSubtotal;

    const discountPct = Math.min(90, Math.max(0, Number(proposal.discountPercent) || 0));
    const discountAmount = rawSubtotal * (discountPct / 100);
    const afterDiscount = Math.max(0, rawSubtotal - discountAmount);

    const taxRate = Math.max(0, Number(proposal.taxRate) || 0);
    const taxAmount = afterDiscount * (taxRate / 100);
    const grandTotal = afterDiscount + taxAmount;

    return {
      coreItems,
      optionalItems,
      selectedOptionals,
      coreSubtotal,
      optionalSubtotal,
      discountPct,
      discountAmount,
      taxRate,
      taxAmount,
      grandTotal
    };
  }

  // Sıfır-Sunucu URL Paylaşım Kodlaması (UTF-8 Safe Base64URL)
  function encodeProposalToHash(proposal) {
    const compact = {
      sn: proposal.senderName,
      sr: proposal.senderRole,
      se: proposal.senderEmail,
      sp: proposal.senderPhone,
      ac: proposal.accent,
      cn: proposal.clientName,
      cc: proposal.clientContact,
      t: proposal.title,
      no: proposal.proposalNumber,
      vu: proposal.validUntil,
      cu: proposal.currency,
      su: proposal.summary,
      tx: proposal.taxRate,
      dc: proposal.discountPercent,
      dt: proposal.deliveryTime,
      pt: proposal.paymentTerms,
      nt: proposal.notes,
      it: proposal.items.map((item) => [
        item.title,
        item.description || '',
        Number(item.qty) || 1,
        Number(item.price) || 0,
        item.optional ? 1 : 0,
        item.selected ? 1 : 0
      ])
    };
    const json = JSON.stringify(compact);
    const bytes = new TextEncoder().encode(json);
    let binary = '';
    bytes.forEach((b) => {
      binary += String.fromCharCode(b);
    });
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function decodeProposalFromHash(hashValue) {
    try {
      const normalized = hashValue.replace(/-/g, '+').replace(/_/g, '/');
      const padded = normalized + '='.repeat((4 - (normalized.length % 4)) % 4);
      const binary = atob(padded);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
      }
      const json = new TextDecoder().decode(bytes);
      const c = JSON.parse(json);
      if (!c || !Array.isArray(c.it)) return null;

      return {
        id: 'shared',
        senderName: String(c.sn || ''),
        senderRole: String(c.sr || ''),
        senderEmail: String(c.se || ''),
        senderPhone: String(c.sp || ''),
        accent: String(c.ac || 'blue'),
        clientName: String(c.cn || ''),
        clientContact: String(c.cc || ''),
        title: String(c.t || 'Proje Teklifi'),
        proposalNumber: String(c.no || 'TKL-2026-001'),
        validUntil: String(c.vu || ''),
        currency: CURRENCIES[c.cu] ? c.cu : 'TRY',
        summary: String(c.su || ''),
        taxRate: Number(c.tx) || 0,
        discountPercent: Number(c.dc) || 0,
        deliveryTime: String(c.dt || ''),
        paymentTerms: String(c.pt || ''),
        notes: String(c.nt || ''),
        items: c.it.map((arr) => ({
          id: generateId('it'),
          title: String(arr[0] || ''),
          description: String(arr[1] || ''),
          qty: Number(arr[2]) || 1,
          price: Number(arr[3]) || 0,
          optional: Boolean(arr[4]),
          selected: Boolean(arr[5])
        }))
      };
    } catch {
      return null;
    }
  }

  function buildShareUrl(proposal) {
    const encoded = encodeProposalToHash(proposal);
    const base = `${window.location.origin}${window.location.pathname}`;
    return `${base}#teklif=${encoded}`;
  }

  // Yerel Depolama
  function loadProposals() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveProposals() {
    if (state.fromSharedLink) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.proposals));
    } catch {
      showToast('Değişiklikler yerel depolamaya kaydedilemedi.');
    }
  }

  function createProposalFromTemplate(templateId) {
    const tpl = TEMPLATES.find((t) => t.id === templateId) || TEMPLATES[0];
    const data = tpl.build();
    return {
      id: generateId('prop'),
      updatedAt: Date.now(),
      ...data
    };
  }

  // Editör Kontrolleri Başlatma
  function initStaticControls() {
    // Hazır şablon butonları
    els.templateGrid.innerHTML = '';
    TEMPLATES.forEach((tpl) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'template-btn';
      btn.innerHTML = `<strong>${tpl.label}</strong><span>${tpl.desc}</span>`;
      btn.addEventListener('click', () => applyTemplateToCurrent(tpl.id));
      els.templateGrid.appendChild(btn);
    });

    // Marka renk paleti
    els.accentPalette.innerHTML = '';
    ACCENTS.forEach((acc) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'accent-swatch';
      btn.style.backgroundColor = acc.color;
      btn.title = acc.name;
      btn.dataset.accentId = acc.id;
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-label', acc.name);
      btn.addEventListener('click', () => {
        state.proposal.accent = acc.id;
        applyAccent(acc.id);
        persistAndRenderPreview();
      });
      els.accentPalette.appendChild(btn);
    });
  }

  function renderSavedProposalsSelect() {
    els.savedProposalsSelect.innerHTML = '';
    state.proposals.forEach((p) => {
      const opt = document.createElement('option');
      opt.value = p.id;
      const fullLabel = p.clientName
        ? `${p.clientName} — ${p.title || 'Teklif'}`
        : p.title || 'Adsız Teklif';
      opt.textContent = fullLabel.length > 26 ? `${fullLabel.slice(0, 25)}…` : fullLabel;
      opt.title = fullLabel;
      els.savedProposalsSelect.appendChild(opt);
    });
    if (state.activeId) {
      els.savedProposalsSelect.value = state.activeId;
    }
    els.deleteProposalBtn.disabled = state.proposals.length <= 1;
  }

  function syncEditorFromProposal() {
    const p = state.proposal;
    els.senderName.value = p.senderName || '';
    els.senderRole.value = p.senderRole || '';
    els.senderEmail.value = p.senderEmail || '';
    els.senderPhone.value = p.senderPhone || '';
    els.clientName.value = p.clientName || '';
    els.clientContact.value = p.clientContact || '';
    els.proposalTitle.value = p.title || '';
    els.proposalNumber.value = p.proposalNumber || '';
    els.validUntil.value = p.validUntil || '';
    els.currencySelect.value = p.currency || 'TRY';
    els.proposalSummary.value = p.summary || '';
    els.taxRateSelect.value = String(p.taxRate ?? 20);
    els.discountPercent.value = String(p.discountPercent ?? 0);
    els.deliveryTime.value = p.deliveryTime || '';
    els.paymentTerms.value = p.paymentTerms || '';
    els.additionalNotes.value = p.notes || '';

    applyAccent(p.accent);
    renderItemsEditor();
    renderSavedProposalsSelect();
  }

  function renderItemsEditor() {
    els.itemsEditorList.innerHTML = '';
    state.proposal.items.forEach((item) => {
      const card = document.createElement('div');
      card.className = `item-editor-row${item.optional ? ' is-optional' : ''}`;

      const topRow = document.createElement('div');
      topRow.className = 'item-editor-top';

      const titleInput = document.createElement('input');
      titleInput.type = 'text';
      titleInput.placeholder = item.optional ? 'Opsiyonel paket adı' : 'Hizmet kalemi adı';
      titleInput.value = item.title;
      titleInput.addEventListener('input', (e) => {
        item.title = e.target.value;
        persistAndRenderPreview();
      });

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'icon-btn danger-hover';
      delBtn.title = 'Kalemi sil';
      delBtn.setAttribute('aria-label', 'Kalemi sil');
      delBtn.innerHTML = `
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>`;
      delBtn.addEventListener('click', () => {
        state.proposal.items = state.proposal.items.filter((i) => i.id !== item.id);
        renderItemsEditor();
        persistAndRenderPreview();
      });

      topRow.append(titleInput, delBtn);

      const descInput = document.createElement('input');
      descInput.type = 'text';
      descInput.className = 'item-desc-input';
      descInput.placeholder = 'Kısa kapsam açıklaması (isteğe bağlı)';
      descInput.value = item.description || '';
      descInput.addEventListener('input', (e) => {
        item.description = e.target.value;
        persistAndRenderPreview();
      });

      const bottomRow = document.createElement('div');
      bottomRow.className = 'item-editor-bottom';

      const qtyWrap = document.createElement('div');
      qtyWrap.className = 'mini-field';
      const qtyLbl = document.createElement('span');
      qtyLbl.textContent = 'Adet';
      const qtyInput = document.createElement('input');
      qtyInput.type = 'number';
      qtyInput.min = '1';
      qtyInput.step = '1';
      qtyInput.value = String(item.qty ?? 1);
      qtyInput.addEventListener('input', (e) => {
        item.qty = Math.max(1, parseInt(e.target.value, 10) || 1);
        persistAndRenderPreview();
      });
      qtyWrap.append(qtyLbl, qtyInput);

      const priceWrap = document.createElement('div');
      priceWrap.className = 'mini-field';
      const priceLbl = document.createElement('span');
      priceLbl.textContent = 'Birim';
      const priceInput = document.createElement('input');
      priceInput.type = 'number';
      priceInput.min = '0';
      priceInput.step = '50';
      priceInput.value = String(item.price ?? 0);
      priceInput.addEventListener('input', (e) => {
        item.price = Math.max(0, parseFloat(e.target.value) || 0);
        persistAndRenderPreview();
      });
      priceWrap.append(priceLbl, priceInput);

      const optLabel = document.createElement('label');
      optLabel.className = 'opt-toggle-label';
      const optCheck = document.createElement('input');
      optCheck.type = 'checkbox';
      optCheck.checked = Boolean(item.optional);
      optCheck.addEventListener('change', (e) => {
        item.optional = e.target.checked;
        item.selected = !item.optional;
        card.classList.toggle('is-optional', item.optional);
        persistAndRenderPreview();
      });
      const optText = document.createElement('span');
      optText.textContent = 'Opsiyonel';
      optLabel.append(optCheck, optText);

      bottomRow.append(qtyWrap, priceWrap, optLabel);
      card.append(topRow, descInput, bottomRow);
      els.itemsEditorList.appendChild(card);
    });
  }

  // Canlı Müşteri Belgesi Render
  function renderPreview() {
    const p = state.proposal;
    const totals = calculateTotals(p);
    const cur = p.currency || 'TRY';

    document.title = p.title ? `${p.title} — TeklifLink` : 'TeklifLink';
    applyAccent(p.accent);

    els.liveTotalPill.textContent = formatMoney(totals.grandTotal, cur);
    els.docSenderAvatar.textContent = getInitials(p.senderName || 'TL');
    els.docSenderName.textContent = p.senderName || 'Ajans / Freelancer Adı';
    els.docSenderRole.textContent = p.senderRole || 'Dijital Hizmetler';
    els.docProposalNumber.textContent = p.proposalNumber || 'TKL-2026-001';

    const daysLeft = getDaysRemaining(p.validUntil);
    if (daysLeft === null) {
      els.docValidBadge.textContent = 'Teklif Aktif';
    } else if (daysLeft < 0) {
      els.docValidBadge.textContent = 'Süresi Doldu';
    } else if (daysLeft === 0) {
      els.docValidBadge.textContent = 'Bugün Son Gün';
    } else {
      els.docValidBadge.textContent = `${daysLeft} gün geçerli`;
    }

    els.docTitle.textContent = p.title || 'Proje Teklifi';
    els.docClientName.textContent = p.clientName || 'Müşteri Firma';
    if (p.clientContact && p.clientContact.trim()) {
      els.docClientContact.textContent = p.clientContact.trim();
      els.docClientContactWrap.classList.remove('hidden');
    } else {
      els.docClientContactWrap.classList.add('hidden');
    }

    // Özet
    const summaryText = (p.summary || '').trim();
    els.docSummarySection.classList.toggle('hidden', !summaryText);
    els.docSummary.textContent = summaryText;

    // Ana Kalemler
    els.docCoreCount.textContent = `${totals.coreItems.length} kalem`;
    els.docCoreList.innerHTML = '';

    if (totals.coreItems.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'doc-item-row';
      empty.textContent = 'Henüz ana hizmet kalemi eklenmedi.';
      els.docCoreList.appendChild(empty);
    } else {
      totals.coreItems.forEach((item) => {
        const row = document.createElement('div');
        row.className = 'doc-item-row';

        const left = document.createElement('div');
        const title = document.createElement('div');
        title.className = 'doc-item-title';
        title.textContent = item.title || 'Hizmet Kalemi';
        left.appendChild(title);

        if (item.description) {
          const desc = document.createElement('p');
          desc.className = 'doc-item-desc';
          desc.textContent = item.description;
          left.appendChild(desc);
        }

        const right = document.createElement('div');
        right.className = 'doc-item-price-col';
        const lineTotal = (Number(item.qty) || 1) * (Number(item.price) || 0);
        const totalEl = document.createElement('div');
        totalEl.className = 'doc-item-total';
        totalEl.textContent = formatMoney(lineTotal, cur);
        right.appendChild(totalEl);

        if ((Number(item.qty) || 1) > 1) {
          const unitEl = document.createElement('div');
          unitEl.className = 'doc-item-unit';
          unitEl.textContent = `${item.qty} × ${formatMoney(item.price, cur)}`;
          right.appendChild(unitEl);
        }

        row.append(left, right);
        els.docCoreList.appendChild(row);
      });
    }

    // Opsiyonel Paketler
    els.docOptionalSection.classList.toggle('hidden', totals.optionalItems.length === 0);
    els.docOptionalSelectedBadge.textContent = `${totals.selectedOptionals.length} / ${totals.optionalItems.length} seçili`;
    els.docOptionalList.innerHTML = '';

    totals.optionalItems.forEach((item) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `optional-card${item.selected ? ' selected' : ''}`;
      card.setAttribute('aria-pressed', String(Boolean(item.selected)));

      const left = document.createElement('div');
      left.className = 'optional-card-left';

      const check = document.createElement('span');
      check.className = 'opt-check';
      check.innerHTML = item.selected
        ? '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>'
        : '';

      const textCol = document.createElement('div');
      const title = document.createElement('div');
      title.className = 'doc-item-title';
      title.textContent = item.title || 'Opsiyonel Paket';
      textCol.appendChild(title);

      if (item.description) {
        const desc = document.createElement('p');
        desc.className = 'doc-item-desc';
        desc.textContent = item.description;
        textCol.appendChild(desc);
      }

      left.append(check, textCol);

      const lineTotal = (Number(item.qty) || 1) * (Number(item.price) || 0);
      const pricePill = document.createElement('span');
      pricePill.className = 'opt-price-pill';
      pricePill.textContent = `+${formatMoney(lineTotal, cur)}`;

      card.append(left, pricePill);
      card.addEventListener('click', () => {
        item.selected = !item.selected;
        if (state.approval) {
          state.approval = null;
        }
        persistAndRenderPreview();
      });

      els.docOptionalList.appendChild(card);
    });

    // Koşullar & Toplamlar
    els.docDeliveryTime.textContent = p.deliveryTime || 'Belirtilmedi';
    els.docPaymentTerms.textContent = p.paymentTerms || 'Belirtilmedi';
    els.docValidDateText.textContent = formatTurkishDate(p.validUntil);

    const notesText = (p.notes || '').trim();
    els.docAdditionalNotes.classList.toggle('hidden', !notesText);
    els.docAdditionalNotes.textContent = notesText;

    els.docCoreSubtotal.textContent = formatMoney(totals.coreSubtotal, cur);

    els.docOptionalSubtotalRow.classList.toggle('hidden', totals.optionalSubtotal <= 0);
    els.docOptionalSubtotal.textContent = `+${formatMoney(totals.optionalSubtotal, cur)}`;

    els.docDiscountRow.classList.toggle('hidden', totals.discountAmount <= 0);
    els.docDiscountLabel.textContent = `İndirim (%${totals.discountPct})`;
    els.docDiscountAmount.textContent = `-${formatMoney(totals.discountAmount, cur)}`;

    els.docTaxRow.classList.toggle('hidden', totals.taxRate <= 0);
    els.docTaxLabel.textContent = `KDV (%${totals.taxRate})`;
    els.docTaxAmount.textContent = formatMoney(totals.taxAmount, cur);

    els.docGrandTotal.textContent = formatMoney(totals.grandTotal, cur);

    // Onay durumu
    renderApprovalState(totals);

    // Alt iletişim
    const contacts = [p.senderName, p.senderEmail, p.senderPhone].filter(Boolean);
    els.docFooterContact.textContent = contacts.join(' • ');
  }

  function renderApprovalState(totals) {
    const p = state.proposal;
    const cur = p.currency || 'TRY';

    if (!state.approval) {
      els.approvalFormBox.classList.remove('hidden');
      els.approvalConfirmedBox.classList.add('hidden');
      return;
    }

    els.approvalFormBox.classList.add('hidden');
    els.approvalConfirmedBox.classList.remove('hidden');

    const { approverName, approverNote, timestamp, code } = state.approval;
    els.confirmedMetaText.textContent = `${approverName} tarafından ${timestamp} tarihinde onaylandı • Onay Kodu: ${code}`;

    const optNames = totals.selectedOptionals.map((o) => o.title);
    const optSummary = optNames.length > 0 ? `Ek paketler: ${optNames.join(', ')}` : 'Ek paket seçilmedi';
    const notePart = approverNote ? ` • Not: "${approverNote}"` : '';
    els.confirmedSummaryLine.textContent = `Onaylanan Toplam: ${formatMoney(totals.grandTotal, cur)} • ${optSummary}${notePart}`;

    const confirmMessage = [
      `Merhaba ${p.senderName || ''},`,
      `"${p.title}" (${p.proposalNumber}) teklifini onaylıyorum.`,
      `Onaylayan: ${approverName}`,
      `Onaylanan Toplam: ${formatMoney(totals.grandTotal, cur)}`,
      optNames.length > 0 ? `Seçilen Ek Paketler: ${optNames.join(', ')}` : 'Ek Paket: Yok',
      approverNote ? `Not: ${approverNote}` : '',
      `Onay Kodu: ${code}`
    ]
      .filter(Boolean)
      .join('\n');

    const cleanPhone = String(p.senderPhone || '').replace(/\D/g, '');
    if (cleanPhone.length >= 10) {
      els.whatsappConfirmLink.href = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(confirmMessage)}`;
      els.whatsappConfirmLink.classList.remove('hidden');
    } else {
      els.whatsappConfirmLink.classList.add('hidden');
    }

    if (p.senderEmail && p.senderEmail.includes('@')) {
      const subject = `Teklif Onayı: ${p.title} (${p.proposalNumber})`;
      els.emailConfirmLink.href = `mailto:${encodeURIComponent(p.senderEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(confirmMessage)}`;
      els.emailConfirmLink.classList.remove('hidden');
    } else {
      els.emailConfirmLink.classList.add('hidden');
    }
  }

  function persistAndRenderPreview() {
    if (!state.fromSharedLink && state.proposal) {
      state.proposal.updatedAt = Date.now();
      saveProposals();
      renderSavedProposalsSelect();
    }
    renderPreview();
  }

  function resetApprovalInputs() {
    state.approval = null;
    els.approverName.value = '';
    els.approverNote.value = '';
    els.approvalError.classList.add('hidden');
  }

  // Şablon ve Çoklu Teklif İşlemleri
  function applyTemplateToCurrent(templateId) {
    const fresh = createProposalFromTemplate(templateId);
    fresh.id = state.proposal.id;
    const idx = state.proposals.findIndex((p) => p.id === state.proposal.id);
    if (idx !== -1) {
      state.proposals[idx] = fresh;
    }
    state.proposal = fresh;
    resetApprovalInputs();
    saveProposals();
    syncEditorFromProposal();
    renderPreview();
    showToast('Şablon uygulandı.');
  }

  function createNewProposal() {
    const nextNum = state.proposals.length + 1;
    const created = createProposalFromTemplate('web');
    created.proposalNumber = `TKL-2026-${String(nextNum).padStart(3, '0')}`;
    created.clientName = 'Yeni Müşteri';
    created.clientContact = '';
    created.title = `Yeni Proje Teklifi #${nextNum}`;
    state.proposals.unshift(created);
    state.activeId = created.id;
    state.proposal = created;
    resetApprovalInputs();
    saveProposals();
    syncEditorFromProposal();
    renderPreview();
    showToast('Yeni teklif oluşturuldu.');
  }

  function deleteCurrentProposal() {
    if (state.proposals.length <= 1) return;
    state.proposals = state.proposals.filter((p) => p.id !== state.activeId);
    state.proposal = state.proposals[0];
    state.activeId = state.proposal.id;
    resetApprovalInputs();
    saveProposals();
    syncEditorFromProposal();
    renderPreview();
    showToast('Teklif silindi.');
  }

  function addItem(isOptional) {
    state.proposal.items.push({
      id: generateId('it'),
      title: isOptional ? 'Yeni Opsiyonel Paket' : 'Yeni Hizmet Kalemi',
      description: '',
      qty: 1,
      price: isOptional ? 3000 : 5000,
      optional: isOptional,
      selected: !isOptional
    });
    renderItemsEditor();
    persistAndRenderPreview();
  }

  // Paylaşım & Görünüm Modları
  async function copyShareLink() {
    const url = buildShareUrl(state.proposal);
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        fallbackCopy(url);
      }
      showToast('Müşteri teklif linki panoya kopyalandı.');
    } catch {
      fallbackCopy(url);
      showToast('Müşteri teklif linki kopyalandı.');
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  }

  function setClientPreviewMode(enabled) {
    state.clientMode = enabled;
    document.body.classList.toggle('client-mode', enabled);
    els.previewReturnBar.classList.toggle('hidden', !enabled || state.fromSharedLink);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function setMobileView(view) {
    document.body.classList.toggle('mobile-show-editor', view === 'editor');
    document.body.classList.toggle('mobile-show-preview', view === 'preview');
    els.mobileTabs.forEach((tab) => {
      tab.classList.toggle('active', tab.dataset.view === view);
    });
  }

  function showToast(msg) {
    if (state.toastTimer) clearTimeout(state.toastTimer);
    els.toast.textContent = msg;
    els.toast.classList.remove('hidden');
    state.toastTimer = setTimeout(() => {
      els.toast.classList.add('hidden');
    }, 3000);
  }

  // Olay Dinleyicileri
  function bindEvents() {
    const fieldBindings = [
      ['senderName', 'senderName'],
      ['senderRole', 'senderRole'],
      ['senderEmail', 'senderEmail'],
      ['senderPhone', 'senderPhone'],
      ['clientName', 'clientName'],
      ['clientContact', 'clientContact'],
      ['proposalTitle', 'title'],
      ['proposalNumber', 'proposalNumber'],
      ['validUntil', 'validUntil'],
      ['currencySelect', 'currency'],
      ['proposalSummary', 'summary'],
      ['deliveryTime', 'deliveryTime'],
      ['paymentTerms', 'paymentTerms'],
      ['additionalNotes', 'notes']
    ];

    fieldBindings.forEach(([elKey, propKey]) => {
      const eventName = els[elKey].tagName === 'SELECT' ? 'change' : 'input';
      els[elKey].addEventListener(eventName, (e) => {
        state.proposal[propKey] = e.target.value;
        persistAndRenderPreview();
      });
    });

    els.taxRateSelect.addEventListener('change', (e) => {
      state.proposal.taxRate = Number(e.target.value) || 0;
      persistAndRenderPreview();
    });

    els.discountPercent.addEventListener('input', (e) => {
      state.proposal.discountPercent = Math.min(90, Math.max(0, Number(e.target.value) || 0));
      persistAndRenderPreview();
    });

    els.addCoreItemBtn.addEventListener('click', () => addItem(false));
    els.addOptionalItemBtn.addEventListener('click', () => addItem(true));

    els.savedProposalsSelect.addEventListener('change', (e) => {
      const found = state.proposals.find((p) => p.id === e.target.value);
      if (found) {
        state.activeId = found.id;
        state.proposal = found;
        resetApprovalInputs();
        syncEditorFromProposal();
        renderPreview();
      }
    });

    els.newProposalBtn.addEventListener('click', createNewProposal);
    els.deleteProposalBtn.addEventListener('click', deleteCurrentProposal);
    els.copyShareLinkBtn.addEventListener('click', copyShareLink);
    els.returnCopyLinkBtn.addEventListener('click', copyShareLink);
    els.clientPreviewBtn.addEventListener('click', () => setClientPreviewMode(true));
    els.returnToEditorBtn.addEventListener('click', () => setClientPreviewMode(false));

    const handlePrint = () => window.print();
    els.printPdfBtn.addEventListener('click', handlePrint);
    els.docPrintInlineBtn.addEventListener('click', handlePrint);
    els.confirmedPdfBtn.addEventListener('click', handlePrint);

    els.mobileTabs.forEach((tab) => {
      tab.addEventListener('click', () => setMobileView(tab.dataset.view));
    });

    // Dijital Onay Formu
    els.approvalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = els.approverName.value.trim();
      const note = els.approverNote.value.trim();

      if (!name) {
        els.approvalError.textContent = 'Onay için lütfen adınızı ve soyadınızı girin.';
        els.approvalError.classList.remove('hidden');
        els.approverName.focus();
        return;
      }

      els.approvalError.classList.add('hidden');
      const now = new Date();
      const timestamp = now.toLocaleString('tr-TR', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
      const code = `ONAY-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;

      state.approval = {
        approverName: name,
        approverNote: note,
        timestamp,
        code
      };

      renderPreview();
      showToast('Teklif dijital olarak onaylandı.');
    });

    els.resetApprovalBtn.addEventListener('click', () => {
      state.approval = null;
      renderPreview();
    });
  }

  // Başlatma
  function init() {
    initStaticControls();
    bindEvents();
    setMobileView('editor');

    // URL hash ile gelen canlı müşteri teklifi kontrolü
    const hash = window.location.hash || '';
    if (hash.startsWith('#teklif=')) {
      const decoded = decodeProposalFromHash(hash.slice('#teklif='.length));
      if (decoded) {
        state.proposal = decoded;
        state.fromSharedLink = true;
        setClientPreviewMode(true);
        renderPreview();
        return;
      }
    }

    state.proposals = loadProposals();
    const params = new URLSearchParams(window.location.search);
    const requestedTpl = params.get('template');
    const validTpl = TEMPLATES.find((t) => t.id === requestedTpl);

    if (validTpl) {
      const fresh = createProposalFromTemplate(validTpl.id);
      state.proposals.unshift(fresh);
      saveProposals();
    } else if (state.proposals.length === 0) {
      state.proposals = [createProposalFromTemplate('web')];
      saveProposals();
    }

    state.proposal = state.proposals[0];
    state.activeId = state.proposal.id;

    syncEditorFromProposal();
    renderPreview();
  }

  init();
})();
