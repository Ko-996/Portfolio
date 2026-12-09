function particles() {
            const container = document.getElementById('particlesBg');
            if (!container) return;
            const particleCount = 60;
            const fragment = document.createDocumentFragment();

            for (let i = 0; i < particleCount; i++) {
                const particle = document.createElement('div');
                particle.classList.add('particle');
                const size = Math.random() * 3.5 + 1.8;
                particle.style.width = size + 'px';
                particle.style.height = size + 'px';
                particle.style.opacity = Math.random() * 0.7 + 0.2;
                particle.style.left = Math.random() * 100 + '%';
                particle.style.animationDuration = Math.random() * 18 + 12 + 's';
                particle.style.animationDelay = Math.random() * 15 + 's';

                fragment.appendChild(particle);
            }
            container.appendChild(fragment);
        };

        // function for the animation reveal on scroll and on page load
function setupReveal(selector, options={}){
    const elements = document.querySelectorAll(selector);
    if(!elements.length) return;

    const observer = new IntersectionObserver((entries) =>{
        entries.forEach((entry) => {
            if (entry.isIntersecting){
                entry.target.classList.add("visible");
                observer.unobserve(entry.target)
            }
        });
    }, {
        threshold: options.threshold ?? 0.12,
        rootMargin: options.rootMargin ?? "0px 0px -40px 0px"
    });

    elements.forEach((el) => observer.observe(el));

    elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if(rect.top < window.innerHeight && rect.bottom > 0){
            el.classList.add("visible")
            observer.unobserve(el);
        }
    });
}

// functions for dmm page

// function for the back to top button
function setupDmmBackToTop(){
    const button = document.querySelector(".dmm-back-to-top");
    if(!button) return;
    const contactSection = document.querySelector("#contact");

    const updateVisibility = () => {
        const isVisible = window.scrollY > window.innerHeight;
        button.classList.toggle("is-visible", isVisible);

        if(!contactSection){
            button.classList.remove("is-before-contact");
            return;
        }

        const contactBounds = contactSection.getBoundingClientRect();
        const isContactVisible = contactBounds.top < window.innerHeight && contactBounds.bottom > 0;
        button.classList.toggle("is-before-contact", isContactVisible);
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility);
}

// function for the carousel
function setupDmmCarousel(){
    const carousel = document.querySelector(".dmm-carousel");
    if(!carousel) return;

    const slides = Array.from(carousel.querySelectorAll(".dmm-carousel-slide"));
    const indicatorsContainer = carousel.querySelector(".dmm-carousel-indicators");
    const indicators = indicatorsContainer ? Array.from(indicatorsContainer.querySelectorAll(".dmm-carousel-indicator")) : [];
    const previousButton = carousel.querySelector('[aria-label="Previous screenshot"]');
    const nextButton = carousel.querySelector('[aria-label="Next screenshot"]');
    const toggleButton = carousel.querySelector(".dmm-carousel-toggle");
    const caption = carousel.querySelector(".dmm-carousel-caption");

    if(slides.length < 2 || !indicatorsContainer || !previousButton || !nextButton || !toggleButton || !caption) return;

    indicators.slice(slides.length).forEach(indicator => indicator.remove());
    indicators.length = Math.min(indicators.length, slides.length);
    for(let index = indicators.length; index < slides.length; index++){
        const indicator = document.createElement("button");
        indicator.className = "dmm-carousel-indicator";
        indicator.type = "button";
        indicatorsContainer.appendChild(indicator);
        indicators.push(indicator);
    }

    indicators.forEach((indicator, index) => {
        indicator.setAttribute("aria-label", `Show screenshot ${index + 1} of ${slides.length}`);
        indicator.setAttribute("aria-controls", "dmm-carousel-stage");
        indicator.setAttribute("aria-current", "false");
    });

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let activeIndex = slides.findIndex(slide => slide.classList.contains("is-active"));
    let isPaused = prefersReducedMotion;
    let isHovered = false;
    let hasFocus = false;
    let timer = null;

    if(activeIndex < 0) activeIndex = 0;
    if(prefersReducedMotion) toggleButton.hidden = true;

    const stopRotation = () => {
        if(timer !== null){
            window.clearInterval(timer);
            timer = null;
        }
    };

    const showSlide = (index) => {
        activeIndex = (index + slides.length) % slides.length;

        slides.forEach((slide, slideIndex) => {
            const isActive = slideIndex === activeIndex;
            slide.classList.toggle("is-active", isActive);
            slide.setAttribute("aria-hidden", String(!isActive));
            slide.setAttribute("aria-label", `${slideIndex + 1} of ${slides.length}`);
        });

        indicators.forEach((indicator, slideIndex) => {
            const isActive = slideIndex === activeIndex;
            indicator.classList.toggle("is-active", isActive);
            indicator.setAttribute("aria-current", String(isActive));
        });

        caption.textContent = slides[activeIndex].dataset.caption || "";
    };

    const syncRotation = () => {
        stopRotation();
        if(!isPaused && !isHovered && !hasFocus && !document.hidden && !prefersReducedMotion){
            timer = window.setInterval(() => showSlide(activeIndex + 1), 5000);
        }
    };

    previousButton.addEventListener("click", () => {
        showSlide(activeIndex - 1);
        syncRotation();
    });

    nextButton.addEventListener("click", () => {
        showSlide(activeIndex + 1);
        syncRotation();
    });

    indicators.forEach((indicator, index) => {
        indicator.addEventListener("click", () => {
            showSlide(index);
            syncRotation();
        });
    });

    toggleButton.addEventListener("click", () => {
        isPaused = !isPaused;
        toggleButton.classList.toggle("is-paused", isPaused);
        toggleButton.setAttribute("aria-pressed", String(isPaused));
        toggleButton.setAttribute("aria-label", isPaused ? "Resume automatic slide rotation" : "Pause automatic slide rotation");
        syncRotation();
    });

    carousel.addEventListener("pointerenter", () => {
        isHovered = true;
        syncRotation();
    });

    carousel.addEventListener("pointerleave", () => {
        isHovered = false;
        syncRotation();
    });

    carousel.addEventListener("focusin", () => {
        hasFocus = true;
        syncRotation();
    });

    carousel.addEventListener("focusout", event => {
        if(!carousel.contains(event.relatedTarget)){
            hasFocus = false;
            syncRotation();
        }
    });

    document.addEventListener("visibilitychange", syncRotation);
    showSlide(activeIndex);
    syncRotation();
}

window.addEventListener("DOMContentLoaded", () => {
setupReveal(".reveal",{ threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
setupReveal(".reveal-left");
setupReveal(".reveal-right");
particles();
setupDmmBackToTop();
setupDmmCarousel();
});

