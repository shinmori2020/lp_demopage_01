(function() {
  'use strict';

  // ========================================
  // Header Scroll Effect
  // ========================================
  const header = document.getElementById('header');

  function handleHeaderScroll() {
    if (window.scrollY > 50) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  }

  window.addEventListener('scroll', handleHeaderScroll, { passive: true });

  // ========================================
  // Mobile Menu
  // ========================================
  const menuToggle = document.querySelector('.header__menu-toggle');
  const headerNav = document.querySelector('.header__nav');
  const headerOverlay = document.querySelector('.header__overlay');

  function toggleMobileMenu() {
    menuToggle.classList.toggle('is-open');
    headerNav.classList.toggle('is-open');
    headerOverlay.classList.toggle('is-open');
    document.body.style.overflow = headerNav.classList.contains('is-open') ? 'hidden' : '';
  }

  function closeMobileMenu() {
    menuToggle.classList.remove('is-open');
    headerNav.classList.remove('is-open');
    headerOverlay.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  if (menuToggle && headerNav && headerOverlay) {
    menuToggle.addEventListener('click', toggleMobileMenu);
    headerOverlay.addEventListener('click', closeMobileMenu);

    // Close menu when clicking nav links
    headerNav.querySelectorAll('.header__nav-link').forEach(link => {
      link.addEventListener('click', closeMobileMenu);
    });
  }

  // ========================================
  // Intersection Observer for Animations
  // ========================================
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '50px 0px -20px 0px'
  };

  const animatedElements = document.querySelectorAll('.fade-in, .simple-fade, .heading-mask');

  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        fadeObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Function to check if element is in viewport
  function isInViewport(el) {
    const rect = el.getBoundingClientRect();
    return rect.top < window.innerHeight + 50 && rect.bottom > -50;
  }

  // Function to make element visible with optional delay
  function makeVisible(el, delay = 0) {
    if (el.classList.contains('is-visible')) return;
    setTimeout(() => {
      el.classList.add('is-visible');
    }, delay);
  }

  // Initial check and observe
  animatedElements.forEach(el => {
    fadeObserver.observe(el);
  });

  // After a short delay, force check all elements in viewport
  setTimeout(() => {
    animatedElements.forEach(el => {
      if (isInViewport(el) && !el.classList.contains('is-visible')) {
        const staggerDelay = el.className.match(/stagger-(\d)/);
        const delay = staggerDelay ? parseInt(staggerDelay[1]) * 100 : 0;
        makeVisible(el, delay);
      }
    });
  }, 200);

  // Also check on scroll for any missed elements
  let scrollCheckTimeout;
  window.addEventListener('scroll', function() {
    clearTimeout(scrollCheckTimeout);
    scrollCheckTimeout = setTimeout(() => {
      animatedElements.forEach(el => {
        if (!el.classList.contains('is-visible') && isInViewport(el)) {
          el.classList.add('is-visible');
        }
      });
    }, 50);
  }, { passive: true });

  // ========================================
  // FAQ Accordion
  // ========================================
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-item__question');
    const answer = item.querySelector('.faq-item__answer');
    const answerInner = item.querySelector('.faq-item__answer-inner');

    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');

      // Close all items
      faqItems.forEach(otherItem => {
        otherItem.classList.remove('is-open');
        otherItem.querySelector('.faq-item__answer').style.maxHeight = '0';
      });

      // Open clicked item if it was closed
      if (!isOpen) {
        item.classList.add('is-open');
        answer.style.maxHeight = answerInner.offsetHeight + 24 + 'px';
      }
    });
  });

  // ========================================
  // Showcase Slider
  // ========================================
  const showcaseSlider = document.getElementById('showcaseSlider');
  const showcasePrevBtn = document.getElementById('showcasePrev');
  const showcaseNextBtn = document.getElementById('showcaseNext');

  if (showcaseSlider && showcasePrevBtn && showcaseNextBtn) {
    const showcaseSlides = showcaseSlider.querySelectorAll('.showcase__slide');
    let showcaseCurrentSlide = 0;

    function updateShowcaseSlider() {
      showcaseSlider.style.transform = `translateX(-${showcaseCurrentSlide * 100}%)`;
    }

    showcasePrevBtn.addEventListener('click', () => {
      showcaseCurrentSlide = showcaseCurrentSlide > 0 ? showcaseCurrentSlide - 1 : showcaseSlides.length - 1;
      updateShowcaseSlider();
    });

    showcaseNextBtn.addEventListener('click', () => {
      showcaseCurrentSlide = showcaseCurrentSlide < showcaseSlides.length - 1 ? showcaseCurrentSlide + 1 : 0;
      updateShowcaseSlider();
    });
  }

  // ========================================
  // Smooth Scroll for Navigation
  // ========================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        const headerHeight = header.offsetHeight;
        const targetPosition = targetElement.offsetTop - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

})();
