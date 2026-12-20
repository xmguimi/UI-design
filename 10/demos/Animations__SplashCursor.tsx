import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import SplashCursor from '../components/Animations/SplashCursor/SplashCursor';
export default function Demo() {

return (<>
<SplashCursor
  rainbow
  size={1}
  force={1}
  swirl={3}
  trail={1}
  clickSplash
/>
</>);
}
