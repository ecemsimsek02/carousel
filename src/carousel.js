// carousel.ts - TypeScript Interface'leri ve Type Definitions
var AccessibleCarousel = /** @class */ (function () {
    function AccessibleCarousel(containerSelector, customSettings) {
        this.slides = [];
        this.dots = [];
        this.prevBtn = null;
        this.nextBtn = null;
        this.playPauseBtn = null;
        this.progressBar = null;
        // State
        this.currentIndex = 0;
        this.isTransitioning = false;
        this.autoPlayInterval = null;
        this.touchStartX = 0;
        this.touchEndX = 0;
        this.isPlaying = true;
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
        var container = document.querySelector(containerSelector);
        if (!container) {
            throw new Error('Carousel container not found: ' + containerSelector);
        }
        this.container = container;
        // Merge custom settings - ES5 uyumlu
        if (customSettings) {
            this.settings = this.mergeObjects(this.settings, customSettings);
        }
        this.initializeElements();
        this.init();
    }
    // ES5 uyumlu object merge
    AccessibleCarousel.prototype.mergeObjects = function (target, source) {
        var result = {};
        // Copy target properties
        for (var key in target) {
            if (Object.prototype.hasOwnProperty.call(target, key)) {
                result[key] = target[key];
            }
        }
        // Override with source properties
        for (var key in source) {
            if (Object.prototype.hasOwnProperty.call(source, key)) {
                result[key] = source[key];
            }
        }
        return result;
    };
    // ES5 uyumlu NodeList to Array conversion
    AccessibleCarousel.prototype.nodeListToArray = function (nodeList) {
        var array = [];
        for (var i = 0; i < nodeList.length; i++) {
            array.push(nodeList.item(i));
        }
        return array;
    };
    // ES5 uyumlu Array.includes replacement
    AccessibleCarousel.prototype.arrayContains = function (array, searchElement) {
        for (var i = 0; i < array.length; i++) {
            if (array[i] === searchElement) {
                return true;
            }
        }
        return false;
    };
    AccessibleCarousel.prototype.initializeElements = function () {
        // DOM Elements with error checking
        var track = this.container.querySelector('.carousel-track');
        if (!track)
            throw new Error('Carousel track not found');
        this.track = track;
        // Convert NodeList to Array - ES5 uyumlu
        var slideNodeList = this.container.querySelectorAll('.carousel-slide');
        this.slides = this.nodeListToArray(slideNodeList);
        if (this.slides.length === 0)
            throw new Error('No carousel slides found');
        // Convert NodeList to Array for dots - ES5 uyumlu
        var dotNodeList = this.container.querySelectorAll('.carousel-dot');
        this.dots = this.nodeListToArray(dotNodeList);
        // Navigation buttons - optional elements
        this.prevBtn = this.container.querySelector('.carousel-arrow--prev');
        this.nextBtn = this.container.querySelector('.carousel-arrow--next');
        this.playPauseBtn = this.container.querySelector('.carousel-play-pause');
        this.progressBar = this.container.querySelector('.carousel-progress-bar');
        // Create or find announcements element
        var announcements = document.getElementById('carouselAnnouncements');
        if (!announcements) {
            announcements = document.createElement('div');
            announcements.id = 'carouselAnnouncements';
            announcements.className = 'sr-only';
            announcements.setAttribute('aria-live', 'polite');
            announcements.setAttribute('aria-atomic', 'true');
            announcements.style.position = 'absolute';
            announcements.style.left = '-10000px';
            announcements.style.width = '1px';
            announcements.style.height = '1px';
            announcements.style.overflow = 'hidden';
            document.body.appendChild(announcements);
        }
        this.announcements = announcements;
    };
    AccessibleCarousel.prototype.init = function () {
        this.setupEventListeners();
        this.setupAccessibilityFeatures();
        this.updateCarousel();
        this.setupControls();
        this.announceCurrentSlide();
        if (this.settings.autoPlay) {
            this.startAutoPlay();
        }
    };
    AccessibleCarousel.prototype.setupEventListeners = function () {
        // Create bound methods to avoid context issues
        var boundGoToPrev = this.goToPrev.bind(this);
        var boundGoToNext = this.goToNext.bind(this);
        var boundToggleAutoPlay = this.toggleAutoPlay.bind(this);
        var boundHandleKeyDown = this.handleKeyDown.bind(this);
        var boundPauseAutoPlay = this.pauseAutoPlay.bind(this);
        var boundResumeAutoPlay = this.resumeAutoPlay.bind(this);
        var boundHandleTouchStart = this.handleTouchStart.bind(this);
        var boundHandleTouchMove = this.handleTouchMove.bind(this);
        var boundHandleTouchEnd = this.handleTouchEnd.bind(this);
        var boundHandleVisibilityChange = this.handleVisibilityChange.bind(this);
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
        var _loop_1 = function (i) {
            var dot = this_1.dots[i];
            var index = i;
            var boundGoToSlide = function () {
                this.goToSlide(index);
            }.bind(this_1);
            if (dot) {
                dot.addEventListener('click', boundGoToSlide);
            }
        };
        var this_1 = this;
        // Dots
        for (var i = 0; i < this.dots.length; i++) {
            _loop_1(i);
        }
        // Keyboard navigation
        this.container.addEventListener('keydown', boundHandleKeyDown);
        // Mouse events
        if (this.settings.pauseOnHover) {
            this.container.addEventListener('mouseenter', boundPauseAutoPlay);
            this.container.addEventListener('mouseleave', boundResumeAutoPlay);
        }
        // Focus events
        if (this.settings.pauseOnFocus) {
            this.container.addEventListener('focusin', boundPauseAutoPlay);
            this.container.addEventListener('focusout', boundResumeAutoPlay);
        }
        // Touch events
        this.container.addEventListener('touchstart', boundHandleTouchStart, { passive: true });
        this.container.addEventListener('touchmove', boundHandleTouchMove, { passive: true });
        this.container.addEventListener('touchend', boundHandleTouchEnd);
        // Visibility API
        document.addEventListener('visibilitychange', boundHandleVisibilityChange);
    };
    AccessibleCarousel.prototype.handleVisibilityChange = function () {
        if (document.hidden) {
            this.pauseAutoPlay();
        }
        else if (this.isPlaying) {
            this.resumeAutoPlay();
        }
    };
    AccessibleCarousel.prototype.setupAccessibilityFeatures = function () {
        this.updateARIAAttributes();
        // Add unique IDs if not present
        for (var i = 0; i < this.slides.length; i++) {
            var slide = this.slides[i];
            if (slide && !slide.id) {
                slide.id = 'slide-' + i;
            }
        }
        this.manageFocus();
    };
    AccessibleCarousel.prototype.updateARIAAttributes = function () {
        try {
            // Update carousel label
            this.container.setAttribute('aria-label', 'Resim carousel\'i - ' + this.slides.length + ' slayt, şu anda ' + (this.currentIndex + 1) + '. slayt');
            // Update slides
            for (var i = 0; i < this.slides.length; i++) {
                var slide = this.slides[i];
                var isActive = i === this.currentIndex;
                if (slide) {
                    slide.setAttribute('aria-hidden', (!isActive).toString());
                    slide.setAttribute('tabindex', isActive ? '0' : '-1');
                }
            }
            // Update dots
            for (var i = 0; i < this.dots.length; i++) {
                var dot = this.dots[i];
                var isSelected = i === this.currentIndex;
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
                var buttonLabel = this.isPlaying ? 'Otomatik oynatmayı durdur' : 'Otomatik oynatmayı başlat';
                this.playPauseBtn.setAttribute('aria-label', buttonLabel);
                // Update icon
                var playIcon = '<svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
                var pauseIcon = '<svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/></svg>';
                this.playPauseBtn.innerHTML = this.isPlaying ? pauseIcon : playIcon;
            }
        }
        catch (error) {
            console.warn('Error updating ARIA attributes:', error);
        }
    };
    // ES5 uyumlu classList.add replacement
    AccessibleCarousel.prototype.addClass = function (element, className) {
        if (element.classList) {
            element.classList.add(className);
        }
        else {
            var classes = element.className.split(' ');
            if (!this.arrayContains(classes, className)) {
                element.className = element.className + ' ' + className;
            }
        }
    };
    // ES5 uyumlu classList.remove replacement
    AccessibleCarousel.prototype.removeClass = function (element, className) {
        if (element.classList) {
            element.classList.remove(className);
        }
        else {
            var classes = element.className.split(' ');
            var filteredClasses = [];
            for (var i = 0; i < classes.length; i++) {
                if (classes[i] !== className && classes[i] !== undefined) {
                    filteredClasses.push(classes[i]);
                }
            }
            element.className = filteredClasses.join(' ');
        }
    };
    AccessibleCarousel.prototype.manageFocus = function () {
        for (var i = 0; i < this.slides.length; i++) {
            var slide = this.slides[i];
            var isActive = i === this.currentIndex;
            if (slide) {
                slide.setAttribute('tabindex', isActive ? '0' : '-1');
                var interactiveElements = slide.querySelectorAll('button, a, input, select, textarea, [tabindex="0"]');
                for (var j = 0; j < interactiveElements.length; j++) {
                    var el = interactiveElements[j];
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
    };
    AccessibleCarousel.prototype.announceCurrentSlide = function () {
        try {
            var slide = this.slideData[this.currentIndex];
            if (!slide)
                return;
            var announcement_1 = 'Slayt ' + (this.currentIndex + 1) + ' / ' + this.slides.length + ': ' + slide.title + '. ' + slide.description;
            this.announcements.textContent = '';
            var self_1 = this;
            setTimeout(function () {
                self_1.announcements.textContent = announcement_1;
            }, 100);
        }
        catch (error) {
            console.warn('Error announcing slide:', error);
        }
    };
    AccessibleCarousel.prototype.goToSlide = function (index) {
        if (this.isTransitioning || index === this.currentIndex || index < 0 || index >= this.slides.length) {
            return;
        }
        this.isTransitioning = true;
        this.currentIndex = index;
        this.updateCarousel();
        this.announceCurrentSlide();
        var self = this;
        setTimeout(function () {
            self.isTransitioning = false;
        }, 300);
    };
    AccessibleCarousel.prototype.goToNext = function () {
        if (this.isTransitioning)
            return;
        var nextIndex;
        if (this.settings.infinite) {
            nextIndex = (this.currentIndex + 1) % this.slides.length;
        }
        else {
            nextIndex = this.currentIndex < this.slides.length - 1 ?
                this.currentIndex + 1 : this.currentIndex;
        }
        this.goToSlide(nextIndex);
    };
    AccessibleCarousel.prototype.goToPrev = function () {
        if (this.isTransitioning)
            return;
        var prevIndex;
        if (this.settings.infinite) {
            prevIndex = (this.currentIndex - 1 + this.slides.length) % this.slides.length;
        }
        else {
            prevIndex = this.currentIndex > 0 ? this.currentIndex - 1 : this.currentIndex;
        }
        this.goToSlide(prevIndex);
    };
    AccessibleCarousel.prototype.goToFirst = function () {
        this.goToSlide(0);
    };
    AccessibleCarousel.prototype.goToLast = function () {
        this.goToSlide(this.slides.length - 1);
    };
    AccessibleCarousel.prototype.updateCarousel = function () {
        try {
            var translateX = -this.currentIndex * 100;
            this.track.style.transform = 'translateX(' + translateX + '%)';
            this.updateARIAAttributes();
            this.manageFocus();
            if (this.progressBar) {
                var progress = ((this.currentIndex + 1) / this.slides.length) * 100;
                this.progressBar.style.width = progress + '%';
                this.progressBar.setAttribute('aria-valuenow', (this.currentIndex + 1).toString());
                this.progressBar.setAttribute('aria-valuemax', this.slides.length.toString());
                this.progressBar.setAttribute('aria-valuetext', 'Slayt ' + (this.currentIndex + 1) + ' / ' + this.slides.length);
            }
        }
        catch (error) {
            console.warn('Error updating carousel:', error);
        }
    };
    AccessibleCarousel.prototype.toggleAutoPlay = function () {
        if (this.isPlaying) {
            this.stopAutoPlay();
        }
        else {
            this.startAutoPlay();
        }
        this.isPlaying = !this.isPlaying;
        this.updateARIAAttributes();
        var status = this.isPlaying ? 'Otomatik oynatma başlatıldı' : 'Otomatik oynatma durduruldu';
        var self = this;
        setTimeout(function () {
            self.announcements.textContent = status;
        }, 100);
    };
    AccessibleCarousel.prototype.startAutoPlay = function () {
        if (this.slides.length <= 1 || !this.settings.autoPlay)
            return;
        this.stopAutoPlay();
        var self = this;
        this.autoPlayInterval = window.setInterval(function () {
            self.goToNext();
        }, this.settings.autoPlayInterval);
        this.isPlaying = true;
    };
    AccessibleCarousel.prototype.stopAutoPlay = function () {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
        this.isPlaying = false;
    };
    AccessibleCarousel.prototype.pauseAutoPlay = function () {
        if (this.autoPlayInterval && this.isPlaying) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
    };
    AccessibleCarousel.prototype.resumeAutoPlay = function () {
        if (this.isPlaying && this.settings.autoPlay && !this.autoPlayInterval) {
            this.startAutoPlay();
        }
    };
    AccessibleCarousel.prototype.handleKeyDown = function (e) {
        var handledKeys = ['ArrowLeft', 'ArrowRight', 'Home', 'End', ' ', 'Enter'];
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
    };
    AccessibleCarousel.prototype.handleTouchStart = function (e) {
        this.touchStartX = e.touches[0] ? e.touches[0].clientX : 0;
        this.pauseAutoPlay();
    };
    AccessibleCarousel.prototype.handleTouchMove = function (e) {
        this.touchEndX = e.touches[0] ? e.touches[0].clientX : 0;
    };
    AccessibleCarousel.prototype.handleTouchEnd = function () {
        if (!this.touchStartX || !this.touchEndX)
            return;
        var distance = this.touchStartX - this.touchEndX;
        var minSwipeDistance = 50;
        if (Math.abs(distance) > minSwipeDistance) {
            if (distance > 0) {
                this.goToNext();
            }
            else {
                this.goToPrev();
            }
            var direction_1 = distance > 0 ? 'sonraki' : 'önceki';
            var self_2 = this;
            setTimeout(function () {
                self_2.announcements.textContent = 'Kaydırma ile ' + direction_1 + ' slayta geçildi';
            }, 100);
        }
        this.touchStartX = 0;
        this.touchEndX = 0;
        this.resumeAutoPlay();
    };
    AccessibleCarousel.prototype.setupControls = function () {
        var autoPlayToggle = document.getElementById('autoPlayToggle');
        var showDotsToggle = document.getElementById('showDotsToggle');
        var showArrowsToggle = document.getElementById('showArrowsToggle');
        var infiniteToggle = document.getElementById('infiniteToggle');
        var intervalRange = document.getElementById('intervalRange');
        var intervalValue = document.getElementById('intervalValue');
        if (!autoPlayToggle || !showDotsToggle || !showArrowsToggle || !infiniteToggle || !intervalRange || !intervalValue) {
            console.warn('Some control elements not found, skipping controls setup');
            return;
        }
        var self = this;
        autoPlayToggle.addEventListener('change', function (e) {
            var target = e.target;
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
            var target = e.target;
            self.settings.showDots = target.checked;
            var dotsContainer = self.container.querySelector('.carousel-dots');
            if (dotsContainer) {
                dotsContainer.style.display = target.checked ? 'flex' : 'none';
            }
        });
        showArrowsToggle.addEventListener('change', function (e) {
            var target = e.target;
            self.settings.showArrows = target.checked;
            var display = target.checked ? 'block' : 'none';
            if (self.prevBtn)
                self.prevBtn.style.display = display;
            if (self.nextBtn)
                self.nextBtn.style.display = display;
        });
        infiniteToggle.addEventListener('change', function (e) {
            var target = e.target;
            self.settings.infinite = target.checked;
            self.updateARIAAttributes();
        });
        intervalRange.addEventListener('input', function (e) {
            var target = e.target;
            self.settings.autoPlayInterval = parseInt(target.value, 10);
            intervalValue.textContent = target.value + 'ms';
            if (self.settings.autoPlay && self.isPlaying) {
                self.stopAutoPlay();
                self.startAutoPlay();
            }
        });
    };
    // Public API methods
    AccessibleCarousel.prototype.destroy = function () {
        this.stopAutoPlay();
        // Remove announcements element if we created it
        var announcements = document.getElementById('carouselAnnouncements');
        if (announcements && announcements.parentNode) {
            announcements.parentNode.removeChild(announcements);
        }
    };
    AccessibleCarousel.prototype.updateSettings = function (newSettings) {
        this.settings = this.mergeObjects(this.settings, newSettings);
        if (this.settings.autoPlay && this.isPlaying) {
            this.stopAutoPlay();
            this.startAutoPlay();
        }
    };
    AccessibleCarousel.prototype.getCurrentSlide = function () {
        return this.currentIndex;
    };
    AccessibleCarousel.prototype.getTotalSlides = function () {
        return this.slides.length;
    };
    AccessibleCarousel.prototype.getSettings = function () {
        return this.mergeObjects({}, this.settings);
    };
    return AccessibleCarousel;
}());
// Initialize carousel when DOM is loaded
document.addEventListener('DOMContentLoaded', function () {
    try {
        var carousel = new AccessibleCarousel('#carousel');
        // Global access for debugging
        if (typeof window !== 'undefined') {
            window.carousel = carousel;
        }
    }
    catch (error) {
        console.error('Failed to initialize carousel:', error);
    }
});
// Export for module usage (if using modules)
//export default AccessibleCarousel;
//export type { CarouselSettings, SlideData };
