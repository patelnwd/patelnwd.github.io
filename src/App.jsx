import { useEffect, useState } from 'react';

const navItems = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#experience', label: 'Experience' },
    { href: '#projects', label: 'Projects' },
    { href: '#contact', label: 'Contact' },
];

const focusAreas = [
    {
        icon: 'fas fa-layer-group',
        title: 'Full-stack architecture',
        text: 'React, TypeScript, Node.js, FastAPI, REST APIs, microservices, and production-ready integrations.',
    },
    {
        icon: 'fas fa-brain',
        title: 'AI workflow systems',
        text: 'LLMs, RAG, multi-agent workflows, vector embeddings, document processing, and semantic search.',
    },
    {
        icon: 'fas fa-cloud',
        title: 'Cloud and delivery',
        text: 'AWS, Docker, Kubernetes, CI/CD, automated releases, observability, and scalable deployments.',
    },
];

const skillGroups = [
    {
        title: 'Frontend',
        icon: 'fab fa-react',
        items: ['React', 'TypeScript', 'Redux', 'Tailwind CSS', 'Responsive SPA'],
    },
    {
        title: 'Backend',
        icon: 'fas fa-server',
        items: ['Node.js', 'Express', 'Fastify', 'NestJS', 'FastAPI', 'REST APIs'],
    },
    {
        title: 'AI Engineering',
        icon: 'fas fa-robot',
        items: ['OpenAI', 'LLMs', 'RAG', 'AI Agents', 'MCP', 'Embeddings'],
    },
    {
        title: 'Cloud',
        icon: 'fab fa-aws',
        items: ['EC2', 'S3', 'EKS', 'ECR', 'Lambda', 'CloudFront', 'Cognito'],
    },
    {
        title: 'Data',
        icon: 'fas fa-database',
        items: ['MySQL', 'MariaDB', 'MongoDB', 'Redis', 'Vector Search'],
    },
    {
        title: 'Delivery',
        icon: 'fas fa-code-branch',
        items: ['GitHub', 'Docker', 'Kubernetes', 'Jenkins', 'CI/CD', 'IaC'],
    },
];

function jobMonth(year, month) {
    return new Date(year, month - 1);
}

function monthsBetween(start, end) {
    return (end.getFullYear() - start.getFullYear()) * 12 + end.getMonth() - start.getMonth();
}

function formatTenure(months) {
    if (months < 1) return 'Less than a month';

    const years = Math.floor(months / 12);
    const remainder = months % 12;
    return [
        years && `${years} year${years === 1 ? '' : 's'}`,
        remainder && `${remainder} month${remainder === 1 ? '' : 's'}`,
    ]
        .filter(Boolean)
        .join(' ');
}

const periodDate = new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric' });
const experience = [
    {
        role: 'Solution Architect',
        company: 'Biosimilar Sciences India LLP',
        start: jobMonth(2025, 11),
        summary:
            'Architecting enterprise full-stack applications and AI-powered microservices across React, Node.js, FastAPI, RAG, and AWS.',
        bullets: [
            'Designed and architected enterprise-grade applications using React (TypeScript) for frontend and Node.js (Express/Fastify) for backend services.',
            'Developed and deployed AI-powered microservices using Python FastAPI to support a multi-agent AI system, leveraging RAG, vector embeddings, document parsing, content extraction, content categorization, and intelligent flagging workflows.',
            'Built and scaled cloud-native microservices on AWS, ensuring high availability and performance.',
            'Developed and integrated RESTful APIs, optimized SQL/NoSQL databases, and led end-to-end application architecture.',
            'Implemented CI/CD pipelines, automated build and deployment workflows, and enforced code-quality standards.',
            'Mentored engineers and established best practices in full-stack development, debugging, and performance optimization.',
        ],
    },
    {
        role: 'Team Architect',
        company: 'Merck Life Science Pvt. Ltd.',
        start: jobMonth(2024, 4),
        end: jobMonth(2025, 11),
        summary:
            'Led technical standards, solution design, delivery planning, and release practices for React and Node.js enterprise teams.',
        bullets: [
            'Defined React and Node.js coding standards, architecture guidelines, documentation practices, and development SOPs.',
            'Gathered business requirements and translated them into scalable full-stack (React + Node.js) solution designs with effort estimates and delivery timelines.',
            'Led end-to-end execution of application development, from technical design and implementation to build, deployment, and production release.',
            'Established Git-based branching, versioning, and release strategies, and led technical discussions with stakeholders and customers.',
        ],
    },
    {
        role: 'Lead Software Developer',
        company: 'Merck Life Science Pvt. Ltd.',
        start: jobMonth(2020, 4),
        end: jobMonth(2024, 3),
        summary:
            'Led analytics platform delivery, microservices, React dashboards, real-time reporting, and an 8-member engineering team.',
        bullets: [
            'Led the development of a React and Node.js-based analytics platform, improving reporting efficiency and business visibility by 70%.',
            'Designed and implemented Node.js microservices and REST APIs for scalable data processing and system integrations, reducing manual effort by 90%.',
            'Built interactive React dashboards with real-time insights, scheduled reporting, and alerting mechanisms to enhance operational reliability.',
            'Architected and deployed cloud-ready services with load balancing and performance optimization for high availability.',
            'Managed and mentored an 8-member development team, driving best practices and delivering stable, production-ready releases.',
        ],
    },
    {
        role: 'Software Developer',
        company: 'Merck Life Science Pvt. Ltd.',
        start: jobMonth(2019, 6),
        end: jobMonth(2020, 3),
        summary:
            'Built scalable backend APIs, database optimizations, background jobs, and React analytical applications.',
        bullets: [
            'Designed and developed scalable Node.js (Express/NestJS) backend APIs and optimized database schemas for high-performance applications.',
            'Improved system performance through advanced query optimization, indexing strategies, and database tuning.',
            'Built asynchronous background processing services and job queues to handle non-interactive and high-volume tasks efficiently.',
            'Developed responsive React-based analytical web applications using a robust three-tier architecture.',
            'Mentored team members, conducted code reviews, and drove continuous improvements in application stability, debugging, and performance.',
        ],
    },
    {
        role: 'Software Engineer',
        company: 'Simplyfeye Softwares Pvt. Ltd.',
        start: jobMonth(2017, 1),
        end: jobMonth(2019, 5),
        summary:
            'Built pharma and bio-pharma analytics platforms, ETL pipelines, reporting services, and deployment improvements.',
        bullets: [
            'Built analytics platforms for pharma/bio-pharma clients, improving reporting by 70%.',
            'Automated ETL pipelines integrating LIMS/QMS and reduced deployment effort.',
            'Built an R Engine microservice with REST APIs and scheduled reporting.',
            'Improved scalability with Apache load balancing and deployment streamlining.',
        ],
    },
    {
        role: 'Software Engineer',
        company: 'OMitra Journey Solutions Pvt. Ltd.',
        start: jobMonth(2015, 7),
        end: jobMonth(2016, 12),
        summary:
            'Delivered AWS deployment, third-party integrations, payment/ad integrations, and product features for a rail travel platform.',
        bullets: [
            'Deployed the OMitra platform on AWS, including a WordPress blog.',
            'Integrated third-party APIs and payment/ad platforms (OLA, MSG91, SendGrid, Paytm).',
            'Delivered features like Food Ordering in Train and supported multi-team delivery.',
        ],
    },
];

const tools = [
    { icon: 'fab fa-react', label: 'React', tone: 'text-sky-500' },
    { icon: 'fab fa-node-js', label: 'Node.js', tone: 'text-emerald-600' },
    { icon: 'fab fa-python', label: 'Python', tone: 'text-amber-500' },
    { icon: 'fab fa-aws', label: 'AWS', tone: 'text-orange-500' },
    { icon: 'fab fa-docker', label: 'Docker', tone: 'text-blue-500' },
    { icon: 'fab fa-git-alt', label: 'Git', tone: 'text-red-500' },
    { icon: 'fas fa-database', label: 'Databases', tone: 'text-cyan-600' },
    { icon: 'fas fa-robot', label: 'AI Agents', tone: 'text-violet-500' },
];

const projects = [
    {
        title: 'Batch Release Buddy',
        eyebrow: 'Manufacturing analytics',
        category: 'Analytics',
        scope: 'Enterprise',
        image: '/hostel-management.png',
        description:
            'A pharmaceutical manufacturing analytics platform for real-time batch monitoring, statistical insights, alerts, and operational release confidence.',
        impact: 'Real-time batch visibility and alerting',
        tags: ['React', 'Node.js', 'Analytics', 'Alerts'],
        href: 'https://github.com/patelnwd',
    },
    {
        title: 'Finance Analyser',
        eyebrow: 'Financial planning tools',
        category: 'Finance',
        scope: 'Product',
        image: '/share.jpg',
        description:
            'A Next.js financial calculator platform with EMI, tax, and planning utilities, supported by automated GitHub Actions CI/CD deployment.',
        impact: 'Automated build and deployment pipeline',
        tags: ['Next.js', 'GitHub Actions', 'Finance Tools', 'CI/CD'],
        href: 'https://github.com/patelnwd',
    },
    {
        title: 'OMitra Journey Platform',
        eyebrow: 'Rail travel product',
        category: 'Travel',
        scope: 'Product',
        image: '/omitra.png',
        description:
            'AWS-hosted rail travel platform with blog deployment, OLA, MSG91, SendGrid, Paytm, advertising, and passenger food-ordering integrations.',
        impact: 'Cloud deployment and third-party integrations',
        tags: ['AWS', 'API Integrations', 'MongoDB', 'JavaScript'],
        href: 'https://www.facebook.com/omitra123/',
    },
    {
        title: 'EasyShot',
        eyebrow: 'Screenshot capture and editing',
        category: 'Extensions & Add-ons',
        scope: 'Open source',
        image: '/easyshot.webp',
        description:
            'Capture an entire page, a scrolling panel, or a selection. Crop the screenshot and save it locally as an image or PDF.',
        impact: 'Save multiple tabs as one PDF or a ZIP of images.',
        tags: ['JavaScript', 'Manifest V3', 'Chrome', 'Firefox', 'Edge'],
        href: 'https://github.com/patelnwd/easyshot',
        linkLabel: 'View on GitHub',
    },
    {
        title: 'Super Tatkal',
        eyebrow: 'Rail trip planning',
        category: 'Extensions & Add-ons',
        scope: 'Product',
        image: '/super-tatkal.webp',
        description:
            'Prepare journey and passenger details before Tatkal booking opens. This independent browser extension is unaffiliated with IRCTC.',
        impact: 'Reuse saved trips to reduce typing on booking forms.',
        tags: ['JavaScript', 'Manifest V3', 'Chrome', 'Firefox'],
        href: '/super-tatkal.webp',
        linkLabel: 'View full screenshot',
    },
    {
        title: 'Global Calculator',
        eyebrow: 'Calculator platform',
        category: 'Finance',
        scope: 'Open source',
        icon: 'fas fa-calculator',
        description:
            'A modern Next.js calculator platform for financial and business decisions, built with App Router, TypeScript, Tailwind CSS, and Shadcn/UI.',
        impact: 'Reusable calculator infrastructure with static deployment support',
        tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Shadcn/UI', 'GitHub Pages'],
        href: 'https://patelnwd.github.io/global-calculator/',
        sourceHref: 'https://github.com/patelnwd/global-calculator',
    },
    {
        title: 'Split Ease',
        eyebrow: 'Expense sharing app',
        category: 'Expense',
        scope: 'Open source',
        icon: 'fas fa-receipt',
        description:
            'An expense-splitting project for tracking shared costs, organizing group expenses, and simplifying settlement workflows.',
        impact: 'Practical shared-expense workflow for groups',
        tags: ['React', 'TypeScript', 'Expense Sharing', 'Productivity'],
        href: 'https://github.com/patelnwd/split-ease',
    },
];

const projectFilters = {
    category: ['All', 'Analytics', 'Finance', 'Travel', 'Expense', 'Extensions & Add-ons'],
    stack: [
        'All',
        'React',
        'Node.js',
        'Next.js',
        'TypeScript',
        'JavaScript',
        'AWS',
        'CI/CD',
        'Tailwind CSS',
    ],
    scope: ['All', 'Enterprise', 'Product', 'Open source'],
};

function App() {
    const today = new Date();
    const careerStart = experience[experience.length - 1].start;
    const yearsExperience = Math.floor(monthsBetween(careerStart, today) / 12);
    const heroStats = [
        { value: `${yearsExperience}+`, label: 'Years building products' },
        { value: '70%', label: 'Reporting efficiency gains' },
        { value: '90%', label: 'Manual effort reduced' },
    ];

    const [theme, setTheme] = useState(() => {
        if (typeof window === 'undefined') {
            return 'dark';
        }

        return localStorage.getItem('theme') || 'dark';
    });
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');
    const [showBackToTop, setShowBackToTop] = useState(false);
    const [isThemeAnimating, setIsThemeAnimating] = useState(false);
    const [activeProjectFilters, setActiveProjectFilters] = useState({
        category: 'All',
        stack: 'All',
        scope: 'All',
    });

    const filteredProjects = projects.filter((project) => {
        const matchesCategory =
            activeProjectFilters.category === 'All' ||
            project.category === activeProjectFilters.category;
        const matchesStack =
            activeProjectFilters.stack === 'All' ||
            project.tags.some((tag) => tag === activeProjectFilters.stack);
        const matchesScope =
            activeProjectFilters.scope === 'All' || project.scope === activeProjectFilters.scope;

        return matchesCategory && matchesStack && matchesScope;
    });

    const setProjectFilter = (filterName, value) => {
        setActiveProjectFilters((currentFilters) => ({
            ...currentFilters,
            [filterName]: value,
        }));
    };

    const resetProjectFilters = () => {
        setActiveProjectFilters({
            category: 'All',
            stack: 'All',
            scope: 'All',
        });
    };

    useEffect(() => {
        const html = document.documentElement;
        html.classList.remove('light', 'dark');
        html.classList.add(theme);
        localStorage.setItem('theme', theme);
    }, [theme]);

    useEffect(() => {
        const handleScroll = () => {
            setShowBackToTop(window.scrollY > 320);

            const currentSection = navItems
                .map((item) => item.href.slice(1))
                .findLast((id) => {
                    const section = document.getElementById(id);
                    return section && window.scrollY >= section.offsetTop - 130;
                });

            if (currentSection) {
                setActiveSection(currentSection);
            }
        };

        handleScroll();
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleTheme = () => {
        setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'));
        setIsThemeAnimating(true);
        window.setTimeout(() => setIsThemeAnimating(false), 500);
    };

    return (
        <div className="theme-transition min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
            <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/88">
                <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
                    <div className="flex h-16 items-center justify-between">
                        <a href="#home" className="brand-mark">
                            <span className="brand-icon">MK</span>
                            <span className="brand-copy">
                                <span className="brand-name">Mukesh Kumar</span>
                                <span className="brand-label">Full Stack Architect</span>
                            </span>
                        </a>

                        <nav className="hidden items-center gap-1 rounded-lg border border-slate-200 bg-slate-100/70 p-1 text-sm font-medium dark:border-slate-800 dark:bg-slate-900 md:flex">
                            {navItems.map((item) => (
                                <a
                                    key={item.href}
                                    href={item.href}
                                    className={`rounded-md px-3 py-2 transition ${
                                        activeSection === item.href.slice(1)
                                            ? 'bg-white text-slate-950 shadow-sm dark:bg-slate-800 dark:text-white'
                                            : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                                    }`}
                                >
                                    {item.label}
                                </a>
                            ))}
                        </nav>

                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                aria-label="Toggle theme"
                                onClick={toggleTheme}
                                className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 shadow-sm hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                            >
                                <i
                                    className={`${theme === 'dark' ? 'fas fa-moon' : 'fas fa-sun text-amber-500'} ${
                                        isThemeAnimating ? 'theme-toggle-animation' : ''
                                    }`}
                                />
                            </button>

                            <button
                                type="button"
                                aria-label="Toggle mobile menu"
                                onClick={() => setIsMenuOpen((open) => !open)}
                                className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 shadow-sm hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 md:hidden"
                            >
                                <i className={isMenuOpen ? 'fas fa-xmark' : 'fas fa-bars'} />
                            </button>
                        </div>
                    </div>
                </div>

                {isMenuOpen && (
                    <div className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950 md:hidden">
                        <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4">
                            {navItems.map((item) => (
                                <a
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setIsMenuOpen(false)}
                                    className={`rounded-lg px-4 py-3 text-sm font-medium ${
                                        activeSection === item.href.slice(1)
                                            ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-950'
                                            : 'text-slate-700 dark:text-slate-200'
                                    }`}
                                >
                                    {item.label}
                                </a>
                            ))}
                        </div>
                    </div>
                )}
            </header>

            <main>
                <section id="home" className="hero-surface overflow-hidden pt-28 sm:pt-32">
                    <div className="mx-auto max-w-7xl px-5 pb-16 sm:px-6 lg:px-8 lg:pb-20">
                        <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]">
                            <div>
                                <div className="mb-6 inline-flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-800 dark:border-emerald-900/70 dark:bg-emerald-950/50 dark:text-emerald-300">
                                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                                    Available for architecture, AI, and full-stack leadership
                                </div>
                                <h1 className="max-w-4xl text-4xl font-bold leading-tight text-slate-950 dark:text-white sm:text-6xl lg:text-7xl">
                                    Building reliable software where full-stack, cloud, and AI meet.
                                </h1>
                                <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
                                    I design and scale enterprise applications, AI-powered
                                    workflows, cloud-native services, and analytics platforms with a
                                    practical eye for delivery, debugging, and maintainability.
                                </p>

                                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                                    <a
                                        href="#projects"
                                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-950 px-6 py-3 font-semibold text-white shadow-lg shadow-slate-900/10 transition hover:-translate-y-0.5 hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
                                    >
                                        View selected work
                                        <i className="fas fa-arrow-right text-sm" />
                                    </a>
                                    <a
                                        href="/Resume___Mukesh_JUNE_2026.pdf"
                                        className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-900 transition hover:-translate-y-0.5 hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800"
                                    >
                                        Download resume
                                        <i className="fas fa-file-arrow-down text-sm" />
                                    </a>
                                </div>

                                <div className="mt-10 grid gap-3 sm:grid-cols-3">
                                    {heroStats.map((stat) => (
                                        <div key={stat.label} className="metric-tile">
                                            <strong>{stat.value}</strong>
                                            <span>{stat.label}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="relative">
                                <div className="profile-panel">
                                    <div className="profile-photo">
                                        <img src="/profile-image.jpg" alt="Mukesh Kumar" />
                                    </div>
                                    <div className="mt-6">
                                        <p className="text-sm font-semibold uppercase text-cyan-700 dark:text-cyan-300">
                                            Current focus
                                        </p>
                                        <h2 className="mt-2 text-2xl font-bold">
                                            Solution Architect
                                        </h2>
                                        <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                                            AI-powered microservices, multi-agent workflows, RAG
                                            pipelines, and AWS-backed enterprise systems.
                                        </p>
                                    </div>
                                    <div className="mt-6 grid gap-3">
                                        <MiniSignal
                                            icon="fas fa-code"
                                            label="React + Node.js architecture"
                                        />
                                        <MiniSignal
                                            icon="fas fa-brain"
                                            label="LLM, RAG, embeddings, agents"
                                        />
                                        <MiniSignal
                                            icon="fas fa-cloud-arrow-up"
                                            label="AWS, CI/CD, Docker, Kubernetes"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section id="about" className="section-pad bg-white dark:bg-slate-950">
                    <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
                        <SectionHeading
                            eyebrow="About"
                            title="A hands-on architect for systems that need to ship and scale."
                            text="The through-line across my work is pragmatic engineering: translate business needs into simple architecture, build the critical pieces, mentor the team, and keep production stable."
                        />

                        <div className="mt-12 grid gap-5 lg:grid-cols-3">
                            {focusAreas.map((area) => (
                                <article key={area.title} className="feature-card">
                                    <div className="feature-icon">
                                        <i className={area.icon} />
                                    </div>
                                    <h3>{area.title}</h3>
                                    <p>{area.text}</p>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                <section id="skills" className="section-pad bg-slate-100 dark:bg-slate-900">
                    <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
                        <SectionHeading
                            eyebrow="Skills"
                            title="Capability map across product, platform, cloud, and AI."
                            text="Grouped by how the work actually gets delivered, not just by language or framework."
                        />

                        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                            {skillGroups.map((group) => (
                                <SkillCard key={group.title} group={group} />
                            ))}
                        </div>

                        <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
                            {tools.map((tool) => (
                                <div key={tool.label} title={tool.label} className="tool-chip">
                                    <i className={`${tool.icon} ${tool.tone}`} />
                                    <span>{tool.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section id="experience" className="section-pad bg-white dark:bg-slate-950">
                    <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
                        <SectionHeading
                            eyebrow="Experience"
                            title={`${yearsExperience}+ years of full-stack, cloud, and AI engineering experience.`}
                            text="Each role shows the tenure and a one-line overview up front. Expand the panel to see the resume bullet details."
                        />

                        <div className="mt-8 inline-flex rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300">
                            Overall experience: {yearsExperience}+ years from{' '}
                            {careerStart.toLocaleDateString('en-US', {
                                month: 'long',
                                year: 'numeric',
                            })}{' '}
                            to present
                        </div>

                        <div className="mt-8 grid gap-4">
                            {experience.map((item) => (
                                <ExperiencePanel
                                    key={item.start.getTime()}
                                    item={item}
                                    today={today}
                                />
                            ))}
                        </div>
                    </div>
                </section>

                <section id="projects" className="section-pad bg-slate-100 dark:bg-slate-900">
                    <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
                        <SectionHeading
                            eyebrow="Projects"
                            title="Selected builds with product, analytics, and platform depth."
                            text="Filter by category, technology stack, or delivery scope to scan the work from different angles."
                        />

                        <div className="project-filter-panel">
                            <div className="project-filter-header">
                                <div>
                                    <p>Showing {filteredProjects.length} projects</p>
                                    <span>Use filters independently or combine them.</span>
                                </div>
                                <button type="button" onClick={resetProjectFilters}>
                                    Reset filters
                                </button>
                            </div>

                            <div className="project-filter-grid">
                                <ProjectFilterGroup
                                    label="Category"
                                    name="category"
                                    options={projectFilters.category}
                                    activeValue={activeProjectFilters.category}
                                    onChange={setProjectFilter}
                                />
                                <ProjectFilterGroup
                                    label="Stack"
                                    name="stack"
                                    options={projectFilters.stack}
                                    activeValue={activeProjectFilters.stack}
                                    onChange={setProjectFilter}
                                />
                                <ProjectFilterGroup
                                    label="Scope"
                                    name="scope"
                                    options={projectFilters.scope}
                                    activeValue={activeProjectFilters.scope}
                                    onChange={setProjectFilter}
                                />
                            </div>
                        </div>

                        <div className="mt-12 grid gap-5 lg:grid-cols-3">
                            {filteredProjects.map((project) => (
                                <ProjectCard key={project.title} project={project} />
                            ))}
                        </div>

                        {filteredProjects.length === 0 && (
                            <div className="empty-projects">
                                <i className="fas fa-filter-circle-xmark" />
                                <p>No projects match this filter combination.</p>
                            </div>
                        )}
                    </div>
                </section>

                <section id="contact" className="section-pad bg-white dark:bg-slate-950">
                    <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
                        <div className="contact-band">
                            <div>
                                <p className="section-eyebrow">Contact</p>
                                <h2>Let&apos;s talk about the next system worth building.</h2>
                                <p>
                                    Reach out for full-stack architecture, cloud-native engineering,
                                    AI application development, enterprise integrations, or
                                    technical leadership opportunities.
                                </p>
                                <div className="mt-8 grid gap-4 sm:grid-cols-3">
                                    <ContactItem
                                        icon="fas fa-map-marker-alt"
                                        title="Location"
                                        detail="Hyderabad, India"
                                    />
                                    <ContactItem
                                        icon="fas fa-envelope"
                                        title="Email"
                                        detail="mukesh3797@gmail.com"
                                    />
                                    <ContactItem
                                        icon="fas fa-phone-alt"
                                        title="Phone"
                                        detail="+91-7382707348"
                                    />
                                </div>
                                <SocialLinks />
                            </div>

                            {/*
              <form className="contact-form" onSubmit={(event) => event.preventDefault()}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <FormField id="name" label="Your Name" />
                  <FormField id="email" label="Your Email" type="email" />
                </div>
                <FormField id="subject" label="Subject" />
                <div>
                  <label htmlFor="message">Message</label>
                  <textarea id="message" rows="5" />
                </div>
                <button type="submit">
                  Send Message
                  <i className="fas fa-paper-plane text-sm" />
                </button>
              </form>
              */}
                        </div>
                    </div>
                </section>
            </main>

            <footer className="border-t border-slate-200 bg-white py-8 text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 text-sm sm:flex-row sm:px-6 lg:px-8">
                    <p>
                        &copy; 2026 Mukesh Kumar. Building scalable full-stack, cloud, and AI
                        systems.
                    </p>
                    <SocialLinks compact />
                </div>
            </footer>

            <button
                type="button"
                aria-label="Back to top"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className={`fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-lg bg-slate-950 text-white shadow-lg transition-all duration-300 dark:bg-white dark:text-slate-950 ${
                    showBackToTop
                        ? 'translate-y-0 opacity-100'
                        : 'pointer-events-none translate-y-3 opacity-0'
                }`}
            >
                <i className="fas fa-arrow-up" />
            </button>
        </div>
    );
}

function SectionHeading({ eyebrow, title, text }) {
    return (
        <div className="max-w-3xl">
            <p className="section-eyebrow">{eyebrow}</p>
            <h2 className="mt-3 text-3xl font-bold text-slate-950 dark:text-white sm:text-4xl">
                {title}
            </h2>
            <p className="mt-4 text-lg leading-8 text-slate-600 dark:text-slate-300">{text}</p>
        </div>
    );
}

function MiniSignal({ icon, label }) {
    return (
        <div className="mini-signal">
            <i className={icon} />
            <span>{label}</span>
        </div>
    );
}

function SkillCard({ group }) {
    return (
        <article className="skill-card">
            <div className="flex items-center gap-3">
                <div className="skill-icon">
                    <i className={group.icon} />
                </div>
                <h3>{group.title}</h3>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                    <span key={item}>{item}</span>
                ))}
            </div>
        </article>
    );
}

function ExperiencePanel({ item, today }) {
    // Completed roles include the final month. The current month is still in progress.
    const months = item.end
        ? monthsBetween(item.start, item.end) + 1
        : monthsBetween(item.start, today);

    return (
        <article className="timeline-row">
            <div className="timeline-meta">
                <span className="timeline-period">
                    {periodDate.format(item.start)} -{' '}
                    {item.end ? periodDate.format(item.end) : 'Present'}
                </span>
                <span className="timeline-tenure">{formatTenure(months)}</span>
            </div>
            <div>
                <h3>{item.role}</h3>
                <p className="company">{item.company}</p>
                <p className="summary">{item.summary}</p>

                <details className="experience-details">
                    <summary>
                        <span>Resume highlights</span>
                        <i className="fas fa-chevron-down" />
                    </summary>
                    <ul>
                        {item.bullets.map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                        ))}
                    </ul>
                </details>
            </div>
        </article>
    );
}

function ProjectFilterGroup({ label, name, options, activeValue, onChange }) {
    return (
        <div className="project-filter-group">
            <p>{label}</p>
            <div>
                {options.map((option) => (
                    <button
                        key={option}
                        type="button"
                        className={activeValue === option ? 'active' : ''}
                        onClick={() => onChange(name, option)}
                    >
                        {option}
                    </button>
                ))}
            </div>
        </div>
    );
}

function ProjectCard({ project }) {
    return (
        <article className="project-card flex flex-col">
            <div className="project-media">
                {project.image ? (
                    <img src={project.image} alt={project.title} />
                ) : (
                    <div className="project-visual">
                        <i className={project.icon} />
                        <span>{project.category}</span>
                    </div>
                )}
            </div>
            <div className="flex grow flex-col p-5">
                <p className="text-xs font-bold uppercase text-cyan-700 dark:text-cyan-300">
                    {project.eyebrow}
                </p>
                <h3 className="mt-2 text-xl font-bold text-slate-950 dark:text-white">
                    {project.title}
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                    <span className="project-meta-pill">{project.category}</span>
                    <span className="project-meta-pill">{project.scope}</span>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                    {project.description}
                </p>
                <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm font-semibold text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200">
                    {project.impact}
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                        <span key={tag} className="project-tag">
                            {tag}
                        </span>
                    ))}
                </div>
                <div className="project-actions">
                    <a
                        href={project.href}
                        className="project-link"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        {project.linkLabel ?? 'View project'}
                        <i className="fas fa-arrow-up-right-from-square text-xs" />
                    </a>
                    {project.sourceHref && (
                        <a
                            href={project.sourceHref}
                            className="project-link secondary"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Source
                            <i className="fab fa-github text-xs" />
                        </a>
                    )}
                </div>
            </div>
        </article>
    );
}

function ContactItem({ icon, title, detail }) {
    return (
        <div className="contact-item">
            <i className={icon} />
            <div>
                <h3>{title}</h3>
                <p>{detail}</p>
            </div>
        </div>
    );
}

function FormField({ id, label, type = 'text' }) {
    return (
        <div>
            <label htmlFor={id}>{label}</label>
            <input type={type} id={id} />
        </div>
    );
}

function SocialLinks({ compact = false }) {
    const links = [
        { href: 'https://github.com/patelnwd', icon: 'fab fa-github', label: 'GitHub' },
        {
            href: 'https://www.linkedin.com/in/patelnwd/',
            icon: 'fab fa-linkedin-in',
            label: 'LinkedIn',
        },
        {
            href: 'https://github.com/patelworld',
            icon: 'fab fa-github-alt',
            label: 'Second GitHub',
        },
    ];

    return (
        <div className={compact ? 'flex gap-3' : 'mt-8 flex gap-3'}>
            {links.map((link) => (
                <a
                    key={link.label}
                    href={link.href}
                    aria-label={link.label}
                    title={link.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                >
                    <i className={link.icon} />
                </a>
            ))}
        </div>
    );
}

export default App;
