// Smooth scrolling for navigation links
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Smooth scrolling for all navigation links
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

// Header background change on scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(26, 35, 49, 0.98)';
    } else {
        header.style.background = 'rgba(26, 35, 49, 0.95)';
    }
});

// Beach details functionality
const beachDetails = {
    utah: {
        title: "Utah Beach",
        description: "The westernmost of the D-Day landing beaches, Utah Beach was assaulted by the U.S. 4th Infantry Division. Despite being landed in the wrong location due to strong currents, the troops found the new position to be less heavily defended. The beach was secured with relatively light casualties.",
        commander: "Brigadier General Theodore Roosevelt Jr.",
        time: "06:30",
        casualties: "197 (lightest of all beaches)"
    },
    omaha: {
        title: "Omaha Beach",
        description: "Known as 'Bloody Omaha', this beach saw the heaviest fighting and highest casualties of D-Day. The 1st and 29th Infantry Divisions faced well-prepared German defenses, rough seas, and strong winds. The beach was eventually secured through extraordinary heroism and sacrifice.",
        commander: "Major General Leonard T. Gerow",
        time: "06:30",
        casualties: "2,400+ (highest of all beaches)"
    },
    gold: {
        title: "Gold Beach",
        description: "Assigned to the British 50th Infantry Division, Gold Beach was located between Omaha and Juno. The troops overcame initial resistance and pushed inland to capture Bayeux, the first French city to be liberated by the Allies.",
        commander: "Major-General Douglas Graham",
        time: "07:25",
        casualties: "413"
    },
    juno: {
        title: "Juno Beach",
        description: "The responsibility of the 3rd Canadian Infantry Division, Juno Beach saw fierce fighting against well-defended positions. Canadian forces showed exceptional courage and made significant inland advances by the end of D-Day.",
        commander: "Major-General Rod Keller",
        time: "07:35",
        casualties: "946"
    },
    sword: {
        title: "Sword Beach",
        description: "The easternmost beach, assaulted by the British 3rd Infantry Division. Sword Beach forces linked up with airborne troops and pushed toward Caen, though the city wouldn't fall until later in the campaign.",
        commander: "Major-General Tom Rennie",
        time: "07:25",
        casualties: "630"
    }
};

// Beach card click handlers
document.querySelectorAll('.beach-card').forEach(card => {
    card.addEventListener('click', () => {
        const beachName = card.dataset.beach;
        const details = beachDetails[beachName];
        const detailsContainer = document.getElementById('beach-details');
        
        // Remove active class from all cards
        document.querySelectorAll('.beach-card').forEach(c => c.classList.remove('active'));
        
        // Add active class to clicked card
        card.classList.add('active');
        
        // Display details
        detailsContainer.innerHTML = `
            <h3>${details.title}</h3>
            <div class="beach-detail-grid">
                <div class="beach-detail-info">
                    <p><strong>Landing Time:</strong> ${details.time}</p>
                    <p><strong>Commander:</strong> ${details.commander}</p>
                    <p><strong>Casualties:</strong> ${details.casualties}</p>
                </div>
            </div>
            <p class="beach-description">${details.description}</p>
        `;
        
        detailsContainer.style.display = 'block';
        
        // Smooth scroll to details
        setTimeout(() => {
            detailsContainer.scrollIntoView({
                behavior: 'smooth',
                block: 'nearest'
            });
        }, 100);
    });
});

// Intersection Observer for timeline animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animationDelay = '0.2s';
            entry.target.style.animationFillMode = 'forwards';
        }
    });
}, observerOptions);

// Observe timeline items
document.querySelectorAll('.timeline-item').forEach((item, index) => {
    item.style.animationDelay = `${index * 0.2}s`;
    timelineObserver.observe(item);
});

// Scroll reveal animation for other sections
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

// Add scroll reveal to various elements
document.querySelectorAll('.stat-item, .hero-card, .beach-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.6s ease';
    revealObserver.observe(el);
});

// Add interactive hover effects for statistics
document.querySelectorAll('.stat-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        const number = this.querySelector('h3');
        const originalNumber = parseInt(number.textContent.replace(/,/g, ''));
        
        // Animate number counting up
        let current = 0;
        const increment = originalNumber / 30;
        const timer = setInterval(() => {
            current += increment;
            if (current >= originalNumber) {
                current = originalNumber;
                clearInterval(timer);
            }
            number.textContent = Math.floor(current).toLocaleString();
        }, 50);
    });
});

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    // Add loading animation
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.opacity = '1';
        document.body.style.transition = 'opacity 0.5s ease';
    }, 100);
    
    // Preload images for better performance
    const imageUrls = [
        'https://unsplash.com/photos/silhouette-of-soldiers-Cju-BkSkM1k',
        'https://unsplash.com/photos/silhouette-of-soldiers-Cju-BkSkM1k'
    ];
    
    imageUrls.forEach(url => {
        const img = new Image();
        img.src = url;
    });
});

// Add CSS for active beach card
const style = document.createElement('style');
style.textContent = `
    .beach-card.active {
        background: rgba(212,175,55,0.2) !important;
        border-color: #d4af37 !important;
        transform: translateY(-8px) !important;
    }
    
    .beach-detail-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1rem;
        margin: 1rem 0;
    }
    
    .beach-detail-info p {
        margin: 0.5rem 0;
        color: #ddd;
    }
    
    .beach-description {
        line-height: 1.6;
        color: #ccc;
        margin-top: 1rem;
    }
`;
document.head.appendChild(style);


