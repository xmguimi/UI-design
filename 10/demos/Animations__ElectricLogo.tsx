import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import ElectricLogo from '../components/Animations/ElectricLogo/ElectricLogo';
export default function Demo() {

return (<>
<div style={{ width: '100%', height: '480px', position: 'relative' }}>
  <ElectricLogo
    src="/logo.svg"
    color="#ecc7ff"
    glowColor="#ad6dff"
    scale={0.7}
    strands={4}
    bend={0.6}
    crackle={1.5}
    arcs={1}
    speed={2.5}
    interactive
  />
</div>
</>);
}
