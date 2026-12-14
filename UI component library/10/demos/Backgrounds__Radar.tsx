import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import Radar from '../components/Backgrounds/Radar/Radar';
export default function Demo() {

return (<>
<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <Radar
    color="#3ef09a"
    mode="sweep"
    speed={1}
    trail={0.35}
    scale={0.9}
    ringCount={6}
    spokeCount={12}
    targets={6}
    clutter={0.35}
    mouseInteraction={true}
  />
</div>
</>);
}
