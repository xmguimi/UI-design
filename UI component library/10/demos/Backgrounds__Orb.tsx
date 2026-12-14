import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import Orb from '../components/Backgrounds/Orb/Orb';
export default function Demo() {

return (<>
<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <Orb
    colors={['#9c43fe', '#4cc2e9', '#101499']}
    hoverIntensity={1}
    trail={1}
    rotateOnHover
    followCursor
  />
</div>
</>);
}
