export interface EmailContact {
  address: string;
  isPrimary: boolean;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  status: string;
  bullets: string[];
  tags: string[];
}

export interface StatItem {
  label: string;
  value: string;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  filter: 'ai' | 'backend' | 'cloud' | 'fullstack';
  description: string;
  technologies: string[];
  mediaType: 'video' | 'image' | 'code';
  mediaSrc?: string;
  github: string | null;
  liveUrl: string | null;
  featured: boolean;
  badge: string;
}

export interface CertificateItem {
  title: string;
  issuer: string;
  date: string;
  description: string;
  fileUrl: string | null;
  externalUrl: string | null;
  badge: string;
  type: 'pdf' | 'link';
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  status: string;
  description: string;
}

export interface LanguageItem {
  name: string;
  level: string;
}

export const portfolioData = {
  personal: {
    status: 'Desenvolvedor Backend & IA | Python • APIs REST • Automação com LLMs',
    location: 'Sorocaba, SP',
    availability: 'CNH B • Presencial, Híbrido ou Remoto',
    summary:
      'Formado em Análise e Desenvolvimento de Sistemas pelo SENAI (dez. 2026), com base técnica na área e experiência prática em sustentação de sistemas corporativos, investigação em bancos de dados e diagnóstico de incidentes. Desenvolvo projetos de backend, APIs REST e automação com LLMs (Python, FastAPI, Flask e Groq API), além de atuar com análise de dados, SQL, Power BI e automação de rotinas. Busco oportunidade júnior em desenvolvimento backend, dados ou IA/automação.',
    resumeUrl: '/assets/docs/curriculo-pedro-vieira.pdf',
    contacts: {
      whatsapp: {
        display: '(15) 99728-5282',
        url: 'https://wa.me/5515997285282?text=Ol%C3%A1%20Pedro!%20Vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar.',
      },
      emails: [
        { address: 'pedrovieiracavalciuk@gmail.com', isPrimary: true },
        { address: 'vcavalciuk@gmail.com', isPrimary: false },
      ] as EmailContact[],
      linkedin: 'https://www.linkedin.com/in/pedro-vieira-cavalciuk-26938326b',
      github: 'https://github.com/Trincademes',
    },
  },
  experience: [
    {
      role: 'Assistente de Suporte de Software',
      company: 'Alumisoft',
      period: 'jun. 2026 – atual',
      status: 'Em atividade',
      bullets: [
        'Sustentação de sistemas corporativos e suporte técnico especializado a clientes, solucionando dúvidas e incidentes relacionados ao sistema CEM.',
        'Instalação, configuração e atualização do sistema em ambientes locais e infraestrutura em nuvem.',
        'Diagnóstico e análise de incidentes, incluindo investigação direta em bancos de dados em ocorrências de maior complexidade.',
        'Acompanhamento e resolução de chamados técnicos, assegurando a continuidade das operações dos clientes.',
        'Colaboração com a equipe de engenharia na identificação de melhorias e correções para a experiência dos usuários.',
      ],
      tags: [
        'Sistema CEM',
        'Bancos de Dados',
        'Sustentação de Sistemas',
        'Diagnóstico de Incidentes',
        'Cloud & On-Premises',
      ],
    },
    {
      role: 'Estagiário',
      company: 'Lince',
      period: 'fev. 2026 – jun. 2026',
      status: 'Concluído',
      bullets: [
        'Geração de relatórios analíticos e desenvolvimento de dashboards no Power BI para acompanhamento estratégico e análise de dados.',
        'Desenvolvimento de aplicativos empresariais utilizando a plataforma Microsoft Power Apps.',
        'Automação de rotinas operacionais com Power Automate e integração de bases em SharePoint e Excel.',
      ],
      tags: [
        'Power BI',
        'Power Apps',
        'Power Automate',
        'SharePoint',
        'Análise de Dados',
      ],
    },
  ] as ExperienceItem[],
  stats: [
    { label: 'Formação em ADS', value: 'SENAI 2026' },
    { label: 'Projetos Publicados', value: '7' },
    { label: 'Soluções com Groq / IA', value: '4' },
    { label: 'Certificações & Cursos', value: '5' },
  ] as StatItem[],
  skillCategories: [
    {
      category: 'Backend & APIs',
      skills: [
        'Python',
        'FastAPI',
        'Flask',
        'Java (Spring Boot)',
        'Node.js',
        'APIs REST',
        'Swagger / OpenAPI',
      ],
    },
    {
      category: 'Dados, BI & Automação',
      skills: [
        'SQL',
        'Power BI',
        'PostgreSQL',
        'MySQL',
        'SQLite',
        'Pandas',
        'Power Apps',
        'Power Automate',
      ],
    },
    {
      category: 'IA, Cloud & Ferramentas',
      skills: [
        'Groq API (LLMs)',
        'Automação com IA',
        'Docker',
        'Git & GitHub',
        'AWS (EC2 / VPC)',
        'SharePoint',
      ],
    },
    {
      category: 'Frontend & Linguagens Web',
      skills: [
        'JavaScript',
        'TypeScript',
        'React',
        'Next.js',
        'Tailwind CSS',
        'HTML5 / CSS3',
      ],
    },
  ] as SkillCategory[],
  projects: [
    {
      id: 'propel',
      title: 'PropelAI: MVP Imobiliário',
      subtitle: 'Qualificação de leads e geração de anúncios com FastAPI, Next.js e Groq',
      category: 'IA & Dados',
      filter: 'ai',
      description:
        'Criado para agilizar a triagem de leads e a redação de anúncios no mercado imobiliário. Desenvolvi o backend em Python/FastAPI integrado à Groq API para qualificação de contatos e geração de descrições, conectado a um painel em Next.js e TypeScript com métricas de acompanhamento.',
      technologies: ['Python', 'FastAPI', 'Groq API', 'Next.js', 'TypeScript', 'Tailwind CSS'],
      mediaType: 'video',
      mediaSrc: '/assets/videos/propel.mp4',
      github: 'https://github.com/Trincademes/PropelAI.git',
      liveUrl: null,
      featured: true,
      badge: 'Destaque • PropelAI',
    },
    {
      id: 'mesaia',
      title: 'MesaIA: Analytics de Reviews com IA',
      subtitle: 'Análise de sentimento e sugestões de resposta para avaliações com Groq',
      category: 'Dados & IA',
      filter: 'ai',
      description:
        'Pensado para transformar grandes volumes de avaliações de clientes em visão prática para restaurantes. Construí o backend em Node.js integrado à Groq API para processar comentários em lote, classificar sentimentos, identificar temas recorrentes e gerar sugestões de resposta em um dashboard analítico.',
      technologies: ['Node.js', 'Groq API', 'JavaScript', 'Análise de Dados', 'Dashboards'],
      mediaType: 'video',
      mediaSrc: '/assets/videos/mesaia.mp4',
      github: 'https://github.com/Trincademes/MesaIA.git',
      liveUrl: null,
      featured: true,
      badge: 'Destaque • MesaIA',
    },
    {
      id: 'smartsupport-ai',
      title: 'SmartSupport AI Agent',
      subtitle: 'Triagem e atendimento automatizado de chamados com Python, Flask e Groq',
      category: 'Backend & IA',
      filter: 'ai',
      description:
        'Desenvolvido para reduzir o tempo de primeira resposta em demandas de suporte técnico. Implementei a aplicação em Python/Flask com banco SQLite, agente conversacional via Groq API e painel administrativo para registro e acompanhamento de chamados, com deploy ativo no Render.',
      technologies: ['Python', 'Flask', 'SQLite', 'Groq API', 'APIs REST', 'Render'],
      mediaType: 'video',
      mediaSrc: '/assets/videos/ia.mp4',
      github: null,
      liveUrl: 'https://techflix-3bnw.onrender.com',
      featured: true,
      badge: 'Destaque • SmartSupport',
    },
    {
      id: 'toyota-api',
      title: 'Toyota Tech API',
      subtitle: 'API REST modular em Python/Flask com documentação Swagger/OpenAPI',
      category: 'Backend & APIs',
      filter: 'backend',
      description:
        'Desenvolvida para centralizar operações de gerenciamento e serviços em endpoints padronizados. Atuei na arquitetura modular em Python/Flask, modelagem de dados, validação de requisições, autenticação e documentação interativa via Swagger UI para facilitar testes e integração.',
      technologies: ['Python', 'Flask', 'APIs REST', 'Swagger UI', 'OpenAPI', 'JSON'],
      mediaType: 'code',
      github: 'https://github.com/Trincademes/Projeto-Toyota',
      liveUrl: null,
      featured: false,
      badge: 'Backend & Swagger',
    },
    {
      id: 'aws-labs',
      title: 'Laboratórios de Infraestrutura AWS',
      subtitle: 'Práticas de computação, redes e controle de acesso em ambiente AWS',
      category: 'DevOps & Cloud',
      filter: 'cloud',
      description:
        'Conjunto de laboratórios práticos voltados à configuração segura de ambientes em nuvem. Configurei instâncias Amazon EC2, redes VPC com sub-redes públicas e privadas, Internet Gateways, tabelas de rotas, Security Groups, políticas IAM e contêineres com Docker.',
      technologies: ['AWS EC2', 'AWS VPC', 'IAM', 'Docker', 'Redes'],
      mediaType: 'code',
      github: null,
      liveUrl: null,
      featured: false,
      badge: 'Cloud & DevOps',
    },
    {
      id: 'soudrop',
      title: 'SouDrop: Catálogo & Assistente IA',
      subtitle: 'Gestão de catálogo em Laravel com assistente de dúvidas via Groq',
      category: 'Full Stack & IA',
      filter: 'fullstack',
      description:
        'Criado para organizar o cadastro de produtos e acelerar o atendimento sobre itens disponíveis. Desenvolvi a plataforma em PHP/Laravel com autenticação (Breeze) e banco MySQL, integrando um assistente via Groq API para responder perguntas diretamente a partir do catálogo cadastrado.',
      technologies: ['PHP', 'Laravel', 'Laravel Breeze', 'MySQL', 'Groq API', 'Tailwind CSS'],
      mediaType: 'video',
      mediaSrc: '/assets/videos/php.mp4',
      github: 'https://github.com/Trincademes/soudrop',
      liveUrl: null,
      featured: false,
      badge: 'Laravel & Groq',
    },
    {
      id: 'task-manager',
      title: 'Gerenciador de Tarefas em Python',
      subtitle: 'Controle de rotinas com Flask, SQLAlchemy e alertas por e-mail',
      category: 'Python & Backend',
      filter: 'backend',
      description:
        'Desenvolvido para centralizar tarefas diárias e evitar perda de prazos. Implementei a aplicação em Python/Flask com persistência via SQLAlchemy e SQLite, organização por prioridades e envio automatizado de notificações por e-mail via SMTP.',
      technologies: ['Python', 'Flask', 'SQLAlchemy', 'SQLite', 'SMTP'],
      mediaType: 'image',
      mediaSrc: '/assets/images/print.png',
      github: 'https://github.com/Trincademes/gerenciador_tarefas.git',
      liveUrl: null,
      featured: false,
      badge: 'Produtividade',
    },
  ] as ProjectItem[],
  certificates: [
    {
      title: 'JavaScript Essentials 1 (JSE)',
      issuer: 'Cisco Networking Academy',
      date: 'Certificado Oficial',
      description:
        'Fundamentos avançados da linguagem JavaScript, controle de fluxo, funções e manipulação da DOM.',
      fileUrl: '/assets/docs/certificado-javascript-cisco.pdf',
      externalUrl: null,
      badge: 'Cisco Certified',
      type: 'pdf',
    },
    {
      title: 'Python 3 Essentials',
      issuer: 'Cisco Networking Academy',
      date: 'Certificado Oficial',
      description:
        'Lógica de programação com Python 3, estruturas de dados, módulos, POO e desenvolvimento de scripts.',
      fileUrl: '/assets/docs/certificado-python-cisco.pdf',
      externalUrl: null,
      badge: 'Cisco Certified',
      type: 'pdf',
    },
    {
      title: 'Google Cloud Foundations',
      issuer: 'Google Cloud Skills Boost',
      date: 'Nuvem & Infraestrutura',
      description:
        'Implementação prática de serviços em nuvem, computação escalável e serviços de dados na Google Cloud Platform.',
      fileUrl: null,
      externalUrl:
        'https://www.cloudskillsboost.google/public_profiles/b8549330-c7fd-4655-8898-b4b808e29f53',
      badge: 'Google Cloud',
      type: 'link',
    },
    {
      title: 'Desvendando o 5G',
      issuer: 'SENAI São Paulo',
      date: 'mar. 2023 (15h)',
      description:
        'Arquiteturas de rede de 5ª geração, conectividade e transformação digital.',
      fileUrl: '/assets/docs/certificado-senai-5g.pdf',
      externalUrl: null,
      badge: 'SENAI SP',
      type: 'pdf',
    },
    {
      title: 'Privacidade e Proteção de Dados (LGPD)',
      issuer: 'SENAI São Paulo',
      date: 'mar. 2023 (4h)',
      description:
        'Diretrizes e conformidade com a LGPD, direitos dos titulares e governança da segurança da informação.',
      fileUrl: '/assets/docs/certificado-senai-lgpd.pdf',
      externalUrl: null,
      badge: 'SENAI SP',
      type: 'pdf',
    },
  ] as CertificateItem[],
  education: [
    {
      degree: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
      institution: 'SENAI Gaspar Ricardo Junior',
      period: 'jan. 2025 – dez. 2026',
      status: 'Concluído',
      description:
        'Formação superior concluída com foco em engenharia de software, arquitetura de sistemas, modelagem de bancos de dados e desenvolvimento de APIs.',
    },
    {
      degree: 'Técnico em Análise e Desenvolvimento de Sistemas',
      institution: 'SENAI Gaspar Ricardo Junior',
      period: 'jan. 2023 – dez. 2024',
      status: 'Concluído',
      description:
        'Formação técnica completa em desenvolvimento de software, lógica algorítmica, POO, modelagem de bancos de dados e desenvolvimento web.',
    },
    {
      degree: 'Ensino Médio Regular',
      institution: 'SESI Mangal',
      period: 'Concluído',
      status: 'Concluído',
      description:
        'Formação básica com foco em ciências exatas, lógica e projetos multidisciplinares.',
    },
  ] as EducationItem[],
  languages: [
    { name: 'Português', level: 'Nativo' },
    { name: 'Inglês', level: 'Básico – Intermediário' },
  ] as LanguageItem[],
};
