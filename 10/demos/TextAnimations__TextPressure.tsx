import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import TextPressure from '../components/TextAnimations/TextPressure/TextPressure';
export default function Demo() {
// Component ported from https://codepen.io/JuanFuentes/full/rgXKGQ
// Font used - https://compressa.preusstype.com/


// Note:
// Make sure the font you're using supports all the variable properties.
// React Bits does not take responsibility for the fonts used

return (<>
<div style={{position: 'relative', height: '300px'}}>
  <TextPressure
    text="Hello!"
    flex={true}
    alpha={false}
    stroke={false}
    width={true}
    weight={true}
    italic={true}
    radius={0.5}
    smoothing={0.5}
    idle="wave"
    idleSpeed={1}
    clickRipple={true}
    strokeColor="#ff0000"
    strokeWidth={3}
    minFontSize={36}
  />
</div>
</>);
}
