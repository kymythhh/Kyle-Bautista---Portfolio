document.addEventListener('DOMContentLoaded', () => {

    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.section');
    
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

    //Nav Item
    window.addEventListener('scroll', () => {
        let currentSectionId = '';

        sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            currentSectionId = section.getAttribute('id');
        }
        });

        navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('data-target') === currentSectionId) {
            item.classList.add('active');
        }
        });
    });

    //Flip
    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('click', () => card.classList.toggle('flipped'));
    });

    //Filtering
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');
            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                card.style.display = (filter === 'all' || category === filter) ? 'block' : 'none';
            });
        });
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar')
    if (!navbar) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 10) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
});

const whatICanDoData = [
    'Frontend Development',
    'Responsive Web Design',
    'UI/UX Implementation',
    'Mobile App Development',
    'API Integration',
    'Database Management'
];

const techStackData = {
    'Languages': [
        'JavaScript',
        'TypeScript',
        'Java',
        'HTML5',
        'CSS3'
    ],
    'Frameworks & Libraries': [
        'React',
        'Next.js',
        'Vue.js',
        'Node.js',
        'Express.js'
    ],
    'Styling & UI': [
        'Tailwind CSS',
        'SCSS',
        'Styled Components'
    ],
    'Tools & Deployment': [
        'Vite',
        'Webpack',
        'Git',
        'Vercel',
        'Android Studio'
    ]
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

document.addEventListener('DOMContentLoaded', () => {
    renderTags(whatICanDoData, 'what-i-can-do-list');
    renderCategorizedTechStack(techStackData, 'tech-stack-list');
});

document.addEventListener('DOMContentLoaded', () => {
    
    // Selectors specific to your portfolio sections and components
    const targetedSelectors = [
        // Home Section
        '#home .home-left > *',
        '#home .home-right > *',
        '#home .content-wrapper > *',
        
        // About Section
        '#about .about-left > *',
        '#about .about-right > *',
        '#about .hobby-card',
        
        // Skills Section
        '#skills .resume-col > *',
        '#skills .skill-item',
        '#skills .education-block',
        
        // Projects Section
        '#projects > h1',
        '#projects .filter-container > *',
        '#projects .instruction-text',
        '#projects .project-card'
    ];

    targetedSelectors.forEach(selector => {
        const elements = document.querySelectorAll(selector);
        elements.forEach(el => el.classList.add('reveal-element'));
    });

    const applyStagger = (gridSelector, itemSelector) => {
        const grids = document.querySelectorAll(gridSelector);
        grids.forEach(grid => {
            const items = grid.querySelectorAll(itemSelector);
            items.forEach((item, index) => {
                if (index < 6) {
                    item.classList.add(`stagger-${index + 1}`);
                }
            });
        });
    };

    // Apply smooth staggered entry animations to lists and grids
    applyStagger('.portfolio-grid', '.project-card');
    applyStagger('.hobby', '.hobby-card');
    applyStagger('.skill-group', '.skill-item');

    // Stagger items inside the Home section for a one-by-one entry effect on open
    const homeLeftChildren = document.querySelectorAll('#home .content-wrapper > *');
    homeLeftChildren.forEach((el, index) => {
        if (index < 6) el.classList.add(`stagger-${index + 1}`);
    });

    const homeRightCards = document.querySelectorAll('#home .home-right > *');
    homeRightCards.forEach((el, index) => {
        if (index < 6) el.classList.add(`stagger-${index + 2}`);
    });

    // Automatically trigger reveal for the Home section on load
    setTimeout(() => {
        const homeElements = document.querySelectorAll('#home .reveal-element');
        homeElements.forEach(el => el.classList.add('reveal-visible'));
    }, 100);

    // Intersection Observer for the rest of the sections (About, Skills, Projects)
    const revealObserverOptions = {
        root: null,
        threshold: 0.1,
        rootMargin: "0px 0px -20px 0px"
    };

    const elementRevealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-visible');
                observer.unobserve(entry.target);
            }
        });
    }, revealObserverOptions);

    // Observe everything except the home section
    const itemsToWatch = document.querySelectorAll('.reveal-element:not(#home .reveal-element)');
    itemsToWatch.forEach(item => {
        elementRevealObserver.observe(item);
    });
});