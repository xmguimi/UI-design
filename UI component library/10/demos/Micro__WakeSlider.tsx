import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import WakeSlider from '../components/Micro/WakeSlider/WakeSlider';
export default function Demo() {

return (<>
<div style={{ width: 320 }}>
  <WakeSlider
    defaultValue={50}
    min={0}
    max={100}
    step={1}
    bars={32}
    height={56}
    restHeight={12}
    gap={4}
    fillColor="#f5f5f5"
    trackColor="#27272a"
    sensitivity={1}
    reach={6}
    skew={0.6}
    glide={0.3}
    smoothing={100}
    showValue
    onChange={value => console.log('value', value)}
  />
</div>
</>);
}
