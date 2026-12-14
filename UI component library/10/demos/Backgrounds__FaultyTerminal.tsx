import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import FaultyTerminal from '../components/Backgrounds/FaultyTerminal/FaultyTerminal';
export default function Demo() {

return (<>
<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <FaultyTerminal
    tint="#A7EF9E"
    glyphs="blocks"
    scale={1.5}
    digitSize={1.2}
    timeScale={0.5}
    brightness={0.75}
    glow={0.5}
    persistence={0.5}
    mouseStrength={0.5}
    mouseGlow={0.6}
    curvature={0.1}
    vignette={0.25}
    clickEffect="glitch"
  />
</div>
</>);
}
