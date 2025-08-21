class SmokeCursor {
  constructor() {
    this.initCursor();
    this.initSmokeEffect();
    this.bindEvents();
  }

  initCursor() {
    // Create cursor elements if they don't exist
    if (!document.querySelector('.mouse-cursor')) {
      this.cursor = document.createElement('div');
      this.cursor.className = 'mouse-cursor';
      
      this.cursorInner = document.createElement('div');
      this.cursorInner.className = 'cursor-inner';
      
      this.cursorOuter = document.createElement('div');
      this.cursorOuter.className = 'cursor-outer';
      
      this.cursor.appendChild(this.cursorInner);
      this.cursor.appendChild(this.cursorOuter);
      document.body.appendChild(this.cursor);
    }

    // Create smoke container
    if (!document.querySelector('.tcg-smoke-cursor')) {
      this.smokeContainer = document.createElement('div');
      this.smokeContainer.className = 'tcg-smoke-cursor';
      document.body.appendChild(this.smokeContainer);
    }
  }

  initSmokeEffect() {
    this.lastX = 0;
    this.lastY = 0;
    this.smokeTimeout = null;
  }

  bindEvents() {
    // Mouse movement tracking
    document.addEventListener('mousemove', (e) => this.handleMouseMove(e));
    
    // Hover effects
    document.querySelectorAll('a, button, [data-cursor-hover]').forEach(el => {
      el.addEventListener('mouseenter', () => this.handleHover(true));
      el.addEventListener('mouseleave', () => this.handleHover(false));
    });
  }

  handleMouseMove(e) {
    const x = e.clientX;
    const y = e.clientY;
    
    // Update cursor position
    if (this.cursor) {
      this.cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      this.cursor.style.visibility = 'visible';
    }

    // Create smoke particles (throttled)
    const distance = Math.sqrt(Math.pow(x - this.lastX, 2) + Math.pow(y - this.lastY, 2));
    if (distance > 10) {
      this.lastX = x;
      this.lastY = y;
      
      clearTimeout(this.smokeTimeout);
      this.smokeTimeout = setTimeout(() => this.createSmokeParticle(x, y), 50);
    }
  }

  createSmokeParticle(x, y) {
    const particle = document.createElement('div');
    particle.className = 'smoke-particle';
    
    // Randomize properties
    const size = Math.random() * 10 + 5;
    const translateX = (Math.random() - 0.5) * 40;
    const translateY = (Math.random() - 0.5) * 40;
    
    particle.style.setProperty('--smoke-translate-x', `${translateX}px`);
    particle.style.setProperty('--smoke-translate-y', `${translateY}px`);
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.left = `${x}px`;
    particle.style.top = `${y}px`;
    
    // Optional: Color variation
    if (Math.random() > 0.7) {
      const hue = Math.floor(Math.random() * 60) + 180; // Blue-ish range
      particle.style.background = `hsla(${hue}, 80%, 60%, 0.7)`;
    }
    
    this.smokeContainer.appendChild(particle);
    
    // Auto-remove after animation
    setTimeout(() => particle.remove(), 2000);
  }

  handleHover(isHovering) {
    if (this.cursorInner && this.cursorOuter) {
      if (isHovering) {
        this.cursorInner.classList.add('cursor-hover');
        this.cursorOuter.classList.add('cursor-hover');
      } else {
        this.cursorInner.classList.remove('cursor-hover');
        this.cursorOuter.classList.remove('cursor-hover');
      }
    }
  }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  new SmokeCursor();
});