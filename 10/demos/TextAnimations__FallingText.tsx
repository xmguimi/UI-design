import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import FallingText from '../components/TextAnimations/FallingText/FallingText';
export default function Demo() {

return (<>
<div style={{ height: '400px', position: 'relative' }}>
  <FallingText
    text="Some sentences are built to last. This one falls apart on contact."
    highlightWords={['falls', 'apart']}
    trigger="hover"
    fontSize="2rem"
    gravity={1}
    restoreDelay={2}
  />
</div>
</>);
}
