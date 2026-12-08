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
      { href: '#recomendacoes', label: 'Recomendações' },
      { href: '#contacto', label: 'Contacto' },
      { href: '/cv', label: 'CV' },
    ],
    cta: 'Vamos conversar',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    ariaLabel: 'Navegação principal',
  },
  themeToggle: 'Alternar tema claro e escuro',
  languageToggle: 'Alternar idioma',
  skipToContent: 'Saltar para o conteúdo',
  hero: {
    availability: 'Aberto a oportunidades remotas',
    role: 'Senior Frontend Developer · React · Next.js · TypeScript · React Native',
    location: 'Albergaria-a-Velha, Portugal · Remoto na Europa e no Brasil',
    titleLine1: 'Eu crio interfaces',
    titleLine2: 'rápidas, sólidas e escaláveis.',
    intro: (
      <>
        Sou <Highlight>Mauricio Girardi</Highlight>, desenvolvedor front-end sénior. Construo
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
        Sou desenvolvedor front-end sénior com mais de 7 anos de experiência construindo interfaces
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
        acessibilidade e decisões orientadas por dados e experiência do utilizador.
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
        metric: 'Milhões de acessos',
        description:
          'Interfaces orientadas ao utilizador para uma plataforma de comparação de preços e marketplace com milhões de acessos. React e Next.js com estratégias SSR/SSG, foco em performance, SEO técnico, Web Vitals e acessibilidade.',
        tags: ['React', 'Next.js', 'TypeScript', 'SEO', 'Web Performance'],
        repoUrl: undefined,
      },
      {
        title: 'Case Study — Este Portfólio (Open Source)',
        metric: '~187KB → ~176KB de JS',
        description:
          'Reescrevi a resolução de idioma para rodar no servidor (React Server Components) em vez de Context no cliente, reduzindo o JS enviado na home de ~187KB para ~176KB (gzip, medido com next build). Também adicionei suite de testes com Vitest/Testing Library, pipeline de CI no GitHub Actions (lint, typecheck, testes e build) e ajustes de acessibilidade (skip link, aria-expanded no menu mobile, navegação por teclado).',
        tags: ['Next.js', 'React Server Components', 'Vitest', 'CI/CD', 'Acessibilidade'],
        repoUrl: 'https://github.com/mauriciogirardi/portfolio-mauricio-girardi',
      },
      {
        title: 'Design System — Sistema Bancário',
        metric: '90+ componentes · 5 equipas · 5 produtos',
        description:
          'Criação e evolução do design system de uma aplicação bancária: mais de 90 componentes usados por 5 equipas em 5 produtos, com consistência visual e escalabilidade. Desenvolvi o formulário de questionário de investimentos, com foco em usabilidade e validação de dados.',
        tags: ['React', 'Next.js', 'TypeScript', 'Design System'],
        repoUrl: undefined,
      },
      {
        title: 'E-commerce de Luxo',
        metric: 'Equipa de 12 pessoas',
        description:
          'Numa equipa de 12 pessoas, novas funcionalidades a partir do design, testes unitários, code review e correção de bugs para uma plataforma de e-commerce de alto padrão.',
        tags: ['React', 'Testes Unitários', 'Code Review', 'QA'],
        repoUrl: undefined,
      },
      {
        title: 'Software de Análise Investigativa',
        metric: 'Testes unitários e end-to-end',
        description:
          'Novas funcionalidades para um software utilizado por organizações governamentais, com foco em qualidade, code review e mentoria de novos desenvolvedores no time.',
        tags: ['React', 'Code Review', 'Mentoria'],
        repoUrl: undefined,
      },
      {
        title: 'Sistema de Gestão de Frotas',
        metric: 'Telemetria em tempo real',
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
          'Desenvolvimento de interfaces orientadas ao utilizador para uma plataforma de comparação de preços e marketplace com milhões de acessos, com foco em performance web, acessibilidade e SEO.\n• Aplicações React e Next.js, com estratégias de renderização SSR/SSG conforme o contexto\n• Arquitetura de componentes reutilizáveis para consistência e escalabilidade\n• Integração com APIs e robustez da comunicação frontend–backend\nTech: React, Next.js, TypeScript, JavaScript, HTML5, CSS3',
      },
      {
        period: 'Mai 2024 — Set 2026',
        duration: '2 anos e 4 meses',
        role: 'Frontend Developer',
        meta: 'Full-time · Aveiro, Portugal · Remoto',
        description:
          'Desenvolvimento frontend de um sistema bancário, com responsabilidade pelo design system.\n• Criação e evolução do design system: mais de 90 componentes usados por 5 equipas em 5 produtos\n• Arquitetura de micro-frontends (MFE) com React e TypeScript\n• Também fiz trabalhos com React Native\n• Investigação, planeamento, code review e pair programming\nTech: React, TypeScript, React Native, Styled Components, Jest, Scrum, Micro-frontends',
      },
      {
        period: 'Mar 2024 — Mai 2024',
        duration: '3 meses',
        role: 'Frontend Developer',
        meta: 'Full-time · Portugal · Presencial',
        description:
          'Desenvolvimento de jogos retro e soluções interativas para eventos com a Play Machine: gamificação, experiências fotográficas dinâmicas e integrações para eventos ao vivo, para aumentar o envolvimento do público e a interação com as marcas.\nTech: JavaScript, HTML, CSS, Node.js, APIs (comunicação hardware–software)',
      },
      {
        period: 'Dez 2023 — Mai 2024',
        duration: '6 meses · Freelance',
        role: 'Frontend Developer',
        meta: 'Freelance · Portugal · Remoto',
        description:
          'Trabalho freelance de frontend em sistemas de eventos e numa plataforma de ensino: novas funcionalidades, atualizações de layout, melhorias de responsividade e correção de bugs. Otimização do carregamento de imagens e vídeos na plataforma de ensino.\nTech: React, Next.js, TypeScript, Tailwind CSS, Vitest',
      },
      {
        period: 'Jun 2023 — Jan 2024',
        duration: '8 meses',
        role: 'Frontend Developer',
        meta: 'Full-time · Porto, Portugal · Remoto',
        description:
          'Trabalho numa equipa de 12 pessoas a entregar uma plataforma de e-commerce para uma marca de luxo.\n• Novas funcionalidades a partir de especificações de design\n• Testes unitários e apoio à equipa de QA\n• Code review e correção de bugs\nTech: React, Next.js, TypeScript, Styled Components, REST APIs, Jest/React Testing Library, Scrum',
      },
      {
        period: 'Nov 2021 — Mai 2023',
        duration: '1 ano e 7 meses',
        role: 'Frontend Developer',
        meta: 'Full-time · Florianópolis, SC, Brasil · Remoto',
        description:
          'Desenvolvimento frontend de um sistema para forças de segurança, construído com React.\n• Responsabilidade por um módulo do sistema de ponta a ponta: análise, planeamento, design e desenvolvimento\n• Criação da suite de testes automatizados (unitários e end-to-end)\n• Code review e pair programming\nTech: React, TypeScript, Redux, Styled Components, Material UI, Tailwind CSS, Jest, Cypress, REST APIs, GitLab',
      },
      {
        period: 'Mar 2021 — Out 2021',
        duration: '8 meses',
        role: 'Frontend Developer',
        meta: 'Full-time · Remoto',
        description:
          'Desenvolvimento frontend para produtos de rastreamento de veículos.\n• Responsabilidade por um módulo do sistema: análise, planeamento, design e desenvolvimento\n• Criação de testes automatizados; code review e pair programming\nTech: React, JavaScript, Redux, Material UI, Tailwind CSS, Jest, Cypress, REST APIs',
      },
      {
        period: 'Jan 2020 — Jun 2020',
        duration: '6 meses',
        role: 'Frontend Developer',
        meta: 'Part-time · Jaraguá do Sul, SC, Brasil · Presencial',
        description:
          'Landing page institucional com simulador de empréstimos para clientes de microcrédito consultarem informações e simularem contratações. Responsável pelo desenvolvimento e manutenção de SPAs em React.js.\nTech: React, JavaScript, HTML5, CSS3, Git/GitHub',
      },
    ],
  },
  testimonials: {
    headingLabel: 'Recomendações',
    headingTitle: 'O que dizem sobre o meu trabalho',
    sourceLabel: 'Recomendação no LinkedIn',
    items: [
      {
        quote:
          'Recomendo-o sem hesitação pelas suas capacidades técnicas, atitude exemplar e compromisso inabalável com os nossos projetos e equipa. A sua proficiência em desenvolvimento web front-end, especificamente com React, foi decisiva para o sucesso do projeto.',
        name: 'Diogo Gonçalves da Cunha',
        role: 'CTO na Bliss Applications (atualmente Associate Partner na Deloitte)',
      },
      {
        quote:
          'O conhecimento sólido do Mauricio em React, JavaScript e CSS merece destaque. O seu compromisso em entregar código da mais alta qualidade diz muito sobre a sua dedicação. Um virtuoso na resolução de problemas, vai além do esperado.',
        name: 'Vinicius Rodrigues Wovst',
        role: 'CTO & Co-Founder na Cadex · foi meu gestor direto',
      },
      {
        quote:
          'O Mauricio tem um conhecimento da área de front-end excelente, principalmente em React, e trabalhar com ele foi uma grande experiência. Sempre disposto a ajudar os colegas, cumpria os prazos e contribuiu significativamente para o projeto.',
        name: 'Lucas Massignani Coelho da Silva',
        role: 'Software Engineer · trabalhou na mesma equipa',
      },
      {
        quote:
          'O Maurício é um profissional bastante esforçado e focado nos seus resultados. Busca periodicamente conhecimento para aprimorar as suas habilidades e evolui muito rápido a partir dos desafios propostos.',
        name: 'Ícaro Burtet Moura',
        role: 'Especialista em RevOps · foi meu gestor direto',
      },
    ],
  },
  contact: {
    headingLabel: 'Próximo passo',
    headingTitle: 'Vamos construir algo juntos?',
    heading2: 'Aberto a oportunidades remotas na Europa e no Brasil e a consultorias técnicas.',
    paragraph:
      'Baseado em Albergaria-a-Velha, Aveiro, Portugal. Fala comigo diretamente por e-mail ou pelas redes abaixo — normalmente respondo em até 1 dia útil.',
    cta: 'Enviar um e-mail',
    channelLabels: ['E-mail', 'LinkedIn', 'GitHub'],
  },
  footer: {
    rights: 'Todos os direitos reservados.',
    madeWith: 'Feito com React, Next.js & Tailwind CSS',
  },
  cv: {
    backToPortfolio: 'Voltar ao portfólio',
    printButton: 'Descarregar / Imprimir PDF',
    role: 'Desenvolvedor Front-End Sénior',
    location: 'Albergaria-a-Velha, Aveiro, Portugal',
    sections: {
      profile: 'Perfil',
      experience: 'Experiência Profissional',
      skills: 'Competências',
      languages: 'Idiomas',
    },
    profileText:
      'Desenvolvedor Front-End Sénior com mais de 7 anos de experiência em sistemas bancários, e-commerce de luxo, software governamental e marketplace de grande tráfego. Especializado em React, Next.js, TypeScript, Node.js e React Native, com foco em performance, SEO e acessibilidade. Criou um design system com mais de 90 componentes usado por 5 equipas em 5 produtos. Aberto a oportunidades remotas na Europa e no Brasil.',
    experience: [
      {
        role: 'Desenvolvedor Front-end',
        location: 'Porto, Portugal',
        period: 'Set 2026 — Atual',
        bullets: [
          'Desenvolvimento de interfaces orientadas ao utilizador para uma plataforma de comparação de preços e marketplace com milhões de acessos, com foco em performance web, acessibilidade e SEO.',
          'Aplicações React e Next.js, com estratégias de renderização SSR/SSG conforme o contexto',
          'Arquitetura de componentes reutilizáveis para consistência e escalabilidade',
          'Integração com APIs e robustez da comunicação frontend–backend',
          'Tech: React, Next.js, TypeScript, JavaScript, HTML5, CSS3',
        ],
      },
      {
        role: 'Desenvolvedor Front-end',
        location: 'Aveiro, Portugal',
        period: 'Mai 2024 — Set 2026',
        bullets: [
          'Desenvolvimento frontend de um sistema bancário, com responsabilidade pelo design system.',
          'Criação e evolução do design system: mais de 90 componentes usados por 5 equipas em 5 produtos',
          'Arquitetura de micro-frontends (MFE) com React e TypeScript',
          'Também fiz trabalhos com React Native',
          'Investigação, planeamento, code review e pair programming',
          'Tech: React, TypeScript, React Native, Styled Components, Jest, Scrum, Micro-frontends',
        ],
      },
      {
        role: 'Desenvolvedor Front-end',
        location: 'Portugal',
        period: 'Mar 2024 — Mai 2024',
        bullets: [
          'Desenvolvimento de jogos retro e soluções interativas para eventos com a Play Machine: gamificação, experiências fotográficas dinâmicas e integrações para eventos ao vivo, para aumentar o envolvimento do público e a interação com as marcas.',
          'Tech: JavaScript, HTML, CSS, Node.js, APIs (comunicação hardware–software)',
        ],
      },
      {
        role: 'Desenvolvedor Front-end (Freelance)',
        location: 'Portugal · Remoto',
        period: 'Dez 2023 — Mai 2024',
        bullets: [
          'Trabalho freelance de frontend em sistemas de eventos e numa plataforma de ensino: novas funcionalidades, atualizações de layout, melhorias de responsividade e correção de bugs. Otimização do carregamento de imagens e vídeos na plataforma de ensino.',
          'Tech: React, Next.js, TypeScript, Tailwind CSS, Vitest',
        ],
      },
      {
        role: 'Desenvolvedor Front-end',
        location: 'Porto, Portugal',
        period: 'Jun 2023 — Jan 2024',
        bullets: [
          'Trabalho numa equipa de 12 pessoas a entregar uma plataforma de e-commerce para uma marca de luxo.',
          'Novas funcionalidades a partir de especificações de design',
          'Testes unitários e apoio à equipa de QA',
          'Code review e correção de bugs',
          'Tech: React, Next.js, TypeScript, Styled Components, REST APIs, Jest/React Testing Library, Scrum',
        ],
      },
      {
        role: 'Desenvolvedor Front-end',
        location: 'Florianópolis, SC, Brasil · Remoto',
        period: 'Nov 2021 — Mai 2023',
        bullets: [
          'Desenvolvimento frontend de um sistema para forças de segurança, construído com React.',
          'Responsabilidade por um módulo do sistema de ponta a ponta: análise, planeamento, design e desenvolvimento',
          'Criação da suite de testes automatizados (unitários e end-to-end)',
          'Code review e pair programming',
          'Tech: React, TypeScript, Redux, Styled Components, Material UI, Tailwind CSS, Jest, Cypress, REST APIs, GitLab',
        ],
      },
      {
        role: 'Desenvolvedor Front-end',
        location: 'Remoto',
        period: 'Mar 2021 — Out 2021',
        bullets: [
          'Desenvolvimento frontend para produtos de rastreamento de veículos.',
          'Responsabilidade por um módulo do sistema: análise, planeamento, design e desenvolvimento',
          'Criação de testes automatizados; code review e pair programming',
          'Tech: React, JavaScript, Redux, Material UI, Tailwind CSS, Jest, Cypress, REST APIs',
        ],
      },
      {
        role: 'Desenvolvedor Front-end',
        location: 'Jaraguá do Sul, SC, Brasil · Presencial',
        period: 'Jan 2020 — Jun 2020',
        bullets: [
          'Landing page institucional com simulador de empréstimos para clientes de microcrédito consultarem informações e simularem contratações. Responsável pelo desenvolvimento e manutenção de SPAs em React.js.',
          'Tech: React, JavaScript, HTML5, CSS3, Git/GitHub',
        ],
      },
    ],
    skills: [
      {
        title: 'Front-end',
        items:
          'React.js, Next.js, React Native, TypeScript, TailwindCSS, CSS Modules, Styled-components, HTML, CSS, Vite, Shadcn/UI, Storybook',
      },
      {
        title: 'Back-end & APIs',
        items: 'Node.js, Express, REST APIs',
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
        title: 'Gestão de Estado',
        items: 'Redux, Zustand, Easy-peasy',
      },
      {
        title: 'Outros',
        items: 'Zod, React Hook Form, Scrum, Jira',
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
      { href: '#recomendacoes', label: 'Recommendations' },
      { href: '#contacto', label: 'Contact' },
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
        metric: 'Millions of visits',
        description:
          'User-facing interfaces for a price-comparison platform and marketplace with millions of visits. React and Next.js with SSR/SSG strategies, focused on performance, technical SEO, Web Vitals and accessibility.',
        tags: ['React', 'Next.js', 'TypeScript', 'SEO', 'Web Performance'],
        repoUrl: undefined,
      },
      {
        title: 'Case Study — This Portfolio (Open Source)',
        metric: '~187KB → ~176KB of JS',
        description:
          'Rewrote language resolution to run on the server (React Server Components) instead of client-side Context, cutting the JS shipped on the homepage from ~187KB to ~176KB (gzip, measured with next build). Also added a Vitest/Testing Library test suite, a GitHub Actions CI pipeline (lint, typecheck, tests and build) and accessibility fixes (skip link, aria-expanded on the mobile menu, keyboard navigation).',
        tags: ['Next.js', 'React Server Components', 'Vitest', 'CI/CD', 'Accessibility'],
        repoUrl: 'https://github.com/mauriciogirardi/portfolio-mauricio-girardi',
      },
      {
        title: 'Design System — Banking System',
        metric: '90+ components · 5 teams · 5 products',
        description:
          'Creation and evolution of the design system for a banking application: 90+ components used by 5 teams across 5 products, ensuring visual consistency and scalability. I built the investment questionnaire form, focused on usability and data validation.',
        tags: ['React', 'Next.js', 'TypeScript', 'Design System'],
        repoUrl: undefined,
      },
      {
        title: 'Luxury E-commerce',
        metric: '12-person team',
        description:
          'In a 12-person team, new features built from design specs, unit tests, code review and bug fixes for a high-end e-commerce platform.',
        tags: ['React', 'Unit Tests', 'Code Review', 'QA'],
        repoUrl: undefined,
      },
      {
        title: 'Investigative Analysis Software',
        metric: 'Unit and end-to-end tests',
        description:
          'New features for software used by government organizations, focused on quality, code review and mentoring new developers on the team.',
        tags: ['React', 'Code Review', 'Mentorship'],
        repoUrl: undefined,
      },
      {
        title: 'Fleet Management System',
        metric: 'Real-time telemetry',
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
          'Building user-facing interfaces for a price-comparison platform and marketplace with millions of visits, with a focus on web performance, accessibility and SEO.\n• React and Next.js applications, choosing SSR/SSG rendering strategies per context\n• Reusable component architecture for consistency and scalability\n• API integration and frontend–backend communication robustness\nTech: React, Next.js, TypeScript, JavaScript, HTML5, CSS3',
      },
      {
        period: 'May 2024 — Sep 2026',
        duration: '2 years and 4 months',
        role: 'Frontend Developer',
        meta: 'Full-time · Aveiro, Portugal · Remote',
        description:
          'Frontend development of a banking system, with ownership of the design system.\n• Built and evolved the design system: 90+ components used by 5 teams across 5 products\n• Micro-frontend (MFE) architecture with React and TypeScript\n• Also contributed to React Native work\n• Research, planning, code review and pair programming\nTech: React, TypeScript, React Native, Styled Components, Jest, Scrum, Micro-frontends',
      },
      {
        period: 'Mar 2024 — May 2024',
        duration: '3 months',
        role: 'Frontend Developer',
        meta: 'Full-time · Portugal · On-site',
        description:
          'Developed retro games and interactive event solutions with the Play Machine: gamification, dynamic photo experiences and live-event integrations to increase audience engagement and brand interaction.\nTech: JavaScript, HTML, CSS, Node.js, APIs (hardware–software communication)',
      },
      {
        period: 'Dec 2023 — May 2024',
        duration: '6 months · Freelance',
        role: 'Frontend Developer',
        meta: 'Freelance · Portugal · Remote',
        description:
          'Freelance frontend work on event systems and a teaching platform: new features, layout updates, responsiveness improvements and bug fixing. Optimized image and video loading on the teaching platform.\nTech: React, Next.js, TypeScript, Tailwind CSS, Vitest',
      },
      {
        period: 'Jun 2023 — Jan 2024',
        duration: '8 months',
        role: 'Frontend Developer',
        meta: 'Full-time · Porto, Portugal · Remote',
        description:
          'Worked in a 12-person team delivering an e-commerce platform for a luxury brand.\n• New features based on design specifications\n• Unit tests and support to the QA team\n• Code review and bug fixing\nTech: React, Next.js, TypeScript, Styled Components, REST APIs, Jest/React Testing Library, Scrum',
      },
      {
        period: 'Nov 2021 — May 2023',
        duration: '1 year and 7 months',
        role: 'Frontend Developer',
        meta: 'Full-time · Florianópolis, SC, Brazil · Remote',
        description:
          'Frontend development of a system for law-enforcement use, built with React.\n• Owned a system module end to end: analysis, planning, design and development\n• Created the automated test suite (unit and end-to-end)\n• Code review and pair programming\nTech: React, TypeScript, Redux, Styled Components, Material UI, Tailwind CSS, Jest, Cypress, REST APIs, GitLab',
      },
      {
        period: 'Mar 2021 — Oct 2021',
        duration: '8 months',
        role: 'Frontend Developer',
        meta: 'Full-time · Remote',
        description:
          'Frontend development for vehicle-tracking products.\n• Owned a system module: analysis, planning, design and development\n• Created automated tests; code review and pair programming\nTech: React, JavaScript, Redux, Material UI, Tailwind CSS, Jest, Cypress, REST APIs',
      },
      {
        period: 'Jan 2020 — Jun 2020',
        duration: '6 months',
        role: 'Frontend Developer',
        meta: 'Part-time · Jaraguá do Sul, SC, Brazil · On-site',
        description:
          'Corporate landing page with a loan simulator for microcredit clients to check information and simulate loan applications. Responsible for developing and maintaining SPAs in React.js.\nTech: React, JavaScript, HTML5, CSS3, Git/GitHub',
      },
    ],
  },
  testimonials: {
    headingLabel: 'Recommendations',
    headingTitle: 'What people say about my work',
    sourceLabel: 'LinkedIn recommendation',
    items: [
      {
        quote:
          'It is without hesitation that I recommend him for his technical capabilities, commendable attitude, and unwavering commitment to our projects and team. His proficiency in web front-end development, specifically with React, played a pivotal role in the success of the project.',
        name: 'Diogo Gonçalves da Cunha',
        role: 'CTO at Bliss Applications (now Associate Partner at Deloitte)',
      },
      {
        quote:
          "Mauricio's solid knowledge of React, JavaScript and CSS is really worth noting. His commitment to delivering code of the highest caliber speaks volumes about his dedication. A virtuoso at problem solving, he goes above and beyond.",
        name: 'Vinicius Rodrigues Wovst',
        role: 'CTO & Co-Founder at Cadex · managed me directly',
      },
      {
        quote:
          'Mauricio has excellent front-end knowledge, especially in React, and working with him was a great experience. Always willing to help colleagues, he met deadlines and contributed significantly to the project.',
        name: 'Lucas Massignani Coelho da Silva',
        role: 'Software Engineer · worked on the same team',
      },
      {
        quote:
          'Maurício is a hard-working professional, focused on his results. He constantly seeks knowledge to improve his skills and evolves very quickly from the challenges proposed.',
        name: 'Ícaro Burtet Moura',
        role: 'RevOps Specialist · managed me directly',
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
    channelLabels: ['Email', 'LinkedIn', 'GitHub'],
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
          'Building user-facing interfaces for a price-comparison platform and marketplace with millions of visits, with a focus on web performance, accessibility and SEO.',
          'React and Next.js applications, choosing SSR/SSG rendering strategies per context',
          'Reusable component architecture for consistency and scalability',
          'API integration and frontend–backend communication robustness',
          'Tech: React, Next.js, TypeScript, JavaScript, HTML5, CSS3',
        ],
      },
      {
        role: 'Front-end Developer',
        location: 'Aveiro, Portugal',
        period: 'May 2024 — Sep 2026',
        bullets: [
          'Frontend development of a banking system, with ownership of the design system.',
          'Built and evolved the design system: 90+ components used by 5 teams across 5 products',
          'Micro-frontend (MFE) architecture with React and TypeScript',
          'Also contributed to React Native work',
          'Research, planning, code review and pair programming',
          'Tech: React, TypeScript, React Native, Styled Components, Jest, Scrum, Micro-frontends',
        ],
      },
      {
        role: 'Front-end Developer',
        location: 'Portugal',
        period: 'Mar 2024 — May 2024',
        bullets: [
          'Developed retro games and interactive event solutions with the Play Machine: gamification, dynamic photo experiences and live-event integrations to increase audience engagement and brand interaction.',
          'Tech: JavaScript, HTML, CSS, Node.js, APIs (hardware–software communication)',
        ],
      },
      {
        role: 'Front-end Developer (Freelance)',
        location: 'Portugal · Remote',
        period: 'Dec 2023 — May 2024',
        bullets: [
          'Freelance frontend work on event systems and a teaching platform: new features, layout updates, responsiveness improvements and bug fixing. Optimized image and video loading on the teaching platform.',
          'Tech: React, Next.js, TypeScript, Tailwind CSS, Vitest',
        ],
      },
      {
        role: 'Front-end Developer',
        location: 'Porto, Portugal',
        period: 'Jun 2023 — Jan 2024',
        bullets: [
          'Worked in a 12-person team delivering an e-commerce platform for a luxury brand.',
          'New features based on design specifications',
          'Unit tests and support to the QA team',
          'Code review and bug fixing',
          'Tech: React, Next.js, TypeScript, Styled Components, REST APIs, Jest/React Testing Library, Scrum',
        ],
      },
      {
        role: 'Front-end Developer',
        location: 'Florianópolis, SC, Brazil · Remote',
        period: 'Nov 2021 — May 2023',
        bullets: [
          'Frontend development of a system for law-enforcement use, built with React.',
          'Owned a system module end to end: analysis, planning, design and development',
          'Created the automated test suite (unit and end-to-end)',
          'Code review and pair programming',
          'Tech: React, TypeScript, Redux, Styled Components, Material UI, Tailwind CSS, Jest, Cypress, REST APIs, GitLab',
        ],
      },
      {
        role: 'Front-end Developer',
        location: 'Remote',
        period: 'Mar 2021 — Oct 2021',
        bullets: [
          'Frontend development for vehicle-tracking products.',
          'Owned a system module: analysis, planning, design and development',
          'Created automated tests; code review and pair programming',
          'Tech: React, JavaScript, Redux, Material UI, Tailwind CSS, Jest, Cypress, REST APIs',
        ],
      },
      {
        role: 'Front-end Developer',
        location: 'Jaraguá do Sul, SC, Brazil · On-site',
        period: 'Jan 2020 — Jun 2020',
        bullets: [
          'Corporate landing page with a loan simulator for microcredit clients to check information and simulate loan applications. Responsible for developing and maintaining SPAs in React.js.',
          'Tech: React, JavaScript, HTML5, CSS3, Git/GitHub',
        ],
      },
    ],
    skills: [
      {
        title: 'Front-end',
        items:
          'React.js, Next.js, React Native, TypeScript, TailwindCSS, CSS Modules, Styled-components, HTML, CSS, Vite, Shadcn/UI, Storybook',
      },
      {
        title: 'Back-end & APIs',
        items: 'Node.js, Express, REST APIs',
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
        items: 'Zod, React Hook Form, Scrum, Jira',
      },
    ],
    languagesText: <>Portuguese — Native &nbsp;·&nbsp; English — A2, basic level (in progress)</>,
  },
}

export const translations: Record<Language, typeof pt> = { pt, en }

export type Translations = typeof pt
