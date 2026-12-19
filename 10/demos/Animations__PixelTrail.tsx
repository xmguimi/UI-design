import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import PixelTrail from '../components/Animations/PixelTrail/PixelTrail';
export default function Demo() {

return (<>
<div style={{ height: '500px', position: 'relative', overflow: 'hidden' }}>
  <PixelTrail
    gridSize={50}
    trailSize={0.1}
    maxAge={500}
    interpolate={5}
    color="#A855F7"
  />
</div>
</>);
}
