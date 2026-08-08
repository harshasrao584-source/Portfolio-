/* ==========================================================================
   HARSHA S RAO - PORTFOLIO INTERACTIVE LOGIC (JavaScript)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initCanvasBackground();
    initTypewriterEffect();
    initNavbarScroll();
    initMobileNav();
    initThemeToggle();
    initFilters();
    initContactForm();
    initBackToTop();
    initNumberCounters();
});

/* --------------------------------------------------------------------------
   1. INTERACTIVE CANVAS PARTICLE BACKGROUND
   -------------------------------------------------------------------------- */
function initCanvasBackground() {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const particles = [];
    const particleCount = Math.min(Math.floor(width / 18), 70);

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * 0.6;
            this.vy = (Math.random() - 0.5) * 0.6;
            this.radius = Math.random() * 2 + 1;
            this.alpha = Math.random() * 0.5 + 0.2;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            if (this.x < 0 || this.x > width) this.vx *= -1;
            if (this.y < 0 || this.y > height) this.vy *= -1;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(56, 189, 248, ${this.alpha})`;
            ctx.fill();
        }
    }

    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();

            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 130) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    const lineAlpha = (1 - dist / 130) * 0.25;
                    ctx.strokeStyle = `rgba(0, 242, 254, ${lineAlpha})`;
                    ctx.lineWidth = 0.8;
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animate);
    }

    animate();
}

/* --------------------------------------------------------------------------
   2. HERO TYPEWRITER EFFECT
   -------------------------------------------------------------------------- */
function initTypewriterEffect() {
    const targetEl = document.getElementById('typing-text');
    if (!targetEl) return;

    const phrases = [
        "AI & Data Science Engineer",
        "AWS Cloud Enthusiast",
        "Machine Learning Developer",
        "Cybersecurity Enthusiast",
        "Problem Solver"
    ];

    let phraseIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function type() {
        const currentPhrase = phrases[phraseIdx];

        if (isDeleting) {
            targetEl.textContent = currentPhrase.substring(0, charIdx - 1);
            charIdx--;
            typeSpeed = 40;
        } else {
            targetEl.textContent = currentPhrase.substring(0, charIdx + 1);
            charIdx++;
            typeSpeed = 90;
        }

        if (!isDeleting && charIdx === currentPhrase.length) {
            isDeleting = true;
            typeSpeed = 1800; // Pause at end of word
        } else if (isDeleting && charIdx === 0) {
            isDeleting = false;
            phraseIdx = (phraseIdx + 1) % phrases.length;
            typeSpeed = 400; // Pause before new word
        }

        setTimeout(type, typeSpeed);
    }

    type();
}

/* --------------------------------------------------------------------------
   3. NAVBAR SCROLL & SCROLLSPY
   -------------------------------------------------------------------------- */
function initNavbarScroll() {
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        // Toggle sticky background
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // ScrollSpy Active Link Tracking
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });
}

/* --------------------------------------------------------------------------
   4. MOBILE NAVIGATION DRAWER
   -------------------------------------------------------------------------- */
function initMobileNav() {
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!hamburgerBtn || !navMenu) return;

    hamburgerBtn.addEventListener('click', () => {
        hamburgerBtn.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburgerBtn.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

/* --------------------------------------------------------------------------
   5. DARK / LIGHT THEME TOGGLE
   -------------------------------------------------------------------------- */
function initThemeToggle() {
    const themeBtn = document.getElementById('theme-toggle-btn');
    const themeIcon = document.getElementById('theme-icon');
    const htmlEl = document.documentElement;

    // Check localStorage preference
    const savedTheme = localStorage.getItem('harsha-portfolio-theme') || 'dark';
    htmlEl.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    themeBtn.addEventListener('click', () => {
        const currentTheme = htmlEl.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlEl.setAttribute('data-theme', newTheme);
        localStorage.setItem('harsha-portfolio-theme', newTheme);
        updateThemeIcon(newTheme);
        showToast(`Switched to ${newTheme} mode`);
    });

    function updateThemeIcon(theme) {
        if (theme === 'light') {
            themeIcon.className = 'fa-solid fa-sun';
            themeIcon.style.color = '#f59e0b';
        } else {
            themeIcon.className = 'fa-solid fa-moon';
            themeIcon.style.color = 'inherit';
        }
    }
}

/* --------------------------------------------------------------------------
   6. SKILL & PROJECT FILTERING
   -------------------------------------------------------------------------- */
function initFilters() {
    // Project Filters
    const projectFilterBtns = document.querySelectorAll('.project-filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    projectFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            projectFilterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || category.includes(filterValue)) {
                    card.style.display = 'flex';
                    card.style.animation = 'fadeIn 0.4s ease';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // Skill Filters
    const skillFilterBtns = document.querySelectorAll('.skill-filter-btn');
    const skillCards = document.querySelectorAll('.skill-card');

    skillFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            skillFilterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            skillCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeIn 0.4s ease';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

/* --------------------------------------------------------------------------
   7. TIMELINE TAB SWITCHING (Experience vs Education)
   -------------------------------------------------------------------------- */
function switchTimelineTab(tab) {
    const expTab = document.getElementById('tab-experience');
    const eduTab = document.getElementById('tab-education');
    const expTimeline = document.getElementById('timeline-exp');
    const eduTimeline = document.getElementById('timeline-edu');

    if (tab === 'exp') {
        expTab.classList.add('active');
        eduTab.classList.remove('active');
        expTimeline.classList.add('active');
        eduTimeline.classList.remove('active');
    } else {
        eduTab.classList.add('active');
        expTab.classList.remove('active');
        eduTimeline.classList.add('active');
        expTimeline.classList.remove('active');
    }
}

/* --------------------------------------------------------------------------
   8. PROJECT DETAIL MODALS
   -------------------------------------------------------------------------- */
const projectData = {
    'sign-language': {
        title: 'Sign Language Conversion to Text',
        badge: 'AI & Computer Vision',
        image: 'assets/images/sign_language.png',
        description: `
            <p>This project is an AI-powered accessibility solution engineered to bridge communication gaps for the hearing and speech impaired. It leverages Computer Vision and Machine Learning algorithms to process video feeds, detect hand gestures in real-time, and translate them into corresponding text.</p>
            <br>
            <h4>Key Features & Technical Highlights:</h4>
            <ul>
                <li><strong>Gesture Detection:</strong> Uses OpenCV and hand landmark tracking to map spatial coordinates of finger positions.</li>
                <li><strong>Machine Learning Classification:</strong> Trained models to recognize various static and dynamic sign language gestures.</li>
                <li><strong>Real-time Interface:</strong> Displays live camera feed alongside instantaneous text output for smooth interaction.</li>
                <li><strong>High Accuracy:</strong> Optimized feature extraction for robust performance across varying lighting conditions.</li>
            </ul>
            <br>
            <p><strong>Technologies Used:</strong> Python, OpenCV, Computer Vision, Scikit-learn / TensorFlow, NumPy.</p>
        `,
        github: 'https://github.com/harshasrao584-source'
    },
    'music-player': {
        title: 'Interactive Web Music Player Application',
        badge: 'Web Application',
        image: 'assets/images/music_player.png',
        description: `
            <p>A feature-rich, visually captivating web audio application built using pure HTML5, CSS3, and JavaScript. Designed with clean glassmorphism aesthetic, dynamic gradient accents, and seamless interactive controls.</p>
            <br>
            <h4>Key Features & Technical Highlights:</h4>
            <ul>
                <li><strong>Full Playback Control:</strong> Play, pause, skip forward/backward, seek track time, shuffle, and repeat modes.</li>
                <li><strong>Interactive Audio Spectrum Visualizer:</strong> Utilizes the Web Audio API to render real-time visualizer frequencies synchronized with song rhythm.</li>
                <li><strong>Dynamic Playlist Management:</strong> Allows users to switch tracks smoothly with album art updates and track metadata display.</li>
                <li><strong>Fully Responsive Layout:</strong> Flawless experience across mobile devices, tablets, and desktop displays.</li>
            </ul>
            <br>
            <p><strong>Technologies Used:</strong> HTML5, CSS3 Glassmorphism, JavaScript ES6+, Web Audio API.</p>
        `,
        github: 'https://github.com/harshasrao584-source'
    },
    'spam-detection': {
        title: 'AI Spam & Threat Detection System',
        badge: 'Machine Learning & NLP',
        image: 'assets/images/spam_detection.png',
        description: `
            <p>An intelligent security system designed to classify incoming text messages and emails into legitimate (ham) or spam/phishing categories using Natural Language Processing (NLP) techniques and Machine Learning classifiers.</p>
            <br>
            <h4>Key Features & Technical Highlights:</h4>
            <ul>
                <li><strong>Text Preprocessing:</strong> Tokenization, stop-word removal, stemming/lemmatization, and TF-IDF vectorization.</li>
                <li><strong>Classifier Models:</strong> Trained algorithms (Naive Bayes, Logistic Regression, SVM) to maximize precision and recall metrics.</li>
                <li><strong>Cybersecurity Integration:</strong> Designed to prevent phishing attacks, automated bot messages, and malicious payload URLs.</li>
            </ul>
            <br>
            <p><strong>Technologies Used:</strong> Python, Scikit-Learn, NLTK, Pandas, Flask / Streamlit interface.</p>
        `,
        github: 'https://github.com/harshasrao584-source'
    },
    'llm-chat': {
        title: 'ChatGPT-Style Web AI Assistant',
        badge: 'Open Source AI',
        image: 'assets/images/llm_chat.png',
        description: `
            <p>A custom-built full-stack web chat interface integrated with open-source Large Language Models (LLMs). Provides an intuitive user experience similar to ChatGPT for interactive conversational AI.</p>
            <br>
            <h4>Key Features & Technical Highlights:</h4>
            <ul>
                <li><strong>Open-Source LLM Integration:</strong> Connected with open-weight models (e.g. Llama/Mistral) via REST APIs.</li>
                <li><strong>Rich Message Formatting:</strong> Code syntax highlighting, markdown rendering, and copyable code blocks.</li>
                <li><strong>Session History & Custom System Prompts:</strong> Support for multi-turn conversations and role-play instructions.</li>
            </ul>
            <br>
            <p><strong>Technologies Used:</strong> Python, Open Source LLMs, REST APIs, HTML/CSS/JavaScript.</p>
        `,
        github: 'https://github.com/harshasrao584-source'
    }
};

function openProjectModal(projectId) {
    const data = projectData[projectId];
    if (!data) return;

    const modal = document.getElementById('project-modal');
    const content = document.getElementById('modal-content');

    content.innerHTML = `
        <div style="margin-bottom: 1.5rem; text-align: center;">
            <span class="project-badge" style="position: relative; top: 0; right: 0;">${data.badge}</span>
            <h2 style="font-size: 1.8rem; margin-top: 0.8rem;">${data.title}</h2>
        </div>
        <img src="${data.image}" alt="${data.title}" style="width: 100%; height: 260px; object-fit: cover; border-radius: 12px; margin-bottom: 1.5rem;">
        <div class="modal-text-content">
            ${data.description}
        </div>
        <div style="margin-top: 2rem; display: flex; gap: 1rem; justify-content: flex-end;">
            <a href="${data.github}" target="_blank" class="btn btn-primary btn-sm">
                <i class="fa-brands fa-github"></i> View Repository
            </a>
            <button class="btn btn-secondary btn-sm" onclick="closeProjectModal()">Close</button>
        </div>
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
    const modal = document.getElementById('project-modal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function closeProjectModalOnBackdrop(e) {
    if (e.target.id === 'project-modal') {
        closeProjectModal();
    }
}

/* --------------------------------------------------------------------------
   9. RESUME MODAL
   -------------------------------------------------------------------------- */
function openResumeModal() {
    const modal = document.getElementById('resume-modal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeResumeModal() {
    const modal = document.getElementById('resume-modal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function closeResumeModalOnBackdrop(e) {
    if (e.target.id === 'resume-modal') {
        closeResumeModal();
    }
}

/* --------------------------------------------------------------------------
   10. ONE-CLICK COPY & TOAST NOTIFICATIONS
   -------------------------------------------------------------------------- */
function copyToClipboard(text, successMsg) {
    navigator.clipboard.writeText(text).then(() => {
        showToast(successMsg);
    }).catch(err => {
        showToast('Failed to copy');
    });
}

function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fa-solid fa-circle-check"></i> <span>${message}</span>`;

    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(-100%)';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

/* --------------------------------------------------------------------------
   11. CONTACT FORM HANDLING
   -------------------------------------------------------------------------- */
function handleFormSubmit(e) {
    e.preventDefault();

    const nameInput = document.getElementById('form-name');
    const emailInput = document.getElementById('form-email');
    const subjectInput = document.getElementById('form-subject');
    const messageInput = document.getElementById('form-message');

    const name = nameInput ? nameInput.value.trim() : '';
    const email = emailInput ? emailInput.value.trim() : '';
    const subject = subjectInput ? subjectInput.value.trim() : '';
    const message = messageInput ? messageInput.value.trim() : '';

    if (!name || !email || !subject || !message) {
        showToast('Please fill in all required fields.');
        return;
    }

    const submitBtn = document.getElementById('form-submit-btn');
    const originalText = submitBtn ? submitBtn.innerHTML : 'Send Message';

    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<i class="fa-solid fa-circle-notch fa-spin"></i> Preparing Email...`;
    }

    // Construct Mailto URI with prefilled content
    const mailtoSubject = encodeURIComponent(`[Portfolio Inquiry] ${subject}`);
    const mailtoBody = encodeURIComponent(
        `Hi Harsha,\n\n${message}\n\n` +
        `----------------------------------------\n` +
        `Sender Details:\n` +
        `Name: ${name}\n` +
        `Email: ${email}\n` +
        `Sent via Harsha S Rao Portfolio Website`
    );
    const mailtoUrl = `mailto:harshasrao584@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;

    setTimeout(() => {
        window.location.href = mailtoUrl;

        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
        }

        showToast('Opening your mail application to send message...');
        document.getElementById('contact-form').reset();
    }, 600);
}

/* --------------------------------------------------------------------------
   12. BACK TO TOP BUTTON
   -------------------------------------------------------------------------- */
function initBackToTop() {
    const backBtn = document.getElementById('back-to-top-btn');
    if (!backBtn) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backBtn.classList.add('visible');
        } else {
            backBtn.classList.remove('visible');
        }
    });

    backBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

/* --------------------------------------------------------------------------
   13. STAT COUNTER ANIMATION
   -------------------------------------------------------------------------- */
function initNumberCounters() {
    const statNumbers = document.querySelectorAll('.stat-number');
    let animated = false;

    window.addEventListener('scroll', () => {
        const heroSection = document.getElementById('hero');
        if (!heroSection || animated) return;

        const rect = heroSection.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom >= 0) {
            animated = true;
            statNumbers.forEach(stat => {
                const targetStr = stat.getAttribute('data-target');
                const target = parseInt(targetStr, 10);
                if (isNaN(target)) return;

                let count = 0;
                const speed = 50;
                const increment = Math.ceil(target / speed);

                const timer = setInterval(() => {
                    count += increment;
                    if (count >= target) {
                        stat.textContent = targetStr.includes('+') ? `${target}+` : targetStr;
                        clearInterval(timer);
                    } else {
                        stat.textContent = count;
                    }
                }, 40);
            });
        }
    });
}
