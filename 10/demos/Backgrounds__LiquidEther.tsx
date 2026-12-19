import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import LiquidEther from '../components/Backgrounds/LiquidEther/LiquidEther';
export default function Demo() {

return (<>
<div style={{ width: '100%', height: 600, position: 'relative' }}>
  <LiquidEther
    colors={['#5227FF', '#FF9FFC', '#B497CF']}
    mouseForce={20}
    cursorSize={100}
    persistence={0.75}
    autoDemo={true}
    autoSpeed={0.5}
    autoIntensity={2.2}
  />
</div>
</>);
}
