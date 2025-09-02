import { LitElement, html, css, TemplateResult } from 'lit';
import { customElement, property, state, query } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { styleMap } from 'lit/directives/style-map.js';
// @ts-ignore
import componentStyles from './_carousel.scss';  

interface FontIconInterface {
  load: (category: string) => void;
  createIconElement?: (iconName: string, category?: string) => HTMLElement;
  appendIconElement?: (parent: HTMLElement, iconName: string, category?: string) => HTMLElement;
}


declare global {
  interface Window {
    FontIcon?: {
      load: (fileName: string) => void;
      createIconElement: (iconName: string, fileName?: string) => HTMLElement;
      appendIconElement: (parent: HTMLElement, iconName: string, fileName?: string) => HTMLElement;
    };
    fontIconConfig?: {
      iconClass: string;
      parentClass: string;
      classPrefix: string;
      defaultFileName: string;
      iconFilePrefix: string;
      useUtilsCss: boolean;
      cssRootUrl: string;
    };
  }
}
// Types
export interface SlideData {
    id?: string | number;
    title: string;
    description: string;
    image: string;
    altText?: string;
    link?: string;
    cta?: string; // Call-to-Action butonu metni
}

export interface CarouselConfig {
    // Data source
    source?: string;
    slides?: SlideData[];
    
    // Timing & Auto-play
    duration: number;
    autoplay: boolean;
    infinite: boolean;
    
    // UI Controls
    showDots: boolean;
    showArrows: boolean;
    showProgress: boolean;
    showPlayPause: boolean;
    
    // Behavior
    pauseOnHover: boolean;
    pauseOnFocus: boolean;
    
    // ID
    carouselId?: string;
}

@customElement('auto-carousel')
export class AutoCarousel extends LitElement {


    @state()
      private fontIconLoaded = false;
    
      private fontIcon: FontIconInterface | null = null;
    
    @property({ type: Object })
    config: CarouselConfig = {
        duration: 4000,
        autoplay: true,
        infinite: true,
        showDots: true,
        showArrows: true,
        showProgress: true,
        showPlayPause: true,
        pauseOnHover: true,
        pauseOnFocus: true
    };

    @state() 
    private slides: SlideData[] = [];

    @state()  //Şu anda aktif olan slaytın indexi
    private currentIndex = 0;

    @state() //Slayt geçişi olurken animasyon devam ediyor mu?
    private isTransitioning = false;

    @state() //Carousel şu an otomatik oynuyor mu?
    private isPlaying = true;

    @state()  ////Dokunmatik cihazlarda kaydırma hareketi için başlangıç ve bitiş X koordinatları
    private touchStartX = 0;

    @state()
    private touchEndX = 0;

    @state()
    private isLoading = false;

    @state()
    private error: string | null = null;

    @query('.carousel-track') //Slaytların yan yana durduğu iç kapsayıcı
    private track?: HTMLElement;

    @query('#announcements')  //Ekran okuyucuya mesaj vermek için kullanılacak alan
    private announcements?: HTMLElement;

    private autoPlayInterval: number | null = null; //setInterval'ın ID'si burada tutulacak
    private resizeObserver?: ResizeObserver; //Bir veya birden fazla DOM elementinin boyutlarını izlemek için kullanılır

    static styles = css`${componentStyles}`;
    constructor(){
        super();
        this.initializeFontIconOnLoad();
    }

    connectedCallback() {
        super.connectedCallback();
        this.setupEventListeners();
    }

    disconnectedCallback() {
        super.disconnectedCallback();
        this.cleanup();
    }
async firstUpdate() {
    // Önce FontIcon CSS'lerini kopyala
    await this.initializeFontIcon();
    this.copyFontIconStyles();
    
    // CSS'lerin yüklenmesi için kısa bekleme
    await new Promise(resolve => setTimeout(resolve, 100));
    
    await this.loadSlides();
    this.updateCarousel();
    this.announceCurrentSlide();
    
    if (this.config.autoplay) {
        this.startAutoPlay();
    }
    
    // Son kontrol - ikonlar yüklenmiş mi?
    this.debugIconStatus();
}

private debugIconStatus() {
    setTimeout(() => {
        const iconElements = this.shadowRoot?.querySelectorAll('[class*="wf-"]');
        console.log(`🎯 Found ${iconElements?.length || 0} icon elements in carousel`);
        
        iconElements?.forEach((icon, index) => {
            const styles = getComputedStyle(icon, ':before');
            console.log(`Icon ${index}:`, {
                className: icon.className,
                content: styles.content,
                fontFamily: styles.fontFamily
            });
        });
    }, 500);
}


private copyFontIconStyles() {
  // Ana sayfa head'indeki FontIcon style'larını bul
  const fontIconStyles = document.head.querySelectorAll('style[data-fonticon], link[href*="edk-fonts"]');
  
  fontIconStyles.forEach(style => {
    if (style.tagName === 'STYLE') {
      // Style içeriğini kopyala
      const newStyle = document.createElement('style');
      newStyle.textContent = (style as HTMLStyleElement).textContent;
      this.shadowRoot?.appendChild(newStyle);
    } else if (style.tagName === 'LINK') {
      // Link'i kopyala
      const newLink = document.createElement('link');
      newLink.rel = 'stylesheet';
      newLink.href = (style as HTMLLinkElement).href;
      this.shadowRoot?.appendChild(newLink);
    }
  });
}
  

  private async initializeFontIconOnLoad(): Promise<void> {
    try {
      await this.initializeFontIcon();
      this.fontIconLoaded = true;
      this.requestUpdate();
    } catch (error) {
      console.error('FontIcon initialization failed:', error);
      // Fallback: FontIcon olmadan da çalışsın
      this.fontIconLoaded = false;
    }
  }




    async firstUpdated() {
        await this.loadSlides();
        this.updateCarousel();
        this.announceCurrentSlide();
        
        if (this.config.autoplay) {
            this.startAutoPlay();
        }
          await this.initializeFontIcon();
  
  // FontIcon'un CSS'lerini Shadow DOM'a taşı
  this.copyFontIconStyles();
    }

    private setupEventListeners() {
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

    private cleanup() {
        this.stopAutoPlay();
        document.removeEventListener('visibilitychange', this.handleVisibilityChange);
        this.resizeObserver?.disconnect();
    }

    private async loadSlides() {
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

        } catch (error) {
            console.error('Error loading slides:', error);
            this.error = error instanceof Error ? error.message : 'Unknown error occurred';
            this.isLoading = false;
        }
    }

    private renderSlides() {
        return this.slides.map((slide, index) => html`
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
                    ${slide.link && slide.cta ? html`
                        <a href="${slide.link}" class="slide-cta" target="_blank" rel="noopener noreferrer">
                            ${slide.cta}
                        </a>
                    ` : ''}
                </div>
            </div>
        `);
    }

    private renderDots() {
        return this.slides.map((slide, index) => html`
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
    
 public async waitForFontIcon(): Promise<FontIconInterface> {
  return new Promise<FontIconInterface>((resolve, reject) => {
    // Timeout için maksimum bekleme süresi (30 saniye)
    const timeout = setTimeout(() => {
      clearInterval(interval);
      reject(new Error('FontIcon yükleme timeout - 30 saniye beklendi'));
    }, 30000);

    const interval = setInterval(() => {
      if (typeof window.FontIcon !== 'undefined' && window.FontIcon) {
        clearInterval(interval);
        clearTimeout(timeout);
        resolve(window.FontIcon);
      }
    }, 100);
  });
}

// Kullanım
public async initializeFontIcon(): Promise<void> {
  try {
    const fontIcon = await this.waitForFontIcon();
    
    // FontIcon kategorilerini yükle
    const categories: string[] = ["tools", "actions", "chart", "arrow", "load","media","basic"];
    
    categories.forEach(category => {
      console.log(`Loading FontIcon category: ${category}`);
      fontIcon.load(category);
    });
    
    console.log('✅ FontIcon successfully loaded and initialized');
  } catch (error) {
    console.error('❌ FontIcon yükleme hatası:', error);
  }
}

    render(): TemplateResult {
        if (this.isLoading) {
            return html`
                <div class="carousel">
                    <div class="carousel-loading">
                        <div class="loading-spinner"></div>
                        <div>Yükleniyor...</div>
                    </div>
                </div>
            `;
        }

        if (this.error) {
            return html`
                <div class="carousel">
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
            return html`
                <div class="carousel">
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

        return html`
            <div 
                class="carousel"
                role="region"
                aria-label="Resim carousel'i - ${this.slides.length} slayt"
                aria-roledescription="carousel"
                tabindex="0"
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
                ${this.config.showArrows ? html`
                    <button 
                        class="carousel-arrow carousel-arrow--prev"
                        type="button"
                        aria-label="Önceki slayta git"
                        ?disabled="${!this.config.infinite && this.currentIndex === 0}"
                        @click="${this.goToPrev}"
                    >
                       <i class="wf-arrow-chevron-left"></i>
                    </button>
                    
                    <button 
                        class="carousel-arrow carousel-arrow--next"
                        type="button"
                        aria-label="Sonraki slayta git"
                        ?disabled="${!this.config.infinite && this.currentIndex === this.slides.length - 1}"
                        @click="${this.goToNext}"
                    >
                        <i class="wf-arrow-chevron-right"></i>
                    </button>
                ` : ''}

                <!-- Dots -->
                ${this.config.showDots ? html`
                    <nav class="carousel-dots" role="tablist" aria-label="Slayt seçici">
                        ${this.renderDots()}
                    </nav>
                ` : ''}

                <!-- Play/Pause -->
                ${this.config.showPlayPause ? html`
                    <button 
                        class="carousel-play-pause"
                        type="button"
                        aria-label="${this.isPlaying ? 'Otomatik oynatmayı durdur' : 'Otomatik oynatmayı başlat'}"
                        @click="${this.toggleAutoPlay}"
                    >
                        ${this.isPlaying ? html`
                          <i class="wf-basic-pause"></i>
                        ` : html`
                           <i class="wf-basic-play"></i>
                        `}
                    </button>
                ` : ''}

                <!-- Progress -->
                ${this.config.showProgress ? html`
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
    private goToSlide(index: number) {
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

    private goToNext = () => {
        if (this.isTransitioning) return;
        
        let nextIndex: number;
        if (this.config.infinite) {
            nextIndex = (this.currentIndex + 1) % this.slides.length;
        } else {
            nextIndex = this.currentIndex < this.slides.length - 1 ? 
                this.currentIndex + 1 : this.currentIndex;
        }
        
        this.goToSlide(nextIndex);
    }

    private goToPrev = () => {
        if (this.isTransitioning) return;
        
        let prevIndex: number;
        if (this.config.infinite) {
            prevIndex = (this.currentIndex - 1 + this.slides.length) % this.slides.length;
        } else {
            prevIndex = this.currentIndex > 0 ? this.currentIndex - 1 : this.currentIndex;
        }
        
        this.goToSlide(prevIndex);
    }

    private updateCarousel() {
        this.requestUpdate();
    }

    private announceCurrentSlide() {
        if (!this.announcements || !this.slides.length) return;
        
        const slide = this.slides[this.currentIndex];
        if (!slide) return;
        
        const announcement = `Slayt ${this.currentIndex + 1} / ${this.slides.length}: ${slide.title}. ${slide.description}`;
        
        this.announcements.textContent = '';
        setTimeout(() => {
            if (this.announcements) {
                this.announcements.textContent = announcement;
            }
        }, 100);
    }

    // Auto-play methods
    private toggleAutoPlay = () => {
        if (this.isPlaying) {
            this.stopAutoPlay();
        } else {
            this.startAutoPlay();
        }
        
        this.isPlaying = !this.isPlaying;
        
        const status = this.isPlaying ? 'Otomatik oynatma başlatıldı' : 'Otomatik oynatma durduruldu';
        setTimeout(() => {
            if (this.announcements) {
                this.announcements.textContent = status;
            }
        }, 100);
    }

    private startAutoPlay() {
        if (this.slides.length <= 1 || !this.config.autoplay) return;
        
        this.stopAutoPlay();
        this.autoPlayInterval = window.setInterval(() => {
            this.goToNext();
        }, this.config.duration);
        this.isPlaying = true;
    }

    private stopAutoPlay() {
        if (this.autoPlayInterval !== null) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
        this.isPlaying = false;
    }

    private pauseAutoPlay = () => {
        if (this.autoPlayInterval !== null && this.isPlaying) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
    }

    private resumeAutoPlay = () => {
        if (this.isPlaying && this.config.autoplay && this.autoPlayInterval === null) {
            this.startAutoPlay();
        }
    }

    // Event handlers
    private handleKeyDown = (e: KeyboardEvent) => {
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
    }

    private handleTouchStart = (e: TouchEvent) => {
        this.touchStartX = e.touches[0]?.clientX || 0;
        this.pauseAutoPlay();
    }

    private handleTouchMove = (e: TouchEvent) => {
        this.touchEndX = e.touches[0]?.clientX || 0;
    }

    private handleTouchEnd = () => {
        if (!this.touchStartX || !this.touchEndX) return;
        
        const distance = this.touchStartX - this.touchEndX;
        const minSwipeDistance = 50;
        
        if (Math.abs(distance) > minSwipeDistance) {
            if (distance > 0) {
                this.goToNext();
            } else {
                this.goToPrev();
            }
        }
        
        this.touchStartX = 0;
        this.touchEndX = 0;
        this.resumeAutoPlay();
    }

    private handleVisibilityChange = () => {
        if (document.hidden) {
            this.pauseAutoPlay();
        } else if (this.isPlaying) {
            this.resumeAutoPlay();
        }
    }
}

// Carousel Manager - Auto-detects and initializes carousels
class CarouselManager {
    private observer: MutationObserver;
    private initialized = new Set<Element>(); //başlatılmış carousel ların seti

    constructor() {
        this.observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                mutation.addedNodes.forEach((node) => {  //yeni gelen her node u ekler
                    if (node.nodeType === Node.ELEMENT_NODE) {  //eğer node bir elementse scanForCarousels fonksiyonu çağrılır
                        this.scanForCarousels(node as Element);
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

    private scanForCarousels(root: Element) {
        const carouselElements = root.matches?.('.carousel') ? 
            [root] : 
            Array.from(root.querySelectorAll('.carousel'));

        carouselElements.forEach((element) => {
            if (!this.initialized.has(element)) {
                this.initializeCarousel(element as HTMLElement);
                this.initialized.add(element);
            }
        });
    }

    private initializeCarousel(element: HTMLElement) {
        try {
            const config = this.parseAttributes(element);
            
            // Create carousel component
            const carousel = document.createElement('auto-carousel') as AutoCarousel;
            carousel.config = config;
            
            // Replace original element
            element.parentNode?.replaceChild(carousel, element);
            
            // Store reference for debugging
            if (config.carouselId) {
                (window as any).carousels = (window as any).carousels || {};
                (window as any).carousels[config.carouselId] = carousel;
            }
            
            console.log(`✅ Carousel initialized:`, config.carouselId || 'unnamed', config);
            
        } catch (error) {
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

    private parseAttributes(element: HTMLElement): CarouselConfig {
        const config: CarouselConfig = {
            duration: 4000,
            autoplay: true,
            infinite: true,
            showDots: true,
            showArrows: true,
            showProgress: true,
            showPlayPause: true,
            pauseOnHover: true,
            pauseOnFocus: true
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
            } catch (error) {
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
let carouselManager: CarouselManager;

const initializeCarouselSystem = () => {
    console.log('🎠 Initializing Auto-Carousel System - ecemsimsek02...');
    
    try {
        carouselManager = new CarouselManager();
        carouselManager.init();
        
        console.log('✅ Auto-Carousel System initialized successfully');
        console.log('💡 Add class="carousel" to any div with data attributes to auto-create carousel');
        
        // Global debug info
        if (typeof window !== 'undefined') {
            window.carouselManager = carouselManager;
            console.log('🔧 Debug: window.carouselManager and window.carousels available');
        }
        
    } catch (error) {
        console.error('❌ Failed to initialize Auto-Carousel System:', error);
    }
};

// Initialize based on DOM ready state
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeCarouselSystem);
} else {
    initializeCarouselSystem();
}

// Make available globally for debugging
declare global {
    interface Window {
        carousels?: Record<string, AutoCarousel>;
        carouselManager?: CarouselManager;
        CarouselManager?: typeof CarouselManager;
        AutoCarousel?: typeof AutoCarousel;
    }
}

if (typeof window !== 'undefined') {
    window.CarouselManager = CarouselManager;
    window.AutoCarousel = AutoCarousel;
}

export { CarouselManager };

// Make available globally for debugging
declare global {
    interface Window {
        carousels?: Record<string, AutoCarousel>;
        carouselManager?: CarouselManager;
        AutoCarousel?: typeof AutoCarousel;
    }
}

if (typeof window !== 'undefined') {
    (window as any).CarouselManager = CarouselManager;
    (window as any).AutoCarousel = AutoCarousel;
}