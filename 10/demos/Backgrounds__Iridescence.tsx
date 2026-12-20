import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import Iridescence from '../components/Backgrounds/Iridescence/Iridescence';
export default function Demo() {

return (<>
<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <Iridescence
    color="#8099cc"
    hueShift={0}
    saturation={1}
    brightness={1.5}
    contrast={1}
    speed={1}
    scale={1}
    detail={8}
    warp={1}
    rotation={0}
    mouseReact={true}
    amplitude={0.1}
    stir={0.5}
    sheen={0.3}
    clickSwirl={true}
    grain={0}
    fade={0}
  />
</div>
</>);
}
