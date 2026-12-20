import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import Beams from '../components/Backgrounds/Beams/Beams';
export default function Demo() {

return (<>
<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <Beams
    color="#ffffff"
    beamWidth={140}
    rotation={30}
    speed={1}
    glow={0.6}
  />
</div>
</>);
}
