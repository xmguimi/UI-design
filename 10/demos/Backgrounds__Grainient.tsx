import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import Grainient from '../components/Backgrounds/Grainient/Grainient';
export default function Demo() {

return (<>
<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <Grainient
    colors={['#120f17', '#2a0f0a', '#9a3412', '#f97316', '#fed7aa']}
    angle={55}
    flow={0.8}
    silk={0.35}
    grainAmount={0.08}
  />
</div>
</>);
}
