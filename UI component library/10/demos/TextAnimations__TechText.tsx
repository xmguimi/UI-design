import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import TechText from '../components/TextAnimations/TechText/TechText';
export default function Demo() {

return (<>
<div style={{ width: '100%', height: '480px', position: 'relative' }}>
  <TechText
    text="React Bits"
    fontWeight={600}
    fontSize={150}
    reveal="letter"
    dashLength={4}
    dashGap={2}
    specks={15}
    intro="none"
    introDuration={2}
    clickKick
    guides={false}
  />
</div>
</>);
}
