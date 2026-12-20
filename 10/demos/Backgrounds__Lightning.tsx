import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import Lightning from '../components/Backgrounds/Lightning/Lightning';
export default function Demo() {

return (<>
<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <Lightning
    color="#4d6bff"
    bolts={1}
    spread={0.6}
    branches={0.5}
    xOffset={0}
    angle={0}
    size={1}
    thickness={1}
    glow={1}
    intensity={1}
    speed={1}
    flicker={0.6}
    mouseInteraction={true}
    mouseStrength={1}
    clickStrike={true}
    intro={true}
    fade={0}
    opacity={1}
    lightMode={false}
  />
</div>
</>);
}
