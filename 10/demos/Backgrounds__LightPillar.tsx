import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import LightPillar from '../components/Backgrounds/LightPillar/LightPillar';
export default function Demo() {

return (<>
<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <LightPillar
    topColor="#5227FF"
    bottomColor="#FF9FFC"
    intensity={1}
    glowAmount={0.002}
    bloom={0.5}
    pillarWidth={3}
    pillarHeight={0.4}
    pillarRotation={25}
    rotationSpeed={0.3}
    interactive
    clickPulse
    intro
    quality="high"
    mixBlendMode="screen"
  />
</div>
</>);
}
