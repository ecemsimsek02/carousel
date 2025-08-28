interface CarouselSettings {
    autoPlay: boolean;
    autoPlayInterval: number;
    showDots: boolean;
    showArrows: boolean;
    infinite: boolean;
    pauseOnHover: boolean;
    pauseOnFocus: boolean;
}
interface SlideData {
    title: string;
    description: string;
}
declare class AccessibleCarousel {
    private container;
    private track;
    private slides;
    private dots;
    private prevBtn;
    private nextBtn;
    private playPauseBtn;
    private progressBar;
    private announcements;
    private currentIndex;
    private isTransitioning;
    private autoPlayInterval;
    private touchStartX;
    private touchEndX;
    private isPlaying;
    private settings;
    private slideData;
    constructor(containerSelector: string, customSettings?: Partial<CarouselSettings>);
    private mergeObjects;
    private nodeListToArray;
    private arrayContains;
    private initializeElements;
    private init;
    private setupEventListeners;
    private handleVisibilityChange;
    private setupAccessibilityFeatures;
    private updateARIAAttributes;
    private addClass;
    private removeClass;
    private manageFocus;
    private announceCurrentSlide;
    goToSlide(index: number): void;
    goToNext(): void;
    goToPrev(): void;
    goToFirst(): void;
    goToLast(): void;
    private updateCarousel;
    toggleAutoPlay(): void;
    startAutoPlay(): void;
    stopAutoPlay(): void;
    private pauseAutoPlay;
    private resumeAutoPlay;
    private handleKeyDown;
    private handleTouchStart;
    private handleTouchMove;
    private handleTouchEnd;
    private setupControls;
    destroy(): void;
    updateSettings(newSettings: Partial<CarouselSettings>): void;
    getCurrentSlide(): number;
    getTotalSlides(): number;
    getSettings(): CarouselSettings;
}
export default AccessibleCarousel;
export type { CarouselSettings, SlideData };
//# sourceMappingURL=carousel.d.ts.map