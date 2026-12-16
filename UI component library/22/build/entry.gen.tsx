import React from 'react';
import { createRoot } from 'react-dom/client';
import D0 from '../demos/3d-MarqueewithCustomComponents';
import D1 from '../demos/3d-carousel';
import D2 from '../demos/3d-hover-gallery';
import D3 from '../demos/3d-image-carousel';
import D4 from '../demos/3d-image-gallery';
import D5 from '../demos/3d-image-ring';
import D6 from '../demos/3d-image-slider';
import D7 from '../demos/3d-marquee';
import D8 from '../demos/3d-model-viewer';
import D9 from '../demos/3d-perspective-card';
import D10 from '../demos/3d-scroll-trigger';
import D11 from '../demos/3d-slider';
import D12 from '../demos/CinematicScroll';
import D13 from '../demos/Dock';
import D14 from '../demos/HangingIdCard';
import D15 from '../demos/ScrollSnapCarouselPin';
import D16 from '../demos/ScrollVelocityContainer';
import D17 from '../demos/SparkleCursor';
import D18 from '../demos/SpectrumLoader';
import D19 from '../demos/ThreeDImageCarousel';
import D20 from '../demos/accordion';
import D21 from '../demos/ai-prompt';
import D22 from '../demos/alert-dialog';
import D23 from '../demos/alert';
import D24 from '../demos/angled-slider';
import D25 from '../demos/animated-blob-background';
import D26 from '../demos/animated-bubble-particles';
import D27 from '../demos/animated-copy-button';
import D28 from '../demos/animated-notification';
import D29 from '../demos/animated-ocean-waves';
import D30 from '../demos/animated-range-input';
import D31 from '../demos/animated-wave';
import D32 from '../demos/ascii-wave';
import D33 from '../demos/aspect-ratio';
import D34 from '../demos/aurora-background';
import D35 from '../demos/aurora-shader';
import D36 from '../demos/aurora-text-effect';
import D37 from '../demos/avatar';
import D38 from '../demos/badge';
import D39 from '../demos/beam-circle';
import D40 from '../demos/beam-grid-background';
import D41 from '../demos/border-beam';
import D42 from '../demos/breadcrumb';
import D43 from '../demos/button';
import D44 from '../demos/calendar';
import D45 from '../demos/canvas-confetti-cursor';
import D46 from '../demos/card';
import D47 from '../demos/carousel';
import D48 from '../demos/chain-carousel';
import D49 from '../demos/chart';
import D50 from '../demos/checkbox';
import D51 from '../demos/code-hover-cards';
import D52 from '../demos/collapsible';
import D53 from '../demos/command';
import D54 from '../demos/confetti-button';
import D55 from '../demos/connection-graph';
import D56 from '../demos/context-menu';
import D57 from '../demos/cool-slide-gallery';
import D58 from '../demos/cool-theme-toggle';
import D59 from '../demos/cosmic-dust';
import D60 from '../demos/cosmic-singularity-background';
import D61 from '../demos/count-up';
import D62 from '../demos/cyber-hive-background';
import D63 from '../demos/dialog';
import D64 from '../demos/dot-grid-background';
import D65 from '../demos/dot-pattern';
import D66 from '../demos/drag-order-list';
import D67 from '../demos/draggable-reorder-list';
import D68 from '../demos/drawer';
import D69 from '../demos/dropdown-menu';
import D70 from '../demos/electro-border';
import D71 from '../demos/ether-waves-background';
import D72 from '../demos/expandable-search-bar';
import D73 from '../demos/expandable-speed-dial';
import D74 from '../demos/fall-beam-background';
import D75 from '../demos/fluid-action-panel';
import D76 from '../demos/fluid-button';
import D77 from '../demos/fluid-chrome-background';
import D78 from '../demos/form';
import D79 from '../demos/glass-coin-carousel';
import D80 from '../demos/glass-folder';
import D81 from '../demos/glitch-button';
import D82 from '../demos/globe';
import D83 from '../demos/glowing-background';
import D84 from '../demos/glowing-cards';
import D85 from '../demos/glowing-lights';
import D86 from '../demos/gradient-background';
import D87 from '../demos/gradient-btn-home';
import D88 from '../demos/gradient-button';
import D89 from '../demos/grid-dot-backgrounds';
import D90 from '../demos/hamburger-menu-overlay';
import D91 from '../demos/hell-background';
import D92 from '../demos/holo-button';
import D93 from '../demos/holographic-wave';
import D94 from '../demos/hover-card';
import D95 from '../demos/image-reveal';
import D96 from '../demos/image-sliding-marquee';
import D97 from '../demos/image-trail-effect';
import D98 from '../demos/infinite-drift';
import D99 from '../demos/input';
import D100 from '../demos/interactive-card-gallery';
import D101 from '../demos/interactive-card';
import D102 from '../demos/interactive-gradient-card';
import D103 from '../demos/interactive-grid-background';
import D104 from '../demos/iphone16-pro';
import D105 from '../demos/knowledge-convergence';
import D106 from '../demos/label';
import D107 from '../demos/lens';
import D108 from '../demos/liquid-fluid';
import D109 from '../demos/liquid-surface';
import D110 from '../demos/looping-words';
import D111 from '../demos/magic-card';
import D112 from '../demos/magic-loader';
import D113 from '../demos/magnetic-button';
import D114 from '../demos/magnetic-field-background';
import D115 from '../demos/marquee-menu';
import D116 from '../demos/menubar';
import D117 from '../demos/morphing-navigation';
import D118 from '../demos/nav-effect';
import D119 from '../demos/navigation-menu';
import D120 from '../demos/nebula-flow';
import D121 from '../demos/neural-link-background';
import D122 from '../demos/orbit-card';
import D123 from '../demos/pagination';
import D124 from '../demos/particle-orbit-effect';
import D125 from '../demos/particles-background';
import D126 from '../demos/plasma-globe';
import D127 from '../demos/popover';
import D128 from '../demos/progress';
import D129 from '../demos/quantum-field';
import D130 from '../demos/radio-group';
import D131 from '../demos/rays-background';
import D132 from '../demos/reflect-background';
import D133 from '../demos/resizable';
import D134 from '../demos/ripple-button';
import D135 from '../demos/ripple-loader';
import D136 from '../demos/rolling-text-3d';
import D137 from '../demos/satin-flow';
import D138 from '../demos/scroll-area';
import D139 from '../demos/scroll-cards';
import D140 from '../demos/scroll-carousel';
import D141 from '../demos/scroll-list';
import D142 from '../demos/scroll-para-3d';
import D143 from '../demos/scroll-para';
import D144 from '../demos/scroll-reveal';
import D145 from '../demos/scroll-timeline';
import D146 from '../demos/scroll-trigger-carousel';
import D147 from '../demos/seasonal-hover-cards';
import D148 from '../demos/select';
import D149 from '../demos/separator';
import D150 from '../demos/shader-background';
import D151 from '../demos/sheet';
import D152 from '../demos/shine-button';
import D153 from '../demos/shiny-text';
import D154 from '../demos/sidebar';
import D155 from '../demos/skeleton';
import D156 from '../demos/slide-to-confirm';
import D157 from '../demos/slider';
import D158 from '../demos/sliding-cards';
import D159 from '../demos/sliding-logo-marquee';
import D160 from '../demos/smokey-background';
import D161 from '../demos/smokey-cursor-hero';
import D162 from '../demos/smokey-cursor';
import D163 from '../demos/smooth-cursor';
import D164 from '../demos/sparkle-navbar';
import D165 from '../demos/sparkle-particles';
import D166 from '../demos/stack-list';
import D167 from '../demos/stardust-button';
import D168 from '../demos/stepper';
import D169 from '../demos/stripes-background';
import D170 from '../demos/stylish-carousel';
import D171 from '../demos/switch';
import D172 from '../demos/table';
import D173 from '../demos/tabs';
import D174 from '../demos/team-carousel';
import D175 from '../demos/terminal-card';
import D176 from '../demos/text-scroll-marquee';
import D177 from '../demos/textarea';
import D178 from '../demos/toast';
import D179 from '../demos/toaster';
import D180 from '../demos/toggle-group';
import D181 from '../demos/toggle-theme';
import D182 from '../demos/toggle';
import D183 from '../demos/tooltip';
import D184 from '../demos/top-loader';
import D185 from '../demos/top-sticky-bar';
import D186 from '../demos/trial-button';
import D187 from '../demos/trusted-users';
import D188 from '../demos/typing-text';
import D189 from '../demos/vector-flow';
import D190 from '../demos/video-modal';
import D191 from '../demos/video-text';
import D192 from '../demos/wave-background';
import D193 from '../demos/wavy-ripple-background';
import D194 from '../demos/woofy-hover-image';

const MAP = {
  "3d-MarqueewithCustomComponents": D0,
  "3d-carousel": D1,
  "3d-hover-gallery": D2,
  "3d-image-carousel": D3,
  "3d-image-gallery": D4,
  "3d-image-ring": D5,
  "3d-image-slider": D6,
  "3d-marquee": D7,
  "3d-model-viewer": D8,
  "3d-perspective-card": D9,
  "3d-scroll-trigger": D10,
  "3d-slider": D11,
  "CinematicScroll": D12,
  "Dock": D13,
  "HangingIdCard": D14,
  "ScrollSnapCarouselPin": D15,
  "ScrollVelocityContainer": D16,
  "SparkleCursor": D17,
  "SpectrumLoader": D18,
  "ThreeDImageCarousel": D19,
  "accordion": D20,
  "ai-prompt": D21,
  "alert-dialog": D22,
  "alert": D23,
  "angled-slider": D24,
  "animated-blob-background": D25,
  "animated-bubble-particles": D26,
  "animated-copy-button": D27,
  "animated-notification": D28,
  "animated-ocean-waves": D29,
  "animated-range-input": D30,
  "animated-wave": D31,
  "ascii-wave": D32,
  "aspect-ratio": D33,
  "aurora-background": D34,
  "aurora-shader": D35,
  "aurora-text-effect": D36,
  "avatar": D37,
  "badge": D38,
  "beam-circle": D39,
  "beam-grid-background": D40,
  "border-beam": D41,
  "breadcrumb": D42,
  "button": D43,
  "calendar": D44,
  "canvas-confetti-cursor": D45,
  "card": D46,
  "carousel": D47,
  "chain-carousel": D48,
  "chart": D49,
  "checkbox": D50,
  "code-hover-cards": D51,
  "collapsible": D52,
  "command": D53,
  "confetti-button": D54,
  "connection-graph": D55,
  "context-menu": D56,
  "cool-slide-gallery": D57,
  "cool-theme-toggle": D58,
  "cosmic-dust": D59,
  "cosmic-singularity-background": D60,
  "count-up": D61,
  "cyber-hive-background": D62,
  "dialog": D63,
  "dot-grid-background": D64,
  "dot-pattern": D65,
  "drag-order-list": D66,
  "draggable-reorder-list": D67,
  "drawer": D68,
  "dropdown-menu": D69,
  "electro-border": D70,
  "ether-waves-background": D71,
  "expandable-search-bar": D72,
  "expandable-speed-dial": D73,
  "fall-beam-background": D74,
  "fluid-action-panel": D75,
  "fluid-button": D76,
  "fluid-chrome-background": D77,
  "form": D78,
  "glass-coin-carousel": D79,
  "glass-folder": D80,
  "glitch-button": D81,
  "globe": D82,
  "glowing-background": D83,
  "glowing-cards": D84,
  "glowing-lights": D85,
  "gradient-background": D86,
  "gradient-btn-home": D87,
  "gradient-button": D88,
  "grid-dot-backgrounds": D89,
  "hamburger-menu-overlay": D90,
  "hell-background": D91,
  "holo-button": D92,
  "holographic-wave": D93,
  "hover-card": D94,
  "image-reveal": D95,
  "image-sliding-marquee": D96,
  "image-trail-effect": D97,
  "infinite-drift": D98,
  "input": D99,
  "interactive-card-gallery": D100,
  "interactive-card": D101,
  "interactive-gradient-card": D102,
  "interactive-grid-background": D103,
  "iphone16-pro": D104,
  "knowledge-convergence": D105,
  "label": D106,
  "lens": D107,
  "liquid-fluid": D108,
  "liquid-surface": D109,
  "looping-words": D110,
  "magic-card": D111,
  "magic-loader": D112,
  "magnetic-button": D113,
  "magnetic-field-background": D114,
  "marquee-menu": D115,
  "menubar": D116,
  "morphing-navigation": D117,
  "nav-effect": D118,
  "navigation-menu": D119,
  "nebula-flow": D120,
  "neural-link-background": D121,
  "orbit-card": D122,
  "pagination": D123,
  "particle-orbit-effect": D124,
  "particles-background": D125,
  "plasma-globe": D126,
  "popover": D127,
  "progress": D128,
  "quantum-field": D129,
  "radio-group": D130,
  "rays-background": D131,
  "reflect-background": D132,
  "resizable": D133,
  "ripple-button": D134,
  "ripple-loader": D135,
  "rolling-text-3d": D136,
  "satin-flow": D137,
  "scroll-area": D138,
  "scroll-cards": D139,
  "scroll-carousel": D140,
  "scroll-list": D141,
  "scroll-para-3d": D142,
  "scroll-para": D143,
  "scroll-reveal": D144,
  "scroll-timeline": D145,
  "scroll-trigger-carousel": D146,
  "seasonal-hover-cards": D147,
  "select": D148,
  "separator": D149,
  "shader-background": D150,
  "sheet": D151,
  "shine-button": D152,
  "shiny-text": D153,
  "sidebar": D154,
  "skeleton": D155,
  "slide-to-confirm": D156,
  "slider": D157,
  "sliding-cards": D158,
  "sliding-logo-marquee": D159,
  "smokey-background": D160,
  "smokey-cursor-hero": D161,
  "smokey-cursor": D162,
  "smooth-cursor": D163,
  "sparkle-navbar": D164,
  "sparkle-particles": D165,
  "stack-list": D166,
  "stardust-button": D167,
  "stepper": D168,
  "stripes-background": D169,
  "stylish-carousel": D170,
  "switch": D171,
  "table": D172,
  "tabs": D173,
  "team-carousel": D174,
  "terminal-card": D175,
  "text-scroll-marquee": D176,
  "textarea": D177,
  "toast": D178,
  "toaster": D179,
  "toggle-group": D180,
  "toggle-theme": D181,
  "toggle": D182,
  "tooltip": D183,
  "top-loader": D184,
  "top-sticky-bar": D185,
  "trial-button": D186,
  "trusted-users": D187,
  "typing-text": D188,
  "vector-flow": D189,
  "video-modal": D190,
  "video-text": D191,
  "wave-background": D192,
  "wavy-ripple-background": D193,
  "woofy-hover-image": D194,
};

class Boundary extends React.Component {
  constructor(p) { super(p); this.state = { err: null }; }
  static getDerivedStateFromError(err) { return { err }; }
  render() {
    if (this.state.err) {
      return React.createElement('div', { style: { font: '13px/1.7 -apple-system, sans-serif', color: '#666', maxWidth: 420, textAlign: 'center' } },
        React.createElement('div', { style: { fontWeight: 600, marginBottom: 6, color: '#111' } }, '该组件需要传入参数才能展示'),
        React.createElement('div', null, String(this.state.err && this.state.err.message || this.state.err).slice(0, 300)));
    }
    return this.props.children;
  }
}

const key = new URLSearchParams(location.search).get('c') || "3d-MarqueewithCustomComponents";
const Cmp = MAP[key];
const root = createRoot(document.getElementById('root'));
root.render(React.createElement(Boundary, null, Cmp ? React.createElement(Cmp) : React.createElement('div', null, 'unknown demo: ' + key)));
