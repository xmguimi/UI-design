import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import Waves from '../components/Backgrounds/Waves/Waves';
export default function Demo() {

return (<>
<div style={{ position: 'relative', width: '100%', height: '600px' }}>
  <Waves
    lineColor="#ffffff"
    spacing={10}
    amplitude={32}
    twist={1}
    speed={1}
    mouseRadius={175}
    mouseStrength={1}
  />
</div>
</>);
}
