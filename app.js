document.addEventListener('DOMContentLoaded', () => {
  // --- Global Constants & State ---
  const totalFrames = 240;
  const preloadedImages = [];
  let loadedCount = 0;
  
  // Easing/Interpolation State
  let targetFrame = 0;
  let easedFrame = 0;
  const easingFactor = 0.085; // Highly responsive, smooth cinematic ease
  let lastScrollY = 0;
  
  // DOM Elements
  const preloader = document.getElementById('preloader');
  const progressBar = document.getElementById('progress-bar');
  const progressText = document.getElementById('progress-text');
  const canvas = document.getElementById('animation-canvas');
  const ctx = canvas.getContext('2d');
  const heroSection = document.getElementById('hero-section');
  const scrollIndicator = document.querySelector('.scroll-indicator');
  const navbar = document.querySelector('.luxury-navbar');

  // Cinematic Overlay Text Elements
  const overlays = [
    { el: document.getElementById('overlay-1'), start: 20, activeEnd: 80, exitEnd: 95 },
    { el: document.getElementById('overlay-2'), start: 100, activeEnd: 160, exitEnd: 175 },
    { el: document.getElementById('overlay-3'), start: 180, activeEnd: 228, exitEnd: 240 }
  ];

  // --- Asynchronous Image Preloader ---
  function preloadImages() {
    return new Promise((resolve) => {
      for (let i = 1; i <= totalFrames; i++) {
        const img = new Image();
        const frameNum = String(i).padStart(3, '0');
        img.src = `./ezgif-frame-${frameNum}.jpg`;
        
        img.onload = () => {
          loadedCount++;
          const progressPercent = Math.min(Math.round((loadedCount / totalFrames) * 100), 100);
          
          progressBar.style.width = `${progressPercent}%`;
          progressText.textContent = `${progressPercent}%`;
          
          if (loadedCount === totalFrames) {
            setTimeout(() => {
              preloader.classList.add('fade-out');
              document.body.style.overflow = 'auto'; // Re-enable scroll
              
              // Smoothly fade in the floating luxury navbar at start
              if (navbar) {
                navbar.style.opacity = '1';
                navbar.style.transform = 'translateY(0)';
              }
              resolve();
            }, 600);
          }
        };

        img.onerror = () => {
          console.error(`Failed to load frame ${frameNum}`);
          loadedCount++; // Prevent deadlock in loading loop
        };

        preloadedImages.push(img);
      }
    });
  }

  // Disable scrolling during preload phase
  document.body.style.overflow = 'hidden';
  if (navbar) {
    navbar.style.opacity = '0';
    navbar.style.transform = 'translateY(-20px)';
    navbar.style.transition = 'opacity 1s ease, transform 1s cubic-bezier(0.16, 1, 0.3, 1)';
  }

  // --- High-Performance Canvas Sizing & COVER Fitting Algorithm ---
  function resizeCanvas() {
    const dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.scale(dpr, dpr);
    
    if (preloadedImages[Math.round(easedFrame)]) {
      renderCanvasFrame(preloadedImages[Math.round(easedFrame)]);
    }
  }

  function renderCanvasFrame(img) {
    if (!img || !img.complete) return;
    
    const canvasWidth = window.innerWidth;
    const canvasHeight = window.innerHeight;
    
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    
    // Billion-Dollar Cover Fit Algorithm: Scales up to cover entire viewport, centered
    const imgWidth = img.width;
    const imgHeight = img.height;
    const imgRatio = imgWidth / imgHeight;
    const canvasRatio = canvasWidth / canvasHeight;
    
    let drawWidth, drawHeight, offsetX, offsetY;
    
    if (imgRatio > canvasRatio) {
      drawHeight = canvasHeight;
      drawWidth = canvasHeight * imgRatio;
      offsetX = (canvasWidth - drawWidth) / 2;
      offsetY = 0;
    } else {
      drawWidth = canvasWidth;
      drawHeight = canvasWidth / imgRatio;
      offsetX = 0;
      offsetY = (canvasHeight - drawHeight) / 2;
    }
    
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  }

  // --- Scroll Percentage Mapping ---
  function updateScrollMapping() {
    const scrollY = window.scrollY;
    const scrollHeight = heroSection.offsetHeight - window.innerHeight;
    
    if (scrollHeight <= 0) return;
    
    const scrollFraction = Math.max(0, Math.min(scrollY / scrollHeight, 1));
    targetFrame = scrollFraction * (totalFrames - 1);

    // Dynamic Navbar Scroll-Hide Controller
    if (navbar) {
      if (scrollY > lastScrollY && scrollY > 100) {
        navbar.classList.add('nav-hidden');
      } else {
        navbar.classList.remove('nav-hidden');
      }

      if (scrollY > 50) {
        navbar.style.background = 'rgba(1, 6, 16, 0.75)';
        navbar.style.borderBottom = '1px solid rgba(255, 255, 255, 0.06)';
      } else {
        navbar.style.background = 'rgba(1, 6, 16, 0.3)';
        navbar.style.borderBottom = '1px solid rgba(255, 255, 255, 0.03)';
      }
    }

    lastScrollY = scrollY;

    // Hide/show initial scroll helper indicator
    if (scrollY > 150) {
      scrollIndicator.classList.add('hide');
    } else {
      scrollIndicator.classList.remove('hide');
    }
  }

  // --- Dynamic Cinematic Text Overlay Controller ---
  function animateOverlays(frameIndex) {
    overlays.forEach(overlay => {
      if (!overlay.el) return;
      
      if (frameIndex >= overlay.start && frameIndex <= overlay.activeEnd) {
        overlay.el.classList.add('active');
        overlay.el.classList.remove('exit');
      } else if (frameIndex > overlay.activeEnd && frameIndex <= overlay.exitEnd) {
        overlay.el.classList.remove('active');
        overlay.el.classList.add('exit');
      } else {
        overlay.el.classList.remove('active');
        overlay.el.classList.remove('exit');
      }
    });
  }

  // --- 60fps requestAnimationFrame Ticker Loop ---
  function tick() {
    const diff = targetFrame - easedFrame;
    
    if (Math.abs(diff) > 0.001) {
      easedFrame += diff * easingFactor;
    } else {
      easedFrame = targetFrame;
    }
    
    const frameIndex = Math.max(0, Math.min(Math.round(easedFrame), totalFrames - 1));
    const activeImage = preloadedImages[frameIndex];
    
    if (activeImage) {
      renderCanvasFrame(activeImage);
    }
    
    animateOverlays(easedFrame);
    
    requestAnimationFrame(tick);
  }

  // Event Listeners for Resize & Scroll
  window.addEventListener('scroll', updateScrollMapping, { passive: true });
  window.addEventListener('resize', resizeCanvas);

  // --- Initializing Animation Loop ---
  preloadImages().then(() => {
    resizeCanvas();
    updateScrollMapping();
    requestAnimationFrame(tick);
    
    // Initialize Scroll Reveal trigger
    initScrollReveal();
  });

  // --- Advanced Dynamic 3D Card Hover & Mouse Tracker ---
  const cards = document.querySelectorAll('.feature-card');
  
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const width = rect.width;
      const height = rect.height;
      
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
      
      const mouseX = (x / width) - 0.5;
      const mouseY = (y / height) - 0.5;
      
      const maxRotate = 14;
      const rotateX = (-mouseY * maxRotate).toFixed(2);
      const rotateY = (mouseX * maxRotate).toFixed(2);
      
      card.style.transform = `perspective(1200px) scale3d(1.035, 1.035, 1.035) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1200px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg)';
      card.style.removeProperty('--mouse-x');
      card.style.removeProperty('--mouse-y');
    });
  });

  // --- Magnetic CTA Button Hover Effect ---
  const ctaBtn = document.getElementById('order-now');
  if (ctaBtn) {
    ctaBtn.addEventListener('mousemove', (e) => {
      const rect = ctaBtn.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const dx = (x - rect.width / 2) * 0.15;
      const dy = (y - rect.height / 2) * 0.15;
      
      ctaBtn.style.transform = `translate(${dx}px, ${dy}px) translateY(-6px)`;
    });
    
    ctaBtn.addEventListener('mouseleave', () => {
      ctaBtn.style.transform = 'translate(0px, 0px) translateY(0px)';
    });
  }

  // --- IntersectionObserver Scroll Reveal ---
  function initScrollReveal() {
    const revealElements = document.querySelectorAll('.scroll-reveal');
    const staggerCards = document.querySelectorAll('.scroll-reveal-stagger');

    const observerOptions = {
      root: null,
      threshold: 0.08, // Dynamic reveal triggers slightly earlier for speed
      rootMargin: '0px 0px -40px 0px'
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    revealElements.forEach(el => revealObserver.observe(el));

    // Stagger showcase cards entry
    const gridObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          staggerCards.forEach((card, index) => {
            setTimeout(() => {
              card.classList.add('active');
            }, index * 180);
          });
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const gridContainer = document.querySelector('.features-grid');
    if (gridContainer) {
      gridObserver.observe(gridContainer);
    }
  }
});
