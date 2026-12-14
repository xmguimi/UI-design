import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import ShinyText from '../components/TextAnimations/ShinyText/ShinyText';
export default function Demo() {

return (<>
<ShinyText
  text="Shiny Text Effect"
  color="#b5b5b5"
  shineColor="#ffffff"
  speed={2}
  shineWidth={40}
  softness={0.8}
  trigger="loop"
/>
</>);
}
