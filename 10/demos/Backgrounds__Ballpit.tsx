import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import Ballpit from '../components/Backgrounds/Ballpit/Ballpit';
export default function Demo() {
// Component inspired by Kevin Levron:
// https://x.com/soju22/status/1858925191671271801


return (<>
<div style={{ position: 'relative', overflow: 'hidden', height: '500px', width: '100%' }}>
  <Ballpit
    count={200}
    colors={['#ffffff']}
    material="satin"
    gravity={0}
    drift={0.4}
    followCursor
    grab
    clickEffect="burst"
  />
</div>
</>);
}
