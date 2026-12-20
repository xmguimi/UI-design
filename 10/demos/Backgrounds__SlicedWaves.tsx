import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import SlicedWaves from '../components/Backgrounds/SlicedWaves/SlicedWaves';
export default function Demo() {

return (<>
<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <SlicedWaves
    color1="#ffd9a8"
    color2="#ff5fa2"
    color3="#5b8cff"
    ribbons={3}
    spacing={28}
    perspective={0.45}
    blur={0.6}
    glow={1}
    position={0.78}
    mouseInteraction={true}
  />
</div>
</>);
}
