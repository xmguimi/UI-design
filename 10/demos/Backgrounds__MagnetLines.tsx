import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import MagnetLines from '../components/Backgrounds/MagnetLines/MagnetLines';
export default function Demo() {

return (<>
<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <MagnetLines
    lineColor="#efefef"
    spacing={30}
    lineWidth={2}
    lineHeight={18}
    mode="orbit"
    shape="line"
    radius={200}
    fade={0.65}
  />
</div>
</>);
}
