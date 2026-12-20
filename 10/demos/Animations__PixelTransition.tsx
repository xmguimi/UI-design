import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import PixelTransition from '../components/Animations/PixelTransition/PixelTransition';
export default function Demo() {

return (<>
<PixelTransition
  firstContent={
    <img
      src="/assets/demo/day-portrait.webp"
      alt=""
      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
    />
  }
  secondContent={
    <img
      src="/assets/demo/night-portrait.webp"
      alt=""
      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
    />
  }
  pixelColor="#ffffff"
  mosaic={0}
  gridSize={10}
  pixelShape="square"
  gap={0}
  pattern="random"
  pixelAnimation="pop"
  randomness={0.3}
  animationStepDuration={0.4}
  fps={0}
  trigger="hover"
  once={false}
  aspectRatio="125%"
  style={{ width: 300 }}
/>
</>);
}
