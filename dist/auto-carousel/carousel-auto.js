var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { LitElement, html, css } from 'lit';
import { customElement, property, state, query } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { styleMap } from 'lit/directives/style-map.js';
let AutoCarousel = class AutoCarousel extends LitElement {
    constructor() {
        super(...arguments);
        this.config = {
            duration: 4000,
            autoplay: true,
            infinite: true,
            showDots: true,
            showArrows: true,
            showProgress: true,
            showPlayPause: true,
            pauseOnHover: true,
            pauseOnFocus: true,
            height: '400px',
            theme: 'default'
        };
        this.slides = [];
        this.currentIndex = 0;
        this.isTransitioning = false;
        this.isPlaying = true;
        this.touchStartX = 0;
        this.touchEndX = 0;
        this.isLoading = false;
        this.error = null;
        this.autoPlayInterval = null;
        this.goToNext = () => {
            if (this.isTransitioning)
                return;
            let nextIndex;
            if (this.config.infinite) {
                nextIndex = (this.currentIndex + 1) % this.slides.length;
            }
            else {
                nextIndex = this.currentIndex < this.slides.length - 1 ?
                    this.currentIndex + 1 : this.currentIndex;
            }
            this.goToSlide(nextIndex);
        };
        this.goToPrev = () => {
            if (this.isTransitioning)
                return;
            let prevIndex;
            if (this.config.infinite) {
                prevIndex = (this.currentIndex - 1 + this.slides.length) % this.slides.length;
            }
            else {
                prevIndex = this.currentIndex > 0 ? this.currentIndex - 1 : this.currentIndex;
            }
            this.goToSlide(prevIndex);
        };
        // Auto-play methods
        this.toggleAutoPlay = () => {
            if (this.isPlaying) {
                this.stopAutoPlay();
            }
            else {
                this.startAutoPlay();
            }
            this.isPlaying = !this.isPlaying;
            const status = this.isPlaying ? 'Otomatik oynatma başlatıldı' : 'Otomatik oynatma durduruldu';
            setTimeout(() => {
                if (this.announcements) {
                    this.announcements.textContent = status;
                }
            }, 100);
        };
        this.pauseAutoPlay = () => {
            if (this.autoPlayInterval !== null && this.isPlaying) {
                clearInterval(this.autoPlayInterval);
                this.autoPlayInterval = null;
            }
        };
        this.resumeAutoPlay = () => {
            if (this.isPlaying && this.config.autoplay && this.autoPlayInterval === null) {
                this.startAutoPlay();
            }
        };
        // Event handlers
        this.handleKeyDown = (e) => {
            const handledKeys = ['ArrowLeft', 'ArrowRight', 'Home', 'End', ' '];
            if (handledKeys.includes(e.key)) {
                e.preventDefault();
            }
            switch (e.key) {
                case 'ArrowLeft':
                    this.goToPrev();
                    break;
                case 'ArrowRight':
                    this.goToNext();
                    break;
                case 'Home':
                    this.goToSlide(0);
                    break;
                case 'End':
                    this.goToSlide(this.slides.length - 1);
                    break;
                case ' ':
                    this.toggleAutoPlay();
                    break;
            }
        };
        this.handleTouchStart = (e) => {
            this.touchStartX = e.touches[0]?.clientX || 0;
            this.pauseAutoPlay();
        };
        this.handleTouchMove = (e) => {
            this.touchEndX = e.touches[0]?.clientX || 0;
        };
        this.handleTouchEnd = () => {
            if (!this.touchStartX || !this.touchEndX)
                return;
            const distance = this.touchStartX - this.touchEndX;
            const minSwipeDistance = 50;
            if (Math.abs(distance) > minSwipeDistance) {
                if (distance > 0) {
                    this.goToNext();
                }
                else {
                    this.goToPrev();
                }
            }
            this.touchStartX = 0;
            this.touchEndX = 0;
            this.resumeAutoPlay();
        };
        this.handleVisibilityChange = () => {
            if (document.hidden) {
                this.pauseAutoPlay();
            }
            else if (this.isPlaying) {
                this.resumeAutoPlay();
            }
        };
    }
    connectedCallback() {
        super.connectedCallback();
        this.setupEventListeners();
    }
    disconnectedCallback() {
        super.disconnectedCallback();
        this.cleanup();
    }
    async firstUpdated() {
        await this.loadSlides();
        this.updateCarousel();
        this.announceCurrentSlide();
        if (this.config.autoplay) {
            this.startAutoPlay();
        }
    }
    setupEventListeners() {
        this.addEventListener('keydown', this.handleKeyDown);
        this.addEventListener('touchstart', this.handleTouchStart, { passive: true });
        this.addEventListener('touchmove', this.handleTouchMove, { passive: true });
        this.addEventListener('touchend', this.handleTouchEnd);
        if (this.config.pauseOnHover) {
            this.addEventListener('mouseenter', this.pauseAutoPlay);
            this.addEventListener('mouseleave', this.resumeAutoPlay);
        }
        if (this.config.pauseOnFocus) {
            this.addEventListener('focusin', this.pauseAutoPlay);
            this.addEventListener('focusout', this.resumeAutoPlay);
        }
        document.addEventListener('visibilitychange', this.handleVisibilityChange);
        // Resize observer for responsive behavior
        if (typeof ResizeObserver !== 'undefined') {
            this.resizeObserver = new ResizeObserver(() => {
                this.updateCarousel();
            });
            this.resizeObserver.observe(this);
        }
    }
    cleanup() {
        this.stopAutoPlay();
        document.removeEventListener('visibilitychange', this.handleVisibilityChange);
        this.resizeObserver?.disconnect();
    }
    async loadSlides() {
        try {
            this.isLoading = true;
            this.error = null;
            // If slides are provided in config, use them
            if (this.config.slides && this.config.slides.length > 0) {
                this.slides = this.config.slides;
                this.isLoading = false;
                return;
            }
            // If source is provided, fetch from URL
            if (this.config.source) {
                const response = await fetch(this.config.source);
                if (!response.ok) {
                    throw new Error(`Failed to fetch slides: ${response.status} ${response.statusText}`);
                }
                const data = await response.json();
                this.slides = Array.isArray(data) ? data : data.slides || [];
                this.isLoading = false;
                return;
            }
            throw new Error('No slide data provided. Use data-source or data-slides attribute.');
        }
        catch (error) {
            console.error('Error loading slides:', error);
            this.error = error instanceof Error ? error.message : 'Unknown error occurred';
            this.isLoading = false;
        }
    }
    renderSlides() {
        return this.slides.map((slide, index) => html `
            <div 
                class="carousel-slide"
                role="group"
                aria-roledescription="slayt"
                aria-label="${index + 1} / ${this.slides.length}"
                id="slide-${index}"
                tabindex="${index === this.currentIndex ? '0' : '-1'}"
                aria-hidden="${index !== this.currentIndex}"
            >
                <img 
                    class="slide-image" 
                    src="${slide.image}" 
                    alt="${slide.altText || slide.title}"
                    loading="${index === 0 ? 'eager' : 'lazy'}"
                />
                <div class="slide-overlay"></div>
                <div class="slide-content">
                    <h2 id="slide-${index}-title">${slide.title}</h2>
                    <p id="slide-${index}-desc">${slide.description}</p>
                    ${slide.link && slide.cta ? html `
                        <a href="${slide.link}" class="slide-cta" target="_blank" rel="noopener noreferrer">
                            ${slide.cta}
                        </a>
                    ` : ''}
                </div>
            </div>
        `);
    }
    renderDots() {
        return this.slides.map((slide, index) => html `
            <button 
                class="carousel-dot ${classMap({ active: index === this.currentIndex })}"
                type="button"
                role="tab"
                aria-label="${index + 1}. slayta git: ${slide.title}"
                aria-controls="slide-${index}"
                aria-selected="${index === this.currentIndex}"
                @click="${() => this.goToSlide(index)}"
            ></button>
        `);
    }
    render() {
        if (this.isLoading) {
            return html `
                <div class="carousel" style="${styleMap({ '--carousel-height': this.config.height })}">
                    <div class="carousel-loading">
                        <div class="loading-spinner"></div>
                        <div>Yükleniyor...</div>
                    </div>
                </div>
            `;
        }
        if (this.error) {
            return html `
                <div class="carousel" style="${styleMap({ '--carousel-height': this.config.height })}">
                    <div class="carousel-error">
                        <div>
                            <div style="font-size: 2rem; margin-bottom: 0.5rem;">⚠️</div>
                            <div>Carousel yüklenemedi:</div>
                            <div style="font-size: 0.9rem; margin-top: 0.5rem; opacity: 0.8;">${this.error}</div>
                        </div>
                    </div>
                </div>
            `;
        }
        if (!this.slides.length) {
            return html `
                <div class="carousel" style="${styleMap({ '--carousel-height': this.config.height })}">
                    <div class="carousel-error">
                        <div>
                            <div style="font-size: 2rem; margin-bottom: 0.5rem;">📷</div>
                            <div>Gösterilecek slayt bulunamadı</div>
                        </div>
                    </div>
                </div>
            `;
        }
        const trackStyle = {
            transform: `translateX(-${this.currentIndex * 100}%)`
        };
        const progressWidth = ((this.currentIndex + 1) / this.slides.length) * 100;
        const carouselStyle = {
            '--carousel-height': this.config.height,
            '--carousel-height-mobile': this.config.theme === 'compact' ? '200px' : '300px'
        };
        return html `
            <div 
                class="carousel"
                role="region"
                aria-label="Resim carousel'i - ${this.slides.length} slayt"
                aria-roledescription="carousel"
                tabindex="0"
                style="${styleMap(carouselStyle)}"
            >
                <!-- Announcements -->
                <div id="announcements" aria-live="polite" aria-atomic="true" class="sr-only"></div>

                <!-- Track -->
                <div 
                    class="carousel-track"
                    role="group"
                    aria-label="Carousel slaytları"
                    style="${styleMap(trackStyle)}"
                >
                    ${this.renderSlides()}
                </div>

                <!-- Arrows -->
                ${this.config.showArrows ? html `
                    <button 
                        class="carousel-arrow carousel-arrow--prev"
                        type="button"
                        aria-label="Önceki slayta git"
                        ?disabled="${!this.config.infinite && this.currentIndex === 0}"
                        @click="${this.goToPrev}"
                    >
                        <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m15 18-6-6 6-6"/>
                        </svg>
                    </button>
                    
                    <button 
                        class="carousel-arrow carousel-arrow--next"
                        type="button"
                        aria-label="Sonraki slayta git"
                        ?disabled="${!this.config.infinite && this.currentIndex === this.slides.length - 1}"
                        @click="${this.goToNext}"
                    >
                        <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m9 18 6-6-6-6"/>
                        </svg>
                    </button>
                ` : ''}

                <!-- Dots -->
                ${this.config.showDots ? html `
                    <nav class="carousel-dots" role="tablist" aria-label="Slayt seçici">
                        ${this.renderDots()}
                    </nav>
                ` : ''}

                <!-- Play/Pause -->
                ${this.config.showPlayPause ? html `
                    <button 
                        class="carousel-play-pause"
                        type="button"
                        aria-label="${this.isPlaying ? 'Otomatik oynatmayı durdur' : 'Otomatik oynatmayı başlat'}"
                        @click="${this.toggleAutoPlay}"
                    >
                        ${this.isPlaying ? html `
                            <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/>
                            </svg>
                        ` : html `
                            <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M8 5v14l11-7z"/>
                            </svg>
                        `}
                    </button>
                ` : ''}

                <!-- Progress -->
                ${this.config.showProgress ? html `
                    <div 
                        class="carousel-progress" 
                        role="progressbar" 
                        aria-label="Carousel ilerleme durumu"
                        aria-valuenow="${this.currentIndex + 1}"
                        aria-valuemin="1"
                        aria-valuemax="${this.slides.length}"
                    >
                        <div 
                            class="carousel-progress-bar" 
                            style="${styleMap({ width: `${progressWidth}%` })}"
                        ></div>
                    </div>
                ` : ''}
            </div>
        `;
    }
    // Navigation methods
    goToSlide(index) {
        if (this.isTransitioning || index === this.currentIndex ||
            index < 0 || index >= this.slides.length) {
            return;
        }
        this.isTransitioning = true;
        this.currentIndex = index;
        this.updateCarousel();
        this.announceCurrentSlide();
        setTimeout(() => {
            this.isTransitioning = false;
        }, 300);
    }
    updateCarousel() {
        this.requestUpdate();
    }
    announceCurrentSlide() {
        if (!this.announcements || !this.slides.length)
            return;
        const slide = this.slides[this.currentIndex];
        if (!slide)
            return;
        const announcement = `Slayt ${this.currentIndex + 1} / ${this.slides.length}: ${slide.title}. ${slide.description}`;
        this.announcements.textContent = '';
        setTimeout(() => {
            if (this.announcements) {
                this.announcements.textContent = announcement;
            }
        }, 100);
    }
    startAutoPlay() {
        if (this.slides.length <= 1 || !this.config.autoplay)
            return;
        this.stopAutoPlay();
        this.autoPlayInterval = window.setInterval(() => {
            this.goToNext();
        }, this.config.duration);
        this.isPlaying = true;
    }
    stopAutoPlay() {
        if (this.autoPlayInterval !== null) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
        this.isPlaying = false;
    }
};
AutoCarousel.styles = css `
        :host {
            display: block;
            width: 100%;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        .sr-only {
            position: absolute;
            width: 1px;
            height: 1px;
            padding: 0;
            margin: -1px;
            overflow: hidden;
            clip: rect(0, 0, 0, 0);
            white-space: nowrap;
            border: 0;
        }

        .carousel {
            position: relative;
            width: 100%;
            height: var(--carousel-height, 400px);
            background: #ffffff;
            border-radius: 1rem;
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
            overflow: hidden;
            cursor: grab;
            outline: none;
            border: 2px solid transparent;
        }

        .carousel:focus-visible {
            border-color: #3b82f6;
            box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
            outline: none;
        }

        .carousel:active {
            cursor: grabbing;
        }

        .carousel-track {
            display: flex;
            height: 100%;
            transition: transform 0.3s ease-out;
        }

        .carousel-slide {
            min-width: 100%;
            height: 100%;
            position: relative;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .slide-image {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            object-fit: cover;
            z-index: 1;
        }

        .slide-overlay {
            position: absolute;
            inset: 0;
            background: linear-gradient(135deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.3) 100%);
            z-index: 2;
        }

        .slide-content {
            position: relative;
            text-align: center;
            color: #ffffff;
            z-index: 10;
            padding: 2rem;
            max-width: 600px;
        }

        .slide-content h2 {
            font-size: 2.5rem;
            font-weight: 700;
            margin-bottom: 1rem;
            text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
        }

        .slide-content p {
            font-size: 1.2rem;
            opacity: 0.95;
            line-height: 1.6;
            text-shadow: 1px 1px 2px rgba(0,0,0,0.5);
            margin-bottom: 1.5rem;
        }

        .slide-cta {
            display: inline-block;
            background: rgba(255, 255, 255, 0.9);
            color: #374151;
            padding: 0.75rem 1.5rem;
            border-radius: 0.5rem;
            text-decoration: none;
            font-weight: 600;
            transition: all 0.2s ease;
            backdrop-filter: blur(10px);
        }

        .slide-cta:hover {
            background: #ffffff;
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        }

        /* Navigation Arrows */
        .carousel-arrow {
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            background: rgba(255, 255, 255, 0.2);
            border: 2px solid transparent;
            color: #ffffff;
            width: 3.5rem;
            height: 3.5rem;
            border-radius: 50%;
            cursor: pointer;
            backdrop-filter: blur(10px);
            transition: all 0.2s ease;
            z-index: 20;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .carousel-arrow:focus-visible {
            border-color: #3b82f6;
            box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
            outline: none;
        }

        .carousel-arrow:hover:not(:disabled) {
            background: rgba(255, 255, 255, 0.3);
            transform: translateY(-50%) scale(1.1);
        }

        .carousel-arrow:disabled {
            opacity: 0.5;
            cursor: not-allowed;
        }

        .carousel-arrow--prev {
            left: 1rem;
        }

        .carousel-arrow--next {
            right: 1rem;
        }

        /* Play/Pause Button */
        .carousel-play-pause {
            position: absolute;
            top: 1rem;
            right: 1rem;
            background: rgba(255, 255, 255, 0.2);
            border: 2px solid transparent;
            color: #ffffff;
            width: 3rem;
            height: 3rem;
            border-radius: 50%;
            cursor: pointer;
            backdrop-filter: blur(10px);
            transition: all 0.2s ease;
            z-index: 20;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .carousel-play-pause:focus-visible {
            border-color: #3b82f6;
            box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
            outline: none;
        }

        .carousel-play-pause:hover {
            background: rgba(255, 255, 255, 0.3);
        }

        /* Dots */
        .carousel-dots {
            position: absolute;
            bottom: 1.5rem;
            left: 50%;
            transform: translateX(-50%);
            display: flex;
            gap: 0.75rem;
            z-index: 20;
        }

        .carousel-dot {
            width: 0.875rem;
            height: 0.875rem;
            border-radius: 50%;
            border: 2px solid transparent;
            background: rgba(255, 255, 255, 0.5);
            cursor: pointer;
            transition: all 0.2s ease;
        }

        .carousel-dot:focus-visible {
            border-color: #3b82f6;
            box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
            outline: none;
        }

        .carousel-dot:hover {
            background: rgba(255, 255, 255, 0.75);
            transform: scale(1.1);
        }

        .carousel-dot.active {
            background: #ffffff;
            transform: scale(1.25);
            box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.3);
        }

        /* Progress Bar */
        .carousel-progress {
            position: absolute;
            bottom: 0;
            left: 0;
            width: 100%;
            height: 4px;
            background: rgba(0, 0, 0, 0.2);
            z-index: 20;
        }

        .carousel-progress-bar {
            height: 100%;
            background: rgba(255, 255, 255, 0.8);
            transition: width 0.3s ease;
        }

        /* Loading & Error States */
        .carousel-loading,
        .carousel-error {
            display: flex;
            align-items: center;
            justify-content: center;
            height: 100%;
            border-radius: 1rem;
            text-align: center;
        }

        .carousel-loading {
            background: linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%);
        }

        .carousel-error {
            background: #fee2e2;
            color: #dc2626;
            border: 2px solid #fecaca;
        }

        .loading-spinner {
            width: 2rem;
            height: 2rem;
            border: 2px solid #e5e7eb;
            border-top: 2px solid #3b82f6;
            border-radius: 50%;
            animation: spin 1s linear infinite;
            margin-right: 0.75rem;
        }

        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }

        /* Theme Variations */
        :host(.theme-minimal) .carousel-arrow,
        :host(.theme-minimal) .carousel-play-pause,
        :host(.theme-minimal) .carousel-dots {
            display: none;
        }

        :host(.theme-compact) .carousel {
            height: var(--carousel-height, 250px);
        }

        :host(.theme-compact) .slide-content h2 {
            font-size: 1.8rem;
        }

        :host(.theme-compact) .slide-content p {
            font-size: 1rem;
        }

        /* Responsive Design */
        @media (max-width: 1024px) {
            .slide-content h2 {
                font-size: 2.2rem;
            }
            
            .slide-content p {
                font-size: 1.1rem;
            }
        }

        @media (max-width: 768px) {
            .carousel {
                height: var(--carousel-height-mobile, 350px);
            }
            
            .slide-content {
                padding: 1.5rem;
            }
            
            .slide-content h2 {
                font-size: 1.8rem;
            }

            .slide-content p {
                font-size: 1rem;
            }
            
            .carousel-arrow {
                width: 3rem;
                height: 3rem;
            }
            
            .carousel-arrow--prev {
                left: 0.75rem;
            }
            
            .carousel-arrow--next {
                right: 0.75rem;
            }
        }

        @media (max-width: 480px) {
            .carousel {
                height: var(--carousel-height-mobile, 300px);
                border-radius: 0.5rem;
            }
            
            .slide-content {
                padding: 1rem;
            }
            
            .slide-content h2 {
                font-size: 1.5rem;
            }

            .slide-content p {
                font-size: 0.9rem;
            }
            
            .carousel-arrow {
                width: 2.5rem;
                height: 2.5rem;
            }
            
            .carousel-dots {
                gap: 0.5rem;
                bottom: 1rem;
            }
            
            .carousel-dot {
                width: 0.75rem;
                height: 0.75rem;
            }
        }

        /* Accessibility */
        @media (prefers-reduced-motion: reduce) {
            .carousel-track {
                transition: none !important;
            }
            
            * {
                transition: none !important;
                animation: none !important;
            }
        }

        @media (prefers-contrast: high) {
            .carousel {
                border: 3px solid;
            }
            
            .carousel-arrow,
            .carousel-dot {
                border: 2px solid;
            }
        }
    `;
__decorate([
    property({ type: Object }),
    __metadata("design:type", Object)
], AutoCarousel.prototype, "config", void 0);
__decorate([
    state(),
    __metadata("design:type", Array)
], AutoCarousel.prototype, "slides", void 0);
__decorate([
    state(),
    __metadata("design:type", Object)
], AutoCarousel.prototype, "currentIndex", void 0);
__decorate([
    state(),
    __metadata("design:type", Object)
], AutoCarousel.prototype, "isTransitioning", void 0);
__decorate([
    state(),
    __metadata("design:type", Object)
], AutoCarousel.prototype, "isPlaying", void 0);
__decorate([
    state(),
    __metadata("design:type", Object)
], AutoCarousel.prototype, "touchStartX", void 0);
__decorate([
    state(),
    __metadata("design:type", Object)
], AutoCarousel.prototype, "touchEndX", void 0);
__decorate([
    state(),
    __metadata("design:type", Object)
], AutoCarousel.prototype, "isLoading", void 0);
__decorate([
    state(),
    __metadata("design:type", Object)
], AutoCarousel.prototype, "error", void 0);
__decorate([
    query('.carousel-track'),
    __metadata("design:type", HTMLElement)
], AutoCarousel.prototype, "track", void 0);
__decorate([
    query('#announcements'),
    __metadata("design:type", HTMLElement)
], AutoCarousel.prototype, "announcements", void 0);
AutoCarousel = __decorate([
    customElement('auto-carousel')
], AutoCarousel);
export { AutoCarousel };
// Carousel Manager - Auto-detects and initializes carousels
class CarouselManager {
    constructor() {
        this.initialized = new Set();
        this.observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                mutation.addedNodes.forEach((node) => {
                    if (node.nodeType === Node.ELEMENT_NODE) {
                        this.scanForCarousels(node);
                    }
                });
            });
        });
    }
    init() {
        // Initial scan
        this.scanForCarousels(document.body);
        // Watch for new elements
        this.observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }
    scanForCarousels(root) {
        const carouselElements = root.matches?.('.carousel') ?
            [root] :
            Array.from(root.querySelectorAll('.carousel'));
        carouselElements.forEach((element) => {
            if (!this.initialized.has(element)) {
                this.initializeCarousel(element);
                this.initialized.add(element);
            }
        });
    }
    initializeCarousel(element) {
        try {
            const config = this.parseAttributes(element);
            // Create carousel component
            const carousel = document.createElement('auto-carousel');
            carousel.config = config;
            // Apply theme class if needed
            if (config.theme !== 'default') {
                carousel.classList.add(`theme-${config.theme}`);
            }
            // Replace original element
            element.parentNode?.replaceChild(carousel, element);
            // Store reference for debugging
            if (config.carouselId) {
                window.carousels = window.carousels || {};
                window.carousels[config.carouselId] = carousel;
            }
            console.log(`✅ Carousel initialized:`, config.carouselId || 'unnamed', config);
        }
        catch (error) {
            console.error('❌ Error initializing carousel:', error, element);
            // Show error in place of carousel
            element.innerHTML = `
                <div style="
                    padding: 2rem;
                    background: #fee2e2;
                    border: 2px solid #fecaca;
                    border-radius: 0.5rem;
                    color: #dc2626;
                    text-align: center;
                ">
                    <div style="font-size: 2rem; margin-bottom: 0.5rem;">⚠️</div>
                    <div>Carousel başlatılamadı</div>
                    <div style="font-size: 0.8rem; margin-top: 0.5rem; opacity: 0.8;">
                        ${error instanceof Error ? error.message : 'Bilinmeyen hata'}
                    </div>
                </div>
            `;
        }
    }
    parseAttributes(element) {
        const config = {
            duration: 4000,
            autoplay: true,
            infinite: true,
            showDots: true,
            showArrows: true,
            showProgress: true,
            showPlayPause: true,
            pauseOnHover: true,
            pauseOnFocus: true,
            height: '400px',
            theme: 'default'
        };
        // Parse data attributes
        const dataset = element.dataset;
        // Data source
        if (dataset.source) {
            config.source = dataset.source;
        }
        // Inline slides data
        if (dataset.slides) {
            try {
                config.slides = JSON.parse(dataset.slides);
            }
            catch (error) {
                throw new Error(`Invalid JSON in data-slides attribute: ${error}`);
            }
        }
        // Timing & Auto-play
        if (dataset.duration) {
            const duration = parseInt(dataset.duration, 10);
            if (!isNaN(duration) && duration > 0) {
                config.duration = duration;
            }
        }
        if (dataset.autoplay !== undefined) {
            config.autoplay = dataset.autoplay !== 'false';
        }
        if (dataset.infinite !== undefined) {
            config.infinite = dataset.infinite !== 'false';
        }
        // UI Controls
        if (dataset.showDots !== undefined) {
            config.showDots = dataset.showDots !== 'false';
        }
        if (dataset.showArrows !== undefined) {
            config.showArrows = dataset.showArrows !== 'false';
        }
        if (dataset.showProgress !== undefined) {
            config.showProgress = dataset.showProgress !== 'false';
        }
        if (dataset.showPlayPause !== undefined) {
            config.showPlayPause = dataset.showPlayPause !== 'false';
        }
        // Behavior
        if (dataset.pauseOnHover !== undefined) {
            config.pauseOnHover = dataset.pauseOnHover !== 'false';
        }
        if (dataset.pauseOnFocus !== undefined) {
            config.pauseOnFocus = dataset.pauseOnFocus !== 'false';
        }
        if (dataset.height) {
            config.height = dataset.height;
        }
        if (dataset.theme && ['default', 'minimal', 'compact'].includes(dataset.theme)) {
            config.theme = dataset.theme;
        }
        // ID
        if (dataset.carouselId) {
            config.carouselId = dataset.carouselId;
        }
        // Validation
        if (!config.source && !config.slides) {
            throw new Error('Either data-source or data-slides attribute is required');
        }
        return config;
    }
    destroy() {
        this.observer.disconnect();
    }
}
// Auto-initialize when DOM is ready
let carouselManager;
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        carouselManager = new CarouselManager();
        carouselManager.init();
    });
}
else {
    carouselManager = new CarouselManager();
    carouselManager.init();
}
// Export for manual use if needed
export { CarouselManager };
if (typeof window !== 'undefined') {
    window.CarouselManager = CarouselManager;
}
