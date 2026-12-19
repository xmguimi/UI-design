import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import Antigravity from '../components/Backgrounds/Antigravity/Antigravity';
export default function Demo() {

return (<>
<div style={{ width: '100%', height: '400px', position: 'relative' }}>
  <Antigravity
    colors={['#5227FF', '#FF9FFC', '#B497CF']}
    count={1500}
    magnetRadius={9}
    ringRadius={7}
    particleSize={0.9}
    autoAnimate={true}
  />
</div>
</>);
}
