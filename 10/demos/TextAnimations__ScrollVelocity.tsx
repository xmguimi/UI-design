import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import ScrollVelocity from '../components/TextAnimations/ScrollVelocity/ScrollVelocity';
export default function Demo() {

return (<>
<ScrollVelocity
  texts={['React Bits', 'Scroll Down']}
  velocity={100}
  skewWithVelocity={16}
  scaleWithVelocity={0.18}
  draggable
  fontSize={104}
  fontWeight={900}
  className="custom-scroll-text"
/>
</>);
}
