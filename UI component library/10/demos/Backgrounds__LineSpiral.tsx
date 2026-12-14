import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import LineSpiral from '../components/Backgrounds/LineSpiral/LineSpiral';
export default function Demo() {

return (<>
<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <LineSpiral
    colors={['#f2f5ff', '#7fb2ff', '#2f6bff']}
    lines={5}
    layers={3}
    twist={1}
    speed={1}
    spin={0.2}
    streaks={0.6}
    glow={0.6}
    mouseInteraction={true}
    clickBurst={true}
  />
</div>
</>);
}
