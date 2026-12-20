import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import ShapeBlur from '../components/Animations/ShapeBlur/ShapeBlur';
export default function Demo() {

return (<>
<div style={{ position: 'relative', height: 500 }}>
  <ShapeBlur
    size={0.6}
    fill={true}
    color="#ffffff"
    blur={16}
    lensSize={0.3}
    lensSoftness={0.7}
    chroma={0.3}
    idle={true}
  />
</div>
</>);
}
