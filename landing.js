(() => {
  'use strict';

  // Paylaşılan müşteri teklif linki doğrudan kök URL'ye geldiyse app.html'e yönlendir
  if (window.location.hash && window.location.hash.startsWith('#teklif=')) {
    window.location.replace(`app.html${window.location.hash}`);
    return;
  }

  const config = window.TEKLIFLINK_CONFIG || {
    supportEmail: 'eren.ercirpan@outlook.com',
    whatsappNumber: '905335731530',
    pricing: {
      proMonthly: { name: 'Pro Aylık', priceText: '₺299 / ay', checkoutUrl: '' },
      founderLifetime: { name: 'Kurucu Üye (Ömür Boyu)', priceText: '₺1.490 tek seferlik', remainingSeats: 19, totalSeats: 25, checkoutUrl: '' }
    }
  };

  const currencyFmt = new Intl.NumberFormat('tr-TR', {
    style: 'currency',
    currency: 'TRY',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

  // Hero Canlı İnteraktif Demo
  const BASE_PRICE = 32500;
  const TAX_RATE = 0.2;
  const demoOptionBtns = document.querySelectorAll('#heroDemoOptions .demo-opt-item');
  const heroDemoTotal = document.getElementById('heroDemoTotal');
  const heroUpsellBadge = document.getElementById('heroUpsellBadge');
  const heroDemoApproveBtn = document.getElementById('heroDemoApproveBtn');
  const heroDemoApprovedBar = document.getElementById('heroDemoApprovedBar');
  const heroDemoApprovedText = document.getElementById('heroDemoApprovedText');

  function updateHeroDemo() {
    let extras = 0;
    demoOptionBtns.forEach((btn) => {
      const selected = btn.classList.contains('selected');
      const checkEl = btn.querySelector('.demo-check');
      checkEl.innerHTML = selected
        ? '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>'
        : '';
      if (selected) {
        extras += Number(btn.dataset.price) || 0;
      }
    });

    const grandTotal = (BASE_PRICE + extras) * (1 + TAX_RATE);
    heroDemoTotal.textContent = currencyFmt.format(grandTotal);

    if (extras > 0) {
      heroUpsellBadge.textContent = `+${currencyFmt.format(extras * (1 + TAX_RATE))} ek satış`;
      heroUpsellBadge.classList.remove('hidden');
    } else {
      heroUpsellBadge.classList.add('hidden');
    }

    heroDemoApprovedBar.classList.add('hidden');
  }

  demoOptionBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = !btn.classList.contains('selected');
      btn.classList.toggle('selected', next);
      btn.setAttribute('aria-pressed', String(next));
      updateHeroDemo();
    });
  });

  if (heroDemoApproveBtn) {
    heroDemoApproveBtn.addEventListener('click', () => {
      const totalText = heroDemoTotal.textContent;
      heroDemoApprovedText.textContent = `${totalText} tutarındaki teklif onaylandı — onay kodu: ONAY-7K4M`;
      heroDemoApprovedBar.classList.remove('hidden');
    });
  }

  // Kurucu Üye Kontenjan Bilgisi
  const founderSeatsText = document.getElementById('founderSeatsText');
  if (founderSeatsText && config.pricing?.founderLifetime) {
    const { remainingSeats, totalSeats } = config.pricing.founderLifetime;
    if (remainingSeats && totalSeats) {
      founderSeatsText.textContent = `Kalan kontenjan: ${remainingSeats} / ${totalSeats} kişi`;
    }
  }

  // Ödeme / Erken Erişim Modalı
  const checkoutModal = document.getElementById('checkoutModal');
  const checkoutModalTitle = document.getElementById('checkoutModalTitle');
  const checkoutPlanBadge = document.getElementById('checkoutPlanBadge');
  const closeCheckoutModal = document.getElementById('closeCheckoutModal');
  const checkoutForm = document.getElementById('checkoutForm');
  const buyerName = document.getElementById('buyerName');
  const buyerContact = document.getElementById('buyerContact');
  const checkoutError = document.getElementById('checkoutError');
  const checkoutEmailFallback = document.getElementById('checkoutEmailFallback');

  let selectedPlan = config.pricing.founderLifetime;

  function openCheckoutForPlan(planKey) {
    const plan = config.pricing?.[planKey] || config.pricing.founderLifetime;
    selectedPlan = plan;

    if (plan.checkoutUrl && /^https?:\/\//i.test(plan.checkoutUrl)) {
      window.open(plan.checkoutUrl, '_blank', 'noopener,noreferrer');
      return;
    }

    checkoutModalTitle.textContent = `${plan.name} Aktivasyonu`;
    checkoutPlanBadge.textContent = plan.priceText;
    checkoutError.classList.add('hidden');
    updateEmailLink();
    checkoutModal.classList.remove('hidden');
    setTimeout(() => buyerName.focus(), 20);
  }

  function closeModal() {
    checkoutModal.classList.add('hidden');
  }

  function buildOrderMessage() {
    const name = buyerName.value.trim() || 'Belirtilmedi';
    const contact = buyerContact.value.trim() || 'Belirtilmedi';
    return [
      `Merhaba, TeklifLink ${selectedPlan.name} (${selectedPlan.priceText}) paketini almak istiyorum.`,
      `Ad Soyad: ${name}`,
      `İletişim: ${contact}`
    ].join('\n');
  }

  function updateEmailLink() {
    const subject = `TeklifLink ${selectedPlan.name} Aktivasyon Talebi`;
    checkoutEmailFallback.href = `mailto:${encodeURIComponent(config.supportEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildOrderMessage())}`;
  }

  buyerName.addEventListener('input', updateEmailLink);
  buyerContact.addEventListener('input', updateEmailLink);

  document.querySelectorAll('[data-checkout]').forEach((btn) => {
    btn.addEventListener('click', () => openCheckoutForPlan(btn.dataset.checkout));
  });

  closeCheckoutModal.addEventListener('click', closeModal);
  checkoutModal.addEventListener('click', (e) => {
    if (e.target === checkoutModal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !checkoutModal.classList.contains('hidden')) {
      closeModal();
    }
  });

  checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!buyerName.value.trim() || !buyerContact.value.trim()) {
      checkoutError.textContent = 'Lütfen adınızı ve iletişim bilginizi girin.';
      checkoutError.classList.remove('hidden');
      return;
    }
    checkoutError.classList.add('hidden');
    const cleanPhone = String(config.whatsappNumber || '').replace(/\D/g, '');
    const waUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(buildOrderMessage())}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    closeModal();
  });

  updateHeroDemo();
})();
