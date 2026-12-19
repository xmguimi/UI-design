import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import FlyingPosters from '../components/Components/FlyingPosters/FlyingPosters';
export default function Demo() {

const items = [
  '/assets/demo/day-portrait.webp',
  '/assets/demo/night-landscape.webp',
  '/assets/demo/day-landscape.webp',
  '/assets/demo/night-portrait.webp'
];

return (<>
<div style={{ height: 600, position: 'relative' }}>
  <FlyingPosters
    items={items}
    planeWidth={320}
    planeHeight={320}
    distortion={3}
    scrollEase={0.01}
    cameraFov={45}
    cameraZ={20}
  />
</div>
</>);
}
