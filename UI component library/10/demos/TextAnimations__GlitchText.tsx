import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import GlitchText from '../components/TextAnimations/GlitchText/GlitchText';
export default function Demo() {

return (<>
<GlitchText
  mode="slices"
  trigger="always"
  speed={1}
  intensity={0.5}
  burstDuration={0.6}
  offset={10}
  skew={0}
  flicker={false}
  fontWeight={900}
  enableShadows={true}
  shadowColors={['#ff0000', '#00ffff']}
  className='custom-class'
>
  React Bits
</GlitchText>
</>);
}
