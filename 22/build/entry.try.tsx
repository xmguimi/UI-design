import React from 'react';
import { createRoot } from 'react-dom/client';
import D0 from '../demos/3d-MarqueewithCustomComponents';
import D1 from '../demos/3d-hover-gallery';
import D2 from '../demos/3d-image-carousel';
import D3 from '../demos/3d-image-gallery';
import D4 from '../demos/3d-image-ring';
import D5 from '../demos/3d-marquee';
import D6 from '../demos/3d-perspective-card';
import D7 from '../demos/3d-scroll-trigger';
import D8 from '../demos/3d-slider';
import D9 from '../demos/CinematicScroll';
import D10 from '../demos/HangingIdCard';
import D11 from '../demos/ScrollSnapCarouselPin';
import D12 from '../demos/ScrollVelocityContainer';
import D13 from '../demos/SparkleCursor';
import D14 from '../demos/SpectrumLoader';
import D15 from '../demos/ThreeDImageCarousel';
import D16 from '../demos/accordion';
import D17 from '../demos/ai-prompt';
import D18 from '../demos/alert-dialog';
import D19 from '../demos/alert';
import D20 from '../demos/animated-blob-background';
import D21 from '../demos/animated-bubble-particles';
import D22 from '../demos/animated-copy-button';
import D23 from '../demos/animated-ocean-waves';
import D24 from '../demos/animated-range-input';
import D25 from '../demos/aspect-ratio';
import D26 from '../demos/aurora-background';
import D27 from '../demos/aurora-text-effect';
import D28 from '../demos/avatar';
import D29 from '../demos/badge';
import D30 from '../demos/beam-circle';
import D31 from '../demos/beam-grid-background';
import D32 from '../demos/border-beam';
import D33 from '../demos/breadcrumb';
import D34 from '../demos/button';
import D35 from '../demos/canvas-confetti-cursor';
import D36 from '../demos/card';
import D37 from '../demos/chain-carousel';
import D38 from '../demos/checkbox';
import D39 from '../demos/collapsible';
import D40 from '../demos/command';
import D41 from '../demos/confetti-button';
import D42 from '../demos/connection-graph';
import D43 from '../demos/context-menu';
import D44 from '../demos/cool-slide-gallery';
import D45 from '../demos/cool-theme-toggle';
import D46 from '../demos/count-up';
import D47 from '../demos/dialog';
import D48 from '../demos/dot-grid-background';
import D49 from '../demos/dot-pattern';
import D50 from '../demos/drag-order-list';
import D51 from '../demos/draggable-reorder-list';
import D52 from '../demos/drawer';
import D53 from '../demos/dropdown-menu';
import D54 from '../demos/electro-border';
import D55 from '../demos/expandable-search-bar';
import D56 from '../demos/expandable-speed-dial';
import D57 from '../demos/fall-beam-background';
import D58 from '../demos/fluid-button';
import D59 from '../demos/glass-folder';
import D60 from '../demos/glitch-button';
import D61 from '../demos/glowing-background';
import D62 from '../demos/glowing-cards';
import D63 from '../demos/glowing-lights';
import D64 from '../demos/gradient-background';
import D65 from '../demos/gradient-btn-home';
import D66 from '../demos/gradient-button';
import D67 from '../demos/grid-dot-backgrounds';
import D68 from '../demos/hamburger-menu-overlay';
import D69 from '../demos/hell-background';
import D70 from '../demos/holo-button';
import D71 from '../demos/hover-card';
import D72 from '../demos/image-reveal';
import D73 from '../demos/infinite-drift';
import D74 from '../demos/input';
import D75 from '../demos/interactive-card-gallery';
import D76 from '../demos/interactive-card';
import D77 from '../demos/interactive-gradient-card';
import D78 from '../demos/interactive-grid-background';
import D79 from '../demos/iphone16-pro';
import D80 from '../demos/knowledge-convergence';
import D81 from '../demos/label';
import D82 from '../demos/lens';
import D83 from '../demos/looping-words';
import D84 from '../demos/magic-card';
import D85 from '../demos/magic-loader';
import D86 from '../demos/magnetic-button';
import D87 from '../demos/magnetic-field-background';
import D88 from '../demos/marquee-menu';
import D89 from '../demos/menubar';
import D90 from '../demos/morphing-navigation';
import D91 from '../demos/nav-effect';
import D92 from '../demos/navigation-menu';
import D93 from '../demos/nebula-flow';
import D94 from '../demos/neural-link-background';
import D95 from '../demos/orbit-card';
import D96 from '../demos/pagination';
import D97 from '../demos/particle-orbit-effect';
import D98 from '../demos/particles-background';
import D99 from '../demos/popover';
import D100 from '../demos/progress';
import D101 from '../demos/quantum-field';
import D102 from '../demos/radio-group';
import D103 from '../demos/rays-background';
import D104 from '../demos/reflect-background';
import D105 from '../demos/ripple-button';
import D106 from '../demos/ripple-loader';
import D107 from '../demos/rolling-text-3d';
import D108 from '../demos/satin-flow';
import D109 from '../demos/scroll-area';
import D110 from '../demos/scroll-cards';
import D111 from '../demos/scroll-carousel';
import D112 from '../demos/scroll-list';
import D113 from '../demos/scroll-para-3d';
import D114 from '../demos/scroll-para';
import D115 from '../demos/scroll-reveal';
import D116 from '../demos/scroll-timeline';
import D117 from '../demos/scroll-trigger-carousel';
import D118 from '../demos/seasonal-hover-cards';
import D119 from '../demos/select';
import D120 from '../demos/separator';
import D121 from '../demos/shader-background';
import D122 from '../demos/sheet';
import D123 from '../demos/shine-button';
import D124 from '../demos/shiny-text';
import D125 from '../demos/sidebar';
import D126 from '../demos/skeleton';
import D127 from '../demos/slide-to-confirm';
import D128 from '../demos/slider';
import D129 from '../demos/sliding-cards';
import D130 from '../demos/sliding-logo-marquee';
import D131 from '../demos/smokey-background';
import D132 from '../demos/smooth-cursor';
import D133 from '../demos/sparkle-navbar';
import D134 from '../demos/stardust-button';
import D135 from '../demos/stepper';
import D136 from '../demos/stripes-background';
import D137 from '../demos/stylish-carousel';
import D138 from '../demos/switch';
import D139 from '../demos/table';
import D140 from '../demos/tabs';
import D141 from '../demos/team-carousel';
import D142 from '../demos/textarea';
import D143 from '../demos/toast';
import D144 from '../demos/toggle-group';
import D145 from '../demos/toggle-theme';
import D146 from '../demos/toggle';
import D147 from '../demos/tooltip';
import D148 from '../demos/top-loader';
import D149 from '../demos/top-sticky-bar';
import D150 from '../demos/trial-button';
import D151 from '../demos/typing-text';
import D152 from '../demos/vector-flow';
import D153 from '../demos/video-modal';
import D154 from '../demos/video-text';
import D155 from '../demos/wave-background';
import D156 from '../demos/woofy-hover-image';

const MAP = {
  "3d-MarqueewithCustomComponents": D0,
  "3d-hover-gallery": D1,
  "3d-image-carousel": D2,
  "3d-image-gallery": D3,
  "3d-image-ring": D4,
  "3d-marquee": D5,
  "3d-perspective-card": D6,
  "3d-scroll-trigger": D7,
  "3d-slider": D8,
  "CinematicScroll": D9,
  "HangingIdCard": D10,
  "ScrollSnapCarouselPin": D11,
  "ScrollVelocityContainer": D12,
  "SparkleCursor": D13,
  "SpectrumLoader": D14,
  "ThreeDImageCarousel": D15,
  "accordion": D16,
  "ai-prompt": D17,
  "alert-dialog": D18,
  "alert": D19,
  "animated-blob-background": D20,
  "animated-bubble-particles": D21,
  "animated-copy-button": D22,
  "animated-ocean-waves": D23,
  "animated-range-input": D24,
  "aspect-ratio": D25,
  "aurora-background": D26,
  "aurora-text-effect": D27,
  "avatar": D28,
  "badge": D29,
  "beam-circle": D30,
  "beam-grid-background": D31,
  "border-beam": D32,
  "breadcrumb": D33,
  "button": D34,
  "canvas-confetti-cursor": D35,
  "card": D36,
  "chain-carousel": D37,
  "checkbox": D38,
  "collapsible": D39,
  "command": D40,
  "confetti-button": D41,
  "connection-graph": D42,
  "context-menu": D43,
  "cool-slide-gallery": D44,
  "cool-theme-toggle": D45,
  "count-up": D46,
  "dialog": D47,
  "dot-grid-background": D48,
  "dot-pattern": D49,
  "drag-order-list": D50,
  "draggable-reorder-list": D51,
  "drawer": D52,
  "dropdown-menu": D53,
  "electro-border": D54,
  "expandable-search-bar": D55,
  "expandable-speed-dial": D56,
  "fall-beam-background": D57,
  "fluid-button": D58,
  "glass-folder": D59,
  "glitch-button": D60,
  "glowing-background": D61,
  "glowing-cards": D62,
  "glowing-lights": D63,
  "gradient-background": D64,
  "gradient-btn-home": D65,
  "gradient-button": D66,
  "grid-dot-backgrounds": D67,
  "hamburger-menu-overlay": D68,
  "hell-background": D69,
  "holo-button": D70,
  "hover-card": D71,
  "image-reveal": D72,
  "infinite-drift": D73,
  "input": D74,
  "interactive-card-gallery": D75,
  "interactive-card": D76,
  "interactive-gradient-card": D77,
  "interactive-grid-background": D78,
  "iphone16-pro": D79,
  "knowledge-convergence": D80,
  "label": D81,
  "lens": D82,
  "looping-words": D83,
  "magic-card": D84,
  "magic-loader": D85,
  "magnetic-button": D86,
  "magnetic-field-background": D87,
  "marquee-menu": D88,
  "menubar": D89,
  "morphing-navigation": D90,
  "nav-effect": D91,
  "navigation-menu": D92,
  "nebula-flow": D93,
  "neural-link-background": D94,
  "orbit-card": D95,
  "pagination": D96,
  "particle-orbit-effect": D97,
  "particles-background": D98,
  "popover": D99,
  "progress": D100,
  "quantum-field": D101,
  "radio-group": D102,
  "rays-background": D103,
  "reflect-background": D104,
  "ripple-button": D105,
  "ripple-loader": D106,
  "rolling-text-3d": D107,
  "satin-flow": D108,
  "scroll-area": D109,
  "scroll-cards": D110,
  "scroll-carousel": D111,
  "scroll-list": D112,
  "scroll-para-3d": D113,
  "scroll-para": D114,
  "scroll-reveal": D115,
  "scroll-timeline": D116,
  "scroll-trigger-carousel": D117,
  "seasonal-hover-cards": D118,
  "select": D119,
  "separator": D120,
  "shader-background": D121,
  "sheet": D122,
  "shine-button": D123,
  "shiny-text": D124,
  "sidebar": D125,
  "skeleton": D126,
  "slide-to-confirm": D127,
  "slider": D128,
  "sliding-cards": D129,
  "sliding-logo-marquee": D130,
  "smokey-background": D131,
  "smooth-cursor": D132,
  "sparkle-navbar": D133,
  "stardust-button": D134,
  "stepper": D135,
  "stripes-background": D136,
  "stylish-carousel": D137,
  "switch": D138,
  "table": D139,
  "tabs": D140,
  "team-carousel": D141,
  "textarea": D142,
  "toast": D143,
  "toggle-group": D144,
  "toggle-theme": D145,
  "toggle": D146,
  "tooltip": D147,
  "top-loader": D148,
  "top-sticky-bar": D149,
  "trial-button": D150,
  "typing-text": D151,
  "vector-flow": D152,
  "video-modal": D153,
  "video-text": D154,
  "wave-background": D155,
  "woofy-hover-image": D156,
};

class Boundary extends React.Component {
  constructor(p) { super(p); this.state = { err: null }; }
  static getDerivedStateFromError(err) { return { err }; }
  render() {
    if (this.state.err) {
      return React.createElement('div', { style: { font: '13px/1.7 -apple-system, "PingFang SC", sans-serif', color: '#777', maxWidth: 420, textAlign: 'center' } },
        React.createElement('div', { style: { fontWeight: 600, marginBottom: 6, color: '#111' } }, '该组件需要传入内容或参数才能完整展示'),
        React.createElement('div', null, String((this.state.err && this.state.err.message) || this.state.err).slice(0, 240)));
    }
    return this.props.children;
  }
}

const key = new URLSearchParams(location.search).get('c') || "3d-MarqueewithCustomComponents";
const Cmp = MAP[key];
createRoot(document.getElementById('root')).render(
  React.createElement(Boundary, null, Cmp ? React.createElement(Cmp) : React.createElement('div', null, 'unknown demo: ' + key))
);
