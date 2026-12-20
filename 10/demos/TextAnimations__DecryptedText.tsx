import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import DecryptedText from '../components/TextAnimations/DecryptedText/DecryptedText';
export default function Demo() {

return (<>
<DecryptedText
  text="Hacking into the mainframe..."
  animateOn="inViewHover"
  effect="scramble"
  sequential={true}
  revealDirection="start"
  speed={60}
  maxIterations={10}
  hoverRadius={100}
  scrambleColor="#2bb673"
  loop={false}
  loopDelay={2000}
  useOriginalCharsOnly={false}
  characters="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*()_+"
  className="revealed"
  encryptedClassName="encrypted"
/>
</>);
}
