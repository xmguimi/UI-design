import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import MagicRings from '../components/Backgrounds/MagicRings/MagicRings';
export default function Demo() {

return (<>
<div style={{ width: '100%', height: '500px', position: 'relative' }}>
  <MagicRings
    color="#A855F7"
    colorTwo="#6366F1"
    motion="pulse"
    ringCount={6}
    speed={1}
    lineThickness={2}
    glow={1}
    hoverScale={1.2}
    clickBurst={true}
  />
</div>
</>);
}
