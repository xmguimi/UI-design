import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import GridDistortion from '../components/Backgrounds/GridDistortion/GridDistortion';
export default function Demo() {

return (<>
<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <GridDistortion
    imageSrc="/assets/demo/night-landscape.webp"
    grid={15}
    radius={0.18}
    strength={0.15}
    relaxation={0.96}
    mode="drag"
    softness={0}
    chroma={0}
    idle={0.3}
    clickRipple={true}
    intro={true}
  />
</div>
</>);
}
