import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import SwarmCursor from '../components/Animations/SwarmCursor/SwarmCursor';
export default function Demo() {

return (<>
<div style={{ position: 'relative', width: '100%', height: '600px' }}>
  <SwarmCursor
    count={800}
    size={2.6}
    spread={90}
    swirl={0.6}
    clickEffect="burst"
  >
    {/* Your content here */}
  </SwarmCursor>
</div>
</>);
}
