document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initThemeSwitcher();
    initProjectCards();
    initProjectFilters();
    initDynamicTags();
    initScrollAnimations();
});

/* Navigation: observer-based active link, no layout reads while scrolling */
function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('main > section');
    const navbar = document.getElementById('navbar');

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.getElementById(item.getAttribute('data-target'));
            if (target) target.scrollIntoView({ behavior: 'smooth' });
        });
    });

    const setActive = (id) => {
        navItems.forEach(item => {
            item.classList.toggle('active', item.getAttribute('data-target') === id);
        });
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) setActive(entry.target.id);
        });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

    sections.forEach(section => sectionObserver.observe(section));

    let scrolled = false;
    window.addEventListener('scroll', () => {
        const next = window.scrollY > 10;
        if (next !== scrolled) {
            scrolled = next;
            if (navbar) navbar.classList.toggle('scrolled', next);
        }
    }, { passive: true });
}

/* Theme switcher with animated circular reveal */
function initThemeSwitcher() {
    const themeButtons = document.querySelectorAll('.theme-opt-btn');
    if (!themeButtons.length) return;

    const root = document.documentElement;
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const getStoredTheme = () => {
        try { return localStorage.getItem('theme') || 'system'; }
        catch { return 'system'; }
    };

    const setStoredTheme = (theme) => {
        try { localStorage.setItem('theme', theme); } catch {}
    };

    const applyTheme = (theme) => {
        const shouldBeDark = theme === 'dark' || (theme === 'system' && media.matches);
        root.classList.toggle('dark', shouldBeDark);
        themeButtons.forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-theme-val') === theme);
        });
    };

    const switchTheme = (theme, originEl) => {
        const nextIsDark = theme === 'dark' || (theme === 'system' && media.matches);
        const willChange = nextIsDark !== root.classList.contains('dark');

        // Nothing visually changes (or reduced motion): just update the active button
        if (!willChange || reducedMotion.matches) {
            applyTheme(theme);
            return;
        }

        if (document.startViewTransition) {
            const rect = originEl.getBoundingClientRect();
            const x = rect.left + rect.width / 2;
            const y = rect.top + rect.height / 2;
            const radius = Math.hypot(
                Math.max(x, window.innerWidth - x),
                Math.max(y, window.innerHeight - y)
            );

            const transition = document.startViewTransition(() => applyTheme(theme));

            transition.ready.then(() => {
                root.animate(
                    {
                        clipPath: [
                            `circle(0px at ${x}px ${y}px)`,
                            `circle(${radius}px at ${x}px ${y}px)`
                        ]
                    },
                    {
                        duration: 700,
                        easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
                        pseudoElement: '::view-transition-new(root)'
                    }
                );
            }).catch(() => {});
        } else {
            // Fallback: smooth color cross-fade
            root.classList.add('theme-transitioning');
            applyTheme(theme);
            setTimeout(() => root.classList.remove('theme-transitioning'), 600);
        }
    };

    themeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const theme = btn.getAttribute('data-theme-val');
            setStoredTheme(theme);
            switchTheme(theme, btn);
        });
    });

    media.addEventListener('change', () => {
        if (getStoredTheme() === 'system') applyTheme('system');
    });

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

    // Reveal, then drop the stagger delay and will-change so hovers stay snappy
    const reveal = (el) => {
        el.classList.add('reveal-visible');
        setTimeout(() => {
            el.style.willChange = 'auto';
            el.className = el.className.replace(/\bstagger-\d\b/g, '').trim();

            // Start the gentle floating loop on the hero cards, offset per card
            if (el.classList.contains('hero-card')) {
                const i = [...el.parentElement.children].indexOf(el);
                el.style.setProperty('--float-delay', `${i * -2}s`);
                el.classList.add('is-floating');
            }
        }, 1500);
    };

    setTimeout(() => {
        document.querySelectorAll('#home .reveal-element').forEach(reveal);
    }, 100);

    const elementRevealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                reveal(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        threshold: 0.1,
        rootMargin: '0px 0px -20px 0px'
    });

    document.querySelectorAll('.reveal-element:not(#home .reveal-element)').forEach(item => {
        elementRevealObserver.observe(item);
    });
}