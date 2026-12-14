import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import WebThreads from '../components/Backgrounds/WebThreads/WebThreads';
export default function Demo() {

return (<>
<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <WebThreads
    colors={['#5227FF', '#FF9FFC']}
    coreColor="#FFFFFF"
    threadCount={6}
    spread={0.18}
  />
</div>
</>);
}
