"use client";

import { ImageGenerationLoader } from "../components/ui/image-generation-loader";

export function ImageGenerationLoaderWaveDemo() {
  return (
    <div className="w-full px-6 py-10 sm:p-12">
      <div
        className="relative mx-auto aspect-4/3 w-full max-w-xl overflow-hidden rounded-2xl bg-neutral-100 outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10">
        <img
          src="https://assets.aceternity.com/components/vertical-sliding-loader-demo.webp"
          alt="A project creation interface"
          className="size-full object-cover" />
        <ImageGenerationLoader
          effect="wave"
          easing={[0.65, 0, 0.35, 1]}
          text="Loading"
          cellSize={3}
          gap={1}
          bandHeight={48}
          waveAmplitude={10}
          colors={["var(--color-cyan-400)", "var(--color-blue-800)"]}
          overlayOpacity={0.2} />
      </div>
    </div>
  );
}