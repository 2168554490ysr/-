document.addEventListener('DOMContentLoaded', function() {
    // Form validation and submission
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();

            // Validation
            if (name.length < 2 || name.length > 100) {
                showMessage('姓名长度必须在2-100个字符之间', 'error');
                return;
            }

            if (!isValidEmail(email)) {
                showMessage('请输入有效的邮箱地址', 'error');
                return;
            }

            if (message.length < 10 || message.length > 1000) {
                showMessage('留言长度必须在10-1000个字符之间', 'error');
                return;
            }

            // Simulate form submission (in production, replace with actual endpoint)
            const subject = encodeURIComponent(`简历网站联系: ${name}`);
            const body = encodeURIComponent(`姓名: ${name}\n邮箱: ${email}\n\n留言:\n${message}`);
            const mailtoLink = `mailto:1324689803@qq.com?subject=${subject}&body=${body}`;
            
            window.location.href = mailtoLink;
            showMessage('已打开邮件客户端，请发送邮件', 'success');
            
            // Reset form
            contactForm.reset();
        });
    }

    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    function showMessage(text, type) {
        formMessage.textContent = text;
        formMessage.className = 'form-message ' + type;
        
        // Auto-hide after 5 seconds
        setTimeout(function() {
            formMessage.className = 'form-message';
        }, 5000);
    }

    // Smooth scroll for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe sections
    document.querySelectorAll('.section, .timeline-item, .skill-category, .project-card, .education-card').forEach(el => {
        observer.observe(el);
    });

    // Add animation class styles
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            animation: fadeInUp 0.6s ease-out forwards;
            opacity: 0;
        }
        
        .timeline-item.animate-in,
        .skill-category.animate-in,
        .project-card.animate-in,
        .education-card.animate-in {
            opacity: 0;
            transform: translateY(20px);
        }
    `;
    document.head.appendChild(style);

    // Navbar background on scroll
    const header = document.querySelector('.header');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.style.background = 'rgba(10, 10, 15, 0.95)';
        } else {
            header.style.background = 'rgba(10, 10, 15, 0.85)';
        }
    });

    // Mobile menu toggle (for future enhancement)
    console.log('Resume website loaded successfully');
});
