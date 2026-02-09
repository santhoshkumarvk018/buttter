document.addEventListener('DOMContentLoaded', () => {
    const loader = document.querySelector('.loader');
    const mainContent = document.getElementById('main-content');

    // Simulate loading time for elegance
    setTimeout(() => {
        loader.classList.add('fade-out');
        initWelcomeScreen();
    }, 2500);

    function initWelcomeScreen() {
        const welcomeOverlay = document.getElementById('welcome-overlay');
        const runawayBtn = document.getElementById('runaway-btn');
        let moveCount = 0;

        const moveButton = () => {
            const container = document.querySelector('.button-container');
            const containerRect = container.getBoundingClientRect();
            const btnWidth = runawayBtn.offsetWidth;
            const btnHeight = runawayBtn.offsetHeight;

            const maxX = containerRect.width - btnWidth;
            const maxY = containerRect.height - btnHeight;

            const newX = Math.random() * maxX;
            const newY = Math.random() * maxY;

            runawayBtn.style.left = `${newX}px`;
            runawayBtn.style.top = `${newY}px`;
            moveCount++;

            // After 5 moves, let Butter catch it easily or stop moving
            if (moveCount > 8) {
                runawayBtn.innerText = "Okay, you win! ❤️";
                runawayBtn.style.background = "#663399";
            }
        };

        // Move on hover (desktop)
        runawayBtn.addEventListener('mouseenter', () => {
            if (moveCount <= 8) moveButton();
        });

        // Move on touch (mobile)
        runawayBtn.addEventListener('touchstart', (e) => {
            if (moveCount <= 8) {
                e.preventDefault();
                moveButton();
            }
        });

        // Reveal website on click
        runawayBtn.addEventListener('click', () => {
            welcomeOverlay.classList.add('hidden');
            mainContent.classList.remove('hidden');
            document.getElementById('main-nav').classList.remove('hidden-nav');
            initParticles();
            initScrollReveal();
            startCounter();
            initSparkleTrail();
            confettiRain();
            initLoveJar();
            initScratchCards();
            initMusicPlayer();
            initSmoothScroll();
        });
    }

    function initSmoothScroll() {
        document.querySelectorAll('#main-nav a').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const targetId = this.getAttribute('href').substring(1);
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    const offset = 80;
                    const elementPosition = targetElement.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - offset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // Love Note Jar Logic
    function initLoveJar() {
        const jar = document.getElementById('love-jar');
        const notePopup = document.getElementById('note-display');
        const noteText = document.getElementById('note-text');
        const closeBtn = document.getElementById('close-note-btn');

        const messages = [
            "Butter, you make my heart melt! 🕯️",
            "Every second with you is a gift. 🎁",
            "You are the lavender in my world. 💜",
            "My love for you is infinite + 1. 🚀",
            "You are the sweetest part of my day. 🍰",
            "Thank you for being you, Butter! 🕊️"
        ];

        jar.addEventListener('click', () => {
            const randomMsg = messages[Math.floor(Math.random() * messages.length)];
            noteText.innerText = randomMsg;
            notePopup.classList.add('active');
            confettiRain();
        });

        closeBtn.addEventListener('click', () => {
            notePopup.classList.remove('active');
        });
    }

    // Scratch Cards Logic
    function initScratchCards() {
        const canvases = document.querySelectorAll('.scratch-canvas');

        canvases.forEach(canvas => {
            const ctx = canvas.getContext('2d');
            const container = canvas.parentElement;
            canvas.width = container.offsetWidth;
            canvas.height = container.offsetHeight;

            // Fill with silver color
            ctx.fillStyle = '#C0C0C0';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // Add some texture/text to scratch
            ctx.fillStyle = '#999';
            ctx.font = '20px Playfair Display';
            ctx.textAlign = 'center';
            ctx.fillText('Scratch Me!', canvas.width / 2, canvas.height / 2 + 7);

            let isDrawing = false;

            const scratch = (x, y) => {
                ctx.globalCompositeOperation = 'destination-out';
                ctx.beginPath();
                ctx.arc(x, y, 20, 0, Math.PI * 2);
                ctx.fill();
            };

            canvas.addEventListener('mousedown', () => isDrawing = true);
            canvas.addEventListener('mouseup', () => isDrawing = false);
            canvas.addEventListener('mousemove', (e) => {
                if (!isDrawing) return;
                const rect = canvas.getBoundingClientRect();
                scratch(e.clientX - rect.left, e.clientY - rect.top);
            });

            // Touch support
            canvas.addEventListener('touchstart', (e) => {
                isDrawing = true;
                e.preventDefault();
            });
            canvas.addEventListener('touchend', () => isDrawing = false);
            canvas.addEventListener('touchmove', (e) => {
                if (!isDrawing) return;
                const rect = canvas.getBoundingClientRect();
                const touch = e.touches[0];
                scratch(touch.clientX - rect.left, touch.clientY - rect.top);
            });
        });
    }

    // Music Player Logic
    function initMusicPlayer() {
        const musicToggle = document.getElementById('music-toggle');
        const bgMusic = document.getElementById('bg-music');
        let isPlaying = false;

        musicToggle.addEventListener('click', () => {
            if (isPlaying) {
                bgMusic.pause();
                musicToggle.classList.remove('playing');
                musicToggle.innerText = '🎵';
            } else {
                bgMusic.play().catch(e => console.log("Audio play blocked by browser. Butter needs to click first!"));
                musicToggle.classList.add('playing');
                musicToggle.innerText = '⏸️';
            }
            isPlaying = !isPlaying;
        });
    }

    // Initialize Particles.js
    function initParticles() {
        particlesJS('particles-js', {
            "particles": {
                "number": {
                    "value": 40,
                    "density": {
                        "enable": true,
                        "value_area": 800
                    }
                },
                "color": {
                    "value": "#9370DB"
                },
                "shape": {
                    "type": "heart"
                },
                "opacity": {
                    "value": 0.3,
                    "random": true
                },
                "size": {
                    "value": 15,
                    "random": true
                },
                "move": {
                    "enable": true,
                    "speed": 2,
                    "direction": "bottom",
                    "random": true,
                    "straight": false,
                    "out_mode": "out"
                }
            },
            "interactivity": {
                "events": {
                    "onhover": {
                        "enable": true,
                        "mode": "bubble"
                    }
                }
            }
        });
    }

    // Interaction for "Surprise Me"
    const createSurprise = () => {
        // Prevent duplicate buttons
        if (document.querySelector('.surprise-btn')) return;

        const surpriseBtn = document.createElement('button');
        surpriseBtn.className = 'surprise-btn';
        surpriseBtn.innerText = 'Click for a surprise, Butter! ✨';
        document.querySelector('.hero-content').appendChild(surpriseBtn);

        surpriseBtn.addEventListener('click', () => {
            confettiRain();
            surpriseBtn.innerText = 'You are the most precious thing in the world!';
            surpriseBtn.disabled = true;
            surpriseBtn.style.opacity = '0.7';
        });
    };

    function confettiRain() {
        for (let i = 0; i < 50; i++) {
            const heart = document.createElement('div');
            heart.className = 'floating-heart';
            heart.innerHTML = '💜';
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.animationDuration = Math.random() * 2 + 1 + 's';
            heart.style.fontSize = Math.random() * 20 + 20 + 'px';
            document.body.appendChild(heart);

            setTimeout(() => heart.remove(), 3000);
        }
    }

    // Secret Timer Logic
    function startSecretTimer() {
        let timeLeft = 60;
        const timerText = document.getElementById('timer-text');
        const circle = document.querySelector('#countdown-circle circle');
        const surpriseZone = document.getElementById('surprise-reveal');
        const radius = 40;
        const circumference = 2 * Math.PI * radius;

        circle.style.strokeDasharray = circumference;

        const countdown = setInterval(() => {
            timeLeft--;
            timerText.innerText = timeLeft;

            const offset = circumference - (timeLeft / 60) * circumference;
            circle.style.strokeDashoffset = offset;

            if (timeLeft <= 0) {
                clearInterval(countdown);
                document.querySelector('.timer-container').style.display = 'none';
                surpriseZone.classList.add('active');
                confettiRain(); // Reward Butter for waiting!
            }
        }, 1000);
    }

    // Intersection Observer for Scroll Animations
    function initScrollReveal() {
        const observerOptions = {
            threshold: 0.2
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    if (entry.target.classList.contains('hero-content')) {
                        createSurprise();
                    }
                    if (entry.target.id === 'secret-zone') {
                        startSecretTimer();
                        observer.unobserve(entry.target);
                    }
                }
            });
        }, observerOptions);

        document.querySelectorAll('.glass-card, .hero-content, #secret-zone').forEach(el => {
            observer.observe(el);
        });
    }

    // Counter animation
    function startCounter() {
        const counter = document.getElementById('heart-counter');
        const target = 999; // Infinity would be better but let's go with a big number
        let count = 0;

        const updateCounter = () => {
            const increment = Math.ceil(target / 100);
            if (count < target) {
                count += increment;
                if (count > target) count = target;
                counter.innerText = count + '+';
                setTimeout(updateCounter, 30);
            } else {
                counter.innerText = '∞';
                counter.style.transform = 'scale(1.2)';
                counter.style.transition = 'transform 0.5s';
            }
        };

        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                updateCounter();
                observer.disconnect();
            }
        });

        observer.observe(counter);
    }

    // Sparkle Trail Logic
    function initSparkleTrail() {
        document.addEventListener('mousemove', (e) => {
            if (Math.random() > 0.8) {
                createSparkle(e.clientX, e.clientY);
            }
        });
    }

    function createSparkle(x, y) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.left = x + 'px';
        sparkle.style.top = y + 'px';
        sparkle.style.backgroundColor = ['#9370DB', '#E6E6FA', '#FFD700'][Math.floor(Math.random() * 3)];
        document.getElementById('sparkle-container').appendChild(sparkle);
        setTimeout(() => sparkle.remove(), 1000);
    }

    // Global access for Sloth Hug
    window.triggerSlothHug = function (element) {
        confettiRain();
        element.style.transform = 'scale(1.2) rotate(10deg)';
        setTimeout(() => {
            element.style.transform = '';
        }, 500);

        // Add floating hearts around the sloth
        for (let i = 0; i < 5; i++) {
            const rect = element.getBoundingClientRect();
            createSparkle(rect.left + Math.random() * rect.width, rect.top + Math.random() * rect.height);
        }
    };
});
