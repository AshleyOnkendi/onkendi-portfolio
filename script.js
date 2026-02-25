// Navigation Active State & Sidebar Toggle
const sections = document.querySelectorAll('section');
const navDots = document.querySelectorAll('.nav-dot');
const sidebarLinks = document.querySelectorAll('.sidebar-menu a');
const leftSidebar = document.getElementById('left-sidebar');
const homeSection = document.getElementById('home');

const observerOptions = {
    root: null,
    threshold: 0.3 // Trigger when 30% of section is visible
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Update Right Nav Dots
            navDots.forEach(dot => {
                dot.classList.remove('active');
                if (dot.getAttribute('data-section') === entry.target.id) {
                    dot.classList.add('active');
                }
            });

            // Update Left Sidebar Links
            sidebarLinks.forEach(link => {
                link.classList.remove('active-link');
                if (link.getAttribute('href') === `#${entry.target.id}`) {
                    link.classList.add('active-link');
                }
            });

            // Toggle Left Sidebar Visibility
            // If we are on 'home', hide sidebar. Else show it.
            if (leftSidebar) {
                if (entry.target.id === 'home') {
                    leftSidebar.classList.remove('visible');
                } else {
                    leftSidebar.classList.add('visible');
                }
            }

            // Reveal section animation
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

sections.forEach(section => {
    observer.observe(section);
}); 

// Portfolio Filtering
const filterBtns = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');

        portfolioItems.forEach(item => {
            if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });
});

// Select all sections to animate
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(section);
});

// Dynamic Star Background
function createStars() {
    const starCount = 150;
    const body = document.body;
    
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        
        // Random positioning and animation
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const size = Math.random() * 2 + 1; // 1px to 3px
        
        star.style.left = `${x}vw`;
        star.style.top = `${y}vh`;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.animation = `twinkle ${Math.random() * 3 + 2}s linear infinite ${Math.random() * 5}s`;
        
        body.appendChild(star);
    }
}
createStars();

// Mobile Navigation Logic
const mobileToggle = document.getElementById('mobile-toggle');
const mobileNav = document.getElementById('mobile-nav');
const mobileClose = document.getElementById('mobile-close');
const mobileLinks = document.querySelectorAll('.mobile-nav-list a');

if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
        mobileNav.classList.add('active');
    });

    mobileClose.addEventListener('click', () => {
        mobileNav.classList.remove('active');
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileNav.classList.remove('active');
        });
    });
}