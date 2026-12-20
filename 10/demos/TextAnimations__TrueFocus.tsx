import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import TrueFocus from '../components/TextAnimations/TrueFocus/TrueFocus';
export default function Demo() {

return (<>
<TrueFocus
  sentence="True Focus"
  manualMode={false}
  focusStyle="brackets"
  easing="smooth"
  order="sequential"
  blurAmount={5}
  focusScale={1}
  unfocusedOpacity={1}
  borderColor="#5227FF"
  cornerSize={16}
  borderWidth={3}
  animationDuration={0.5}
  pauseBetweenAnimations={1}
/>
</>);
}
