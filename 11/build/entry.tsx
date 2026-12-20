import React from 'react';
import { createRoot } from 'react-dom/client';
import D0 from '../registry/example/android-demo-2';
import D1 from '../registry/example/android-demo-3';
import D2 from '../registry/example/android-demo';
import D3 from '../registry/example/animated-beam-bidirectional';
import D4 from '../registry/example/animated-beam-demo';
import D5 from '../registry/example/animated-beam-multiple-inputs';
import D6 from '../registry/example/animated-beam-multiple-outputs';
import D7 from '../registry/example/animated-beam-unidirectional';
import D8 from '../registry/example/animated-circular-progress-bar-demo';
import D9 from '../registry/example/animated-gradient-text-demo-2';
import D10 from '../registry/example/animated-gradient-text-demo';
import D11 from '../registry/example/animated-grid-pattern-demo';
import D12 from '../registry/example/animated-list-demo';
import D13 from '../registry/example/animated-shiny-text-demo';
import D14 from '../registry/example/animated-theme-toggler-demo';
import D15 from '../registry/example/animated-theme-toggler-diamond-demo';
import D16 from '../registry/example/animated-theme-toggler-hexagon-demo';
import D17 from '../registry/example/animated-theme-toggler-next-themes-demo';
import D18 from '../registry/example/animated-theme-toggler-rectangle-demo';
import D19 from '../registry/example/animated-theme-toggler-square-demo';
import D20 from '../registry/example/animated-theme-toggler-star-demo';
import D21 from '../registry/example/animated-theme-toggler-triangle-demo';
import D22 from '../registry/example/aurora-text-demo';
import D23 from '../registry/example/avatar-circles-demo';
import D24 from '../registry/example/backlight-image-demo';
import D25 from '../registry/example/backlight-svg-demo';
import D26 from '../registry/example/backlight-video-demo';
import D27 from '../registry/example/bento-demo-vertical';
import D28 from '../registry/example/blur-fade-demo';
import D29 from '../registry/example/blur-fade-text-demo';
import D30 from '../registry/example/border-beam-demo-2';
import D31 from '../registry/example/border-beam-demo-3';
import D32 from '../registry/example/border-beam-demo-4';
import D33 from '../registry/example/border-beam-demo';
import D34 from '../registry/example/comic-text-demo';
import D35 from '../registry/example/confetti-basic-cannon';
import D36 from '../registry/example/confetti-custom-shapes';
import D37 from '../registry/example/confetti-demo';
import D38 from '../registry/example/confetti-emoji';
import D39 from '../registry/example/confetti-fireworks';
import D40 from '../registry/example/confetti-random-direction';
import D41 from '../registry/example/confetti-side-cannons';
import D42 from '../registry/example/confetti-stars';
import D43 from '../registry/example/cool-mode-custom';
import D44 from '../registry/example/cool-mode-demo';
import D45 from '../registry/example/dia-text-reveal-demo-2';
import D46 from '../registry/example/dia-text-reveal-demo-3';
import D47 from '../registry/example/dia-text-reveal-demo-4';
import D48 from '../registry/example/dia-text-reveal-demo';
import D49 from '../registry/example/dither-card-demo';
import D50 from '../registry/example/dither-demo';
import D51 from '../registry/example/dither-image-demo';
import D52 from '../registry/example/dither-patterns-demo';
import D53 from '../registry/example/dither-pointer-demo';
import D54 from '../registry/example/dither-shader-demo';
import D55 from '../registry/example/dither-text-demo';
import D56 from '../registry/example/dock-demo-2';
import D57 from '../registry/example/dock-demo-3';
import D58 from '../registry/example/dot-pattern-demo';
import D59 from '../registry/example/dot-pattern-linear-gradient';
import D60 from '../registry/example/dot-pattern-with-glow-effect';
import D61 from '../registry/example/file-tree-demo';
import D62 from '../registry/example/flickering-grid-demo';
import D63 from '../registry/example/flickering-grid-rounded-demo';
import D64 from '../registry/example/floating-3d-particles-demo-2';
import D65 from '../registry/example/floating-3d-particles-demo';
import D66 from '../registry/example/glare-hover-demo-alert';
import D67 from '../registry/example/glare-hover-demo-cta';
import D68 from '../registry/example/glare-hover-demo';
import D69 from '../registry/example/glyph-matrix-demo';
import D70 from '../registry/example/grid-pattern-dashed';
import D71 from '../registry/example/grid-pattern-demo';
import D72 from '../registry/example/grid-pattern-linear-gradient';
import D73 from '../registry/example/hero-video-dialog-demo-top-in-bottom-out';
import D74 from '../registry/example/hero-video-dialog-demo';
import D75 from '../registry/example/hexagon-pattern-dashed';
import D76 from '../registry/example/hexagon-pattern-demo';
import D77 from '../registry/example/hexagon-pattern-linear-gradient';
import D78 from '../registry/example/hexagon-pattern-spacing';
import D79 from '../registry/example/hyper-text-demo';
import D80 from '../registry/example/icon-cloud-demo-2';
import D81 from '../registry/example/icon-cloud-demo-3';
import D82 from '../registry/example/icon-cloud-demo';
import D83 from '../registry/example/interactive-grid-pattern-demo-2';
import D84 from '../registry/example/interactive-grid-pattern-demo';
import D85 from '../registry/example/interactive-hover-button-demo';
import D86 from '../registry/example/iphone-demo-2';
import D87 from '../registry/example/iphone-demo-3';
import D88 from '../registry/example/iphone-demo';
import D89 from '../registry/example/kinetic-text-demo';
import D90 from '../registry/example/lens-demo-2';
import D91 from '../registry/example/lens-demo-3';
import D92 from '../registry/example/lens-demo';
import D93 from '../registry/example/light-rays-demo';
import D94 from '../registry/example/line-shadow-text-demo';
import D95 from '../registry/example/magic-card-demo';
import D96 from '../registry/example/marquee-3d';
import D97 from '../registry/example/marquee-demo-vertical';
import D98 from '../registry/example/marquee-demo';
import D99 from '../registry/example/marquee-logos';
import D100 from '../registry/example/meteors-demo';
import D101 from '../registry/example/morphing-text-demo';
import D102 from '../registry/example/neon-gradient-card-demo';
import D103 from '../registry/example/noise-texture-demo-2';
import D104 from '../registry/example/noise-texture-demo-3';
import D105 from '../registry/example/noise-texture-demo-4';
import D106 from '../registry/example/noise-texture-demo';
import D107 from '../registry/example/number-ticker-decimal-demo';
import D108 from '../registry/example/number-ticker-demo-2';
import D109 from '../registry/example/number-ticker-demo';
import D110 from '../registry/example/orbiting-circles-demo';
import D111 from '../registry/example/particles-demo';
import D112 from '../registry/example/pixel-image-demo';
import D113 from '../registry/example/pointer-demo-1';
import D114 from '../registry/example/progressive-blur-demo';
import D115 from '../registry/example/pulsating-button-demo-2';
import D116 from '../registry/example/pulsating-button-demo';
import D117 from '../registry/example/rainbow-button-demo-2';
import D118 from '../registry/example/rainbow-button-demo';
import D119 from '../registry/example/retro-grid-demo';
import D120 from '../registry/example/ripple-button-demo';
import D121 from '../registry/example/ripple-demo';
import D122 from '../registry/example/safari-demo-2';
import D123 from '../registry/example/safari-demo-3';
import D124 from '../registry/example/safari-demo-4';
import D125 from '../registry/example/safari-demo';
import D126 from '../registry/example/scroll-based-velocity-demo';
import D127 from '../registry/example/scroll-based-velocity-images-demo';
import D128 from '../registry/example/scroll-progress-demo';
import D129 from '../registry/example/shimmer-button-demo';
import D130 from '../registry/example/shine-border-demo-2';
import D131 from '../registry/example/shine-border-demo';
import D132 from '../registry/example/shiny-button-demo';
import D133 from '../registry/example/smooth-cursor-demo';
import D134 from '../registry/example/sparkles-text-demo';
import D135 from '../registry/example/spinning-text-demo-2';
import D136 from '../registry/example/spinning-text-demo';
import D137 from '../registry/example/striped-pattern-dashed';
import D138 from '../registry/example/striped-pattern-demo';
import D139 from '../registry/example/striped-pattern-right';
import D140 from '../registry/example/terminal-demo-2';
import D141 from '../registry/example/terminal-demo';
import D142 from '../registry/example/text-3d-flip-demo-2';
import D143 from '../registry/example/text-3d-flip-demo';
import D144 from '../registry/example/text-animate-demo-2';
import D145 from '../registry/example/text-animate-demo-3';
import D146 from '../registry/example/text-animate-demo-4';
import D147 from '../registry/example/text-animate-demo-5';
import D148 from '../registry/example/text-animate-demo-6';
import D149 from '../registry/example/text-animate-demo-7';
import D150 from '../registry/example/text-animate-demo-8';
import D151 from '../registry/example/text-animate-demo-9';
import D152 from '../registry/example/text-animate-demo';
import D153 from '../registry/example/text-reveal-demo';
import D154 from '../registry/example/typing-animation-demo-2';
import D155 from '../registry/example/typing-animation-demo-3';
import D156 from '../registry/example/typing-animation-demo-4';
import D157 from '../registry/example/typing-animation-demo-5';
import D158 from '../registry/example/typing-animation-demo-6';
import D159 from '../registry/example/typing-animation-demo-7';
import D160 from '../registry/example/typing-animation-demo-8';
import D161 from '../registry/example/typing-animation-demo';
import D162 from '../registry/example/video-text-demo';
import D163 from '../registry/example/warp-background-demo';
import D164 from '../registry/example/word-rotate-demo';

const DEMOS: Record<string, React.ComponentType<any>> = {
  "android-demo-2": D0,
  "android-demo-3": D1,
  "android-demo": D2,
  "animated-beam-bidirectional": D3,
  "animated-beam-demo": D4,
  "animated-beam-multiple-inputs": D5,
  "animated-beam-multiple-outputs": D6,
  "animated-beam-unidirectional": D7,
  "animated-circular-progress-bar-demo": D8,
  "animated-gradient-text-demo-2": D9,
  "animated-gradient-text-demo": D10,
  "animated-grid-pattern-demo": D11,
  "animated-list-demo": D12,
  "animated-shiny-text-demo": D13,
  "animated-theme-toggler-demo": D14,
  "animated-theme-toggler-diamond-demo": D15,
  "animated-theme-toggler-hexagon-demo": D16,
  "animated-theme-toggler-next-themes-demo": D17,
  "animated-theme-toggler-rectangle-demo": D18,
  "animated-theme-toggler-square-demo": D19,
  "animated-theme-toggler-star-demo": D20,
  "animated-theme-toggler-triangle-demo": D21,
  "aurora-text-demo": D22,
  "avatar-circles-demo": D23,
  "backlight-image-demo": D24,
  "backlight-svg-demo": D25,
  "backlight-video-demo": D26,
  "bento-demo-vertical": D27,
  "blur-fade-demo": D28,
  "blur-fade-text-demo": D29,
  "border-beam-demo-2": D30,
  "border-beam-demo-3": D31,
  "border-beam-demo-4": D32,
  "border-beam-demo": D33,
  "comic-text-demo": D34,
  "confetti-basic-cannon": D35,
  "confetti-custom-shapes": D36,
  "confetti-demo": D37,
  "confetti-emoji": D38,
  "confetti-fireworks": D39,
  "confetti-random-direction": D40,
  "confetti-side-cannons": D41,
  "confetti-stars": D42,
  "cool-mode-custom": D43,
  "cool-mode-demo": D44,
  "dia-text-reveal-demo-2": D45,
  "dia-text-reveal-demo-3": D46,
  "dia-text-reveal-demo-4": D47,
  "dia-text-reveal-demo": D48,
  "dither-card-demo": D49,
  "dither-demo": D50,
  "dither-image-demo": D51,
  "dither-patterns-demo": D52,
  "dither-pointer-demo": D53,
  "dither-shader-demo": D54,
  "dither-text-demo": D55,
  "dock-demo-2": D56,
  "dock-demo-3": D57,
  "dot-pattern-demo": D58,
  "dot-pattern-linear-gradient": D59,
  "dot-pattern-with-glow-effect": D60,
  "file-tree-demo": D61,
  "flickering-grid-demo": D62,
  "flickering-grid-rounded-demo": D63,
  "floating-3d-particles-demo-2": D64,
  "floating-3d-particles-demo": D65,
  "glare-hover-demo-alert": D66,
  "glare-hover-demo-cta": D67,
  "glare-hover-demo": D68,
  "glyph-matrix-demo": D69,
  "grid-pattern-dashed": D70,
  "grid-pattern-demo": D71,
  "grid-pattern-linear-gradient": D72,
  "hero-video-dialog-demo-top-in-bottom-out": D73,
  "hero-video-dialog-demo": D74,
  "hexagon-pattern-dashed": D75,
  "hexagon-pattern-demo": D76,
  "hexagon-pattern-linear-gradient": D77,
  "hexagon-pattern-spacing": D78,
  "hyper-text-demo": D79,
  "icon-cloud-demo-2": D80,
  "icon-cloud-demo-3": D81,
  "icon-cloud-demo": D82,
  "interactive-grid-pattern-demo-2": D83,
  "interactive-grid-pattern-demo": D84,
  "interactive-hover-button-demo": D85,
  "iphone-demo-2": D86,
  "iphone-demo-3": D87,
  "iphone-demo": D88,
  "kinetic-text-demo": D89,
  "lens-demo-2": D90,
  "lens-demo-3": D91,
  "lens-demo": D92,
  "light-rays-demo": D93,
  "line-shadow-text-demo": D94,
  "magic-card-demo": D95,
  "marquee-3d": D96,
  "marquee-demo-vertical": D97,
  "marquee-demo": D98,
  "marquee-logos": D99,
  "meteors-demo": D100,
  "morphing-text-demo": D101,
  "neon-gradient-card-demo": D102,
  "noise-texture-demo-2": D103,
  "noise-texture-demo-3": D104,
  "noise-texture-demo-4": D105,
  "noise-texture-demo": D106,
  "number-ticker-decimal-demo": D107,
  "number-ticker-demo-2": D108,
  "number-ticker-demo": D109,
  "orbiting-circles-demo": D110,
  "particles-demo": D111,
  "pixel-image-demo": D112,
  "pointer-demo-1": D113,
  "progressive-blur-demo": D114,
  "pulsating-button-demo-2": D115,
  "pulsating-button-demo": D116,
  "rainbow-button-demo-2": D117,
  "rainbow-button-demo": D118,
  "retro-grid-demo": D119,
  "ripple-button-demo": D120,
  "ripple-demo": D121,
  "safari-demo-2": D122,
  "safari-demo-3": D123,
  "safari-demo-4": D124,
  "safari-demo": D125,
  "scroll-based-velocity-demo": D126,
  "scroll-based-velocity-images-demo": D127,
  "scroll-progress-demo": D128,
  "shimmer-button-demo": D129,
  "shine-border-demo-2": D130,
  "shine-border-demo": D131,
  "shiny-button-demo": D132,
  "smooth-cursor-demo": D133,
  "sparkles-text-demo": D134,
  "spinning-text-demo-2": D135,
  "spinning-text-demo": D136,
  "striped-pattern-dashed": D137,
  "striped-pattern-demo": D138,
  "striped-pattern-right": D139,
  "terminal-demo-2": D140,
  "terminal-demo": D141,
  "text-3d-flip-demo-2": D142,
  "text-3d-flip-demo": D143,
  "text-animate-demo-2": D144,
  "text-animate-demo-3": D145,
  "text-animate-demo-4": D146,
  "text-animate-demo-5": D147,
  "text-animate-demo-6": D148,
  "text-animate-demo-7": D149,
  "text-animate-demo-8": D150,
  "text-animate-demo-9": D151,
  "text-animate-demo": D152,
  "text-reveal-demo": D153,
  "typing-animation-demo-2": D154,
  "typing-animation-demo-3": D155,
  "typing-animation-demo-4": D156,
  "typing-animation-demo-5": D157,
  "typing-animation-demo-6": D158,
  "typing-animation-demo-7": D159,
  "typing-animation-demo-8": D160,
  "typing-animation-demo": D161,
  "video-text-demo": D162,
  "warp-background-demo": D163,
  "word-rotate-demo": D164,
};
(window as any).__DEMOS = DEMOS;
(window as any).__DEMO_KEYS = Object.keys(DEMOS);
const mount = document.getElementById('root');
const key = new URLSearchParams(location.search).get('c');
if (mount) {
  const Comp = key ? DEMOS[key] : null;
  if (Comp) createRoot(mount).render(React.createElement(Comp));
}
