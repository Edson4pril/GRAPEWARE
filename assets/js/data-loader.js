/**
 * Data Loader Module
 * Carregamento e gestão de dados JSON
 */

const DataLoader = {
  /**
   * Carrega dados de um ficheiro JSON
   * @param {string} path - Caminho para o ficheiro JSON
   * @returns {Promise<Object>} - Dados carregados
   */
  async load(path) {
    try {
      const response = await fetch(path);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error(`Erro ao carregar dados de ${path}:`, error);
      throw error;
    }
  },

  /**
   * Carrega múltiplos ficheiros JSON em paralelo
   * @param {Object} files - Objeto com chave-valor (nome: caminho)
   * @returns {Promise<Object>} - Objeto com todos os dados carregados
   */
  async loadMultiple(files) {
    const promises = Object.entries(files).map(async ([name, path]) => {
      const data = await this.load(path);
      return [name, data];
    });
    
    const results = await Promise.all(promises);
    return Object.fromEntries(results);
  },

  /**
   * Carrega conteúdo do site de forma segura
   * @returns {Promise<Object>} - Conteúdo do site
   */
  async loadSiteContent() {
    return this.load('assets/data/site-content.json');
  },

  /**
   * Carrega serviços
   * @returns {Promise<Array>} - Lista de serviços
   */
  async loadServices() {
    return this.load('assets/data/services.json');
  },

  /**
   * Carrega projetos
   * @returns {Promise<Array>} - Lista de projetos
   */
  async loadProjects() {
    return this.load('assets/data/projects.json');
  },

  /**
   * Carrega artigos do blog
   * @returns {Promise<Array>} - Lista de artigos
   */
  async loadBlogPosts() {
    return this.load('assets/data/blog.json');
  }
};

// Exportar para uso global
window.DataLoader = DataLoader;
