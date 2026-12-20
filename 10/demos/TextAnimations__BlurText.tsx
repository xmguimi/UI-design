import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import BlurText from '../components/TextAnimations/BlurText/BlurText';
export default function Demo() {

const handleAnimationComplete = () => {
  console.log('Animation completed!');
};

return (<>
<BlurText
  text="Isn't this so cool?!"
  effect="blur"
  animateBy="words"
  direction="top"
  staggerFrom="start"
  trigger="view"
  delay={200}
  stepDuration={0.35}
  blur={10}
  distance={50}
  onAnimationComplete={handleAnimationComplete}
  className="text-2xl mb-8"
/>
</>);
}
