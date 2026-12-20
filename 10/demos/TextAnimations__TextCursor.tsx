import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import TextCursor from '../components/TextAnimations/TextCursor/TextCursor';
export default function Demo() {

return (<>
<div style={{ height: '400px', position: 'relative' }}>
  <TextCursor
    text="Hello"
    mode="stamp"
    fontSize={28}
    spacing={88}
    maxPoints={7}
    shrink={0.5}
    fade={0.6}
    smoothing={0.3}
    exitDuration={0.5}
    removalInterval={30}
    followMouseDirection={true}
    keepUpright={true}
    randomFloat={true}
    popIn={true}
  />
</div>
</>);
}
