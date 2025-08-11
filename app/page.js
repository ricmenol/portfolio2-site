"use client";

import React, {
  useState,
  useRef,
  useEffect
} from 'react';
// Importação dos ícones do Lucide React para um visual mais moderno
import {
  CircleDollarSign,
  Zap,
  Ship,
  Factory,
  Phone,
  Linkedin,
  ArrowUp
} from 'lucide-react';

// Dados de exemplo atualizados com a nova estrutura para o portfólio
const siteData = {
 header: {
    name: 'MAURÍCIO GUIMARÃES',
    tagline: 'Expertise em Engenharia e Gestão de Projetos de Alto Nível',
    image: '20151217_140117.jpg',
  },
  
   about: {
    title: 'Minha Jornada',
    image: '20151210_094819.jpg',
    text: `Com mais de duas décadas de experiência em engenharia e gestão de projetos, dedico minha carreira a transformar desafios complexos em soluções de sucesso. Minha jornada é marcada pelo compromisso com a excelência, segurança e a entrega de resultados tangíveis em projetos de grande escala.`,
  },
  portfolio: {
    categories: [{
      key: 'oil-gas',
      label: 'Oil & Gas',
      // Novo ícone do Lucide React
      icon: < CircleDollarSign size = {
        40
      }
      />,
    }, {
      key: 'energy-gen',
      label: 'Geração de Energia',
      // Novo ícone do Lucide React
      icon: < Zap size = {
        40
      }
      />,
    }, {
      key: 'naval',
      label: 'Indústria Naval',
      // Novo ícone do Lucide React
      icon: < Ship size = {
        40
      }
      />,
    }, {
      key: 'industrial-lines',
      label: 'Linhas Industriais',
      // Novo ícone do Lucide React
      icon: < Factory size = {
        40
      }
      />,
    }, ],
      projects: {
      'oil-gas': [{
        title: 'Projeto FPSO P-XX',
        description: 'Gestão completa do comissionamento e testes de performance, assegurando a conformidade e a entrega dentro do prazo. Mitigação de riscos em um ambiente complexo e de alta pressão.',
        image: '640.jpg',
      }, {
        title: 'Gerenciamento de Supply Chain',
        description: 'Coordenação de fornecedores, expedição, negociação e coordenação de remessas de pacotes em projetos EPCI.',
        image: 'Conector.jpg',
      }, ],
      'energy-gen': [{
        title: 'Usinas Termelétricas',
        description: 'Coordenação e gestão contratual de manutenção preventiva e corretiva, garantindo a operação contínua e a eficiência máxima da usina.',
        image: '20191208_014120.jpg',
      }, ],
      'naval': [{
        title: 'Indústria Naval',
        description: 'Suporte e coordenação técnica em embarcações, incluindo comissionamento, testes operacionais e fiscalização da construção.',
        image: '20151110_141910.jpg',
      }, ],
      'industrial-lines': [{
        title: 'Manutenção de Linhas Industriais',
        description: 'Otimização da execução com conhecimento em processo de manufatura, garantindo a continuidade das operações e a qualidade do produto final.',
        image: '20190814_165904.jpg',
      }, ],
    },
  },
  contact: {
    email: 'mauricio-guimaraes@hotmail.com',
    phone: '+55 21 99961-7837',
    linkedin: 'https://br.linkedin.com/in/mauricioantonio',
    address: 'Niterói, Rio de Janeiro',
  },
};

const App = () => {
  // Estado para controlar qual categoria de portfólio está ativa
  const [activeCategory, setActiveCategory] = useState('oil-gas');
  // Usando useRef para referenciar a seção de detalhes dos projetos
  const projectDetailsRef = useRef(null);
  const portfolioCategoriesRef = useRef(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Efeito para adicionar e remover o listener de scroll
  useEffect(() => {
    const handleScroll = () => {
      // Define a visibilidade do botão 'Voltar ao Topo' com base na posição da rolagem
      if (window.scrollY > 300) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Função para rolar para o topo da página
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  // Função que lida com a mudança de categoria e rola a página para a seção de detalhes
  const handleCategoryClick = (categoryKey) => {
    setActiveCategory(categoryKey);
    // Rolagem suave para a seção de projetos após a seleção da categoria, apenas em telas pequenas
    if (window.innerWidth < 768 && projectDetailsRef.current) {
      setTimeout(() => {
        projectDetailsRef.current.scrollIntoView({
          behavior: 'smooth'
        });
      }, 100);
    }
  };

  const handleBackToCategories = () => {
    if (portfolioCategoriesRef.current) {
      portfolioCategoriesRef.current.scrollIntoView({
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="font-sans text-white bg-gray-900">
      {/* Header Section */}
      <header className="relative min-h-screen bg-cover bg-center flex items-start justify-start p-8 md:p-16" style={{
        backgroundImage: `url(${siteData.header.image})`
      }}>
        {/* Adiciona uma sobreposição sutil para melhor contraste em telas pequenas */}
        <div className="absolute inset-0 bg-black opacity-10"></div>
        {/* A largura foi ajustada para max-w-3xl e a margem superior foi ajustada para -mt-2 */}
        <div className="relative z-10 p-6 md:p-8 rounded-xl backdrop-blur-md bg-white/10 mx-auto md:mx-0 md:ml-1 -mt-2 md:-mt-2 text-center md:text-left max-w-3xl">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-2 md:mb-4">{siteData.header.name}</h1>
          <p className="text-lg md:text-xl lg:text-2xl font-light text-sky-200">{siteData.header.tagline}</p>
          <a href="#about" className="mt-6 md:mt-8 inline-block px-6 md:px-8 py-2 md:py-3 text-sm md:text-lg font-semibold text-gray-900 bg-sky-400 rounded-full hover:bg-sky-500 transition duration-300 transform hover:scale-105">Conheça meu trabalho</a>
        </div>
      </header>

      {/* About Section */}
      <section id="about" className="container mx-auto py-20 px-6 lg:px-20">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/2">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-sky-400">{siteData.about.title}</h2>
            <p className="text-gray-300 leading-relaxed text-lg mb-8">{siteData.about.text}</p>
          </div>
          <div className="lg:w-1/2">
            <img src={siteData.about.image} alt="Maurício Guimarães no trabalho" className="rounded-3xl shadow-2xl w-full h-auto" />
          </div>
        </div>
      </section>

      {/* Portfolio/Projects Section */}
      <section id="projects" className="bg-gray-800 py-20">
        <div className="container mx-auto px-6 lg:px-20 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-sky-400">Portfólio por Área de Atuação</h2>
          {/* Menu de categorias do portfólio */}
          <div ref={portfolioCategoriesRef} className="flex flex-wrap justify-center gap-6 mb-12">
            {siteData.portfolio.categories.map((category) => (
              <button
                key={category.key}
                onClick={() => handleCategoryClick(category.key)}
                className={`flex flex-col items-center p-6 rounded-2xl shadow-lg transition duration-300 transform hover:scale-105
                  ${activeCategory === category.key ? 'bg-sky-600 text-white scale-105' : 'bg-gray-900 text-gray-300 hover:bg-gray-700'}`}
              >
                {category.icon}
                <p className="mt-4 text-sm font-medium">{category.label}</p>
              </button>
            ))}
          </div>
          {/* Exibição dos projetos da categoria ativa */}
          <div ref={projectDetailsRef} className="flex flex-wrap justify-center gap-10">
            {siteData.portfolio.projects[activeCategory].map((project, index) => (
              <div key={index} className="bg-gray-900 rounded-3xl overflow-hidden shadow-2xl transition duration-300 transform hover:scale-105 group w-full md:w-[calc(50%-20px)] lg:w-[calc(33.33%-27px)]">
                <div className="relative overflow-hidden">
                  <img src={project.image} alt={project.title} className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-sky-500 opacity-0 group-hover:opacity-40 transition-opacity duration-500"></div>
                </div>
                <div className="p-8 text-left">
                  <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                  <p className="text-gray-300 text-sm leading-relaxed">{project.description}</p>
                </div>
              </div>
            ))}
            {/* Adiciona o botão de voltar, visível apenas em telas pequenas */}
            <button
              onClick={handleBackToCategories}
              className="md:hidden flex items-center justify-center p-4 bg-sky-600 text-white rounded-full shadow-lg hover:bg-sky-500 transition duration-300 mb-6"
            >
              <ArrowUp size={24} />
              <span className="ml-2">Voltar às Áreas de Atuação</span>
            </button>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="bg-gray-900 py-16 px-6 lg:px-20">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between">
          <div className="text-center md:text-left mb-8 md:mb-0">
            <h4 className="text-2xl font-bold text-white mb-2">MAURÍCIO GUIMARÃES</h4>
            <p className="text-gray-400">{siteData.contact.address}</p>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-6">
            <a href={`tel:${siteData.contact.phone}`} className="flex items-center text-gray-300 hover:text-sky-400 transition-colors duration-300">
              {/* Ícone de telefone atualizado para garantir exibição correta */}
              <Phone size={24} className="h-6 w-6 mr-2" />
              {siteData.contact.phone}
            </a>
            <a href={`mailto:${siteData.contact.email}`} className="flex items-center text-gray-300 hover:text-sky-400 transition-colors duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path d="M2.003 5.884L10 11l7.997-5.116A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
              {siteData.contact.email}
            </a>
            <a href={siteData.contact.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-sky-400 transition-colors duration-300">
              {/* Ícone do LinkedIn atualizado para garantir exibição correta */}
              <Linkedin size={24} className="h-6 w-6" />
            </a>
          </div>
        </div>
        <div className="mt-8 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Maurício Guimarães. Todos os direitos reservados.
        </div>
      </footer>

      {/* Botão "Voltar ao Topo" */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 p-4 bg-sky-600 text-white rounded-full shadow-lg hover:bg-sky-500 transition duration-300 transform hover:scale-110 z-50"
        >
          <ArrowUp size={24} />
        </button>
      )}
    </div>
  );
};

export default App;
