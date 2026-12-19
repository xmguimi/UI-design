import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import Magnet from '../components/Animations/Magnet/Magnet';
export default function Demo() {

return (<>
<Magnet padding={100} magnetStrength={2}>
  <button>Star React Bits on GitHub</button>
</Magnet>
</>);
}
