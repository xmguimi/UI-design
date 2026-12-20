import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import LineWaves from '../components/Backgrounds/LineWaves/LineWaves';
export default function Demo() {

return (<>
<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <LineWaves
    color1="#ffffff"
    color2="#ffffff"
    color3="#ffffff"
    speed={0.3}
    lineCount={72}
    lineWidth={1.3}
    highlight={1}
    warpIntensity={1}
    rotation={-33}
    enableMouseInteraction={true}
  />
</div>
</>);
}
