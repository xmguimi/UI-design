import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import Particles from '../components/Backgrounds/Particles/Particles';
export default function Demo() {

return (<>
<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <Particles
    particleColors={['#ffffff']}
    particleCount={200}
    particleSpread={10}
    speed={0.1}
    particleBaseSize={100}
    glow={0.5}
    twinkle={0.3}
    moveParticlesOnHover
    hoverEffect="parallax"
  />
</div>
</>);
}
