/* 自动生成，请勿手改 —— 由 scripts/build-site.mjs 生成。
   一次打包 react + framer-motion + 43 个区块，暴露 window.__BENCHO 给 site/app.js 用。 */
import * as React from "react";
import { createRoot } from "react-dom/client";
import { SOUND_NAMES, play } from "../sounds/sounds";
import { ActionNode as B0 } from "../blocks/action-node/ActionNode";
import { AsciiWake as B1 } from "../blocks/ascii-wake/AsciiWake";
import { Aspect as B2 } from "../blocks/aspect/Aspect";
import { Swap as B3 } from "../blocks/asset-swap/Swap";
import { CardSwap as B4 } from "../blocks/card-swap/CardSwap";
import { Carousel as B5 } from "../blocks/carousel/Carousel";
import { Checklist as B6 } from "../blocks/checklist/Checklist";
import { ContextMeter as B7 } from "../blocks/context-meter/ContextMeter";
import { GlassDock as B8 } from "../blocks/dock/GlassDock";
import { Ball as B9 } from "../blocks/drag-ball/Ball";
import { Reactions as B10 } from "../blocks/emoji-reactions/Reactions";
import { Watcher as B11 } from "../blocks/eye-tracker/Watcher";
import { FoldingBill as B12 } from "../blocks/folding-bill/FoldingBill";
import { Generate as B13 } from "../blocks/generate/Generate";
import { LiquidGlass as B14 } from "../blocks/glass-bubble/LiquidGlass";
import { HeatWord as B15 } from "../blocks/heat-word/HeatWord";
import { Huddle as B16 } from "../blocks/huddle/Huddle";
import { Accordion as B17 } from "../blocks/image-accordion/Accordion";
import { Compare as B18 } from "../blocks/image-compare/Compare";
import { LabelInput as B19 } from "../blocks/label-input/LabelInput";
import { Like as B20 } from "../blocks/like/Like";
import { Create as B21 } from "../blocks/liq-create/Create";
import { Toggle as B22 } from "../blocks/liq-toggle/Toggle";
import { MagneticSelect as B23 } from "../blocks/magnet-select/MagneticSelect";
import { Otp as B24 } from "../blocks/one-time-code/Otp";
import { Palette as B25 } from "../blocks/palette/Palette";
import { Particles as B26 } from "../blocks/particles/Particles";
import { Picker as B27 } from "../blocks/picker/Picker";
import { Balance as B28 } from "../blocks/pull/Balance";
import { Counter as B29 } from "../blocks/rolling-counter/Counter";
import { Seek as B30 } from "../blocks/seek/Seek";
import { Signature as B31 } from "../blocks/signature/Signature";
import { SlideConfirm as B32 } from "../blocks/slide-confirm/SlideConfirm";
import { Slingshot as B33 } from "../blocks/slingshot/Slingshot";
import { Sound as B34 } from "../blocks/sound/Sound";
import { StackedBars as B35 } from "../blocks/stacked-bars/StackedBars";
import { StepPlayer as B36 } from "../blocks/step-player/StepPlayer";
import { Tilt as B37 } from "../blocks/tilt/Tilt";
import { Scrub as B38 } from "../blocks/time-scrubber/Scrub";
import { ToastStack as B39 } from "../blocks/toast-stack/ToastStack";
import { Tower as B40 } from "../blocks/todo-tower/Tower";
import { VoiceNote as B41 } from "../blocks/voice-note/VoiceNote";
import { WakeSlider as B42 } from "../blocks/wake-slider/WakeSlider";

const blocks: Record<string, React.ComponentType<any>> = {
  "action-node": B0,
  "ascii-wake": B1,
  "aspect": B2,
  "asset-swap": B3,
  "card-swap": B4,
  "carousel": B5,
  "checklist": B6,
  "context-meter": B7,
  "dock": B8,
  "drag-ball": B9,
  "emoji-reactions": B10,
  "eye-tracker": B11,
  "folding-bill": B12,
  "generate": B13,
  "glass-bubble": B14,
  "heat-word": B15,
  "huddle": B16,
  "image-accordion": B17,
  "image-compare": B18,
  "label-input": B19,
  "like": B20,
  "liq-create": B21,
  "liq-toggle": B22,
  "magnet-select": B23,
  "one-time-code": B24,
  "palette": B25,
  "particles": B26,
  "picker": B27,
  "pull": B28,
  "rolling-counter": B29,
  "seek": B30,
  "signature": B31,
  "slide-confirm": B32,
  "slingshot": B33,
  "sound": B34,
  "stacked-bars": B35,
  "step-player": B36,
  "tilt": B37,
  "time-scrubber": B38,
  "toast-stack": B39,
  "todo-tower": B40,
  "voice-note": B41,
  "wake-slider": B42,
};

const w = window as any;
w.__BENCHO = {
  React,
  blocks,
  /** 把某个区块挂到元素上，返回 react root（卸载调 root.unmount()） */
  mount(el: HTMLElement, slug: string) {
    const root = createRoot(el);
    root.render(React.createElement(blocks[slug]));
    return root;
  },
  sounds: { names: SOUND_NAMES as string[], play: play as (n: string) => void },
};
