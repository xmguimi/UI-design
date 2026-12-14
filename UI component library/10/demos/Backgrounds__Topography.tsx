import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import Topography from '../components/Backgrounds/Topography/Topography';
export default function Demo() {

return (<>
<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <Topography
    color="#4f7cff"
    lineCount={22}
    lineWidth={1.2}
    elevation={1}
    foreground={0.2}
    tilt={32}
    speed={0.25}
    direction="forward"
    glow={0.6}
    depthOfField={0.4}
    fog={0.35}
    hoverEffect="lift"
    clickEffect="pulse"
  />
</div>
</>);
}
