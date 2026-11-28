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
    status: 'Assistente de Suporte de Software @ Alumisoft',
    location: 'Sorocaba, SP',
    availability: 'CNH B • Presencial, Híbrido ou Remoto',
    summary:
      'Estudante de Análise e Desenvolvimento de Sistemas pelo SENAI, com formação técnica concluída e experiência prática em tecnologia. Forte conhecimento em Python, Flask, APIs REST, Java, Spring Boot, C#, .NET, JavaScript, Node.js e bancos relacionais. Experiência com Docker, Git, AWS e integração com serviços de Inteligência Artificial.',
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
      linkedin: 'https://www.linkedin.com/in/pedro-vieira-cavalciuk-26938326b/',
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
        'Suporte técnico especializado a clientes, solucionando dúvidas e incidentes relacionados ao sistema CEM.',
        'Instalação, configuração e atualização do sistema em ambientes locais e infraestrutura em nuvem.',
        'Diagnóstico e análise de incidentes, incluindo investigação direta em bancos de dados em ocorrências de maior complexidade.',
        'Acompanhamento e resolução de chamados técnicos, assegurando a alta disponibilidade e continuidade das operações dos clientes.',
        'Colaboração ativa com a equipe de engenharia na identificação de melhorias e soluções para a experiência dos usuários.',
      ],
      tags: [
        'Sistema CEM',
        'Bancos de Dados',
        'Cloud & On-Premises',
        'Diagnóstico de Incidentes',
        'Atendimento Técnico',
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
        'Automação de rotinas operacionais e integração de bases com SharePoint e Excel.',
      ],
      tags: [
        'Power BI',
        'Microsoft Power Apps',
        'Power Automate',
        'SharePoint',
        'Análise de Dados',
      ],
    },
  ] as ExperienceItem[],
  stats: [
    { label: 'Atuação Atual', value: 'Alumisoft' },
    { label: 'Projetos em Produção', value: '7+' },
    { label: 'Soluções com Groq / IA', value: '4' },
    { label: 'Certificações Oficiais', value: '3' },
  ] as StatItem[],
  skillCategories: [
    {
      category: 'Backend & APIs',
      skills: [
        'Python (Flask)',
        'Java (Spring Boot)',
        'C# (.NET)',
        'ASP.NET Core',
        'Node.js',
        'APIs REST',
        'Swagger',
        'JWT',
      ],
    },
    {
      category: 'DevOps, Cloud & IA',
      skills: [
        'Docker',
        'Nginx',
        'Git & GitHub',
        'AWS EC2 / VPC',
        'AWS Lambda & DynamoDB',
        'Groq API (LLMs)',
        'Scikit-learn',
        'Pandas',
      ],
    },
    {
      category: 'Bancos de Dados & Linguagens',
      skills: [
        'PostgreSQL',
        'MySQL',
        'SQLite',
        'Entity Framework',
        'TypeScript',
        'JavaScript',
        'HTML5 / CSS3',
        'Linux / Bash',
      ],
    },
    {
      category: 'Frontend & Mobile',
      skills: [
        'React',
        'Next.js',
        'Tailwind CSS',
        'React Native',
        'Expo',
        'Bootstrap',
      ],
    },
  ] as SkillCategory[],
  projects: [
    {
      id: 'smartsupport-ai',
      title: 'SmartSupport AI Agent',
      subtitle: 'Agente de atendimento e suporte técnico inteligente com Python, Flask e Groq',
      category: 'Backend & IA',
      filter: 'ai',
      description:
        'Aplicação web desenvolvida com Python/Flask e SQLite para registro de chamados e atendimento interativo. Conta com agente inteligente via Groq API (LLM de altíssima velocidade), painel administrativo para monitoramento e deploy ativo na nuvem (Render).',
      technologies: ['Python', 'Flask', 'SQLite', 'Groq API', 'REST APIs', 'Render Cloud'],
      mediaType: 'video',
      mediaSrc: '/assets/videos/ia.mp4',
      github: null,
      liveUrl: 'https://techflix-3bnw.onrender.com',
      featured: true,
      badge: 'Destaque • SmartSupport',
    },
    {
      id: 'propel',
      title: 'PropelAI: MVP Imobiliário',
      subtitle: 'Plataforma imobiliária com FastAPI, Next.js e IA Generativa',
      category: 'Full Stack & IA',
      filter: 'ai',
      description:
        'Solução para o mercado imobiliário com backend em Python/FastAPI integrado à API da Groq para análise preditiva de leads e geração dinâmica de anúncios persuasivos. Frontend em Next.js com TypeScript e métricas analíticas.',
      technologies: ['Python', 'FastAPI', 'Groq AI', 'Next.js', 'TypeScript', 'Tailwind CSS'],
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
      subtitle: 'Processamento e análise de sentimento em avaliações com Groq',
      category: 'Data & IA',
      filter: 'ai',
      description:
        'Backend em Node.js conectado à API da Groq para processamento em lote de avaliações gastronômicas. Dashboard com análise de sentimento, temas recorrentes, importação de dados e sugestões automatizadas de respostas aos clientes.',
      technologies: ['Node.js', 'Groq AI', 'JavaScript', 'Analytics', 'Dashboards'],
      mediaType: 'video',
      mediaSrc: '/assets/videos/mesaia.mp4',
      github: 'https://github.com/Trincademes/MesaIA.git',
      liveUrl: null,
      featured: true,
      badge: 'Destaque • MesaIA',
    },
    {
      id: 'toyota-api',
      title: 'Toyota Tech API',
      subtitle: 'API REST desenvolvida em Python/Flask com documentação interativa Swagger',
      category: 'Backend & APIs',
      filter: 'backend',
      description:
        'API de gerenciamento e serviços desenvolvida com arquitetura modular em Python e Flask. Inclui autenticação, modelagem de dados, validação de requisições e documentação viva e padronizada via Swagger UI / OpenAPI.',
      technologies: ['Python', 'Flask', 'REST APIs', 'Swagger UI', 'OpenAPI', 'JSON'],
      mediaType: 'code',
      github: 'https://github.com/Trincademes/Projeto-Toyota',
      liveUrl: null,
      featured: false,
      badge: 'Backend & Swagger',
    },
    {
      id: 'aws-labs',
      title: 'Laboratórios de Infraestrutura AWS',
      subtitle: 'Práticas e arquitetura de computação, rede e segurança na nuvem AWS',
      category: 'DevOps & Cloud',
      filter: 'cloud',
      description:
        'Implementação prática de infraestrutura escalável utilizando Amazon EC2, VPCs com sub-redes públicas/privadas, Internet Gateways, Route Tables, Security Groups, IAM roles, AWS Lambda sem servidor, DynamoDB, IoT Core e orquestração com Docker.',
      technologies: ['AWS EC2', 'AWS VPC', 'AWS Lambda', 'DynamoDB', 'IAM', 'Docker', 'Redes'],
      mediaType: 'code',
      github: null,
      liveUrl: null,
      featured: false,
      badge: 'Cloud & DevOps',
    },
    {
      id: 'soudrop',
      title: 'SouDrop: Catálogo & Assistente IA',
      subtitle: 'Plataforma de gestão em Laravel com chatbot Groq integrado',
      category: 'Full Stack & IA',
      filter: 'fullstack',
      description:
        'Sistema completo de catálogo e gestão de produtos desenvolvido com PHP, Laravel e Laravel Breeze. Integra banco de dados relacional MySQL e assistente inteligente com Groq AI para responder dúvidas instantâneas sobre os itens cadastrados.',
      technologies: ['PHP', 'Laravel', 'Laravel Breeze', 'MySQL', 'Groq AI', 'Tailwind CSS'],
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
      subtitle: 'Organizador de rotinas com Flask, SQLAlchemy e SMTP Mailer',
      category: 'Python & Backend',
      filter: 'backend',
      description:
        'Aplicação web desenvolvida com Flask e Python que permite o controle ordenado de tarefas com prioridades, prazos e disparo automatizado de alertas e notificações por e-mail.',
      technologies: ['Python', 'Flask', 'SQLAlchemy', 'SQLite', 'SMTP Mailer'],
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
      date: 'Março 2023 (15h)',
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
      date: 'Março 2023 (4h)',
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
      period: 'jan. 2025 – dez. 2026 (previsão)',
      status: 'Cursando (Graduação)',
      description:
        'Formação superior com foco em engenharia de software, arquitetura de sistemas, microsserviços, modelagem de banco de dados e APIs robustas.',
    },
    {
      degree: 'Técnico em Análise e Desenvolvimento de Sistemas',
      institution: 'SENAI Gaspar Ricardo Junior',
      period: 'jan. 2023 – dez. 2024',
      status: 'Concluído',
      description:
        'Formação técnica completa em desenvolvimento de software, lógica algorítmica, POO, modelagem de banco de dados e desenvolvimento web.',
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
    { name: 'Inglês', level: 'Básico - Intermediário' },
  ] as LanguageItem[],
};
