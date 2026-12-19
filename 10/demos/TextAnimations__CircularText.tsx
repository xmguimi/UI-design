import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import CircularText from '../components/TextAnimations/CircularText/CircularText';
export default function Demo() {

return (<>
<CircularText
  text="REACT*BITS*COMPONENTS*"
  onHover="speedUp"
  direction="clockwise"
  spinDuration={20}
  size={200}
  fontSize={24}
  draggable
  hoverTilt={20}
  className="custom-class"
/>
</>);
}
