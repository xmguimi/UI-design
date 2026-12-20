import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import Ferrofluid from '../components/Backgrounds/Ferrofluid/Ferrofluid';
export default function Demo() {

return (<>
<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <Ferrofluid
    colors={['#ffffff', '#ffffff', '#ffffff']}
    spikeHeight={1}
    sharpness={2.5}
    tilt={48}
    magnets={2}
    mouseInteraction
    clickPulse
  />
</div>
</>);
}
