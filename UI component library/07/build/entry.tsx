import React from 'react';
import { createRoot } from 'react-dom/client';
import { AccordionBasic as D0 } from '../demos/accordion/accordion-basic';
import { AccordionIcons as D1 } from '../demos/accordion/accordion-icons';
import { AccordionVariant as D2 } from '../demos/accordion/accordion-variant';
import { AnimatedCardBackgroundHover as D3 } from '../demos/animated-background/animated-card-background-hover';
import { AnimatedTabsHover as D4 } from '../demos/animated-background/animated-tabs-hover';
import { AnimatedTabs as D5 } from '../demos/animated-background/animated-tabs';
import { SegmentedControl as D6 } from '../demos/animated-background/segmented-control';
import { AnimatedGroupCustomVariants2 as D7 } from '../demos/animated-group/animated-group-custom-variants-2';
import { AnimatedGroupCustomVariants as D8 } from '../demos/animated-group/animated-group-custom-variants';
import { AnimatedGroupPreset as D9 } from '../demos/animated-group/animated-group-preset';
import { AnimatedNumberBasic as D10 } from '../demos/animated-number/animated-number-basic';
import { AnimatedNumberCounter as D11 } from '../demos/animated-number/animated-number-counter';
import { AnimatedNumberInView as D12 } from '../demos/animated-number/animated-number-in-view';
import { BorderTrailCard1 as D13 } from '../demos/border-trail/border-trail-card-1';
import { BorderTrailCard2 as D14 } from '../demos/border-trail/border-trail-card-2';
import { BorderTrailTextarea as D15 } from '../demos/border-trail/border-trail-textarea';
import { CarouselBasic as D16 } from '../demos/carousel/carousel-basic';
import { CarouselCustomIndicator as D17 } from '../demos/carousel/carousel-custom-indicator';
import { CarouselCustomSizes as D18 } from '../demos/carousel/carousel-custom-sizes';
import { CarouselSpacing as D19 } from '../demos/carousel/carousel-spacing';
import { Cursor1 as D20 } from '../demos/cursor/cursor-1';
import { Cursor2 as D21 } from '../demos/cursor/cursor-2';
import { Cursor3 as D22 } from '../demos/cursor/cursor-3';
import { DialogBasic as D23 } from '../demos/dialog/dialog-basic';
import { DialogControlled as D24 } from '../demos/dialog/dialog-controlled';
import { DialogCustomBackdrop as D25 } from '../demos/dialog/dialog-custom-backdrop';
import { DialogCustomExit as D26 } from '../demos/dialog/dialog-custom-exit';
import { DialogCustomVariantsTransition as D27 } from '../demos/dialog/dialog-custom-variants-transtion';
import { DisclosureBasic as D28 } from '../demos/disclosure/disclosure-basic';
import { DisclosureCard as D29 } from '../demos/disclosure/disclosure-card';
import { AppleStyleDock as D30 } from '../demos/dock/apple-style-dock';
import { GlowEffectButton as D31 } from '../demos/glow-effect/glow-effect-button';
import { GlowEffectCardBackground as D32 } from '../demos/glow-effect/glow-effect-card-background';
import { GlowEffectCardMode as D33 } from '../demos/glow-effect/glow-effect-card-mode';
import { ImageComparisonBasic as D34 } from '../demos/image-comparison/image-comparison-basic';
import { ImageComparisonCustomSlider as D35 } from '../demos/image-comparison/image-comparison-custom-slider';
import { ImageComparisonHover as D36 } from '../demos/image-comparison/image-comparison-hover';
import { ImageComparisonSpring as D37 } from '../demos/image-comparison/image-comparison-spring';
import { InViewBasicMultiple as D38 } from '../demos/in-view/in-view-basic-multiple';
import { InViewBasic as D39 } from '../demos/in-view/in-view-basic';
import { InViewImagesGrid as D40 } from '../demos/in-view/in-view-images-grid';
import { InfiniteSliderBasic as D41 } from '../demos/infinite-slider/infinite-slider-basic';
import { InfiniteSliderHoverSpeed as D42 } from '../demos/infinite-slider/infinite-slider-hover-speed';
import { InfiniteSliderVertical as D43 } from '../demos/infinite-slider/infinite-slider-vertical';
import { MagneticBasic as D44 } from '../demos/magnetic/magnetic-basic';
import { MagneticNested as D45 } from '../demos/magnetic/magnetic-nested';
import { MorphingDialogBasicOne as D46 } from '../demos/morphing-dialog/morphing-dialog-basic-1';
import { MorphingDialogBasicTwo as D47 } from '../demos/morphing-dialog/morphing-dialog-basic-2';
import { MorphingDialogBasicImage as D48 } from '../demos/morphing-dialog/morphing-dialog-image';
import { MorphingPopoverBasic as D49 } from '../demos/morphing-popover/morphing-popover-basic';
import { MorphingPopoverCustomTransitionVariants as D50 } from '../demos/morphing-popover/morphing-popover-custom-transition-variants';
import { MorphingPopoverTextarea as D51 } from '../demos/morphing-popover/morphing-popover-textarea';
import { ProgressiveBlurBasic as D52 } from '../demos/progressive-blur/progressive-blur-basic';
import { ProgressiveBlurHover as D53 } from '../demos/progressive-blur/progressive-blur-hover';
import { ProgressiveBlurSlider as D54 } from '../demos/progressive-blur/progressive-blur-slider';
import { ScrollProgressBasic1 as D55 } from '../demos/scroll-progress/scroll-progress-basic-1';
import { ScrollProgressBasic2 as D56 } from '../demos/scroll-progress/scroll-progress-basic-2';
import { ScrollProgressBasic3 as D57 } from '../demos/scroll-progress/scroll-progress-basic-3';
import { Clock as D58 } from '../demos/sliding-number/clock';
import { SlidingNumberBasic as D59 } from '../demos/sliding-number/sliding-basic';
import { SlidingNumberWithSlider as D60 } from '../demos/sliding-number/sliding-slider';
import { SpinningTextBasic as D61 } from '../demos/spinning-text/spinning-text-basic';
import { SpinningTextCustomTransition as D62 } from '../demos/spinning-text/spinning-text-custom-transition';
import { SpinningTextCustomVariants as D63 } from '../demos/spinning-text/spinning-text-custom-variants';
import { SpotlightBasic as D64 } from '../demos/spotlight/spotlight-basic';
import { SpotlightBorder as D65 } from '../demos/spotlight/spotlight-border';
import { SpotlightCustomColor as D66 } from '../demos/spotlight/spotlight-custom-color';
import { TextEffectWithCustomDelay as D67 } from '../demos/text-effect/text-effect-custom-delay';
import { TextEffectWithExit as D68 } from '../demos/text-effect/text-effect-exit';
import { TextEffectPerLine as D69 } from '../demos/text-effect/text-effect-line';
import { TextEffectPerChar as D70 } from '../demos/text-effect/text-effect-per-char';
import { TextEffectPerWord as D71 } from '../demos/text-effect/text-effect-per-word';
import { TextEffectWithPreset as D72 } from '../demos/text-effect/text-effect-preset';
import { TextEffectSpeed as D73 } from '../demos/text-effect/text-effect-speed';
import { TextEffectWithCustomVariants as D74 } from '../demos/text-effect/text-effect-variants';
import { TextLoopBasic as D75 } from '../demos/text-loop/text-loop-basic';
import { TextLoopCustomVariantsTransition as D76 } from '../demos/text-loop/text-loop-custom-variants-transition';
import { TextLoopOnIndexChange as D77 } from '../demos/text-loop/text-loop-on-index';
import { TextMorphButton as D78 } from '../demos/text-morph/text-morph-button';
import { TextMorphInput as D79 } from '../demos/text-morph/text-morph-input';
import { TextRollBasic as D80 } from '../demos/text-roll/text-roll-basic';
import { TextRollCustomTransitionDelay as D81 } from '../demos/text-roll/text-roll-custom-transition-delay';
import { TextRollCustomVariants as D82 } from '../demos/text-roll/text-roll-custom-variants';
import { TextScrambleBasic as D83 } from '../demos/text-scramble/text-scramble-basic';
import { TextScrambleCustomCharacterDuration as D84 } from '../demos/text-scramble/text-scramble-custom-char-duration';
import { TextScrambleCustomTrigger as D85 } from '../demos/text-scramble/text-scramble-custom-trigger';
import { TextShimmerBasic as D86 } from '../demos/text-shimmer/text-shimmer-basic';
import { TextShimmerColor as D87 } from '../demos/text-shimmer/text-shimmer-color';
import { TextShimmerWaveBasic as D88 } from '../demos/text-shimmer-wave/text-shimmer-wave-basic';
import { TextShimmerWaveColor as D89 } from '../demos/text-shimmer-wave/text-shimmer-wave-color';
import { TiltCard1 as D90 } from '../demos/tilt/tilt-card-1';
import { TiltSpotlight as D91 } from '../demos/tilt/tilt-spotlight';
import { TransitionPanelCard as D92 } from '../demos/transition-panel/transition-panel-card';
import { TabsTransitionPanel as D93 } from '../demos/transition-panel/transition-panel-tabs';

const DEMOS: Record<string, React.ComponentType<any>> = {
  "accordion/accordion-basic": D0,
  "accordion/accordion-icons": D1,
  "accordion/accordion-variant": D2,
  "animated-background/animated-card-background-hover": D3,
  "animated-background/animated-tabs-hover": D4,
  "animated-background/animated-tabs": D5,
  "animated-background/segmented-control": D6,
  "animated-group/animated-group-custom-variants-2": D7,
  "animated-group/animated-group-custom-variants": D8,
  "animated-group/animated-group-preset": D9,
  "animated-number/animated-number-basic": D10,
  "animated-number/animated-number-counter": D11,
  "animated-number/animated-number-in-view": D12,
  "border-trail/border-trail-card-1": D13,
  "border-trail/border-trail-card-2": D14,
  "border-trail/border-trail-textarea": D15,
  "carousel/carousel-basic": D16,
  "carousel/carousel-custom-indicator": D17,
  "carousel/carousel-custom-sizes": D18,
  "carousel/carousel-spacing": D19,
  "cursor/cursor-1": D20,
  "cursor/cursor-2": D21,
  "cursor/cursor-3": D22,
  "dialog/dialog-basic": D23,
  "dialog/dialog-controlled": D24,
  "dialog/dialog-custom-backdrop": D25,
  "dialog/dialog-custom-exit": D26,
  "dialog/dialog-custom-variants-transtion": D27,
  "disclosure/disclosure-basic": D28,
  "disclosure/disclosure-card": D29,
  "dock/apple-style-dock": D30,
  "glow-effect/glow-effect-button": D31,
  "glow-effect/glow-effect-card-background": D32,
  "glow-effect/glow-effect-card-mode": D33,
  "image-comparison/image-comparison-basic": D34,
  "image-comparison/image-comparison-custom-slider": D35,
  "image-comparison/image-comparison-hover": D36,
  "image-comparison/image-comparison-spring": D37,
  "in-view/in-view-basic-multiple": D38,
  "in-view/in-view-basic": D39,
  "in-view/in-view-images-grid": D40,
  "infinite-slider/infinite-slider-basic": D41,
  "infinite-slider/infinite-slider-hover-speed": D42,
  "infinite-slider/infinite-slider-vertical": D43,
  "magnetic/magnetic-basic": D44,
  "magnetic/magnetic-nested": D45,
  "morphing-dialog/morphing-dialog-basic-1": D46,
  "morphing-dialog/morphing-dialog-basic-2": D47,
  "morphing-dialog/morphing-dialog-image": D48,
  "morphing-popover/morphing-popover-basic": D49,
  "morphing-popover/morphing-popover-custom-transition-variants": D50,
  "morphing-popover/morphing-popover-textarea": D51,
  "progressive-blur/progressive-blur-basic": D52,
  "progressive-blur/progressive-blur-hover": D53,
  "progressive-blur/progressive-blur-slider": D54,
  "scroll-progress/scroll-progress-basic-1": D55,
  "scroll-progress/scroll-progress-basic-2": D56,
  "scroll-progress/scroll-progress-basic-3": D57,
  "sliding-number/clock": D58,
  "sliding-number/sliding-basic": D59,
  "sliding-number/sliding-slider": D60,
  "spinning-text/spinning-text-basic": D61,
  "spinning-text/spinning-text-custom-transition": D62,
  "spinning-text/spinning-text-custom-variants": D63,
  "spotlight/spotlight-basic": D64,
  "spotlight/spotlight-border": D65,
  "spotlight/spotlight-custom-color": D66,
  "text-effect/text-effect-custom-delay": D67,
  "text-effect/text-effect-exit": D68,
  "text-effect/text-effect-line": D69,
  "text-effect/text-effect-per-char": D70,
  "text-effect/text-effect-per-word": D71,
  "text-effect/text-effect-preset": D72,
  "text-effect/text-effect-speed": D73,
  "text-effect/text-effect-variants": D74,
  "text-loop/text-loop-basic": D75,
  "text-loop/text-loop-custom-variants-transition": D76,
  "text-loop/text-loop-on-index": D77,
  "text-morph/text-morph-button": D78,
  "text-morph/text-morph-input": D79,
  "text-roll/text-roll-basic": D80,
  "text-roll/text-roll-custom-transition-delay": D81,
  "text-roll/text-roll-custom-variants": D82,
  "text-scramble/text-scramble-basic": D83,
  "text-scramble/text-scramble-custom-char-duration": D84,
  "text-scramble/text-scramble-custom-trigger": D85,
  "text-shimmer/text-shimmer-basic": D86,
  "text-shimmer/text-shimmer-color": D87,
  "text-shimmer-wave/text-shimmer-wave-basic": D88,
  "text-shimmer-wave/text-shimmer-wave-color": D89,
  "tilt/tilt-card-1": D90,
  "tilt/tilt-spotlight": D91,
  "transition-panel/transition-panel-card": D92,
  "transition-panel/transition-panel-tabs": D93,
};

(window as any).__DEMOS = DEMOS;
(window as any).__DEMO_KEYS = Object.keys(DEMOS);

const mount = document.getElementById('root');
const key = new URLSearchParams(location.search).get('c');
if (mount) {
  const Comp = key ? DEMOS[key] : null;
  document.body.style.display = 'flex';
  document.body.style.alignItems = 'center';
  document.body.style.justifyContent = 'center';
  if (Comp) {
    createRoot(mount).render(React.createElement(Comp));
  } else {
    createRoot(mount).render(
      React.createElement('div', { className: 'text-sm text-neutral-400' }, '未知示例：' + key)
    );
  }
}
