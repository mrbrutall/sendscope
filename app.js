(() => {
  'use strict';

  const STORAGE_KEY = 'sendscope_proposals_v1';
  const LEGACY_STORAGE_KEY = 'tekliflink_proposals_v1';
  const LANG_KEY = 'sendscope_lang';
  const TOUR_KEY = 'sendscope_tour_done_v1';
  const PRO_ACCESS_KEY = 'sendscope_pro_access_v1';

  const ACCENTS = [
    { id: 'blue', name: { en: 'Indigo', tr: 'İndigo' }, color: '#4f46e5', dark: '#4338ca', soft: 'rgba(79, 70, 229, 0.11)' },
    { id: 'emerald', name: { en: 'Emerald', tr: 'Zümrüt' }, color: '#10b981', dark: '#059669', soft: 'rgba(16, 185, 129, 0.13)' },
    { id: 'orange', name: { en: 'Warm Coral', tr: 'Sıcak Mercan' }, color: '#f97316', dark: '#ea580c', soft: 'rgba(249, 115, 22, 0.12)' },
    { id: 'violet', name: { en: 'Violet', tr: 'Mürdüm Mor' }, color: '#7c3aed', dark: '#6d28d9', soft: 'rgba(124, 58, 237, 0.12)' },
    { id: 'rose', name: { en: 'Coral Rose', tr: 'Mercan Gül' }, color: '#e11d48', dark: '#be123c', soft: 'rgba(225, 29, 72, 0.11)' },
    { id: 'slate', name: { en: 'Night Slate', tr: 'Gece Arduvazı' }, color: '#0f172a', dark: '#1e293b', soft: 'rgba(15, 23, 42, 0.1)' }
  ];

  const CURRENCIES = {
    USD: { locale: 'en-US', currency: 'USD' },
    EUR: { locale: 'de-DE', currency: 'EUR' },
    TRY: { locale: 'tr-TR', currency: 'TRY' }
  };

  const UI_COPY = {
    en: {
      returnBar: { text: 'You are previewing the live page your client will see.', back: 'Back to Editor' },
      topbar: { tag: 'Interactive Proposal Studio', howItWorks: 'How It Works', clientView: 'Client View', copyLink: 'Share Proposal Link', copyShort: 'Copy Link' },
      mobile: { edit: 'Edit', preview: 'Live Preview' },
      editor: {
        templatesTitle: 'Quick Start — Load a Sample Template:',
        oneClick: '1-click fill',
        step1Title: 'Client & Project Info',
        step1Sub: 'Basic details your client sees at the top of the proposal.',
        step2Title: 'Core Packages',
        step2Sub: 'Main deliverables included in your base price.',
        step3Title: 'Optional Add-On Services',
        step3Sub: 'Extras your client can toggle on/off to watch the total update live.',
        shareReadyTitle: 'Ready to Send?',
        shareReadySub: 'Copy your live link or ready-to-send WhatsApp / Email message in one click.',
        copyLinkCta: 'Copy Proposal Link',
        copyMsgCta: 'Copy WhatsApp / Email Text',
        advancedToggle: 'Agency Brand, VAT, Terms & Payment Details (Optional)',
        clientNameHint: 'Shown as "Prepared for" in the header',
        currencyHint: 'All package prices update automatically',
        proposalTitleHint: 'The main headline your client sees on the approval screen',
        summaryHint: 'Explain the goal in 1–2 clear sentences',
        emptyCoreHint: 'No core packages yet — click below to add one.',
        emptyOptHint: 'No optional add-ons yet — add extras clients can toggle.',
        senderTitle: 'Sender & Brand',
        senderName: 'Name / Studio',
        senderRole: 'Role / Specialty',
        email: 'Email',
        phone: 'WhatsApp / Phone',
        accentColor: 'Brand Accent Color',
        clientTitle: 'Client & Proposal Details',
        clientName: 'Client / Company',
        clientContact: 'Contact Person',
        proposalTitle: 'Proposal Title',
        proposalNumber: 'Proposal #',
        validUntil: 'Valid Until',
        currency: 'Currency',
        summary: 'Project Summary & Goal',
        itemsTitle: 'Scope & Deliverables',
        itemsSub: 'Items marked Optional can be toggled live by your client',
        addCore: '+ Add Core Item',
        addOptional: '+ Add Optional Add-On',
        termsTitle: 'Pricing & Delivery Terms',
        taxRate: 'Tax / VAT',
        tax0: 'No Tax (0%)',
        tax10: '10% Tax',
        tax20: '20% VAT',
        discount: 'Discount (%)',
        delivery: 'Estimated Timeline',
        payment: 'Payment Terms',
        notes: 'Notes / Revisions',
        qtyLabel: 'Qty',
        unitLabel: 'Rate',
        optToggle: 'Optional',
        itemTitlePh: 'Deliverable title',
        optTitlePh: 'Optional add-on title',
        itemDescPh: 'Short scope description (optional)',
        newCoreTitle: 'New Deliverable',
        newOptTitle: 'New Optional Add-On',
        untitled: 'Untitled Proposal',
        newClient: 'New Client',
        newPropTitle: (n) => `New Project Proposal #${n}`,
        paymentTitle: 'Payment & Deposit',
        paymentHint: 'Optional. Shown to the client right after approval. Leave empty to keep the standard flow.',
        paymentLinkLbl: 'Payment Link (Shopier / Stripe etc.)',
        paymentLinkPh: 'https://...',
        ibanNoteLbl: 'IBAN / Payment Note',
        ibanNotePh: 'e.g. TR00 0000 0000 0000 0000 0000 00 — Account holder — Reference: proposal no.'
      },
      preview: { frameHint: 'Live Client View — Click optional add-ons to test live totals' },
      doc: {
        kicker: 'PROJECT PROPOSAL',
        preparedFor: 'Prepared for:',
        summaryTitle: 'Project Summary',
        coreTitle: 'Scope & Deliverables',
        optionalTitle: 'Optional Add-Ons',
        optionalHint: 'Select any extras you want to include — totals update automatically.',
        termsBox: 'Delivery & Terms',
        timeline: 'Timeline',
        paymentPlan: 'Payment',
        validUntil: 'Valid Until',
        investmentBox: 'Investment Summary',
        coreSubtotal: 'Core Scope',
        optSubtotal: 'Selected Add-Ons',
        discount: (pct) => `Discount (${pct}%)`,
        tax: (rate) => `Tax / VAT (${rate}%)`,
        grandTotal: 'Total Investment',
        powered: 'Prepared with SendScope',
        itemsCount: (n) => `${n} ${n === 1 ? 'item' : 'items'}`,
        selectedCount: (sel, tot) => `${sel} / ${tot} selected`,
        emptyCore: 'No core deliverables added yet.',
        notSet: 'Not specified',
        active: 'Active',
        expired: 'Expired',
        lastDay: 'Expires Today',
        daysLeft: (d) => `Valid ${d} days`,
        defaultSender: 'Your Name / Studio',
        defaultRole: 'Digital Services',
        defaultClient: 'Client Company',
        countdown: (d, h, m, s) => {
          if (d > 0) return `Ends in ${d}d ${h}h`;
          if (h > 0) return `Ends in ${h}h ${m}m`;
          return `Ends in ${m}m ${s}s`;
        }
      },
      approval: {
        title: 'Approve Proposal Digitally',
        sub: 'Confirm the selected scope and total below to kick off the project.',
        pdfBtn: 'Download PDF',
        namePh: 'Your Full Name',
        notePh: 'Kickoff note (optional)',
        submitBtn: 'Approve Proposal',
        errorName: 'Please enter your full name to approve.',
        confirmedTitle: 'Proposal Approved',
        waBtn: 'Send Confirmation on WhatsApp',
        emailBtn: 'Send via Email',
        editBtn: 'Edit Approval',
        codePrefix: 'APPR',
        confirmedMeta: (name, time, code) => `Approved by ${name} on ${time} • Verification Code: ${code}`,
        noExtras: 'No optional add-ons selected',
        extrasList: (list) => `Add-ons: ${list}`,
        summaryLine: (total, extras, note) => `Approved Total: ${total} • ${extras}${note ? ` • Note: "${note}"` : ''}`,
        confirmMsg: (p, name, total, optNames, note, code) =>
          [
            `Hi ${p.senderName || ''},`,
            `I approve the proposal "${p.title}" (${p.proposalNumber}).`,
            `Approved by: ${name}`,
            `Approved Total: ${total}`,
            optNames.length > 0 ? `Selected Add-Ons: ${optNames.join(', ')}` : 'Add-Ons: None',
            note ? `Note: ${note}` : '',
            `Verification Code: ${code}`
          ]
            .filter(Boolean)
            .join('\n'),
        emailSubject: (p) => `Proposal Approved: ${p.title} (${p.proposalNumber})`,
        expiredNotice: 'This proposal has expired. Please contact the sender for an updated quote.',
        askBtn: 'Ask a Question / Request Changes',
        askTitle: 'Write your question or change request',
        askPh: 'e.g. What does the SEO add-on include? Can we shorten delivery to 7 days?',
        askCancel: 'Cancel',
        askSendWa: 'Send on WhatsApp',
        askSendEmail: 'Send by Email',
        askErrorEmpty: 'Please write your question or change request first.',
        askNoContact: 'The sender has not added a WhatsApp number or email yet.',
        askSent: 'Message is ready — sending page opened.',
        askDemo: 'Sample quotes do not send messages. In a real proposal this opens the sender\'s WhatsApp or email.',
        askMsg: (p, name, note) =>
          [
            `Hi ${p.senderName || ''},`,
            '',
            `I have a question / change request about "${p.title}" (${p.proposalNumber}):`,
            '',
            note,
            '',
            name ? `— ${name}` : ''
          ]
            .join('\n')
            .trim(),
        askSubject: (p) => `Question about proposal: ${p.title} (${p.proposalNumber})`,
        payTitle: 'Complete your payment',
        payLinkBtn: 'Complete Payment / Send Deposit',
        payIbanTitle: 'Bank Transfer / Payment Details',
        payCopyIban: 'Copy IBAN',
        ibanCopied: 'IBAN copied.',
        noteCopied: 'Payment details copied.'
      },
      toasts: {
        tplApplied: 'Template applied.',
        created: 'New proposal created.',
        deleted: 'Proposal deleted.',
        copied: 'Client proposal link copied to clipboard.',
        copiedShort: (url) => `Short link copied: ${url}`,
        copiedMsg: 'Ready-to-send client message copied.',
        creatingLink: 'Creating short link...',
        notFound: 'Shared proposal not found.',
        approved: 'Proposal approved digitally.',
        saveErr: 'Could not save to browser storage.',
        proActivated: 'Payment received — your Founder/Pro access is now active!'
      },
      tour: {
        skip: 'Skip',
        back: 'Back',
        next: 'Next',
        done: 'Got it',
        helpTitle: 'How SendScope works',
        steps: [
          {
            target: '#editorPane',
            title: '1. Customize your scope & add-ons',
            body: 'Pick a sector template or edit your brand, services, and mark any upsells as Optional.'
          },
          {
            target: '#previewPane',
            title: '2. Test the live client experience',
            body: 'Click optional add-ons on the right to see how totals update live before sending.'
          },
          {
            target: '#copyShareLinkBtn',
            title: '3. Copy your short link & send',
            body: 'Click Copy Client Link to generate a clean short URL and send it via WhatsApp or email in one click.'
          }
        ]
      },
      shareModal: {
        title: 'Your Client Link Is Ready',
        sub: 'Copied to clipboard. Send this link directly to your client below:',
        copyBtn: 'Copy',
        openBtn: 'Open',
        sendLabel: 'Send directly with a ready message',
        waBtn: 'Send via WhatsApp',
        emailBtn: 'Send via Email',
        copyMsgBtn: 'Copy Message',
        flowTitle: 'What happens when your client opens this link?',
        steps: [
          { num: 'Step 1', text: 'Opens instantly in any browser — no signup or PDF download.' },
          { num: 'Step 2', text: 'Toggles optional add-ons and sees the updated total live.' },
          { num: 'Step 3', text: 'Approves in 1 click and sends you the signed summary.' }
        ],
        clientMsg: (p, url) =>
          `Hi ${p.clientContact || p.clientName || ''},\n\nHere is the interactive proposal for "${p.title}":\n${url}\n\nYou can review the scope, select any optional add-ons, and approve directly on the page.\n\nBest,\n${p.senderName || ''}`.trim(),
        emailSubject: (p) => `Project Proposal: ${p.title || 'SendScope'}`
      }
    },
    tr: {
      returnBar: { text: 'Şu an müşterinin göreceği canlı sayfayı inceliyorsunuz.', back: 'Editöre Dön' },
      topbar: { tag: 'İnteraktif Teklif Stüdyosu', howItWorks: 'Nasıl Çalışır?', clientView: 'Müşteri Gözüyle', copyLink: 'Teklif Linkini Oluştur / Paylaş', copyShort: 'Linki Kopyala' },
      mobile: { edit: 'Düzenle', preview: 'Canlı Önizleme' },
      editor: {
        templatesTitle: 'Hızlı Başla — Örnek Şablon Yükle:',
        oneClick: 'Tek tıkla doldur',
        step1Title: 'Müşteri & Proje Bilgisi',
        step1Sub: 'Müşterinin teklifin en üstünde göreceği temel bilgiler.',
        step2Title: 'Ana Paketler',
        step2Sub: 'Taban fiyata dahil olan ana teslimat kalemleri.',
        step3Title: 'Opsiyonel Ek Hizmetler',
        step3Sub: 'Müşterinin sonradan seçip toplam fiyatı canlı görebileceği ek kalemler.',
        shareReadyTitle: 'Göndermeye Hazır mısın?',
        shareReadySub: 'Canlı teklif linkini veya hazır WhatsApp / E-posta mesajını tek tıkla kopyala.',
        copyLinkCta: 'Teklif Linkini Kopyala',
        copyMsgCta: 'WhatsApp / E-posta Metnini Kopyala',
        advancedToggle: 'Ajans Bilgileri, KDV, Teslimat & Ödeme Detayları (İsteğe Bağlı)',
        clientNameHint: 'Teklifin üst kısmında "Hazırlanan" olarak görünür',
        currencyHint: 'Tüm paket ve toplam tutarlar bu birimde hesaplanır',
        proposalTitleHint: 'Müşterinin onay ekranında göreceği ana başlık',
        summaryHint: 'Projede neyi çözeceğini 1-2 sade cümleyle yaz',
        emptyCoreHint: 'Henüz ana paket yok — aşağıdan hemen ekleyebilirsin.',
        emptyOptHint: 'Henüz opsiyonel hizmet yok — müşterinin seçebileceği ek paketler ekle.',
        senderTitle: 'Gönderen & Marka',
        senderName: 'Ad Soyad / Ajans',
        senderRole: 'Unvan / Uzmanlık',
        email: 'E-posta',
        phone: 'WhatsApp / Telefon',
        accentColor: 'Marka Vurgu Rengi',
        clientTitle: 'Müşteri & Teklif Detayları',
        clientName: 'Müşteri / Firma Adı',
        clientContact: 'Yetkili Kişi',
        proposalTitle: 'Teklif Başlığı',
        proposalNumber: 'Teklif No',
        validUntil: 'Geçerlilik Tarihi',
        currency: 'Para Birimi',
        summary: 'Proje Özeti & Hedef',
        itemsTitle: 'Hizmet Kalemleri',
        itemsSub: 'Opsiyonel işaretlenen kalemleri müşteri canlı seçip çıkarabilir',
        addCore: '+ Ana Hizmet Ekle',
        addOptional: '+ Opsiyonel Ek Paket Ekle',
        termsTitle: 'Fiyatlandırma & Teslim Koşulları',
        taxRate: 'KDV Oranı',
        tax0: 'KDV Hariç (%0)',
        tax10: '%10 KDV',
        tax20: '%20 KDV',
        discount: 'İndirim (%)',
        delivery: 'Tahmini Teslim Süresi',
        payment: 'Ödeme Koşulu',
        notes: 'Ek Notlar / Garanti',
        qtyLabel: 'Adet',
        unitLabel: 'Birim',
        optToggle: 'Opsiyonel',
        itemTitlePh: 'Hizmet kalemi adı',
        optTitlePh: 'Opsiyonel paket adı',
        itemDescPh: 'Kısa kapsam açıklaması (isteğe bağlı)',
        newCoreTitle: 'Yeni Hizmet Kalemi',
        newOptTitle: 'Yeni Opsiyonel Paket',
        untitled: 'Adsız Teklif',
        newClient: 'Yeni Müşteri',
        newPropTitle: (n) => `Yeni Proje Teklifi #${n}`,
        paymentTitle: 'Ödeme & Kapora',
        paymentHint: 'İsteğe bağlı. Müşteri teklifi onayladıktan hemen sonra gösterilir. Boş bırakırsan standart onay akışı çalışır.',
        paymentLinkLbl: 'Ödeme Linki (Shopier/Stripe vb.)',
        paymentLinkPh: 'https://...',
        ibanNoteLbl: 'IBAN / Ödeme Notu',
        ibanNotePh: 'Örn: TR00 0000 0000 0000 0000 0000 00 — Hesap sahibi — Açıklama: Teklif No'
      },
      preview: { frameHint: 'Canlı Müşteri Görünümü — Opsiyonel paketlere tıklayarak toplamı test edin' },
      doc: {
        kicker: 'HAZIRLANAN PROJE TEKLİFİ',
        preparedFor: 'Hazırlanan:',
        summaryTitle: 'Proje Özeti',
        coreTitle: 'Proje Kapsamı ve Hizmetler',
        optionalTitle: 'Opsiyonel Ek Paketler',
        optionalHint: 'İhtiyacınıza göre eklemek istediğiniz paketleri seçin; toplam anında güncellenir.',
        termsBox: 'Teslim ve Ödeme Koşulları',
        timeline: 'Teslim Süresi',
        paymentPlan: 'Ödeme Planı',
        validUntil: 'Geçerlilik',
        investmentBox: 'Yatırım Özeti',
        coreSubtotal: 'Ana Kapsam',
        optSubtotal: 'Seçilen Ek Paketler',
        discount: (pct) => `İndirim (%${pct})`,
        tax: (rate) => `KDV (%${rate})`,
        grandTotal: 'Genel Toplam',
        powered: 'SendScope ile hazırlandı',
        itemsCount: (n) => `${n} kalem`,
        selectedCount: (sel, tot) => `${sel} / ${tot} seçili`,
        emptyCore: 'Henüz ana hizmet kalemi eklenmedi.',
        notSet: 'Belirtilmedi',
        active: 'Teklif Aktif',
        expired: 'Süresi Doldu',
        lastDay: 'Bugün Son Gün',
        daysLeft: (d) => `${d} gün geçerli`,
        defaultSender: 'Ajans / Freelancer Adı',
        defaultRole: 'Dijital Hizmetler',
        defaultClient: 'Müşteri Firma',
        countdown: (d, h, m, s) => {
          if (d > 0) return `Son ${d} gün ${h} saat`;
          if (h > 0) return `Son ${h} saat ${m} dk`;
          return `Son ${m} dk ${s} sn`;
        }
      },
      approval: {
        title: 'Teklifi Dijital Olarak Onayla',
        sub: 'Seçtiğiniz kapsam ve toplam tutar üzerinden projeyi başlatmak için onay verin.',
        pdfBtn: 'PDF İndir',
        namePh: 'Adınız Soyadınız',
        notePh: 'Başlangıç notu (isteğe bağlı)',
        submitBtn: 'Teklifi Onayla',
        errorName: 'Onay için lütfen adınızı ve soyadınızı girin.',
        confirmedTitle: 'Teklif Onaylandı',
        waBtn: "WhatsApp'tan Onayı Bildir",
        emailBtn: 'E-posta ile Gönder',
        editBtn: 'Onayı Düzenle',
        codePrefix: 'ONAY',
        confirmedMeta: (name, time, code) => `${name} tarafından ${time} tarihinde onaylandı • Onay Kodu: ${code}`,
        noExtras: 'Ek paket seçilmedi',
        extrasList: (list) => `Ek paketler: ${list}`,
        summaryLine: (total, extras, note) => `Onaylanan Toplam: ${total} • ${extras}${note ? ` • Not: "${note}"` : ''}`,
        confirmMsg: (p, name, total, optNames, note, code) =>
          [
            `Merhaba ${p.senderName || ''},`,
            `"${p.title}" (${p.proposalNumber}) teklifini onaylıyorum.`,
            `Onaylayan: ${name}`,
            `Onaylanan Toplam: ${total}`,
            optNames.length > 0 ? `Seçilen Ek Paketler: ${optNames.join(', ')}` : 'Ek Paket: Yok',
            note ? `Not: ${note}` : '',
            `Onay Kodu: ${code}`
          ]
            .filter(Boolean)
            .join('\n'),
        emailSubject: (p) => `Teklif Onayı: ${p.title} (${p.proposalNumber})`,
        expiredNotice: 'Bu teklifin geçerlilik süresi doldu. Güncel teklif için lütfen gönderenle iletişime geçin.',
        askBtn: 'Soru Sor / Revize İste',
        askTitle: 'Sorunu veya revize talebini yaz',
        askPh: 'Örn: SEO paketine neler dahil? Teslim süresini 7 güne indirebilir miyiz?',
        askCancel: 'Vazgeç',
        askSendWa: 'WhatsApp ile Gönder',
        askSendEmail: 'E-posta ile Gönder',
        askErrorEmpty: 'Lütfen önce sorunuzu veya revize notunuzu yazın.',
        askNoContact: 'Gönderen henüz WhatsApp numarası veya e-posta eklememiş.',
        askSent: 'Mesaj hazır — gönderim sayfası açıldı.',
        askDemo: 'Örnek tekliflerden mesaj gönderilmez. Gerçek teklifte bu buton teklif sahibinin WhatsApp\'ını veya e-postasını açar.',
        askMsg: (p, name, note) =>
          [
            `Merhaba ${p.senderName || ''},`,
            '',
            `"${p.title}" (${p.proposalNumber}) teklifiyle ilgili sorum / revize talebim var:`,
            '',
            note,
            '',
            name ? `— ${name}` : ''
          ]
            .join('\n')
            .trim(),
        askSubject: (p) => `Teklif hakkında soru: ${p.title} (${p.proposalNumber})`,
        payTitle: 'Ödemeyi Tamamla',
        payLinkBtn: 'Ödemeyi Tamamla / Kapora Gönder',
        payIbanTitle: 'IBAN / Ödeme Bilgileri',
        payCopyIban: 'IBAN Kopyala',
        ibanCopied: 'IBAN kopyalandı.',
        noteCopied: 'Ödeme bilgileri kopyalandı.'
      },
      toasts: {
        tplApplied: 'Şablon uygulandı.',
        created: 'Yeni teklif oluşturuldu.',
        deleted: 'Teklif silindi.',
        copied: 'Müşteri teklif linki panoya kopyalandı.',
        copiedShort: (url) => `Kısa link kopyalandı: ${url}`,
        copiedMsg: 'Müşteriye göndereceğin hazır mesaj kopyalandı.',
        creatingLink: 'Kısa link oluşturuluyor...',
        notFound: 'Paylaşılan teklif bulunamadı.',
        approved: 'Teklif dijital olarak onaylandı.',
        saveErr: 'Değişiklikler yerel depolamaya kaydedilemedi.',
        proActivated: 'Ödemeniz alındı, Kurucu/Pro erişiminiz aktif edildi!'
      },
      tour: {
        skip: 'Atla',
        back: 'Geri',
        next: 'İleri',
        done: 'Anladım',
        helpTitle: 'Nasıl çalışır? (3 adımlı rehber)',
        steps: [
          {
            target: '#editorPane',
            title: '1. Teklifini ve ek paketlerini düzenle',
            body: 'Hazır şablonlardan birini seç, kendi marka bilgilerini yaz ve ek satış yapmak istediğin kalemleri Opsiyonel işaretle.'
          },
          {
            target: '#previewPane',
            title: '2. Müşterinin gözüyle canlı test et',
            body: 'Sağdaki önizlemede opsiyonel paketlere tıkla; toplam tutarın ve KDV’nin anında nasıl güncellendiğini gör.'
          },
          {
            target: '#copyShareLinkBtn',
            title: '3. Kısa linki al ve müşterine gönder',
            body: 'Müşteri Linkini Kopyala’ya bastığında kısa linkin oluşur; tek tıkla WhatsApp veya e-posta üzerinden müşterine yollarsın.'
          }
        ]
      },
      shareModal: {
        title: 'Müşteri Teklif Linkin Hazır',
        sub: 'Link panoya kopyalandı. Şimdi aşağıdaki kanallardan doğrudan müşterine gönder:',
        copyBtn: 'Kopyala',
        openBtn: 'Aç',
        sendLabel: 'Hazır mesajla tek tıkla gönder',
        waBtn: 'WhatsApp ile Gönder',
        emailBtn: 'E-posta ile Gönder',
        copyMsgBtn: 'Mesajı Kopyala',
        flowTitle: 'Müşterin bu linke tıkladığında ne olacak?',
        steps: [
          { num: '1. Adım', text: 'Hesap açmadan ve PDF indirmeden temiz teklif sayfanı açar.' },
          { num: '2. Adım', text: 'İstediği opsiyonel ek paketleri seçer, güncel tutarı anında görür.' },
          { num: '3. Adım', text: 'Tek tıkla onaylar; onay kodu ve seçimleri WhatsApp/e-postana gelir.' }
        ],
        clientMsg: (p, url) =>
          `Merhaba ${p.clientContact || p.clientName || ''},\n\n"${p.title}" için hazırladığımız interaktif teklif linki aşağıdadır:\n${url}\n\nSayfa üzerinden kapsamı inceleyebilir, opsiyonel ek paketleri seçerek tek tıkla onay verebilirsiniz.\n\nİyi çalışmalar,\n${p.senderName || ''}`.trim(),
        emailSubject: (p) => `Proje Teklifi: ${p.title || 'SendScope'}`
      }
    }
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

  const TEMPLATES_BY_LANG = {
    en: [
      {
        id: 'web',
        label: 'Web Design Package',
        desc: 'Marketing site + conversion sprint',
        build: () => ({
          lang: 'en',
          senderName: 'Studio Nova',
          senderRole: 'Web Design & Digital Product Studio',
          senderEmail: 'hello@studionova.co',
          senderPhone: '14155550192',
          accent: 'blue',
          clientName: 'North Coffee Roasters',
          clientContact: 'Hannah Carter',
          title: 'Marketing Website Redesign & Conversion Sprint',
          proposalNumber: 'SCP-2026-001',
          validUntil: getFutureDateString(14),
          currency: 'USD',
          summary:
            'We will redesign your marketing site with a mobile-first layout, faster page loads, and clear product storytelling so visitors understand your offer in 3 seconds and convert directly.',
          taxRate: 0,
          discountPercent: 0,
          deliveryTime: '10 business days',
          paymentTerms: '50% upfront, 50% upon launch',
          notes: 'Includes 2 rounds of design revisions and 14 days of post-launch support.',
          items: [
            { id: generateId('it'), title: 'Custom UI/UX Design & Responsive System', description: 'Homepage, product showcase, about, and conversion-focused contact flows', qty: 1, price: 1600, optional: false, selected: true },
            { id: generateId('it'), title: 'Frontend Engineering & Speed Optimization', description: 'Clean responsive build, Core Web Vitals tuning, and live deployment', qty: 1, price: 1200, optional: false, selected: true },
            { id: generateId('it'), title: 'Technical SEO & Analytics Setup', description: 'Metadata, sitemap, OpenGraph tags, and conversion event tracking', qty: 1, price: 450, optional: true, selected: false },
            { id: generateId('it'), title: 'Multi-Language Support (EN / DE)', description: 'Seamless language switcher and localized page structure', qty: 1, price: 600, optional: true, selected: false },
            { id: generateId('it'), title: '5-Day Express Delivery', description: 'Priority production slot to cut turnaround time in half', qty: 1, price: 500, optional: true, selected: false }
          ]
        })
      },
      {
        id: 'social',
        label: 'Social Media Management',
        desc: 'Monthly content, Reels & ads',
        build: () => ({
          lang: 'en',
          senderName: 'Pixel & Growth',
          senderRole: 'Social Media & Performance Studio',
          senderEmail: 'team@pixelgrowth.co',
          senderPhone: '14155550192',
          accent: 'rose',
          clientName: 'Vela Pilates Club',
          clientContact: 'Claire Bennett',
          title: 'Monthly Instagram Content & Growth Retainer',
          proposalNumber: 'SCP-2026-014',
          validUntil: getFutureDateString(10),
          currency: 'USD',
          summary:
            'Turn your Instagram presence into a consistent local client acquisition engine with planned visual storytelling, short-form Reels, and monthly conversion reporting.',
          taxRate: 0,
          discountPercent: 0,
          deliveryTime: 'Monthly retainer',
          paymentTerms: 'Billed on the 1st of each month',
          notes: 'Content calendar is shared 5 days before each month for quick approval.',
          items: [
            { id: generateId('it'), title: '12 Branded Posts & Carousel Designs', description: 'On-brand educational, testimonial, and offer posts', qty: 1, price: 950, optional: false, selected: true },
            { id: generateId('it'), title: '6 Short-Form Reels Edits', description: 'Dynamic pacing, captions, hooks, and custom cover frames', qty: 1, price: 750, optional: false, selected: true },
            { id: generateId('it'), title: 'Meta Paid Ads Management', description: 'Campaign setup, audience testing, and weekly optimization (ad spend separate)', qty: 1, price: 650, optional: true, selected: false },
            { id: generateId('it'), title: 'Half-Day On-Site Content Shoot', description: '4 hours of studio photo & video capture with full raw archive', qty: 1, price: 550, optional: true, selected: false }
          ]
        })
      },
      {
        id: 'brand',
        label: 'Brand Identity & Logo',
        desc: 'Logo system, guide & kit',
        build: () => ({
          lang: 'en',
          senderName: 'Mert Kaya Design',
          senderRole: 'Brand & Visual Identity Designer',
          senderEmail: 'mert@mertkayadesign.com',
          senderPhone: '14155550192',
          accent: 'emerald',
          clientName: 'Luma Botanicals',
          clientContact: 'Emma Ross',
          title: 'Complete Brand Identity & Logo System',
          proposalNumber: 'SCP-2026-022',
          validUntil: getFutureDateString(14),
          currency: 'USD',
          summary:
            'A distinctive, timeless brand identity engineered to stand out across digital channels and print packaging without losing clarity.',
          taxRate: 0,
          discountPercent: 0,
          deliveryTime: '7 business days',
          paymentTerms: '50% deposit, 50% before final files',
          notes: 'Full vector source files (SVG, AI, PDF, PNG) included upon final sign-off.',
          items: [
            { id: generateId('it'), title: 'Logo Design (3 Original Concepts)', description: 'Primary mark, icon lockup, and light/dark usage variations', qty: 1, price: 1400, optional: false, selected: true },
            { id: generateId('it'), title: 'Color & Typography Brand Guide', description: 'Digital/print color specs and type hierarchy PDF handbook', qty: 1, price: 550, optional: false, selected: true },
            { id: generateId('it'), title: 'Social Media Template Kit (10 Figma/Canva Templates)', description: 'Editable post and story layouts for your team', qty: 1, price: 400, optional: true, selected: false },
            { id: generateId('it'), title: 'Packaging & Label Design (3 SKUs)', description: 'Print-ready dieline packaging files', qty: 1, price: 850, optional: true, selected: false }
          ]
        })
      },
      {
        id: 'video',
        label: 'Video Editing',
        desc: 'Reels / Shorts editing pack',
        build: () => ({
          lang: 'en',
          senderName: 'FrameCut Studio',
          senderRole: 'Short-Form Video & Motion Editor',
          senderEmail: 'hello@framecut.co',
          senderPhone: '14155550192',
          accent: 'violet',
          clientName: 'Atlas Academy',
          clientContact: 'Daniel Brooks',
          title: 'Monthly Short-Form Video Editing Package',
          proposalNumber: 'SCP-2026-031',
          validUntil: getFutureDateString(14),
          currency: 'USD',
          summary:
            'Retention-focused short-form editing with crisp pacing, animated subtitles, sound design, and color polish built for Reels, Shorts, and TikTok.',
          taxRate: 0,
          discountPercent: 0,
          deliveryTime: '48 hours per video',
          paymentTerms: 'Upfront at start of monthly cycle',
          notes: 'Includes 2 revision rounds per video.',
          items: [
            { id: generateId('it'), title: 'Vertical Short-Form Video Edit (up to 60s)', description: 'Pacing, sound cleanup, music sync, and kinetic subtitles', qty: 8, price: 140, optional: false, selected: true },
            { id: generateId('it'), title: 'Custom Thumbnail Pack (8 Covers)', description: 'High-CTR cover visuals aligned with your channel style', qty: 1, price: 240, optional: true, selected: false },
            { id: generateId('it'), title: '24-Hour Priority Turnaround', description: 'Next-day delivery for time-sensitive campaign clips', qty: 1, price: 320, optional: true, selected: false }
          ]
        })
      }
    ],
    tr: [
      {
        id: 'web',
        label: 'Web Tasarım Paketi',
        desc: 'Kurumsal site + dönüşüm paketi',
        build: () => ({
          lang: 'tr',
          senderName: 'Studio Nova',
          senderRole: 'Web Tasarım & Dijital Ürün Stüdyosu',
          senderEmail: 'merhaba@studionova.co',
          senderPhone: '905551234567',
          accent: 'blue',
          clientName: 'Kuzey Kahve Kavurucuları',
          clientContact: 'Selin Yılmaz',
          title: 'Kurumsal Web Sitesi & Online Sipariş Yenilemesi',
          proposalNumber: 'SCP-2026-001',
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
            { id: generateId('it'), title: 'Özel UI/UX Tasarım & Mobil Uyumlu Arayüz', description: 'Ana sayfa, ürün vitrini, hakkımızda ve iletişim sayfalarının sıfırdan tasarımı', qty: 1, price: 18500, optional: false, selected: true },
            { id: generateId('it'), title: 'Frontend Geliştirme & Performans Optimizasyonu', description: 'Hızlı açılış, temiz kod yapısı ve canlı domain yayını', qty: 1, price: 14000, optional: false, selected: true },
            { id: generateId('it'), title: 'Temel SEO & Google Analytics Kurulumu', description: 'Meta etiketleri, site haritası ve dönüşüm ölçüm bağlantıları', qty: 1, price: 4500, optional: true, selected: false },
            { id: generateId('it'), title: 'İngilizce Dil Desteği (Çoklu Dil)', description: 'Tüm sayfalar için TR / EN dil geçiş altyapısı', qty: 1, price: 6000, optional: true, selected: false },
            { id: generateId('it'), title: 'Öncelikli Ekspres Teslimat (5 İş Günü)', description: 'Projenin öncelikli takvime alınarak yarı sürede teslimi', qty: 1, price: 5500, optional: true, selected: false }
          ]
        })
      },
      {
        id: 'social',
        label: 'Sosyal Medya Yönetimi',
        desc: 'Aylık içerik, Reels & reklam',
        build: () => ({
          lang: 'tr',
          senderName: 'Piksel & Strateji',
          senderRole: 'Sosyal Medya & Performans Ajansı',
          senderEmail: 'iletisim@pikselstrateji.com',
          senderPhone: '905551234567',
          accent: 'rose',
          clientName: 'Vela Pilates Studio',
          clientContact: 'Deniz Arslan',
          title: 'Aylık Instagram İçerik ve Büyüme Yönetimi',
          proposalNumber: 'SCP-2026-014',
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
            { id: generateId('it'), title: '12 Özgün Gönderi & Story Tasarımı', description: 'Marka renklerine uyumlu carousel, duyuru ve bilgilendirici içerikler', qty: 1, price: 12000, optional: false, selected: true },
            { id: generateId('it'), title: '6 Adet Reels Video Kurgusu', description: 'Trend ses, dinamik altyazı ve kapak görseli dahil kurgu', qty: 1, price: 9000, optional: false, selected: true },
            { id: generateId('it'), title: 'Meta (Instagram/Facebook) Reklam Yönetimi', description: 'Hedef kitle kurulumu, A/B testi ve haftalık optimizasyon (reklam bütçesi hariç)', qty: 1, price: 7500, optional: true, selected: false },
            { id: generateId('it'), title: 'Yerinde Aylık Fotoğraf & Video Çekimi (Yarım Gün)', description: 'Stüdyoda 4 saatlik profesyonel çekim ve ham arşiv teslimi', qty: 1, price: 6500, optional: true, selected: false }
          ]
        })
      },
      {
        id: 'brand',
        label: 'Kurumsal Kimlik & Logo',
        desc: 'Logo, rehber & kurumsal kit',
        build: () => ({
          lang: 'tr',
          senderName: 'Mert Kaya Design',
          senderRole: 'Marka & Görsel Kimlik Tasarımcısı',
          senderEmail: 'mert@mertkayadesign.com',
          senderPhone: '905551234567',
          accent: 'emerald',
          clientName: 'Luma Doğal Kozmetik',
          clientContact: 'Ece Demir',
          title: 'Baştan Sona Marka Kimliği ve Logo Tasarımı',
          proposalNumber: 'SCP-2026-022',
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
            { id: generateId('it'), title: 'Logo Tasarımı (3 Özgün Konsept)', description: 'Ana logo, ikon varyasyonu ve açık/koyu zemin kullanımları', qty: 1, price: 15000, optional: false, selected: true },
            { id: generateId('it'), title: 'Marka Renk & Tipografi Rehberi', description: 'Web ve baskı renk kodları, yazı tipi hiyerarşisi PDF kılavuzu', qty: 1, price: 6000, optional: false, selected: true },
            { id: generateId('it'), title: 'Sosyal Medya Şablon Kiti (10 Figma/Canva Şablonu)', description: 'Ekibinizin kolayca düzenleyebileceği hazır paylaşım şablonları', qty: 1, price: 4500, optional: true, selected: false },
            { id: generateId('it'), title: 'Ürün Ambalaj / Etiket Tasarımı (3 SKU)', description: 'Baskıya hazır bıçak izli kutu ve şişe etiket tasarımları', qty: 1, price: 8500, optional: true, selected: false }
          ]
        })
      },
      {
        id: 'video',
        label: 'Video Kurgu & Prodüksiyon',
        desc: 'YouTube / Reels kurgu paketi',
        build: () => ({
          lang: 'tr',
          senderName: 'FrameCut Studio',
          senderRole: 'Video Kurgu & Motion Design',
          senderEmail: 'hello@framecut.co',
          senderPhone: '905551234567',
          accent: 'violet',
          clientName: 'Atlas Akademi',
          clientContact: 'Burak Şahin',
          title: 'Aylık Kısa Video (Reels / Shorts) Kurgu Paketi',
          proposalNumber: 'SCP-2026-031',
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
            { id: generateId('it'), title: 'Kısa Dikey Video Kurgusu (60 sn’ye kadar)', description: 'Kurgu, ritim, ses temizleme, müzik ve dinamik Türkçe altyazı', qty: 8, price: 1500, optional: false, selected: true },
            { id: generateId('it'), title: 'Özel Kapak (Thumbnail) Tasarımı', description: 'Tıklanma oranını artıran 8 adet video kapak görseli', qty: 1, price: 2800, optional: true, selected: false },
            { id: generateId('it'), title: '24 Saat Ekspres Teslimat Opsiyonu', description: 'Acil kampanya videoları için ertesi gün teslim önceliği', qty: 1, price: 3500, optional: true, selected: false }
          ]
        })
      }
    ]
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

  const state = {
    lang: detectInitialLang(),
    proposals: [],
    activeId: null,
    proposal: null,
    clientMode: false,
    fromSharedLink: false,
    approval: null,
    toastTimer: null
  };

  const els = {
    proActivationBanner: document.getElementById('proActivationBanner'),
    proActivationText: document.getElementById('proActivationText'),
    closeProActivationBanner: document.getElementById('closeProActivationBanner'),
    brandHomeLink: document.getElementById('brandHomeLink'),
    demoContextBar: document.getElementById('demoContextBar'),
    demoContextBadge: document.getElementById('demoContextBadge'),
    demoContextText: document.getElementById('demoContextText'),
    demoContextCta: document.getElementById('demoContextCta'),
    langBtns: document.querySelectorAll('.lang-btn'),
    previewReturnBar: document.getElementById('previewReturnBar'),
    returnCopyLinkBtn: document.getElementById('returnCopyLinkBtn'),
    returnToEditorBtn: document.getElementById('returnToEditorBtn'),

    savedProposalsSelect: document.getElementById('savedProposalsSelect'),
    newProposalBtn: document.getElementById('newProposalBtn'),
    deleteProposalBtn: document.getElementById('deleteProposalBtn'),
    clientPreviewBtn: document.getElementById('clientPreviewBtn'),
    replayTourBtn: document.getElementById('replayTourBtn'),
    printPdfBtn: document.getElementById('printPdfBtn'),
    copyShareLinkBtn: document.getElementById('copyShareLinkBtn'),
    tourCard: document.getElementById('tourCard'),
    tourProgressBar: document.getElementById('tourProgressBar'),
    tourVisualStage: document.getElementById('tourVisualStage'),
    tourContentWrap: document.getElementById('tourContentWrap'),
    tourStepBadge: document.getElementById('tourStepBadge'),
    tourSkipBtn: document.getElementById('tourSkipBtn'),
    tourTitle: document.getElementById('tourTitle'),
    tourBody: document.getElementById('tourBody'),
    tourDots: document.getElementById('tourDots'),
    tourPrevBtn: document.getElementById('tourPrevBtn'),
    tourNextBtn: document.getElementById('tourNextBtn'),
    shareModal: document.getElementById('shareModal'),
    shareModalTitle: document.getElementById('shareModalTitle'),
    shareModalSub: document.getElementById('shareModalSub'),
    closeShareModalBtn: document.getElementById('closeShareModalBtn'),
    shareUrlInput: document.getElementById('shareUrlInput'),
    shareCopyUrlBtn: document.getElementById('shareCopyUrlBtn'),
    shareOpenUrlBtn: document.getElementById('shareOpenUrlBtn'),
    shareSendLabel: document.getElementById('shareSendLabel'),
    shareWaBtn: document.getElementById('shareWaBtn'),
    shareEmailBtn: document.getElementById('shareEmailBtn'),
    shareCopyMsgBtn: document.getElementById('shareCopyMsgBtn'),
    shareFlowTitle: document.getElementById('shareFlowTitle'),
    shareFlowSteps: document.getElementById('shareFlowSteps'),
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

    coreItemsList: document.getElementById('coreItemsList'),
    optionalItemsList: document.getElementById('optionalItemsList'),
    addCoreItemBtn: document.getElementById('addCoreItemBtn'),
    addOptionalItemBtn: document.getElementById('addOptionalItemBtn'),
    editorCopyLinkBtn: document.getElementById('editorCopyLinkBtn'),
    editorCopyMessageBtn: document.getElementById('editorCopyMessageBtn'),

    taxRateSelect: document.getElementById('taxRateSelect'),
    discountPercent: document.getElementById('discountPercent'),
    deliveryTime: document.getElementById('deliveryTime'),
    paymentTerms: document.getElementById('paymentTerms'),
    additionalNotes: document.getElementById('additionalNotes'),
    paymentLink: document.getElementById('paymentLink'),
    ibanNote: document.getElementById('ibanNote'),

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
    expiredNotice: document.getElementById('expiredNotice'),
    askToggleBtn: document.getElementById('askToggleBtn'),
    askBox: document.getElementById('askBox'),
    askNote: document.getElementById('askNote'),
    askError: document.getElementById('askError'),
    askSendBtn: document.getElementById('askSendBtn'),
    askCancelBtn: document.getElementById('askCancelBtn'),
    paymentBox: document.getElementById('paymentBox'),
    payLinkBtn: document.getElementById('payLinkBtn'),
    payIbanWrap: document.getElementById('payIbanWrap'),
    payIbanText: document.getElementById('payIbanText'),
    payIbanCopyBtn: document.getElementById('payIbanCopyBtn'),
    approvalError: document.getElementById('approvalError'),
    approveProposalBtn: document.getElementById('approveProposalBtn'),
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

  function getNested(obj, path) {
    return path.split('.').reduce((acc, k) => (acc ? acc[k] : undefined), obj);
  }

  function t() {
    return UI_COPY[state.lang] || UI_COPY.en;
  }

  function formatMoney(amount, currencyCode = 'USD') {
    const cfg = CURRENCIES[currencyCode] || CURRENCIES.USD;
    return new Intl.NumberFormat(cfg.locale, {
      style: 'currency',
      currency: cfg.currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount || 0);
  }

  function formatDisplayDate(dateStr) {
    if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return t().doc.notSet;
    const [y, m, d] = dateStr.split('-').map(Number);
    const dateObj = new Date(y, m - 1, d);
    return dateObj.toLocaleDateString(state.lang === 'tr' ? 'tr-TR' : 'en-US', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  }

  // ----- Validity countdown -----
  function getExpiryTs(p) {
    if (p.validUntil && /^\d{4}-\d{2}-\d{2}$/.test(p.validUntil)) {
      const [y, m, d] = p.validUntil.split('-').map(Number);
      return new Date(y, m - 1, d, 23, 59, 59).getTime();
    }
    const base = Number(p.createdAt);
    if (base > 0) {
      const days = Number(p.validDays) > 0 ? Number(p.validDays) : 14;
      return base + days * 86400000;
    }
    return null;
  }

  function getCountdownParts(expiryTs) {
    const diff = expiryTs - Date.now();
    if (diff <= 0) return null;
    const total = Math.floor(diff / 1000);
    return {
      d: Math.floor(total / 86400),
      h: Math.floor((total % 86400) / 3600),
      m: Math.floor((total % 3600) / 60),
      s: total % 60,
      ms: diff
    };
  }

  function updateValidityBadge() {
    const p = state.proposal;
    if (!p || !els.docValidBadge) return;
    const doc = t().doc;
    const badge = els.docValidBadge;
    badge.classList.remove('is-urgent', 'is-expired');

    const expiry = getExpiryTs(p);
    let expired = false;
    if (expiry === null) {
      badge.textContent = doc.active;
    } else {
      const parts = getCountdownParts(expiry);
      if (!parts) {
        expired = true;
        badge.textContent = doc.expired;
        badge.classList.add('is-expired');
      } else {
        badge.textContent = doc.countdown(parts.d, parts.h, parts.m, parts.s);
        if (parts.ms < 48 * 3600 * 1000) badge.classList.add('is-urgent');
      }
    }

    if (els.expiredNotice) {
      els.expiredNotice.textContent = t().approval.expiredNotice;
      els.expiredNotice.classList.toggle('hidden', !expired);
    }
    if (els.approveProposalBtn) {
      els.approveProposalBtn.disabled = expired && state.fromSharedLink && !state.isDemo;
    }
  }

  // ----- Payment box (after approval) -----
  function normalizePaymentUrl(raw) {
    const v = String(raw || '').trim();
    if (!v) return '';
    const withScheme = /^[a-z][a-z0-9+.-]*:/i.test(v) ? v : `https://${v}`;
    try {
      const u = new URL(withScheme);
      return u.protocol === 'https:' || u.protocol === 'http:' ? u.href : '';
    } catch {
      return '';
    }
  }

  function extractIban(text) {
    const m = String(text || '').match(/\b[A-Z]{2}\d{2}(?: ?[A-Z0-9]{2,4}){3,8}\b/i);
    return m ? m[0].replace(/\s+/g, '').toUpperCase() : '';
  }

  function renderPaymentBox() {
    if (!els.paymentBox) return;
    const p = state.proposal;
    const link = normalizePaymentUrl(p.paymentLink);
    const note = String(p.ibanNote || '').trim();
    const show = Boolean(state.approval) && Boolean(link || note);
    els.paymentBox.classList.toggle('hidden', !show);
    if (!show) return;

    els.payLinkBtn.classList.toggle('hidden', !link);
    if (link) els.payLinkBtn.href = link;
    els.payIbanWrap.classList.toggle('hidden', !note);
    els.payIbanText.textContent = note;
  }

  // ----- Ask a question / request changes -----
  function refreshAskSendLabel() {
    if (!els.askSendBtn) return;
    const p = state.proposal;
    const copy = t().approval;
    const hasPhone = String(p.senderPhone || '').replace(/\D/g, '').length >= 10;
    const hasEmail = Boolean(p.senderEmail && p.senderEmail.includes('@'));
    els.askSendBtn.textContent = !hasPhone && hasEmail ? copy.askSendEmail : copy.askSendWa;
  }

  function toggleAskBox(force) {
    if (!els.askBox) return;
    const open = typeof force === 'boolean' ? force : els.askBox.classList.contains('hidden');
    els.askBox.classList.toggle('hidden', !open);
    els.askToggleBtn.setAttribute('aria-expanded', String(open));
    if (open) setTimeout(() => els.askNote.focus(), 20);
  }

  function sendAskMessage() {
    const copy = t().approval;
    const p = state.proposal;
    const note = els.askNote.value.trim();
    if (!note) {
      els.askError.textContent = copy.askErrorEmpty;
      els.askError.classList.remove('hidden');
      els.askNote.focus();
      return;
    }
    els.askError.classList.add('hidden');

    if (state.isDemo) {
      showToast(copy.askDemo);
      return;
    }

    const asker = els.approverName.value.trim() || p.clientContact || p.clientName || '';
    const msg = copy.askMsg(p, asker, note);
    const cleanPhone = String(p.senderPhone || '').replace(/\D/g, '');

    if (cleanPhone.length >= 10) {
      window.open(`https://wa.me/${cleanPhone}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
      showToast(copy.askSent);
    } else if (p.senderEmail && p.senderEmail.includes('@')) {
      window.location.href = `mailto:${encodeURIComponent(p.senderEmail)}?subject=${encodeURIComponent(copy.askSubject(p))}&body=${encodeURIComponent(msg)}`;
      showToast(copy.askSent);
    } else {
      showToast(copy.askNoContact);
    }
  }

  function getInitials(name) {
    const parts = (name || 'SS').trim().split(/\s+/).filter(Boolean);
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

  // Zero-Server Share Encoding (#scope=..., also reads legacy #teklif=...)
  function encodeProposalToHash(proposal) {
    const compact = {
      lg: state.lang,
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
      pl: proposal.paymentLink || '',
      ib: proposal.ibanNote || '',
      ca: Number(proposal.createdAt) || Number(proposal.updatedAt) || Date.now(),
      vd: Number(proposal.validDays) || 0,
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
        lang: c.lg === 'tr' || c.lg === 'en' ? c.lg : c.cu === 'TRY' ? 'tr' : 'en',
        senderName: String(c.sn || ''),
        senderRole: String(c.sr || ''),
        senderEmail: String(c.se || ''),
        senderPhone: String(c.sp || ''),
        accent: String(c.ac || 'blue'),
        clientName: String(c.cn || ''),
        clientContact: String(c.cc || ''),
        title: String(c.t || 'Project Proposal'),
        proposalNumber: String(c.no || 'SCP-2026-001'),
        validUntil: String(c.vu || ''),
        currency: CURRENCIES[c.cu] ? c.cu : 'USD',
        summary: String(c.su || ''),
        taxRate: Number(c.tx) || 0,
        discountPercent: Number(c.dc) || 0,
        deliveryTime: String(c.dt || ''),
        paymentTerms: String(c.pt || ''),
        notes: String(c.nt || ''),
        paymentLink: String(c.pl || ''),
        ibanNote: String(c.ib || ''),
        createdAt: Number(c.ca) || 0,
        validDays: Number(c.vd) || 0,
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
    return `${base}#scope=${encoded}`;
  }

  // Storage (auto-migrates legacy key if present)
  function loadProposals() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY);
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
      showToast(t().toasts.saveErr);
    }
  }

  function createProposalFromTemplate(templateId, lang = state.lang) {
    const pool = TEMPLATES_BY_LANG[lang] || TEMPLATES_BY_LANG.en;
    const tpl = pool.find((item) => item.id === templateId) || pool[0];
    return {
      id: generateId('prop'),
      updatedAt: Date.now(),
      createdAt: Date.now(),
      ...tpl.build()
    };
  }

  // Static Controls & i18n
  function renderTemplateButtons() {
    const pool = TEMPLATES_BY_LANG[state.lang] || TEMPLATES_BY_LANG.en;
    const featuredIds = ['web', 'brand', 'social'];
    const tones = { web: 'tpl-indigo', brand: 'tpl-coral', social: 'tpl-emerald' };
    const ordered = featuredIds.map((id) => pool.find((item) => item.id === id)).filter(Boolean);
    els.templateGrid.innerHTML = '';
    ordered.forEach((tpl) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `template-btn ${tones[tpl.id] || ''}`;
      btn.innerHTML = `<strong>${tpl.label}</strong><span>${tpl.desc}</span>`;
      btn.addEventListener('click', () => applyTemplateToCurrent(tpl.id));
      els.templateGrid.appendChild(btn);
    });
  }

  function renderAccentPalette() {
    els.accentPalette.innerHTML = '';
    ACCENTS.forEach((acc) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'accent-swatch';
      btn.style.backgroundColor = acc.color;
      btn.title = acc.name[state.lang] || acc.name.en;
      btn.dataset.accentId = acc.id;
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-label', acc.name[state.lang] || acc.name.en);
      btn.addEventListener('click', () => {
        state.proposal.accent = acc.id;
        applyAccent(acc.id);
        persistAndRenderPreview();
      });
      els.accentPalette.appendChild(btn);
    });
  }

  function applyUiLanguage(lang) {
    state.lang = lang === 'tr' ? 'tr' : 'en';
    document.documentElement.lang = state.lang;
    try {
      localStorage.setItem(LANG_KEY, state.lang);
    } catch {
      // ignore
    }

    const copy = t();
    els.brandHomeLink.href = `index.html?lang=${state.lang}`;

    els.langBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === state.lang);
    });

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const val = getNested(copy, el.dataset.i18n);
      if (typeof val === 'string') el.textContent = val;
    });

    els.approverName.placeholder = copy.approval.namePh;
    els.approverNote.placeholder = copy.approval.notePh;
    if (els.askNote) els.askNote.placeholder = copy.approval.askPh;
    if (els.paymentLink) els.paymentLink.placeholder = copy.editor.paymentLinkPh;
    if (els.ibanNote) els.ibanNote.placeholder = copy.editor.ibanNotePh;
    if (els.replayTourBtn) {
      els.replayTourBtn.title = copy.tour.helpTitle;
      els.replayTourBtn.setAttribute('aria-label', copy.tour.helpTitle);
    }
    if (tourActive) renderTourStep();
    if (els.proActivationBanner && !els.proActivationBanner.classList.contains('hidden') && els.proActivationText) {
      els.proActivationText.textContent = copy.toasts.proActivated;
    }

    renderTemplateButtons();
    renderAccentPalette();

    if (state.proposal) {
      applyAccent(state.proposal.accent);
      renderItemsEditor();
      renderSavedProposalsSelect();
      renderPreview();
    }
  }

  function renderSavedProposalsSelect() {
    els.savedProposalsSelect.innerHTML = '';
    state.proposals.forEach((p) => {
      const opt = document.createElement('option');
      opt.value = p.id;
      const fullLabel = p.clientName
        ? `${p.clientName} — ${p.title || t().editor.untitled}`
        : p.title || t().editor.untitled;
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
    els.currencySelect.value = p.currency || 'USD';
    els.proposalSummary.value = p.summary || '';
    els.taxRateSelect.value = String(p.taxRate ?? 0);
    els.discountPercent.value = String(p.discountPercent ?? 0);
    els.deliveryTime.value = p.deliveryTime || '';
    els.paymentTerms.value = p.paymentTerms || '';
    els.additionalNotes.value = p.notes || '';
    els.paymentLink.value = p.paymentLink || '';
    els.ibanNote.value = p.ibanNote || '';

    applyAccent(p.accent);
    renderItemsEditor();
    renderSavedProposalsSelect();
  }

  let lastAddedItemId = null;

  function renderItemsEditor() {
    const copy = t().editor;
    if (!els.coreItemsList || !els.optionalItemsList) return;
    els.coreItemsList.innerHTML = '';
    els.optionalItemsList.innerHTML = '';

    const coreItems = state.proposal.items.filter((i) => !i.optional);
    const optItems = state.proposal.items.filter((i) => i.optional);

    const buildItemCard = (item) => {
      const card = document.createElement('div');
      card.className = `item-editor-row${item.optional ? ' is-optional' : ''}${item.id === lastAddedItemId ? ' item-enter' : ''}`;

      const topRow = document.createElement('div');
      topRow.className = 'item-editor-top';

      const titleInput = document.createElement('input');
      titleInput.type = 'text';
      titleInput.placeholder = item.optional ? copy.optTitlePh : copy.itemTitlePh;
      titleInput.value = item.title;
      titleInput.addEventListener('input', (e) => {
        item.title = e.target.value;
        persistAndRenderPreview();
      });

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'icon-btn danger-hover';
      delBtn.setAttribute('aria-label', 'Delete item');
      delBtn.innerHTML = `
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>`;
      delBtn.addEventListener('click', () => {
        card.classList.add('item-exit');
        setTimeout(() => {
          state.proposal.items = state.proposal.items.filter((i) => i.id !== item.id);
          renderItemsEditor();
          persistAndRenderPreview();
        }, 180);
      });

      topRow.append(titleInput, delBtn);

      const descInput = document.createElement('input');
      descInput.type = 'text';
      descInput.className = 'item-desc-input';
      descInput.placeholder = copy.itemDescPh;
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
      qtyLbl.textContent = copy.qtyLabel;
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
      priceLbl.textContent = copy.unitLabel;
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
        lastAddedItemId = item.id;
        renderItemsEditor();
        persistAndRenderPreview();
      });
      const optText = document.createElement('span');
      optText.textContent = copy.optToggle;
      optLabel.append(optCheck, optText);

      bottomRow.append(qtyWrap, priceWrap, optLabel);
      card.append(topRow, descInput, bottomRow);
      return card;
    };

    if (coreItems.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'items-empty-hint';
      empty.textContent = copy.emptyCoreHint;
      els.coreItemsList.appendChild(empty);
    } else {
      coreItems.forEach((item) => els.coreItemsList.appendChild(buildItemCard(item)));
    }

    if (optItems.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'items-empty-hint';
      empty.textContent = copy.emptyOptHint;
      els.optionalItemsList.appendChild(empty);
    } else {
      optItems.forEach((item) => els.optionalItemsList.appendChild(buildItemCard(item)));
    }

    lastAddedItemId = null;
  }

  function renderPreview() {
    const p = state.proposal;
    const copy = t();
    const totals = calculateTotals(p);
    const cur = p.currency || 'USD';

    document.title = p.title ? `${p.title} — SendScope` : 'SendScope';
    applyAccent(p.accent);

    els.liveTotalPill.textContent = formatMoney(totals.grandTotal, cur);
    els.docSenderAvatar.textContent = getInitials(p.senderName || 'SS');
    els.docSenderName.textContent = p.senderName || copy.doc.defaultSender;
    els.docSenderRole.textContent = p.senderRole || copy.doc.defaultRole;
    els.docProposalNumber.textContent = p.proposalNumber || 'SCP-2026-001';

    updateValidityBadge();

    els.docTitle.textContent = p.title || copy.doc.kicker;
    els.docClientName.textContent = p.clientName || copy.doc.defaultClient;
    if (p.clientContact && p.clientContact.trim()) {
      els.docClientContact.textContent = p.clientContact.trim();
      els.docClientContactWrap.classList.remove('hidden');
    } else {
      els.docClientContactWrap.classList.add('hidden');
    }

    const summaryText = (p.summary || '').trim();
    els.docSummarySection.classList.toggle('hidden', !summaryText);
    els.docSummary.textContent = summaryText;

    // Core items
    els.docCoreCount.textContent = copy.doc.itemsCount(totals.coreItems.length);
    els.docCoreList.innerHTML = '';

    if (totals.coreItems.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'doc-item-row';
      empty.textContent = copy.doc.emptyCore;
      els.docCoreList.appendChild(empty);
    } else {
      totals.coreItems.forEach((item) => {
        const row = document.createElement('div');
        row.className = 'doc-item-row';

        const left = document.createElement('div');
        const title = document.createElement('div');
        title.className = 'doc-item-title';
        title.textContent = item.title || copy.editor.newCoreTitle;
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

    // Optional add-ons
    els.docOptionalSection.classList.toggle('hidden', totals.optionalItems.length === 0);
    els.docOptionalSelectedBadge.textContent = copy.doc.selectedCount(
      totals.selectedOptionals.length,
      totals.optionalItems.length
    );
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
      title.textContent = item.title || copy.editor.newOptTitle;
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
        if (state.approval) state.approval = null;
        persistAndRenderPreview();
        [els.docGrandTotal, els.liveTotalPill].forEach((el) => {
          if (!el) return;
          el.classList.remove('total-flash');
          void el.offsetWidth;
          el.classList.add('total-flash');
        });
      });

      els.docOptionalList.appendChild(card);
    });

    // Terms & Totals
    els.docDeliveryTime.textContent = p.deliveryTime || copy.doc.notSet;
    els.docPaymentTerms.textContent = p.paymentTerms || copy.doc.notSet;
    const expiryTsForText = getExpiryTs(p);
    els.docValidDateText.textContent = p.validUntil
      ? formatDisplayDate(p.validUntil)
      : expiryTsForText
        ? new Date(expiryTsForText).toLocaleDateString(state.lang === 'tr' ? 'tr-TR' : 'en-US', { day: 'numeric', month: 'long', year: 'numeric' })
        : copy.doc.notSet;

    const notesText = (p.notes || '').trim();
    els.docAdditionalNotes.classList.toggle('hidden', !notesText);
    els.docAdditionalNotes.textContent = notesText;

    els.docCoreSubtotal.textContent = formatMoney(totals.coreSubtotal, cur);

    els.docOptionalSubtotalRow.classList.toggle('hidden', totals.optionalSubtotal <= 0);
    els.docOptionalSubtotal.textContent = `+${formatMoney(totals.optionalSubtotal, cur)}`;

    els.docDiscountRow.classList.toggle('hidden', totals.discountAmount <= 0);
    els.docDiscountLabel.textContent = copy.doc.discount(totals.discountPct);
    els.docDiscountAmount.textContent = `-${formatMoney(totals.discountAmount, cur)}`;

    els.docTaxRow.classList.toggle('hidden', totals.taxRate <= 0);
    els.docTaxLabel.textContent = copy.doc.tax(totals.taxRate);
    els.docTaxAmount.textContent = formatMoney(totals.taxAmount, cur);

    els.docGrandTotal.textContent = formatMoney(totals.grandTotal, cur);

    renderApprovalState(totals);

    const contacts = [p.senderName, p.senderEmail, p.senderPhone].filter(Boolean);
    els.docFooterContact.textContent = contacts.join(' • ');
  }

  function renderApprovalState(totals) {
    const p = state.proposal;
    const copy = t().approval;
    const cur = p.currency || 'USD';

    renderPaymentBox();
    refreshAskSendLabel();

    if (!state.approval) {
      els.approvalFormBox.classList.remove('hidden');
      els.approvalConfirmedBox.classList.add('hidden');
      return;
    }

    els.approvalFormBox.classList.add('hidden');
    els.approvalConfirmedBox.classList.remove('hidden');

    const { approverName, approverNote, timestamp, code } = state.approval;
    els.confirmedMetaText.innerHTML = '';
    const metaPrefix = document.createTextNode(
      state.lang === 'tr'
        ? `${approverName} tarafından ${timestamp} tarihinde onaylandı • Onay Kodu: `
        : `Approved by ${approverName} on ${timestamp} • Verification Code: `
    );
    const codeStamp = document.createElement('span');
    codeStamp.className = 'approval-code-stamp';
    codeStamp.textContent = code;
    els.confirmedMetaText.append(metaPrefix, codeStamp);

    const optNames = totals.selectedOptionals.map((o) => o.title);
    const optSummary = optNames.length > 0 ? copy.extrasList(optNames.join(', ')) : copy.noExtras;
    const totalFmt = formatMoney(totals.grandTotal, cur);
    els.confirmedSummaryLine.textContent = copy.summaryLine(totalFmt, optSummary, approverNote);

    const confirmMessage = copy.confirmMsg(p, approverName, totalFmt, optNames, approverNote, code);

    const cleanPhone = String(p.senderPhone || '').replace(/\D/g, '');
    if (cleanPhone.length >= 10) {
      els.whatsappConfirmLink.href = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(confirmMessage)}`;
      els.whatsappConfirmLink.classList.remove('hidden');
    } else {
      els.whatsappConfirmLink.classList.add('hidden');
    }

    if (p.senderEmail && p.senderEmail.includes('@')) {
      const subject = copy.emailSubject(p);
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
    if (els.askNote) {
      els.askNote.value = '';
      els.askError.classList.add('hidden');
      toggleAskBox(false);
    }
  }

  function applyTemplateToCurrent(templateId) {
    const fresh = createProposalFromTemplate(templateId, state.lang);
    fresh.id = state.proposal.id;
    const idx = state.proposals.findIndex((p) => p.id === state.proposal.id);
    if (idx !== -1) state.proposals[idx] = fresh;
    state.proposal = fresh;
    resetApprovalInputs();
    saveProposals();
    syncEditorFromProposal();
    renderPreview();
    showToast(t().toasts.tplApplied);
  }

  function createNewProposal() {
    const nextNum = state.proposals.length + 1;
    const created = createProposalFromTemplate('web', state.lang);
    created.proposalNumber = `SCP-2026-${String(nextNum).padStart(3, '0')}`;
    created.clientName = t().editor.newClient;
    created.clientContact = '';
    created.title = t().editor.newPropTitle(nextNum);
    state.proposals.unshift(created);
    state.activeId = created.id;
    state.proposal = created;
    resetApprovalInputs();
    saveProposals();
    syncEditorFromProposal();
    renderPreview();
    showToast(t().toasts.created);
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
    showToast(t().toasts.deleted);
  }

  function addItem(isOptional) {
    const defaultPrice = state.proposal.currency === 'TRY' ? (isOptional ? 3000 : 5000) : (isOptional ? 350 : 750);
    const newId = generateId('it');
    lastAddedItemId = newId;
    state.proposal.items.push({
      id: newId,
      title: isOptional ? t().editor.newOptTitle : t().editor.newCoreTitle,
      description: '',
      qty: 1,
      price: defaultPrice,
      optional: isOptional,
      selected: !isOptional
    });
    renderItemsEditor();
    persistAndRenderPreview();
  }

  function serializeProposalForApi(proposal) {
    return {
      lang: state.lang,
      senderName: proposal.senderName || '',
      senderRole: proposal.senderRole || '',
      senderEmail: proposal.senderEmail || '',
      senderPhone: proposal.senderPhone || '',
      accent: proposal.accent || 'blue',
      clientName: proposal.clientName || '',
      clientContact: proposal.clientContact || '',
      title: proposal.title || 'Project Proposal',
      proposalNumber: proposal.proposalNumber || 'SCP-2026-001',
      validUntil: proposal.validUntil || '',
      currency: CURRENCIES[proposal.currency] ? proposal.currency : 'USD',
      summary: proposal.summary || '',
      taxRate: Number(proposal.taxRate) || 0,
      discountPercent: Number(proposal.discountPercent) || 0,
      deliveryTime: proposal.deliveryTime || '',
      paymentTerms: proposal.paymentTerms || '',
      notes: proposal.notes || '',
      paymentLink: proposal.paymentLink || '',
      ibanNote: proposal.ibanNote || '',
      createdAt: Number(proposal.createdAt) || Number(proposal.updatedAt) || Date.now(),
      validDays: Number(proposal.validDays) || 0,
      items: (proposal.items || []).map((item) => ({
        id: item.id || generateId('it'),
        title: String(item.title || ''),
        description: String(item.description || ''),
        qty: Number(item.qty) || 1,
        price: Number(item.price) || 0,
        optional: Boolean(item.optional),
        selected: Boolean(item.selected)
      }))
    };
  }

  async function createShortShareUrl(proposal) {
    if (window.location.protocol === 'file:') return null;
    try {
      const res = await fetch('/api/proposals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          shortId: proposal.shortId || '',
          proposal: serializeProposalForApi(proposal)
        })
      });
      if (!res.ok) return null;
      const data = await res.json();
      if (!data || !data.id) return null;
      if (!state.fromSharedLink) {
        proposal.shortId = data.id;
        saveProposals();
      }
      return `${window.location.origin}/p/${data.id}`;
    } catch {
      return null;
    }
  }

  let lastShareUrl = '';
  let lastShareMessage = '';
  let tourActive = false;
  let tourIndex = 0;

  function clearTourHighlight() {
    document
      .querySelectorAll('.tour-highlight')
      .forEach((el) => el.classList.remove('tour-highlight', 'tour-highlight-step-0', 'tour-highlight-step-1', 'tour-highlight-step-2'));
  }

  function buildTourVisualScene(stepIdx) {
    const isTr = state.lang === 'tr';
    if (stepIdx === 0) {
      return `
        <div class="tour-scene">
          <div class="scene-card">
            <div>
              <span class="scene-label">${isTr ? 'SEO & Analitik Paketi' : 'SEO & Analytics Add-On'}</span>
              <span class="scene-sub">${isTr ? 'Opsiyonel ek satış' : 'Optional upsell'}</span>
            </div>
            <span class="scene-switch"></span>
          </div>
        </div>`;
    }
    if (stepIdx === 1) {
      return `
        <div class="tour-scene">
          <span class="scene-chip-pulse">✓ ${isTr ? '+₺4.500 Seçildi' : '+$450 Selected'}</span>
          <span class="scene-price-bump">${isTr ? '₺44.400' : '$3,250'}</span>
        </div>`;
    }
    return `
      <div class="tour-scene">
        <span class="scene-link-pill">/p/8x2k</span>
        <span class="scene-arrow-fly">➜</span>
        <span class="scene-approved-pill">✓ ${isTr ? 'Onaylandı' : 'Approved'}</span>
      </div>`;
  }

  function renderTourStep() {
    const cfg = t().tour;
    const steps = cfg.steps;
    const step = steps[tourIndex] || steps[0];

    clearTourHighlight();
    const targetEl = document.querySelector(step.target);
    if (targetEl && !state.clientMode) {
      targetEl.classList.add('tour-highlight', `tour-highlight-step-${tourIndex}`);
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    els.tourCard.dataset.step = String(tourIndex);
    if (els.tourProgressBar) {
      els.tourProgressBar.style.width = `${((tourIndex + 1) / steps.length) * 100}%`;
    }
    if (els.tourVisualStage) {
      els.tourVisualStage.innerHTML = buildTourVisualScene(tourIndex);
    }
    if (els.tourContentWrap) {
      els.tourContentWrap.classList.remove('step-anim');
      void els.tourContentWrap.offsetWidth;
      els.tourContentWrap.classList.add('step-anim');
    }

    els.tourStepBadge.textContent = `${tourIndex + 1} / ${steps.length}`;
    els.tourSkipBtn.textContent = cfg.skip;
    els.tourTitle.textContent = step.title;
    els.tourBody.textContent = step.body;
    els.tourPrevBtn.textContent = cfg.back;
    els.tourPrevBtn.classList.toggle('hidden', tourIndex === 0);
    els.tourNextBtn.textContent = tourIndex === steps.length - 1 ? cfg.done : cfg.next;

    els.tourDots.innerHTML = steps
      .map((_, i) => `<span class="tour-dot${i === tourIndex ? ' active' : ''}"></span>`)
      .join('');
  }

  function startTour() {
    if (state.clientMode || state.fromSharedLink) return;
    tourActive = true;
    tourIndex = 0;
    els.tourCard.classList.remove('hidden');
    renderTourStep();
  }

  function endTour() {
    tourActive = false;
    clearTourHighlight();
    els.tourCard.classList.add('hidden');
    try {
      localStorage.setItem(TOUR_KEY, '1');
    } catch {
      // ignore
    }
  }

  function openShareModal(url) {
    const copy = t().shareModal;
    lastShareUrl = url;
    lastShareMessage = copy.clientMsg(state.proposal, url);

    els.shareModalTitle.textContent = copy.title;
    els.shareModalSub.textContent = copy.sub;
    els.shareUrlInput.value = url;
    els.shareCopyUrlBtn.textContent = copy.copyBtn;
    els.shareOpenUrlBtn.textContent = copy.openBtn;
    els.shareOpenUrlBtn.href = url;
    els.shareSendLabel.textContent = copy.sendLabel;
    els.shareWaBtn.textContent = copy.waBtn;
    els.shareEmailBtn.textContent = copy.emailBtn;
    els.shareCopyMsgBtn.textContent = copy.copyMsgBtn;
    els.shareFlowTitle.textContent = copy.flowTitle;

    els.shareWaBtn.href = `https://wa.me/?text=${encodeURIComponent(lastShareMessage)}`;
    els.shareEmailBtn.href = `mailto:?subject=${encodeURIComponent(copy.emailSubject(state.proposal))}&body=${encodeURIComponent(lastShareMessage)}`;

    els.shareFlowSteps.innerHTML = copy.steps
      .map((s) => `<div class="share-flow-step"><strong>${s.num}</strong>${s.text}</div>`)
      .join('');

    els.shareModal.classList.remove('hidden');
  }

  function closeShareModal() {
    els.shareModal.classList.add('hidden');
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        fallbackCopy(text);
      }
    } catch {
      fallbackCopy(text);
    }
  }

  async function copyShareLink() {
    const btn = els.copyShareLinkBtn;
    const prevDisabled = btn ? btn.disabled : false;
    if (btn) btn.disabled = true;

    let url = null;
    let isShort = false;
    try {
      if (tourActive) endTour();
      showToast(t().toasts.creatingLink);
      const shortUrl = await createShortShareUrl(state.proposal);
      if (shortUrl) {
        url = shortUrl;
        isShort = true;
      } else {
        url = buildShareUrl(state.proposal);
      }

      await copyText(url);
      showToast(isShort ? t().toasts.copiedShort(url) : t().toasts.copied, 'success');
      openShareModal(url);
    } finally {
      if (btn) btn.disabled = prevDisabled;
    }
  }

  async function copyReadyMessageFromEditor() {
    const btn = els.editorCopyMessageBtn;
    if (btn) btn.disabled = true;
    try {
      showToast(t().toasts.creatingLink);
      const shortUrl = await createShortShareUrl(state.proposal);
      const url = shortUrl || buildShareUrl(state.proposal);
      const msg = t().shareModal.clientMsg(state.proposal, url);
      await copyText(msg);
      showToast(t().toasts.copiedMsg, 'success');
    } finally {
      if (btn) btn.disabled = false;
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
    if (enabled) {
      setMobileView('preview');
    }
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

  function showToast(msg, tone) {
    if (state.toastTimer) clearTimeout(state.toastTimer);
    els.toast.textContent = msg;
    els.toast.classList.toggle('toast-success', tone === 'success');
    els.toast.classList.remove('hidden');
    state.toastTimer = setTimeout(() => {
      els.toast.classList.add('hidden');
    }, 3000);
  }

  function bindEvents() {
    els.langBtns.forEach((btn) => {
      btn.addEventListener('click', () => applyUiLanguage(btn.dataset.lang));
    });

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
      ['additionalNotes', 'notes'],
      ['paymentLink', 'paymentLink'],
      ['ibanNote', 'ibanNote']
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
    if (els.editorCopyLinkBtn) els.editorCopyLinkBtn.addEventListener('click', copyShareLink);
    if (els.editorCopyMessageBtn) els.editorCopyMessageBtn.addEventListener('click', copyReadyMessageFromEditor);
    els.returnCopyLinkBtn.addEventListener('click', copyShareLink);
    els.clientPreviewBtn.addEventListener('click', () => {
      if (tourActive) endTour();
      setClientPreviewMode(true);
    });
    els.returnToEditorBtn.addEventListener('click', () => setClientPreviewMode(false));

    // Tour & Share Modal Events
    if (els.replayTourBtn) {
      els.replayTourBtn.addEventListener('click', startTour);
    }
    els.tourSkipBtn.addEventListener('click', endTour);
    els.tourPrevBtn.addEventListener('click', () => {
      if (tourIndex > 0) {
        tourIndex--;
        renderTourStep();
      }
    });
    els.tourNextBtn.addEventListener('click', () => {
      if (tourIndex < t().tour.steps.length - 1) {
        tourIndex++;
        renderTourStep();
      } else {
        endTour();
      }
    });

    els.closeShareModalBtn.addEventListener('click', closeShareModal);
    els.shareModal.addEventListener('click', (e) => {
      if (e.target === els.shareModal) closeShareModal();
    });
    els.shareCopyUrlBtn.addEventListener('click', async () => {
      await copyText(lastShareUrl);
      showToast(t().toasts.copiedShort(lastShareUrl));
    });
    els.shareCopyMsgBtn.addEventListener('click', async () => {
      await copyText(lastShareMessage);
      showToast(t().toasts.copiedMsg);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!els.shareModal.classList.contains('hidden')) closeShareModal();
        if (tourActive) endTour();
      }
    });

    const handlePrint = () => window.print();
    els.printPdfBtn.addEventListener('click', handlePrint);
    els.docPrintInlineBtn.addEventListener('click', handlePrint);
    els.confirmedPdfBtn.addEventListener('click', handlePrint);

    els.mobileTabs.forEach((tab) => {
      tab.addEventListener('click', () => setMobileView(tab.dataset.view));
    });

    els.approvalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = els.approverName.value.trim();
      const note = els.approverNote.value.trim();

      if (!name) {
        els.approvalError.textContent = t().approval.errorName;
        els.approvalError.classList.remove('hidden');
        els.approverName.focus();
        return;
      }

      els.approvalError.classList.add('hidden');
      const now = new Date();
      const timestamp = now.toLocaleString(state.lang === 'tr' ? 'tr-TR' : 'en-US', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
      const code = `${t().approval.codePrefix}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;

      state.approval = { approverName: name, approverNote: note, timestamp, code };
      renderPreview();
      showToast(t().toasts.approved);
    });

    els.resetApprovalBtn.addEventListener('click', () => {
      state.approval = null;
      renderPreview();
    });

    // Ask a question / request changes
    els.askToggleBtn.addEventListener('click', () => toggleAskBox());
    els.askCancelBtn.addEventListener('click', () => toggleAskBox(false));
    els.askSendBtn.addEventListener('click', sendAskMessage);
    els.askNote.addEventListener('input', () => els.askError.classList.add('hidden'));

    // Copy IBAN / payment details
    els.payIbanCopyBtn.addEventListener('click', async () => {
      const note = String(state.proposal.ibanNote || '').trim();
      const iban = extractIban(note);
      await copyText(iban || note);
      showToast(iban ? t().approval.ibanCopied : t().approval.noteCopied);
    });

    // Live validity countdown
    setInterval(updateValidityBadge, 1000);
  }

  function handlePolarCheckoutReturn(params) {
    const checkoutId = (params.get('checkout_id') || '').trim();
    if (!checkoutId) return;

    try {
      localStorage.setItem(
        PRO_ACCESS_KEY,
        JSON.stringify({
          active: true,
          checkoutId,
          activatedAt: Date.now()
        })
      );
    } catch {
      // ignore storage failure
    }

    params.delete('checkout_id');
    const qs = params.toString();
    const cleanUrl = `${window.location.pathname}${qs ? `?${qs}` : ''}${window.location.hash || ''}`;
    try {
      window.history.replaceState({}, '', cleanUrl);
    } catch {
      // ignore
    }

    if (els.proActivationBanner && els.proActivationText) {
      els.proActivationText.textContent = t().toasts.proActivated;
      els.proActivationBanner.classList.remove('hidden');
    }
    if (els.closeProActivationBanner) {
      els.closeProActivationBanner.addEventListener('click', () => {
        els.proActivationBanner.classList.add('hidden');
      });
    }
  }

  async function init() {
    bindEvents();
    setMobileView('editor');

    const params = new URLSearchParams(window.location.search);
    handlePolarCheckoutReturn(params);

    // Check short persisted proposal link (?p=<id>, via /p/<id>)
    const shortId = (params.get('p') || '').trim().toLowerCase();
    if (/^[a-z0-9]{6,12}$/.test(shortId)) {
      try {
        const res = await fetch(`/api/proposals?id=${encodeURIComponent(shortId)}`, { cache: 'no-store' });
        if (res.ok) {
          const data = await res.json();
          if (data && data.proposal && Array.isArray(data.proposal.items)) {
            state.proposal = { id: `shared-${shortId}`, shortId, ...data.proposal };
            state.fromSharedLink = true;
            applyUiLanguage(state.proposal.lang === 'tr' ? 'tr' : 'en');
            setClientPreviewMode(true);
            renderPreview();
            return;
          }
        }
      } catch {
        // Fall through to studio with toast
      }
      showToast(t().toasts.notFound);
    }

    // Check named short demo link (?demo=<slug>, via /d/<slug>)
    const demoSlug = (params.get('demo') || '').trim().toLowerCase();
    const namedDemo = demoSlug && window.SENDSCOPE_DEMOS ? window.SENDSCOPE_DEMOS[demoSlug] : null;
    if (namedDemo) {
      state.proposal = JSON.parse(JSON.stringify(namedDemo));
      state.proposal.createdAt = Date.now() - (Number(state.proposal.createdAtOffsetHours) || 0) * 3600000;
      state.isDemo = true;
      state.fromSharedLink = true;
      const explicitLang = params.get('lang');
      const demoLang = explicitLang === 'tr' || explicitLang === 'en' ? explicitLang : state.proposal.lang === 'tr' ? 'tr' : 'en';
      applyUiLanguage(demoLang);
      setClientPreviewMode(true);
      if (els.demoContextBar) {
        const sender = state.proposal.senderName || 'SendScope';
        els.demoContextBadge.textContent = demoLang === 'tr' ? 'Örnek Demo' : 'Live Demo';
        els.demoContextText.textContent =
          demoLang === 'tr'
            ? `${sender} ekibinin kendi müşterilerine SendScope ile göndereceği teklif böyle görünür (tutarlar temsilidir). Opsiyonel paketlere tıklayıp deneyebilirsiniz.`
            : `Sample preview of how proposals sent by ${sender} look to clients via SendScope (sample pricing). Click optional add-ons to test live totals.`;
        els.demoContextCta.textContent = demoLang === 'tr' ? "SendScope'u İncele →" : 'Explore SendScope →';
        els.demoContextCta.href = `index.html?lang=${demoLang}`;
        els.demoContextBar.classList.remove('hidden');
      }
      renderPreview();
      return;
    }

    // Check shared client link (#scope=... or legacy #teklif=...)
    const hash = window.location.hash || '';
    const prefix = hash.startsWith('#scope=') ? '#scope=' : hash.startsWith('#teklif=') ? '#teklif=' : null;
    if (prefix) {
      const decoded = decodeProposalFromHash(hash.slice(prefix.length));
      if (decoded) {
        state.proposal = decoded;
        state.fromSharedLink = true;
        applyUiLanguage(decoded.lang || state.lang);
        setClientPreviewMode(true);
        renderPreview();
        return;
      }
    }

    state.proposals = loadProposals();
    const requestedTpl = params.get('template');
    const pool = TEMPLATES_BY_LANG[state.lang] || TEMPLATES_BY_LANG.en;
    const validTpl = pool.find((item) => item.id === requestedTpl);

    if (validTpl) {
      const fresh = createProposalFromTemplate(validTpl.id, state.lang);
      state.proposals.unshift(fresh);
      saveProposals();
    } else if (state.proposals.length === 0) {
      state.proposals = [createProposalFromTemplate('web', state.lang)];
      saveProposals();
    }

    state.proposal = state.proposals[0];
    state.activeId = state.proposal.id;

    applyUiLanguage(state.lang);
    syncEditorFromProposal();
    renderPreview();

    try {
      if (!localStorage.getItem(TOUR_KEY)) {
        setTimeout(startTour, 350);
      }
    } catch {
      // ignore
    }
  }

  init();
})();
