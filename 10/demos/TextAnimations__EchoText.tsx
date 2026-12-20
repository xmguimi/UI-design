import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import EchoText from '../components/TextAnimations/EchoText/EchoText';
export default function Demo() {

return (<>
<EchoText
  text="Motion Echo"
  echoes={12}
  lag={0.24}
  offset={36}
  direction="right"
  fade={0.72}
  blur={3}
  tint="#7dd3fc"
  echoStyle="solid"
  echoScale={1}
  mode="both"
  trail="pointer"
  clickBurst
  cursorRadius={320}
  duration={900}
  ease="ease-out"
  fontSize="clamp(3rem, 9vw, 7rem)"
  fontWeight={800}
/>
</>);
}
