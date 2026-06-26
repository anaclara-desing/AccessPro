export interface Article {
  slug: string;
  title: string;
  category: string;
  date: string;
  author: string;
  excerpt: string;
  image: string;
  readTime: string;
  fullContent: Array<{
    heading?: string;
    paragraphs: string[];
    list?: string[];
  }>;
  conclusion?: string;
}

export const articles: Article[] = [
  {
    slug: 'lei-brasileira-inclusao-empresas',
    title: 'Lei Brasileira de Inclusão: pontos essenciais para empresas',
    category: 'Legislação',
    date: '10 Mai 2026',
    author: 'Dra. Ana Paula Silva',
    excerpt: 'Entenda obrigações importantes sobre acessibilidade física, digital, atendimento e inclusão no ambiente corporativo.',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&h=400&fit=crop',
    readTime: '8 min',
    fullContent: [
      {
        heading: 'O que a empresa precisa observar',
        paragraphs: [
          'A Lei Brasileira de Inclusão orienta empresas a remover barreiras e garantir acesso digno a produtos, serviços, espaços e comunicação.',
          'Na prática, isso envolve acessibilidade física, canais digitais utilizáveis, atendimento preparado e processos internos inclusivos.',
        ],
      },
      {
        heading: 'Boas práticas iniciais',
        paragraphs: ['Um plano de adequação deve começar por diagnóstico, priorização e registro das evidências de melhoria.'],
        list: ['Mapear barreiras físicas e digitais', 'Treinar equipes', 'Definir responsáveis e prazos', 'Revisar documentos e canais de atendimento'],
      },
    ],
    conclusion: 'Acessibilidade deve ser tratada como processo contínuo de gestão, não como ação pontual.',
  },
  {
    slug: 'wcag-acessibilidade-digital',
    title: 'WCAG: como começar a melhorar a acessibilidade digital',
    category: 'Tecnologia',
    date: '08 Mai 2026',
    author: 'Carlos Mendes',
    excerpt: 'Conheça ajustes essenciais para tornar sites e sistemas mais acessíveis para pessoas com deficiência.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop',
    readTime: '6 min',
    fullContent: [
      {
        heading: 'Prioridades técnicas',
        paragraphs: [
          'As WCAG organizam critérios para tornar conteúdos digitais perceptíveis, operáveis, compreensíveis e robustos.',
          'Empresas podem começar por itens de alto impacto, como teclado, contraste, texto alternativo e formulários acessíveis.',
        ],
        list: ['Navegação por teclado', 'Foco visível', 'Contraste adequado', 'Textos alternativos', 'Rótulos em campos de formulário'],
      },
    ],
    conclusion: 'Acessibilidade digital melhora a experiência de todos e reduz riscos em canais críticos de atendimento.',
  },
  {
    slug: 'treinamento-atendimento-acessivel',
    title: 'Atendimento acessível: como preparar equipes',
    category: 'Boas Práticas',
    date: '05 Mai 2026',
    author: 'Marina Costa',
    excerpt: 'Veja temas indispensáveis para capacitar recepção, vendas, suporte e relacionamento com clientes.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop',
    readTime: '5 min',
    fullContent: [
      {
        heading: 'O que treinar',
        paragraphs: [
          'Treinamentos de atendimento acessível devem combinar conceitos, linguagem respeitosa, prática e simulações de situações reais.',
          'O objetivo é garantir autonomia, respeito e clareza na interação com clientes e colaboradores.',
        ],
        list: ['Comunicação inclusiva', 'Tipos de deficiência', 'Uso correto de recursos de apoio', 'Encaminhamento de solicitações específicas'],
      },
    ],
    conclusion: 'Equipes treinadas reduzem barreiras no atendimento e fortalecem a reputação da empresa.',
  },
  {
    slug: 'lei-cotas-inclusao-rh',
    title: 'Lei de Cotas e inclusão: além da contratação',
    category: 'Legislação',
    date: '02 Mai 2026',
    author: 'Equipe AccessPro',
    excerpt: 'Cumprir a cota é importante, mas retenção, acessibilidade e desenvolvimento profissional também precisam entrar no plano.',
    image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&h=400&fit=crop',
    readTime: '7 min',
    fullContent: [
      {
        heading: 'Inclusão com permanência',
        paragraphs: [
          'A Lei de Cotas estabelece percentuais para contratação de pessoas com deficiência em empresas com 100 ou mais empregados.',
          'Para que a contratação seja sustentável, a empresa precisa garantir acessibilidade, adaptação razoável, gestores preparados e oportunidades de crescimento.',
        ],
      },
      {
        heading: 'Ações recomendadas',
        paragraphs: ['RH e liderança devem atuar juntos para transformar obrigação legal em inclusão real.'],
        list: ['Processo seletivo acessível', 'Integração com suporte adequado', 'Treinamento de gestores', 'Indicadores de retenção e desenvolvimento'],
      },
    ],
    conclusion: 'A inclusão efetiva depende de cultura, processos e acompanhamento contínuo.',
  },
];
