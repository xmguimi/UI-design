import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import Dither from '../components/Backgrounds/Dither/Dither';
export default function Demo() {

return (<>
<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <Dither
    waveColor="#bcbcbc"
    backgroundColor="#120f17"
    ditherMode="bayer"
    colorNum={4}
    pixelSize={2}
    waveSpeed={0.05}
    waveFrequency={3}
    waveAmplitude={0.3}
    mouseEffect="erase"
    mouseRadius={0.3}
  />
</div>
</>);
}
