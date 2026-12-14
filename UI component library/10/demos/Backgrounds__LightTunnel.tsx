import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import LightTunnel from '../components/Backgrounds/LightTunnel/LightTunnel';
export default function Demo() {

return (<>
<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <LightTunnel
    cableColor="#ffffff"
    pulseColor="#ffffff"
    cableCount={56}
    pulseDensity={0.5}
    flowDirection="inward"
    mouseInteraction
    clickSurge
  />
</div>
</>);
}
