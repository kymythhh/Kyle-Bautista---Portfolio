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