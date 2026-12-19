import React from "react";
import { createRoot } from "react-dom/client";
import { Demo as D0 } from "../demos/AnimatePresence";
import { Demo as D1 } from "../demos/AnimatePresence-image-gallery";
import { Demo as D2 } from "../demos/AnimatePresence-layout-animations-siblings";
import { Demo as D3 } from "../demos/AnimatePresence-notifications-list";
import { Demo as D4 } from "../demos/AnimatePresence-notifications-list-pop";
import { Demo as D5 } from "../demos/AnimatePresence-parallel-children";
import { Demo as D6 } from "../demos/AnimatePresence-siblings";
import { Demo as D7 } from "../demos/AnimatePresence-switch";
import { Demo as D8 } from "../demos/AnimatePresence-variants";
import { Demo as D9 } from "../demos/AnimatePresence-wait";
import { Demo as D10 } from "../demos/Animation-CSS-variables";
import { Demo as D11 } from "../demos/Animation-animate";
import { Demo as D12 } from "../demos/Animation-batch-read-writes";
import { Demo as D13 } from "../demos/Animation-between-value-types";
import { Demo as D14 } from "../demos/Animation-between-value-types-x";
import { Demo as D15 } from "../demos/Animation-boxShadow";
import { Demo as D16 } from "../demos/Animation-cleanup";
import { Demo as D17 } from "../demos/Animation-display-visibility";
import { Demo as D18 } from "../demos/Animation-filter";
import { Demo as D19 } from "../demos/Animation-height-auto-display-none";
import { Demo as D20 } from "../demos/Animation-height-auto-padding";
import { Demo as D21 } from "../demos/Animation-height-auto-rotate-scale";
import { Demo as D22 } from "../demos/Animation-keyframes";
import { Demo as D23 } from "../demos/Animation-layout-delay-children";
import { Demo as D24 } from "../demos/Animation-layout-nested-position";
import { Demo as D25 } from "../demos/Animation-layout-scale-correction";
import { Demo as D26 } from "../demos/Animation-layout-seperate-children";
import { Demo as D27 } from "../demos/Animation-layout-size";
import { Demo as D28 } from "../demos/Animation-layout-text-size";
import { Demo as D29 } from "../demos/Animation-layout-transform-template";
import { Demo as D30 } from "../demos/Animation-layout-update-stress";
import { Demo as D31 } from "../demos/Animation-repeat-spring";
import { Demo as D32 } from "../demos/Animation-reverse";
import { Demo as D33 } from "../demos/Animation-spring-css";
import { Demo as D34 } from "../demos/Animation-stagger";
import { Demo as D35 } from "../demos/Animation-stagger-custom";
import { Demo as D36 } from "../demos/Animation-stress-mount";
import { Demo as D37 } from "../demos/Animation-transition-tween";
import { Demo as D38 } from "../demos/Animation-useAnimate-initial-transform";
import { Demo as D39 } from "../demos/Animation-variants";
import { Demo as D40 } from "../demos/Benchmark-cold-start-motion";
import { Demo as D41 } from "../demos/Drag-SharedLayout";
import { Demo as D42 } from "../demos/Drag-block-viewport-conditionally";
import { Demo as D43 } from "../demos/Drag-constraints-ref";
import { Demo as D44 } from "../demos/Drag-constraints-ref-small-container";
import { Demo as D45 } from "../demos/Drag-constraints-ref-small-container-layout";
import { Demo as D46 } from "../demos/Drag-constraints-relative";
import { Demo as D47 } from "../demos/Drag-constraints-resize";
import { Demo as D48 } from "../demos/Drag-draggable";
import { Demo as D49 } from "../demos/Drag-external-handlers";
import { Demo as D50 } from "../demos/Drag-nested";
import { Demo as D51 } from "../demos/Drag-svg";
import { Demo as D52 } from "../demos/Drag-svg-viewbox";
import { Demo as D53 } from "../demos/Drag-to-reorder";
import { Demo as D54 } from "../demos/Events-whileFocus-variants";

const MAP = { "AnimatePresence": D0, "AnimatePresence-image-gallery": D1, "AnimatePresence-layout-animations-siblings": D2, "AnimatePresence-notifications-list": D3, "AnimatePresence-notifications-list-pop": D4, "AnimatePresence-parallel-children": D5, "AnimatePresence-siblings": D6, "AnimatePresence-switch": D7, "AnimatePresence-variants": D8, "AnimatePresence-wait": D9, "Animation-CSS-variables": D10, "Animation-animate": D11, "Animation-batch-read-writes": D12, "Animation-between-value-types": D13, "Animation-between-value-types-x": D14, "Animation-boxShadow": D15, "Animation-cleanup": D16, "Animation-display-visibility": D17, "Animation-filter": D18, "Animation-height-auto-display-none": D19, "Animation-height-auto-padding": D20, "Animation-height-auto-rotate-scale": D21, "Animation-keyframes": D22, "Animation-layout-delay-children": D23, "Animation-layout-nested-position": D24, "Animation-layout-scale-correction": D25, "Animation-layout-seperate-children": D26, "Animation-layout-size": D27, "Animation-layout-text-size": D28, "Animation-layout-transform-template": D29, "Animation-layout-update-stress": D30, "Animation-repeat-spring": D31, "Animation-reverse": D32, "Animation-spring-css": D33, "Animation-stagger": D34, "Animation-stagger-custom": D35, "Animation-stress-mount": D36, "Animation-transition-tween": D37, "Animation-useAnimate-initial-transform": D38, "Animation-variants": D39, "Benchmark-cold-start-motion": D40, "Drag-SharedLayout": D41, "Drag-block-viewport-conditionally": D42, "Drag-constraints-ref": D43, "Drag-constraints-ref-small-container": D44, "Drag-constraints-ref-small-container-layout": D45, "Drag-constraints-relative": D46, "Drag-constraints-resize": D47, "Drag-draggable": D48, "Drag-external-handlers": D49, "Drag-nested": D50, "Drag-svg": D51, "Drag-svg-viewbox": D52, "Drag-to-reorder": D53, "Events-whileFocus-variants": D54 };

class Boundary extends React.Component {
  constructor(p) { super(p); this.state = { err: null }; }
  static getDerivedStateFromError(e) { return { err: String((e && e.message) || e) }; }
  render() {
    if (this.state.err) return React.createElement("div", { style: { color: "#8b8b93", fontSize: 13, padding: 24, textAlign: "center", lineHeight: 1.6 } }, "该示例需交互或外部资源才能展示：" + this.state.err);
    return this.props.children;
  }
}

const key = new URLSearchParams(location.search).get("c");
const C = MAP[key] || MAP["AnimatePresence"];
createRoot(document.getElementById("root")).render(
  React.createElement(Boundary, null, C ? React.createElement(C) : null)
);
