document.addEventListener('DOMContentLoaded', function() {
    // Language Switcher
    const langBtns = document.querySelectorAll('.lang-btn');
    langBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            langBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            // Here you can add language switching logic
        });
    });

    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    hamburger.addEventListener('click', function() {
        navLinks.classList.toggle('active');
    });

    // Course Filter Tabs
    const tabBtns = document.querySelectorAll('.tab-btn');
    const courseCards = document.querySelectorAll('.course-card');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            tabBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const filter = this.getAttribute('data-tab');
            
            courseCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-level') === filter) {
                    card.classList.remove('hidden');
                    card.style.animation = 'fadeIn 0.5s ease';
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    // Language Card Click
    const langCards = document.querySelectorAll('.lang-card');
    langCards.forEach(card => {
        card.addEventListener('click', function() {
            const lang = this.getAttribute('data-lang');
            // Scroll to courses section
            document.getElementById('courses').scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Quiz/Test System
    const questions = [
        {
            question: "Which word means 'house' in English?",
            answers: ["Car", "House", "Book", "Phone"],
            correct: 1
        },
        {
            question: "Choose the correct translation of 'Salom'",
            answers: ["Goodbye", "Hello", "Thank you", "Please"],
            correct: 1
        },
        {
            question: "What is the past tense of 'go'?",
            answers: ["Goed", "Went", "Gone", "Going"],
            correct: 1
        },
        {
            question: "Which is a color?",
            answers: ["Fast", "Blue", "Run", "Eat"],
            correct: 1
        },
        {
            question: "Complete: 'I ___ a student'",
            answers: ["is", "am", "are", "be"],
            correct: 1
        },
        {
            question: "What does 'Thank you' mean?",
            answers: ["Salom", "Rahmat", "Xayr", "Kechirasiz"],
            correct: 1
        },
        {
            question: "Which is NOT a fruit?",
            answers: ["Apple", "Banana", "Carrot", "Orange"],
            correct: 2
        },
        {
            question: "What is the plural of 'child'?",
            answers: ["Childs", "Childes", "Children", "Childies"],
            correct: 2
        },
        {
            question: "Choose the correct: 'She ___ happy'",
            answers: ["is", "am", "are", "be"],
            correct: 0
        },
        {
            question: "What does 'Goodbye' mean?",
            answers: ["Salom", "Xayr", "Rahmat", "Ha"],
            correct: 1
        }
    ];

    let currentQuestion = 0;
    let score = 0;
    let timeLeft = 300; // 5 minutes
    let timerInterval;

    const questionText = document.getElementById('questionText');
    const answersContainer = document.getElementById('answersContainer');
    const currentQ = document.getElementById('currentQ');
    const progressBar = document.getElementById('progressBar');
    const testResult = document.getElementById('testResult');
    const resultLevel = document.getElementById('resultLevel');
    const resultMessage = document.getElementById('resultMessage');
    const timerText = document.querySelector('.timer-text');

    function loadQuestion() {
        if (currentQuestion >= questions.length) {
            showResult();
            return;
        }

        const q = questions[currentQuestion];
        questionText.textContent = q.question;
        currentQ.textContent = currentQuestion + 1;
        progressBar.style.width = ((currentQuestion + 1) / questions.length * 100) + '%';
        
        answersContainer.innerHTML = '';
        q.answers.forEach((answer, index) => {
            const btn = document.createElement('button');
            btn.className = 'answer-btn';
            btn.textContent = answer;
            btn.addEventListener('click', () => checkAnswer(index));
            answersContainer.appendChild(btn);
        });
    }

    function checkAnswer(selectedIndex) {
        const q = questions[currentQuestion];
        const buttons = answersContainer.querySelectorAll('.answer-btn');
        
        buttons.forEach((btn, index) => {
            btn.disabled = true;
            if (index === q.correct) {
                btn.classList.add('correct');
            } else if (index === selectedIndex && selectedIndex !== q.correct) {
                btn.classList.add('wrong');
            }
        });

        if (selectedIndex === q.correct) {
            score++;
        }

        setTimeout(() => {
            currentQuestion++;
            loadQuestion();
        }, 1000);
    }

    function showResult() {
        clearInterval(timerInterval);
        document.getElementById('questionContainer').style.display = 'none';
        testResult.style.display = 'block';
        
        let level, message;
        if (score >= 9) {
            level = 'C1-C2';
            message = 'Ajoyib! Sizning darajangiz juda yuqori!';
        } else if (score >= 7) {
            level = 'B2';
            message = 'Yaxshi natija! Davom eting!';
        } else if (score >= 5) {
            level = 'B1';
            message = 'O\'rta daraja. Yana bir oz harakat qiling!';
        } else if (score >= 3) {
            level = 'A2';
            message = 'Boshlang\'ich daraja. Ko\'proq mashq qiling!';
        } else {
            level = 'A1';
            message = 'Boshlang\'ich daraja. Boshlang\'ich kursni tavsiya qilamiz.';
        }
        
        resultLevel.textContent = level;
        resultMessage.textContent = message + ` (${score}/${questions.length})`;
    }

    function resetTest() {
        currentQuestion = 0;
        score = 0;
        timeLeft = 300;
        document.getElementById('questionContainer').style.display = 'block';
        testResult.style.display = 'none';
        loadQuestion();
        startTimer();
    }

    function startTimer() {
        clearInterval(timerInterval);
        timerInterval = setInterval(() => {
            timeLeft--;
            const minutes = Math.floor(timeLeft / 60);
            const seconds = timeLeft % 60;
            timerText.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
            
            if (timeLeft <= 0) {
                clearInterval(timerInterval);
                showResult();
            }
        }, 1000);
    }

    // Initialize quiz if test section exists
    if (document.getElementById('testBox')) {
        loadQuestion();
        startTimer();
    }

    // Make resetTest globally accessible
    window.resetTest = resetTest;

    // Scroll Animations
    const slideElements = document.querySelectorAll('.slide-in');
    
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

    slideElements.forEach(element => {
        observer.observe(element);
    });

    // Counter Animation
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                animateCounter(entry.target, target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(number => {
        counterObserver.observe(number);
    });

    function animateCounter(element, target) {
        let current = 0;
        const increment = target / 50;
        const duration = 2000;
        const stepTime = duration / 50;

        const timer = setInterval(function() {
            current += increment;
            if (current >= target) {
                element.textContent = target.toLocaleString();
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current).toLocaleString();
            }
        }, stepTime);
    }

    // Form Submission
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const btn = this.querySelector('.btn');
            const originalText = btn.textContent;
            btn.textContent = 'Yuborildi! ✓';
            btn.style.background = '#27ae60';
            
            setTimeout(function() {
                btn.textContent = originalText;
                btn.style.background = '';
                contactForm.reset();
            }, 3000);
        });
    }

    // Smooth Scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
});