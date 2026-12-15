import React, { Component } from 'react';
import { createRoot } from 'react-dom/client';
import { Globe3DDemo as D0 } from '../demos/3d-globeDemo';
import { ThreeDMarqueeDemo as D1 } from '../demos/3d-marqueeDemo';
import { AnimatedPinDemo as D2 } from '../demos/3d-pinDemo';
import { AnimatedModalDemo as D3 } from '../demos/animated-modalDemo';
import { AnimatedTestimonialsDemo as D4 } from '../demos/animated-testimonialsDemo';
import { AnimatedTooltipPreview as D5 } from '../demos/animated-tooltipDemo';
import { AppleCardsCarouselDemo as D6 } from '../demos/apple-cards-carouselDemo';
import { AsciiArtDemo as D7 } from '../demos/ascii-artDemo';
import { AuroraBackgroundDemo as D8 } from '../demos/aurora-backgroundDemo';
import { BackgroundBeamsWithCollisionDemo as D9 } from '../demos/background-beams-with-collisionDemo';
import { BackgroundBeamsDemo as D10 } from '../demos/background-beamsDemo';
import { BackgroundBoxesDemo as D11 } from '../demos/background-boxesDemo';
import { BackgroundCubesGridDemo as D12 } from '../demos/background-cubes-gridDemo';
import { BackgroundGradientAnimationDemo as D13 } from '../demos/background-gradient-animationDemo';
import { BackgroundGradientDemo as D14 } from '../demos/background-gradientDemo';
import { BackgroundLinesDemo as D15 } from '../demos/background-linesDemo';
import { BackgroundRippleEffectDemo as D16 } from '../demos/background-ripple-effectDemo';
import { BentoGridDemo as D17 } from '../demos/bento-gridDemo';
import { CanvasRevealEffectDemo as D18 } from '../demos/canvas-reveal-effectDemo';
import { CanvasTextDemo as D19 } from '../demos/canvas-textDemo';
import { CardHoverEffectDemo as D20 } from '../demos/card-hover-effectDemo';
import { CardSpotlightDemo as D21 } from '../demos/card-spotlightDemo';
import { CardStackDemo as D22 } from '../demos/card-stackDemo';
import { CarouselDemo as D23 } from '../demos/carouselDemo';
import { ChromaticImageDemo as D24 } from '../demos/chromatic-imageDemo';
import { CloudShaderDemo as D25 } from '../demos/cloud-shaderDemo';
import { CodeBlockDemo as D26 } from '../demos/code-blockDemo';
import { ColourfulTextDemo as D27 } from '../demos/colourful-textDemo';
import { CometCardDemo as D28 } from '../demos/comet-cardDemo';
import { HeroScrollDemo as D29 } from '../demos/container-scroll-animationDemo';
import { ContainerTextFlipDemo as D30 } from '../demos/container-text-flipDemo';
import { DirectionAwareHoverDemo as D31 } from '../demos/direction-aware-hoverDemo';
import { DitherShaderDemo as D32 } from '../demos/dither-shaderDemo';
import { DottedGlowBackgroundDemo as D33 } from '../demos/dotted-glow-backgroundDemo';
import { DraggableCardDemo as D34 } from '../demos/draggable-cardDemo';
import { EncryptedTextDemoSecond as D35 } from '../demos/encrypted-textDemo';
import { EvervaultCardDemo as D36 } from '../demos/evervault-cardDemo';
import { FileUploadDemo as D37 } from '../demos/file-uploadDemo';
import { FlipWordsDemo as D38 } from '../demos/flip-wordsDemo';
import { FloatingDockDemo as D39 } from '../demos/floating-dockDemo';
import { FloatingNavDemo as D40 } from '../demos/floating-navbarDemo';
import { FocusCardsDemo as D41 } from '../demos/focus-cardsDemo';
import { FollowingPointerDemo as D42 } from '../demos/following-pointerDemo';
import { GlareCardDemo as D43 } from '../demos/glare-cardDemo';
import { GooeyInputDemo as D44 } from '../demos/gooey-inputDemo';
import { GoogleGeminiEffectDemo as D45 } from '../demos/google-gemini-effectDemo';
import { HeroHighlightDemo as D46 } from '../demos/hero-highlightDemo';
import { HeroParallaxDemo as D47 } from '../demos/hero-parallaxDemo';
import { HoverBorderGradientDemo as D48 } from '../demos/hover-border-gradientDemo';
import { ImageGenerationLoaderDemo as D49 } from '../demos/image-generation-loaderDemo';
import { ImagesBadgeDemo as D50 } from '../demos/images-badgeDemo';
import { ImagesSliderDemo as D51 } from '../demos/images-sliderDemo';
import { InfiniteMovingCardsDemo as D52 } from '../demos/infinite-moving-cardsDemo';
import { KeyboardDemo as D53 } from '../demos/keyboardDemo';
import { LayoutGridDemo as D54 } from '../demos/layout-gridDemo';
import { LayoutTextFlipDemo as D55 } from '../demos/layout-text-flipDemo';
import { LensDemo as D56 } from '../demos/lensDemo';
import { LinkPreviewDemo as D57 } from '../demos/link-previewDemo';
import { LiquidGlassDemo as D58 } from '../demos/liquid-glassDemo';
import { LoaderOneDemo as D59 } from '../demos/loaderDemo';
import { MacbookScrollDemo as D60 } from '../demos/macbook-scrollDemo';
import { MagneticButtonDemo as D61 } from '../demos/magnetic-buttonDemo';
import { MeteorsDemo as D62 } from '../demos/meteorsDemo';
import { MovingBorderDemo as D63 } from '../demos/moving-borderDemo';
import { MultiStepLoaderDemo as D64 } from '../demos/multi-step-loaderDemo';
import { NavbarDemo as D65 } from '../demos/navbar-menuDemo';
import { NoiseBackgroundDemo as D66 } from '../demos/noise-backgroundDemo';
import { NotchDemo as D67 } from '../demos/notchDemo';
import { ParallaxHeroImagesDemo as D68 } from '../demos/parallax-hero-imagesDemo';
import { ParallaxScrollDemo as D69 } from '../demos/parallax-scrollDemo';
import { PixelatedCanvasDemo as D70 } from '../demos/pixelated-canvasDemo';
import { PlaceholdersAndVanishInputDemo as D71 } from '../demos/placeholders-and-vanish-inputDemo';
import { PointerHighlightDemo as D72 } from '../demos/pointer-highlightDemo';
import { NavbarDemo as D73 } from '../demos/resizable-navbarDemo';
import { ScalesWithImageDemo as D74 } from '../demos/scalesDemo';
import { SidebarDemo as D75 } from '../demos/sidebarDemo';
import { SpotlightNewDemo as D76 } from '../demos/spotlight-newDemo';
import { SpotlightPreview as D77 } from '../demos/spotlightDemo';
import { SquigglyTextDemo as D78 } from '../demos/squiggly-textDemo';
import { StatefulButtonDemo as D79 } from '../demos/stateful-buttonDemo';
import { StickyBannerDemo as D80 } from '../demos/sticky-bannerDemo';
import { StickyScrollRevealDemo as D81 } from '../demos/sticky-scroll-revealDemo';
import { SVGMaskEffectDemo as D82 } from '../demos/svg-mask-effectDemo';
import { TabsDemo as D83 } from '../demos/tabsDemo';
import { TerminalDemo as D84 } from '../demos/terminalDemo';
import { TextFlippingBoardDemo as D85 } from '../demos/text-flipping-boardDemo';
import { TextGenerateEffectDemo as D86 } from '../demos/text-generate-effectDemo';
import { TextHoverEffectDemo as D87 } from '../demos/text-hover-effectDemo';
import { TextRevealCardPreview as D88 } from '../demos/text-reveal-cardDemo';
import { TimelineDemo as D89 } from '../demos/timelineDemo';
import { TooltipCardDemo as D90 } from '../demos/tooltip-cardDemo';
import { TypewriterEffectSmoothDemo as D91 } from '../demos/typewriter-effectDemo';
import { VortexDemo as D92 } from '../demos/vortexDemo';
import { WavyBackgroundDemo as D93 } from '../demos/wavy-backgroundDemo';
import { WebcamPixelGridDemo as D94 } from '../demos/webcam-pixel-gridDemo';
import { WobbleCardDemo as D95 } from '../demos/wobble-cardDemo';
import { WorldMapDemo as D96 } from '../demos/world-mapDemo';

const DEMOS = {
  "3d-globe": D0,
  "3d-marquee": D1,
  "3d-pin": D2,
  "animated-modal": D3,
  "animated-testimonials": D4,
  "animated-tooltip": D5,
  "apple-cards-carousel": D6,
  "ascii-art": D7,
  "aurora-background": D8,
  "background-beams-with-collision": D9,
  "background-beams": D10,
  "background-boxes": D11,
  "background-cubes-grid": D12,
  "background-gradient-animation": D13,
  "background-gradient": D14,
  "background-lines": D15,
  "background-ripple-effect": D16,
  "bento-grid": D17,
  "canvas-reveal-effect": D18,
  "canvas-text": D19,
  "card-hover-effect": D20,
  "card-spotlight": D21,
  "card-stack": D22,
  "carousel": D23,
  "chromatic-image": D24,
  "cloud-shader": D25,
  "code-block": D26,
  "colourful-text": D27,
  "comet-card": D28,
  "container-scroll-animation": D29,
  "container-text-flip": D30,
  "direction-aware-hover": D31,
  "dither-shader": D32,
  "dotted-glow-background": D33,
  "draggable-card": D34,
  "encrypted-text": D35,
  "evervault-card": D36,
  "file-upload": D37,
  "flip-words": D38,
  "floating-dock": D39,
  "floating-navbar": D40,
  "focus-cards": D41,
  "following-pointer": D42,
  "glare-card": D43,
  "gooey-input": D44,
  "google-gemini-effect": D45,
  "hero-highlight": D46,
  "hero-parallax": D47,
  "hover-border-gradient": D48,
  "image-generation-loader": D49,
  "images-badge": D50,
  "images-slider": D51,
  "infinite-moving-cards": D52,
  "keyboard": D53,
  "layout-grid": D54,
  "layout-text-flip": D55,
  "lens": D56,
  "link-preview": D57,
  "liquid-glass": D58,
  "loader": D59,
  "macbook-scroll": D60,
  "magnetic-button": D61,
  "meteors": D62,
  "moving-border": D63,
  "multi-step-loader": D64,
  "navbar-menu": D65,
  "noise-background": D66,
  "notch": D67,
  "parallax-hero-images": D68,
  "parallax-scroll": D69,
  "pixelated-canvas": D70,
  "placeholders-and-vanish-input": D71,
  "pointer-highlight": D72,
  "resizable-navbar": D73,
  "scales": D74,
  "sidebar": D75,
  "spotlight-new": D76,
  "spotlight": D77,
  "squiggly-text": D78,
  "stateful-button": D79,
  "sticky-banner": D80,
  "sticky-scroll-reveal": D81,
  "svg-mask-effect": D82,
  "tabs": D83,
  "terminal": D84,
  "text-flipping-board": D85,
  "text-generate-effect": D86,
  "text-hover-effect": D87,
  "text-reveal-card": D88,
  "timeline": D89,
  "tooltip-card": D90,
  "typewriter-effect": D91,
  "vortex": D92,
  "wavy-background": D93,
  "webcam-pixel-grid": D94,
  "wobble-card": D95,
  "world-map": D96,
};

class Boundary extends Component {
  constructor(p) { super(p); this.state = { err: null }; }
  static getDerivedStateFromError(e) { return { err: e }; }
  componentDidCatch(e) { console.error(e); }
  render() { return this.state.err ? <div style={{ padding: 16, font: '12px/1.6 monospace', color: '#b42318', whiteSpace: 'pre-wrap' }}>ERROR: {String((this.state.err && this.state.err.message) || this.state.err)}</div> : this.props.children; }
}

const key = new URLSearchParams(location.search).get('c') || Object.keys(DEMOS)[0];
const C = DEMOS[key];
const el = document.getElementById('root');
if (!C) el.textContent = '未知示例: ' + key;
else createRoot(el).render(<Boundary><C /></Boundary>);
