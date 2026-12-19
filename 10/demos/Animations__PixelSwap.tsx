import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import PixelSwap from '../components/Animations/PixelSwap/PixelSwap';
export default function Demo() {

return (<>
<div style={{ width: 560 }}>
  <PixelSwap
    firstContent={
      <img
        src="/assets/demo/day-sky.webp"
        alt=""
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />
    }
    secondContent={
      <img
        src="/assets/demo/night-sky.webp"
        alt=""
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />
    }
    pattern="pointer"
    pixelSize={48}
    pixelRadius={0}
    duration={400}
    pixelDuration={350}
    randomness={0.2}
    bounce={0.3}
    trigger="hover"
    style={{ borderRadius: 18 }}
  />
</div>
</>);
}
