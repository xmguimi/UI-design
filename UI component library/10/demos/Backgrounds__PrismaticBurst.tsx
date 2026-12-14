import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import PrismaticBurst from '../components/Backgrounds/PrismaticBurst/PrismaticBurst';
export default function Demo() {

return (<>
<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <PrismaticBurst
    colors={['#A855F7', '#7C3AED', '#6366F1']}
    animationType="rotate3d"
    intensity={2}
    speed={0.5}
    zoom={1}
    rayWidth={1}
    twist={0}
    mouseInteraction
    clickBurst
    intro
  />
</div>
</>);
}
