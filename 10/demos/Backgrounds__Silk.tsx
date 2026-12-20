import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import Silk from '../components/Backgrounds/Silk/Silk';
export default function Demo() {

return (<>
<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <Silk
    color="#5227FF"
    sheenColor="#ffffff"
    speed={5}
    scale={1}
    rotation={0}
    sheen={0.5}
    depth={0.5}
    glow={0.3}
    noiseIntensity={1.5}
    mouseInteraction
    clickRipple
    intro
  />
</div>
</>);
}
