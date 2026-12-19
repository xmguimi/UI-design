import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import FloatingLines from '../components/Backgrounds/FloatingLines/FloatingLines';
export default function Demo() {

return (<>
<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <FloatingLines
    linesGradient={['#e945f5', '#ffffff']}
    enabledWaves={['top', 'middle', 'bottom']}
    lineCount={10}
    lineDistance={6}
    bendStrength={-0.5}
    interactive
    clickSwirl
  />
</div>
</>);
}
