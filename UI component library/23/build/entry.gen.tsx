import React from "react";
import { createRoot } from "react-dom/client";
import { Demo as D0 } from "../demos/feature-grid";
import { Demo as D1 } from "../demos/hero";
import { Demo as D2 } from "../demos/pricing";
import { Demo as D3 } from "../demos/animated-list";
import { Demo as D4 } from "../demos/bounce";
import { Demo as D5 } from "../demos/fade-in";
import { Demo as D6 } from "../demos/fade-in-unblur";
import { Demo as D7 } from "../demos/rotate-in";
import { Demo as D8 } from "../demos/scale-in";
import { Demo as D9 } from "../demos/smooth-reveal";
import { Demo as D10 } from "../demos/stagger-list";
import { Demo as D11 } from "../demos/animated-beam";
import { Demo as D12 } from "../demos/orbiting-elements";
import { Demo as D13 } from "../demos/gradient-flow";
import { Demo as D14 } from "../demos/meteors";
import { Demo as D15 } from "../demos/retro-grid";
import { Demo as D16 } from "../demos/sparkling-grid";
import { Demo as D17 } from "../demos/aurora";
import { Demo as D18 } from "../demos/dot-pattern";
import { Demo as D19 } from "../demos/particles";
import { Demo as D20 } from "../demos/loading-button";
import { Demo as D21 } from "../demos/magnetic-button";
import { Demo as D22 } from "../demos/ripple-button";
import { Demo as D23 } from "../demos/shimmer-button";
import { Demo as D24 } from "../demos/subscribe-button";
import { Demo as D25 } from "../demos/rainbow-button";
import { Demo as D26 } from "../demos/confetti-button";
import { Demo as D27 } from "../demos/card-stack";
import { Demo as D28 } from "../demos/flip-card";
import { Demo as D29 } from "../demos/glowing-card";
import { Demo as D30 } from "../demos/morphing-card";
import { Demo as D31 } from "../demos/tilt-card";
import { Demo as D32 } from "../demos/expandable-card";
import { Demo as D33 } from "../demos/avatar-stack";
import { Demo as D34 } from "../demos/bento-grid";
import { Demo as D35 } from "../demos/border-beam";
import { Demo as D36 } from "../demos/dock";
import { Demo as D37 } from "../demos/liquid-tabs";
import { Demo as D38 } from "../demos/marquee";
import { Demo as D39 } from "../demos/scratch-to-reveal";
import { Demo as D40 } from "../demos/scroll-progress";
import { Demo as D41 } from "../demos/shimmer-effect";
import { Demo as D42 } from "../demos/timeline";
import { Demo as D43 } from "../demos/terminal";
import { Demo as D44 } from "../demos/comparison-slider";
import { Demo as D45 } from "../demos/progress-ring";
import { Demo as D46 } from "../demos/number-ticker";
import { Demo as D47 } from "../demos/scroll-reveal";
import { Demo as D48 } from "../demos/gravity-text-swap";
import { Demo as D49 } from "../demos/split-flap";
import { Demo as D50 } from "../demos/text-scramble";
import { Demo as D51 } from "../demos/text-shine";
import { Demo as D52 } from "../demos/text-writer";
import { Demo as D53 } from "../demos/gradient-text";
import { Demo as D54 } from "../demos/flip-words";

const MAP = { "feature-grid": D0, "hero": D1, "pricing": D2, "animated-list": D3, "bounce": D4, "fade-in": D5, "fade-in-unblur": D6, "rotate-in": D7, "scale-in": D8, "smooth-reveal": D9, "stagger-list": D10, "animated-beam": D11, "orbiting-elements": D12, "gradient-flow": D13, "meteors": D14, "retro-grid": D15, "sparkling-grid": D16, "aurora": D17, "dot-pattern": D18, "particles": D19, "loading-button": D20, "magnetic-button": D21, "ripple-button": D22, "shimmer-button": D23, "subscribe-button": D24, "rainbow-button": D25, "confetti-button": D26, "card-stack": D27, "flip-card": D28, "glowing-card": D29, "morphing-card": D30, "tilt-card": D31, "expandable-card": D32, "avatar-stack": D33, "bento-grid": D34, "border-beam": D35, "dock": D36, "liquid-tabs": D37, "marquee": D38, "scratch-to-reveal": D39, "scroll-progress": D40, "shimmer-effect": D41, "timeline": D42, "terminal": D43, "comparison-slider": D44, "progress-ring": D45, "number-ticker": D46, "scroll-reveal": D47, "gravity-text-swap": D48, "split-flap": D49, "text-scramble": D50, "text-shine": D51, "text-writer": D52, "gradient-text": D53, "flip-words": D54 };

class Boundary extends React.Component {
  constructor(p) { super(p); this.state = { err: null }; }
  static getDerivedStateFromError(e) { return { err: String((e && e.message) || e) }; }
  render() {
    if (this.state.err) return React.createElement("div", { style: { color: "#8b8b93", fontSize: 13, padding: 24, textAlign: "center", lineHeight: 1.6 } }, "该示例需交互或外部资源才能展示：" + this.state.err);
    return this.props.children;
  }
}

const key = new URLSearchParams(location.search).get("c");
const C = MAP[key] || MAP["feature-grid"];
createRoot(document.getElementById("root")).render(React.createElement(Boundary, null, C ? React.createElement(C) : null));
