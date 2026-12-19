import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import SloshGauge from '../components/Micro/SloshGauge/SloshGauge';
export default function Demo() {

return (<>
<SloshGauge value={progress} />

const [level, setLevel] = useState(60);

<SloshGauge
  value={level}
  onChange={setLevel}
  interactive
  showValue
  liquidColor="#f5f5f5"
  glassColor="#27272a"
  width={88}
  height={180}
  radius={20}
  ticks={4}
  viscosity={0.15}
  tilt={0.45}
  splash={0.42}
  unit="%"
  ariaLabel="Volume"
/>
</>);
}
