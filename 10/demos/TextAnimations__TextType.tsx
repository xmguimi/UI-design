import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import TextType from '../components/TextAnimations/TextType/TextType';
export default function Demo() {

return (<>
<TextType
  text={["Text typing effect", "for your websites", "Happy coding!"]}
  typingSpeed={75}
  pauseDuration={1500}
  deletingSpeed={50}
  deleteMode="backspace"
  typeEffect="fade"
  mistakes={0.2}
  cursorStyle="bar"
  cursorGlide
  showCursor
/>
</>);
}
