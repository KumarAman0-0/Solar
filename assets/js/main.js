/**
 * DEMO SOLAR LLP - Clean Energy | Bright Future
 * Interactive Frontend JavaScript with Full Hindi/English Bilingual Support
 */

document.addEventListener('DOMContentLoaded', () => {

  /* --------------------------------------------------------------------------
     1. Complete Bilingual (Hindi / English) Internationalization (i18n)
     -------------------------------------------------------------------------- */
  const langSelectBtn = document.getElementById('langSelectBtn');
  const langMenu = document.getElementById('langMenu');
  const currentFlag = document.getElementById('currentFlag');
  const currentLangText = document.getElementById('currentLangText');

  let currentLang = localStorage.getItem('demo_user_lang') || 'hi';

  function applyLanguage(lang) {
    if (!window.demoTranslations || !window.demoTranslations[lang]) return;
    
    currentLang = lang;
    window.currentLang = lang;
    const dict = window.demoTranslations[lang];
    document.documentElement.lang = lang;

    // 1. Text elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    // 2. HTML elements (with bold, spans, links)
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    // 3. Form Placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key] !== undefined) {
        el.placeholder = dict[key];
      }
    });

    // 4. Update Dropdown Button Display
    if (currentFlag && currentLangText) {
      if (lang === 'hi') {
        currentFlag.textContent = '🇮🇳';
        currentLangText.textContent = 'हिन्दी';
      } else {
        currentFlag.textContent = '🇬🇧';
        currentLangText.textContent = 'English';
      }
    }

    // 5. Update active class in dropdown menu & mobile drawer
    if (langMenu) {
      langMenu.querySelectorAll('.lang-item').forEach(item => {
        if (item.getAttribute('data-lang') === lang) {
          item.classList.add('active');
        } else {
          item.classList.remove('active');
        }
      });
    }

    document.querySelectorAll('.btn-m-lang').forEach(btn => {
      if (btn.getAttribute('data-lang') === lang) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    // 6. Save preference
    localStorage.setItem('demo_user_lang', lang);

    // 7. Re-calculate solar values to update dynamic labels in the selected language
    if (typeof updateSolarCalculations === 'function') {
      updateSolarCalculations();
    }

    // 8. Re-render dynamic installation projects in selected language
    if (typeof renderProjects === 'function') {
      renderProjects();
    }

    // 9. Re-render dynamic products catalog in selected language
    if (typeof renderProductsCatalog === 'function') {
      renderProductsCatalog();
    }

    // 10. Re-render admin lists in selected language
    if (typeof renderAdminExistingProductsList === 'function') {
      renderAdminExistingProductsList();
    }
    if (typeof renderAdminExistingProjects === 'function') {
      renderAdminExistingProjects();
    }
  }

  window.applyLanguage = applyLanguage;

  // Language Dropdown Event Handlers
  if (langSelectBtn && langMenu) {
    langSelectBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const willShow = !langMenu.classList.contains('show');
      if (willShow) {
        langMenu.classList.add('show');
        langSelectBtn.classList.add('active');
      } else {
        langMenu.classList.remove('show');
        langSelectBtn.classList.remove('active');
      }
    });

    document.addEventListener('click', (e) => {
      if (!langMenu.contains(e.target) && !langSelectBtn.contains(e.target)) {
        langMenu.classList.remove('show');
        langSelectBtn.classList.remove('active');
      }
    });

    langMenu.querySelectorAll('.lang-item').forEach(item => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const selectedLang = item.getAttribute('data-lang');
        applyLanguage(selectedLang);
        langMenu.classList.remove('show');
        langSelectBtn.classList.remove('active');
      });
    });
  }

  // Mobile drawer language switcher buttons
  document.querySelectorAll('.btn-m-lang').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const selectedLang = btn.getAttribute('data-lang');
      applyLanguage(selectedLang);
    });
  });

  /* --------------------------------------------------------------------------
     2. Sticky Navigation & Scroll State
     -------------------------------------------------------------------------- */
  const header = document.getElementById('mainHeader');
  const backToTopBtn = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    if (langMenu && langMenu.classList.contains('show')) {
      langMenu.classList.remove('show');
      if (langSelectBtn) langSelectBtn.classList.remove('active');
    }

    const scrollY = window.scrollY;

    if (scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    if (scrollY > 400) {
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  /* --------------------------------------------------------------------------
     3. Mobile Navigation Drawer
     -------------------------------------------------------------------------- */
  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileDrawerOverlay = document.getElementById('mobileDrawerOverlay');
  const closeMobileDrawer = document.getElementById('closeMobileDrawer');

  function openMobileMenu() {
    mobileDrawer.classList.add('active');
    mobileDrawerOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    mobileDrawer.classList.remove('active');
    mobileDrawerOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', openMobileMenu);
  }
  if (closeMobileDrawer) {
    closeMobileDrawer.addEventListener('click', closeMobileMenu);
  }
  if (mobileDrawerOverlay) {
    mobileDrawerOverlay.addEventListener('click', closeMobileMenu);
  }

  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  /* --------------------------------------------------------------------------
     4. Interactive Solar ROI & PM Surya Ghar Subsidy Calculator
     -------------------------------------------------------------------------- */
  const billRangeInput = document.getElementById('monthlyBillRange');
  const billDisplayVal = document.getElementById('billDisplayVal');
  const sunHoursSelect = document.getElementById('sunHoursSelect');
  const sunHoursDisplay = document.getElementById('sunHoursDisplay');
  const btnResidential = document.getElementById('btnResidential');
  const btnCommercial = document.getElementById('btnCommercial');
  const calcSubsidyAmount = document.getElementById('calcSubsidyAmount');
  const calcMonthUnit = document.getElementById('calcMonthUnit');

  const calc25YearSavings = document.getElementById('calc25YearSavings');
  const calcYearlySavings = document.getElementById('calcYearlySavings');
  const calcPanelsCount = document.getElementById('calcPanelsCount');
  const calcSystemKw = document.getElementById('calcSystemKw');
  const calcRoofSpace = document.getElementById('calcRoofSpace');
  const calcCo2Offset = document.getElementById('calcCo2Offset');
  const calcPayback = document.getElementById('calcPayback');

  let currentPropertyType = 'residential'; // or 'commercial'

  function updateSolarCalculations() {
    if (!billRangeInput) return;
    const monthlyBill = parseFloat(billRangeInput.value) || 3500;
    const sunHours = parseFloat(sunHoursSelect ? sunHoursSelect.value : 5.2) || 5.2;

    if (billDisplayVal) {
      billDisplayVal.textContent = monthlyBill.toLocaleString('en-IN');
    }

    if (calcMonthUnit) {
      calcMonthUnit.textContent = currentLang === 'hi' ? '/माह' : '/month';
    }

    // Tariff formula (~₹7.5/unit residential, ~₹9.5 commercial)
    const unitRate = currentPropertyType === 'residential' ? 7.5 : 9.5;
    const annualBill = monthlyBill * 12;
    const offsetPercentage = currentPropertyType === 'residential' ? 0.90 : 0.85;
    const firstYearSavings = Math.round(annualBill * offsetPercentage);
    
    // 25-Year cumulative savings with 4% annual electricity rate inflation
    let cumulativeSavings = 0;
    let inflatedAnnual = firstYearSavings;
    for (let yr = 1; yr <= 25; yr++) {
      cumulativeSavings += inflatedAnnual;
      inflatedAnnual *= 1.04;
    }
    const total25YearSavings = Math.round(cumulativeSavings);

    // Estimated system size in kW
    const annualUnitsNeeded = (annualBill * offsetPercentage) / unitRate;
    const calculatedKw = (annualUnitsNeeded / (sunHours * 365 * 0.85));
    const systemSizeKw = Math.max(1.0, Math.round(calculatedKw * 10) / 10).toFixed(1);
    const kwVal = parseFloat(systemSizeKw);

    // Number of 540W Mono PERC panels
    const panelWattage = 540;
    const panelsCount = Math.max(2, Math.round((kwVal * 1000) / panelWattage));
    const roofSpaceNeeded = Math.round(panelsCount * 20);

    // Government Subsidy (PM Surya Ghar Muft Bijli Yojana + Dynamic Admin Rates)
    const dynamicRates = JSON.parse(localStorage.getItem('demo_rates') || '{}');
    const rateSub1 = parseFloat(dynamicRates.sub1Kw) || 33000;
    const rateSub2 = parseFloat(dynamicRates.sub2Kw) || 66000;
    const rateSub3 = parseFloat(dynamicRates.sub3Kw) || 78000;
    const rateCostPerKw = parseFloat(dynamicRates.ratePerKw) || 55000;

    let subsidy = 0;
    if (currentPropertyType === 'residential') {
      if (kwVal < 1.8) {
        subsidy = rateSub1;
      } else if (kwVal < 2.8) {
        subsidy = rateSub2;
      } else {
        subsidy = rateSub3;
      }
      if (calcSubsidyAmount) {
        const prefix = currentLang === 'hi' ? 'मान्य सब्सिडी: ' : 'Eligible Subsidy: ';
        calcSubsidyAmount.textContent = `${prefix}₹${subsidy.toLocaleString('en-IN')}`;
      }
    } else {
      if (calcSubsidyAmount) {
        calcSubsidyAmount.textContent = currentLang === 'hi' 
          ? 'कमर्शियल टैक्स लाभ: 40% Accelerated Depreciation' 
          : 'Commercial Tax Benefit: 40% Accelerated Depreciation';
      }
    }

    // CO2 offset in metric tons per year
    const annualSolarUnits = kwVal * sunHours * 365 * 0.85;
    const co2TonsPerYear = ((annualSolarUnits * 0.82) / 1000).toFixed(1);
    const treesEquivalent = Math.round(parseFloat(co2TonsPerYear) * 24);

    // Estimated payback in years (Gross cost minus subsidy)
    const grossCost = kwVal * rateCostPerKw;
    const netInvestment = Math.max(0, grossCost - subsidy);
    const paybackYears = (netInvestment / Math.max(firstYearSavings, 1)).toFixed(1);

    // Format output strings according to language
    const panelsWord = currentLang === 'hi' ? 'पैनल्स' : 'Panels';
    const sqftWord = currentLang === 'hi' ? 'वर्ग फुट' : 'sq ft';
    const tonsWord = currentLang === 'hi' ? 'टन' : 'Tons';
    const treesWord = currentLang === 'hi' ? 'पेड़' : 'Trees';
    const yearsWord = currentLang === 'hi' ? 'वर्ष' : 'Years';

    if (calc25YearSavings) calc25YearSavings.textContent = `₹${total25YearSavings.toLocaleString('en-IN')}`;
    if (calcYearlySavings) calcYearlySavings.textContent = `₹${firstYearSavings.toLocaleString('en-IN')}`;
    if (calcPanelsCount) calcPanelsCount.textContent = `${panelsCount} ${panelsWord}`;
    if (calcSystemKw) calcSystemKw.textContent = `${systemSizeKw} kW`;
    if (calcRoofSpace) calcRoofSpace.textContent = `${roofSpaceNeeded.toLocaleString('en-IN')} ${sqftWord}`;
    if (calcCo2Offset) calcCo2Offset.textContent = `${co2TonsPerYear} ${tonsWord} (${treesEquivalent} ${treesWord})`;
    if (calcPayback) calcPayback.textContent = `${paybackYears} ${yearsWord}`;

    // Bill comparison calculations (Current vs With Solar)
    const solarBillMonthly = Math.max(150, Math.round(monthlyBill * (1 - offsetPercentage)));
    const savingsPercent = Math.round(((monthlyBill - solarBillMonthly) / monthlyBill) * 100);
    const barWidthPercent = Math.max(8, Math.min(100, Math.round((solarBillMonthly / monthlyBill) * 100)));

    const cbarCurrentVal = document.getElementById('cbarCurrentVal');
    const cbarSolarVal = document.getElementById('cbarSolarVal');
    const cbarSolarFill = document.getElementById('cbarSolarFill');
    const calcSavingsPercentBadge = document.getElementById('calcSavingsPercentBadge');

    const moSuffix = currentLang === 'hi' ? '/माह' : '/mo';
    if (cbarCurrentVal) cbarCurrentVal.textContent = `₹${monthlyBill.toLocaleString('en-IN')}${moSuffix}`;
    if (cbarSolarVal) cbarSolarVal.textContent = `₹${solarBillMonthly.toLocaleString('en-IN')}${moSuffix}`;
    if (cbarSolarFill) cbarSolarFill.style.width = `${barWidthPercent}%`;
    if (calcSavingsPercentBadge) {
      calcSavingsPercentBadge.textContent = currentLang === 'hi' 
        ? `~${savingsPercent}% बचत` 
        : `~${savingsPercent}% Savings`;
    }
  }

  if (billRangeInput) {
    billRangeInput.addEventListener('input', updateSolarCalculations);
  }

  if (sunHoursSelect) {
    sunHoursSelect.addEventListener('change', () => {
      if (sunHoursDisplay) {
        sunHoursDisplay.textContent = `${sunHoursSelect.value} hrs/day`;
      }
      updateSolarCalculations();
    });
  }

  if (btnResidential && btnCommercial) {
    btnResidential.addEventListener('click', () => {
      btnResidential.classList.add('active');
      btnCommercial.classList.remove('active');
      currentPropertyType = 'residential';
      billRangeInput.min = 1000;
      billRangeInput.max = 25000;
      billRangeInput.step = 250;
      billRangeInput.value = 3500;
      updateSolarCalculations();
    });

    btnCommercial.addEventListener('click', () => {
      btnCommercial.classList.add('active');
      btnResidential.classList.remove('active');
      currentPropertyType = 'commercial';
      billRangeInput.min = 5000;
      billRangeInput.max = 150000;
      billRangeInput.step = 1000;
      billRangeInput.value = 15000;
      updateSolarCalculations();
    });
  }

  /* --------------------------------------------------------------------------
     5. Video Modal ("How it works")
     -------------------------------------------------------------------------- */
  const videoModal = document.getElementById('videoModal');
  const heroPlayVideoBtn = document.getElementById('heroPlayVideoBtn');
  const closeVideoModal = document.getElementById('closeVideoModal');
  const videoIframe = document.getElementById('videoIframe');

  if (heroPlayVideoBtn && videoModal) {
    heroPlayVideoBtn.addEventListener('click', () => {
      videoIframe.src = "https://www.youtube.com/embed/1kUE0BZtTRc?autoplay=1&rel=0";
      videoModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });

    closeVideoModal.addEventListener('click', () => {
      videoModal.classList.remove('active');
      videoIframe.src = "";
      document.body.style.overflow = '';
    });
  }

  /* --------------------------------------------------------------------------
     6. Form Submissions & Toast Notifications
     -------------------------------------------------------------------------- */
  const toastNotification = document.getElementById('toastNotification');
  const toastMessage = document.getElementById('toastMessage');

  function showToast(message) {
    if (!toastNotification || !message) return;
    if (message.includes('Website language') || message.includes('पूर्ण रूप से हिन्दी')) return;
    toastMessage.textContent = message;
    toastNotification.classList.add('show');

    setTimeout(() => {
      toastNotification.classList.remove('show');
    }, 4500);
  }

  /* --------------------------------------------------------------------------
     6. Lead Management & Form Submissions
     -------------------------------------------------------------------------- */
  function recordLead(lead) {
    try {
      const existing = JSON.parse(localStorage.getItem('demo_leads') || '[]');
      const newLead = {
        id: 'lead-' + Date.now(),
        date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
        name: lead.name || 'Anonymous',
        phone: lead.phone || '',
        source: lead.source || 'General Inquiry',
        details: lead.details || ''
      };
      existing.unshift(newLead);
      localStorage.setItem('demo_leads', JSON.stringify(existing));

      // Optional: Post to Google Sheet Web App if configured
      const sheetUrl = localStorage.getItem('demo_google_sheet_url');
      if (sheetUrl && sheetUrl.startsWith('http')) {
        fetch(sheetUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            type: 'CUSTOMER_LEAD',
            ...newLead
          })
        }).catch(err => console.log('Sheet sync notice:', err));
      }
    } catch (e) {
      console.error('Lead record error:', e);
    }
  }

  // Consultation Form
  const consultationForm = document.getElementById('consultationForm');
  if (consultationForm) {
    consultationForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('consultName').value;
      const phone = document.getElementById('consultPhone').value;
      const bill = document.getElementById('monthlyBillRange') ? document.getElementById('monthlyBillRange').value : '';

      recordLead({
        name: name,
        phone: phone,
        source: 'Free Site Survey Form',
        details: `Monthly Bill: ₹${bill}`
      });

      const msg = currentLang === 'hi' 
        ? `धन्यवाद ${name}! मुफ्त सोलर साइट सर्वे के लिए आपका अनुरोध प्राप्त हुआ (${phone})। हमारे इंजीनियर जल्द ही संपर्क करेंगे।`
        : `Thank you ${name}! Free Solar Site Survey request received for ${phone}. Our engineers will contact you shortly.`;
      showToast(msg);
      consultationForm.reset();
    });
  }

  // Proposal Button from Calculator
  const openProposalModalBtn = document.getElementById('openProposalModalBtn');
  if (openProposalModalBtn) {
    openProposalModalBtn.addEventListener('click', () => {
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
        const nameInput = document.getElementById('consultName');
        if (nameInput) setTimeout(() => nameInput.focus(), 600);
      }
    });
  }

  // Newsletter / Callback Form
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const phone = document.getElementById('newsletterPhone').value;

      recordLead({
        name: 'Quick Callback Request',
        phone: phone,
        source: 'Footer Callback',
        details: '15-Minute Callback'
      });

      const msg = currentLang === 'hi'
        ? `कॉल बैक रिक्वेस्ट दर्ज हो गई है (${phone})! हम 15 मिनट में आपसे संपर्क करेंगे।`
        : `Callback request registered for ${phone}! We will call you within 15 minutes.`;
      showToast(msg);
      newsletterForm.reset();
    });
  }

  /* --------------------------------------------------------------------------
     7. Google Drive URL Converter
     -------------------------------------------------------------------------- */
  function convertGoogleDriveUrl(url) {
    if (!url) return 'assets/images/hero-solar.jpg';
    url = url.trim();
    // Direct assets or relative paths
    if (url.startsWith('assets/') || url.startsWith('http://localhost') || url.endsWith('.jpg') || url.endsWith('.png') || url.endsWith('.webp')) {
      return url;
    }
    // Extract Google Drive ID
    const match = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) ||
                  url.match(/[?&]id=([a-zA-Z0-9_-]+)/) ||
                  url.match(/\/d\/([a-zA-Z0-9_-]+)/);
    if (match && match[1]) {
      return `https://lh3.googleusercontent.com/d/${match[1]}`;
    }
    return url;
  }
  window.convertGoogleDriveUrl = convertGoogleDriveUrl;

  /* --------------------------------------------------------------------------
     8. Installation Projects Showcase Manager
     -------------------------------------------------------------------------- */
  const defaultProjects = [
    {
      id: 'proj-1',
      category: 'residential',
      titleHi: '5.4 kW रूफटॉप सोलर सिस्टम - डेमो कॉलोनी',
      titleEn: '5.4 kW Rooftop Solar System - Demo Colony',
      locHi: 'डेमो कॉलोनी, डेमो सिटी',
      locEn: 'Demo Colony, Demo City',
      capacity: '5.4 kW (Tata Solar Mono PERC)',
      imgUrl: 'assets/images/project-civil-lines.jpg',
      highlightsHi: '10 बाइफेशियल पैनल्स, मासिक बिजली बिल ₹5,200 से घटकर शून्य हुआ।',
      highlightsEn: '10 Bifacial Panels, electricity bill reduced from ₹5,200 to near zero.',
      savings: '~90%'
    },
    {
      id: 'proj-2',
      category: 'commercial',
      titleHi: '10 kW कमर्शियल सोलर रूफटॉप - मार्केट रोड',
      titleEn: '10 kW Commercial Solar Rooftop - Market Road',
      locHi: 'मार्केट रोड, डेमो सिटी',
      locEn: 'Market Road, Demo City',
      capacity: '10 kW (UTL Solar Grid-Tie)',
      imgUrl: 'assets/images/project-commercial-roof.jpg',
      highlightsHi: 'दुकान व शोरूम के लिए संपूर्ण ऊर्जा समाधान, 40% टैक्स डेप्रिसिएशन लाभ।',
      highlightsEn: 'Full commercial solution for showroom with 40% accelerated tax depreciation.',
      savings: '~85%'
    },
    {
      id: 'proj-3',
      category: 'industrial',
      titleHi: '25 kW इंडस्ट्रियल सोलर प्लांट - इंडस्ट्रियल एरिया',
      titleEn: '25 kW Industrial Solar Array - Industrial Area',
      locHi: 'इंडस्ट्रियल एरिया, डेमो सिटी',
      locEn: 'Industrial Area, Demo City',
      capacity: '25 kW (Waaree Solar TopCon)',
      imgUrl: 'assets/images/project-industrial-plant.jpg',
      highlightsHi: 'फैक्ट्री यूनिट के लिए भारी डीजल जनरेटर खर्च से 100% छुटकारा।',
      highlightsEn: 'Eliminated heavy diesel generator costs for agro-manufacturing unit.',
      savings: '~90%'
    }
  ];

  let currentProjectFilter = 'all';

  function getCombinedProjects() {
    try {
      const custom = JSON.parse(localStorage.getItem('demo_custom_projects') || '[]');
      return [...custom, ...defaultProjects];
    } catch (e) {
      return defaultProjects;
    }
  }

  function renderProjects(filter = currentProjectFilter) {
    currentProjectFilter = filter;
    const grid = document.getElementById('projectsGrid');
    if (!grid) return;

    const list = getCombinedProjects();
    const filtered = filter === 'all' ? list : list.filter(p => p.category === filter);

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 40px; color: #64748b;">
          <i class="fa-solid fa-solar-panel" style="font-size: 2.2rem; margin-bottom: 12px; color: #0d8244; display: block;"></i>
          ${currentLang === 'hi' ? 'इस श्रेणी में अभी कोई प्रोजेक्ट उपलब्ध नहीं है।' : 'No projects found in this category.'}
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered.map(item => {
      const title = currentLang === 'hi' ? (item.titleHi || item.titleEn) : (item.titleEn || item.titleHi);
      const loc = currentLang === 'hi' ? (item.locHi || item.locEn) : (item.locEn || item.locHi);
      const highlights = currentLang === 'hi' ? (item.highlightsHi || item.highlightsEn || '') : (item.highlightsEn || item.highlightsHi || '');
      const catLabel = item.category === 'residential'
        ? (currentLang === 'hi' ? 'घरेलू (Residential)' : 'Residential')
        : item.category === 'commercial'
        ? (currentLang === 'hi' ? 'कमर्शियल (Commercial)' : 'Commercial')
        : (currentLang === 'hi' ? 'इंडस्ट्रियल (Industrial)' : 'Industrial');

      const cleanImg = convertGoogleDriveUrl(item.imgUrl);
      const waText = encodeURIComponent(`Namaste Demo Solar, mujhe ${title} (${loc}) jaisa solar system lagwana hai. Kripya quote dein.`);

      return `
        <div class="project-card" data-category="${item.category}">
          <div class="project-card-media">
            <img src="${cleanImg}" alt="${title}" class="project-card-img" loading="lazy" onerror="this.src='assets/images/hero-solar.jpg'">
            <span class="project-badge-type">${catLabel}</span>
            <span class="project-badge-capacity"><i class="fa-solid fa-bolt"></i> ${item.capacity}</span>
          </div>
          <div class="project-card-body">
            <div class="project-card-loc">
              <i class="fa-solid fa-location-dot"></i>
              <span>${loc}</span>
            </div>
            <h3 class="project-card-title">${title}</h3>
            <p class="project-card-highlights">${highlights}</p>
            <div class="project-card-footer">
              <span class="project-savings-tag"><i class="fa-solid fa-circle-check"></i> ${currentLang === 'hi' ? 'बिजली बचत:' : 'Savings:'} ${item.savings || '~90%'}</span>
              <a href="https://wa.me/910000000001?text=${waText}" target="_blank" class="project-action-link">
                <span>${currentLang === 'hi' ? 'कोटेशन लें' : 'Get Quote'}</span>
                <i class="fa-solid fa-arrow-right"></i>
              </a>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }
  window.renderProjects = renderProjects;

  // Filter Buttons
  const projectsFilterBar = document.getElementById('projectsFilterBar');
  if (projectsFilterBar) {
    projectsFilterBar.querySelectorAll('.proj-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        projectsFilterBar.querySelectorAll('.proj-filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter') || 'all';
        renderProjects(filter);
      });
    });
  }

  /* --------------------------------------------------------------------------
     8B. Dynamic Product Catalog Management (Add & Remove Products)
     -------------------------------------------------------------------------- */
  const defaultProductsCatalog = [
    {
      id: 'prod-panels',
      category: 'panels',
      brands: ['TATA SOLAR', 'WAAREE'],
      brandColorClass: 'tata-color',
      isBestseller: false,
      imgUrl: 'assets/images/prod-panels.png',
      subHi: 'High Efficiency | Long Life',
      subEn: 'High Efficiency | Long Life',
      titleHi: 'SOLAR PANELS (सोलर पैनल्स)',
      titleEn: 'SOLAR PANELS (High Efficiency)',
      calloutHi: 'अधिक उत्पादन | अधिक बचत',
      calloutEn: 'Higher Generation | Maximum Savings',
      overviewHi: 'उच्चतम दक्षता वाले Monocrystalline PERC एवं N-Type TOPCon हाफ-कट सोलर पैनल्स जो कम धूप और बादलों वाले मौसम में भी अधिकतम बिजली बनाते हैं।',
      overviewEn: 'Ultra-high efficiency Monocrystalline PERC and N-Type TOPCon half-cut solar modules engineered to deliver peak generation even in overcast conditions.',
      featuresHi: [
        '<strong>25+ वर्ष</strong> की लीनियर परफॉरमेंस वारंटी',
        '540W से 580W उच्च क्षमता वाले पैनल्स',
        'एंटी-रिफ्लेक्टिव टफेंड ग्लास (आंधी, ओले रोधी)',
        'PM सूर्य घर योजना सब्सिडी के लिए अधिकृत'
      ],
      featuresEn: [
        '<strong>25+ Years</strong> Linear Performance Warranty',
        '540W to 580W Ultra High Output Modules',
        'Anti-reflective Toughened Glass (Hail & Storm proof)',
        'Fully certified for PM Surya Ghar Subsidy'
      ],
      warrantyHi: '25 Year Warranty',
      warrantyEn: '25 Year Warranty',
      badgeIcon: 'fa-shield',
      btnHi: 'पैनल रेट जानें',
      btnEn: 'Get Panel Rates',
      waMsg: 'Namaste Demo Solar, mujhe Tata/Waaree Solar Panels ke rates aur subsidy jankari chahiye.'
    },
    {
      id: 'prod-inverters',
      category: 'inverters',
      brands: ['UTL SOLAR', 'TATA'],
      brandColorClass: 'utl-color',
      isBestseller: true,
      imgUrl: 'assets/images/prod-inverters.png',
      subHi: 'Smart Energy for a Better Life',
      subEn: 'Smart Energy for a Better Life',
      titleHi: 'INVERTERS (सोलर इनवर्टर्स)',
      titleEn: 'INVERTERS (Grid-Tie & Hybrid)',
      calloutHi: 'स्थिर बिजली | बेहतर परफॉरमेंस',
      calloutEn: 'Stable Power | Top Reliability',
      overviewHi: 'स्मार्ट rMPPT टेक्नोलॉजी युक्त On-Grid (ग्रिड-टाई) एवं Hybrid सोलर इनवर्टर्स जो बिजली कटौती के दौरान 0-सेकंड में बिना किसी झटके के बैकअप चालू करते हैं।',
      overviewEn: 'Smart rMPPT-enabled On-Grid and Hybrid solar inverters delivering instantaneous seamless switchover without power flicker during outages.',
      featuresHi: [
        '<strong>rMPPT तकनीक:</strong> 30% ज्यादा सोलर उत्पादन',
        'On-Grid, Off-Grid एवं Hybrid मॉडल्स उपलब्ध',
        'मल्टी-कलर डिजिटल LCD डिस्प्ले स्क्रीन',
        'हेवी लोड (AC, समर्सिबल, मोटर) चलाने में सक्षम'
      ],
      featuresEn: [
        '<strong>rMPPT Tech:</strong> 30% higher solar generation',
        'Available in On-Grid, Off-Grid & Hybrid models',
        'Multi-color intuitive digital LCD display',
        'Engineered for heavy loads (AC, submersible, motors)'
      ],
      warrantyHi: 'High Efficiency',
      warrantyEn: 'High Efficiency',
      badgeIcon: 'fa-bolt',
      btnHi: 'इनवर्टर रेट जानें',
      btnEn: 'Get Inverter Rates',
      waMsg: 'Namaste Demo Solar, mujhe UTL/Tata Solar Inverter ke bare mein jankari chahiye.'
    },
    {
      id: 'prod-batteries',
      category: 'batteries',
      brands: ['WAAREE', 'UTL SOLAR'],
      brandColorClass: 'waaree-color',
      isBestseller: false,
      imgUrl: 'assets/images/prod-batteries.png',
      subHi: 'Long Life | High Backup',
      subEn: 'Long Life | High Backup',
      titleHi: 'BATTERIES (सोलर बैटरियां)',
      titleEn: 'BATTERIES (Deep Cycle & Lithium)',
      calloutHi: 'लंबी उम्र | ज्यादा बैकअप',
      calloutEn: 'Extended Life | Deep Cycle Backup',
      overviewHi: 'विशेष C10 सोलर डीप-साइकिल टॉल ट्यूबलर बैटरियां एवं मॉडर्न लिथियम फेरोफॉस्फेट (LiFePO4) बैटरियां जो रात में और बारिश के दिनों में भी लंबा बैकअप देती हैं।',
      overviewEn: 'Special C10 rated deep-cycle tall tubular solar batteries and modern LiFePO4 lithium batteries ensuring continuous nighttime and cloudy day backup.',
      featuresHi: [
        '<strong>C10 सोलर रेटिंग:</strong> फास्ट चार्जिंग व लॉन्ग बैकअप',
        'मोटी प्लेट्स से बनी — अत्यधिक लंबी लाइफ साइकिल',
        'बहुत कम पानी की खपत (Low Maintenance)',
        '3 साल से 10 साल तक की आधिकारिक वारंटी'
      ],
      featuresEn: [
        '<strong>C10 Solar Rating:</strong> Fast charge & long backup',
        'Extra thick plates for extended lifecycle',
        'Ultra low maintenance with minimal water topping',
        '3 to 10 years official manufacturer warranty'
      ],
      warrantyHi: 'Long Backup',
      warrantyEn: 'Long Backup',
      badgeIcon: 'fa-battery-full',
      btnHi: 'बैटरी रेट जानें',
      btnEn: 'Get Battery Rates',
      waMsg: 'Namaste Demo Solar, mujhe Waaree/UTL Solar Battery ke rates chahiye.'
    }
  ];

  function getCombinedProductsCatalog() {
    try {
      const custom = JSON.parse(localStorage.getItem('demo_custom_products_catalog') || '[]');
      const deletedIds = JSON.parse(localStorage.getItem('demo_deleted_product_ids') || '[]');
      
      const filteredDefaults = defaultProductsCatalog.filter(p => !deletedIds.includes(p.id));
      const filteredCustom = custom.filter(p => !deletedIds.includes(p.id));
      
      return [...filteredCustom, ...filteredDefaults];
    } catch (e) {
      return defaultProductsCatalog;
    }
  }

  function renderProductsCatalog() {
    const container = document.getElementById('productsGridContainer');
    if (!container) return;

    const list = getCombinedProductsCatalog();
    if (list.length === 0) {
      container.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 50px; background: #ffffff; border-radius: 16px; border: 1px dashed #cbd5e1;">
          <i class="fa-solid fa-boxes-stacked" style="font-size: 2.5rem; color: #0d8244; margin-bottom: 12px; display: block;"></i>
          <p style="color: #64748b; font-size: 1rem; margin: 0;">
            ${currentLang === 'hi' ? 'वर्तमान में कोई उत्पाद उपलब्ध नहीं है। एडमिन मोड से उत्पाद जोड़ें।' : 'No products available. Add products via Admin Mode.'}
          </p>
        </div>
      `;
      return;
    }

    container.innerHTML = list.map(item => {
      const title = currentLang === 'hi' ? (item.titleHi || item.titleEn) : (item.titleEn || item.titleHi);
      const sub = currentLang === 'hi' ? (item.subHi || item.subEn || '') : (item.subEn || item.subHi || '');
      const callout = currentLang === 'hi' ? (item.calloutHi || item.calloutEn || '') : (item.calloutEn || item.calloutHi || '');
      const overview = currentLang === 'hi' ? (item.overviewHi || item.overviewEn || '') : (item.overviewEn || item.overviewHi || '');
      const features = currentLang === 'hi' ? (item.featuresHi || item.featuresEn || []) : (item.featuresEn || item.featuresHi || []);
      const warranty = currentLang === 'hi' ? (item.warrantyHi || item.warrantyEn || 'Warranty') : (item.warrantyEn || item.warrantyHi || 'Warranty');
      const btnText = currentLang === 'hi' ? (item.btnHi || 'रेट जानें') : (item.btnEn || 'Get Rates');
      const waMsg = encodeURIComponent(item.waMsg || `Namaste Demo Solar, mujhe ${title} ke bare mein jankari chahiye.`);

      const brandsHtml = (item.brands || ['DEMO SOLAR']).map(b => `<span class="brand-tag ${item.brandColorClass || 'tata-color'}">${b}</span>`).join(' ');
      const bestsellerHtml = item.isBestseller ? `<div class="product-badge-popular">${currentLang === 'hi' ? 'लोकप्रिय (BESTSELLER)' : 'BESTSELLER'}</div>` : '';
      const cleanImg = convertGoogleDriveUrl(item.imgUrl);

      const featuresHtml = features.map(f => `<li><i class="fa-solid fa-check-double"></i> <span>${f}</span></li>`).join('');

      return `
        <div class="product-highlight-card ${item.isBestseller ? 'featured-product' : ''}" id="${item.id}">
          ${bestsellerHtml}
          <div class="product-brand-ribbon">
            ${brandsHtml}
          </div>
          
          <div class="product-image-box">
            <img src="${cleanImg}" alt="${title}" class="product-real-img" loading="lazy" onerror="this.src='assets/images/prod-panels.png'">
          </div>

          <div class="product-header">
            ${sub ? `<span class="product-sub-slogan">${sub}</span>` : ''}
            <h3 class="product-main-title">${title}</h3>
            ${callout ? `
              <div class="product-hindi-callout">
                <i class="fa-solid fa-circle-check"></i> <span>${callout}</span>
              </div>
            ` : ''}
          </div>

          <p class="product-overview">${overview}</p>

          <ul class="product-features-list">
            ${featuresHtml}
          </ul>

          <div class="product-card-footer">
            <div class="warranty-badge-pill">
              <i class="fa-solid ${item.badgeIcon || 'fa-shield'}"></i> <span>${warranty}</span>
            </div>
            <a href="https://wa.me/910000000001?text=${waMsg}" target="_blank" class="btn btn-primary btn-product">
              <span>${btnText}</span> <i class="fa-solid fa-arrow-right"></i>
            </a>
          </div>
        </div>
      `;
    }).join('');
  }
  window.renderProductsCatalog = renderProductsCatalog;

  /* --------------------------------------------------------------------------
     9. Secret Easter Egg Trigger & PIN Security
     -------------------------------------------------------------------------- */
  const adminPinModal = document.getElementById('adminPinModal');
  const closePinModal = document.getElementById('closePinModal');

  function openPinModal() {
    if (adminPinModal) {
      adminPinModal.classList.add('active');
      document.body.style.overflow = 'hidden';
      resetPinBoxes();
    }
  }

  function closePinModalDialog() {
    if (adminPinModal) {
      adminPinModal.classList.remove('active');
      document.body.style.overflow = '';
      resetPinBoxes();
    }
  }

  // 8-Tap Logo Easter Egg Trigger ONLY
  let logoTaps = 0;
  let logoTapTimer = null;
  const brandLogo = document.getElementById('brandLogo');
  const mobileBrand = document.querySelector('.mobile-brand');

  function handleLogoTap(e) {
    logoTaps++;
    
    // Reset tap counter if inactive for 3.5 seconds
    clearTimeout(logoTapTimer);
    logoTapTimer = setTimeout(() => {
      logoTaps = 0;
    }, 3500);

    // Prevent default jump when tapping rapidly
    if (logoTaps > 1 && e) {
      e.preventDefault();
    }

    // Trigger Admin Mode on 8th tap
    if (logoTaps >= 8) {
      if (e) e.preventDefault();
      logoTaps = 0;
      // If already authenticated during this session, open dashboard directly!
      if (sessionStorage.getItem('demo_admin_authenticated') === 'true') {
        openAdminDashboard();
      } else {
        openPinModal();
      }
    }
  }

  if (brandLogo) {
    brandLogo.addEventListener('click', handleLogoTap);
  }
  if (mobileBrand) {
    mobileBrand.addEventListener('click', handleLogoTap);
  }

  if (closePinModal) {
    closePinModal.addEventListener('click', closePinModalDialog);
  }

  // PIN Keypad Management
  let enteredPin = '';
  const getStoredPin = () => localStorage.getItem('demo_admin_pin') || '1234';

  function updatePinBoxes() {
    const boxes = document.querySelectorAll('.pin-digit-box');
    boxes.forEach((box, idx) => {
      if (idx < enteredPin.length) {
        box.textContent = '●';
        box.classList.add('filled');
      } else {
        box.innerHTML = '&bull;';
        box.classList.remove('filled');
      }
    });
  }

  function resetPinBoxes() {
    enteredPin = '';
    updatePinBoxes();
    const errorText = document.getElementById('pinErrorText');
    if (errorText) errorText.textContent = '';
  }

  function handlePinInput(key) {
    const errorText = document.getElementById('pinErrorText');
    if (errorText) errorText.textContent = '';

    if (key === 'clear') {
      resetPinBoxes();
      return;
    }
    if (key === 'backspace') {
      enteredPin = enteredPin.slice(0, -1);
      updatePinBoxes();
      return;
    }
    if (enteredPin.length < 4 && /^[0-9]$/.test(key)) {
      enteredPin += key;
      updatePinBoxes();

      if (enteredPin.length === 4) {
        setTimeout(verifyAdminPin, 180);
      }
    }
  }

  function verifyAdminPin() {
    if (enteredPin === getStoredPin()) {
      sessionStorage.setItem('demo_admin_authenticated', 'true');
      closePinModalDialog();
      openAdminDashboard();
    } else {
      const wrap = document.getElementById('pinDigitsWrap');
      if (wrap) {
        wrap.classList.add('pin-error-shake');
        setTimeout(() => wrap.classList.remove('pin-error-shake'), 450);
      }
      const errorText = document.getElementById('pinErrorText');
      if (errorText) errorText.textContent = 'गलत पिन! (Wrong PIN - Default is 1234)';
      enteredPin = '';
      setTimeout(updatePinBoxes, 400);
    }
  }

  const pinKeypad = document.getElementById('pinKeypad');
  if (pinKeypad) {
    pinKeypad.querySelectorAll('.keypad-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        handlePinInput(btn.getAttribute('data-key'));
      });
    });
  }

  window.addEventListener('keydown', (e) => {
    if (adminPinModal && adminPinModal.classList.contains('active')) {
      if (e.key >= '0' && e.key <= '9') {
        handlePinInput(e.key);
      } else if (e.key === 'Backspace') {
        handlePinInput('backspace');
      }
    }
  });

  /* --------------------------------------------------------------------------
     10. Admin Dashboard Modal Operations
     -------------------------------------------------------------------------- */
  const adminDashboardModal = document.getElementById('adminDashboardModal');
  const closeAdminDashboard = document.getElementById('closeAdminDashboard');

  function openAdminDashboard() {
    if (adminDashboardModal) {
      adminDashboardModal.classList.add('active');
      document.body.style.overflow = 'hidden';
      loadAdminDashboardData();
    }
  }

  function closeAdminDashboardModal() {
    if (adminDashboardModal) {
      adminDashboardModal.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  if (closeAdminDashboard) {
    closeAdminDashboard.addEventListener('click', closeAdminDashboardModal);
  }

  const adminLogoutBtn = document.getElementById('adminLogoutBtn');
  if (adminLogoutBtn) {
    adminLogoutBtn.addEventListener('click', () => {
      sessionStorage.removeItem('demo_admin_authenticated');
      closeAdminDashboardModal();
      showToast('🔒 एडमिन सेशन लॉक कर दिया गया है। (Admin Locked)');
    });
  }

  // Admin Tab Switcher
  const adminTabBtns = document.querySelectorAll('.admin-tab-btn');
  const adminTabPanes = document.querySelectorAll('.admin-tab-pane');

  adminTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      adminTabBtns.forEach(b => b.classList.remove('active'));
      adminTabPanes.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const targetPane = document.getElementById(btn.getAttribute('data-tab'));
      if (targetPane) targetPane.classList.add('active');
    });
  });

  // Google Drive Live Image Preview
  const projDriveUrl = document.getElementById('projDriveUrl');
  const adminPreviewImg = document.getElementById('adminPreviewImg');
  const adminPreviewStatus = document.getElementById('adminPreviewStatus');

  if (projDriveUrl && adminPreviewImg && adminPreviewStatus) {
    projDriveUrl.addEventListener('input', () => {
      const val = projDriveUrl.value.trim();
      if (!val) {
        adminPreviewImg.style.display = 'none';
        adminPreviewImg.src = '';
        adminPreviewStatus.innerHTML = '<i class="fa-solid fa-image"></i> Google Drive लिंक पेस्ट करने पर यहाँ लाइव फोटो दिखेगी';
        return;
      }

      const converted = convertGoogleDriveUrl(val);
      adminPreviewStatus.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> फोटो लोड हो रही है...';
      adminPreviewImg.style.display = 'block';
      adminPreviewImg.src = converted;

      adminPreviewImg.onload = () => {
        adminPreviewStatus.innerHTML = '<span style="color: #16a34a;"><i class="fa-solid fa-circle-check"></i> फोटो सफलतापूर्वक लोड हो गई! (Ready to display)</span>';
      };
      adminPreviewImg.onerror = () => {
        adminPreviewStatus.innerHTML = '<span style="color: #dc2626;"><i class="fa-solid fa-triangle-exclamation"></i> फोटो लोड नहीं हो सकी। कृपया सुनिश्चित करें कि Google Drive में शेयरिंग "Anyone with the link" सेट है।</span>';
      };
    });
  }

  // Add Installation Project Form
  const adminAddProjectForm = document.getElementById('adminAddProjectForm');
  if (adminAddProjectForm) {
    adminAddProjectForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const titleHi = document.getElementById('projTitleHi').value.trim();
      const titleEn = document.getElementById('projTitleEn').value.trim();
      const locHi = document.getElementById('projLocHi').value.trim();
      const locEn = document.getElementById('projLocEn').value.trim();
      const capacity = document.getElementById('projCapacity').value.trim();
      const category = document.getElementById('projCategory').value;
      const rawDriveUrl = document.getElementById('projDriveUrl').value.trim();
      const highlights = document.getElementById('projHighlights').value.trim();

      const newProject = {
        id: 'custom-' + Date.now(),
        category: category,
        titleHi: titleHi,
        titleEn: titleEn,
        locHi: locHi,
        locEn: locEn,
        capacity: capacity,
        imgUrl: rawDriveUrl,
        highlightsHi: highlights || 'हाई-एफिशिएंसी सोलर सिस्टम, अधिकतम बिजली बचत।',
        highlightsEn: highlights || 'High efficiency solar installation with maximum power output.',
        savings: '~90%'
      };

      const customList = JSON.parse(localStorage.getItem('demo_custom_projects') || '[]');
      customList.unshift(newProject);
      localStorage.setItem('demo_custom_projects', JSON.stringify(customList));

      // Sync to Google Sheet if configured
      const sheetUrl = localStorage.getItem('demo_google_sheet_url');
      if (sheetUrl && sheetUrl.startsWith('http')) {
        fetch(sheetUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            type: 'NEW_PROJECT',
            title: titleEn,
            location: locEn,
            capacity: capacity,
            driveUrl: rawDriveUrl
          })
        }).catch(err => console.log('Sheet notice:', err));
      }

      adminAddProjectForm.reset();
      if (adminPreviewImg) {
        adminPreviewImg.style.display = 'none';
        adminPreviewImg.src = '';
      }
      if (adminPreviewStatus) {
        adminPreviewStatus.innerHTML = '<i class="fa-solid fa-image"></i> Google Drive लिंक पेस्ट करने पर यहाँ लाइव फोटो दिखेगी';
      }

      renderProjects();
      loadAdminDashboardData();
      showToast('🎉 नया प्रोजेक्ट सफलतापूर्वक वेबसाइट पर जुड़ गया है!');
    });
  }

  // Load Existing Custom Projects in Admin
  function renderAdminExistingProjects() {
    const container = document.getElementById('adminExistingProjectsList');
    if (!container) return;
    const customList = JSON.parse(localStorage.getItem('demo_custom_projects') || '[]');

    if (customList.length === 0) {
      container.innerHTML = '<p style="color: #94a3b8; font-size: 0.85rem;">अभी कोई अतिरिक्त कस्टम प्रोजेक्ट नहीं जोड़ा गया है। डिफ़ॉल्ट 3 प्रोजेक्ट्स लाइव हैं।</p>';
      return;
    }

    container.innerHTML = customList.map((p, idx) => `
      <div style="display: flex; align-items: center; justify-content: space-between; padding: 10px 14px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; margin-bottom: 8px;">
        <div style="display: flex; align-items: center; gap: 12px;">
          <img src="${convertGoogleDriveUrl(p.imgUrl)}" style="width: 44px; height: 44px; border-radius: 6px; object-fit: cover;" onerror="this.src='assets/images/hero-solar.jpg'">
          <div>
            <strong style="color: #0f172a; font-size: 0.9rem; display: block;">${p.titleEn}</strong>
            <span style="color: #64748b; font-size: 0.78rem;">${p.locEn} • ${p.capacity}</span>
          </div>
        </div>
        <button type="button" class="admin-btn-action btn-danger" onclick="deleteCustomProject('${p.id}')" style="padding: 6px 12px; font-size: 0.78rem;">
          <i class="fa-solid fa-trash-can"></i> डिलीट
        </button>
      </div>
    `).join('');
  }

  window.deleteCustomProject = function(id) {
    if (confirm('क्या आप सचमुच इस प्रोजेक्ट को हटाना चाहते हैं?')) {
      let customList = JSON.parse(localStorage.getItem('demo_custom_projects') || '[]');
      customList = customList.filter(p => p.id !== id);
      localStorage.setItem('demo_custom_projects', JSON.stringify(customList));
      renderAdminExistingProjects();
      renderProjects();
      showToast('प्रोजेक्ट हटा दिया गया है।');
    }
  };

  /* --------------------------------------------------------------------------
     10B. Product Admin Management Operations (Add & Delete)
     -------------------------------------------------------------------------- */
  // Product Google Drive Preview
  const adminProdDriveUrl = document.getElementById('adminProdDriveUrl');
  const adminProdPreviewImg = document.getElementById('adminProdPreviewImg');
  const adminProdPreviewStatus = document.getElementById('adminProdPreviewStatus');

  if (adminProdDriveUrl && adminProdPreviewImg && adminProdPreviewStatus) {
    adminProdDriveUrl.addEventListener('input', () => {
      const val = adminProdDriveUrl.value.trim();
      if (!val) {
        adminProdPreviewImg.style.display = 'none';
        adminProdPreviewImg.src = '';
        adminProdPreviewStatus.innerHTML = '<i class="fa-solid fa-image"></i> Google Drive लिंक पेस्ट करने पर यहाँ प्रोडक्ट फोटो दिखेगी';
        return;
      }
      const converted = convertGoogleDriveUrl(val);
      adminProdPreviewStatus.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> फोटो लोड हो रही है...';
      adminProdPreviewImg.style.display = 'block';
      adminProdPreviewImg.src = converted;

      adminProdPreviewImg.onload = () => {
        adminProdPreviewStatus.innerHTML = '<span style="color: #16a34a;"><i class="fa-solid fa-circle-check"></i> फोटो सफलतापूर्वक लोड हो गई! (Ready)</span>';
      };
      adminProdPreviewImg.onerror = () => {
        adminProdPreviewStatus.innerHTML = '<span style="color: #dc2626;"><i class="fa-solid fa-triangle-exclamation"></i> फोटो लोड नहीं हो सकी। Drive पर "Anyone with link" शेयरिंग ऑन करें।</span>';
      };
    });
  }

  // Add Product Form Submit
  const adminAddProductForm = document.getElementById('adminAddProductForm');
  if (adminAddProductForm) {
    adminAddProductForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameHi = document.getElementById('adminProdNameHi').value.trim();
      const nameEn = document.getElementById('adminProdNameEn').value.trim();
      const brand = document.getElementById('adminProdBrand').value;
      const category = document.getElementById('adminProdCategory').value;
      const warranty = document.getElementById('adminProdWarranty').value.trim();
      const driveUrl = document.getElementById('adminProdDriveUrl').value.trim();
      const featuresRaw = document.getElementById('adminProdFeatures').value.trim();
      const overviewHi = document.getElementById('adminProdOverviewHi').value.trim();
      const overviewEn = document.getElementById('adminProdOverviewEn').value.trim();

      const featuresArr = featuresRaw.split(',').map(f => f.trim()).filter(f => f.length > 0);

      const newProd = {
        id: 'custom-prod-' + Date.now(),
        category: category,
        brands: [brand],
        brandColorClass: brand.toLowerCase().includes('tata') ? 'tata-color' : brand.toLowerCase().includes('utl') ? 'utl-color' : 'waaree-color',
        isBestseller: false,
        imgUrl: driveUrl,
        subHi: `${brand} High Efficiency Series`,
        subEn: `${brand} High Efficiency Series`,
        titleHi: nameHi,
        titleEn: nameEn,
        calloutHi: 'अधिक उत्पादन | 100% वारंटी',
        calloutEn: 'Peak Efficiency | Official Warranty',
        overviewHi: overviewHi || 'DEMO SOLAR द्वारा प्रमाणित उच्च गुणवत्ता युक्त सौर उपकरण।',
        overviewEn: overviewEn || 'Certified high efficiency solar equipment supplied by DEMO SOLAR.',
        featuresHi: featuresArr,
        featuresEn: featuresArr,
        warrantyHi: warranty,
        warrantyEn: warranty,
        badgeIcon: category === 'inverters' ? 'fa-bolt' : category === 'batteries' ? 'fa-battery-full' : 'fa-shield',
        btnHi: 'रेट जानें',
        btnEn: 'Get Rates',
        waMsg: `Namaste Demo Solar, mujhe ${nameEn} (${brand}) ke rates aur jankari chahiye.`
      };

      const customList = JSON.parse(localStorage.getItem('demo_custom_products_catalog') || '[]');
      customList.unshift(newProd);
      localStorage.setItem('demo_custom_products_catalog', JSON.stringify(customList));

      adminAddProductForm.reset();
      if (adminProdPreviewImg) {
        adminProdPreviewImg.style.display = 'none';
        adminProdPreviewImg.src = '';
      }
      if (adminProdPreviewStatus) {
        adminProdPreviewStatus.innerHTML = '<i class="fa-solid fa-image"></i> Google Drive लिंक पेस्ट करने पर यहाँ प्रोडक्ट फोटो दिखेगी';
      }

      renderProductsCatalog();
      renderAdminExistingProductsList();
      showToast(currentLang === 'hi' ? '🎉 नया प्रोडक्ट सफलतापूर्वक वेबसाइट पर जुड़ गया है!' : '🎉 New product added successfully to the website!');
    });
  }

  // Render Admin Existing Products List with Delete Buttons
  function renderAdminExistingProductsList() {
    const container = document.getElementById('adminExistingProductsList');
    if (!container) return;

    const list = getCombinedProductsCatalog();
    if (list.length === 0) {
      container.innerHTML = `<p style="color: #94a3b8; font-size: 0.85rem;" data-i18n="admin_no_prods">${currentLang === 'hi' ? 'अभी कोई उत्पाद नहीं है।' : 'No products available.'}</p>`;
      return;
    }

    container.innerHTML = list.map(p => {
      const title = currentLang === 'hi' ? (p.titleHi || p.titleEn) : (p.titleEn || p.titleHi);
      const brand = (p.brands && p.brands[0]) ? p.brands[0] : 'SOLAR';
      const cleanImg = convertGoogleDriveUrl(p.imgUrl);
      const deleteText = currentLang === 'hi' ? 'हटाएं (Delete)' : 'Delete';

      return `
        <div style="display: flex; align-items: center; justify-content: space-between; padding: 10px 14px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; margin-bottom: 8px;">
          <div style="display: flex; align-items: center; gap: 12px;">
            <img src="${cleanImg}" style="width: 44px; height: 44px; border-radius: 6px; object-fit: contain; background: #ffffff; padding: 2px; border: 1px solid #e2e8f0;" onerror="this.src='assets/images/prod-panels.png'">
            <div>
              <strong style="color: #0f172a; font-size: 0.9rem; display: block;">${title}</strong>
              <span style="color: #64748b; font-size: 0.78rem;">${brand} • ${p.warrantyEn || p.warrantyHi || ''}</span>
            </div>
          </div>
          <button type="button" class="admin-btn-action btn-danger" onclick="deleteProductItem('${p.id}')" style="padding: 6px 12px; font-size: 0.78rem;">
            <i class="fa-solid fa-trash-can"></i> ${deleteText}
          </button>
        </div>
      `;
    }).join('');
  }
  window.renderAdminExistingProductsList = renderAdminExistingProductsList;

  window.deleteProductItem = function(id) {
    const confirmMsg = currentLang === 'hi' 
      ? 'क्या आप सचमुच इस प्रोडक्ट को वेबसाइट से हटाना चाहते हैं?' 
      : 'Are you sure you want to remove this product from the website?';
    if (confirm(confirmMsg)) {
      // 1. If in custom products, remove from demo_custom_products_catalog
      let customList = JSON.parse(localStorage.getItem('demo_custom_products_catalog') || '[]');
      customList = customList.filter(p => p.id !== id);
      localStorage.setItem('demo_custom_products_catalog', JSON.stringify(customList));

      // 2. Also add to demo_deleted_product_ids so default products can also be hidden
      let deletedIds = JSON.parse(localStorage.getItem('demo_deleted_product_ids') || '[]');
      if (!deletedIds.includes(id)) {
        deletedIds.push(id);
        localStorage.setItem('demo_deleted_product_ids', JSON.stringify(deletedIds));
      }

      renderProductsCatalog();
      renderAdminExistingProductsList();
      showToast(currentLang === 'hi' ? 'प्रोडक्ट हटा दिया गया है।' : 'Product removed from website.');
    }
  };

  // Reset Default Products Button
  const btnResetDefaultProds = document.getElementById('btnResetDefaultProds');
  if (btnResetDefaultProds) {
    btnResetDefaultProds.addEventListener('click', () => {
      localStorage.removeItem('demo_deleted_product_ids');
      renderProductsCatalog();
      renderAdminExistingProductsList();
      showToast(currentLang === 'hi' ? 'डिफ़ॉल्ट उत्पाद रीस्टोर हो गए हैं।' : 'Default products restored.');
    });
  }

  // Subsidy & Rates Form
  const adminSubsidyForm = document.getElementById('adminSubsidyForm');
  if (adminSubsidyForm) {
    adminSubsidyForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const rates = {
        sub1Kw: document.getElementById('sub1Kw').value,
        sub2Kw: document.getElementById('sub2Kw').value,
        sub3Kw: document.getElementById('sub3Kw').value,
        subUpState: document.getElementById('subUpState').value,
        ratePerKw: document.getElementById('ratePerKw').value
      };
      localStorage.setItem('demo_rates', JSON.stringify(rates));
      updateSolarCalculations();
      showToast('✅ सब्सिडी व दरें सफलतापूर्वक अपडेट हो गईं!');
    });
  }

  // Load Leads in Admin
  function renderAdminLeads() {
    const tbody = document.getElementById('adminLeadsTableBody');
    const countBadge = document.getElementById('adminLeadsCount');
    if (!tbody) return;

    const leads = JSON.parse(localStorage.getItem('demo_leads') || '[]');
    if (countBadge) countBadge.textContent = leads.length;

    if (leads.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="5" style="text-align: center; color: #94a3b8; padding: 24px;">
            अभी कोई नई इन्क्वायरी नहीं है।
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = leads.map(l => {
      const cleanPhone = (l.phone || '').replace(/\D/g, '');
      const waLink = `https://wa.me/91${cleanPhone}?text=${encodeURIComponent('Namaste ' + l.name + ', Demo Solar LLP Demo City se aapki solar inquiry ke baare mein baat karni hai.')}`;
      return `
        <tr>
          <td><span style="font-size: 0.78rem; color: #64748b;">${l.date}</span></td>
          <td><strong>${l.name}</strong></td>
          <td><a href="tel:${cleanPhone}" style="color: #0284c7; font-weight: 600;">${l.phone}</a></td>
          <td><span style="font-size: 0.8rem; color: #475569;">${l.source} (${l.details || ''})</span></td>
          <td>
            <a href="${waLink}" target="_blank" class="admin-lead-wa-btn">
              <i class="fa-brands fa-whatsapp"></i> Chat
            </a>
          </td>
        </tr>
      `;
    }).join('');
  }

  // Export Leads to CSV
  const btnExportLeads = document.getElementById('btnExportLeads');
  if (btnExportLeads) {
    btnExportLeads.addEventListener('click', () => {
      const leads = JSON.parse(localStorage.getItem('demo_leads') || '[]');
      if (leads.length === 0) {
        alert('एक्सपोर्ट करने के लिए कोई लीड्स उपलब्ध नहीं हैं।');
        return;
      }
      let csv = 'Date,Customer Name,Phone,Source,Details\n';
      leads.forEach(l => {
        csv += `"${l.date}","${l.name}","${l.phone}","${l.source}","${(l.details || '').replace(/"/g, '""')}"\n`;
      });
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Demo_Solar_Leads_${new Date().toISOString().slice(0,10)}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    });
  }

  // Clear Leads
  const btnClearLeads = document.getElementById('btnClearLeads');
  if (btnClearLeads) {
    btnClearLeads.addEventListener('click', () => {
      if (confirm('क्या आप सभी लीड्स हटाना चाहते हैं?')) {
        localStorage.removeItem('demo_leads');
        renderAdminLeads();
        showToast('लीड्स लिस्ट खाली कर दी गई है।');
      }
    });
  }

  // Google Sheet Web App URL Save
  const btnSaveSheetUrl = document.getElementById('btnSaveSheetUrl');
  const googleSheetWebAppUrl = document.getElementById('googleSheetWebAppUrl');
  if (btnSaveSheetUrl && googleSheetWebAppUrl) {
    btnSaveSheetUrl.addEventListener('click', () => {
      localStorage.setItem('demo_google_sheet_url', googleSheetWebAppUrl.value.trim());
      showToast('Google Sheet Web App URL सुरक्षित हो गया!');
    });
  }

  // Copy Apps Script Code
  const btnCopySheetCode = document.getElementById('btnCopySheetCode');
  const appsScriptCodeSnippet = document.getElementById('appsScriptCodeSnippet');
  if (btnCopySheetCode && appsScriptCodeSnippet) {
    btnCopySheetCode.addEventListener('click', () => {
      navigator.clipboard.writeText(appsScriptCodeSnippet.innerText).then(() => {
        btnCopySheetCode.textContent = 'Copied! ✓';
        setTimeout(() => btnCopySheetCode.textContent = 'Copy Code', 2000);
      });
    });
  }

  // Change PIN Form
  const adminChangePinForm = document.getElementById('adminChangePinForm');
  if (adminChangePinForm) {
    adminChangePinForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const curr = document.getElementById('currentPinInput').value;
      const n1 = document.getElementById('newPinInput').value;
      const n2 = document.getElementById('confirmPinInput').value;

      if (curr !== getStoredPin()) {
        alert('वर्तमान PIN सही नहीं है!');
        return;
      }
      if (n1.length !== 4 || !/^\d{4}$/.test(n1)) {
        alert('नया PIN ठीक 4 अंकों का होना चाहिए!');
        return;
      }
      if (n1 !== n2) {
        alert('दोनों नए PIN मैच नहीं हो रहे हैं!');
        return;
      }

      localStorage.setItem('demo_admin_pin', n1);
      adminChangePinForm.reset();
      showToast('🔑 नया Security PIN सफलतापूर्वक सेट हो गया!');
    });
  }

  function loadAdminDashboardData() {
    renderAdminExistingProjects();
    renderAdminExistingProductsList();
    renderAdminLeads();

    // Populate saved rates
    const savedRates = JSON.parse(localStorage.getItem('demo_rates') || '{}');
    if (savedRates.sub1Kw && document.getElementById('sub1Kw')) document.getElementById('sub1Kw').value = savedRates.sub1Kw;
    if (savedRates.sub2Kw && document.getElementById('sub2Kw')) document.getElementById('sub2Kw').value = savedRates.sub2Kw;
    if (savedRates.sub3Kw && document.getElementById('sub3Kw')) document.getElementById('sub3Kw').value = savedRates.sub3Kw;
    if (savedRates.subUpState && document.getElementById('subUpState')) document.getElementById('subUpState').value = savedRates.subUpState;
    if (savedRates.ratePerKw && document.getElementById('ratePerKw')) document.getElementById('ratePerKw').value = savedRates.ratePerKw;

    // Populate Google Sheet URL
    const savedSheetUrl = localStorage.getItem('demo_google_sheet_url') || '';
    if (googleSheetWebAppUrl) googleSheetWebAppUrl.value = savedSheetUrl;
  }

  /* --------------------------------------------------------------------------
     11. Floating Mobile Dock Smooth Scrolling
     -------------------------------------------------------------------------- */
  const dockCalcBtn = document.getElementById('dockCalcBtn');
  if (dockCalcBtn) {
    dockCalcBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.getElementById('calculator');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  }

  const dockSurveyBtn = document.getElementById('dockSurveyBtn');
  if (dockSurveyBtn) {
    dockSurveyBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.getElementById('contact');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // Generic close modal on backdrop click or ESC key
  window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal-overlay')) {
      e.target.classList.remove('active');
      document.body.style.overflow = '';
      if (videoIframe) videoIframe.src = "";
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay').forEach(modal => {
        modal.classList.remove('active');
      });
      closeMobileMenu();
      if (videoIframe) videoIframe.src = "";
    }
  });

  // Apply initial saved language on load & render projects & products
  applyLanguage(currentLang);
  renderProjects();
  renderProductsCatalog();

});
