/**
 * Carousel Module
 * Slider para secções como testemunhos ou hero
 */

const Carousel = {
  elements: {},
  state: {
    currentIndex: 0,
    isAutoPlaying: true,
    intervalTime: 5000,
    intervalId: null
  },

  /**
   * Inicializa os carousels da página
   */
  init() {
    this.initTestimonialsCarousel();
  },

  /**
   * Inicializa o carousel de testemunhos
   */
  initTestimonialsCarousel() {
    const container = document.querySelector('.testimonials-carousel');
    if (!container) return;

    this.elements = {
      container: container,
      wrapper: container.querySelector('.carousel-wrapper'),
      slides: container.querySelectorAll('.testimonial-card'),
      dots: container.querySelectorAll('.carousel-dot'),
      prevBtn: container.querySelector('.carousel-prev'),
      nextBtn: container.querySelector('.carousel-next')
    };

    if (this.elements.slides.length === 0) return;

    this.setupCarousel();
  },

  /**
   * Configura o carousel
   */
  setupCarousel() {
    // Botões de navegação
    if (this.elements.prevBtn) {
      this.elements.prevBtn.addEventListener('click', () => this.prevSlide());
    }
    
    if (this.elements.nextBtn) {
      this.elements.nextBtn.addEventListener('click', () => this.nextSlide());
    }

    // Dots de navegação
    if (this.elements.dots.length > 0) {
      this.elements.dots.forEach((dot, index) => {
        dot.addEventListener('click', () => this.goToSlide(index));
      });
    }

    // Pausar autoplay no hover
    this.elements.container.addEventListener('mouseenter', () => {
      this.state.isAutoPlaying = false;
      this.stopAutoPlay();
    });

    this.elements.container.addEventListener('mouseleave', () => {
      this.state.isAutoPlaying = true;
      this.startAutoPlay();
    });

    // Touch/swipe support
    this.initTouchEvents();

    // Iniciar autoplay
    this.startAutoPlay();

    // AtualizarUI
    this.updateUI();
  },

  /**
   * Inicializa eventos de toque para mobile
   */
  initTouchEvents() {
    let startX = 0;
    let endX = 0;

    this.elements.container.addEventListener('touchstart', (e) => {
      startX = e.changedTouches[0].screenX;
    }, { passive: true });

    this.elements.container.addEventListener('touchend', (e) => {
      endX = e.changedTouches[0].screenX;
      this.handleSwipe(startX, endX);
    }, { passive: true });
  },

  /**
   * Processa swipe horizontal
   */
  handleSwipe(startX, endX) {
    const threshold = 50;
    const diff = startX - endX;

    if (Math.abs(diff) > threshold) {
      if (diff > 0) {
        this.nextSlide();
      } else {
        this.prevSlide();
      }
    }
  },

  /**
   * Vai para um slide específico
   */
  goToSlide(index) {
    const totalSlides = this.elements.slides.length;
    
    if (index < 0) {
      index = totalSlides - 1;
    } else if (index >= totalSlides) {
      index = 0;
    }

    this.state.currentIndex = index;
    this.updateUI();
    this.resetAutoPlay();
  },

  /**
   * Vai para o slide anterior
   */
  prevSlide() {
    this.goToSlide(this.state.currentIndex - 1);
  },

  /**
   * Vai para o próximo slide
   */
  nextSlide() {
    this.goToSlide(this.state.currentIndex + 1);
  },

  /**
   * Atualiza a UI do carousel
   */
  updateUI() {
    // Atualizar slides
    this.elements.slides.forEach((slide, index) => {
      slide.classList.toggle('active', index === this.state.currentIndex);
      slide.style.opacity = index === this.state.currentIndex ? '1' : '0';
      slide.style.position = index === this.state.currentIndex ? 'relative' : 'absolute';
    });

    // Atualizar dots
    if (this.elements.dots.length > 0) {
      this.elements.dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === this.state.currentIndex);
      });
    }

    // Atualizar botões
    if (this.elements.prevBtn) {
      this.elements.prevBtn.style.opacity = '1';
    }
    if (this.elements.nextBtn) {
      this.elements.nextBtn.style.opacity = '1';
    }
  },

  /**
   * Inicia o autoplay
   */
  startAutoPlay() {
    if (!this.state.isAutoPlaying) return;
    
    this.stopAutoPlay();
    this.state.intervalId = setInterval(() => {
      this.nextSlide();
    }, this.state.intervalTime);
  },

  /**
   * Para o autoplay
   */
  stopAutoPlay() {
    if (this.state.intervalId) {
      clearInterval(this.state.intervalId);
      this.state.intervalId = null;
    }
  },

  /**
   * Reinicia o autoplay
   */
  resetAutoPlay() {
    this.stopAutoPlay();
    this.startAutoPlay();
  }
};

// Exportar para uso global
window.Carousel = Carousel;
