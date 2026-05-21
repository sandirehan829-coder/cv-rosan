// Navbar Scroll Effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle
const mobileMenu = document.querySelector('.mobile-menu');
const navLinks = document.querySelector('.nav-links');

if (mobileMenu) {
    mobileMenu.addEventListener('click', function() {
        navLinks.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Scroll Reveal Animation
const scrollReveal = () => {
    const elements = document.querySelectorAll('.scroll-reveal');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementTop < windowHeight - 100) {
            element.classList.add('active');
        }
    });
};

window.addEventListener('scroll', scrollReveal);
window.addEventListener('load', scrollReveal);

// Smooth Scroll for anchor links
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

// Form Submission Handler
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const nama = this.querySelector('input[name="nama"]').value;
        const email = this.querySelector('input[name="email"]').value;
        const hp = this.querySelector('input[name="hp"]').value;
        const pesan = this.querySelector('textarea[name="pesan"]').value;
        
        // Simple validation
        if (!nama || !email || !hp || !pesan) {
            alert('Mohon lengkapi semua field yang diperlukan!');
            return;
        }
        
        // Simulate form submission
        alert(`Terima kasih ${nama}! Pesan Anda telah terkirim. Kami akan segera menghubungi Anda.`);
        this.reset();
    });
}

// Floating WhatsApp Click
const floatWhatsapp = document.querySelector('.float-whatsapp');
if (floatWhatsapp) {
    floatWhatsapp.addEventListener('click', function() {
        window.open('https://wa.me/6282221162334?text=Halo%20CV.%20Rosan%20Mulia,%20saya%20tertarik%20dengan%20produk%20Anda', '_blank');
    });
}

// Product Card Hover Effect
document.querySelectorAll('.product-card, .category-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Active Navigation Link
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(link => {
    if (link.getAttribute('href') === currentPage) {
        link.classList.add('active');
    }
});

// Lazy Loading Images (Optional enhancement)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

console.log('CV. ROSAN MULIA INDONESIA - Website Loaded Successfully');

/* ========================================
   HERO SLIDER FUNCTIONALITY
   ======================================== */

document.addEventListener('DOMContentLoaded', function() {
    const sliderContainer = document.getElementById('sliderContainer');
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const dotsContainer = document.getElementById('sliderDots');
    
    if (!sliderContainer || slides.length === 0) return;
    
    let currentSlide = 0;
    const totalSlides = slides.length;
    const autoPlayInterval = 8000; // 8 detik (bisa diubah 7000-10000)
    let autoPlayTimer;
    let progressInterval;

    // Create Dots
    slides.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.className = 'slider-dot' + (index === 0 ? ' active' : '');
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll('.slider-dot');

    // Update Slider Position
    function updateSlider() {
        sliderContainer.style.transform = `translateX(-${currentSlide * 100}%)`;
        
        // Update dots
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentSlide);
        });
    }

    // Next Slide
    function nextSlide() {
        currentSlide++;
        if (currentSlide >= totalSlides) {
            currentSlide = 0;
        }
        updateSlider();
    }

    // Previous Slide
    function prevSlide() {
        currentSlide--;
        if (currentSlide < 0) {
            currentSlide = totalSlides - 1;
        }
        updateSlider();
    }

    // Go to Specific Slide
    function goToSlide(index) {
        currentSlide = index;
        updateSlider();
        resetAutoPlay();
    }

    // Auto Play
    function startAutoPlay() {
        if (autoPlayTimer) clearTimeout(autoPlayTimer);
        autoPlayTimer = setTimeout(() => {
            nextSlide();
        }, autoPlayInterval);
    }

    function resetAutoPlay() {
        if (autoPlayTimer) clearTimeout(autoPlayTimer);
        startAutoPlay();
    }

    // Pause on Hover
    const heroSlider = document.getElementById('heroSlider');
    heroSlider.addEventListener('mouseenter', () => {
        if (autoPlayTimer) clearTimeout(autoPlayTimer);
    });

    heroSlider.addEventListener('mouseleave', () => {
        startAutoPlay();
    });

    // Event Listeners
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            prevSlide();
            resetAutoPlay();
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
            resetAutoPlay();
        });
    }

    // Keyboard Navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            prevSlide();
            resetAutoPlay();
        }
        if (e.key === 'ArrowRight') {
            nextSlide();
            resetAutoPlay();
        }
    });

    // Touch/Swipe Support
    let touchStartX = 0;
    let touchEndX = 0;

    heroSlider.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });

    heroSlider.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        if (touchEndX < touchStartX - 50) {
            nextSlide();
            resetAutoPlay();
        }
        if (touchEndX > touchStartX + 50) {
            prevSlide();
            resetAutoPlay();
        }
    });

    // Initialize
    startAutoPlay();
});