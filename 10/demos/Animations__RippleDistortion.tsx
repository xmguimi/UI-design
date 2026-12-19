import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import RippleDistortion from '../components/Animations/RippleDistortion/RippleDistortion';
export default function Demo() {

return (<>
<div style={{ width: '600px', height: '400px' }}>
  <RippleDistortion
    src="/hero.jpg"
    brushSize={150}
    strength={0.2}
    swirl={1}
    rings={4}
    grayscale
  />
</div>
</>);
}
