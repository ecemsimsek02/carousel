"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __makeTemplateObject = (this && this.__makeTemplateObject) || function (cooked, raw) {
    if (Object.defineProperty) { Object.defineProperty(cooked, "raw", { value: raw }); } else { cooked.raw = raw; }
    return cooked;
};
var __esDecorate = (this && this.__esDecorate) || function (ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
        var context = {};
        for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
        for (var p in contextIn.access) context.access[p] = contextIn.access[p];
        context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
        var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
        if (kind === "accessor") {
            if (result === void 0) continue;
            if (result === null || typeof result !== "object") throw new TypeError("Object expected");
            if (_ = accept(result.get)) descriptor.get = _;
            if (_ = accept(result.set)) descriptor.set = _;
            if (_ = accept(result.init)) initializers.unshift(_);
        }
        else if (_ = accept(result)) {
            if (kind === "field") initializers.unshift(_);
            else descriptor[key] = _;
        }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
};
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __setFunctionName = (this && this.__setFunctionName) || function (f, name, prefix) {
    if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
    return Object.defineProperty(f, "name", { configurable: true, value: prefix ? "".concat(prefix, " ", name) : name });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CarouselManager = exports.AutoCarousel = void 0;
var lit_1 = require("lit");
var decorators_js_1 = require("lit/decorators.js");
var class_map_js_1 = require("lit/directives/class-map.js");
var style_map_js_1 = require("lit/directives/style-map.js");
var AutoCarousel = function () {
    var _classDecorators = [(0, decorators_js_1.customElement)('auto-carousel')];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var _classSuper = lit_1.LitElement;
    var _config_decorators;
    var _config_initializers = [];
    var _config_extraInitializers = [];
    var _slides_decorators;
    var _slides_initializers = [];
    var _slides_extraInitializers = [];
    var _currentIndex_decorators;
    var _currentIndex_initializers = [];
    var _currentIndex_extraInitializers = [];
    var _isTransitioning_decorators;
    var _isTransitioning_initializers = [];
    var _isTransitioning_extraInitializers = [];
    var _isPlaying_decorators;
    var _isPlaying_initializers = [];
    var _isPlaying_extraInitializers = [];
    var _touchStartX_decorators;
    var _touchStartX_initializers = [];
    var _touchStartX_extraInitializers = [];
    var _touchEndX_decorators;
    var _touchEndX_initializers = [];
    var _touchEndX_extraInitializers = [];
    var _isLoading_decorators;
    var _isLoading_initializers = [];
    var _isLoading_extraInitializers = [];
    var _error_decorators;
    var _error_initializers = [];
    var _error_extraInitializers = [];
    var _track_decorators;
    var _track_initializers = [];
    var _track_extraInitializers = [];
    var _announcements_decorators;
    var _announcements_initializers = [];
    var _announcements_extraInitializers = [];
    var AutoCarousel = _classThis = /** @class */ (function (_super) {
        __extends(AutoCarousel_1, _super);
        function AutoCarousel_1() {
            var _this = _super !== null && _super.apply(this, arguments) || this;
            _this.config = __runInitializers(_this, _config_initializers, {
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
            });
            _this.slides = (__runInitializers(_this, _config_extraInitializers), __runInitializers(_this, _slides_initializers, []));
            _this.currentIndex = (__runInitializers(_this, _slides_extraInitializers), __runInitializers(_this, _currentIndex_initializers, 0));
            _this.isTransitioning = (__runInitializers(_this, _currentIndex_extraInitializers), __runInitializers(_this, _isTransitioning_initializers, false));
            _this.isPlaying = (__runInitializers(_this, _isTransitioning_extraInitializers), __runInitializers(_this, _isPlaying_initializers, true));
            _this.touchStartX = (__runInitializers(_this, _isPlaying_extraInitializers), __runInitializers(_this, _touchStartX_initializers, 0));
            _this.touchEndX = (__runInitializers(_this, _touchStartX_extraInitializers), __runInitializers(_this, _touchEndX_initializers, 0));
            _this.isLoading = (__runInitializers(_this, _touchEndX_extraInitializers), __runInitializers(_this, _isLoading_initializers, false));
            _this.error = (__runInitializers(_this, _isLoading_extraInitializers), __runInitializers(_this, _error_initializers, null));
            _this.track = (__runInitializers(_this, _error_extraInitializers), __runInitializers(_this, _track_initializers, void 0));
            _this.announcements = (__runInitializers(_this, _track_extraInitializers), __runInitializers(_this, _announcements_initializers, void 0));
            _this.autoPlayInterval = (__runInitializers(_this, _announcements_extraInitializers), null);
            _this.goToNext = function () {
                if (_this.isTransitioning)
                    return;
                var nextIndex;
                if (_this.config.infinite) {
                    nextIndex = (_this.currentIndex + 1) % _this.slides.length;
                }
                else {
                    nextIndex = _this.currentIndex < _this.slides.length - 1 ?
                        _this.currentIndex + 1 : _this.currentIndex;
                }
                _this.goToSlide(nextIndex);
            };
            _this.goToPrev = function () {
                if (_this.isTransitioning)
                    return;
                var prevIndex;
                if (_this.config.infinite) {
                    prevIndex = (_this.currentIndex - 1 + _this.slides.length) % _this.slides.length;
                }
                else {
                    prevIndex = _this.currentIndex > 0 ? _this.currentIndex - 1 : _this.currentIndex;
                }
                _this.goToSlide(prevIndex);
            };
            // Auto-play methods
            _this.toggleAutoPlay = function () {
                if (_this.isPlaying) {
                    _this.stopAutoPlay();
                }
                else {
                    _this.startAutoPlay();
                }
                _this.isPlaying = !_this.isPlaying;
                var status = _this.isPlaying ? 'Otomatik oynatma başlatıldı' : 'Otomatik oynatma durduruldu';
                setTimeout(function () {
                    if (_this.announcements) {
                        _this.announcements.textContent = status;
                    }
                }, 100);
            };
            _this.pauseAutoPlay = function () {
                if (_this.autoPlayInterval !== null && _this.isPlaying) {
                    clearInterval(_this.autoPlayInterval);
                    _this.autoPlayInterval = null;
                }
            };
            _this.resumeAutoPlay = function () {
                if (_this.isPlaying && _this.config.autoplay && _this.autoPlayInterval === null) {
                    _this.startAutoPlay();
                }
            };
            // Event handlers
            _this.handleKeyDown = function (e) {
                var handledKeys = ['ArrowLeft', 'ArrowRight', 'Home', 'End', ' '];
                if (handledKeys.includes(e.key)) {
                    e.preventDefault();
                }
                switch (e.key) {
                    case 'ArrowLeft':
                        _this.goToPrev();
                        break;
                    case 'ArrowRight':
                        _this.goToNext();
                        break;
                    case 'Home':
                        _this.goToSlide(0);
                        break;
                    case 'End':
                        _this.goToSlide(_this.slides.length - 1);
                        break;
                    case ' ':
                        _this.toggleAutoPlay();
                        break;
                }
            };
            _this.handleTouchStart = function (e) {
                var _a;
                _this.touchStartX = ((_a = e.touches[0]) === null || _a === void 0 ? void 0 : _a.clientX) || 0;
                _this.pauseAutoPlay();
            };
            _this.handleTouchMove = function (e) {
                var _a;
                _this.touchEndX = ((_a = e.touches[0]) === null || _a === void 0 ? void 0 : _a.clientX) || 0;
            };
            _this.handleTouchEnd = function () {
                if (!_this.touchStartX || !_this.touchEndX)
                    return;
                var distance = _this.touchStartX - _this.touchEndX;
                var minSwipeDistance = 50;
                if (Math.abs(distance) > minSwipeDistance) {
                    if (distance > 0) {
                        _this.goToNext();
                    }
                    else {
                        _this.goToPrev();
                    }
                }
                _this.touchStartX = 0;
                _this.touchEndX = 0;
                _this.resumeAutoPlay();
            };
            _this.handleVisibilityChange = function () {
                if (document.hidden) {
                    _this.pauseAutoPlay();
                }
                else if (_this.isPlaying) {
                    _this.resumeAutoPlay();
                }
            };
            return _this;
        }
        AutoCarousel_1.prototype.connectedCallback = function () {
            _super.prototype.connectedCallback.call(this);
            this.setupEventListeners();
        };
        AutoCarousel_1.prototype.disconnectedCallback = function () {
            _super.prototype.disconnectedCallback.call(this);
            this.cleanup();
        };
        AutoCarousel_1.prototype.firstUpdated = function () {
            return __awaiter(this, void 0, void 0, function () {
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, this.loadSlides()];
                        case 1:
                            _a.sent();
                            this.updateCarousel();
                            this.announceCurrentSlide();
                            if (this.config.autoplay) {
                                this.startAutoPlay();
                            }
                            return [2 /*return*/];
                    }
                });
            });
        };
        AutoCarousel_1.prototype.setupEventListeners = function () {
            var _this = this;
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
                this.resizeObserver = new ResizeObserver(function () {
                    _this.updateCarousel();
                });
                this.resizeObserver.observe(this);
            }
        };
        AutoCarousel_1.prototype.cleanup = function () {
            var _a;
            this.stopAutoPlay();
            document.removeEventListener('visibilitychange', this.handleVisibilityChange);
            (_a = this.resizeObserver) === null || _a === void 0 ? void 0 : _a.disconnect();
        };
        AutoCarousel_1.prototype.loadSlides = function () {
            return __awaiter(this, void 0, void 0, function () {
                var response, data, error_1;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            _a.trys.push([0, 4, , 5]);
                            this.isLoading = true;
                            this.error = null;
                            // If slides are provided in config, use them
                            if (this.config.slides && this.config.slides.length > 0) {
                                this.slides = this.config.slides;
                                this.isLoading = false;
                                return [2 /*return*/];
                            }
                            if (!this.config.source) return [3 /*break*/, 3];
                            return [4 /*yield*/, fetch(this.config.source)];
                        case 1:
                            response = _a.sent();
                            if (!response.ok) {
                                throw new Error("Failed to fetch slides: ".concat(response.status, " ").concat(response.statusText));
                            }
                            return [4 /*yield*/, response.json()];
                        case 2:
                            data = _a.sent();
                            this.slides = Array.isArray(data) ? data : data.slides || [];
                            this.isLoading = false;
                            return [2 /*return*/];
                        case 3: throw new Error('No slide data provided. Use data-source or data-slides attribute.');
                        case 4:
                            error_1 = _a.sent();
                            console.error('Error loading slides:', error_1);
                            this.error = error_1 instanceof Error ? error_1.message : 'Unknown error occurred';
                            this.isLoading = false;
                            return [3 /*break*/, 5];
                        case 5: return [2 /*return*/];
                    }
                });
            });
        };
        AutoCarousel_1.prototype.renderSlides = function () {
            var _this = this;
            return this.slides.map(function (slide, index) { return (0, lit_1.html)(templateObject_2 || (templateObject_2 = __makeTemplateObject(["\n            <div \n                class=\"carousel-slide\"\n                role=\"group\"\n                aria-roledescription=\"slayt\"\n                aria-label=\"", " / ", "\"\n                id=\"slide-", "\"\n                tabindex=\"", "\"\n                aria-hidden=\"", "\"\n            >\n                <img \n                    class=\"slide-image\" \n                    src=\"", "\" \n                    alt=\"", "\"\n                    loading=\"", "\"\n                />\n                <div class=\"slide-overlay\"></div>\n                <div class=\"slide-content\">\n                    <h2 id=\"slide-", "-title\">", "</h2>\n                    <p id=\"slide-", "-desc\">", "</p>\n                    ", "\n                </div>\n            </div>\n        "], ["\n            <div \n                class=\"carousel-slide\"\n                role=\"group\"\n                aria-roledescription=\"slayt\"\n                aria-label=\"", " / ", "\"\n                id=\"slide-", "\"\n                tabindex=\"", "\"\n                aria-hidden=\"", "\"\n            >\n                <img \n                    class=\"slide-image\" \n                    src=\"", "\" \n                    alt=\"", "\"\n                    loading=\"", "\"\n                />\n                <div class=\"slide-overlay\"></div>\n                <div class=\"slide-content\">\n                    <h2 id=\"slide-", "-title\">", "</h2>\n                    <p id=\"slide-", "-desc\">", "</p>\n                    ", "\n                </div>\n            </div>\n        "])), index + 1, _this.slides.length, index, index === _this.currentIndex ? '0' : '-1', index !== _this.currentIndex, slide.image, slide.altText || slide.title, index === 0 ? 'eager' : 'lazy', index, slide.title, index, slide.description, slide.link && slide.cta ? (0, lit_1.html)(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n                        <a href=\"", "\" class=\"slide-cta\" target=\"_blank\" rel=\"noopener noreferrer\">\n                            ", "\n                        </a>\n                    "], ["\n                        <a href=\"", "\" class=\"slide-cta\" target=\"_blank\" rel=\"noopener noreferrer\">\n                            ", "\n                        </a>\n                    "])), slide.link, slide.cta) : ''); });
        };
        AutoCarousel_1.prototype.renderDots = function () {
            var _this = this;
            return this.slides.map(function (slide, index) { return (0, lit_1.html)(templateObject_3 || (templateObject_3 = __makeTemplateObject(["\n            <button \n                class=\"carousel-dot ", "\"\n                type=\"button\"\n                role=\"tab\"\n                aria-label=\"", ". slayta git: ", "\"\n                aria-controls=\"slide-", "\"\n                aria-selected=\"", "\"\n                @click=\"", "\"\n            ></button>\n        "], ["\n            <button \n                class=\"carousel-dot ", "\"\n                type=\"button\"\n                role=\"tab\"\n                aria-label=\"", ". slayta git: ", "\"\n                aria-controls=\"slide-", "\"\n                aria-selected=\"", "\"\n                @click=\"", "\"\n            ></button>\n        "])), (0, class_map_js_1.classMap)({ active: index === _this.currentIndex }), index + 1, slide.title, index, index === _this.currentIndex, function () { return _this.goToSlide(index); }); });
        };
        AutoCarousel_1.prototype.render = function () {
            if (this.isLoading) {
                return (0, lit_1.html)(templateObject_4 || (templateObject_4 = __makeTemplateObject(["\n                <div class=\"carousel\" style=\"", "\">\n                    <div class=\"carousel-loading\">\n                        <div class=\"loading-spinner\"></div>\n                        <div>Y\u00FCkleniyor...</div>\n                    </div>\n                </div>\n            "], ["\n                <div class=\"carousel\" style=\"", "\">\n                    <div class=\"carousel-loading\">\n                        <div class=\"loading-spinner\"></div>\n                        <div>Y\u00FCkleniyor...</div>\n                    </div>\n                </div>\n            "])), (0, style_map_js_1.styleMap)({ '--carousel-height': this.config.height }));
            }
            if (this.error) {
                return (0, lit_1.html)(templateObject_5 || (templateObject_5 = __makeTemplateObject(["\n                <div class=\"carousel\" style=\"", "\">\n                    <div class=\"carousel-error\">\n                        <div>\n                            <div style=\"font-size: 2rem; margin-bottom: 0.5rem;\">\u26A0\uFE0F</div>\n                            <div>Carousel y\u00FCklenemedi:</div>\n                            <div style=\"font-size: 0.9rem; margin-top: 0.5rem; opacity: 0.8;\">", "</div>\n                        </div>\n                    </div>\n                </div>\n            "], ["\n                <div class=\"carousel\" style=\"", "\">\n                    <div class=\"carousel-error\">\n                        <div>\n                            <div style=\"font-size: 2rem; margin-bottom: 0.5rem;\">\u26A0\uFE0F</div>\n                            <div>Carousel y\u00FCklenemedi:</div>\n                            <div style=\"font-size: 0.9rem; margin-top: 0.5rem; opacity: 0.8;\">", "</div>\n                        </div>\n                    </div>\n                </div>\n            "])), (0, style_map_js_1.styleMap)({ '--carousel-height': this.config.height }), this.error);
            }
            if (!this.slides.length) {
                return (0, lit_1.html)(templateObject_6 || (templateObject_6 = __makeTemplateObject(["\n                <div class=\"carousel\" style=\"", "\">\n                    <div class=\"carousel-error\">\n                        <div>\n                            <div style=\"font-size: 2rem; margin-bottom: 0.5rem;\">\uD83D\uDCF7</div>\n                            <div>G\u00F6sterilecek slayt bulunamad\u0131</div>\n                        </div>\n                    </div>\n                </div>\n            "], ["\n                <div class=\"carousel\" style=\"", "\">\n                    <div class=\"carousel-error\">\n                        <div>\n                            <div style=\"font-size: 2rem; margin-bottom: 0.5rem;\">\uD83D\uDCF7</div>\n                            <div>G\u00F6sterilecek slayt bulunamad\u0131</div>\n                        </div>\n                    </div>\n                </div>\n            "])), (0, style_map_js_1.styleMap)({ '--carousel-height': this.config.height }));
            }
            var trackStyle = {
                transform: "translateX(-".concat(this.currentIndex * 100, "%)")
            };
            var progressWidth = ((this.currentIndex + 1) / this.slides.length) * 100;
            var carouselStyle = {
                '--carousel-height': this.config.height,
                '--carousel-height-mobile': this.config.theme === 'compact' ? '200px' : '300px'
            };
            return (0, lit_1.html)(templateObject_13 || (templateObject_13 = __makeTemplateObject(["\n            <div \n                class=\"carousel\"\n                role=\"region\"\n                aria-label=\"Resim carousel'i - ", " slayt\"\n                aria-roledescription=\"carousel\"\n                tabindex=\"0\"\n                style=\"", "\"\n            >\n                <!-- Announcements -->\n                <div id=\"announcements\" aria-live=\"polite\" aria-atomic=\"true\" class=\"sr-only\"></div>\n\n                <!-- Track -->\n                <div \n                    class=\"carousel-track\"\n                    role=\"group\"\n                    aria-label=\"Carousel slaytlar\u0131\"\n                    style=\"", "\"\n                >\n                    ", "\n                </div>\n\n                <!-- Arrows -->\n                ", "\n\n                <!-- Dots -->\n                ", "\n\n                <!-- Play/Pause -->\n                ", "\n\n                <!-- Progress -->\n                ", "\n            </div>\n        "], ["\n            <div \n                class=\"carousel\"\n                role=\"region\"\n                aria-label=\"Resim carousel'i - ", " slayt\"\n                aria-roledescription=\"carousel\"\n                tabindex=\"0\"\n                style=\"", "\"\n            >\n                <!-- Announcements -->\n                <div id=\"announcements\" aria-live=\"polite\" aria-atomic=\"true\" class=\"sr-only\"></div>\n\n                <!-- Track -->\n                <div \n                    class=\"carousel-track\"\n                    role=\"group\"\n                    aria-label=\"Carousel slaytlar\u0131\"\n                    style=\"", "\"\n                >\n                    ", "\n                </div>\n\n                <!-- Arrows -->\n                ", "\n\n                <!-- Dots -->\n                ", "\n\n                <!-- Play/Pause -->\n                ", "\n\n                <!-- Progress -->\n                ", "\n            </div>\n        "])), this.slides.length, (0, style_map_js_1.styleMap)(carouselStyle), (0, style_map_js_1.styleMap)(trackStyle), this.renderSlides(), this.config.showArrows ? (0, lit_1.html)(templateObject_7 || (templateObject_7 = __makeTemplateObject(["\n                    <button \n                        class=\"carousel-arrow carousel-arrow--prev\"\n                        type=\"button\"\n                        aria-label=\"\u00D6nceki slayta git\"\n                        ?disabled=\"", "\"\n                        @click=\"", "\"\n                    >\n                        <svg width=\"24\" height=\"24\" fill=\"none\" stroke=\"currentColor\" viewBox=\"0 0 24 24\" aria-hidden=\"true\">\n                            <path stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"m15 18-6-6 6-6\"/>\n                        </svg>\n                    </button>\n                    \n                    <button \n                        class=\"carousel-arrow carousel-arrow--next\"\n                        type=\"button\"\n                        aria-label=\"Sonraki slayta git\"\n                        ?disabled=\"", "\"\n                        @click=\"", "\"\n                    >\n                        <svg width=\"24\" height=\"24\" fill=\"none\" stroke=\"currentColor\" viewBox=\"0 0 24 24\" aria-hidden=\"true\">\n                            <path stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"m9 18 6-6-6-6\"/>\n                        </svg>\n                    </button>\n                "], ["\n                    <button \n                        class=\"carousel-arrow carousel-arrow--prev\"\n                        type=\"button\"\n                        aria-label=\"\u00D6nceki slayta git\"\n                        ?disabled=\"", "\"\n                        @click=\"", "\"\n                    >\n                        <svg width=\"24\" height=\"24\" fill=\"none\" stroke=\"currentColor\" viewBox=\"0 0 24 24\" aria-hidden=\"true\">\n                            <path stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"m15 18-6-6 6-6\"/>\n                        </svg>\n                    </button>\n                    \n                    <button \n                        class=\"carousel-arrow carousel-arrow--next\"\n                        type=\"button\"\n                        aria-label=\"Sonraki slayta git\"\n                        ?disabled=\"", "\"\n                        @click=\"", "\"\n                    >\n                        <svg width=\"24\" height=\"24\" fill=\"none\" stroke=\"currentColor\" viewBox=\"0 0 24 24\" aria-hidden=\"true\">\n                            <path stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"m9 18 6-6-6-6\"/>\n                        </svg>\n                    </button>\n                "])), !this.config.infinite && this.currentIndex === 0, this.goToPrev, !this.config.infinite && this.currentIndex === this.slides.length - 1, this.goToNext) : '', this.config.showDots ? (0, lit_1.html)(templateObject_8 || (templateObject_8 = __makeTemplateObject(["\n                    <nav class=\"carousel-dots\" role=\"tablist\" aria-label=\"Slayt se\u00E7ici\">\n                        ", "\n                    </nav>\n                "], ["\n                    <nav class=\"carousel-dots\" role=\"tablist\" aria-label=\"Slayt se\u00E7ici\">\n                        ", "\n                    </nav>\n                "])), this.renderDots()) : '', this.config.showPlayPause ? (0, lit_1.html)(templateObject_11 || (templateObject_11 = __makeTemplateObject(["\n                    <button \n                        class=\"carousel-play-pause\"\n                        type=\"button\"\n                        aria-label=\"", "\"\n                        @click=\"", "\"\n                    >\n                        ", "\n                    </button>\n                "], ["\n                    <button \n                        class=\"carousel-play-pause\"\n                        type=\"button\"\n                        aria-label=\"", "\"\n                        @click=\"", "\"\n                    >\n                        ", "\n                    </button>\n                "])), this.isPlaying ? 'Otomatik oynatmayı durdur' : 'Otomatik oynatmayı başlat', this.toggleAutoPlay, this.isPlaying ? (0, lit_1.html)(templateObject_9 || (templateObject_9 = __makeTemplateObject(["\n                            <svg width=\"20\" height=\"20\" fill=\"currentColor\" viewBox=\"0 0 24 24\" aria-hidden=\"true\">\n                                <path d=\"M6 4h4v16H6V4zm8 0h4v16h-4V4z\"/>\n                            </svg>\n                        "], ["\n                            <svg width=\"20\" height=\"20\" fill=\"currentColor\" viewBox=\"0 0 24 24\" aria-hidden=\"true\">\n                                <path d=\"M6 4h4v16H6V4zm8 0h4v16h-4V4z\"/>\n                            </svg>\n                        "]))) : (0, lit_1.html)(templateObject_10 || (templateObject_10 = __makeTemplateObject(["\n                            <svg width=\"20\" height=\"20\" fill=\"currentColor\" viewBox=\"0 0 24 24\" aria-hidden=\"true\">\n                                <path d=\"M8 5v14l11-7z\"/>\n                            </svg>\n                        "], ["\n                            <svg width=\"20\" height=\"20\" fill=\"currentColor\" viewBox=\"0 0 24 24\" aria-hidden=\"true\">\n                                <path d=\"M8 5v14l11-7z\"/>\n                            </svg>\n                        "])))) : '', this.config.showProgress ? (0, lit_1.html)(templateObject_12 || (templateObject_12 = __makeTemplateObject(["\n                    <div \n                        class=\"carousel-progress\" \n                        role=\"progressbar\" \n                        aria-label=\"Carousel ilerleme durumu\"\n                        aria-valuenow=\"", "\"\n                        aria-valuemin=\"1\"\n                        aria-valuemax=\"", "\"\n                    >\n                        <div \n                            class=\"carousel-progress-bar\" \n                            style=\"", "\"\n                        ></div>\n                    </div>\n                "], ["\n                    <div \n                        class=\"carousel-progress\" \n                        role=\"progressbar\" \n                        aria-label=\"Carousel ilerleme durumu\"\n                        aria-valuenow=\"", "\"\n                        aria-valuemin=\"1\"\n                        aria-valuemax=\"", "\"\n                    >\n                        <div \n                            class=\"carousel-progress-bar\" \n                            style=\"", "\"\n                        ></div>\n                    </div>\n                "])), this.currentIndex + 1, this.slides.length, (0, style_map_js_1.styleMap)({ width: "".concat(progressWidth, "%") })) : '');
        };
        // Navigation methods
        AutoCarousel_1.prototype.goToSlide = function (index) {
            var _this = this;
            if (this.isTransitioning || index === this.currentIndex ||
                index < 0 || index >= this.slides.length) {
                return;
            }
            this.isTransitioning = true;
            this.currentIndex = index;
            this.updateCarousel();
            this.announceCurrentSlide();
            setTimeout(function () {
                _this.isTransitioning = false;
            }, 300);
        };
        AutoCarousel_1.prototype.updateCarousel = function () {
            this.requestUpdate();
        };
        AutoCarousel_1.prototype.announceCurrentSlide = function () {
            var _this = this;
            if (!this.announcements || !this.slides.length)
                return;
            var slide = this.slides[this.currentIndex];
            if (!slide)
                return;
            var announcement = "Slayt ".concat(this.currentIndex + 1, " / ").concat(this.slides.length, ": ").concat(slide.title, ". ").concat(slide.description);
            this.announcements.textContent = '';
            setTimeout(function () {
                if (_this.announcements) {
                    _this.announcements.textContent = announcement;
                }
            }, 100);
        };
        AutoCarousel_1.prototype.startAutoPlay = function () {
            var _this = this;
            if (this.slides.length <= 1 || !this.config.autoplay)
                return;
            this.stopAutoPlay();
            this.autoPlayInterval = window.setInterval(function () {
                _this.goToNext();
            }, this.config.duration);
            this.isPlaying = true;
        };
        AutoCarousel_1.prototype.stopAutoPlay = function () {
            if (this.autoPlayInterval !== null) {
                clearInterval(this.autoPlayInterval);
                this.autoPlayInterval = null;
            }
            this.isPlaying = false;
        };
        return AutoCarousel_1;
    }(_classSuper));
    __setFunctionName(_classThis, "AutoCarousel");
    (function () {
        var _a;
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create((_a = _classSuper[Symbol.metadata]) !== null && _a !== void 0 ? _a : null) : void 0;
        _config_decorators = [(0, decorators_js_1.property)({ type: Object })];
        _slides_decorators = [(0, decorators_js_1.state)()];
        _currentIndex_decorators = [(0, decorators_js_1.state)()];
        _isTransitioning_decorators = [(0, decorators_js_1.state)()];
        _isPlaying_decorators = [(0, decorators_js_1.state)()];
        _touchStartX_decorators = [(0, decorators_js_1.state)()];
        _touchEndX_decorators = [(0, decorators_js_1.state)()];
        _isLoading_decorators = [(0, decorators_js_1.state)()];
        _error_decorators = [(0, decorators_js_1.state)()];
        _track_decorators = [(0, decorators_js_1.query)('.carousel-track')];
        _announcements_decorators = [(0, decorators_js_1.query)('#announcements')];
        __esDecorate(null, null, _config_decorators, { kind: "field", name: "config", static: false, private: false, access: { has: function (obj) { return "config" in obj; }, get: function (obj) { return obj.config; }, set: function (obj, value) { obj.config = value; } }, metadata: _metadata }, _config_initializers, _config_extraInitializers);
        __esDecorate(null, null, _slides_decorators, { kind: "field", name: "slides", static: false, private: false, access: { has: function (obj) { return "slides" in obj; }, get: function (obj) { return obj.slides; }, set: function (obj, value) { obj.slides = value; } }, metadata: _metadata }, _slides_initializers, _slides_extraInitializers);
        __esDecorate(null, null, _currentIndex_decorators, { kind: "field", name: "currentIndex", static: false, private: false, access: { has: function (obj) { return "currentIndex" in obj; }, get: function (obj) { return obj.currentIndex; }, set: function (obj, value) { obj.currentIndex = value; } }, metadata: _metadata }, _currentIndex_initializers, _currentIndex_extraInitializers);
        __esDecorate(null, null, _isTransitioning_decorators, { kind: "field", name: "isTransitioning", static: false, private: false, access: { has: function (obj) { return "isTransitioning" in obj; }, get: function (obj) { return obj.isTransitioning; }, set: function (obj, value) { obj.isTransitioning = value; } }, metadata: _metadata }, _isTransitioning_initializers, _isTransitioning_extraInitializers);
        __esDecorate(null, null, _isPlaying_decorators, { kind: "field", name: "isPlaying", static: false, private: false, access: { has: function (obj) { return "isPlaying" in obj; }, get: function (obj) { return obj.isPlaying; }, set: function (obj, value) { obj.isPlaying = value; } }, metadata: _metadata }, _isPlaying_initializers, _isPlaying_extraInitializers);
        __esDecorate(null, null, _touchStartX_decorators, { kind: "field", name: "touchStartX", static: false, private: false, access: { has: function (obj) { return "touchStartX" in obj; }, get: function (obj) { return obj.touchStartX; }, set: function (obj, value) { obj.touchStartX = value; } }, metadata: _metadata }, _touchStartX_initializers, _touchStartX_extraInitializers);
        __esDecorate(null, null, _touchEndX_decorators, { kind: "field", name: "touchEndX", static: false, private: false, access: { has: function (obj) { return "touchEndX" in obj; }, get: function (obj) { return obj.touchEndX; }, set: function (obj, value) { obj.touchEndX = value; } }, metadata: _metadata }, _touchEndX_initializers, _touchEndX_extraInitializers);
        __esDecorate(null, null, _isLoading_decorators, { kind: "field", name: "isLoading", static: false, private: false, access: { has: function (obj) { return "isLoading" in obj; }, get: function (obj) { return obj.isLoading; }, set: function (obj, value) { obj.isLoading = value; } }, metadata: _metadata }, _isLoading_initializers, _isLoading_extraInitializers);
        __esDecorate(null, null, _error_decorators, { kind: "field", name: "error", static: false, private: false, access: { has: function (obj) { return "error" in obj; }, get: function (obj) { return obj.error; }, set: function (obj, value) { obj.error = value; } }, metadata: _metadata }, _error_initializers, _error_extraInitializers);
        __esDecorate(null, null, _track_decorators, { kind: "field", name: "track", static: false, private: false, access: { has: function (obj) { return "track" in obj; }, get: function (obj) { return obj.track; }, set: function (obj, value) { obj.track = value; } }, metadata: _metadata }, _track_initializers, _track_extraInitializers);
        __esDecorate(null, null, _announcements_decorators, { kind: "field", name: "announcements", static: false, private: false, access: { has: function (obj) { return "announcements" in obj; }, get: function (obj) { return obj.announcements; }, set: function (obj, value) { obj.announcements = value; } }, metadata: _metadata }, _announcements_initializers, _announcements_extraInitializers);
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        AutoCarousel = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
    })();
    _classThis.styles = (0, lit_1.css)(templateObject_14 || (templateObject_14 = __makeTemplateObject(["\n        :host {\n            display: block;\n            width: 100%;\n            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\n        }\n\n        * {\n            margin: 0;\n            padding: 0;\n            box-sizing: border-box;\n        }\n\n        .sr-only {\n            position: absolute;\n            width: 1px;\n            height: 1px;\n            padding: 0;\n            margin: -1px;\n            overflow: hidden;\n            clip: rect(0, 0, 0, 0);\n            white-space: nowrap;\n            border: 0;\n        }\n\n        .carousel {\n            position: relative;\n            width: 100%;\n            height: var(--carousel-height, 400px);\n            background: #ffffff;\n            border-radius: 1rem;\n            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);\n            overflow: hidden;\n            cursor: grab;\n            outline: none;\n            border: 2px solid transparent;\n        }\n\n        .carousel:focus-visible {\n            border-color: #3b82f6;\n            box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);\n            outline: none;\n        }\n\n        .carousel:active {\n            cursor: grabbing;\n        }\n\n        .carousel-track {\n            display: flex;\n            height: 100%;\n            transition: transform 0.3s ease-out;\n        }\n\n        .carousel-slide {\n            min-width: 100%;\n            height: 100%;\n            position: relative;\n            display: flex;\n            align-items: center;\n            justify-content: center;\n        }\n\n        .slide-image {\n            position: absolute;\n            inset: 0;\n            width: 100%;\n            height: 100%;\n            object-fit: cover;\n            z-index: 1;\n        }\n\n        .slide-overlay {\n            position: absolute;\n            inset: 0;\n            background: linear-gradient(135deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.3) 100%);\n            z-index: 2;\n        }\n\n        .slide-content {\n            position: relative;\n            text-align: center;\n            color: #ffffff;\n            z-index: 10;\n            padding: 2rem;\n            max-width: 600px;\n        }\n\n        .slide-content h2 {\n            font-size: 2.5rem;\n            font-weight: 700;\n            margin-bottom: 1rem;\n            text-shadow: 2px 2px 4px rgba(0,0,0,0.5);\n        }\n\n        .slide-content p {\n            font-size: 1.2rem;\n            opacity: 0.95;\n            line-height: 1.6;\n            text-shadow: 1px 1px 2px rgba(0,0,0,0.5);\n            margin-bottom: 1.5rem;\n        }\n\n        .slide-cta {\n            display: inline-block;\n            background: rgba(255, 255, 255, 0.9);\n            color: #374151;\n            padding: 0.75rem 1.5rem;\n            border-radius: 0.5rem;\n            text-decoration: none;\n            font-weight: 600;\n            transition: all 0.2s ease;\n            backdrop-filter: blur(10px);\n        }\n\n        .slide-cta:hover {\n            background: #ffffff;\n            transform: translateY(-2px);\n            box-shadow: 0 4px 12px rgba(0,0,0,0.2);\n        }\n\n        /* Navigation Arrows */\n        .carousel-arrow {\n            position: absolute;\n            top: 50%;\n            transform: translateY(-50%);\n            background: rgba(255, 255, 255, 0.2);\n            border: 2px solid transparent;\n            color: #ffffff;\n            width: 3.5rem;\n            height: 3.5rem;\n            border-radius: 50%;\n            cursor: pointer;\n            backdrop-filter: blur(10px);\n            transition: all 0.2s ease;\n            z-index: 20;\n            display: flex;\n            align-items: center;\n            justify-content: center;\n        }\n\n        .carousel-arrow:focus-visible {\n            border-color: #3b82f6;\n            box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);\n            outline: none;\n        }\n\n        .carousel-arrow:hover:not(:disabled) {\n            background: rgba(255, 255, 255, 0.3);\n            transform: translateY(-50%) scale(1.1);\n        }\n\n        .carousel-arrow:disabled {\n            opacity: 0.5;\n            cursor: not-allowed;\n        }\n\n        .carousel-arrow--prev {\n            left: 1rem;\n        }\n\n        .carousel-arrow--next {\n            right: 1rem;\n        }\n\n        /* Play/Pause Button */\n        .carousel-play-pause {\n            position: absolute;\n            top: 1rem;\n            right: 1rem;\n            background: rgba(255, 255, 255, 0.2);\n            border: 2px solid transparent;\n            color: #ffffff;\n            width: 3rem;\n            height: 3rem;\n            border-radius: 50%;\n            cursor: pointer;\n            backdrop-filter: blur(10px);\n            transition: all 0.2s ease;\n            z-index: 20;\n            display: flex;\n            align-items: center;\n            justify-content: center;\n        }\n\n        .carousel-play-pause:focus-visible {\n            border-color: #3b82f6;\n            box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);\n            outline: none;\n        }\n\n        .carousel-play-pause:hover {\n            background: rgba(255, 255, 255, 0.3);\n        }\n\n        /* Dots */\n        .carousel-dots {\n            position: absolute;\n            bottom: 1.5rem;\n            left: 50%;\n            transform: translateX(-50%);\n            display: flex;\n            gap: 0.75rem;\n            z-index: 20;\n        }\n\n        .carousel-dot {\n            width: 0.875rem;\n            height: 0.875rem;\n            border-radius: 50%;\n            border: 2px solid transparent;\n            background: rgba(255, 255, 255, 0.5);\n            cursor: pointer;\n            transition: all 0.2s ease;\n        }\n\n        .carousel-dot:focus-visible {\n            border-color: #3b82f6;\n            box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);\n            outline: none;\n        }\n\n        .carousel-dot:hover {\n            background: rgba(255, 255, 255, 0.75);\n            transform: scale(1.1);\n        }\n\n        .carousel-dot.active {\n            background: #ffffff;\n            transform: scale(1.25);\n            box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.3);\n        }\n\n        /* Progress Bar */\n        .carousel-progress {\n            position: absolute;\n            bottom: 0;\n            left: 0;\n            width: 100%;\n            height: 4px;\n            background: rgba(0, 0, 0, 0.2);\n            z-index: 20;\n        }\n\n        .carousel-progress-bar {\n            height: 100%;\n            background: rgba(255, 255, 255, 0.8);\n            transition: width 0.3s ease;\n        }\n\n        /* Loading & Error States */\n        .carousel-loading,\n        .carousel-error {\n            display: flex;\n            align-items: center;\n            justify-content: center;\n            height: 100%;\n            border-radius: 1rem;\n            text-align: center;\n        }\n\n        .carousel-loading {\n            background: linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%);\n        }\n\n        .carousel-error {\n            background: #fee2e2;\n            color: #dc2626;\n            border: 2px solid #fecaca;\n        }\n\n        .loading-spinner {\n            width: 2rem;\n            height: 2rem;\n            border: 2px solid #e5e7eb;\n            border-top: 2px solid #3b82f6;\n            border-radius: 50%;\n            animation: spin 1s linear infinite;\n            margin-right: 0.75rem;\n        }\n\n        @keyframes spin {\n            0% { transform: rotate(0deg); }\n            100% { transform: rotate(360deg); }\n        }\n\n        /* Theme Variations */\n        :host(.theme-minimal) .carousel-arrow,\n        :host(.theme-minimal) .carousel-play-pause,\n        :host(.theme-minimal) .carousel-dots {\n            display: none;\n        }\n\n        :host(.theme-compact) .carousel {\n            height: var(--carousel-height, 250px);\n        }\n\n        :host(.theme-compact) .slide-content h2 {\n            font-size: 1.8rem;\n        }\n\n        :host(.theme-compact) .slide-content p {\n            font-size: 1rem;\n        }\n\n        /* Responsive Design */\n        @media (max-width: 1024px) {\n            .slide-content h2 {\n                font-size: 2.2rem;\n            }\n            \n            .slide-content p {\n                font-size: 1.1rem;\n            }\n        }\n\n        @media (max-width: 768px) {\n            .carousel {\n                height: var(--carousel-height-mobile, 350px);\n            }\n            \n            .slide-content {\n                padding: 1.5rem;\n            }\n            \n            .slide-content h2 {\n                font-size: 1.8rem;\n            }\n\n            .slide-content p {\n                font-size: 1rem;\n            }\n            \n            .carousel-arrow {\n                width: 3rem;\n                height: 3rem;\n            }\n            \n            .carousel-arrow--prev {\n                left: 0.75rem;\n            }\n            \n            .carousel-arrow--next {\n                right: 0.75rem;\n            }\n        }\n\n        @media (max-width: 480px) {\n            .carousel {\n                height: var(--carousel-height-mobile, 300px);\n                border-radius: 0.5rem;\n            }\n            \n            .slide-content {\n                padding: 1rem;\n            }\n            \n            .slide-content h2 {\n                font-size: 1.5rem;\n            }\n\n            .slide-content p {\n                font-size: 0.9rem;\n            }\n            \n            .carousel-arrow {\n                width: 2.5rem;\n                height: 2.5rem;\n            }\n            \n            .carousel-dots {\n                gap: 0.5rem;\n                bottom: 1rem;\n            }\n            \n            .carousel-dot {\n                width: 0.75rem;\n                height: 0.75rem;\n            }\n        }\n\n        /* Accessibility */\n        @media (prefers-reduced-motion: reduce) {\n            .carousel-track {\n                transition: none !important;\n            }\n            \n            * {\n                transition: none !important;\n                animation: none !important;\n            }\n        }\n\n        @media (prefers-contrast: high) {\n            .carousel {\n                border: 3px solid;\n            }\n            \n            .carousel-arrow,\n            .carousel-dot {\n                border: 2px solid;\n            }\n        }\n    "], ["\n        :host {\n            display: block;\n            width: 100%;\n            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\n        }\n\n        * {\n            margin: 0;\n            padding: 0;\n            box-sizing: border-box;\n        }\n\n        .sr-only {\n            position: absolute;\n            width: 1px;\n            height: 1px;\n            padding: 0;\n            margin: -1px;\n            overflow: hidden;\n            clip: rect(0, 0, 0, 0);\n            white-space: nowrap;\n            border: 0;\n        }\n\n        .carousel {\n            position: relative;\n            width: 100%;\n            height: var(--carousel-height, 400px);\n            background: #ffffff;\n            border-radius: 1rem;\n            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);\n            overflow: hidden;\n            cursor: grab;\n            outline: none;\n            border: 2px solid transparent;\n        }\n\n        .carousel:focus-visible {\n            border-color: #3b82f6;\n            box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);\n            outline: none;\n        }\n\n        .carousel:active {\n            cursor: grabbing;\n        }\n\n        .carousel-track {\n            display: flex;\n            height: 100%;\n            transition: transform 0.3s ease-out;\n        }\n\n        .carousel-slide {\n            min-width: 100%;\n            height: 100%;\n            position: relative;\n            display: flex;\n            align-items: center;\n            justify-content: center;\n        }\n\n        .slide-image {\n            position: absolute;\n            inset: 0;\n            width: 100%;\n            height: 100%;\n            object-fit: cover;\n            z-index: 1;\n        }\n\n        .slide-overlay {\n            position: absolute;\n            inset: 0;\n            background: linear-gradient(135deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.3) 100%);\n            z-index: 2;\n        }\n\n        .slide-content {\n            position: relative;\n            text-align: center;\n            color: #ffffff;\n            z-index: 10;\n            padding: 2rem;\n            max-width: 600px;\n        }\n\n        .slide-content h2 {\n            font-size: 2.5rem;\n            font-weight: 700;\n            margin-bottom: 1rem;\n            text-shadow: 2px 2px 4px rgba(0,0,0,0.5);\n        }\n\n        .slide-content p {\n            font-size: 1.2rem;\n            opacity: 0.95;\n            line-height: 1.6;\n            text-shadow: 1px 1px 2px rgba(0,0,0,0.5);\n            margin-bottom: 1.5rem;\n        }\n\n        .slide-cta {\n            display: inline-block;\n            background: rgba(255, 255, 255, 0.9);\n            color: #374151;\n            padding: 0.75rem 1.5rem;\n            border-radius: 0.5rem;\n            text-decoration: none;\n            font-weight: 600;\n            transition: all 0.2s ease;\n            backdrop-filter: blur(10px);\n        }\n\n        .slide-cta:hover {\n            background: #ffffff;\n            transform: translateY(-2px);\n            box-shadow: 0 4px 12px rgba(0,0,0,0.2);\n        }\n\n        /* Navigation Arrows */\n        .carousel-arrow {\n            position: absolute;\n            top: 50%;\n            transform: translateY(-50%);\n            background: rgba(255, 255, 255, 0.2);\n            border: 2px solid transparent;\n            color: #ffffff;\n            width: 3.5rem;\n            height: 3.5rem;\n            border-radius: 50%;\n            cursor: pointer;\n            backdrop-filter: blur(10px);\n            transition: all 0.2s ease;\n            z-index: 20;\n            display: flex;\n            align-items: center;\n            justify-content: center;\n        }\n\n        .carousel-arrow:focus-visible {\n            border-color: #3b82f6;\n            box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);\n            outline: none;\n        }\n\n        .carousel-arrow:hover:not(:disabled) {\n            background: rgba(255, 255, 255, 0.3);\n            transform: translateY(-50%) scale(1.1);\n        }\n\n        .carousel-arrow:disabled {\n            opacity: 0.5;\n            cursor: not-allowed;\n        }\n\n        .carousel-arrow--prev {\n            left: 1rem;\n        }\n\n        .carousel-arrow--next {\n            right: 1rem;\n        }\n\n        /* Play/Pause Button */\n        .carousel-play-pause {\n            position: absolute;\n            top: 1rem;\n            right: 1rem;\n            background: rgba(255, 255, 255, 0.2);\n            border: 2px solid transparent;\n            color: #ffffff;\n            width: 3rem;\n            height: 3rem;\n            border-radius: 50%;\n            cursor: pointer;\n            backdrop-filter: blur(10px);\n            transition: all 0.2s ease;\n            z-index: 20;\n            display: flex;\n            align-items: center;\n            justify-content: center;\n        }\n\n        .carousel-play-pause:focus-visible {\n            border-color: #3b82f6;\n            box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);\n            outline: none;\n        }\n\n        .carousel-play-pause:hover {\n            background: rgba(255, 255, 255, 0.3);\n        }\n\n        /* Dots */\n        .carousel-dots {\n            position: absolute;\n            bottom: 1.5rem;\n            left: 50%;\n            transform: translateX(-50%);\n            display: flex;\n            gap: 0.75rem;\n            z-index: 20;\n        }\n\n        .carousel-dot {\n            width: 0.875rem;\n            height: 0.875rem;\n            border-radius: 50%;\n            border: 2px solid transparent;\n            background: rgba(255, 255, 255, 0.5);\n            cursor: pointer;\n            transition: all 0.2s ease;\n        }\n\n        .carousel-dot:focus-visible {\n            border-color: #3b82f6;\n            box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);\n            outline: none;\n        }\n\n        .carousel-dot:hover {\n            background: rgba(255, 255, 255, 0.75);\n            transform: scale(1.1);\n        }\n\n        .carousel-dot.active {\n            background: #ffffff;\n            transform: scale(1.25);\n            box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.3);\n        }\n\n        /* Progress Bar */\n        .carousel-progress {\n            position: absolute;\n            bottom: 0;\n            left: 0;\n            width: 100%;\n            height: 4px;\n            background: rgba(0, 0, 0, 0.2);\n            z-index: 20;\n        }\n\n        .carousel-progress-bar {\n            height: 100%;\n            background: rgba(255, 255, 255, 0.8);\n            transition: width 0.3s ease;\n        }\n\n        /* Loading & Error States */\n        .carousel-loading,\n        .carousel-error {\n            display: flex;\n            align-items: center;\n            justify-content: center;\n            height: 100%;\n            border-radius: 1rem;\n            text-align: center;\n        }\n\n        .carousel-loading {\n            background: linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%);\n        }\n\n        .carousel-error {\n            background: #fee2e2;\n            color: #dc2626;\n            border: 2px solid #fecaca;\n        }\n\n        .loading-spinner {\n            width: 2rem;\n            height: 2rem;\n            border: 2px solid #e5e7eb;\n            border-top: 2px solid #3b82f6;\n            border-radius: 50%;\n            animation: spin 1s linear infinite;\n            margin-right: 0.75rem;\n        }\n\n        @keyframes spin {\n            0% { transform: rotate(0deg); }\n            100% { transform: rotate(360deg); }\n        }\n\n        /* Theme Variations */\n        :host(.theme-minimal) .carousel-arrow,\n        :host(.theme-minimal) .carousel-play-pause,\n        :host(.theme-minimal) .carousel-dots {\n            display: none;\n        }\n\n        :host(.theme-compact) .carousel {\n            height: var(--carousel-height, 250px);\n        }\n\n        :host(.theme-compact) .slide-content h2 {\n            font-size: 1.8rem;\n        }\n\n        :host(.theme-compact) .slide-content p {\n            font-size: 1rem;\n        }\n\n        /* Responsive Design */\n        @media (max-width: 1024px) {\n            .slide-content h2 {\n                font-size: 2.2rem;\n            }\n            \n            .slide-content p {\n                font-size: 1.1rem;\n            }\n        }\n\n        @media (max-width: 768px) {\n            .carousel {\n                height: var(--carousel-height-mobile, 350px);\n            }\n            \n            .slide-content {\n                padding: 1.5rem;\n            }\n            \n            .slide-content h2 {\n                font-size: 1.8rem;\n            }\n\n            .slide-content p {\n                font-size: 1rem;\n            }\n            \n            .carousel-arrow {\n                width: 3rem;\n                height: 3rem;\n            }\n            \n            .carousel-arrow--prev {\n                left: 0.75rem;\n            }\n            \n            .carousel-arrow--next {\n                right: 0.75rem;\n            }\n        }\n\n        @media (max-width: 480px) {\n            .carousel {\n                height: var(--carousel-height-mobile, 300px);\n                border-radius: 0.5rem;\n            }\n            \n            .slide-content {\n                padding: 1rem;\n            }\n            \n            .slide-content h2 {\n                font-size: 1.5rem;\n            }\n\n            .slide-content p {\n                font-size: 0.9rem;\n            }\n            \n            .carousel-arrow {\n                width: 2.5rem;\n                height: 2.5rem;\n            }\n            \n            .carousel-dots {\n                gap: 0.5rem;\n                bottom: 1rem;\n            }\n            \n            .carousel-dot {\n                width: 0.75rem;\n                height: 0.75rem;\n            }\n        }\n\n        /* Accessibility */\n        @media (prefers-reduced-motion: reduce) {\n            .carousel-track {\n                transition: none !important;\n            }\n            \n            * {\n                transition: none !important;\n                animation: none !important;\n            }\n        }\n\n        @media (prefers-contrast: high) {\n            .carousel {\n                border: 3px solid;\n            }\n            \n            .carousel-arrow,\n            .carousel-dot {\n                border: 2px solid;\n            }\n        }\n    "])));
    (function () {
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return AutoCarousel = _classThis;
}();
exports.AutoCarousel = AutoCarousel;
// Carousel Manager - Auto-detects and initializes carousels
var CarouselManager = /** @class */ (function () {
    function CarouselManager() {
        var _this = this;
        this.initialized = new Set();
        this.observer = new MutationObserver(function (mutations) {
            mutations.forEach(function (mutation) {
                mutation.addedNodes.forEach(function (node) {
                    if (node.nodeType === Node.ELEMENT_NODE) {
                        _this.scanForCarousels(node);
                    }
                });
            });
        });
    }
    CarouselManager.prototype.init = function () {
        // Initial scan
        this.scanForCarousels(document.body);
        // Watch for new elements
        this.observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    };
    CarouselManager.prototype.scanForCarousels = function (root) {
        var _this = this;
        var _a;
        var carouselElements = ((_a = root.matches) === null || _a === void 0 ? void 0 : _a.call(root, '.carousel')) ?
            [root] :
            Array.from(root.querySelectorAll('.carousel'));
        carouselElements.forEach(function (element) {
            if (!_this.initialized.has(element)) {
                _this.initializeCarousel(element);
                _this.initialized.add(element);
            }
        });
    };
    CarouselManager.prototype.initializeCarousel = function (element) {
        var _a;
        try {
            var config = this.parseAttributes(element);
            // Create carousel component
            var carousel = document.createElement('auto-carousel');
            carousel.config = config;
            // Apply theme class if needed
            if (config.theme !== 'default') {
                carousel.classList.add("theme-".concat(config.theme));
            }
            // Replace original element
            (_a = element.parentNode) === null || _a === void 0 ? void 0 : _a.replaceChild(carousel, element);
            // Store reference for debugging
            if (config.carouselId) {
                window.carousels = window.carousels || {};
                window.carousels[config.carouselId] = carousel;
            }
            console.log("\u2705 Carousel initialized:", config.carouselId || 'unnamed', config);
        }
        catch (error) {
            console.error('❌ Error initializing carousel:', error, element);
            // Show error in place of carousel
            element.innerHTML = "\n                <div style=\"\n                    padding: 2rem;\n                    background: #fee2e2;\n                    border: 2px solid #fecaca;\n                    border-radius: 0.5rem;\n                    color: #dc2626;\n                    text-align: center;\n                \">\n                    <div style=\"font-size: 2rem; margin-bottom: 0.5rem;\">\u26A0\uFE0F</div>\n                    <div>Carousel ba\u015Flat\u0131lamad\u0131</div>\n                    <div style=\"font-size: 0.8rem; margin-top: 0.5rem; opacity: 0.8;\">\n                        ".concat(error instanceof Error ? error.message : 'Bilinmeyen hata', "\n                    </div>\n                </div>\n            ");
        }
    };
    CarouselManager.prototype.parseAttributes = function (element) {
        var config = {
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
        var dataset = element.dataset;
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
                throw new Error("Invalid JSON in data-slides attribute: ".concat(error));
            }
        }
        // Timing & Auto-play
        if (dataset.duration) {
            var duration = parseInt(dataset.duration, 10);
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
    };
    CarouselManager.prototype.destroy = function () {
        this.observer.disconnect();
    };
    return CarouselManager;
}());
exports.CarouselManager = CarouselManager;
// Auto-initialize when DOM is ready
var carouselManager;
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
        carouselManager = new CarouselManager();
        carouselManager.init();
    });
}
else {
    carouselManager = new CarouselManager();
    carouselManager.init();
}
if (typeof window !== 'undefined') {
    window.CarouselManager = CarouselManager;
}
var templateObject_1, templateObject_2, templateObject_3, templateObject_4, templateObject_5, templateObject_6, templateObject_7, templateObject_8, templateObject_9, templateObject_10, templateObject_11, templateObject_12, templateObject_13, templateObject_14;
