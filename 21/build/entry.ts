import { createApp } from 'vue';
import D0 from '@/components/inspira/examples/animated-beam/AnimatedBeamDemo.vue';
import D1 from '@/components/inspira/examples/animated-beam/AnimatedBeamDemo2.vue';
import D2 from '@/components/inspira/examples/animated-beam/AnimatedBeamDemo3.vue';
import D3 from '@/components/inspira/examples/animated-circular-progressbar/AnimatedCircularProgressBarDemo.vue';
import D4 from '@/components/inspira/examples/animated-list/AnimatedListDemo.vue';
import D5 from '@/components/inspira/examples/animated-modal/AnimatedModalDemo.vue';
import D6 from '@/components/inspira/examples/animated-testimonials/AnimatedTestimonialsDemo.vue';
import D7 from '@/components/inspira/examples/animated-tooltip/AnimatedTooltipDemo.vue';
import D8 from '@/components/inspira/examples/apple-card-carousel/AppleCardCarouselDemo.vue';
import D9 from '@/components/inspira/examples/aurora-background/AuroraBackgroundDemo.vue';
import D10 from '@/components/inspira/examples/balance-slider/BalanceSliderDemo.vue';
import D11 from '@/components/inspira/examples/bending-gallery/BendingGalleryDemo.vue';
import D12 from '@/components/inspira/examples/bg-black-hole/BlackHoleBackgroundDemo.vue';
import D13 from '@/components/inspira/examples/bg-bubbles/BubblesBgDemo.vue';
import D14 from '@/components/inspira/examples/bg-bubbles/BubblesBgDemo2.vue';
import D15 from '@/components/inspira/examples/bg-falling-stars/FallingStarsBgDemo.vue';
import D16 from '@/components/inspira/examples/bg-neural/NeuralBgDemo.vue';
import D17 from '@/components/inspira/examples/bg-particle-whirlpool/ParticleWhirlpoolBgDemo.vue';
import D18 from '@/components/inspira/examples/bg-particle-whirlpool/ParticleWhirlpoolBgDemo2.vue';
import D19 from '@/components/inspira/examples/bg-particle-whirlpool/ParticleWhirlpoolBgDemo3.vue';
import D20 from '@/components/inspira/examples/bg-silk/SilkBackgroundDemo.vue';
import D21 from '@/components/inspira/examples/bg-singularity/SingularityBackgroundDemo.vue';
import D22 from '@/components/inspira/examples/bg-stars/StarsBackgroundDemo.vue';
import D23 from '@/components/inspira/examples/bg-stractium/StractiumBackgroundDemo.vue';
import D24 from '@/components/inspira/examples/bg-thunderstorm/ThunderstormBackgroundDemo.vue';
import D25 from '@/components/inspira/examples/blur-reveal/BlurRevealDemo.vue';
import D26 from '@/components/inspira/examples/book/BookDemo.vue';
import D27 from '@/components/inspira/examples/border-beam/BorderBeamDemo.vue';
import D28 from '@/components/inspira/examples/box-reveal/BoxRevealDemo.vue';
import D29 from '@/components/inspira/examples/breathing-text/BreathingTextDemo.vue';
import D30 from '@/components/inspira/examples/card-spotlight/CardSpotlightDemo.vue';
import D31 from '@/components/inspira/examples/carousel-3d/Carousel3dDemo.vue';
import D32 from '@/components/inspira/examples/color-picker/ColorPickerDemo.vue';
import D33 from '@/components/inspira/examples/colourful-text/ColourfulTextDemo.vue';
import D34 from '@/components/inspira/examples/compare/CompareAutoplayDemo.vue';
import D35 from '@/components/inspira/examples/compare/CompareCustomContentDemo.vue';
import D36 from '@/components/inspira/examples/compare/CompareDemo.vue';
import D37 from '@/components/inspira/examples/compare/CompareDragDemo.vue';
import D38 from '@/components/inspira/examples/confetti/ConfettiBasicDemo.vue';
import D39 from '@/components/inspira/examples/confetti/ConfettiCannonsDemo.vue';
import D40 from '@/components/inspira/examples/confetti/ConfettiDemo.vue';
import D41 from '@/components/inspira/examples/confetti/ConfettiFireworksDemo.vue';
import D42 from '@/components/inspira/examples/confetti/ConfettiRandomDirectionDemo.vue';
import D43 from '@/components/inspira/examples/container-scroll/ContainerScrollDemo.vue';
import D44 from '@/components/inspira/examples/container-text-flip/ContainerTextFlipDemo.vue';
import D45 from '@/components/inspira/examples/container-text-flip/ContainerTextFlipHeroDemo.vue';
import D46 from '@/components/inspira/examples/container-text-flip/ContainerTextFlipStandardDemo.vue';
import D47 from '@/components/inspira/examples/cosmic-portal/CosmicPortalDemo.vue';
import D48 from '@/components/inspira/examples/design-testimonials/DesignTestimonialsDemo.vue';
import D49 from '@/components/inspira/examples/direction-aware-hover/DirectionAwareHoverDemo.vue';
import D50 from '@/components/inspira/examples/dock/DockDemo.vue';
import D51 from '@/components/inspira/examples/dock/DockDemo2.vue';
import D52 from '@/components/inspira/examples/encrypted-text/EncryptedTextDemo.vue';
import D53 from '@/components/inspira/examples/expandable-gallery/ExpandableGalleryDemo.vue';
import D54 from '@/components/inspira/examples/file-tree/FileTreeDemo.vue';
import D55 from '@/components/inspira/examples/file-upload/FileUploadDemo.vue';
import D56 from '@/components/inspira/examples/flickering-grid/FlickeringGridDemo.vue';
import D57 from '@/components/inspira/examples/flip-card/FlipCardDemo.vue';
import D58 from '@/components/inspira/examples/flip-card/FlipCardHorizontalDemo.vue';
import D59 from '@/components/inspira/examples/flip-words/FlipWordsDemo.vue';
import D60 from '@/components/inspira/examples/float/FloatDemo.vue';
import D61 from '@/components/inspira/examples/fluid-cursor/FluidCursorDemo.vue';
import D62 from '@/components/inspira/examples/focus/FocusAutoDemo.vue';
import D63 from '@/components/inspira/examples/focus/FocusDemo.vue';
import D64 from '@/components/inspira/examples/focus/FocusManualDemo.vue';
import D65 from '@/components/inspira/examples/github-globe/GithubGlobeDemo.vue';
import D66 from '@/components/inspira/examples/glare-card/GlareCardDemo.vue';
import D67 from '@/components/inspira/examples/glare-card/GlareMultiCardDemo.vue';
import D68 from '@/components/inspira/examples/globe/GlobeDemo.vue';
import D69 from '@/components/inspira/examples/glow-border/GlowBorderDemo.vue';
import D70 from '@/components/inspira/examples/glowing-effect/GlowingEffectDemo.vue';
import D71 from '@/components/inspira/examples/gradient-button/GradientButtonDemo.vue';
import D72 from '@/components/inspira/examples/halo-search/HaloSearchDemo.vue';
import D73 from '@/components/inspira/examples/highlight-text/HighlightTextDemo.vue';
import D74 from '@/components/inspira/examples/html-ascii/HtmlAsciiDemo.vue';
import D75 from '@/components/inspira/examples/html-blaze/HtmlBlazeDemo.vue';
import D76 from '@/components/inspira/examples/html-chromatic/HtmlChromaticDemo.vue';
import D77 from '@/components/inspira/examples/html-cloth/HtmlClothDemo.vue';
import D78 from '@/components/inspira/examples/html-drag/HtmlDragDemo.vue';
import D79 from '@/components/inspira/examples/html-in-canvas/HtmlEffectDemoSurface.vue';
import D80 from '@/components/inspira/examples/html-in-canvas/HtmlInCanvasDemo.vue';
import D81 from '@/components/inspira/examples/html-liquid/HtmlLiquidDemo.vue';
import D82 from '@/components/inspira/examples/hyper-text/HyperTextDemo.vue';
import D83 from '@/components/inspira/examples/icon-cloud/IconCloudDemo.vue';
import D84 from '@/components/inspira/examples/image-trail-cursor/ImageTrailCursorDemo.vue';
import D85 from '@/components/inspira/examples/images-badge/ImagesBadgeDemo.vue';
import D86 from '@/components/inspira/examples/images-slider/ImagesSliderDemo.vue';
import D87 from '@/components/inspira/examples/infinite-grid/InfiniteGridDemo.vue';
import D88 from '@/components/inspira/examples/input/InputDemo.vue';
import D89 from '@/components/inspira/examples/interactive-grid-pattern/InteractiveGridPatternColoredDemo.vue';
import D90 from '@/components/inspira/examples/interactive-grid-pattern/InteractiveGridPatternDemo.vue';
import D91 from '@/components/inspira/examples/interactive-hover-button/InteractiveHoverButtonDemo.vue';
import D92 from '@/components/inspira/examples/iphone-mockup/iPhone15ProMockupDemo.vue';
import D93 from '@/components/inspira/examples/lamp-effect/LampEffectDemo.vue';
import D94 from '@/components/inspira/examples/lens/Beams.vue';
import D95 from '@/components/inspira/examples/lens/LensDemo.vue';
import D96 from '@/components/inspira/examples/lens/Rays.vue';
import D97 from '@/components/inspira/examples/lens/StaticLensDemo.vue';
import D98 from '@/components/inspira/examples/letter-pullup/LetterPullupDemo.vue';
import D99 from '@/components/inspira/examples/letter-swap/LetterSwapDemo.vue';
import D100 from '@/components/inspira/examples/line-shadow-text/LineShadowTextDemo.vue';
import D101 from '@/components/inspira/examples/link-preview/LinkPreviewDemo.vue';
import D102 from '@/components/inspira/examples/liquid-background/LiquidBackgroundDemo.vue';
import D103 from '@/components/inspira/examples/liquid-logo/LiquidLogoDemo.vue';
import D104 from '@/components/inspira/examples/logo-cloud/AnimatedLogoCloudDemo.vue';
import D105 from '@/components/inspira/examples/logo-cloud/IconLogoCloudDemo.vue';
import D106 from '@/components/inspira/examples/logo-cloud/StaticLogoCloudDemo.vue';
import D107 from '@/components/inspira/examples/logo-origami/LogoOrigamiDemo.vue';
import D108 from '@/components/inspira/examples/marquee/MarqueeDemo.vue';
import D109 from '@/components/inspira/examples/media-text/MediaTextDemo.vue';
import D110 from '@/components/inspira/examples/meteors/MeteorsDemo.vue';
import D111 from '@/components/inspira/examples/morphing-tabs/MorphingTabsDemo.vue';
import D112 from '@/components/inspira/examples/morphing-text/MorphingTextDemo.vue';
import D113 from '@/components/inspira/examples/multi-step-loader/MultiStepLoaderDemo.vue';
import D114 from '@/components/inspira/examples/neon-border/NeonBorderDemo.vue';
import D115 from '@/components/inspira/examples/number-ticker/NumberTickerDemo.vue';
import D116 from '@/components/inspira/examples/particle-image/ParticleImageDemo.vue';
import D117 from '@/components/inspira/examples/particles-bg/ParticlesBgDemo.vue';
import D118 from '@/components/inspira/examples/path-marquee/PathMarqueeDemo.vue';
import D119 from '@/components/inspira/examples/photo-gallery/PhotoGalleryDemo.vue';
import D120 from '@/components/inspira/examples/progressive-blur/ProgressiveBlurDemo.vue';
import D121 from '@/components/inspira/examples/radiant-text/RadiantTextDemo.vue';
import D122 from '@/components/inspira/examples/rainbow-button/RainbowButtonDemo.vue';
import D123 from '@/components/inspira/examples/ribbon-background/RibbonBackgroundDemo.vue';
import D124 from '@/components/inspira/examples/ripple/RippleDemo.vue';
import D125 from '@/components/inspira/examples/ripple/RippleDemoBlobed.vue';
import D126 from '@/components/inspira/examples/ripple/RippleDemoLinesOnly.vue';
import D127 from '@/components/inspira/examples/ripple/RippleDemoSquared.vue';
import D128 from '@/components/inspira/examples/ripple-button/RippleButtonDemo.vue';
import D129 from '@/components/inspira/examples/safari-mockup/SafariMockupDemo.vue';
import D130 from '@/components/inspira/examples/scales/ScalesDemo.vue';
import D131 from '@/components/inspira/examples/scratch-to-reveal/ScratchToRevealDemo.vue';
import D132 from '@/components/inspira/examples/screw-text/ScrewTextDemo.vue';
import D133 from '@/components/inspira/examples/scroll-island/ScrollIslandDemo.vue';
import D134 from '@/components/inspira/examples/scroll-swap-text/ScrollSwapTextDemo.vue';
import D135 from '@/components/inspira/examples/shader-toy/ShaderToyDemo.vue';
import D136 from '@/components/inspira/examples/shimmer-button/ShimmerButtonDemo.vue';
import D137 from '@/components/inspira/examples/sleek-line-cursor/SleekLineCursorDemo.vue';
import D138 from '@/components/inspira/examples/smooth-cursor/SmoothCursorDemo.vue';
import D139 from '@/components/inspira/examples/snowfall-bg/SnowfallBgDemo.vue';
import D140 from '@/components/inspira/examples/sparkles/SparklesDemo.vue';
import D141 from '@/components/inspira/examples/sparkles/SparklesFullPageDemo.vue';
import D142 from '@/components/inspira/examples/sparkles-text/SparklesTextDemo.vue';
import D143 from '@/components/inspira/examples/spinning-text/SpinningTextDemo.vue';
import D144 from '@/components/inspira/examples/spinning-text/SpinningTextDemoReverse.vue';
import D145 from '@/components/inspira/examples/spline/SplineDemo.vue';
import D146 from '@/components/inspira/examples/spring-calendar/SpringCalendarDemo.vue';
import D147 from '@/components/inspira/examples/svg-mask/SvgMaskDemo.vue';
import D148 from '@/components/inspira/examples/tailed-cursor/TailedCursorDemo.vue';
import D149 from '@/components/inspira/examples/testimonial-slider/TestimonialSliderDemo.vue';
import D150 from '@/components/inspira/examples/tetris/TetrisDemo.vue';
import D151 from '@/components/inspira/examples/text-3d/Text3dDemo.vue';
import D152 from '@/components/inspira/examples/text-generate-effect/TextGenerateDemo.vue';
import D153 from '@/components/inspira/examples/text-generate-effect/TextGenerateEffectDemoDelayed.vue';
import D154 from '@/components/inspira/examples/text-glitch/TextGlitchDemo.vue';
import D155 from '@/components/inspira/examples/text-highlight/TextHighlightDemo.vue';
import D156 from '@/components/inspira/examples/text-highlight/TextHighlightDemoColorsFromCssVariable.vue';
import D157 from '@/components/inspira/examples/text-highlight/TextHighlightDemoDelayed.vue';
import D158 from '@/components/inspira/examples/text-highlight/TextHighlightDemoRounded.vue';
import D159 from '@/components/inspira/examples/text-highlight/TextHighlightDemoTextColorChange.vue';
import D160 from '@/components/inspira/examples/text-hover-effect/TextHoverEffectDemo.vue';
import D161 from '@/components/inspira/examples/text-reveal/TextRevealDemo.vue';
import D162 from '@/components/inspira/examples/text-reveal-card/TextRevealCardDemo.vue';
import D163 from '@/components/inspira/examples/text-scroll-reveal/TextScrollRevealDemo.vue';
import D164 from '@/components/inspira/examples/timeline/TimelineDemo.vue';
import D165 from '@/components/inspira/examples/tracing-beam/TracingBeamDemo.vue';
import D166 from '@/components/inspira/examples/typewriter-text/TypewriterTextDemo.vue';
import D167 from '@/components/inspira/examples/underline-text/UnderlineTextDemo.vue';
import D168 from '@/components/inspira/examples/vanishing-input/VanishingInputDemo.vue';
import D169 from '@/components/inspira/examples/variable-letter-text/VariableLetterTextDemo.vue';
import D170 from '@/components/inspira/examples/variable-text/VariableTextDemo.vue';
import D171 from '@/components/inspira/examples/video-text/VideoTextDemo.vue';
import D172 from '@/components/inspira/examples/vortex/VortexDemo.vue';
import D173 from '@/components/inspira/examples/vortex/VortexFullPageDemo.vue';
import D174 from '@/components/inspira/examples/warp-background/WarpBackgroundDemo.vue';
import D175 from '@/components/inspira/examples/wavy-background/WavyBackgroundDemo.vue';
import D176 from '@/components/inspira/examples/world-map/WorldMapDemo.vue';

const DEMOS = {
  "animated-beam/AnimatedBeamDemo": D0,
  "animated-beam/AnimatedBeamDemo2": D1,
  "animated-beam/AnimatedBeamDemo3": D2,
  "animated-circular-progressbar/AnimatedCircularProgressBarDemo": D3,
  "animated-list/AnimatedListDemo": D4,
  "animated-modal/AnimatedModalDemo": D5,
  "animated-testimonials/AnimatedTestimonialsDemo": D6,
  "animated-tooltip/AnimatedTooltipDemo": D7,
  "apple-card-carousel/AppleCardCarouselDemo": D8,
  "aurora-background/AuroraBackgroundDemo": D9,
  "balance-slider/BalanceSliderDemo": D10,
  "bending-gallery/BendingGalleryDemo": D11,
  "bg-black-hole/BlackHoleBackgroundDemo": D12,
  "bg-bubbles/BubblesBgDemo": D13,
  "bg-bubbles/BubblesBgDemo2": D14,
  "bg-falling-stars/FallingStarsBgDemo": D15,
  "bg-neural/NeuralBgDemo": D16,
  "bg-particle-whirlpool/ParticleWhirlpoolBgDemo": D17,
  "bg-particle-whirlpool/ParticleWhirlpoolBgDemo2": D18,
  "bg-particle-whirlpool/ParticleWhirlpoolBgDemo3": D19,
  "bg-silk/SilkBackgroundDemo": D20,
  "bg-singularity/SingularityBackgroundDemo": D21,
  "bg-stars/StarsBackgroundDemo": D22,
  "bg-stractium/StractiumBackgroundDemo": D23,
  "bg-thunderstorm/ThunderstormBackgroundDemo": D24,
  "blur-reveal/BlurRevealDemo": D25,
  "book/BookDemo": D26,
  "border-beam/BorderBeamDemo": D27,
  "box-reveal/BoxRevealDemo": D28,
  "breathing-text/BreathingTextDemo": D29,
  "card-spotlight/CardSpotlightDemo": D30,
  "carousel-3d/Carousel3dDemo": D31,
  "color-picker/ColorPickerDemo": D32,
  "colourful-text/ColourfulTextDemo": D33,
  "compare/CompareAutoplayDemo": D34,
  "compare/CompareCustomContentDemo": D35,
  "compare/CompareDemo": D36,
  "compare/CompareDragDemo": D37,
  "confetti/ConfettiBasicDemo": D38,
  "confetti/ConfettiCannonsDemo": D39,
  "confetti/ConfettiDemo": D40,
  "confetti/ConfettiFireworksDemo": D41,
  "confetti/ConfettiRandomDirectionDemo": D42,
  "container-scroll/ContainerScrollDemo": D43,
  "container-text-flip/ContainerTextFlipDemo": D44,
  "container-text-flip/ContainerTextFlipHeroDemo": D45,
  "container-text-flip/ContainerTextFlipStandardDemo": D46,
  "cosmic-portal/CosmicPortalDemo": D47,
  "design-testimonials/DesignTestimonialsDemo": D48,
  "direction-aware-hover/DirectionAwareHoverDemo": D49,
  "dock/DockDemo": D50,
  "dock/DockDemo2": D51,
  "encrypted-text/EncryptedTextDemo": D52,
  "expandable-gallery/ExpandableGalleryDemo": D53,
  "file-tree/FileTreeDemo": D54,
  "file-upload/FileUploadDemo": D55,
  "flickering-grid/FlickeringGridDemo": D56,
  "flip-card/FlipCardDemo": D57,
  "flip-card/FlipCardHorizontalDemo": D58,
  "flip-words/FlipWordsDemo": D59,
  "float/FloatDemo": D60,
  "fluid-cursor/FluidCursorDemo": D61,
  "focus/FocusAutoDemo": D62,
  "focus/FocusDemo": D63,
  "focus/FocusManualDemo": D64,
  "github-globe/GithubGlobeDemo": D65,
  "glare-card/GlareCardDemo": D66,
  "glare-card/GlareMultiCardDemo": D67,
  "globe/GlobeDemo": D68,
  "glow-border/GlowBorderDemo": D69,
  "glowing-effect/GlowingEffectDemo": D70,
  "gradient-button/GradientButtonDemo": D71,
  "halo-search/HaloSearchDemo": D72,
  "highlight-text/HighlightTextDemo": D73,
  "html-ascii/HtmlAsciiDemo": D74,
  "html-blaze/HtmlBlazeDemo": D75,
  "html-chromatic/HtmlChromaticDemo": D76,
  "html-cloth/HtmlClothDemo": D77,
  "html-drag/HtmlDragDemo": D78,
  "html-in-canvas/HtmlEffectDemoSurface": D79,
  "html-in-canvas/HtmlInCanvasDemo": D80,
  "html-liquid/HtmlLiquidDemo": D81,
  "hyper-text/HyperTextDemo": D82,
  "icon-cloud/IconCloudDemo": D83,
  "image-trail-cursor/ImageTrailCursorDemo": D84,
  "images-badge/ImagesBadgeDemo": D85,
  "images-slider/ImagesSliderDemo": D86,
  "infinite-grid/InfiniteGridDemo": D87,
  "input/InputDemo": D88,
  "interactive-grid-pattern/InteractiveGridPatternColoredDemo": D89,
  "interactive-grid-pattern/InteractiveGridPatternDemo": D90,
  "interactive-hover-button/InteractiveHoverButtonDemo": D91,
  "iphone-mockup/iPhone15ProMockupDemo": D92,
  "lamp-effect/LampEffectDemo": D93,
  "lens/Beams": D94,
  "lens/LensDemo": D95,
  "lens/Rays": D96,
  "lens/StaticLensDemo": D97,
  "letter-pullup/LetterPullupDemo": D98,
  "letter-swap/LetterSwapDemo": D99,
  "line-shadow-text/LineShadowTextDemo": D100,
  "link-preview/LinkPreviewDemo": D101,
  "liquid-background/LiquidBackgroundDemo": D102,
  "liquid-logo/LiquidLogoDemo": D103,
  "logo-cloud/AnimatedLogoCloudDemo": D104,
  "logo-cloud/IconLogoCloudDemo": D105,
  "logo-cloud/StaticLogoCloudDemo": D106,
  "logo-origami/LogoOrigamiDemo": D107,
  "marquee/MarqueeDemo": D108,
  "media-text/MediaTextDemo": D109,
  "meteors/MeteorsDemo": D110,
  "morphing-tabs/MorphingTabsDemo": D111,
  "morphing-text/MorphingTextDemo": D112,
  "multi-step-loader/MultiStepLoaderDemo": D113,
  "neon-border/NeonBorderDemo": D114,
  "number-ticker/NumberTickerDemo": D115,
  "particle-image/ParticleImageDemo": D116,
  "particles-bg/ParticlesBgDemo": D117,
  "path-marquee/PathMarqueeDemo": D118,
  "photo-gallery/PhotoGalleryDemo": D119,
  "progressive-blur/ProgressiveBlurDemo": D120,
  "radiant-text/RadiantTextDemo": D121,
  "rainbow-button/RainbowButtonDemo": D122,
  "ribbon-background/RibbonBackgroundDemo": D123,
  "ripple/RippleDemo": D124,
  "ripple/RippleDemoBlobed": D125,
  "ripple/RippleDemoLinesOnly": D126,
  "ripple/RippleDemoSquared": D127,
  "ripple-button/RippleButtonDemo": D128,
  "safari-mockup/SafariMockupDemo": D129,
  "scales/ScalesDemo": D130,
  "scratch-to-reveal/ScratchToRevealDemo": D131,
  "screw-text/ScrewTextDemo": D132,
  "scroll-island/ScrollIslandDemo": D133,
  "scroll-swap-text/ScrollSwapTextDemo": D134,
  "shader-toy/ShaderToyDemo": D135,
  "shimmer-button/ShimmerButtonDemo": D136,
  "sleek-line-cursor/SleekLineCursorDemo": D137,
  "smooth-cursor/SmoothCursorDemo": D138,
  "snowfall-bg/SnowfallBgDemo": D139,
  "sparkles/SparklesDemo": D140,
  "sparkles/SparklesFullPageDemo": D141,
  "sparkles-text/SparklesTextDemo": D142,
  "spinning-text/SpinningTextDemo": D143,
  "spinning-text/SpinningTextDemoReverse": D144,
  "spline/SplineDemo": D145,
  "spring-calendar/SpringCalendarDemo": D146,
  "svg-mask/SvgMaskDemo": D147,
  "tailed-cursor/TailedCursorDemo": D148,
  "testimonial-slider/TestimonialSliderDemo": D149,
  "tetris/TetrisDemo": D150,
  "text-3d/Text3dDemo": D151,
  "text-generate-effect/TextGenerateDemo": D152,
  "text-generate-effect/TextGenerateEffectDemoDelayed": D153,
  "text-glitch/TextGlitchDemo": D154,
  "text-highlight/TextHighlightDemo": D155,
  "text-highlight/TextHighlightDemoColorsFromCssVariable": D156,
  "text-highlight/TextHighlightDemoDelayed": D157,
  "text-highlight/TextHighlightDemoRounded": D158,
  "text-highlight/TextHighlightDemoTextColorChange": D159,
  "text-hover-effect/TextHoverEffectDemo": D160,
  "text-reveal/TextRevealDemo": D161,
  "text-reveal-card/TextRevealCardDemo": D162,
  "text-scroll-reveal/TextScrollRevealDemo": D163,
  "timeline/TimelineDemo": D164,
  "tracing-beam/TracingBeamDemo": D165,
  "typewriter-text/TypewriterTextDemo": D166,
  "underline-text/UnderlineTextDemo": D167,
  "vanishing-input/VanishingInputDemo": D168,
  "variable-letter-text/VariableLetterTextDemo": D169,
  "variable-text/VariableTextDemo": D170,
  "video-text/VideoTextDemo": D171,
  "vortex/VortexDemo": D172,
  "vortex/VortexFullPageDemo": D173,
  "warp-background/WarpBackgroundDemo": D174,
  "wavy-background/WavyBackgroundDemo": D175,
  "world-map/WorldMapDemo": D176,
};
(window).__DEMOS = DEMOS;
const key = new URLSearchParams(location.search).get('c');
const App = key ? DEMOS[key] : null;
const mount = document.getElementById('root');
if (mount) {
  if (App) {
    const app = createApp(App);
    app.config.errorHandler = (err) => {
      const pre = document.createElement('pre');
      pre.style.cssText = 'font:12px ui-monospace,monospace;color:#c00;white-space:pre-wrap;padding:8px';
      pre.textContent = 'ERROR: ' + String((err && err.stack) || err);
      mount.innerHTML = '';
      mount.appendChild(pre);
    };
    app.mount(mount);
  } else {
    mount.textContent = '未知示例：' + key;
  }
}
