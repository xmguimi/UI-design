import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import PixelBlast from '../components/Backgrounds/PixelBlast/PixelBlast';
export default function Demo() {

return (<>
<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <PixelBlast
    variant="square"
    pixelSize={3}
    color="#B497CF"
    patternScale={2}
    patternDensity={1}
    softness={0.6}
    glow={0.4}
    twinkle={0.25}
    drift={0.2}
    hoverEffect="reveal"
    enableRipples
    edgeFade={0.25}
  />
</div>
</>);
}
