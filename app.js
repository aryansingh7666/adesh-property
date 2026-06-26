document.addEventListener('DOMContentLoaded', () => {
  // Navbar scroll effect
  window.addEventListener('scroll', () => {
    const navbar = document.querySelector('nav');
    const header = document.querySelector('.navbar'); // keep original logic for classes just in case, but follow prompt precisely for the styles
    if(window.scrollY > 80) {
      if(header) header.classList.add('scrolled');
      if(navbar) {
        navbar.style.backdropFilter = 'blur(20px)';
        navbar.style.boxShadow = '0 4px 30px rgba(0,0,0,0.12)';
      }
    } else {
      if(header) header.classList.remove('scrolled');
      if(navbar) {
        navbar.style.backdropFilter = 'none';
        navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.08)';
      }
    }
  });

  // Mobile Hamburger Toggle
  const hamburger = document.querySelector('.hamburger');
  const mobileOverlay = document.querySelector('.mobile-overlay');
  const closeBtn = document.querySelector('.mobile-overlay .close-btn');

  if (hamburger && mobileOverlay) {
    hamburger.addEventListener('click', () => {
      mobileOverlay.classList.add('active');
    });
  }

  if (closeBtn && mobileOverlay) {
    closeBtn.addEventListener('click', () => {
      mobileOverlay.classList.remove('active');
    });
  }

  // Active link highlight
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-links a, .mobile-overlay a');
  navLinks.forEach(link => {
    const linkPath = link.getAttribute('href');
    if (linkPath === currentPath) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // Favorite Heart Toggle
  const favButtons = document.querySelectorAll('.property-card-fav');
  favButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      e.preventDefault();
      btn.classList.toggle('active');
      const icon = btn.querySelector('svg');
      if (btn.classList.contains('active')) {
        icon.style.fill = '#D94040';
        icon.style.stroke = '#D94040';
      } else {
        icon.style.fill = 'none';
        icon.style.stroke = 'currentColor';
      }
    });
  });

  // Detail Page Tabs
  const tabButtons = document.querySelectorAll('.detail-tab-btn');
  const tabPanes = document.querySelectorAll('.detail-tab-pane');

  if (tabButtons.length > 0) {
    tabButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const tabId = btn.getAttribute('data-tab');
        
        tabButtons.forEach(b => b.classList.remove('active'));
        tabPanes.forEach(p => p.classList.remove('active'));

        btn.classList.add('active');
        const activePane = document.getElementById(tabId);
        if (activePane) {
          activePane.classList.add('active');
        }
      });
    });
  }

  // Detail Gallery Image Swapping
  const thumbnails = document.querySelectorAll('.detail-thumbnail-wrapper');
  const mainImage = document.querySelector('.detail-main-image');

  if (thumbnails.length > 0 && mainImage) {
    thumbnails.forEach(thumb => {
      thumb.addEventListener('click', () => {
        thumbnails.forEach(t => t.classList.remove('active'));
        thumb.classList.add('active');
        const newSrc = thumb.getAttribute('data-src');
        if (newSrc) {
          mainImage.setAttribute('src', newSrc);
        }
      });
    });
  }

  // EMI Calculator logic
  const loanAmtSlider = document.getElementById('emi-loan');
  const loanAmtVal = document.getElementById('emi-loan-val');
  const interestSlider = document.getElementById('emi-interest');
  const interestVal = document.getElementById('emi-interest-val');
  const tenureSlider = document.getElementById('emi-tenure');
  const tenureVal = document.getElementById('emi-tenure-val');
  const emiResultText = document.getElementById('emi-result-value');
  const emiResultSub = document.getElementById('emi-result-sub-detail');
  
  // Sticky form elements
  const stickyEmiVal = document.getElementById('sticky-emi-val');
  const stickyEmiSub = document.getElementById('sticky-emi-sub');

  function calculateEMI() {
    if (!loanAmtSlider) return;
    
    // Principal Loan Amount
    const P = parseFloat(loanAmtSlider.value) * 100000; // Lacs to Rupees
    // Monthly Interest Rate
    const annualR = parseFloat(interestSlider.value);
    const r = (annualR / 12) / 100;
    // Number of Months
    const N = parseFloat(tenureSlider.value) * 12;

    // EMI formula: [P x R x (1+R)^N]/[(1+R)^N-1]
    let emi = 0;
    if (r > 0) {
      emi = (P * r * Math.pow(1 + r, N)) / (Math.pow(1 + r, N) - 1);
    } else {
      emi = P / N;
    }

    const formattedEMI = Math.round(emi).toLocaleString('en-IN');

    if (emiResultText) {
      emiResultText.textContent = `₹${formattedEMI}`;
    }
    if (emiResultSub) {
      emiResultSub.textContent = `for ${tenureSlider.value} years at ${annualR}% p.a.`;
    }
    
    if (stickyEmiVal) {
      stickyEmiVal.textContent = `Estimated EMI: ₹${formattedEMI}/month`;
    }
    if (stickyEmiSub) {
      stickyEmiSub.textContent = `Based on 80% loan at ${annualR}% for ${tenureSlider.value} yrs`;
    }
  }

  if (loanAmtSlider) {
    loanAmtSlider.addEventListener('input', () => {
      loanAmtVal.textContent = `${loanAmtSlider.value} Lacs`;
      calculateEMI();
    });
    interestSlider.addEventListener('input', () => {
      interestVal.textContent = `${interestSlider.value}%`;
      calculateEMI();
    });
    tenureSlider.addEventListener('input', () => {
      tenureVal.textContent = `${tenureSlider.value} Yrs`;
      calculateEMI();
    });

    // Initial calculation
    calculateEMI();
  }

  // Smooth Scroll Animations Observer
  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting) {
          entry.target.classList.add('animate-in');
          observer.unobserve(entry.target);
        }
      });
    }, 
    observerOptions
  );

  document.querySelectorAll('.animate-on-scroll, .slide-from-left, .slide-from-right, .scale-up, .gold-line')
  .forEach(el => observer.observe(el));

  // Scroll active tab link handler for detail page calc link
  const calcLink = document.getElementById('goto-emi-calc');
  if (calcLink) {
    calcLink.addEventListener('click', (e) => {
      e.preventDefault();
      const emiTabBtn = document.querySelector('[data-tab="emi-calculator"]');
      if (emiTabBtn) {
        emiTabBtn.click();
        const tabContainer = document.querySelector('.detail-tabs-bar');
        if (tabContainer) {
          tabContainer.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  }

  // Contact purpose radio pills selection
  const radioPills = document.querySelectorAll('.contact-radio-pill');
  const purposeInput = document.getElementById('contact-purpose');
  
  if (radioPills.length > 0) {
    radioPills.forEach(pill => {
      pill.addEventListener('click', () => {
        radioPills.forEach(p => p.classList.remove('selected'));
        pill.classList.add('selected');
        if (purposeInput) {
          purposeInput.value = pill.getAttribute('data-value');
        }
      });
    });
  }

  // Search filtering logic on properties page
  const searchInput = document.getElementById('prop-search-input');
  const filterLocation = document.getElementById('filter-location');
  const filterType = document.getElementById('filter-type');
  const filterBudget = document.getElementById('filter-budget');
  const filterPurpose = document.getElementById('filter-purpose');
  const searchBtn = document.getElementById('search-btn');
  const clearFilters = document.getElementById('clear-filters');
  const propertyCards = document.querySelectorAll('.property-card');
  const resultsCount = document.getElementById('results-count');

  function filterProperties() {
    let visibleCount = 0;
    const query = searchInput ? searchInput.value.toLowerCase() : '';
    const loc = filterLocation ? filterLocation.value.toLowerCase() : '';
    const type = filterType ? filterType.value.toLowerCase() : '';
    const budget = filterBudget ? filterBudget.value : '';
    const purpose = filterPurpose ? filterPurpose.value.toLowerCase() : '';

    propertyCards.forEach(card => {
      const cardTitle = card.querySelector('.property-card-title').textContent.toLowerCase();
      const cardLoc = card.querySelector('.property-card-location').textContent.toLowerCase();
      const cardType = card.getAttribute('data-type').toLowerCase();
      const cardPrice = parseFloat(card.getAttribute('data-price-val')); // Price in Lacs
      const cardPurpose = card.getAttribute('data-purpose').toLowerCase();
      
      let matchesQuery = true;
      let matchesLoc = true;
      let matchesType = true;
      let matchesBudget = true;
      let matchesPurpose = true;

      // Query Match
      if (query && !cardTitle.includes(query) && !cardLoc.includes(query)) {
        matchesQuery = false;
      }
      // Location Match
      if (loc && !cardLoc.includes(loc)) {
        matchesLoc = false;
      }
      // Type Match
      if (type && !cardType.includes(type)) {
        matchesType = false;
      }
      // Purpose Match
      if (purpose && cardPurpose !== purpose) {
        matchesPurpose = false;
      }
      // Budget Match
      if (budget) {
        if (budget === 'under30l' && cardPrice >= 30) matchesBudget = false;
        else if (budget === '30to50l' && (cardPrice < 30 || cardPrice > 50)) matchesBudget = false;
        else if (budget === '50lto1cr' && (cardPrice < 50 || cardPrice > 100)) matchesBudget = false;
        else if (budget === 'above1cr' && cardPrice <= 100) matchesBudget = false;
        else if (budget === 'under15k' && cardPrice >= 15) matchesBudget = false; // assumed rent prices in cardPrice
        else if (budget === '15kto30k' && (cardPrice < 15 || cardPrice > 30)) matchesBudget = false;
        else if (budget === 'above30k' && cardPrice <= 30) matchesBudget = false;
      }

      if (matchesQuery && matchesLoc && matchesType && matchesBudget && matchesPurpose) {
        card.style.display = 'flex';
        visibleCount++;
      } else {
        card.style.display = 'none';
      }
    });

    if (resultsCount) {
      resultsCount.textContent = `Showing ${visibleCount} Properties`;
    }
  }

  if (searchBtn) {
    searchBtn.addEventListener('click', filterProperties);
  }

  if (searchInput) {
    searchInput.addEventListener('keyup', (e) => {
      if (e.key === 'Enter') filterProperties();
    });
  }

  if (clearFilters) {
    clearFilters.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      if (filterLocation) filterLocation.value = '';
      if (filterType) filterType.value = '';
      if (filterBudget) filterBudget.value = '';
      if (filterPurpose) filterPurpose.value = '';
      filterProperties();
    });
  }

  // Scroll Indicator Hide Logic
  const scrollIndicator = document.querySelector('.scroll-indicator');
  if (scrollIndicator) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 200) {
        scrollIndicator.style.opacity = '0';
      } else {
        scrollIndicator.style.opacity = '1';
      }
    });
  }

  // COUNTER ANIMATION
  function countUp(element, target, duration) {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if(start >= target) {
        element.textContent = target;
        clearInterval(timer);
      } else {
        element.textContent = Math.floor(start);
      }
    }, 16);
  }

  const statsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting) {
          const stat500 = document.querySelector('.stat-500');
          const stat10 = document.querySelector('.stat-10');
          if(stat500) countUp(stat500, 500, 2000);
          if(stat10) countUp(stat10, 10, 1500);
          statsObserver.disconnect();
        }
      });
    },
    { threshold: 0.5 }
  );

  const statBar = document.querySelector('.hero-stat-bar');
  if(statBar) statsObserver.observe(statBar);
});
