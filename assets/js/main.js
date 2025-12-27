/**
 * Main Application
 * Inicialização e coordenação de todos os módulos
 */

const App = {
  state: {
    isInitialized: false
  },

  /**
   * Inicializa a aplicação
   */
  async init() {
    if (this.state.isInitialized) return;

    try {
      // Inicializar menu
      Menu.init();
      Menu.setActiveLink();

      // Carregar conteúdo
      await this.loadContent();

      // Inicializar componentes
      this.initComponents();

      this.state.isInitialized = true;
      console.log('VirtualNauta Website initialized successfully');
    } catch (error) {
      console.error('Error initializing app:', error);
    }
  },

  /**
   * Carrega conteúdo dinâmico
   */
  async loadContent() {
    try {
      // Carregar conteúdo do site
      const content = await DataLoader.loadSiteContent();
      this.renderStaticContent(content);
      
      // Carregar e renderizar serviços (se existirem na página)
      const servicesSection = document.getElementById('services');
      if (servicesSection) {
        const services = await DataLoader.loadServices();
        this.renderServices(services);
      }

      // Carregar e renderizar projetos (se existirem na página)
      const projectsSection = document.getElementById('projects');
      if (projectsSection) {
        const projects = await DataLoader.loadProjects();
        this.renderProjects(projects);
      }

      // Carregar e renderizar blog (se existirem na página)
      const blogSection = document.getElementById('blog');
      if (blogSection) {
        const posts = await DataLoader.loadBlogPosts();
        this.renderBlogPosts(posts);
      }

      // Carregar testemunhos (se existirem na página)
      const testimonialsSection = document.getElementById('testimonials');
      if (testimonialsSection && content.testimonials) {
        this.renderTestimonials(content.testimonials);
      }
    } catch (error) {
      console.error('Error loading content:', error);
    }
  },

  /**
   * Renderiza conteúdo estático
   */
  renderStaticContent(content) {
    // Renderizar elementos do hero
    const heroBadge = document.querySelector('.hero-badge');
    const heroTitle = document.querySelector('.hero-title');
    const heroDescription = document.querySelector('.hero-description');

    if (content.hero) {
      if (heroBadge) heroBadge.textContent = content.hero.badge;
      if (heroTitle) {
        heroTitle.innerHTML = `${content.hero.title} <span>${content.hero.highlight}</span>`;
      }
      if (heroDescription) heroDescription.textContent = content.hero.subtitle;
    }

    // Renderizar CTA
    const ctaTitle = document.querySelector('.cta-title');
    const ctaDescription = document.querySelector('.cta-description');
    const ctaButton = document.querySelector('.cta .btn-primary');

    if (content.cta && ctaTitle) {
      ctaTitle.textContent = content.cta.title;
      if (ctaDescription) ctaDescription.textContent = content.cta.description;
      if (ctaButton) ctaButton.textContent = content.cta.buttonText;
    }

    // Renderizar estatísticas
    const statNumbers = document.querySelectorAll('.stat-number');
    if (content.stats && statNumbers.length >= 4) {
      statNumbers[0].textContent = `+${content.stats.projects}`;
      statNumbers[1].textContent = `+${content.stats.clients}`;
      statNumbers[2].textContent = `${content.stats.years}+`;
      statNumbers[3].textContent = content.stats.team;
    }

    // Renderizar footer
    const footerBrand = document.querySelector('.footer-brand p');
    const footerAbout = document.querySelector('.footer-brand .footer-logo + p');
    const footerCopyright = document.querySelector('.footer-copyright');

    if (footerBrand) footerBrand.textContent = content.footer.about.text;
    if (footerAbout) footerAbout.textContent = content.site.description;
    if (footerCopyright) {
      footerCopyright.innerHTML = `&copy; ${content.site.year} ${content.site.name}. Todos os direitos reservados.`;
    }
  },

  /**
   * Renderiza cartões de serviço
   */
  renderServices(services) {
    const container = document.getElementById('services-grid');
    if (!container) return;

    const icons = {
      'code': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>',
      'palette': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5"></circle><circle cx="17.5" cy="10.5" r=".5"></circle><circle cx="8.5" cy="7.5" r=".5"></circle><circle cx="6.5" cy="12.5" r=".5"></circle><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.555C21.965 6.012 17.461 2 12 2z"></path></svg>',
      'shopping-cart': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>',
      'trending-up': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>',
      'search': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>',
      'smartphone': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>'
    };

    container.innerHTML = services.map(service => `
      <article class="service-card">
        <div class="service-icon">
          ${icons[service.icon] || icons['code']}
        </div>
        <h3 class="service-title">${service.title}</h3>
        <p class="service-description">${service.shortDescription}</p>
        <a href="servicos.html" class="service-link">
          ${service.cta}
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
        </a>
      </article>
    `).join('');
  },

  /**
   * Renderiza cartões de projeto
   */
  renderProjects(projects) {
    const container = document.getElementById('projects-grid');
    if (!container) return;

    container.innerHTML = projects.map(project => `
      <article class="project-card">
        <div class="project-image">
          <div style="width: 100%; height: 100%; background: linear-gradient(135deg, var(--bg-tertiary), var(--bg-secondary)); display: flex; align-items: center; justify-content: center; color: var(--text-muted);">
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
          </div>
          <div class="project-overlay">
            <a href="${project.url}" class="project-view-btn">Ver Projeto</a>
          </div>
        </div>
        <div class="project-content">
          <div class="project-tags">
            ${project.tags.map(tag => `<span class="project-tag">${tag}</span>`).join('')}
          </div>
          <h3 class="project-title">${project.title}</h3>
          <p class="project-client">${project.client}</p>
        </div>
      </article>
    `).join('');
  },

  /**
   * Renderiza posts do blog
   */
  renderBlogPosts(posts) {
    const container = document.getElementById('blog-grid');
    if (!container) return;

    container.innerHTML = posts.map(post => `
      <article class="blog-card">
        <div class="blog-image">
          <div style="width: 100%; height: 100%; background: linear-gradient(135deg, var(--bg-tertiary), var(--bg-secondary)); display: flex; align-items: center; justify-content: center; color: var(--text-muted);">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
          </div>
          <span class="blog-category">${post.category}</span>
        </div>
        <div class="blog-content">
          <div class="blog-meta">
            <span>${post.author}</span>
            <span>•</span>
            <span>${this.formatDate(post.date)}</span>
            <span>•</span>
            <span>${post.readTime}</span>
          </div>
          <h3 class="blog-title">${post.title}</h3>
          <p class="blog-excerpt">${post.excerpt}</p>
          <a href="#" class="blog-link">
            Ler Mais
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
          </a>
        </div>
      </article>
    `).join('');
  },

  /**
   * Renderiza testemunhos
   */
  renderTestimonials(testimonials) {
    const container = document.querySelector('.testimonials-grid');
    if (!container) return;

    container.innerHTML = testimonials.map(testimonial => `
      <div class="testimonial-card">
        <div class="testimonial-stars">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="#fbbf24" stroke="#fbbf24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="#fbbf24" stroke="#fbbf24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="#fbbf24" stroke="#fbbf24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="#fbbf24" stroke="#fbbf24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="#fbbf24" stroke="#fbbf24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
        </div>
        <p class="testimonial-quote">"${testimonial.quote}"</p>
        <div class="testimonial-author">
          <div class="testimonial-avatar">${testimonial.initials}</div>
          <div class="testimonial-info">
            <h4>${testimonial.author}</h4>
            <p>${testimonial.role} | ${testimonial.company}</p>
          </div>
        </div>
      </div>
    `).join('');
  },

  /**
   * Formata data para o formato português
   */
  formatDate(dateString) {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return date.toLocaleDateString('pt-PT', options);
  },

  /**
   * Inicializa componentes interativos
   */
  initComponents() {
    // Inicializar carousel se existir
    Carousel.init();

    // Inicializar tooltips
    this.initTooltips();

    // Inicializar smooth scroll
    this.initSmoothScroll();

    // Inicializar animações de scroll
    this.initScrollAnimations();

    // Inicializar formulário de contacto se existir
    this.initContactForm();
  },

  /**
   * Inicializa tooltips simples
   */
  initTooltips() {
    const tooltips = document.querySelectorAll('[data-tooltip]');
    
    tooltips.forEach(element => {
      element.addEventListener('mouseenter', (e) => {
        const tooltip = document.createElement('div');
        tooltip.className = 'tooltip';
        tooltip.textContent = e.target.dataset.tooltip;
        tooltip.style.cssText = `
          position: absolute;
          background: var(--bg-primary);
          color: var(--text-primary);
          padding: 8px 12px;
          border-radius: 6px;
          font-size: 12px;
          z-index: 1000;
          pointer-events: none;
          box-shadow: var(--shadow-lg);
        `;
        document.body.appendChild(tooltip);
        
        const rect = e.target.getBoundingClientRect();
        tooltip.style.left = rect.left + rect.width / 2 - tooltip.offsetWidth / 2 + 'px';
        tooltip.style.top = rect.top - tooltip.offsetHeight - 8 + 'px';
        
        e.target._tooltip = tooltip;
      });
      
      element.addEventListener('mouseleave', (e) => {
        if (e.target._tooltip) {
          e.target._tooltip.remove();
          delete e.target._tooltip;
        }
      });
    });
  },

  /**
   * Inicializa smooth scroll para links internos
   */
  initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });
  },

  /**
   * Inicializa animações de scroll (Intersection Observer)
   */
  initScrollAnimations() {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    // Observar elementos animáveis
    document.querySelectorAll('.service-card, .project-card, .testimonial-card, .blog-card, .stat-item').forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      observer.observe(el);
    });
  },

  /**
   * Inicializa formulário de contacto
   */
  initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const formData = new FormData(form);
      const data = Object.fromEntries(formData.entries());
      
      // Validar campos
      if (!data.name || !data.email || !data.message) {
        this.showFormMessage(form, 'Por favor, preencha todos os campos.', 'error');
        return;
      }

      // Validar email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(data.email)) {
        this.showFormMessage(form, 'Por favor, insira um email válido.', 'error');
        return;
      }

      // Simular envio
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'A Enviar...';
      submitBtn.disabled = true;

      await new Promise(resolve => setTimeout(resolve, 1500));

      // Mostrar sucesso
      this.showFormMessage(form, 'Mensagem enviada com sucesso! Entraremos em contacto em breve.', 'success');
      form.reset();
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    });
  },

  /**
   * Mostra mensagem no formulário
   */
  showFormMessage(form, message, type) {
    let messageEl = form.querySelector('.form-message');
    
    if (!messageEl) {
      messageEl = document.createElement('div');
      messageEl.className = 'form-message';
      form.appendChild(messageEl);
    }

    messageEl.textContent = message;
    messageEl.className = `form-message ${type}`;
  }
};

// Adicionar estilos para animações
const style = document.createElement('style');
style.textContent = `
  .animate-in {
    opacity: 1 !important;
    transform: translateY(0) !important;
  }
  
  .tooltip {
    position: absolute;
    background: var(--bg-primary);
    color: var(--text-primary);
    padding: 8px 12px;
    border-radius: 6px;
    font-size: 12px;
    z-index: 1000;
    pointer-events: none;
    box-shadow: var(--shadow-lg);
  }
`;
document.head.appendChild(style);

// Inicializar aplicação quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
