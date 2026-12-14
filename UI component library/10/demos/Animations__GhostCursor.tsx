import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import GhostCursor from '../components/Animations/GhostCursor/GhostCursor';
export default function Demo() {

return (<>
<div style={{ height: 600, position: 'relative' }}>
  <GhostCursor
    color="#B497CF"
    size={80}
    trailLength={50}
    inertia={0.5}
    turbulence={0.5}
    drift={0.3}
    bloomStrength={0.6}
    grainIntensity={0.05}
  />
</div>
</>);
}
