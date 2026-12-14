import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import PixelSnow from '../components/Backgrounds/PixelSnow/PixelSnow';
export default function Demo() {

return (<>
<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <PixelSnow
    color="#ffffff"
    variant="snowflake"
    density={0.5}
    speed={1}
    wind={0.25}
    flakeSize={1}
    pixelSize={3}
    glow={0.8}
    mouseInteraction={true}
  />
</div>
</>);
}
