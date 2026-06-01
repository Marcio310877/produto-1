document.addEventListener('DOMContentLoaded', () => {
  // Layout Elements
  const navButtons = document.querySelectorAll('.chapter-nav-item button');
  const chapters = document.querySelectorAll('.chapter-content');
  const textareas = document.querySelectorAll('.journal-textarea');
  const inputs = document.querySelectorAll('.protocol-input');
  const btnPrint = document.getElementById('btnPrint');

  // ==========================================
  // 1. Advanced Chapter Navigation
  // ==========================================
  navButtons.forEach(button => {
    button.addEventListener('click', () => {
      const chapterId = button.getAttribute('data-chapter');
      
      // Remove active classes from sidebar navigation
      document.querySelectorAll('.chapter-nav-item').forEach(item => {
        item.classList.remove('active');
      });
      
      // Add active class to the clicked button's container
      button.parentElement.classList.add('active');
      
      // Hide all chapters
      chapters.forEach(chapter => {
        chapter.classList.remove('active');
      });
      
      // Display the active chapter with a smooth transition
      const activeChapter = document.getElementById(chapterId);
      if (activeChapter) {
        activeChapter.classList.add('active');
        // Smoothly scroll back to the top of the reading panel
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  });

  // ==========================================
  // 2. Data Persistence (Real-time Autosave)
  // ==========================================
  
  // Load and persist textareas
  textareas.forEach(textarea => {
    const storageKey = `chosen_one_journal_${textarea.id}`;
    const savedValue = localStorage.getItem(storageKey);
    
    if (savedValue) {
      textarea.value = savedValue;
      showSavedBadge(textarea);
    }

    textarea.addEventListener('input', () => {
      localStorage.setItem(storageKey, textarea.value);
      showSavedBadge(textarea);
    });
  });

  // Load and persist short protocol inputs
  inputs.forEach(input => {
    const storageKey = `chosen_one_protocol_${input.id}`;
    const savedValue = localStorage.getItem(storageKey);
    
    if (savedValue) {
      input.value = savedValue;
    }

    input.addEventListener('input', () => {
      localStorage.setItem(storageKey, input.value);
    });
  });

  // Function to show the green autosave badge
  function showSavedBadge(textarea) {
    let badge = textarea.parentElement.querySelector('.autosave-badge');
    
    if (!badge) {
      badge = document.createElement('span');
      badge.className = 'autosave-badge';
      badge.textContent = 'Saved automatically locally';
      textarea.insertAdjacentElement('afterend', badge);
    } else {
      badge.textContent = 'Saved automatically locally';
    }
  }

  // ==========================================
  // 3. PDF Generation System via Print
  // ==========================================
  if (btnPrint) {
    btnPrint.addEventListener('click', () => {
      // Triggers native browser print dialog
      window.print();
    });
  }

  // ==========================================
  // 4. Interactive Cosmic Starfield (Motion Graphics)
  // ==========================================
  const canvas = document.getElementById('cosmic-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    const particleCount = 65;
    
    // Mouse coordinates tracking
    let mouse = { x: null, y: null, radius: 120 };

    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    window.addEventListener('mouseleave', () => {
      mouse.x = null;
      mouse.y = null;
    });

    // Resize canvas dynamically
    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particle Class
    class CosmicParticle {
      constructor() {
        this.reset();
        // Stagger positions initially across the canvas height
        this.y = Math.random() * canvas.height;
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + 10;
        this.size = Math.random() * 2.5 + 0.5;
        this.speedX = Math.random() * 0.4 - 0.2;
        this.speedY = -(Math.random() * 0.6 + 0.2); // Slow upward drift
        this.opacity = Math.random() * 0.5 + 0.2;
        
        // Faint gold (#D4AF37) or lavender (#eae6f3) color selection
        const isGold = Math.random() > 0.6;
        this.color = isGold ? `rgba(212, 175, 55, ${this.opacity})` : `rgba(234, 230, 243, ${this.opacity})`;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Mouse avoidance physics
        if (mouse.x !== null && mouse.y !== null) {
          let dx = this.x - mouse.x;
          let dy = this.y - mouse.y;
          let distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < mouse.radius) {
            let forceDirectionX = dx / distance;
            let forceDirectionY = dy / distance;
            
            // Push particles sutilly away from cursor
            let force = (mouse.radius - distance) / mouse.radius;
            let directionX = forceDirectionX * force * 1.5;
            let directionY = forceDirectionY * force * 1.5;
            
            this.x += directionX;
            this.y += directionY;
          }
        }

        // Reset if drifted out of bounds
        if (this.y < -10 || this.x < -10 || this.x > canvas.width + 10) {
          this.reset();
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        // Subtle glow effect for gold particles
        if (this.size > 2) {
          ctx.shadowBlur = 6;
          ctx.shadowColor = 'rgba(212, 175, 55, 0.4)';
        } else {
          ctx.shadowBlur = 0;
        }
        ctx.fill();
      }
    }

    // Initialize particles array
    function init() {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(new CosmicParticle());
      }
    }
    init();

    // Loop animation
    function animate() {
      // Semi-transparent redraw to keep a beautiful subtle trail
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach(p => {
        p.update();
        p.draw();
      });
      requestAnimationFrame(animate);
    }
    animate();
  }
});
