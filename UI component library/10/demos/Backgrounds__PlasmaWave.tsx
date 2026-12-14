import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import PlasmaWave from '../components/Backgrounds/PlasmaWave/PlasmaWave';
export default function Demo() {

return (<>
<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <PlasmaWave
    colors={['#A855F7', '#06B6D4']}
    speed={1}
    bend1={1}
    bend2={0.5}
    thickness={0.3}
    glow={1}
    core={0.6}
    mouseInteraction={true}
  />
</div>
</>);
}
