document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initThemeSwitcher();
    initProjectCards();
    initProjectFilters();
    initDynamicTags();
    initScrollAnimations();
});

/* Navigation & Header Scroll State */
function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.section, section');
    const navbar = document.getElementById('navbar');

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = item.getAttribute('data-target');
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        const scrollPosition = window.scrollY;

        // Header shadow/shrink state
        if (navbar) {
            navbar.classList.toggle('scrolled', scrollPosition > 10);
        }

        // Active navigation indicator
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.clientHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.toggle('active', item.getAttribute('data-target') === currentSectionId);
        });
    });
}

function initThemeSwitcher() {
    const themeButtons = document.querySelectorAll('.theme-opt-btn');
    if (!themeButtons.length) return;

    const getStoredTheme = () => localStorage.getItem('theme') || 'system';

    const applyTheme = (theme) => {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const shouldBeDark = theme === 'dark' || (theme === 'system' && prefersDark);

        // Toggle global dark class on HTML element
        document.documentElement.classList.toggle('dark', shouldBeDark);

        // Update floating switcher active button
        themeButtons.forEach(btn => {
            const isActive = btn.getAttribute('data-theme-val') === theme;
            btn.classList.toggle('active', isActive);
        });
    };

    themeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const selectedTheme = btn.getAttribute('data-theme-val');
            localStorage.setItem('theme', selectedTheme);
            applyTheme(selectedTheme);
        });
    });

    // Listen for system preference updates
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
        if (getStoredTheme() === 'system') {
            applyTheme('system');
        }
    });

    // Initial load
    applyTheme(getStoredTheme());
}

/* Interactive Project Cards (Flip behavior) */
function initProjectCards() {
    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('click', (e) => {
            // Prevent flip when clicking external project action links
            if (e.target.closest('a')) return;
            card.classList.toggle('flipped');
        });
    });
}

/* Project Category Filtering */
function initProjectFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');
            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                const isMatch = filter === 'all' || category === filter;
                card.style.display = isMatch ? 'block' : 'none';
            });
        });
    });
}

/* Dynamic Renderers for Skills & Tech Stack Tags */
const whatICanDoData = [
    'Frontend Development',
    'Responsive Web Design',
    'UI/UX Implementation',
    'Mobile App Development',
    'API Integration',
    'Database Management'
];

const techStackData = {
    'Languages': ['JavaScript', 'TypeScript', 'Java', 'HTML5', 'CSS3'],
    'Frameworks & Libraries': ['React', 'Next.js', 'Vue.js', 'Node.js', 'Express.js'],
    'Styling & UI': ['Tailwind CSS', 'SCSS', 'Styled Components'],
    'Tools & Deployment': ['Vite', 'Webpack', 'Git', 'Vercel', 'Android Studio']
};

function renderTags(items, targetElementId) {
    const container = document.getElementById(targetElementId);
    if (!container) return;

    const fragment = document.createDocumentFragment();

    items.forEach(itemText => {
        const span = document.createElement('span');
        span.className = 'tag';
        span.textContent = itemText;
        fragment.appendChild(span);
    });

    container.replaceChildren(fragment);
}

function renderCategorizedTechStack(categorizedData, targetElementId) {
    const container = document.getElementById(targetElementId);
    if (!container) return;

    const fragment = document.createDocumentFragment();

    Object.entries(categorizedData).forEach(([categoryName, tags]) => {
        const categoryGroup = document.createElement('div');
        categoryGroup.className = 'tech-category flex flex-col gap-2';

        const title = document.createElement('h3');
        title.className = 'tech-category-title';
        title.textContent = categoryName;

        const tagContainer = document.createElement('div');
        tagContainer.className = 'tag-container flex flex-wrap gap-2.5';

        tags.forEach(tagText => {
            const span = document.createElement('span');
            span.className = 'tag';
            span.textContent = tagText;
            tagContainer.appendChild(span);
        });

        categoryGroup.appendChild(title);
        categoryGroup.appendChild(tagContainer);
        fragment.appendChild(categoryGroup);
    });

    container.replaceChildren(fragment);
}

function initDynamicTags() {
    renderTags(whatICanDoData, 'what-i-can-do-list');
    renderCategorizedTechStack(techStackData, 'tech-stack-list');
}

/* Intersection Observer Scroll Reveal Animations */
function initScrollAnimations() {
    const targetedSelectors = [
        '#home .home-left > *',
        '#home .home-right > *',
        '#home .content-wrapper > *',
        '#about .about-left > *',
        '#about .about-right > *',
        '#about .hobby-card',
        '#skills .resume-col > *',
        '#skills .skill-item',
        '#skills .education-block',
        '#projects > h1',
        '#projects .filter-container > *',
        '#projects .instruction-text',
        '#projects .project-card'
    ];

    targetedSelectors.forEach(selector => {
        document.querySelectorAll(selector).forEach(el => el.classList.add('reveal-element'));
    });

    const applyStagger = (gridSelector, itemSelector) => {
        document.querySelectorAll(gridSelector).forEach(grid => {
            grid.querySelectorAll(itemSelector).forEach((item, index) => {
                if (index < 6) {
                    item.classList.add(`stagger-${index + 1}`);
                }
            });
        });
    };

    applyStagger('.portfolio-grid', '.project-card');
    applyStagger('.hobby', '.hobby-card');
    applyStagger('.skill-group', '.skill-item');

    document.querySelectorAll('#home .content-wrapper > *').forEach((el, index) => {
        if (index < 6) el.classList.add(`stagger-${index + 1}`);
    });

    document.querySelectorAll('#home .home-right > *').forEach((el, index) => {
        if (index < 6) el.classList.add(`stagger-${index + 2}`);
    });

    setTimeout(() => {
        document.querySelectorAll('#home .reveal-element').forEach(el => el.classList.add('reveal-visible'));
    }, 100);

    const revealObserverOptions = {
        root: null,
        threshold: 0.1,
        rootMargin: '0px 0px -20px 0px'
    };

    const elementRevealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-visible');
                observer.unobserve(entry.target);
            }
        });
    }, revealObserverOptions);

    document.querySelectorAll('.reveal-element:not(#home .reveal-element)').forEach(item => {
        elementRevealObserver.observe(item);
    });
}