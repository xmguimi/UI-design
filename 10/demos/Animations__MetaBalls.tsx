import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import MetaBalls from '../components/Animations/MetaBalls/MetaBalls';
export default function Demo() {

return (<>
<div style={{ width: '100%', height: '480px', position: 'relative' }}>
  <MetaBalls
    color="#ffffff"
    cursorBallColor="#ffffff"
    variant="solid"
    motion="orbit"
    ballCount={15}
    animationSize={30}
    gooeyness={0.5}
    stretch={0.5}
    wobble={0.5}
    enableTransparency={true}
  />
</div>
</>);
}
