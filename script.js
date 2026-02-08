// Korean Salesforce Consultant Portfolio - Interactive Features
// Scroll-triggered animations and smooth interactions

document.addEventListener('DOMContentLoaded', function() {
    
    // ===================================
    // Intersection Observer for Fade-in Animations
    // ===================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe all fade-in elements
    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(element => {
        observer.observe(element);
    });

    // ===================================
    // Smooth Scroll for Anchor Links
    // ===================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Don't prevent default for external links
            if (href === '#') {
                return;
            }
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const targetPosition = target.offsetTop;
                const startPosition = window.pageYOffset;
                const distance = targetPosition - startPosition;
                const duration = 1000;
                let start = null;

                function animation(currentTime) {
                    if (start === null) start = currentTime;
                    const timeElapsed = currentTime - start;
                    const run = ease(timeElapsed, startPosition, distance, duration);
                    window.scrollTo(0, run);
                    if (timeElapsed < duration) requestAnimationFrame(animation);
                }

                function ease(t, b, c, d) {
                    t /= d / 2;
                    if (t < 1) return c / 2 * t * t + b;
                    t--;
                    return -c / 2 * (t * (t - 2) - 1) + b;
                }

                requestAnimationFrame(animation);
            }
        });
    });

    // ===================================
    // Parallax Effect for Hero Section
    // ===================================
    const hero = document.getElementById('hero');
    if (hero) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const heroContent = hero.querySelector('.hero-content');
            if (heroContent && scrolled < window.innerHeight) {
                heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
                heroContent.style.opacity = 1 - (scrolled / window.innerHeight);
            }
        });
    }

    // ===================================
    // Card Hover Enhancement
    // ===================================
    const cards = document.querySelectorAll('.glass-card, .cert-badge, .value-card, .solution-card, .education-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function(e) {
            this.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
        });
    });

    // ===================================
    // Staggered Animation for Grid Items
    // ===================================
    const grids = document.querySelectorAll('.certifications-grid, .solutions-grid, .core-values, .education-grid');
    grids.forEach(grid => {
        const items = grid.children;
        Array.from(items).forEach((item, index) => {
            item.style.animationDelay = `${index * 0.1}s`;
        });
    });

    // ===================================
    // Add Pulse Animation to Award Badge
    // ===================================
    const awardBadge = document.querySelector('.project-award');
    if (awardBadge) {
        const style = document.createElement('style');
        style.textContent = `
            @keyframes pulse {
                0%, 100% { transform: scale(1); }
                50% { transform: scale(1.05); }
            }
            .project-award {
                animation: pulse 2s ease-in-out infinite;
            }
        `;
        document.head.appendChild(style);
    }

    // ===================================
    // Performance: Reduce animations on mobile
    // ===================================
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    if (isMobile) {
        // Disable parallax on mobile for better performance
        window.removeEventListener('scroll', function() {});
    }

    // ===================================
    // Loading Animation Complete
    // ===================================
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);

    // ===================================
    // Skill Progress Bars Animation (Future Enhancement)
    // ===================================
    const skillCategories = document.querySelectorAll('.skill-category');
    const skillObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const items = entry.target.querySelectorAll('.skill-list li');
                items.forEach((item, index) => {
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateX(0)';
                    }, index * 100);
                });
            }
        });
    }, { threshold: 0.5 });

    skillCategories.forEach(category => {
        const items = category.querySelectorAll('.skill-list li');
        items.forEach(item => {
            item.style.opacity = '0';
            item.style.transform = 'translateX(-20px)';
            item.style.transition = 'all 0.5s ease';
        });
        skillObserver.observe(category);
    });

    // ===================================
    // Console Easter Egg for Recruiters
    // ===================================
    console.log('%c👋 안녕하세요, 대유넥스티어 채용담당자님!', 'color: #0176D3; font-size: 20px; font-weight: bold;');
    console.log('%c저는 강주성입니다. 이 포트폴리오가 마음에 드셨다면, 꼭 연락 주세요! 😊', 'color: #032D60; font-size: 14px;');
    console.log('%cLinkedIn: https://www.linkedin.com/in/juseongkang0628/', 'color: #0176D3; font-size: 12px;');

});
