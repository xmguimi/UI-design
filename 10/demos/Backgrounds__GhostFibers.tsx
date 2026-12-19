import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import GhostFibers from '../components/Backgrounds/GhostFibers/GhostFibers';
export default function Demo() {

return (<>
<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <GhostFibers
    glowColor="#8b5cf6"
    layers={3}
    twist={1.2}
    threads={72}
    fiberStyle="dots"
    depthOfField={0.85}
    hoverEffect="focus"
    intro={true}
    mouseInteraction={true}
  />
</div>
</>);
}
