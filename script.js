document.addEventListener('DOMContentLoaded', () => {
    
    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    if (navbar && !navbar.classList.contains('scrolled')) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // Mouse Following Cursor Effect
    let mouseX = 0;
    let mouseY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        // Create particles occasionally
        if (Math.random() > 0.7) {
            createCursorParticle(mouseX, mouseY);
        }
    });

    function createCursorParticle(x, y) {
        const container = document.querySelector('.cursor-follow-container');
        if (!container) return;

        const particle = document.createElement('div');
        const sizes = ['small', 'medium', 'large'];
        const size = sizes[Math.floor(Math.random() * sizes.length)];
        
        particle.className = `cursor-particle ${size}`;
        
        // Random offset for more natural spread
        const offsetX = (Math.random() - 0.5) * 40;
        const offsetY = (Math.random() - 0.5) * 40;
        
        const angle = Math.random() * Math.PI * 2;
        const distance = 50 + Math.random() * 100;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;
        
        particle.style.left = (x + offsetX) + 'px';
        particle.style.top = (y + offsetY) + 'px';
        particle.style.setProperty('--tx', tx + 'px');
        particle.style.setProperty('--ty', ty + 'px');
        
        container.appendChild(particle);
        
        // Remove particle after animation
        setTimeout(() => particle.remove(), 2500);
    }

    // Intersection Observer for fade-up animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: unobserve if you only want it to animate once
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-up, .text-reveal');
    fadeElements.forEach(el => observer.observe(el));


    // Member Filtering Logic (for members.html)
    const filterBtns = document.querySelectorAll('.filter-btn');
    const memberCards = document.querySelectorAll('.member-card');

    if (filterBtns.length > 0 && memberCards.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all buttons
                filterBtns.forEach(b => b.classList.remove('active'));
                // Add active class to clicked button
                btn.classList.add('active');

                const filterValue = btn.getAttribute('data-filter');

                memberCards.forEach(card => {
                    if (filterValue === 'all' || card.classList.contains(filterValue)) {
                        card.style.display = 'flex';
                        // Add a small animation effect when showing
                        card.style.animation = 'fadeIn 0.5s ease forwards';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }

    // Video Player Logic
    const videoOverlay = document.getElementById('video-overlay');
    const musicVideo = document.getElementById('music-video');
    
    if (videoOverlay && musicVideo) {
        videoOverlay.addEventListener('click', () => {
            videoOverlay.style.display = 'none';
            musicVideo.style.display = 'block';
            musicVideo.play();
        });
    }

    // Portfolio Preview Toggle
    document.querySelectorAll('.see-more-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const preview = btn.previousElementSibling;
            if (preview && preview.classList.contains('portfolio-preview')) {
                preview.classList.toggle('expanded');
                btn.textContent = preview.classList.contains('expanded') 
                    ? 'ซ่อนรายละเอียด' 
                    : 'ดูรายละเอียดเพิ่มเติม';
            }
        });
    });

    // Close modal when clicking outside
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('member-modal')) {
            closeMemberDetail();
        }
    });
});

// Member Detail Modal Functions
function openMemberDetail(event) {
    const card = event.currentTarget;
    const role = card.querySelector('.member-role')?.textContent || 'ไม่ระบุ';
    const name = card.querySelector('.member-name')?.textContent || 'ไม่ระบุชื่อ';
    const classInfo = card.querySelector('.member-class')?.textContent || 'ไม่ระบุ';
    const portfolioList = card.querySelector('.portfolio-list')?.cloneNode(true);
    
    // Create modal if not exists
    let modal = document.getElementById('member-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'member-modal';
        modal.className = 'member-modal';
        document.body.appendChild(modal);
    }

    // Populate modal
    modal.innerHTML = `
        <div class="member-modal-content">
            <button class="member-modal-close" onclick="closeMemberDetail()">×</button>
            <div class="member-modal-header">
                <div class="member-modal-image"></div>
                <div class="member-modal-info">
                    <h2>${name}</h2>
                    <span class="member-role">${role}</span>
                    <p class="member-class">${classInfo}</p>
                </div>
            </div>
            <div class="member-modal-portfolio">
                <h3>ผลงานที่ผ่านมา</h3>
                <div id="modal-portfolio-list"></div>
            </div>
        </div>
    `;

    // Add portfolio items
    const portfolioContainer = modal.querySelector('#modal-portfolio-list');
    if (portfolioList && portfolioList.children.length > 0) {
        portfolioContainer.appendChild(portfolioList);
    } else {
        portfolioContainer.innerHTML = '<p style="color: var(--color-text-light);">ไม่มีผลงานที่ระบุ</p>';
    }

    modal.classList.add('active');
}

function closeMemberDetail() {
    const modal = document.getElementById('member-modal');
    if (modal) {
        modal.classList.remove('active');
    }
}

// Add keyframes dynamically for the filtering fade in
const style = document.createElement('style');
style.innerHTML = `
@keyframes fadeIn {
    from { opacity: 0; transform: scale(0.95); }
    to { opacity: 1; transform: scale(1); }
}
`;
document.head.appendChild(style);
