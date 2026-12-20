import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import FadeContent from '../components/Animations/FadeContent/FadeContent';
export default function Demo() {

return (<>
<FadeContent
  effect="mist"
  duration={1.8}
  ease="power2.out"
  stagger={0.1}
  threshold={0.1}
>
  <h2>Slow light over the bay</h2>
  <p>Every child fades in turn.</p>
</FadeContent>
</>);
}
