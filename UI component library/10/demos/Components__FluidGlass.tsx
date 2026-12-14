import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import FluidGlass from '../components/Components/FluidGlass/FluidGlass';
export default function Demo() {

return (<>
<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <FluidGlass
    text="Look closer."
    src="/hero.jpg"
    shape="lens"
    size={260}
    refraction={1}
    dispersion={0.35}
    interaction="follow"
  />
</div>
</>);
}
