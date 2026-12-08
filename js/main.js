/**
 * Kingston Phones — Main Client Logic
 * Responsive Navigation, Interactive Diagnostics, Showroom Filter, & Booking Modals
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileDrawer();
  initDiagnosticEngine();
  initShowroomFilters();
  initBookingModal();
  initContactForm();
});

/* -------------------------------------------------------------------------- */
/* 1. Header & Scroll Effects                                                 */
/* -------------------------------------------------------------------------- */
function initNavbar() {
  const header = document.querySelector('.header');
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

/* -------------------------------------------------------------------------- */
/* 2. Mobile Navigation Drawer                                                */
/* -------------------------------------------------------------------------- */
function initMobileDrawer() {
  const hamburgerBtn = document.querySelector('.hamburger-btn');
  const drawer = document.querySelector('.mobile-nav-drawer');
  const closeBtn = document.querySelector('.drawer-close-btn');

  if (!drawer || !hamburgerBtn) return;

  const openDrawer = () => {
    drawer.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeDrawer = () => {
    drawer.classList.remove('open');
    document.body.style.overflow = '';
  };

  hamburgerBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);

  drawer.addEventListener('click', (e) => {
    if (e.target === drawer) closeDrawer();
  });

  document.querySelectorAll('.drawer-link').forEach(link => {
    link.addEventListener('click', closeDrawer);
  });
}

/* -------------------------------------------------------------------------- */
/* 3. Interactive Diagnostic & Quote Engine (NO PRICES DISPLAYED)             */
/* -------------------------------------------------------------------------- */
const DIAGNOSTIC_DATA = {
  iphone: {
    name: 'Apple iPhone (17 / 16 / 15 Series)',
    issues: [
      { id: 'screen', title: 'OLED / Super Retina Display Replacement', time: '30 mins' },
      { id: 'battery', title: 'Certified High-Capacity Battery BMS Service', time: '25 mins' },
      { id: 'camera', title: 'Periscope Camera & TrueDepth Sensor Calibration', time: '45 mins' },
      { id: 'board', title: 'Chip-Level Logic Board / Micro-Soldering', time: 'Same Day' },
      { id: 'liquid', title: 'Ultrasonic Liquid Damage Deoxidation', time: '2-4 hrs' }
    ]
  },
  samsung: {
    name: 'Samsung Galaxy & Foldables (S26 / S25 / Z Fold 7)',
    issues: [
      { id: 'screen', title: 'Dynamic AMOLED 2X Display Module', time: '40 mins' },
      { id: 'fold', title: 'Flexible OLED & Ultra-Thin Glass Micro-Hinge Rebuild', time: 'Same Day' },
      { id: 'battery', title: 'Genuine Samsung High-Density Battery Cell', time: '30 mins' },
      { id: 'charge', title: 'USB-C Port Sub-Board & Power IC Replacement', time: '30 mins' },
      { id: 'board', title: 'Snapdragon 8 Elite PMIC Board Repair', time: 'Same Day' }
    ]
  },
  pixel: {
    name: 'Google Pixel (Pixel 10 / 9 Pro & Fold)',
    issues: [
      { id: 'screen', title: 'Actua OLED Display Assembly Calibration', time: '35 mins' },
      { id: 'battery', title: 'Certified Battery Replacement & Thermals', time: '30 mins' },
      { id: 'board', title: 'Tensor G5 / G4 Component Microsoldering', time: 'Same Day' },
      { id: 'liquid', title: 'Ultrasonic Corrosion Treatment & NAND Recovery', time: '3 hrs' }
    ]
  },
  consoles: {
    name: 'Sony PS5 Pro & Xbox Series X',
    issues: [
      { id: 'hdmi', title: 'HDMI 2.1 4K 120Hz Micro-Soldering Port Repair', time: 'Same Day' },
      { id: 'liquidmetal', title: 'APU Liquid Metal Thermal Overhaul & De-oxidation', time: '1-2 hrs' },
      { id: 'power', title: 'Internal Power Supply & Southbridge IC Repair', time: 'Same Day' },
      { id: 'disc', title: 'Optical Laser Drive Alignment & Motherboard Pair', time: '2 hrs' }
    ]
  },
  handhelds: {
    name: 'Nintendo Switch 2, Steam Deck OLED & ROG Ally X',
    issues: [
      { id: 'drift', title: 'Hall-Effect Electromagnetic Anti-Drift Joysticks', time: '45 mins' },
      { id: 'screen', title: 'OLED HDR Display & Digitizer Replacement', time: '1 hr' },
      { id: 'usbc', title: 'M92T36 / USB-C Fast-Charging IC Microsoldering', time: 'Same Day' },
      { id: 'battery', title: 'High-Density Extended Playtime Battery Service', time: '35 mins' }
    ]
  },
  spatial: {
    name: 'Apple Vision Pro, Meta Quest & DJI Drones',
    issues: [
      { id: 'optics', title: 'Micro-OLED Display Lens Calibration & EyeSight Array', time: '24 hrs' },
      { id: 'gimbal', title: 'DJI 3-Axis Gimbal Micro-Motor & Ribbon Repair', time: 'Same Day' },
      { id: 'lidar', title: 'Spatial Tracking Sensor & Infrared Camera Alignment', time: '2-4 hrs' },
      { id: 'battery', title: 'External Tether Battery Pack & High-Discharge Cell Swap', time: '1 hr' }
    ]
  },
  watches: {
    name: 'Apple Watch Ultra 3 / 2 & Galaxy Watch Ultra',
    issues: [
      { id: 'screen', title: '3000-Nit Sapphire Crystal OLED Display Swap', time: '45 mins' },
      { id: 'seal', title: '100m Hydrostatic Waterproofing & Barometer Reseal', time: '1 hr' },
      { id: 'battery', title: 'High-Capacity Lithium-Cobalt Battery Cell Rework', time: '30 mins' },
      { id: 'sensor', title: 'Optical Heart Rate & ECG Bio-Sensor Flex Repair', time: 'Same Day' }
    ]
  },
  macbook: {
    name: 'Apple MacBook Pro / Air (M-Series Silicon)',
    issues: [
      { id: 'screen', title: 'Liquid Retina XDR Display Replacement', time: 'Same Day' },
      { id: 'battery', title: 'OEM High-Cycle Battery Pack Replacement', time: '1-2 hrs' },
      { id: 'board', title: 'M-Series Logic Board Power Rail Diagnostics', time: '24-48 hrs' },
      { id: 'liquid', title: 'Full Logic Board Liquid Spill Recovery & Data Forensics', time: '24 hrs' }
    ]
  }
};

function initDiagnosticEngine() {
  const deviceButtons = document.querySelectorAll('[data-device-type]');
  const issueSelector = document.getElementById('diagnostic-issues-grid');
  const priceDisplay = document.getElementById('diagnostic-price-val');
  const turnaroundDisplay = document.getElementById('diagnostic-turnaround-val');
  const bookBtn = document.getElementById('diagnostic-book-btn');

  if (!deviceButtons.length || !issueSelector) return;

  let currentDevice = 'iphone';
  let currentIssue = 'screen';

  const updateIssues = (deviceKey) => {
    currentDevice = deviceKey;
    const deviceData = DIAGNOSTIC_DATA[deviceKey];
    if (!deviceData) return;

    issueSelector.innerHTML = '';

    deviceData.issues.forEach((issue, idx) => {
      const btn = document.createElement('button');
      btn.className = `selection-btn ${idx === 0 ? 'selected' : ''}`;
      btn.setAttribute('type', 'button');
      btn.setAttribute('data-issue-id', issue.id);

      btn.innerHTML = `
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.1-3.1a2 2 0 0 0-2.8-2.8l-3.3 3.3a1 1 0 0 0 0 1.4z"/>
          <path d="M10 13l-6 6"/>
          <path d="M3 21l3-3"/>
        </svg>
        <span class="selection-title">${issue.title}</span>
      `;

      btn.addEventListener('click', () => {
        issueSelector.querySelectorAll('.selection-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        currentIssue = issue.id;
        updateSummary(issue);
      });

      issueSelector.appendChild(btn);
    });

    currentIssue = deviceData.issues[0].id;
    updateSummary(deviceData.issues[0]);
  };

  const updateSummary = (issue) => {
    if (priceDisplay) priceDisplay.textContent = 'Enquire for Quote';
    if (turnaroundDisplay) turnaroundDisplay.textContent = issue.time;

    if (bookBtn) {
      const waText = encodeURIComponent(`Hi Kingston Phones! I'd like to enquire about a repair for my ${DIAGNOSTIC_DATA[currentDevice].name} (${issue.title}). Estimated turnaround: ${issue.time}.`);
      bookBtn.setAttribute('href', `https://wa.me/447448931660?text=${waText}`);
    }
  };

  deviceButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      deviceButtons.forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      const dev = btn.getAttribute('data-device-type');
      updateIssues(dev);
    });
  });

  // Init default
  updateIssues('iphone');
}

/* -------------------------------------------------------------------------- */
/* 4. Showroom Filtering Logic                                                */
/* -------------------------------------------------------------------------- */
function initShowroomFilters() {
  const brandPills = document.querySelectorAll('[data-filter-brand]');
  const categoryPills = document.querySelectorAll('[data-filter-cat]');
  const conditionPills = document.querySelectorAll('[data-filter-cond]');
  const searchInput = document.getElementById('showroom-search');
  const productCards = document.querySelectorAll('.product-card');

  if (!productCards.length) return;

  let activeBrand = 'all';
  let activeCat = 'all';
  let activeCond = 'all';
  let searchQuery = '';

  const applyFilters = () => {
    productCards.forEach(card => {
      const cardBrand = card.getAttribute('data-brand') || '';
      const cardCat = card.getAttribute('data-category') || '';
      const cardCond = card.getAttribute('data-condition') || '';
      const cardText = card.textContent.toLowerCase();

      const matchBrand = activeBrand === 'all' || cardBrand === activeBrand;
      const matchCat = activeCat === 'all' || cardCat === activeCat;
      const matchCond = activeCond === 'all' || cardCond === activeCond;
      const matchSearch = !searchQuery || cardText.includes(searchQuery);

      if (matchBrand && matchCat && matchCond && matchSearch) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  };

  const setupPillGroup = (pills, updateFn) => {
    pills.forEach(pill => {
      pill.addEventListener('click', () => {
        pills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        updateFn(pill);
        applyFilters();
      });
    });
  };

  setupPillGroup(brandPills, pill => { activeBrand = pill.getAttribute('data-filter-brand'); });
  setupPillGroup(categoryPills, pill => { activeCat = pill.getAttribute('data-filter-cat'); });
  setupPillGroup(conditionPills, pill => { activeCond = pill.getAttribute('data-filter-cond'); });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.trim().toLowerCase();
      applyFilters();
    });
  }
}

/* -------------------------------------------------------------------------- */
/* 5. Booking Modal System                                                    */
/* -------------------------------------------------------------------------- */
function initBookingModal() {
  const modalBackdrop = document.querySelector('.modal-backdrop');
  const closeBtn = document.querySelector('.modal-close-btn');
  const triggerBtns = document.querySelectorAll('[data-trigger-modal]');

  if (!modalBackdrop) return;

  const openModal = (device = '') => {
    modalBackdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
    const deviceInput = document.getElementById('modal-device');
    if (deviceInput && device) {
      deviceInput.value = device;
    }
  };

  const closeModal = () => {
    modalBackdrop.classList.remove('open');
    document.body.style.overflow = '';
  };

  triggerBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const dev = btn.getAttribute('data-device') || '';
      openModal(dev);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  const modalForm = document.getElementById('modal-booking-form');
  if (modalForm) {
    modalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = modalForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Slot Confirmed! Routing...';
      submitBtn.disabled = true;

      setTimeout(() => {
        alert('Express Laboratory Slot Requested. A technician will WhatsApp or call you within 15 minutes.');
        closeModal();
        modalForm.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
      }, 800);
    });
  }
}

/* -------------------------------------------------------------------------- */
/* 6. Contact Form Validation & Handler                                       */
/* -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;
    btn.innerHTML = 'Sending Priority Request...';
    btn.disabled = true;

    setTimeout(() => {
      alert('Thank you! Your express hardware inquiry has been routed to our Kingston upon Thames cleanroom lab. We will respond shortly.');
      form.reset();
      btn.innerHTML = originalText;
      btn.disabled = false;
    }, 900);
  });
}
