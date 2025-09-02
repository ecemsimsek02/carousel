import { LitElement, TemplateResult } from 'lit';
export interface SlideData {
    id?: string | number;
    title: string;
    description: string;
    image: string;
    altText?: string;
    link?: string;
    cta?: string;
}
export interface CarouselConfig {
    source?: string;
    slides?: SlideData[];
    duration: number;
    autoplay: boolean;
    infinite: boolean;
    showDots: boolean;
    showArrows: boolean;
    showProgress: boolean;
    showPlayPause: boolean;
    pauseOnHover: boolean;
    pauseOnFocus: boolean;
    height: string;
    theme: 'default' | 'minimal' | 'compact';
    carouselId?: string;
}
export declare class AutoCarousel extends LitElement {
    config: CarouselConfig;
    private slides;
    private currentIndex;
    private isTransitioning;
    private isPlaying;
    private touchStartX;
    private touchEndX;
    private isLoading;
    private error;
    private track?;
    private announcements?;
    private autoPlayInterval;
    private resizeObserver?;
    static styles: import("lit").CSSResult;
    connectedCallback(): void;
    disconnectedCallback(): void;
    firstUpdated(): Promise<void>;
    private setupEventListeners;
    private cleanup;
    private loadSlides;
    private renderSlides;
    private renderDots;
    render(): TemplateResult;
    private goToSlide;
    private goToNext;
    private goToPrev;
    private updateCarousel;
    private announceCurrentSlide;
    private toggleAutoPlay;
    private startAutoPlay;
    private stopAutoPlay;
    private pauseAutoPlay;
    private resumeAutoPlay;
    private handleKeyDown;
    private handleTouchStart;
    private handleTouchMove;
    private handleTouchEnd;
    private handleVisibilityChange;
}
declare class CarouselManager {
    private observer;
    private initialized;
    constructor();
    init(): void;
    private scanForCarousels;
    private initializeCarousel;
    private parseAttributes;
    destroy(): void;
}
export { CarouselManager };
declare global {
    interface Window {
        carousels?: Record<string, AutoCarousel>;
        CarouselManager?: typeof CarouselManager;
    }
}
