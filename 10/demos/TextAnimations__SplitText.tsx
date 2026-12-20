import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import SplitText from '../components/TextAnimations/SplitText/SplitText';
export default function Demo() {

const handleAnimationComplete = () => {
  console.log('All letters have animated!');
};

return (<>
<SplitText
  text="Hello, GSAP!"
  className="text-2xl font-semibold text-center"
  effect="rise"
  splitType="chars"
  delay={50}
  duration={1.25}
  staggerFrom="start"
  trigger="view"
  hoverEffect="lift"
  loop={false}
  loopDelay={1.5}
  mask={false}
  threshold={0.1}
  rootMargin="-100px"
  textAlign="center"
  onLetterAnimationComplete={handleAnimationComplete}
/>
</>);
}
