import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import Crosshair from '../components/Animations/Crosshair/Crosshair';
export default function Demo() {

const Hero = () => {
  const containerRef = useRef(null);

  return (
    <div ref={containerRef} style={{ position: 'relative', height: 400 }}>
      <Crosshair
        containerRef={containerRef}
        color="#ffffff"
        targetEffect="lock"
        thickness={1}
        opacity={0.85}
        smoothing={0.35}
        showCoordinates
      />
      <a href="/docs">Read the docs</a>
    </div>
  );
};
return null;
}
