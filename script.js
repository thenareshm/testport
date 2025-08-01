// Portfolio Navigation Script
document.addEventListener('DOMContentLoaded', function() {
    // Get all navigation links and sections
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');
    
    // Function to show a specific section
    function showSection(targetId) {
        // Hide all sections
        sections.forEach(section => {
            section.classList.remove('active');
        });
        
        // Show target section
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            targetSection.classList.add('active');
        }
        
        // Update active navigation link
        navLinks.forEach(link => {
            link.classList.remove('active');
        });
        
        const activeLink = document.querySelector(`[href="#${targetId}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }
    }
    
    // Add click event listeners to navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            showSection(targetId);
            
            // Add a small delay to trigger animations
            setTimeout(() => {
                const activeSection = document.querySelector('.section.active');
                if (activeSection) {
                    activeSection.style.animation = 'none';
                    activeSection.offsetHeight; // Trigger reflow
                    activeSection.style.animation = null;
                }
            }, 50);
        });
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        const currentActiveLink = document.querySelector('.nav-link.active');
        const currentIndex = Array.from(navLinks).indexOf(currentActiveLink);
        
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
            e.preventDefault();
            const nextIndex = (currentIndex + 1) % navLinks.length;
            navLinks[nextIndex].click();
        } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
            e.preventDefault();
            const prevIndex = (currentIndex - 1 + navLinks.length) % navLinks.length;
            navLinks[prevIndex].click();
        }
    });
    
    // Smooth scroll behavior for internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Add hover effects to interactive elements
    const interactiveElements = document.querySelectorAll('.btn-primary, .btn-secondary, .value-card, .project-card, .nav-link');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s ease';
        });
    });
    
    // Mobile menu toggle (for responsive design)
    function createMobileMenuToggle() {
        const mobileToggle = document.createElement('button');
        mobileToggle.className = 'mobile-menu-toggle';
        mobileToggle.innerHTML = '☰';
        mobileToggle.style.cssText = `
            display: none;
            position: fixed;
            top: 20px;
            left: 20px;
            z-index: 1000;
            background: #007acc;
            color: white;
            border: none;
            padding: 10px 15px;
            border-radius: 5px;
            font-size: 18px;
            cursor: pointer;
        `;
        
        document.body.appendChild(mobileToggle);
        
        mobileToggle.addEventListener('click', function() {
            const sidebar = document.querySelector('.sidebar');
            sidebar.classList.toggle('mobile-open');
            this.innerHTML = sidebar.classList.contains('mobile-open') ? '✕' : '☰';
        });
        
        // Show/hide mobile toggle based on screen size
        function toggleMobileMenu() {
            if (window.innerWidth <= 768) {
                mobileToggle.style.display = 'block';
            } else {
                mobileToggle.style.display = 'none';
                document.querySelector('.sidebar').classList.remove('mobile-open');
                mobileToggle.innerHTML = '☰';
            }
        }
        
        window.addEventListener('resize', toggleMobileMenu);
        toggleMobileMenu(); // Initial check
    }
    
    createMobileMenuToggle();
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        const sidebar = document.querySelector('.sidebar');
        const mobileToggle = document.querySelector('.mobile-menu-toggle');
        
        if (window.innerWidth <= 768 && 
            sidebar.classList.contains('mobile-open') && 
            !sidebar.contains(e.target) && 
            e.target !== mobileToggle) {
            sidebar.classList.remove('mobile-open');
            mobileToggle.innerHTML = '☰';
        }
    });
    
    // Animate skill bars when skills section becomes active
    function animateSkillBars() {
        const skillsSection = document.getElementById('skills');
        const skillBars = document.querySelectorAll('.skill-progress');
        
        if (skillsSection.classList.contains('active')) {
            skillBars.forEach((bar, index) => {
                setTimeout(() => {
                    bar.style.animation = 'loadSkill 1.5s ease-out forwards';
                }, index * 200);
            });
        }
    }
    
    // Observe when skills section becomes active
    const observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
                const target = mutation.target;
                if (target.id === 'skills' && target.classList.contains('active')) {
                    setTimeout(animateSkillBars, 300);
                }
            }
        });
    });
    
    const skillsSection = document.getElementById('skills');
    if (skillsSection) {
        observer.observe(skillsSection, { attributes: true });
    }
    
    // Add smooth page load animation
    document.body.style.opacity = '0';
    window.addEventListener('load', function() {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    });
    
    // Initialize with first section active
    showSection('intro');
    
    // Add CSS for mobile menu toggle
    const style = document.createElement('style');
    style.textContent = `
        @media (max-width: 768px) {
            .mobile-menu-toggle {
                display: block !important;
            }
            
            .sidebar.mobile-open {
                transform: translateX(0) !important;
                box-shadow: 2px 0 10px rgba(0,0,0,0.1);
            }
            
            .main-content {
                transition: margin-left 0.3s ease;
            }
        }
    `;
    document.head.appendChild(style);
}); 