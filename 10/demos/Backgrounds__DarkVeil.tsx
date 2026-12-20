import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import DarkVeil from '../components/Backgrounds/DarkVeil/DarkVeil';
export default function Demo() {

return (<>
<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <DarkVeil />
</div>
</>);
}
