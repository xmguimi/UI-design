/* 自动生成，请勿手改 —— 由 scripts/build-registry.mjs 根据 blocks/ 目录生成 */
import type { ComponentType } from "react";

import { ActionNode as C0 } from "../blocks/action-node/ActionNode";
import "../blocks/action-node/ActionNode.css";
import { AsciiWake as C1 } from "../blocks/ascii-wake/AsciiWake";
import "../blocks/ascii-wake/AsciiWake.css";
import { Aspect as C2 } from "../blocks/aspect/Aspect";
import "../blocks/aspect/Aspect.css";
import { Swap as C3 } from "../blocks/asset-swap/Swap";
import "../blocks/asset-swap/Swap.css";
import { CardSwap as C4 } from "../blocks/card-swap/CardSwap";
import "../blocks/card-swap/CardSwap.css";
import { Carousel as C5 } from "../blocks/carousel/Carousel";
import "../blocks/carousel/Carousel.css";
import { Checklist as C6 } from "../blocks/checklist/Checklist";
import "../blocks/checklist/Checklist.css";
import { ContextMeter as C7 } from "../blocks/context-meter/ContextMeter";
import "../blocks/context-meter/ContextMeter.css";
import { GlassDock as C8 } from "../blocks/dock/GlassDock";
import "../blocks/dock/GlassDock.css";
import { Ball as C9 } from "../blocks/drag-ball/Ball";
import "../blocks/drag-ball/Ball.css";
import { Reactions as C10 } from "../blocks/emoji-reactions/Reactions";
import "../blocks/emoji-reactions/Reactions.css";
import { Watcher as C11 } from "../blocks/eye-tracker/Watcher";
import "../blocks/eye-tracker/Watcher.css";
import { FoldingBill as C12 } from "../blocks/folding-bill/FoldingBill";
import "../blocks/folding-bill/FoldingBill.css";
import { Generate as C13 } from "../blocks/generate/Generate";
import "../blocks/generate/Generate.css";
import { LiquidGlass as C14 } from "../blocks/glass-bubble/LiquidGlass";
import "../blocks/glass-bubble/LiquidGlass.css";
import { HeatWord as C15 } from "../blocks/heat-word/HeatWord";
import "../blocks/heat-word/HeatWord.css";
import { Huddle as C16 } from "../blocks/huddle/Huddle";
import "../blocks/huddle/Huddle.css";
import { Accordion as C17 } from "../blocks/image-accordion/Accordion";
import "../blocks/image-accordion/Accordion.css";
import { Compare as C18 } from "../blocks/image-compare/Compare";
import "../blocks/image-compare/Compare.css";
import { LabelInput as C19 } from "../blocks/label-input/LabelInput";
import "../blocks/label-input/LabelInput.css";
import { Like as C20 } from "../blocks/like/Like";
import "../blocks/like/Like.css";
import { Create as C21 } from "../blocks/liq-create/Create";
import "../blocks/liq-create/Create.css";
import { Toggle as C22 } from "../blocks/liq-toggle/Toggle";
import "../blocks/liq-toggle/Toggle.css";
import { MagneticSelect as C23 } from "../blocks/magnet-select/MagneticSelect";
import "../blocks/magnet-select/MagneticSelect.css";
import { Otp as C24 } from "../blocks/one-time-code/Otp";
import "../blocks/one-time-code/Otp.css";
import { Palette as C25 } from "../blocks/palette/Palette";
import "../blocks/palette/Palette.css";
import { Particles as C26 } from "../blocks/particles/Particles";
import "../blocks/particles/Particles.css";
import { Picker as C27 } from "../blocks/picker/Picker";
import "../blocks/picker/Picker.css";
import { Balance as C28 } from "../blocks/pull/Balance";
import "../blocks/pull/Balance.css";
import { Counter as C29 } from "../blocks/rolling-counter/Counter";
import "../blocks/rolling-counter/Counter.css";
import { Seek as C30 } from "../blocks/seek/Seek";
import "../blocks/seek/Seek.css";
import { Signature as C31 } from "../blocks/signature/Signature";
import "../blocks/signature/Signature.css";
import { SlideConfirm as C32 } from "../blocks/slide-confirm/SlideConfirm";
import "../blocks/slide-confirm/SlideConfirm.css";
import { Slingshot as C33 } from "../blocks/slingshot/Slingshot";
import "../blocks/slingshot/Slingshot.css";
import { Sound as C34 } from "../blocks/sound/Sound";
import "../blocks/sound/Sound.css";
import { StackedBars as C35 } from "../blocks/stacked-bars/StackedBars";
import "../blocks/stacked-bars/StackedBars.css";
import { StepPlayer as C36 } from "../blocks/step-player/StepPlayer";
import "../blocks/step-player/StepPlayer.css";
import { Tilt as C37 } from "../blocks/tilt/Tilt";
import "../blocks/tilt/Tilt.css";
import { Scrub as C38 } from "../blocks/time-scrubber/Scrub";
import "../blocks/time-scrubber/Scrub.css";
import { ToastStack as C39 } from "../blocks/toast-stack/ToastStack";
import "../blocks/toast-stack/ToastStack.css";
import { Tower as C40 } from "../blocks/todo-tower/Tower";
import "../blocks/todo-tower/Tower.css";
import { VoiceNote as C41 } from "../blocks/voice-note/VoiceNote";
import "../blocks/voice-note/VoiceNote.css";
import { WakeSlider as C42 } from "../blocks/wake-slider/WakeSlider";
import "../blocks/wake-slider/WakeSlider.css";

export type BlockCategory = "Hover" | "Press" | "Drag" | "Swipe" | "Type" | "Select" | "Slide" | "Other";

export type BlockMeta = {
  slug: string;
  title: string;
  desc: string;
  category: BlockCategory;
  file: string;
  deps: string[];
  Component: ComponentType;
};

export const BLOCKS: BlockMeta[] = [
  {
    slug: "action-node",
    title: "Action node",
    desc: "An automation step card with its controls folded into the corner.",
    category: "Hover",
    file: "blocks/action-node/ActionNode.tsx",
    deps: ["lucide-react"],
    Component: C0,
  },
  {
    slug: "ascii-wake",
    title: "ASCII wake",
    desc: "A cube drawn in ink dots: the pointer drags a wake of characters through it that thicken under the hand and cool back to dots behind it, and a press sends a ring out.",
    category: "Hover",
    file: "blocks/ascii-wake/AsciiWake.tsx",
    deps: [],
    Component: C1,
  },
  {
    slug: "aspect",
    title: "Aspect ratio",
    desc: "Switch the crop between 4:3, 1:1 and 3:4, keeping the same area each time.",
    category: "Select",
    file: "blocks/aspect/Aspect.tsx",
    deps: [],
    Component: C2,
  },
  {
    slug: "asset-swap",
    title: "Asset swap",
    desc: "Flip the arrow to reverse the swap; tap a coin to pick another.",
    category: "Press",
    file: "blocks/asset-swap/Swap.tsx",
    deps: ["framer-motion","lucide-react"],
    Component: C3,
  },
  {
    slug: "card-swap",
    title: "Card swap",
    desc: "A stack of photo cards in depth: press the front card or fling it and it goes straight to the back while the rest step forward, or switch Auto on to have it swap by itself.",
    category: "Drag",
    file: "blocks/card-swap/CardSwap.tsx",
    deps: [],
    Component: C4,
  },
  {
    slug: "carousel",
    title: "Carousel",
    desc: "Cards on a turntable that drift, lean under your pointer and swipe round.",
    category: "Swipe",
    file: "blocks/carousel/Carousel.tsx",
    deps: [],
    Component: C5,
  },
  {
    slug: "checklist",
    title: "Checklist",
    desc: "Tick a task and the box fills, the tick draws in and the words strike out.",
    category: "Press",
    file: "blocks/checklist/Checklist.tsx",
    deps: ["framer-motion"],
    Component: C6,
  },
  {
    slug: "context-meter",
    title: "Context meter",
    desc: "A context window as one stacked bar, or a field of dots. Point at a kind to light it; Compact squeezes the chat down with a sound to match.",
    category: "Hover",
    file: "blocks/context-meter/ContextMeter.tsx",
    deps: ["framer-motion"],
    Component: C7,
  },
  {
    slug: "dock",
    title: "Magnifying dock",
    desc: "A dock whose icons swell toward your cursor, the nearest growing most.",
    category: "Hover",
    file: "blocks/dock/GlassDock.tsx",
    deps: ["lucide-react"],
    Component: C8,
  },
  {
    slug: "drag-ball",
    title: "Dragging ball",
    desc: "A ball you grab: it swells under the pointer and squeezes as you hold it.",
    category: "Drag",
    file: "blocks/drag-ball/Ball.tsx",
    deps: ["framer-motion","liquid-gooey"],
    Component: C9,
  },
  {
    slug: "emoji-reactions",
    title: "Emoji reactions",
    desc: "Press the button and the message turns into a pill of emoji; pick one and it flies down to its reaction chip as the count rolls up.",
    category: "Hover",
    file: "blocks/emoji-reactions/Reactions.tsx",
    deps: ["framer-motion","lucide-react"],
    Component: C10,
  },
  {
    slug: "eye-tracker",
    title: "Eye tracker",
    desc: "Two eyes on a soft cube that turn to follow your cursor around the block.",
    category: "Hover",
    file: "blocks/eye-tracker/Watcher.tsx",
    deps: [],
    Component: C11,
  },
  {
    slug: "folding-bill",
    title: "Folding bill",
    desc: "A bill you can grab, drag and fold; plain or with the dollar print.",
    category: "Drag",
    file: "blocks/folding-bill/FoldingBill.tsx",
    deps: [],
    Component: C12,
  },
  {
    slug: "generate",
    title: "Generate",
    desc: "Press Generate and an image resolves under glass, broad shapes first.",
    category: "Press",
    file: "blocks/generate/Generate.tsx",
    deps: [],
    Component: C13,
  },
  {
    slug: "glass-bubble",
    title: "Glass bubble",
    desc: "Drag a ball of glass over a photo and watch it bend the picture beneath.",
    category: "Drag",
    file: "blocks/glass-bubble/LiquidGlass.tsx",
    deps: [],
    Component: C14,
  },
  {
    slug: "heat-word",
    title: "Heat map",
    desc: "Dots that melt into a heat map under your cursor; press for the next shape.",
    category: "Hover",
    file: "blocks/heat-word/HeatWord.tsx",
    deps: [],
    Component: C15,
  },
  {
    slug: "huddle",
    title: "Huddle",
    desc: "A voice room with two people in it. Join and your blue orb pops in while the others shuffle up, and a sound wave plays over whoever is talking.",
    category: "Press",
    file: "blocks/huddle/Huddle.tsx",
    deps: ["framer-motion","@outpacelabs/avatars","@phosphor-icons/react"],
    Component: C16,
  },
  {
    slug: "image-accordion",
    title: "Image accordion",
    desc: "Hover a photo and it opens while its neighbours give way around it.",
    category: "Hover",
    file: "blocks/image-accordion/Accordion.tsx",
    deps: [],
    Component: C17,
  },
  {
    slug: "image-compare",
    title: "Image compare",
    desc: "Drag the line to compare two pictures; flick it and it glides to the edge.",
    category: "Drag",
    file: "blocks/image-compare/Compare.tsx",
    deps: [],
    Component: C18,
  },
  {
    slug: "label-input",
    title: "Label input",
    desc: "A field whose label lifts into the top edge as you focus it.",
    category: "Type",
    file: "blocks/label-input/LabelInput.tsx",
    deps: ["lucide-react"],
    Component: C19,
  },
  {
    slug: "like",
    title: "Like",
    desc: "Press the heart and it pops with a burst while the count rolls up a digit.",
    category: "Press",
    file: "blocks/like/Like.tsx",
    deps: ["framer-motion","lucide-react"],
    Component: C20,
  },
  {
    slug: "liq-create",
    title: "Create menu",
    desc: "Press the pill and it spreads into the create menu it was all along.",
    category: "Press",
    file: "blocks/liq-create/Create.tsx",
    deps: ["framer-motion","lucide-react"],
    Component: C21,
  },
  {
    slug: "liq-toggle",
    title: "Liquid toggle",
    desc: "A switch whose droplet stretches as it slides across the track.",
    category: "Press",
    file: "blocks/liq-toggle/Toggle.tsx",
    deps: ["framer-motion"],
    Component: C22,
  },
  {
    slug: "magnet-select",
    title: "Magnetic select",
    desc: "Press an option and it swells as the rest are pushed out of its way.",
    category: "Select",
    file: "blocks/magnet-select/MagneticSelect.tsx",
    deps: ["framer-motion"],
    Component: C23,
  },
  {
    slug: "one-time-code",
    title: "One-time code",
    desc: "Six boxes that are one field: paste, autofill and backspace all just work.",
    category: "Type",
    file: "blocks/one-time-code/Otp.tsx",
    deps: ["lucide-react"],
    Component: C24,
  },
  {
    slug: "palette",
    title: "Palette",
    desc: "A set of colours that go together; press for a new palette.",
    category: "Press",
    file: "blocks/palette/Palette.tsx",
    deps: ["lucide-react"],
    Component: C25,
  },
  {
    slug: "particles",
    title: "Particles",
    desc: "Dots scatter from your pointer and spring home; press for a shockwave.",
    category: "Hover",
    file: "blocks/particles/Particles.tsx",
    deps: [],
    Component: C26,
  },
  {
    slug: "picker",
    title: "Assignees",
    desc: "Assign people from a list and their faces stack up in the pill.",
    category: "Select",
    file: "blocks/picker/Picker.tsx",
    deps: ["framer-motion","lucide-react"],
    Component: C27,
  },
  {
    slug: "pull",
    title: "Pull to refresh",
    desc: "Pull the card down and it stretches; let go past the line to refresh.",
    category: "Drag",
    file: "blocks/pull/Balance.tsx",
    deps: ["liquid-gooey"],
    Component: C28,
  },
  {
    slug: "rolling-counter",
    title: "Rolling counter",
    desc: "A number between a minus and a plus whose digits roll like an odometer, carrying column by column: tap, hold to speed up, or drag the number and fling it.",
    category: "Drag",
    file: "blocks/rolling-counter/Counter.tsx",
    deps: ["lucide-react"],
    Component: C29,
  },
  {
    slug: "seek",
    title: "Search",
    desc: "Press the search icon and it opens into the field as one object.",
    category: "Press",
    file: "blocks/seek/Seek.tsx",
    deps: [],
    Component: C30,
  },
  {
    slug: "signature",
    title: "Signature pad",
    desc: "Sign it; the ink thins with speed, and Clear rewinds it stroke by stroke.",
    category: "Drag",
    file: "blocks/signature/Signature.tsx",
    deps: ["lucide-react"],
    Component: C31,
  },
  {
    slug: "slide-confirm",
    title: "Slide to confirm",
    desc: "Push the handle across; past the mark it takes over and finishes itself.",
    category: "Drag",
    file: "blocks/slide-confirm/SlideConfirm.tsx",
    deps: ["framer-motion","lucide-react"],
    Component: C32,
  },
  {
    slug: "slingshot",
    title: "Slingshot",
    desc: "Pull the ball back and the band stretches, clicks and trembles at its limit; let go and it flies, bounces off the walls and comes home.",
    category: "Drag",
    file: "blocks/slingshot/Slingshot.tsx",
    deps: ["lucide-react"],
    Component: C33,
  },
  {
    slug: "sound",
    title: "Now playing",
    desc: "A now-playing bar that opens into a full player and folds back as one.",
    category: "Press",
    file: "blocks/sound/Sound.tsx",
    deps: ["lucide-react"],
    Component: C34,
  },
  {
    slug: "stacked-bars",
    title: "Stacked bars",
    desc: "A month of visits as stacked bars; run along them and one day is ringed while a tooltip glides beside it, and Day / Week regrows the bars.",
    category: "Hover",
    file: "blocks/stacked-bars/StackedBars.tsx",
    deps: ["framer-motion"],
    Component: C35,
  },
  {
    slug: "step-player",
    title: "Step player",
    desc: "Press play and each step fills as a bar, then eases on to the next dot.",
    category: "Press",
    file: "blocks/step-player/StepPlayer.tsx",
    deps: [],
    Component: C36,
  },
  {
    slug: "tilt",
    title: "Tilt card",
    desc: "A photo card that sinks under your pointer instead of rising to meet it.",
    category: "Hover",
    file: "blocks/tilt/Tilt.tsx",
    deps: [],
    Component: C37,
  },
  {
    slug: "time-scrubber",
    title: "Time scrubber",
    desc: "Drag the ruler to set a time; fling it and it coasts to the nearest step.",
    category: "Slide",
    file: "blocks/time-scrubber/Scrub.tsx",
    deps: [],
    Component: C38,
  },
  {
    slug: "toast-stack",
    title: "Toast stack",
    desc: "Three toasts stacked at the edge, the two behind peeking out above the front one; point at them and they spring apart into a list.",
    category: "Hover",
    file: "blocks/toast-stack/ToastStack.tsx",
    deps: ["framer-motion","lucide-react"],
    Component: C39,
  },
  {
    slug: "todo-tower",
    title: "Todo tower",
    desc: "A to-do list stacked like bricks; take one out and the rest come down.",
    category: "Press",
    file: "blocks/todo-tower/Tower.tsx",
    deps: ["lucide-react"],
    Component: C40,
  },
  {
    slug: "voice-note",
    title: "Voice note",
    desc: "Hold to record a waveform, slide left to bin it, let go to play it back.",
    category: "Press",
    file: "blocks/voice-note/VoiceNote.tsx",
    deps: ["lucide-react"],
    Component: C41,
  },
  {
    slug: "wake-slider",
    title: "Wake slider",
    desc: "A range made of thin bars with no thumb; drag fast and the bars you sweep past spring up in a wake behind the hand.",
    category: "Drag",
    file: "blocks/wake-slider/WakeSlider.tsx",
    deps: [],
    Component: C42,
  },
];

export const CATEGORIES: BlockCategory[] = ["Hover", "Press", "Drag", "Swipe", "Type", "Select", "Slide"];
