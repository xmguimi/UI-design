import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import DepthText from '../components/TextAnimations/DepthText/DepthText';
export default function Demo() {

return (<>
<DepthText
  text="Elevate"
  layers={34}
  depth={2.4}
  depthColor="#7c3aed"
  gradientDepth={false}
  hoverPush={0.5}
  float={false}
  tilt={7.5}
  pointerTracking
  smoothing={0.14}
  perspective={900}
  autoOrbit
  orbitSpeed={0.35}
  fontSize="clamp(3rem, 12vw, 7rem)"
  fontWeight={900}
  shadow
  outline={false}
  intro
/>
</>);
}
