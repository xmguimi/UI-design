import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import Balatro from '../components/Backgrounds/Balatro/Balatro';
export default function Demo() {

return (<>
<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <Balatro
    color1="#DE443B"
    color2="#006BB4"
    color3="#162325"
    swirl={0.25}
    pixelSize={1.5}
    mouseInteraction
  />
</div>
</>);
}
