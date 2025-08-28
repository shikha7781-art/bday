document.addEventListener('DOMContentLoaded', function() {
    lucide.createIcons();
    
    // Add scroll animations
    observeElements();
    
    // Add parallax effect to hero
    addParallaxEffect();
});

// Smooth scrolling to sections
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Memory card interactions
let selectedMemory = null;

function toggleMemory(memoryId) {
    const allCards = document.querySelectorAll('.memory-card');
    
    if (selectedMemory === memoryId) {
        // Deselect current memory
        allCards.forEach(card => card.classList.remove('selected'));
        selectedMemory = null;
    } else {
        // Select new memory
        allCards.forEach(card => card.classList.remove('selected'));
        allCards[memoryId - 1].classList.add('selected');
        selectedMemory = memoryId;
        
        // Add some visual feedback
        showMemoryMessage(memoryId);
    }
}

function showMemoryMessage(memoryId) {
    const messages = {
        1: "Remember that magical first date? My heart hasn't stopped racing since! 💕",
        2: "Every adventure with you feels like a dream come true! 🌟",
        3: "Those cozy nights are my favorite - just you, me, and endless love! 🏠",
        4: "Celebrating with you makes every moment special! 🎉"
    };
    
    // Create a temporary message
    const message = document.createElement('div');
    message.className = 'memory-message';
    message.textContent = messages[memoryId];
    message.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: var(--gradient-card);
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: var(--shadow-romantic);
        z-index: 1000;
        font-size: 1.1rem;
        color: var(--foreground);
        text-align: center;
        max-width: 400px;
        animation: messageAppear 0.3s ease-out;
    `;
    
    document.body.appendChild(message);
    
    // Remove after 3 seconds
    setTimeout(() => {
        message.style.animation = 'messageFadeOut 0.3s ease-out';
        setTimeout(() => {
            document.body.removeChild(message);
        }, 300);
    }, 3000);
}

// Love message modal
function showLoveMessage() {
    const modal = document.getElementById('loveModal');
    modal.style.display = 'block';
    
    // Add sparkle effect
    createSparkles();
}

function closeLoveMessage() {
    const modal = document.getElementById('loveModal');
    modal.style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('loveModal');
    if (event.target === modal) {
        closeLoveMessage();
    }
}

// Create sparkle animation
function createSparkles() {
    const sparkleContainer = document.createElement('div');
    sparkleContainer.className = 'sparkles';
    sparkleContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 1001;
    `;
    
    document.body.appendChild(sparkleContainer);
    
    // Create multiple sparkles
    for (let i = 0; i < 20; i++) {
        setTimeout(() => createSparkle(sparkleContainer), i * 100);
    }
    
    // Remove sparkles after animation
    setTimeout(() => {
        document.body.removeChild(sparkleContainer);
    }, 3000);
}

function createSparkle(container) {
    const sparkle = document.createElement('div');
    sparkle.textContent = '✨';
    sparkle.style.cssText = `
        position: absolute;
        font-size: ${Math.random() * 20 + 15}px;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        animation: sparkleFloat 2s ease-out forwards;
        pointer-events: none;
    `;
    
    container.appendChild(sparkle);
    
    setTimeout(() => {
        if (container.contains(sparkle)) {
            container.removeChild(sparkle);
        }
    }, 2000);
}

// Intersection Observer for scroll animations
function observeElements() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // Observe all sections
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        observer.observe(section);
    });
    
    // Observe cards
    const cards = document.querySelectorAll('.memory-card, .reason-card');
    cards.forEach(card => {
        observer.observe(card);
    });
}

// Parallax effect for hero background
function addParallaxEffect() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallax = document.querySelector('.hero-background');
        if (parallax) {
            const speed = scrolled * 0.5;
            parallax.style.transform = `translateY(${speed}px)`;
        }
    });
}

// Add CSS animations dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes messageAppear {
        from {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.8);
        }
        to {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
        }
    }
    
    @keyframes messageFadeOut {
        from {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
        }
        to {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.8);
        }
    }
    
    @keyframes sparkleFloat {
        0% {
            opacity: 0;
            transform: translateY(0) rotate(0deg);
        }
        10% {
            opacity: 1;
        }
        90% {
            opacity: 1;
        }
        100% {
            opacity: 0;
            transform: translateY(-100px) rotate(180deg);
        }
    }
    
    .memory-card.selected {
        transform: translateY(-10px) scale(1.02);
        box-shadow: 0 25px 70px -15px hsl(345, 75%, 60%, 0.4);
    }
    
    .animate-in {
        animation: fadeInUp 0.8s ease-out forwards;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    section {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.8s ease-out;
    }
    
    section.animate-in {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(style);

// Add floating hearts effect
function createFloatingHearts() {
    const heart = document.createElement('div');
    heart.innerHTML = '💖';
    heart.style.cssText = `
        position: fixed;
        font-size: 20px;
        left: ${Math.random() * 100}%;
        top: 100%;
        pointer-events: none;
        z-index: 1000;
        animation: floatUp 4s linear forwards;
    `;
    
    document.body.appendChild(heart);
    
    setTimeout(() => {
        if (document.body.contains(heart)) {
            document.body.removeChild(heart);
        }
    }, 4000);
}

// Add floating hearts periodically
setInterval(createFloatingHearts, 5000);

// Add heart floating animation
const heartStyle = document.createElement('style');
heartStyle.textContent = `
    @keyframes floatUp {
        0% {
            opacity: 0;
            transform: translateY(0) rotate(0deg);
        }
        10% {
            opacity: 1;
        }
        90% {
            opacity: 1;
        }
        100% {
            opacity: 0;
            transform: translateY(-100vh) rotate(360deg);
        }
    }
`;
document.head.appendChild(heartStyle);