import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import Heatwave from '../components/Backgrounds/Heatwave/Heatwave';
export default function Demo() {

return (<>
<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <Heatwave
    colors={['#4a3a9c', '#8eb2ea', '#6e8c3c', '#d6f2ef', '#f2d48c']}
    source="bottom"
    spacing={1}
    spread={1}
    heat={1}
    speed={1}
    mouseInteraction={true}
    clickWave={true}
  />
</div>
</>);
}
