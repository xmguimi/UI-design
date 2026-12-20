import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import Cubes from '../components/Animations/Cubes/Cubes';
export default function Demo() {
// CREDIT
// Component inspired from Can Tastemel's original work for the lambda.ai landing page
// https://cantastemel.com


return (<>
<div style={{ height: '600px', position: 'relative' }}>
  <Cubes
    gridSize={10}
    faceColor="#120F17"
    edgeColor="#ffffff"
    maxAngle={45}
    radius={3}
  />
</div>
</>);
}
