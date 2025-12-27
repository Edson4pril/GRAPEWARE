/**
 * Menu Module
 * Gestão do menu mobile e interações de navegação
 */

const Menu = {
  elements: {
    header: null,
    navMenu: null,
    mobileToggle: null,
    navOverlay: null,
    navLinks: null
  },

  state: {
    isOpen: false,
    lastScroll: 0,
    scrollDirection: 'up'
  },

  /**
   * Inicializa o módulo de menu
   */
  init() {
    this.cacheElements();
    this.bindEvents();
    this.handleScroll();
  },

  /**
   * Cache de elementos do DOM
   */
  cacheElements() {
    this.elements.header = document.querySelector('.header');
    this.elements.navMenu = document.querySelector('.nav-menu');
    this.elements.mobileToggle = document.querySelector('.mobile-toggle');
    this.elements.navOverlay = document.querySelector('.nav-overlay');
    
    if (this.elements.navMenu) {
      this.elements.navLinks = this.elements.navMenu.querySelectorAll('.nav-link');
    }
  },

  /**
   * Vincula eventos
   */
  bindEvents() {
    // Toggle do menu mobile
    if (this.elements.mobileToggle) {
      this.elements.mobileToggle.addEventListener('click', () => this.toggleMenu());
    }

    // Overlay para fechar menu
    if (this.elements.navOverlay) {
      this.elements.navOverlay.addEventListener('click', () => this.closeMenu());
    }

    // Links de navegação
    if (this.elements.navLinks) {
      this.elements.navLinks.forEach(link => {
        link.addEventListener('click', () => this.closeMenu());
      });
    }

    // Scroll do header
    window.addEventListener('scroll', () => this.handleScroll());

    // Escape para fechar menu
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.state.isOpen) {
        this.closeMenu();
      }
    });

    // Resize para fechar menu em desktop
    window.addEventListener('resize', () => {
      if (window.innerWidth > 900 && this.state.isOpen) {
        this.closeMenu();
      }
    });
  },

  /**
   * Alterna o estado do menu
   */
  toggleMenu() {
    this.state.isOpen = !this.state.isOpen;
    
    if (this.elements.mobileToggle) {
      this.elements.mobileToggle.classList.toggle('active', this.state.isOpen);
    }
    
    if (this.elements.navMenu) {
      this.elements.navMenu.classList.toggle('active', this.state.isOpen);
    }
    
    if (this.elements.navOverlay) {
      this.elements.navOverlay.classList.toggle('active', this.state.isOpen);
    }

    // Bloquear scroll do body
    document.body.style.overflow = this.state.isOpen ? 'hidden' : '';
  },

  /**
   * Fecha o menu
   */
  closeMenu() {
    this.state.isOpen = false;
    
    if (this.elements.mobileToggle) {
      this.elements.mobileToggle.classList.remove('active');
    }
    
    if (this.elements.navMenu) {
      this.elements.navMenu.classList.remove('active');
    }
    
    if (this.elements.navOverlay) {
      this.elements.navOverlay.classList.remove('active');
    }

    document.body.style.overflow = '';
  },

  /**
   * Controla a aparência do header no scroll
   */
  handleScroll() {
    if (!this.elements.header) return;

    const currentScroll = window.pageYOffset;
    
    // Adicionar classe scrolled
    if (currentScroll > 50) {
      this.elements.header.classList.add('scrolled');
    } else {
      this.elements.header.classList.remove('scrolled');
    }

    // Controlar visibilidade do header
    if (currentScroll > this.state.lastScroll && currentScroll > 100) {
      // Scroll para baixo - esconder
      this.elements.header.style.transform = 'translateY(-100%)';
    } else {
      // Scroll para cima - mostrar
      this.elements.header.style.transform = 'translateY(0)';
    }

    this.state.lastScroll = currentScroll;
  },

  /**
   * Define o link ativo com base na página atual
   */
  setActiveLink() {
    if (!this.elements.navLinks) return;

    const currentPath = window.location.pathname;
    const currentPage = currentPath.split('/').pop() || 'index.html';

    this.elements.navLinks.forEach(link => {
      const href = link.getAttribute('href');
      const linkPage = href.split('/').pop() || 'index.html';
      
      if (currentPage === linkPage || 
          (currentPage === '' && linkPage === 'index.html')) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }
};

// Exportar para uso global
window.Menu = Menu;
