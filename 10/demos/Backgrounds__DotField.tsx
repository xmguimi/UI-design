import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import DotField from '../components/Backgrounds/DotField/DotField';
export default function Demo() {

return (<>
<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <DotField
    gradientFrom="#5227FF"
    gradientTo="#FF9FFC"
    dotRadius={1.5}
    dotSpacing={14}
    cursorRadius={240}
    bulgeStrength={0.6}
    glowRadius={160}
  />
</div>
</>);
}
