import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import ScrollFloat from '../components/TextAnimations/ScrollFloat/ScrollFloat';
export default function Demo() {

return (<>
<ScrollFloat
  effect="float"
  splitBy="chars"
  direction="up"
  order="start"
  fromColor="currentColor"
  animationDuration={1}
  ease="back.inOut(2)"
  scrollStart="center bottom+=50%"
  scrollEnd="bottom bottom-=40%"
  stagger={0.03}
  distance={120}
  stretch={2.3}
  smoothing={0}
>
  React Bits
</ScrollFloat>
</>);
}
