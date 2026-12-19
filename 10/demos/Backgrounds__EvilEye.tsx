import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import EvilEye from '../components/Backgrounds/EvilEye/EvilEye';
export default function Demo() {

return (<>
<EvilEye
  eyeColor="#FF6F37"
  intensity={1.5}
  pupilSize={0.6}
  irisWidth={0.25}
  glowIntensity={0.35}
  scale={0.8}
  noiseScale={1.0}
  pupilFollow={1.0}
  flameSpeed={1.0}
  backgroundColor="#000000"
/>
</>);
}
