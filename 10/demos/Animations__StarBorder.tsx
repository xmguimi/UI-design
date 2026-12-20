import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import StarBorder from '../components/Animations/StarBorder/StarBorder';
export default function Demo() {

return (<>
<StarBorder
  color="#ffffff"
  trailColor="#ffffff"
  duration={4}
  direction="clockwise"
  stars={1}
  trailLength={0.3}
  thickness={1}
  radius={12}
  glow={0.6}
  hover="lap"
  sparkle={false}
  clickPulse
  theme="dark"
>
  Get started
</StarBorder>
</>);
}
