import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import Counter from '../components/Components/Counter/Counter';
export default function Demo() {

return (<>
<Counter
  value={1284}
  fontSize={80}
  fontWeight={600}
/>
</>);
}
