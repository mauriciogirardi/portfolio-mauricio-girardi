import type { ReactNode } from 'react'

export type Language = 'pt' | 'en'

function Highlight({ children }: { children: ReactNode }) {
  return <span className="text-foreground">{children}</span>
}

const pt = {
  nav: {
    links: [
      { href: '#sobre', label: 'Sobre' },
      { href: '#stack', label: 'Stack' },
      { href: '#projetos', label: 'Projetos' },
      { href: '#experiencia', label: 'Experiência' },
      { href: '#contato', label: 'Contato' },
      { href: '/cv', label: 'CV' },
    ],
    cta: 'Vamos conversar',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    ariaLabel: 'Navegação principal',
  },
  themeToggle: 'Alternar tema claro e escuro',
  languageToggle: 'Alternar idioma',
  skipToContent: 'Pular para o conteúdo',
  hero: {
    availability: 'Aberto a oportunidades remotas',
    role: 'Senior Frontend Developer · React · Next.js · TypeScript · React Native',
    location: 'Albergaria-a-Velha, Portugal · Remoto na Europa e no Brasil',
    titleLine1: 'Eu crio interfaces',
    titleLine2: 'rápidas, sólidas e escaláveis.',
    intro: (
      <>
        Sou <Highlight>Mauricio Girardi</Highlight>, desenvolvedor front-end sênior. Construo
        interfaces web robustas com <Highlight>React</Highlight>, <Highlight>Next.js</Highlight> e{' '}
        <Highlight>TypeScript</Highlight> — de um design system bancário com 90+ componentes a um
        marketplace com milhões de acessos, com foco em performance, SEO e acessibilidade.
      </>
    ),
    ctaPrimary: 'Ver projetos',
    ctaSecondary: 'Fale comigo',
    githubLabel: 'GitHub',
    linkedinLabel: 'LinkedIn',
    emailLabel: 'E-mail',
    stats: {
      experienceLabel: 'Experiência',
      experienceValue: '7+ anos',
      projectsLabel: 'Componentes de design system',
      projectsValue: '90+',
      trafficLabel: 'Acessos no marketplace',
      trafficValue: 'Milhões',
      stackLabel: 'Stack',
      stackValue: 'React / Next.js / TypeScript',
    },
  },
  about: {
    headingLabel: 'Quem sou eu',
    headingTitle: 'Sobre mim',
    paragraph1: (
      <>
        Sou desenvolvedor front-end sênior com mais de 7 anos de experiência construindo interfaces
        para sistemas bancários, e-commerce de luxo, software de análise usado por organizações
        governamentais e, atualmente, um comparador de preços e marketplace com milhões de acessos.
        Trabalho principalmente com <Highlight>React</Highlight>, <Highlight>Next.js</Highlight> e{' '}
        <Highlight>TypeScript</Highlight>, cobrindo desde a arquitetura de componentes até testes e
        deploy.
      </>
    ),
    paragraph2: (
      <>
        Recentemente liderei tecnicamente o front-end de um sistema bancário na ITSector, onde fui
        responsável por um design system com mais de 90 componentes, usado por 5 equipas em 5
        produtos, além de trabalhos com micro-frontends e React Native. Gosto de código limpo,
        acessibilidade e decisões orientadas por dados e experiência do usuário.
      </>
    ),
    highlights: [
      'Arquitetura de aplicações React e Next.js escaláveis e de fácil manutenção',
      'Design system com 90+ componentes, usado por 5 equipas em 5 produtos',
      'Cultura de testes automatizados, CI/CD e code review',
      'Performance web, SEO técnico e acessibilidade em produtos de grande tráfego',
      'Liderança técnica e mentoria de desenvolvedores pleno/júnior',
    ],
  },
  stack: {
    headingLabel: 'Ecossistema',
    headingTitle: 'Tecnologias que eu domino',
    groups: [
      {
        title: 'Front-End Core',
        items: [
          'React',
          'Next.js',
          'TypeScript',
          'React Native',
          'Node.js',
          'Redux / Zustand',
          'React Query',
        ],
      },
      {
        title: 'UI & Design Systems',
        items: [
          'Tailwind CSS',
          'Storybook',
          'Design Tokens',
          'Componentização',
          'Acessibilidade (a11y)',
        ],
      },
      {
        title: 'Performance & Arquitetura',
        items: ['Core Web Vitals', 'SSR / SSG', 'Code Splitting', 'Arquitetura de componentes'],
      },
      {
        title: 'Qualidade & Ferramentas',
        items: [
          'Jest / Vitest / Testing Library',
          'Playwright',
          'Git & Code Review',
          'CI/CD',
          'Docker',
        ],
      },
    ],
  },
  projects: {
    headingLabel: 'Portfólio',
    headingTitle: 'Projetos selecionados',
    ndaLabel: 'NDA',
    ndaTitle: 'Projeto corporativo — código sob confidencialidade',
    repoLabel: 'Código aberto',
    repoTitle: 'Ver repositório no GitHub',
    items: [
      {
        title: 'Marketplace e Comparador de Preços',
        description:
          'Interfaces orientadas ao utilizador para uma plataforma de comparação de preços e marketplace com milhões de acessos. React e Next.js com estratégias SSR/SSG, foco em performance, SEO técnico, Web Vitals e acessibilidade.',
        tags: ['React', 'Next.js', 'TypeScript', 'SEO', 'Web Performance'],
        repoUrl: undefined,
      },
      {
        title: 'Case Study — Este Portfólio (Open Source)',
        description:
          'Reescrevi a resolução de idioma para rodar no servidor (React Server Components) em vez de Context no cliente, reduzindo o JS enviado na home de ~187KB para ~176KB (gzip, medido com next build). Também adicionei suíte de testes com Vitest/Testing Library, pipeline de CI no GitHub Actions (lint, typecheck, testes e build) e ajustes de acessibilidade (skip link, aria-expanded no menu mobile, navegação por teclado).',
        tags: ['Next.js', 'React Server Components', 'Vitest', 'CI/CD', 'Acessibilidade'],
        repoUrl: 'https://github.com/mauriciogirardi/portfolio-mauricio-girardi',
      },
      {
        title: 'Design System — Sistema Bancário',
        description:
          'Criação e evolução do design system de uma aplicação bancária: mais de 90 componentes usados por 5 equipas em 5 produtos, com consistência visual e escalabilidade. Desenvolvi o formulário de questionário de investimentos, com foco em usabilidade e validação de dados.',
        tags: ['React', 'Next.js', 'TypeScript', 'Design System'],
        repoUrl: undefined,
      },
      {
        title: 'E-commerce de Luxo',
        description:
          'Numa equipa de 12 pessoas, novas funcionalidades a partir do design, testes unitários, code review e correção de bugs para uma plataforma de e-commerce de alto padrão.',
        tags: ['React', 'Testes Unitários', 'Code Review', 'QA'],
        repoUrl: undefined,
      },
      {
        title: 'Software de Análise Investigativa',
        description:
          'Novas funcionalidades para um software utilizado por organizações governamentais, com foco em qualidade, code review e mentoria de novos desenvolvedores no time.',
        tags: ['React', 'Code Review', 'Mentoria'],
        repoUrl: undefined,
      },
      {
        title: 'Sistema de Gestão de Frotas',
        description:
          'Funcionalidades para monitoramento de frota em tempo real, telemetria e visão computacional, com foco em qualidade e performance.',
        tags: ['React', 'Real-time', 'Performance'],
        repoUrl: undefined,
      },
    ],
  },
  experience: {
    headingLabel: 'Trajetória',
    headingTitle: 'Experiência profissional',
    roles: [
      {
        period: 'Set 2026 — Atual',
        duration: '3 meses',
        role: 'Frontend Developer',
        meta: 'Full-time · Porto, Portugal · Remoto',
        description:
          'Atuo no desenvolvimento de interfaces para uma plataforma de comparação de preços e marketplace com milhões de acessos, com React e Next.js e foco em performance, SEO técnico, Web Vitals e acessibilidade, incluindo estratégias de renderização SSR/SSG. Escrevo testes automatizados para garantir a qualidade do código e exploro a aplicação de IAs para otimizar processos de desenvolvimento e a experiência do usuário.',
      },
      {
        period: 'Mai 2024 — Set 2026',
        duration: '2 anos e 4 meses',
        role: 'Frontend Developer',
        meta: 'Full-time · Aveiro, Portugal · Remoto',
        description:
          'Atuei no desenvolvimento de um sistema bancário, responsável pela criação e evolução de um design system com mais de 90 componentes, usado por 5 equipas em 5 produtos. Trabalhei com arquitetura de micro-frontends e fiz trabalhos com React Native. Desenvolvi o formulário de questionário de investimentos, com foco em usabilidade e validação de dados, além de colaborar na arquitetura e implementação de funcionalidades-chave do sistema. Também atuei como team leader, com foco em performance, acessibilidade e boas práticas de desenvolvimento.',
      },
      {
        period: 'Mar 2024 — Mai 2024',
        duration: '3 meses',
        role: 'Frontend Developer',
        meta: 'Full-time · Portugal · Presencial',
        description:
          'Desenvolvi jogos retrô e soluções interativas para eventos com a Play Machine, incluindo gamificação, cadastro de participantes e distribuição de prêmios. Também mantive sites em WordPress, personalizando interfaces de acordo com a identidade visual de cada cliente.',
      },
      {
        period: 'Dez 2023 — Mai 2024',
        duration: '6 meses · Freelance',
        role: 'Frontend Developer',
        meta: 'Freelance · Portugal · Remoto',
        description:
          'Atuei em sistemas de eventos e numa plataforma de ensino com React, Next.js, TypeScript, Tailwind CSS e Vitest: novas funcionalidades, atualização de layout, melhorias de responsividade e correção de bugs. Otimizei o carregamento de imagens e vídeos na plataforma de ensino.',
      },
      {
        period: 'Jun 2023 — Jan 2024',
        duration: '8 meses',
        role: 'Frontend Developer',
        meta: 'Full-time · Porto, Portugal · Remoto',
        description:
          'Numa equipa de 12 pessoas, desenvolvimento de um e-commerce para uma empresa de luxo: criação de novas funcionalidades a partir do design, apoio ao time de QA nos testes do sistema, escrita de testes unitários, code review e correção de bugs.',
      },
      {
        period: 'Nov 2021 — Mai 2023',
        duration: '1 ano e 7 meses',
        role: 'Frontend Developer',
        meta: 'Full-time · Florianópolis, SC, Brasil · Remoto',
        description:
          'Desenvolvimento frontend de um sistema de análise investigativa para forças de segurança, construído com React. Responsável por um módulo de ponta a ponta — análise, planejamento, design e desenvolvimento — e pela criação da suíte de testes automatizados (unitários e end-to-end), com code review e pair programming.',
      },
      {
        period: 'Mar 2021 — Out 2021',
        duration: '8 meses',
        role: 'Frontend Developer',
        meta: 'Full-time · Remoto',
        description:
          'Desenvolvimento frontend para produtos de rastreamento e gestão de frotas: linearidade de estoque considerando lead time e vendas em tempo real, monitoramento de veículos com telemetria, câmeras de fadiga e visão computacional. Responsável por um módulo do sistema e pela criação de testes automatizados, com code review e pair programming.',
      },
      {
        period: 'Jan 2020 — Jun 2020',
        duration: '6 meses',
        role: 'Frontend Developer',
        meta: 'Part-time · Jaraguá do Sul, SC, Brasil · Presencial',
        description:
          'Landing page institucional com simulador de empréstimos para clientes de microcrédito consultarem informações e simularem contratações. Responsável pelo desenvolvimento e manutenção de SPAs em React.js.',
      },
    ],
  },
  contact: {
    headingLabel: 'Próximo passo',
    headingTitle: 'Vamos construir algo juntos?',
    heading2: 'Aberto a oportunidades remotas na Europa e no Brasil e a consultorias técnicas.',
    paragraph:
      'Baseado em Albergaria-a-Velha, Aveiro, Portugal. Me chame diretamente por e-mail ou pelas redes abaixo — normalmente respondo em até 1 dia útil.',
    cta: 'Enviar um e-mail',
    channelLabels: ['E-mail', 'Telefone', 'LinkedIn', 'GitHub'],
  },
  footer: {
    rights: 'Todos os direitos reservados.',
    madeWith: 'Feito com React, Next.js & Tailwind CSS',
  },
  cv: {
    backToPortfolio: 'Voltar ao portfólio',
    printButton: 'Baixar / Imprimir PDF',
    role: 'Desenvolvedor Front-End Sênior',
    location: 'Albergaria-a-Velha, Aveiro, Portugal',
    sections: {
      profile: 'Perfil',
      experience: 'Experiência Profissional',
      education: 'Formação Acadêmica',
      skills: 'Habilidades',
      languages: 'Idiomas',
    },
    profileText:
      'Desenvolvedor Front-End Sênior com mais de 7 anos de experiência em sistemas bancários, e-commerce de luxo, software governamental e marketplace de grande tráfego. Especializado em React, Next.js, TypeScript, Node.js e React Native, com foco em performance, SEO e acessibilidade. Criou um design system com mais de 90 componentes usado por 5 equipas em 5 produtos. Aberto a oportunidades remotas na Europa e no Brasil.',
    experience: [
      {
        role: 'Desenvolvedor Front-end',
        location: 'Porto, Portugal',
        period: 'Set 2026 — Atual',
        bullets: [
          'Desenvolve interfaces para plataforma de comparação de preços e marketplace com milhões de acessos, com React e Next.js, foco em performance, SEO técnico, Web Vitals e acessibilidade (SSR/SSG).',
          'Constrói interfaces responsivas e acessíveis seguindo boas práticas de acessibilidade.',
          'Escreve testes automatizados para garantir a qualidade e a confiabilidade do código.',
          'Explora a aplicação de IAs para otimizar fluxos de desenvolvimento e experiência do usuário.',
        ],
      },
      {
        role: 'Desenvolvedor Front-end',
        location: 'Aveiro, Portugal',
        period: 'Mai 2024 — Set 2026',
        bullets: [
          'Criou e evoluiu um design system bancário com mais de 90 componentes, usado por 5 equipas em 5 produtos; trabalhos com micro-frontends e React Native.',
          'Desenvolveu um formulário de questionário de investimentos com ênfase em usabilidade e validação de dados.',
          'Colaborou na arquitetura do sistema e implementou funcionalidades principais.',
          'Otimizou performance e acessibilidade seguindo as melhores práticas do mercado.',
          'Apoiou novos membros da equipe para acelerar o onboarding.',
          'Realizou revisões de código, escreveu testes unitários e corrigiu bugs.',
        ],
      },
      {
        role: 'Desenvolvedor Front-end',
        location: 'Portugal',
        period: 'Mar 2024 — Mai 2024',
        bullets: [
          'Desenvolveu jogos retrô e soluções interativas para eventos com a Play Machine: gamificação, cadastro de participantes e distribuição de prêmios.',
          'Manteve sites em WordPress, personalizando interfaces conforme a identidade visual de cada cliente.',
        ],
      },
      {
        role: 'Desenvolvedor Front-end (Freelance)',
        location: 'Remoto, Portugal',
        period: 'Dez 2023 — Mai 2024',
        bullets: [
          'Sistemas de eventos e plataforma de ensino com React, Next.js, TypeScript, Tailwind CSS e Vitest; otimizou o carregamento de imagens e vídeos.',
          'Corrigiu bugs e entregou novas funcionalidades com melhorias de UI.',
        ],
      },
      {
        role: 'Desenvolvedor Front-end',
        location: 'Porto, Portugal',
        period: 'Jun 2023 — Jan 2024',
        bullets: [
          'Numa equipa de 12 pessoas, desenvolveu uma plataforma de e-commerce de luxo.',
          'Implementou novas funcionalidades com base em especificações de design.',
          'Colaborou com a equipe de QA nos testes e garantiu a qualidade do código por meio de revisões e testes unitários.',
        ],
      },
      {
        role: 'Desenvolvedor Front-end',
        location: 'Remoto',
        period: 'Nov 2021 — Mai 2023',
        bullets: [
          'Sistema de análise investigativa para forças de segurança em React; responsável por um módulo de ponta a ponta e pela suíte de testes automatizados.',
          'Desenvolveu novas funcionalidades, realizou revisões de código e apoiou testes de QA.',
          'Auxiliou no onboarding de novos desenvolvedores.',
        ],
      },
      {
        role: 'Desenvolvedor Front-end Júnior',
        location: 'Remoto',
        period: 'Mar 2021 — Out 2021',
        bullets: [
          'Produtos de rastreamento e gestão de frotas com telemetria em tempo real, monitoramento de fadiga e visão computacional; responsável por um módulo e testes automatizados.',
          'Entregou funcionalidades de alta qualidade em múltiplos produtos com foco em performance.',
        ],
      },
      {
        role: 'Desenvolvedor Front-end',
        location: 'Jaraguá do Sul, Brasil',
        period: 'Jan 2020 — Jun 2020',
        bullets: [
          'Desenvolveu e manteve SPAs em React.js para landing pages e sistemas de simulação de empréstimos.',
        ],
      },
    ],
    education: {
      degree: 'Bacharelado em Engenharia de Software',
      period: 'Início Set 2019',
      institution:
        'Universidade Cruzeiro do Sul — São Francisco do Sul, Brasil · Em pausa (5º semestre)',
    },
    skills: [
      {
        title: 'Front-end',
        items:
          'React.js, Next.js, React Native, TypeScript, TailwindCSS, CSS Modules, Styled-components, HTML, CSS, Vite, Shadcn/UI, Storybook',
      },
      {
        title: 'Back-end & APIs',
        items: 'Node.js, Express, Nest.js, Fastify, Knex.js, Prisma, PostgreSQL',
      },
      {
        title: 'Testes',
        items: 'Jest, Vitest, React Testing Library, Cypress',
      },
      {
        title: 'DevOps & Ferramentas',
        items: 'Docker, GitLab, Azure DevOps, CI/CD, pnpm, yarn, npm',
      },
      {
        title: 'Gerenciamento de Estado',
        items: 'Redux, Zustand, Easy-peasy',
      },
      {
        title: 'Outros',
        items: 'Three.js, Python, Spring Boot, Zod, React Hook Form, Scrum, Jira',
      },
    ],
    languagesText: <>Português — Nativo &nbsp;·&nbsp; Inglês — A2, nível básico (em andamento)</>,
  },
} satisfies Record<string, unknown>

const en: typeof pt = {
  nav: {
    links: [
      { href: '#sobre', label: 'About' },
      { href: '#stack', label: 'Stack' },
      { href: '#projetos', label: 'Projects' },
      { href: '#experiencia', label: 'Experience' },
      { href: '#contato', label: 'Contact' },
      { href: '/cv', label: 'CV' },
    ],
    cta: "Let's talk",
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    ariaLabel: 'Main navigation',
  },
  themeToggle: 'Toggle light and dark theme',
  languageToggle: 'Switch language',
  skipToContent: 'Skip to content',
  hero: {
    availability: 'Open to remote opportunities',
    role: 'Senior Frontend Developer · React · Next.js · TypeScript · React Native',
    location: 'Albergaria-a-Velha, Portugal · Remote across Europe and Brazil',
    titleLine1: 'I build interfaces',
    titleLine2: 'fast, robust and scalable.',
    intro: (
      <>
        I'm <Highlight>Mauricio Girardi</Highlight>, a senior front-end developer. I build robust
        web interfaces with <Highlight>React</Highlight>, <Highlight>Next.js</Highlight> and{' '}
        <Highlight>TypeScript</Highlight> — from a 90+ component banking design system to a
        marketplace with millions of visits, focused on performance, SEO and accessibility.
      </>
    ),
    ctaPrimary: 'View projects',
    ctaSecondary: 'Contact me',
    githubLabel: 'GitHub',
    linkedinLabel: 'LinkedIn',
    emailLabel: 'Email',
    stats: {
      experienceLabel: 'Experience',
      experienceValue: '7+ years',
      projectsLabel: 'Design system components',
      projectsValue: '90+',
      trafficLabel: 'Marketplace visits',
      trafficValue: 'Millions',
      stackLabel: 'Stack',
      stackValue: 'React / Next.js / TypeScript',
    },
  },
  about: {
    headingLabel: 'Who I am',
    headingTitle: 'About me',
    paragraph1: (
      <>
        I'm a senior front-end developer with more than 7 years of experience building interfaces
        for banking systems, luxury e-commerce, analysis software used by government organizations
        and, currently, a price-comparison platform and marketplace with millions of visits. I work
        mainly with <Highlight>React</Highlight>, <Highlight>Next.js</Highlight> and{' '}
        <Highlight>TypeScript</Highlight>, covering everything from component architecture to
        testing and deployment.
      </>
    ),
    paragraph2: (
      <>
        I recently led the front-end technically for a banking system at ITSector, where I was
        responsible for a design system with 90+ components used by 5 teams across 5 products,
        alongside micro-frontend and React Native work. I enjoy clean code, accessibility and
        decisions driven by data and user experience.
      </>
    ),
    highlights: [
      'Architecture of scalable, maintainable React and Next.js applications',
      'Design system with 90+ components, used by 5 teams across 5 products',
      'Culture of automated testing, CI/CD and code review',
      'Web performance, technical SEO and accessibility on high-traffic products',
      'Technical leadership and mentoring of mid-level/junior developers',
    ],
  },
  stack: {
    headingLabel: 'Ecosystem',
    headingTitle: 'Technologies I work with',
    groups: [
      {
        title: 'Front-End Core',
        items: ['React', 'Next.js', 'TypeScript', 'Redux / Zustand', 'React Query'],
      },
      {
        title: 'UI & Design Systems',
        items: [
          'Tailwind CSS',
          'Storybook',
          'Design Tokens',
          'Componentization',
          'Accessibility (a11y)',
        ],
      },
      {
        title: 'Performance & Architecture',
        items: ['Core Web Vitals', 'SSR / SSG', 'Code Splitting', 'Component architecture'],
      },
      {
        title: 'Quality & Tooling',
        items: ['Jest / Testing Library', 'Playwright', 'Git & Code Review', 'CI/CD', 'Docker'],
      },
    ],
  },
  projects: {
    headingLabel: 'Portfolio',
    headingTitle: 'Selected projects',
    ndaLabel: 'NDA',
    ndaTitle: 'Corporate project — code under NDA',
    repoLabel: 'Open source',
    repoTitle: 'View repository on GitHub',
    items: [
      {
        title: 'Marketplace & Price-Comparison Platform',
        description:
          'User-facing interfaces for a price-comparison platform and marketplace with millions of visits. React and Next.js with SSR/SSG strategies, focused on performance, technical SEO, Web Vitals and accessibility.',
        tags: ['React', 'Next.js', 'TypeScript', 'SEO', 'Web Performance'],
        repoUrl: undefined,
      },
      {
        title: 'Case Study — This Portfolio (Open Source)',
        description:
          'Rewrote language resolution to run on the server (React Server Components) instead of client-side Context, cutting the JS shipped on the homepage from ~187KB to ~176KB (gzip, measured with next build). Also added a Vitest/Testing Library test suite, a GitHub Actions CI pipeline (lint, typecheck, tests and build) and accessibility fixes (skip link, aria-expanded on the mobile menu, keyboard navigation).',
        tags: ['Next.js', 'React Server Components', 'Vitest', 'CI/CD', 'Accessibility'],
        repoUrl: 'https://github.com/mauriciogirardi/portfolio-mauricio-girardi',
      },
      {
        title: 'Design System — Banking System',
        description:
          'Creation and evolution of the design system for a banking application: 90+ components used by 5 teams across 5 products, ensuring visual consistency and scalability. I built the investment questionnaire form, focused on usability and data validation.',
        tags: ['React', 'Next.js', 'TypeScript', 'Design System'],
        repoUrl: undefined,
      },
      {
        title: 'Luxury E-commerce',
        description:
          'In a 12-person team, new features built from design specs, unit tests, code review and bug fixes for a high-end e-commerce platform.',
        tags: ['React', 'Unit Tests', 'Code Review', 'QA'],
        repoUrl: undefined,
      },
      {
        title: 'Investigative Analysis Software',
        description:
          'New features for software used by government organizations, focused on quality, code review and mentoring new developers on the team.',
        tags: ['React', 'Code Review', 'Mentorship'],
        repoUrl: undefined,
      },
      {
        title: 'Fleet Management System',
        description:
          'Features for real-time fleet monitoring, telemetry and computer vision, focused on quality and performance.',
        tags: ['React', 'Real-time', 'Performance'],
        repoUrl: undefined,
      },
    ],
  },
  experience: {
    headingLabel: 'Journey',
    headingTitle: 'Professional experience',
    roles: [
      {
        period: 'Sep 2026 — Present',
        duration: '3 months',
        role: 'Frontend Developer',
        meta: 'Full-time · Porto, Portugal · Remote',
        description:
          'I build user-facing interfaces for a price-comparison platform and marketplace with millions of visits, using React and Next.js with a focus on performance, technical SEO, Web Vitals and accessibility, including SSR/SSG rendering strategies. I write automated tests to ensure code quality and explore the use of AI to optimize development workflows and user experience.',
      },
      {
        period: 'May 2024 — Sep 2026',
        duration: '2 years and 4 months',
        role: 'Frontend Developer',
        meta: 'Full-time · Aveiro, Portugal · Remote',
        description:
          'I worked on the development of a banking system, responsible for building and evolving a design system with 90+ components used by 5 teams across 5 products. I worked with micro-frontend architecture and contributed to React Native work. I built the investment questionnaire form, focused on usability and data validation, and collaborated on the architecture and implementation of key system features. I also acted as team leader, focusing on performance, accessibility and development best practices.',
      },
      {
        period: 'Mar 2024 — May 2024',
        duration: '3 months',
        role: 'Frontend Developer',
        meta: 'Full-time · Portugal · On-site',
        description:
          "I built retro games and interactive event solutions with Play Machine, including gamification, participant registration and prize distribution. I also maintained WordPress sites, customizing interfaces to match each client's visual identity.",
      },
      {
        period: 'Dec 2023 — May 2024',
        duration: '6 months · Freelance',
        role: 'Frontend Developer',
        meta: 'Freelance · Portugal · Remote',
        description:
          'I worked on event management systems and an e-learning platform with React, Next.js, TypeScript, Tailwind CSS and Vitest: new features, layout updates, responsiveness improvements and bug fixing. I optimized image and video loading on the e-learning platform.',
      },
      {
        period: 'Jun 2023 — Jan 2024',
        duration: '8 months',
        role: 'Frontend Developer',
        meta: 'Full-time · Porto, Portugal · Remote',
        description:
          'In a 12-person team, development of an e-commerce platform for a luxury brand: building new features from design specs, supporting the QA team with system testing, writing unit tests, code review and bug fixes.',
      },
      {
        period: 'Nov 2021 — May 2023',
        duration: '1 year and 7 months',
        role: 'Frontend Developer',
        meta: 'Full-time · Florianópolis, SC, Brazil · Remote',
        description:
          'Frontend development of an investigative analysis system for law-enforcement use, built with React. Owned a system module end to end — analysis, planning, design and development — and created the automated test suite (unit and end-to-end), with code review and pair programming.',
      },
      {
        period: 'Mar 2021 — Oct 2021',
        duration: '8 months',
        role: 'Frontend Developer',
        meta: 'Full-time · Remote',
        description:
          'Frontend development for vehicle-tracking and fleet management products: inventory linearity considering lead time and real-time sales, vehicle monitoring with telemetry, fatigue cameras and computer vision. Owned a system module and created automated tests, with code review and pair programming.',
      },
      {
        period: 'Jan 2020 — Jun 2020',
        duration: '6 months',
        role: 'Frontend Developer',
        meta: 'Part-time · Jaraguá do Sul, SC, Brazil · On-site',
        description:
          'Corporate landing page with a loan simulator for microcredit clients to check information and simulate loan applications. Responsible for developing and maintaining SPAs in React.js.',
      },
    ],
  },
  contact: {
    headingLabel: 'Next step',
    headingTitle: "Let's build something together?",
    heading2: 'Open to remote opportunities in Europe and Brazil, and to technical consulting.',
    paragraph:
      'Based in Albergaria-a-Velha, Aveiro, Portugal. Reach out directly by email or through the channels below — I usually reply within 1 business day.',
    cta: 'Send an email',
    channelLabels: ['Email', 'Phone', 'LinkedIn', 'GitHub'],
  },
  footer: {
    rights: 'All rights reserved.',
    madeWith: 'Built with React, Next.js & Tailwind CSS',
  },
  cv: {
    backToPortfolio: 'Back to portfolio',
    printButton: 'Download / Print PDF',
    role: 'Senior Front-End Developer',
    location: 'Aveiro, Portugal',
    sections: {
      profile: 'Profile',
      experience: 'Professional Experience',
      education: 'Education',
      skills: 'Skills',
      languages: 'Languages',
    },
    profileText:
      'Senior Front-End Developer with 7+ years of experience across banking systems, luxury e-commerce, government software and a high-traffic marketplace. Specialized in React, Next.js, TypeScript, Node.js and React Native, focused on performance, SEO and accessibility. Built a design system with 90+ components used by 5 teams across 5 products. Open to remote opportunities in Europe and Brazil.',
    experience: [
      {
        role: 'Front-end Developer',
        location: 'Porto, Portugal',
        period: 'Sep 2026 — Present',
        bullets: [
          'Builds interfaces for a price-comparison platform and marketplace with millions of visits, with React and Next.js, focused on performance, technical SEO, Web Vitals and accessibility (SSR/SSG).',
          'Builds responsive and accessible interfaces following accessibility best practices.',
          'Writes automated tests to ensure code quality and reliability.',
          'Explores AI applications to optimize development workflows and user experience.',
        ],
      },
      {
        role: 'Front-end Developer',
        location: 'Aveiro, Portugal',
        period: 'May 2024 — Sep 2026',
        bullets: [
          'Built and evolved a banking design system with 90+ components used by 5 teams across 5 products; micro-frontend and React Native work.',
          'Built an investment questionnaire form with an emphasis on usability and data validation.',
          'Collaborated on the system architecture and implemented core features.',
          'Optimized performance and accessibility following market best practices.',
          'Supported new team members to speed up onboarding.',
          'Performed code reviews, wrote unit tests and fixed bugs.',
        ],
      },
      {
        role: 'Front-end Developer',
        location: 'Portugal',
        period: 'Mar 2024 — May 2024',
        bullets: [
          'Built retro games and interactive event solutions with Play Machine: gamification, participant registration and prize distribution.',
          "Maintained WordPress sites, customizing interfaces to match each client's visual identity.",
        ],
      },
      {
        role: 'Front-end Developer (Freelance)',
        location: 'Remote, Portugal',
        period: 'Dec 2023 — May 2024',
        bullets: [
          'Event systems and e-learning platform with React, Next.js, TypeScript, Tailwind CSS and Vitest; optimized image and video loading.',
          'Fixed bugs and delivered new features with UI improvements.',
        ],
      },
      {
        role: 'Front-end Developer',
        location: 'Porto, Portugal',
        period: 'Jun 2023 — Jan 2024',
        bullets: [
          'In a 12-person team, developed a luxury e-commerce platform.',
          'Implemented new features based on design specifications.',
          'Collaborated with the QA team on testing and ensured code quality through reviews and unit tests.',
        ],
      },
      {
        role: 'Front-end Developer',
        location: 'Remote',
        period: 'Nov 2021 — May 2023',
        bullets: [
          'Investigative analysis system for law-enforcement use in React; owned a module end to end and created the automated test suite.',
          'Developed new features, performed code reviews and supported QA testing.',
          'Helped onboard new developers.',
        ],
      },
      {
        role: 'Junior Front-end Developer',
        location: 'Remote',
        period: 'Mar 2021 — Oct 2021',
        bullets: [
          'Vehicle-tracking and fleet management products with real-time telemetry, fatigue monitoring and computer vision; owned a module and created automated tests.',
          'Delivered high-quality features across multiple products with a focus on performance.',
        ],
      },
      {
        role: 'Front-end Developer',
        location: 'Jaraguá do Sul, Brazil',
        period: 'Jan 2020 — Jun 2020',
        bullets: [
          'Developed and maintained SPAs in React.js for landing pages and loan simulation systems.',
        ],
      },
    ],
    education: {
      degree: "Bachelor's Degree in Software Engineering",
      period: 'Started Sep 2019',
      institution:
        'Universidade Cruzeiro do Sul — São Francisco do Sul, Brazil · On hold (5th semester)',
    },
    skills: [
      {
        title: 'Front-end',
        items:
          'React.js, Next.js, React Native, TypeScript, TailwindCSS, CSS Modules, Styled-components, HTML, CSS, Vite, Shadcn/UI, Storybook',
      },
      {
        title: 'Back-end & APIs',
        items: 'Node.js, Express, Nest.js, Fastify, Knex.js, Prisma, PostgreSQL',
      },
      {
        title: 'Testing',
        items: 'Jest, Vitest, React Testing Library, Cypress',
      },
      {
        title: 'DevOps & Tools',
        items: 'Docker, GitLab, Azure DevOps, CI/CD, pnpm, yarn, npm',
      },
      {
        title: 'State Management',
        items: 'Redux, Zustand, Easy-peasy',
      },
      {
        title: 'Other',
        items: 'Three.js, Python, Spring Boot, Zod, React Hook Form, Scrum, Jira',
      },
    ],
    languagesText: <>Portuguese — Native &nbsp;·&nbsp; English — A2, basic level (in progress)</>,
  },
}

export const translations: Record<Language, typeof pt> = { pt, en }

export type Translations = typeof pt
