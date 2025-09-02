"use strict";
// carousel.ts - TypeScript Interface'leri ve Type Definitions
class AccessibleCarousel {
    constructor(containerSelector, customSettings) {
        this.slides = []; // Tüm slayt öğelerinin tutulduğu bir dizi
        this.dots = []; //Slaytları temsil eden küçük navigasyon noktalarının (butonların) dizisi
        this.prevBtn = null; //“Önceki” ve “Sonraki” slayta gitmek için butonlar
        this.nextBtn = null;
        this.playPauseBtn = null; //Carousel’in otomatik oynamasını durdur/başlat için buton
        this.progressBar = null; //Slayt süresini gösteren bir ilerleme çubuğu
        // State
        this.currentIndex = 0; //Şu anda aktif olan slaytın indexi
        this.isTransitioning = false; //Slayt geçişi olurken animasyon devam ediyor mu?
        this.autoPlayInterval = null; //setInterval’ın ID’si burada tutulacak
        this.touchStartX = 0; //Dokunmatik cihazlarda kaydırma hareketi için başlangıç ve bitiş X koordinatları
        this.touchEndX = 0;
        this.isPlaying = true; //Carousel şu an otomatik oynuyor mu?
        // Settings
        this.settings = {
            autoPlay: true,
            autoPlayInterval: 4000,
            showDots: true,
            showArrows: true,
            infinite: true,
            pauseOnHover: true,
            pauseOnFocus: true
        };
        // Slide data for announcements
        this.slideData = [
            { title: 'Doğa ve Huzur', description: 'Doğanın büyüleyici güzelliği ve sakinleştirici etkisi ile iç huzuru bulun.' },
            { title: 'Şehir Hayatı', description: 'Modern şehir yaşamının dinamizmi ve sınırsız olanakları keşfedin.' },
            { title: 'Sanat ve Yaratıcılık', description: 'Yaratıcılığınızı ortaya çıkarın ve sanatın büyülü dünyasına adım atın.' },
            { title: 'Teknoloji', description: 'Gelecek teknolojileri ile hayatınızı dönüştürün ve yeni olanakları keşfedin.' },
            { title: 'Seyahat', description: 'Dünyayı keşfedin, yeni kültürler tanıyın ve unutulmaz anılar biriktirin.' }
        ];
        const container = document.querySelector(containerSelector);
        if (!container) {
            throw new Error('Carousel container not found: ' + containerSelector);
        }
        this.container = container;
        // Merge custom settings 
        if (customSettings) {
            this.settings = this.mergeObjects(this.settings, customSettings); //özel ayar gönderilmişse varsayılan ayarlar ile birleştir
        }
        this.initializeElements(); //HTML ögeleri bulunuyor
        this.init(); //carousel başlatılıyor
    }
    // object merge
    mergeObjects(target, source) {
        const result = {};
        // Copy target properties
        for (const key in target) {
            if (Object.prototype.hasOwnProperty.call(target, key)) {
                result[key] = target[key];
            }
        }
        // Override with source properties
        for (const key in source) {
            if (Object.prototype.hasOwnProperty.call(source, key)) {
                result[key] = source[key];
            }
        }
        return result;
    }
    // NodeList to Array conversion
    nodeListToArray(nodeList) {
        const array = [];
        for (let i = 0; i < nodeList.length; i++) {
            array.push(nodeList.item(i));
        }
        return array;
    }
    //  Array.includes replacement
    arrayContains(array, searchElement) {
        for (let i = 0; i < array.length; i++) {
            if (array[i] === searchElement) {
                return true;
            }
        }
        return false;
    }
    initializeElements() {
        // DOM Elements with error checking
        const track = this.container.querySelector('.carousel-track');
        if (!track)
            throw new Error('Carousel track not found');
        this.track = track;
        // Convert NodeList to Array - ES5 uyumlu
        const slideNodeList = this.container.querySelectorAll('.carousel-slide');
        this.slides = this.nodeListToArray(slideNodeList);
        if (this.slides.length === 0)
            throw new Error('No carousel slides found');
        // Convert NodeList to Array for dots - ES5 uyumlu
        const dotNodeList = this.container.querySelectorAll('.carousel-dot');
        this.dots = this.nodeListToArray(dotNodeList);
        // Navigation buttons - optional elements
        this.prevBtn = this.container.querySelector('.carousel-arrow--prev');
        this.nextBtn = this.container.querySelector('.carousel-arrow--next');
        this.playPauseBtn = this.container.querySelector('.carousel-play-pause');
        this.progressBar = this.container.querySelector('.carousel-progress-bar');
        // Create or find announcements element
        let announcements = document.getElementById('carouselAnnouncements');
        if (!announcements) {
            announcements = document.createElement('div');
            announcements.id = 'carouselAnnouncements';
            announcements.className = 'sr-only';
            announcements.setAttribute('aria-live', 'polite'); //içerik değişirse ekran okuyucuya “uygun bir zamanda” bildir
            announcements.setAttribute('aria-atomic', 'true'); //değişiklik olduğunda tüm içeriği oku
            announcements.style.position = 'absolute';
            announcements.style.left = '-10000px';
            announcements.style.width = '1px';
            announcements.style.height = '1px';
            announcements.style.overflow = 'hidden';
            document.body.appendChild(announcements);
        }
        this.announcements = announcements;
    }
    init() {
        this.setupEventListeners();
        this.setupAccessibilityFeatures();
        this.updateCarousel();
        this.setupControls();
        this.announceCurrentSlide();
        if (this.settings.autoPlay) {
            this.startAutoPlay();
        }
    }
    setupEventListeners() {
        // Create bound methods to avoid context issues
        const boundGoToPrev = this.goToPrev.bind(this);
        const boundGoToNext = this.goToNext.bind(this);
        const boundToggleAutoPlay = this.toggleAutoPlay.bind(this);
        const boundHandleKeyDown = this.handleKeyDown.bind(this);
        const boundPauseAutoPlay = this.pauseAutoPlay.bind(this);
        const boundResumeAutoPlay = this.resumeAutoPlay.bind(this);
        const boundHandleTouchStart = this.handleTouchStart.bind(this);
        const boundHandleTouchMove = this.handleTouchMove.bind(this);
        const boundHandleTouchEnd = this.handleTouchEnd.bind(this);
        const boundHandleVisibilityChange = this.handleVisibilityChange.bind(this);
        // Navigation buttons
        if (this.prevBtn) {
            this.prevBtn.addEventListener('click', boundGoToPrev);
        }
        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', boundGoToNext);
        }
        if (this.playPauseBtn) {
            this.playPauseBtn.addEventListener('click', boundToggleAutoPlay);
        }
        // Her bir nokta (.carousel-dot) için click event atanıyor.
        for (let i = 0; i < this.dots.length; i++) {
            const dot = this.dots[i];
            const index = i;
            const boundGoToSlide = function () {
                this.goToSlide(index);
            }.bind(this);
            if (dot) {
                dot.addEventListener('click', boundGoToSlide);
            }
        }
        // Keyboard events
        this.container.addEventListener('keydown', boundHandleKeyDown);
        // Mouse events  Fareyle üzerine gelince autoplay durur, çıkınca tekrar başlar
        if (this.settings.pauseOnHover) {
            this.container.addEventListener('mouseenter', boundPauseAutoPlay);
            this.container.addEventListener('mouseleave', boundResumeAutoPlay);
        }
        // Focus events  Klavye ile carousel’e odaklanınca autoplay durur, çıkınca tekrar başlar
        if (this.settings.pauseOnFocus) {
            this.container.addEventListener('focusin', boundPauseAutoPlay);
            this.container.addEventListener('focusout', boundResumeAutoPlay);
        }
        // Touch events
        this.container.addEventListener('touchstart', boundHandleTouchStart, { passive: true });
        this.container.addEventListener('touchmove', boundHandleTouchMove, { passive: true });
        this.container.addEventListener('touchend', boundHandleTouchEnd);
        // Visibility API  Sekme gizlendiğinde autoplay durur, geri gelince devam eder
        document.addEventListener('visibilitychange', boundHandleVisibilityChange);
    }
    //Kullanıcı sekmeden ayrıldığında autoplay duruyor
    handleVisibilityChange() {
        if (document.hidden) {
            this.pauseAutoPlay();
        }
        else if (this.isPlaying) {
            this.resumeAutoPlay();
        }
    }
    setupAccessibilityFeatures() {
        this.updateARIAAttributes();
        // Add unique IDs if not present
        for (let i = 0; i < this.slides.length; i++) {
            const slide = this.slides[i];
            if (slide && !slide.id) {
                slide.id = 'slide-' + i;
            }
        }
        this.manageFocus();
    }
    updateARIAAttributes() {
        try {
            // Update carousel label
            this.container.setAttribute('aria-label', 'Resim carousel\'i - ' + this.slides.length + ' slayt, şu anda ' + (this.currentIndex + 1) + '. slayt');
            // Update slides
            for (let i = 0; i < this.slides.length; i++) {
                const slide = this.slides[i];
                const isActive = i === this.currentIndex;
                if (slide) {
                    slide.setAttribute('aria-hidden', (!isActive).toString());
                    slide.setAttribute('tabindex', isActive ? '0' : '-1');
                }
            }
            // Update dots
            for (let i = 0; i < this.dots.length; i++) {
                const dot = this.dots[i];
                const isSelected = i === this.currentIndex;
                if (dot) {
                    dot.setAttribute('aria-selected', isSelected.toString());
                    if (isSelected) {
                        this.addClass(dot, 'active');
                    }
                    else {
                        this.removeClass(dot, 'active');
                    }
                }
            }
            // Update navigation buttons
            if (!this.settings.infinite) {
                if (this.prevBtn) {
                    this.prevBtn.disabled = this.currentIndex === 0;
                    this.prevBtn.setAttribute('aria-disabled', (this.currentIndex === 0).toString());
                }
                if (this.nextBtn) {
                    this.nextBtn.disabled = this.currentIndex === this.slides.length - 1;
                    this.nextBtn.setAttribute('aria-disabled', (this.currentIndex === this.slides.length - 1).toString());
                }
            }
            // Update play/pause button
            if (this.playPauseBtn) {
                const buttonLabel = this.isPlaying ? 'Otomatik oynatmayı durdur' : 'Otomatik oynatmayı başlat';
                this.playPauseBtn.setAttribute('aria-label', buttonLabel);
                // Update icon
                const playIcon = '<svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
                const pauseIcon = '<svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/></svg>';
                this.playPauseBtn.innerHTML = this.isPlaying ? pauseIcon : playIcon;
            }
        }
        catch (error) {
            console.warn('Error updating ARIA attributes:', error);
        }
    }
    //  classList.add replacement
    addClass(element, className) {
        if (element.classList) {
            element.classList.add(className);
        }
        else {
            const classes = element.className.split(' ');
            if (!this.arrayContains(classes, className)) {
                element.className = element.className + ' ' + className;
            }
        }
    }
    // classList.remove replacement (eski tarayıcı uyumluluğu için)
    removeClass(element, className) {
        if (element.classList) {
            element.classList.remove(className);
        }
        else {
            const classes = element.className.split(' ');
            const filteredClasses = [];
            for (let i = 0; i < classes.length; i++) {
                if (classes[i] !== className && classes[i] !== undefined) {
                    filteredClasses.push(classes[i]);
                }
            }
            element.className = filteredClasses.join(' ');
        }
    }
    //Sadece aktif slaytın içindeki buton, link gibi etkileşimli öğeler odaklanabilir
    manageFocus() {
        for (let i = 0; i < this.slides.length; i++) {
            const slide = this.slides[i];
            const isActive = i === this.currentIndex;
            if (slide) {
                slide.setAttribute('tabindex', isActive ? '0' : '-1');
                const interactiveElements = slide.querySelectorAll('button, a, input, select, textarea, [tabindex="0"]');
                for (let j = 0; j < interactiveElements.length; j++) {
                    const el = interactiveElements[j];
                    if (el) {
                        if (!isActive) {
                            el.setAttribute('tabindex', '-1');
                        }
                        else {
                            el.removeAttribute('tabindex');
                        }
                    }
                }
            }
        }
    }
    announceCurrentSlide() {
        try {
            const slide = this.slideData[this.currentIndex];
            if (!slide)
                return;
            const announcement = 'Slayt ' + (this.currentIndex + 1) + ' / ' + this.slides.length + ': ' + slide.title + '. ' + slide.description;
            this.announcements.textContent = '';
            const self = this;
            setTimeout(function () {
                self.announcements.textContent = announcement;
            }, 100);
        }
        catch (error) {
            console.warn('Error announcing slide:', error);
        }
    }
    goToSlide(index) {
        if (this.isTransitioning || index === this.currentIndex || index < 0 || index >= this.slides.length) {
            return;
        }
        this.isTransitioning = true;
        this.currentIndex = index;
        this.updateCarousel();
        this.announceCurrentSlide();
        const self = this;
        setTimeout(function () {
            self.isTransitioning = false;
        }, 300);
    }
    goToNext() {
        if (this.isTransitioning)
            return;
        let nextIndex;
        if (this.settings.infinite) {
            nextIndex = (this.currentIndex + 1) % this.slides.length;
        }
        else {
            nextIndex = this.currentIndex < this.slides.length - 1 ?
                this.currentIndex + 1 : this.currentIndex;
        }
        this.goToSlide(nextIndex);
    }
    goToPrev() {
        if (this.isTransitioning)
            return;
        let prevIndex;
        if (this.settings.infinite) {
            prevIndex = (this.currentIndex - 1 + this.slides.length) % this.slides.length;
        }
        else {
            prevIndex = this.currentIndex > 0 ? this.currentIndex - 1 : this.currentIndex;
        }
        this.goToSlide(prevIndex);
    }
    goToFirst() {
        this.goToSlide(0);
    }
    goToLast() {
        this.goToSlide(this.slides.length - 1);
    }
    updateCarousel() {
        try {
            const translateX = -this.currentIndex * 100;
            this.track.style.transform = 'translateX(' + translateX + '%)';
            this.updateARIAAttributes();
            this.manageFocus();
            if (this.progressBar) {
                const progress = ((this.currentIndex + 1) / this.slides.length) * 100;
                this.progressBar.style.width = progress + '%';
                this.progressBar.setAttribute('aria-valuenow', (this.currentIndex + 1).toString());
                this.progressBar.setAttribute('aria-valuemax', this.slides.length.toString());
                this.progressBar.setAttribute('aria-valuetext', 'Slayt ' + (this.currentIndex + 1) + ' / ' + this.slides.length);
            }
        }
        catch (error) {
            console.warn('Error updating carousel:', error);
        }
    }
    toggleAutoPlay() {
        if (this.isPlaying) {
            this.stopAutoPlay();
        }
        else {
            this.startAutoPlay();
        }
        this.isPlaying = !this.isPlaying;
        this.updateARIAAttributes();
        const status = this.isPlaying ? 'Otomatik oynatma başlatıldı' : 'Otomatik oynatma durduruldu';
        const self = this;
        setTimeout(function () {
            self.announcements.textContent = status;
        }, 100);
    }
    startAutoPlay() {
        if (this.slides.length <= 1 || !this.settings.autoPlay)
            return;
        this.stopAutoPlay();
        const self = this;
        this.autoPlayInterval = window.setInterval(function () {
            self.goToNext();
        }, this.settings.autoPlayInterval);
        this.isPlaying = true;
    }
    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
        this.isPlaying = false;
    }
    pauseAutoPlay() {
        if (this.autoPlayInterval && this.isPlaying) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
    }
    resumeAutoPlay() {
        if (this.isPlaying && this.settings.autoPlay && !this.autoPlayInterval) {
            this.startAutoPlay();
        }
    }
    handleKeyDown(e) {
        const handledKeys = ['ArrowLeft', 'ArrowRight', 'Home', 'End', ' ', 'Enter'];
        if (this.arrayContains(handledKeys, e.key)) {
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
                this.goToFirst();
                break;
            case 'End':
                this.goToLast();
                break;
            case ' ':
                this.toggleAutoPlay();
                break;
        }
    }
    handleTouchStart(e) {
        this.touchStartX = e.touches[0] ? e.touches[0].clientX : 0;
        this.pauseAutoPlay();
    }
    handleTouchMove(e) {
        this.touchEndX = e.touches[0] ? e.touches[0].clientX : 0;
    }
    handleTouchEnd() {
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
            const direction = distance > 0 ? 'sonraki' : 'önceki';
            const self = this;
            setTimeout(function () {
                self.announcements.textContent = 'Kaydırma ile ' + direction + ' slayta geçildi';
            }, 100);
        }
        this.touchStartX = 0;
        this.touchEndX = 0;
        this.resumeAutoPlay();
    }
    setupControls() {
        const autoPlayToggle = document.getElementById('autoPlayToggle');
        const showDotsToggle = document.getElementById('showDotsToggle');
        const showArrowsToggle = document.getElementById('showArrowsToggle');
        const infiniteToggle = document.getElementById('infiniteToggle');
        const intervalRange = document.getElementById('intervalRange');
        const intervalValue = document.getElementById('intervalValue');
        if (!autoPlayToggle || !showDotsToggle || !showArrowsToggle || !infiniteToggle || !intervalRange || !intervalValue) {
            console.warn('Some control elements not found, skipping controls setup');
            return;
        }
        const self = this;
        autoPlayToggle.addEventListener('change', function (e) {
            const target = e.target;
            self.settings.autoPlay = target.checked;
            if (self.settings.autoPlay) {
                self.startAutoPlay();
            }
            else {
                self.stopAutoPlay();
            }
            self.updateARIAAttributes();
        });
        showDotsToggle.addEventListener('change', function (e) {
            const target = e.target;
            self.settings.showDots = target.checked;
            const dotsContainer = self.container.querySelector('.carousel-dots');
            if (dotsContainer) {
                dotsContainer.style.display = target.checked ? 'flex' : 'none';
            }
        });
        showArrowsToggle.addEventListener('change', function (e) {
            const target = e.target;
            self.settings.showArrows = target.checked;
            const display = target.checked ? 'block' : 'none';
            if (self.prevBtn)
                self.prevBtn.style.display = display;
            if (self.nextBtn)
                self.nextBtn.style.display = display;
        });
        infiniteToggle.addEventListener('change', function (e) {
            const target = e.target;
            self.settings.infinite = target.checked;
            self.updateARIAAttributes();
        });
        intervalRange.addEventListener('input', function (e) {
            const target = e.target;
            self.settings.autoPlayInterval = parseInt(target.value, 10);
            intervalValue.textContent = target.value + 'ms';
            if (self.settings.autoPlay && self.isPlaying) {
                self.stopAutoPlay();
                self.startAutoPlay();
            }
        });
    }
    // Public API methods
    destroy() {
        this.stopAutoPlay();
        // Remove announcements element if we created it
        const announcements = document.getElementById('carouselAnnouncements');
        if (announcements && announcements.parentNode) {
            announcements.parentNode.removeChild(announcements);
        }
    }
    updateSettings(newSettings) {
        this.settings = this.mergeObjects(this.settings, newSettings);
        if (this.settings.autoPlay && this.isPlaying) { //yeni ayarların geçerli olması için otomatik oynatmayı durdur ve tekrar başlat
            this.stopAutoPlay();
            this.startAutoPlay();
        }
    }
    getCurrentSlide() {
        return this.currentIndex;
    }
    getTotalSlides() {
        return this.slides.length;
    }
    getSettings() {
        return this.mergeObjects({}, this.settings);
    }
}
// Initialize carousel when DOM is loaded
document.addEventListener('DOMContentLoaded', function () {
    try {
        const carousel = new AccessibleCarousel('#carousel');
        // Global access for debugging
        if (typeof window !== 'undefined') {
            window.carousel = carousel;
        }
    }
    catch (error) {
        console.error('Failed to initialize carousel:', error);
    }
});
//export default AccessibleCarousel;
//export type { CarouselSettings, SlideData };
