import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import ElectricBorder from '../components/Animations/ElectricBorder/ElectricBorder';
export default function Demo() {

return (<>
<ElectricBorder
  color="#7df9ff"
  speed={1}
  chaos={0.5}
  spread={0.6}
  strands={3}
  thickness={1.5}
  borderRadius={24}
>
  <div style={{ width: 300, height: 360, borderRadius: 24 }}>
    Your content
  </div>
</ElectricBorder>
</>);
}
