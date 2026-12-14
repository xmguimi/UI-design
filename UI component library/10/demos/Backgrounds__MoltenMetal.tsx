import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import MoltenMetal from '../components/Backgrounds/MoltenMetal/MoltenMetal';
export default function Demo() {

return (<>
<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <MoltenMetal
    colors={['#5227FF', '#FF9FFC']}
    coreColor="#FFFFFF"
    speed={0.35}
    scale={4}
    detail={3}
    glow={1.6}
    thickness={1}
    haze={0.75}
    mouseInteraction
    flareOnClick
  />
</div>
</>);
}
