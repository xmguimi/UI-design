import React from "react";
import { createRoot } from "react-dom/client";
import { Demo as D0 } from "../demos/3d-tilt";
import { Demo as D1 } from "../demos/accordion";
import { Demo as D2 } from "../demos/avatar-group-hover";
import { Demo as D3 } from "../demos/card-resize";
import { Demo as D4 } from "../demos/checkbox-check";
import { Demo as D5 } from "../demos/dropdown-menu-morph";
import { Demo as D6 } from "../demos/error-state-shake";
import { Demo as D7 } from "../demos/icon-swap";
import { Demo as D8 } from "../demos/input-clear-with-dissolve";
import { Demo as D9 } from "../demos/learn-more-hover";
import { Demo as D10 } from "../demos/like-button";
import { Demo as D11 } from "../demos/magnetic-slider";
import { Demo as D12 } from "../demos/menu-dropdown";
import { Demo as D13 } from "../demos/modal-open-close";
import { Demo as D14 } from "../demos/notification-badge";
import { Demo as D15 } from "../demos/number-pop-in";
import { Demo as D16 } from "../demos/number-subtle-change";
import { Demo as D17 } from "../demos/page-side-by-side";
import { Demo as D18 } from "../demos/panel-reveal";
import { Demo as D19 } from "../demos/shimmer-text";
import { Demo as D20 } from "../demos/skeleton-loader-and-reveal";
import { Demo as D21 } from "../demos/spinning-counter";
import { Demo as D22 } from "../demos/success-check";
import { Demo as D23 } from "../demos/tabs-sliding";
import { Demo as D24 } from "../demos/text-states-swap";
import { Demo as D25 } from "../demos/texts-reveal";
import { Demo as D26 } from "../demos/to-do-reorder";
import { Demo as D27 } from "../demos/toast-open-close";
import { Demo as D28 } from "../demos/toggle";
import { Demo as D29 } from "../demos/tooltip-open-close";

const MAP = { "3d-tilt": D0, "accordion": D1, "avatar-group-hover": D2, "card-resize": D3, "checkbox-check": D4, "dropdown-menu-morph": D5, "error-state-shake": D6, "icon-swap": D7, "input-clear-with-dissolve": D8, "learn-more-hover": D9, "like-button": D10, "magnetic-slider": D11, "menu-dropdown": D12, "modal-open-close": D13, "notification-badge": D14, "number-pop-in": D15, "number-subtle-change": D16, "page-side-by-side": D17, "panel-reveal": D18, "shimmer-text": D19, "skeleton-loader-and-reveal": D20, "spinning-counter": D21, "success-check": D22, "tabs-sliding": D23, "text-states-swap": D24, "texts-reveal": D25, "to-do-reorder": D26, "toast-open-close": D27, "toggle": D28, "tooltip-open-close": D29 };

class Boundary extends React.Component {
  constructor(p) { super(p); this.state = { err: null }; }
  static getDerivedStateFromError(e) { return { err: String((e && e.message) || e) }; }
  render() {
    if (this.state.err) return React.createElement("div", { style: { color: "#8b8b93", fontSize: 13, padding: 24, textAlign: "center", lineHeight: 1.6 } }, "该示例需交互或外部资源才能展示：" + this.state.err);
    return this.props.children;
  }
}

const key = new URLSearchParams(location.search).get("c");
const C = MAP[key] || MAP["3d-tilt"];
createRoot(document.getElementById("root")).render(React.createElement(Boundary, null, C ? React.createElement(C) : null));
