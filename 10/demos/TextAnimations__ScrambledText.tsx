import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import ScrambledText from '../components/TextAnimations/ScrambledText/ScrambledText';
export default function Demo() {
// Component inspired by Tom Miller from the GSAP community
// https://codepen.io/creativeocean/pen/NPWLwJM


return (<>
<ScrambledText
  className="scrambled-text-demo"
  effect="scramble"
  radius={100}
  strength={1}
  trail={0.6}
  duration={1.2}
  speed={0.5}
  scrambleChars=".:"
  clickBurst
  intro
>
  Lorem ipsum dolor sit amet consectetur adipisicing elit.
  Similique pariatur dignissimos porro eius quam doloremque
  et enim velit nobis maxime.
</ScrambledText>
</>);
}
