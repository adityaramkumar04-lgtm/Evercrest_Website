document.addEventListener('DOMContentLoaded', () => {
    // --- Responsive Navbar Toggle ---
    const burger = document.querySelector('.burger');
    const navLinks = document.querySelector('.nav-links');
    
    if (burger && navLinks) {
        burger.addEventListener('click', () => {
            burger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        // Close menu on link click
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                burger.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }

    // --- Dynamic Header Scroll Effect ---
    const nav = document.querySelector('nav');
    if (nav) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }
        });
    }

    // --- Smooth Scrolling for Hash Links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- Card Hover Glow (Mouse Tracking) ---
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    // --- Scroll Reveal Animation ---
    const revealElements = document.querySelectorAll('.card, .hero h1, .hero p, .hero .btn, .section-title, .metrics-panel, .timeline-item');
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0) scale(1)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => {
        el.style.opacity = 0;
        el.style.transform = 'translateY(30px) scale(0.98)';
        el.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        observer.observe(el);
    });

    // --- Interactive Accordion (FAQs) ---
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            item.classList.toggle('active');
            
            // Close other items
            const siblingItems = item.parentElement.querySelectorAll('.accordion-item');
            siblingItems.forEach(sibling => {
                if (sibling !== item) {
                    sibling.classList.remove('active');
                }
            });
        });
    });

    // --- Dynamic Page-Specific Logic ---

    // 1. Members Page Filters
    const tabButtons = document.querySelectorAll('.tab-btn');
    const filterCards = document.querySelectorAll('.grid-3 > .card');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            tabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            filterCards.forEach(card => {
                if (filterValue === 'all') {
                    card.style.display = 'flex';
                } else {
                    const categories = card.getAttribute('data-category') || '';
                    if (categories.includes(filterValue)) {
                        card.style.display = 'flex';
                    } else {
                        card.style.display = 'none';
                    }
                }
            });
        });
    });

    // 2. Search Filters (Launcher / News / Members)
    const searchInput = document.querySelector('.search-bar input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();
            const activeTab = document.querySelector('.tab-btn.active')?.getAttribute('data-filter') || 'all';

            filterCards.forEach(card => {
                const title = card.querySelector('h3')?.textContent.toLowerCase() || '';
                const desc = card.querySelector('p')?.textContent.toLowerCase() || '';
                const categories = card.getAttribute('data-category') || '';
                
                const matchesSearch = title.includes(query) || desc.includes(query);
                const matchesTab = activeTab === 'all' || categories.includes(activeTab);

                if (matchesSearch && matchesTab) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }

    // 3. Pricing Tier Switch (membership.html)
    const priceToggle = document.getElementById('priceToggleInput');
    if (priceToggle) {
        const basicPrice = document.querySelector('.basic-price');
        const proPrice = document.querySelector('.pro-price');
        const premiumPrice = document.querySelector('.premium-price');
        const periods = document.querySelectorAll('.price-period');

        priceToggle.addEventListener('change', () => {
            const isYearly = priceToggle.checked;
            if (isYearly) {
                if (basicPrice) basicPrice.textContent = 'Free';
                if (proPrice) proPrice.innerHTML = '$79<span class="price-period">/yr</span>';
                if (premiumPrice) premiumPrice.innerHTML = '$169<span class="price-period">/yr</span>';
            } else {
                if (basicPrice) basicPrice.textContent = 'Free';
                if (proPrice) proPrice.innerHTML = '$9<span class="price-period">/mo</span>';
                if (premiumPrice) premiumPrice.innerHTML = '$19<span class="price-period">/mo</span>';
            }
        });
    }

    // --- Modal System Management ---
    const modals = document.querySelectorAll('.modal-overlay');
    const closeButtons = document.querySelectorAll('.modal-close');

    const openModal = (modalId) => {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
            if (modalId === 'gameModal') {
                initGame();
            }
        }
    };

    const closeModal = (modal) => {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
        if (modal.id === 'gameModal') {
            stopGame();
        }
    };

    closeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            closeModal(btn.closest('.modal-overlay'));
        });
    });

    modals.forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal(modal);
            }
        });
    });

    // Attach click events for triggering modals
    // Careers Apply button
    const applyBtn = document.getElementById('btnApplyTeam');
    if (applyBtn) {
        applyBtn.addEventListener('click', (e) => {
            e.preventDefault();
            openModal('applyModal');
        });
    }

    // Membership Checkout buttons
    const upgradeButtons = document.querySelectorAll('.upgrade-trigger');
    const checkoutPlanName = document.getElementById('checkoutPlanName');
    const checkoutPrice = document.getElementById('checkoutPrice');

    upgradeButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const plan = btn.getAttribute('data-plan') || 'Pro';
            const price = btn.getAttribute('data-price') || '$9/mo';
            if (checkoutPlanName) checkoutPlanName.textContent = plan;
            if (checkoutPrice) checkoutPrice.textContent = price;
            openModal('checkoutModal');
        });
    });

    // Newsletter Subscribe success trigger
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = newsletterForm.querySelector('input[type="email"]');
            if (emailInput && emailInput.value) {
                openModal('newsletterSuccessModal');
                emailInput.value = '';
            }
        });
    }

    // Careers Form Submit success
    const careerForm = document.getElementById('careerForm');
    if (careerForm) {
        careerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            closeModal(document.getElementById('applyModal'));
            setTimeout(() => {
                alert('Application submitted successfully! Our team will review your portfolio.');
            }, 300);
        });
    }

    // Mock Checkout Complete
    const mockCheckoutForm = document.getElementById('mockCheckoutForm');
    if (mockCheckoutForm) {
        mockCheckoutForm.addEventListener('submit', (e) => {
            e.preventDefault();
            closeModal(document.getElementById('checkoutModal'));
            setTimeout(() => {
                alert('Payment authorized successfully! Welcome to EVERCREST premium benefits.');
            }, 300);
        });
    }

    // Contact Form submission success
    const contactForm = document.getElementById('mainContactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            openModal('contactSuccessModal');
            contactForm.reset();
        });
    }

    // Launch game action in launcher lists
    const playArcadeButtons = document.querySelectorAll('.play-arcade-btn');
    playArcadeButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            openModal('gameModal');
        });
    });

    // --- Embedded Retro Arcade Game (Snake) Logic ---
    let canvas, ctx;
    let gameInterval = null;
    let snake = [];
    let food = {};
    let dx = 20;
    let dy = 0;
    let score = 0;
    let gridScale = 20;
    let isGameOver = false;

    function initGame() {
        canvas = document.getElementById('gameCanvas');
        if (!canvas) return;
        ctx = canvas.getContext('2d');
        snake = [
            { x: 160, y: 200 },
            { x: 140, y: 200 },
            { x: 120, y: 200 }
        ];
        dx = gridScale;
        dy = 0;
        score = 0;
        isGameOver = false;
        updateScoreDisplay();
        generateFood();
        
        // Listen to controls
        document.addEventListener('keydown', handleKeyControls);
        
        // Clear old interval
        if (gameInterval) clearInterval(gameInterval);
        gameInterval = setInterval(gameLoop, 120);
    }

    function stopGame() {
        if (gameInterval) clearInterval(gameInterval);
        document.removeEventListener('keydown', handleKeyControls);
    }

    function gameLoop() {
        if (isGameOver) {
            drawGameOver();
            return;
        }
        clearCanvas();
        moveSnake();
        checkCollision();
        drawFood();
        drawSnake();
    }

    function clearCanvas() {
        ctx.fillStyle = '#080816';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Grid lines (subtle)
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.02)';
        ctx.lineWidth = 1;
        for (let i = 0; i < canvas.width; i += gridScale) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i, canvas.height);
            ctx.stroke();
            
            ctx.beginPath();
            ctx.moveTo(0, i);
            ctx.lineTo(canvas.width, i);
            ctx.stroke();
        }
    }

    function drawSnake() {
        snake.forEach((part, index) => {
            // Head is bright indigo, tail is cyan gradient
            if (index === 0) {
                ctx.fillStyle = '#6366f1';
                ctx.shadowColor = '#6366f1';
                ctx.shadowBlur = 10;
            } else {
                ctx.fillStyle = '#06b6d4';
                ctx.shadowBlur = 0;
            }
            
            ctx.fillRect(part.x + 1, part.y + 1, gridScale - 2, gridScale - 2);
        });
        ctx.shadowBlur = 0; // Reset shadow
    }

    function moveSnake() {
        const head = { x: snake[0].x + dx, y: snake[0].y + dy };
        snake.unshift(head);
        
        // Check if snake ate food
        if (head.x === food.x && head.y === food.y) {
            score += 10;
            updateScoreDisplay();
            generateFood();
        } else {
            snake.pop();
        }
    }

    function handleKeyControls(e) {
        const LEFT_KEY = 37;
        const UP_KEY = 38;
        const RIGHT_KEY = 39;
        const DOWN_KEY = 40;

        const goingUp = dy === -gridScale;
        const goingDown = dy === gridScale;
        const goingRight = dx === gridScale;
        const goingLeft = dx === -gridScale;

        if (e.keyCode === LEFT_KEY && !goingRight) {
            dx = -gridScale;
            dy = 0;
        }
        if (e.keyCode === UP_KEY && !goingDown) {
            dx = 0;
            dy = -gridScale;
        }
        if (e.keyCode === RIGHT_KEY && !goingLeft) {
            dx = gridScale;
            dy = 0;
        }
        if (e.keyCode === DOWN_KEY && !goingUp) {
            dx = 0;
            dy = gridScale;
        }
    }

    function generateFood() {
        const maxX = canvas.width / gridScale;
        const maxY = canvas.height / gridScale;
        food.x = Math.floor(Math.random() * maxX) * gridScale;
        food.y = Math.floor(Math.random() * maxY) * gridScale;

        // Check food is not on snake
        snake.forEach(part => {
            const hasEaten = part.x === food.x && part.y === food.y;
            if (hasEaten) generateFood();
        });
    }

    function drawFood() {
        ctx.fillStyle = '#a855f7';
        ctx.shadowColor = '#a855f7';
        ctx.shadowBlur = 12;
        ctx.fillRect(food.x + 2, food.y + 2, gridScale - 4, gridScale - 4);
        ctx.shadowBlur = 0;
    }

    function checkCollision() {
        const head = snake[0];

        // Wall collisions
        if (head.x < 0 || head.x >= canvas.width || head.y < 0 || head.y >= canvas.height) {
            isGameOver = true;
        }

        // Self collisions
        for (let i = 4; i < snake.length; i++) {
            if (head.x === snake[i].x && head.y === snake[i].y) {
                isGameOver = true;
            }
        }
    }

    function drawGameOver() {
        ctx.fillStyle = 'rgba(5, 5, 15, 0.85)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.font = 'bold 24px "Outfit", sans-serif';
        ctx.fillStyle = '#fff';
        ctx.textAlign = 'center';
        ctx.fillText('ARCADE GAME OVER', canvas.width / 2, canvas.height / 2 - 20);
        
        ctx.font = '14px "Inter", sans-serif';
        ctx.fillStyle = varColorTextMuted();
        ctx.fillText(`Final Score: ${score}`, canvas.width / 2, canvas.height / 2 + 10);
        
        ctx.font = 'bold 12px "Outfit", sans-serif';
        ctx.fillStyle = '#06b6d4';
        ctx.fillText('CLICK RESTAGE TO RESTART', canvas.width / 2, canvas.height / 2 + 45);
    }

    function updateScoreDisplay() {
        const scoreDisplay = document.getElementById('gameScoreVal');
        if (scoreDisplay) scoreDisplay.textContent = score;
    }

    const btnRestartGame = document.getElementById('btnRestartGame');
    if (btnRestartGame) {
        btnRestartGame.addEventListener('click', () => {
            initGame();
        });
    }

    function varColorTextMuted() {
        return getComputedStyle(document.documentElement).getPropertyValue('--text-muted').trim() || '#9ca3af';
    }
});
