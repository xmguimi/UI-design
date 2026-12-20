import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import RippleGrid from '../components/Backgrounds/RippleGrid/RippleGrid';
export default function Demo() {

return (<>
<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <RippleGrid color="#ffffff" cellSize={48} rippleStrength={1} autoRipple="center" />
</div>
</>);
}
