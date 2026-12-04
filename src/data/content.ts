export const NAV = [
    { id: 'inicio', label: 'Início' },
    { id: 'about', label: 'Sobre mim' },
    { id: 'projects', label: 'Projetos' },
    { id: 'skills', label: 'Habilidades' },
] as const;

export const SECTION_IDS = NAV.map((n) => n.id);

export const PROFILE = {
    name: 'Anne Carolayne',
    role: 'Desenvolvedora Front-end',
    lead: 'Desenvolvo interfaces web com React, Next.js e TypeScript. Tenho experiência profissional com manutenção de aplicações, integração de APIs e correção de bugs, sempre em equipe.',
    status: 'Aberta a oportunidades',
    location: 'Jucás, CE · Brasil',
    marquee: ['React', 'Next.js', 'TypeScript', 'CSS Modules', 'JavaScript', 'APIs', 'Interfaces Responsivas'],
};

export const ABOUT = {
    big: 'Sou Anne, desenvolvedora front-end júnior. Comecei a estudar desenvolvimento web em 2023 e hoje tenho experiência profissional na área, na LXP EAD.',
    text: 'No dia a dia, trabalho principalmente com Next.js e TypeScript, consumindo APIs e cuidando de aplicações que já estão em uso, em projetos desenvolvidos em equipe.',
    photoLabel: 'Foto de Anne Carolayne',
    photoSrc: '/foto-perfil.jpeg',
    trajectory: [
        {
            title: '2023 · Início da trajetória',
            detail: 'Comecei pelo curso Conectar, da Rocketseat. Depois fiz o Discover e estudei os fundamentos de Git e GitHub.'
        },
        {
            title: 'Em andamento · Formação EBAC',
            detail: 'Curso Desenvolvimento Full Stack em Python pela EBAC, estudando front-end, back-end e as ferramentas usadas na construção de aplicações web.'
        },
        {
            title: '2025–2026 · Experiência profissional na LXP EAD',
            items: [
                'Desenvolvimento e manutenção de interfaces web',
                'Integração e consumo de APIs',
                'Correção de bugs e implementação de melhorias',
                'Participação em projetos e demandas em equipe'
            ]
        },
        {
            title: 'Hoje · Novos desafios',
            detail: 'Procuro uma vaga como desenvolvedora front-end júnior, onde eu possa contribuir com o time e continuar evoluindo.'
        }
    ],
    facts: [
        ['Localização', 'Jucás, CE, Brasil'],
        ['Atuação', 'Desenvolvimento front-end'],
        ['Formação', 'Rocketseat · EBAC'],
        ['Idiomas', 'Português, Inglês (Básico)'],
    ] as [string, string][],
};

export interface Project {
    id: string;
    image: string | null;
    category: string;
    name: string;
    description: string;
    contribution: string;
    technologies: string[];
    demoUrl: string | null;
    repoUrl: string | null;
}

export const PROJECTS: Project[] = [
    {
        id: '01',
        image: '/placeholder/devarticles-blog.png',
        category: 'Blog',
        name: 'DevArticles',
        description: 'Blog de artigos e tutoriais sobre desenvolvimento web, com leitura organizada por assunto e pesquisa integrada.',
        contribution: 'Desenvolvimento completo: rotas dinâmicas com geração estática, busca com filtro por assunto e ordenação, páginas de categoria e interface responsiva com tema claro e escuro.',
        technologies: ['Next.js', 'React', 'TypeScript', 'CSS Modules'],
        demoUrl: 'https://devarticles-blog.vercel.app',
        repoUrl: 'https://github.com/annesilv4/devarticles-blog',
    },
    {
        id: '02',
        image: '/placeholder/micro-frontend-restaurante.png',
        category: 'Arquitetura de Software',
        name: 'Micro Frontends — Restaurante',
        description: 'Sistema de pedidos para restaurante com três aplicações Next.js independentes, integradas via Module Federation. Projeto da EBAC ampliado para o portfólio.',
        contribution: 'Desenvolvi as aplicações, a comunicação entre elas e o deploy independente de cada uma na Vercel.',
        technologies: ['Next.js', 'React', 'Module Federation', 'Webpack', 'CSS Modules', 'Vercel'],
        demoUrl: 'https://container-sage.vercel.app',
        repoUrl: 'https://github.com/annesilv4/micro-frontends-restaurante',
    },
    {
        id: '03',
        image: '/placeholder/calculadora-imc.png',
        category: 'Desenvolvimento Web',
        name: 'Calculadora IMC',
        description: 'Aplicação web que calcula o IMC a partir do peso e da altura e mostra o resultado com a classificação correspondente.',
        contribution: 'Construção da interface, do formulário de peso e altura e da exibição do resultado.',
        technologies: ['HTML', 'CSS', 'JS'],
        demoUrl: 'https://calculadoraimc-rho.vercel.app',
        repoUrl: 'https://github.com/annesilv4/calculadora-imc',
    },
];

export interface SkillGroup {
    id: 'frontend' | 'frameworks' | 'ferramentas' | 'outros';
    title: string;
    description: string;
    tags: string[];
}

export const SKILLS: SkillGroup[] = [
    {
        id: 'frontend',
        title: 'Front-end',
        description: 'Linguagens presentes em todos os meus projetos.',
        tags: ['HTML', 'CSS', 'JavaScript', 'TypeScript'],
    },
    {
        id: 'frameworks',
        title: 'Frameworks e bibliotecas',
        description: 'Para construir e estilizar interfaces.',
        tags: ['React', 'Next.js', 'Tailwind CSS', 'Bootstrap', 'CSS Modules'],
    },
    {
        id: 'ferramentas',
        title: 'Ferramentas',
        description: 'Versionamento e rotina de desenvolvimento.',
        tags: ['Git', 'GitHub', 'VS Code'],
    },
    {
        id: 'outros',
        title: 'Na prática',
        description: 'O que faz parte da minha rotina de trabalho.',
        tags: [
            'Integração e consumo de APIs',
            'Componentização',
            'Responsividade',
            'Interfaces dinâmicas',
            'Correção de bugs e melhorias',
            'Trabalho em equipe',
        ],
    },
];

export interface Contact {
    id: 'github' | 'linkedin' | 'email' | 'cv';
    label: string;
    value: string; // texto exibido
    href: string | null; // quando preenchido, vira link real
}

export const CONTACTS: Contact[] = [
    { id: 'github', label: 'GitHub', value: 'annesilv4', href: 'https://github.com/annesilv4' },
    { id: 'linkedin', label: 'LinkedIn', value: 'Anne Carolayne Barbosa da Silva', href: 'https://linkedin.com/in/anne-carolayne-barbosa-da-silva-468a8a396' },
    { id: 'email', label: 'E-mail profissional', value: 'annecarolayne.dev@gmail.com', href: 'mailto:annecarolayne.dev@gmail.com' },
    // { id: 'cv', label: 'Currículo (PDF)', value: '[Link do currículo em PDF]', href: null }, // ex.: '/curriculo-anne-carolayne.pdf' (arquivo em /public)
];