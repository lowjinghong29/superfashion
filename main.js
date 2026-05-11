/* ========================================
   MAISON VEIL — main.js
   Preloader, scroll engine, animations
   ======================================== */

(function () {
  'use strict';

  // --- Constants ---
  var TOTAL_FRAMES = 193;
  var REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var IS_MOBILE = window.innerWidth < 768;
  var FRAME_PATH = 'frames/frame_';
  var PRIORITY_COUNT = 20;
  var BATCH_SIZE = 20;

  // --- State ---
  var frames = new Array(TOTAL_FRAMES);
  var loadedCount = 0;
  var currentFrame = -1;
  var scrollUnlocked = false;

  // --- DOM refs ---
  var preloader = document.getElementById('preloader');
  var preloaderBar = preloader.querySelector('.preloader__bar');
  var preloaderPct = preloader.querySelector('.preloader__pct');
  var preloaderLetters = preloader.querySelectorAll('.preloader__wordmark span');

  // Stagger preloader letter animations
  preloaderLetters.forEach(function (span, i) {
    span.style.animationDelay = (i * 0.08) + 's';
  });

  // --- Frame path helper ---
  function frameSrc(index) {
    var num = String(index + 1).padStart(4, '0');
    return FRAME_PATH + num + '.jpg';
  }

  // --- Load a single frame, returns Promise ---
  function loadFrame(index) {
    return new Promise(function (resolve) {
      var img = new Image();
      img.onload = function () {
        frames[index] = img;
        loadedCount++;
        updatePreloader();
        resolve();
      };
      img.onerror = function () {
        loadedCount++;
        updatePreloader();
        resolve();
      };
      img.src = frameSrc(index);
    });
  }

  // --- Update preloader UI ---
  function updatePreloader() {
    var pct = Math.floor((loadedCount / TOTAL_FRAMES) * 100);
    preloaderBar.style.width = pct + '%';
    preloaderPct.textContent = String(pct).padStart(2, '0') + '%';

    if (loadedCount >= TOTAL_FRAMES) {
      finishPreloader();
    }
  }

  // --- Complete preloader and unlock scroll ---
  // Choreographed 3-beat exit: wordmark fades → line pulses → overlay fades
  function finishPreloader() {
    if (scrollUnlocked) return;
    scrollUnlocked = true;

    // Reduced motion: skip choreography, just show the page
    if (REDUCED_MOTION) {
      preloader.remove();
      document.documentElement.classList.add('loaded');
      var heroText = document.querySelector('.hero__text');
      if (heroText) heroText.classList.add('animate');
      return;
    }

    var wordmark = preloader.querySelector('.preloader__wordmark');
    var pctEl = preloader.querySelector('.preloader__pct');

    // Beat 1: Wordmark and percentage fade out (0.5s)
    wordmark.classList.add('fading');
    pctEl.classList.add('fading');

    // Beat 2: Gold line pulses once (at 0.5s, lasts 0.6s)
    var track = preloader.querySelector('.preloader__track');
    setTimeout(function () {
      track.classList.add('pulse');
    }, 500);

    // Beat 3: Entire preloader fades out (at 1.1s, lasts 0.8s)
    setTimeout(function () {
      preloader.classList.add('done');
      document.documentElement.classList.add('loaded');

      // Trigger hero entrance 300ms into the preloader fade
      setTimeout(function () {
        var heroText = document.querySelector('.hero__text');
        if (heroText) heroText.classList.add('animate');
      }, 300);

      // Remove preloader from DOM after fade completes
      setTimeout(function () {
        preloader.remove();
      }, 1000);
    }, 1100);
  }

  // --- Load frames: priority first, then batched ---
  async function loadAllFrames() {
    // Priority: first 20 frames
    var priorityPromises = [];
    for (var i = 0; i < Math.min(PRIORITY_COUNT, TOTAL_FRAMES); i++) {
      priorityPromises.push(loadFrame(i));
    }
    await Promise.all(priorityPromises);

    // Remaining frames in batches
    var remaining = [];
    for (var j = PRIORITY_COUNT; j < TOTAL_FRAMES; j++) {
      remaining.push(j);
    }

    for (var b = 0; b < remaining.length; b += BATCH_SIZE) {
      var batch = remaining.slice(b, b + BATCH_SIZE);
      var batchPromises = batch.map(function (idx) {
        return loadFrame(idx);
      });
      await Promise.all(batchPromises);
    }
  }

  // Start loading (desktop only — mobile uses video fallback)
  if (!IS_MOBILE) {
    loadAllFrames();
  } else {
    // Mobile: show brand moment briefly, then reveal page
    preloaderBar.style.width = '100%';
    preloaderPct.textContent = '100%';
    setTimeout(finishPreloader, 1200);
  }

  // --- Canvas setup ---
  var canvas = document.getElementById('scroll-canvas');
  var ctx = !IS_MOBILE ? canvas.getContext('2d') : null;
  var scrollSection = document.getElementById('scroll-stage');
  var progressBar = document.querySelector('.scroll__progress');
  var overlays = document.querySelectorAll('.scroll__overlay');

  function resizeCanvas() {
    if (IS_MOBILE) return;
    var dpr = window.devicePixelRatio || 1;
    canvas.width = canvas.offsetWidth * dpr;
    canvas.height = canvas.offsetHeight * dpr;
    ctx.scale(dpr, dpr);
    drawFrame(currentFrame);
  }

  // --- Draw frame cover-fit ---
  function drawFrame(index) {
    if (IS_MOBILE || index < 0 || index >= TOTAL_FRAMES || !frames[index]) return;

    var img = frames[index];
    var cw = canvas.offsetWidth;
    var ch = canvas.offsetHeight;
    var iw = img.naturalWidth;
    var ih = img.naturalHeight;

    // Cover fit calculation
    var scale = Math.max(cw / iw, ch / ih);
    var dw = iw * scale;
    var dh = ih * scale;
    var dx = (cw - dw) / 2;
    var dy = (ch - dh) / 2;

    ctx.fillStyle = '#0D0D0D';
    ctx.fillRect(0, 0, cw, ch);
    ctx.drawImage(img, dx, dy, dw, dh);
  }

  // --- Overlay opacity based on scroll progress ---
  function updateOverlays(progress) {
    overlays.forEach(function (el) {
      var start = parseFloat(el.dataset.start);
      var end = parseFloat(el.dataset.end);
      var fadeIn = 0.08;
      var fadeOut = 0.08;
      var opacity = 0;

      if (progress >= start && progress <= end) {
        // Fade in
        if (progress < start + fadeIn) {
          opacity = (progress - start) / fadeIn;
        }
        // Hold
        else if (progress <= end - fadeOut) {
          opacity = 1;
        }
        // Fade out
        else {
          opacity = (end - progress) / fadeOut;
        }
      }

      el.style.opacity = Math.max(0, Math.min(1, opacity));
    });
  }

  // --- Scroll handler via rAF ---
  var ticking = false;

  function onScroll() {
    if (!ticking) {
      requestAnimationFrame(renderScroll);
      ticking = true;
    }
  }

  function renderScroll() {
    ticking = false;

    if (!scrollSection) return;

    var rect = scrollSection.getBoundingClientRect();
    var sectionTop = -rect.top;
    var sectionHeight = scrollSection.offsetHeight - window.innerHeight;

    if (sectionHeight <= 0) return;

    var progress = Math.max(0, Math.min(1, sectionTop / sectionHeight));
    var frameIndex = Math.floor(progress * (TOTAL_FRAMES - 1));
    frameIndex = Math.max(0, Math.min(TOTAL_FRAMES - 1, frameIndex));

    // Only redraw if frame changed
    if (frameIndex !== currentFrame) {
      currentFrame = frameIndex;
      drawFrame(frameIndex);
    }

    // Update overlays
    updateOverlays(progress);

    // Update progress bar
    if (progressBar) {
      progressBar.style.width = (progress * 100) + '%';
    }
  }

  // --- Nav scroll state ---
  var nav = document.getElementById('nav');

  function updateNav() {
    if (window.scrollY > 80) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }

  // --- Resize handler (debounced) ---
  var resizeTimer;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resizeCanvas, 200);
  });

  // --- Init scroll listeners ---
  if (!IS_MOBILE) {
    window.addEventListener('scroll', onScroll, { passive: true });
  }
  window.addEventListener('scroll', updateNav, { passive: true });

  // Initial sizing + first frame (desktop only)
  if (!IS_MOBILE) {
    resizeCanvas();

    var firstFrameCheck = setInterval(function () {
      if (frames[0]) {
        drawFrame(0);
        currentFrame = 0;
        clearInterval(firstFrameCheck);
      }
    }, 50);
  }

  // --- IntersectionObserver for section reveals ---

  // Product info slide-in
  var productInfo = document.querySelector('.product__info');
  if (productInfo) {
    var productObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          productInfo.classList.add('reveal');
          productObs.disconnect();
        }
      });
    }, { threshold: 0.2 });
    productObs.observe(productInfo);
  }

  // Manifesto word-by-word reveal
  var manifestoWords = document.querySelectorAll('.manifesto__word');
  if (manifestoWords.length) {
    var manifestoSection = document.querySelector('.section--manifesto');
    var manifestoObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          manifestoWords.forEach(function (word, i) {
            setTimeout(function () {
              word.classList.add('reveal');
            }, i * 120);
          });
          manifestoObs.disconnect();
        }
      });
    }, { threshold: 0.3 });
    manifestoObs.observe(manifestoSection);
  }

  // Atelier number count-up
  var atelierNumbers = document.querySelectorAll('.atelier__number');
  if (atelierNumbers.length) {
    var atelierSection = document.querySelector('.section--atelier');
    var atelierObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          atelierNumbers.forEach(function (el) {
            animateCounter(el);
          });
          atelierObs.disconnect();
        }
      });
    }, { threshold: 0.3 });
    atelierObs.observe(atelierSection);
  }

  function animateCounter(el) {
    var target = parseInt(el.dataset.target, 10);

    if (REDUCED_MOTION) {
      el.textContent = target;
      return;
    }

    var duration = 2000;
    var start = performance.now();

    function step(now) {
      var elapsed = now - start;
      var progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      var eased = 1 - Math.pow(1 - progress, 3);
      var current = Math.floor(eased * target);
      el.textContent = current;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target;
      }
    }

    requestAnimationFrame(step);
  }

  // --- Custom cursor (desktop only) ---
  var cursor = document.getElementById('cursor');
  var cursorText = cursor ? cursor.querySelector('.cursor__text') : null;

  if (cursor && window.matchMedia('(pointer: fine)').matches) {
    document.body.classList.add('cursor-active');

    var mouseX = 0, mouseY = 0;
    var cursorX = 0, cursorY = 0;

    document.addEventListener('mousemove', function (e) {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    function updateCursor() {
      // Smooth follow with lag
      cursorX += (mouseX - cursorX) * 0.15;
      cursorY += (mouseY - cursorY) * 0.15;
      cursor.style.transform = 'translate(' + cursorX + 'px, ' + cursorY + 'px) translate(-50%, -50%)';
      requestAnimationFrame(updateCursor);
    }
    requestAnimationFrame(updateCursor);

    // Interactive element hover
    var interactives = document.querySelectorAll('a, button');
    interactives.forEach(function (el) {
      el.addEventListener('mouseenter', function () {
        cursor.classList.add('hovering');
        cursor.classList.remove('scrolling');
      });
      el.addEventListener('mouseleave', function () {
        cursor.classList.remove('hovering');
      });
    });

    // Canvas section hover — show SCROLL text
    var stickyArea = document.querySelector('.scroll__sticky');
    if (stickyArea) {
      stickyArea.addEventListener('mouseenter', function () {
        cursor.classList.add('scrolling');
        cursor.classList.remove('hovering');
        if (cursorText) cursorText.textContent = 'SCROLL';
      });
      stickyArea.addEventListener('mouseleave', function () {
        cursor.classList.remove('scrolling');
        if (cursorText) cursorText.textContent = '';
      });
    }
  } else if (cursor) {
    cursor.style.display = 'none';
  }

  // --- Mobile fallback: autoplay video instead of canvas ---
  if (IS_MOBILE) {
    var scrollSticky = document.querySelector('.scroll__sticky');
    if (scrollSticky) {
      var video = document.createElement('video');
      video.src = 'video.mp4';
      video.autoplay = true;
      video.loop = true;
      video.muted = true;
      video.playsInline = true;
      video.setAttribute('playsinline', '');
      video.style.width = '100%';
      video.style.height = 'auto';
      scrollSticky.prepend(video);
    }
  }

})();
