// Cute Multi-Page Interactive Apology & Promise Experience JS

function initApp() {
  // State variables
  let currentPage = 0;
  const totalPages = 7;
  let hugCount = 0;
  let isMusicPlaying = false;
  let audioCtx = null;
  let musicInterval = null;
  let envelopeTimer = null;

  // DOM Elements
  const pages = document.querySelectorAll('.page');
  const dots = document.querySelectorAll('.dot');
  const chapterLabel = document.getElementById('chapterLabel');
  const btnPrevList = document.querySelectorAll('.btn-prev');
  const btnNextList = document.querySelectorAll('.btn-next');
  const btnBackStart = document.getElementById('btnBackStart');
  const btnReplay = document.getElementById('btnReplay');
  const musicToggle = document.getElementById('musicToggle');
  const bgMusic = document.getElementById('bgMusic');
  const themeToggle = document.getElementById('themeToggle');
  const envelope = document.getElementById('envelope');
  const btnHug = document.getElementById('btnHug');
  const hugCountEl = document.getElementById('hugCount');
  const btnYes = document.getElementById('btnYes');
  const btnNo = document.getElementById('btnNo');

  // Chapter Labels
  const chapterTitles = [
    "1. Open With Love 💌",
    "2. From My Heart 🥺",
    "3. Why You Mean Everything 💖",
    "4. Pinky Promises 🤙",
    "5. Our Moments 📸",
    "6. Will You Forgive Me? ❓",
    "7. Forever & Always 🌟"
  ];

  // Initialize Page Navigation
  function updateNavigation() {
    pages.forEach((page, index) => {
      if (index === currentPage) {
        page.classList.add('active');
      } else {
        page.classList.remove('active');
      }
    });

    dots.forEach((dot, index) => {
      if (index === currentPage) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });

    if (chapterLabel) {
      chapterLabel.textContent = chapterTitles[currentPage] || "";
    }

    btnPrevList.forEach(btn => {
      btn.disabled = currentPage === 0;
    });

    btnNextList.forEach(btn => {
      if (currentPage === totalPages - 1) {
        btn.style.display = 'none';
      } else {
        btn.style.display = 'inline-flex';
      }
    });
  }

  function goToPage(index) {
    if (envelopeTimer) {
      clearTimeout(envelopeTimer);
      envelopeTimer = null;
    }
    if (index >= 0 && index < totalPages) {
      currentPage = index;
      updateNavigation();
      playChime(440 + index * 40); // Soft melodic transition chime
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  // Event Listeners for Nav
  btnPrevList.forEach(btn => {
    btn.addEventListener('click', () => {
      goToPage(currentPage - 1);
    });
  });

  btnNextList.forEach(btn => {
    btn.addEventListener('click', () => {
      goToPage(currentPage + 1);
    });
  });

  if (btnBackStart) {
    btnBackStart.addEventListener('click', () => {
      goToPage(0);
    });
  }

  if (btnReplay) {
    btnReplay.addEventListener('click', () => {
      goToPage(0);
    });
  }

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const pageIndex = parseInt(dot.getAttribute('data-page'));
      if (!isNaN(pageIndex)) {
        goToPage(pageIndex);
      }
    });
  });

  // Auto-play music on any first user tap (envelope, button, or screen tap)
  function startMusicOnUserInteraction() {
    if (bgMusic && bgMusic.paused) {
      bgMusic.play().then(() => {
        isMusicPlaying = true;
        if (musicToggle) musicToggle.textContent = '🎶 Music: ON';
      }).catch(() => {});
    }
  }
  document.addEventListener('click', startMusicOnUserInteraction, { once: true });
  document.addEventListener('touchstart', startMusicOnUserInteraction, { once: true });

  // Chapter 1: Envelope Opening
  if (envelope) {
    envelope.addEventListener('click', () => {
      envelope.classList.add('open');
      playChime(523.25); // C5 note
      setTimeout(() => {
        playChime(659.25); // E5 note
      }, 200);
      setTimeout(() => {
        playChime(783.99); // G5 note
      }, 400);

      startMusicOnUserInteraction();

      // Auto advance to letter after 1.8s unless user moves manually
      if (envelopeTimer) clearTimeout(envelopeTimer);
      envelopeTimer = setTimeout(() => {
        if (currentPage === 0) {
          goToPage(1);
        }
      }, 1800);
    });
  }


  // Chapter 3: 3D Flip Cards
  const flipCards = document.querySelectorAll('.flip-card');
  flipCards.forEach(card => {
    card.addEventListener('click', () => {
      card.classList.toggle('flipped');
      playChime( card.classList.contains('flipped') ? 500 : 400 );
    });
  });

  // Chapter 4: Promises Interactive Tracker
  const promiseItems = document.querySelectorAll('.promise-item');
  const promiseFill = document.getElementById('promiseFill');
  const promiseStatus = document.getElementById('promiseStatus');

  function updatePromises() {
    const total = promiseItems.length;
    const checkedCount = document.querySelectorAll('.promise-item.checked').length;
    const percentage = Math.round((checkedCount / total) * 100);

    if (promiseFill) promiseFill.style.width = `${percentage}%`;
    if (promiseStatus) {
      if (checkedCount === total) {
        promiseStatus.textContent = "100% Sealed Forever! 🤙💖";
        triggerConfetti(50);
      } else {
        promiseStatus.textContent = `${checkedCount} of ${total} Sealed`;
      }
    }
  }

  promiseItems.forEach(item => {
    item.addEventListener('click', () => {
      item.classList.toggle('checked');
      playChime(item.classList.contains('checked') ? 700 : 350);
      updatePromises();
    });
  });

  // Chapter 6: Love Coupons
  const redeemBtns = document.querySelectorAll('.btn-redeem');
  redeemBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const card = btn.closest('.coupon-card');
      if (card && !card.classList.contains('redeemed')) {
        card.classList.add('redeemed');
        playChime(800);
        spawnHeartBurst(e.clientX, e.clientY);
      }
    });
  });

  // Chapter 7: Forgiveness Runaway "No" Button
  const noMessages = [
    "Wait, try again! 🙈",
    "Are you sure? 🥺",
    "You can't catch me! 🏃‍♂️",
    "Look left! Yes is nicer! ✨",
    "Pretty please? 💕",
    "Still can't click me! 😜",
    "Give me one more chance! 💖"
  ];
  let noMsgIndex = 0;

  function dodgeNoButton() {
    if (!btnNo) return;
    const container = document.querySelector('.game-buttons');
    if (!container) return;

    const containerRect = container.getBoundingClientRect();
    const btnRect = btnNo.getBoundingClientRect();

    const maxLeft = containerRect.width - btnRect.width - 20;
    const maxTop = 150; // allow moving upwards or downwards

    const randomLeft = Math.max(10, Math.floor(Math.random() * maxLeft));
    const randomTop = Math.floor((Math.random() - 0.5) * maxTop);

    btnNo.style.position = 'relative';
    btnNo.style.transform = `translate(${randomLeft - containerRect.width/4}px, ${randomTop}px)`;

    // Change message
    noMsgIndex = (noMsgIndex + 1) % noMessages.length;
    btnNo.textContent = noMessages[noMsgIndex];
    playChime(300);
  }

  if (btnNo) {
    btnNo.addEventListener('mouseenter', dodgeNoButton);
    btnNo.addEventListener('touchstart', (e) => {
      e.preventDefault();
      dodgeNoButton();
    });
  }

  // Chapter 7: "YES" Button - Celebration Trigger
  if (btnYes) {
    btnYes.addEventListener('click', () => {
      playChime(523.25);
      setTimeout(() => playChime(659.25), 150);
      setTimeout(() => playChime(783.99), 300);
      setTimeout(() => playChime(1046.50), 450);

      triggerConfetti(150);
      setTimeout(() => {
        goToPage(6); // Advance to Chapter 7 (Forever & Always)
      }, 1000);
    });
  }

  // Theme Switcher
  const themes = ['default', 'lavender', 'warm-moon'];
  let currentThemeIdx = 0;

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      currentThemeIdx = (currentThemeIdx + 1) % themes.length;
      const chosenTheme = themes[currentThemeIdx];

      if (chosenTheme === 'default') {
        document.body.removeAttribute('data-theme');
      } else {
        document.body.setAttribute('data-theme', chosenTheme);
      }
      playChime(450);
    });
  }

  // Web Audio Synthesizer (Zero external files needed)
  function initAudio() {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
  }

  function playChime(freq = 523.25) {
    try {
      initAudio();
      if (!audioCtx) return;
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

      gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.8);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start();
      osc.stop(audioCtx.currentTime + 0.8);
    } catch (err) {
      console.log('Audio init on user interaction');
    }
  }

  // Background Music Toggle (Khat - Navjot Ahuja)
  function toggleAmbientMusic() {
    if (!bgMusic) return;
    if (bgMusic.paused) {
      bgMusic.play().then(() => {
        isMusicPlaying = true;
        if (musicToggle) musicToggle.textContent = '🎶 Music: ON';
      }).catch(err => {
        console.log('Playback error:', err);
      });
    } else {
      bgMusic.pause();
      isMusicPlaying = false;
      if (musicToggle) musicToggle.textContent = '🎵 Play Music';
    }
  }

  if (musicToggle) {
    musicToggle.addEventListener('click', toggleAmbientMusic);
  }

  // Floating Background Canvas Hearts
  const bgCanvas = document.getElementById('bgCanvas');
  let bgCtx = null;
  let particles = [];

  if (bgCanvas) {
    bgCtx = bgCanvas.getContext('2d');
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    initParticles();
    animateParticles();
  }

  function resizeCanvas() {
    if (bgCanvas) {
      bgCanvas.width = window.innerWidth;
      bgCanvas.height = window.innerHeight;
    }
  }

  function initParticles() {
    particles = [];
    const count = Math.min(30, Math.floor(window.innerWidth / 30));
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * bgCanvas.width,
        y: Math.random() * bgCanvas.height,
        size: Math.random() * 14 + 8,
        speedY: Math.random() * 0.8 + 0.3,
        speedX: (Math.random() - 0.5) * 0.5,
        opacity: Math.random() * 0.5 + 0.2,
        color: `hsl(${Math.random() * 40 + 330}, 90%, 75%)`
      });
    }
  }

  function drawHeart(ctx, x, y, size, color, opacity) {
    ctx.save();
    ctx.globalAlpha = opacity;
    ctx.fillStyle = color;
    ctx.beginPath();
    const topCurveHeight = size * 0.3;
    ctx.moveTo(x, y + topCurveHeight);
    // top left curve
    ctx.bezierCurveTo(
      x, y,
      x - size / 2, y,
      x - size / 2, y + topCurveHeight
    );
    // bottom left curve
    ctx.bezierCurveTo(
      x - size / 2, y + (size + topCurveHeight) / 2,
      x, y + size,
      x, y + size
    );
    // bottom right curve
    ctx.bezierCurveTo(
      x, y + size,
      x + size / 2, y + (size + topCurveHeight) / 2,
      x + size / 2, y + topCurveHeight
    );
    // top right curve
    ctx.bezierCurveTo(
      x + size / 2, y,
      x, y,
      x, y + topCurveHeight
    );
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function animateParticles() {
    if (!bgCtx) return;
    bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);

    particles.forEach(p => {
      p.y -= p.speedY;
      p.x += p.speedX;

      if (p.y < -20) {
        p.y = bgCanvas.height + 20;
        p.x = Math.random() * bgCanvas.width;
      }

      drawHeart(bgCtx, p.x, p.y, p.size, p.color, p.opacity);
    });

    requestAnimationFrame(animateParticles);
  }

  // Click Heart Burst Effect
  function spawnHeartBurst(x, y) {
    if (!bgCtx) return;
    for (let i = 0; i < 12; i++) {
      const angle = (Math.PI * 2 / 12) * i;
      const speed = Math.random() * 4 + 2;
      const particle = {
        x: x,
        y: y,
        size: Math.random() * 12 + 6,
        speedX: Math.cos(angle) * speed,
        speedY: Math.sin(angle) * speed,
        opacity: 1,
        color: '#ff5e7e'
      };

      const animateBurst = () => {
        particle.x += particle.speedX;
        particle.y += particle.speedY;
        particle.opacity -= 0.03;

        if (particle.opacity > 0) {
          drawHeart(bgCtx, particle.x, particle.y, particle.size, particle.color, particle.opacity);
          requestAnimationFrame(animateBurst);
        }
      };
      animateBurst();
    }
  }

  // Confetti Fireworks Engine
  const confettiCanvas = document.getElementById('confettiCanvas');
  let confettiCtx = confettiCanvas ? confettiCanvas.getContext('2d') : null;
  let confettiPieces = [];

  function triggerConfetti(count = 100) {
    if (!confettiCanvas || !confettiCtx) return;
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;

    const colors = ['#ff5e7e', '#8b5cf6', '#10b981', '#f59e0b', '#ec4899', '#ffffff'];
    confettiPieces = [];

    for (let i = 0; i < count; i++) {
      confettiPieces.push({
        x: window.innerWidth / 2,
        y: window.innerHeight / 2,
        vx: (Math.random() - 0.5) * 16,
        vy: (Math.random() - 0.5) * 16 - 4,
        size: Math.random() * 10 + 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        rSpeed: (Math.random() - 0.5) * 10,
        opacity: 1
      });
    }

    animateConfetti();
  }

  function animateConfetti() {
    if (!confettiCtx) return;
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

    let activePieces = 0;
    confettiPieces.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.2; // gravity
      p.rotation += p.rSpeed;
      p.opacity -= 0.008;

      if (p.opacity > 0) {
        activePieces++;
        confettiCtx.save();
        confettiCtx.globalAlpha = p.opacity;
        confettiCtx.translate(p.x, p.y);
        confettiCtx.rotate((p.rotation * Math.PI) / 180);
        confettiCtx.fillStyle = p.color;
        confettiCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        confettiCtx.restore();
      }
    });

    if (activePieces > 0) {
      requestAnimationFrame(animateConfetti);
    }
  }

  // Initialize view
  updateNavigation();
  updatePromises();
}

// Safely execute initApp regardless of script execution timing
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
