import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import ShapeGrid from '../components/Backgrounds/ShapeGrid/ShapeGrid';
export default function Demo() {

return (<>
<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <ShapeGrid
    shape="square"
    direction="diagonal"
    lineColor="#2a2734"
    hoverColor="#ffffff"
    hoverFillColor="#ffffff"
    fillOpacity={0.15}
    cellSize={40}
    speed={0.5}
    tiltX={0}
    tiltY={0}
    rainbow={false}
  />
</div>
</>);
}
