import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import CodeSlots from '../components/Micro/CodeSlots/CodeSlots';
export default function Demo() {

const [status, setStatus] = useState('idle');

return (<>
<CodeSlots
  length={6}
  status={status}
  onChange={() => setStatus('idle')}
  onComplete={async code => {
    const ok = await verify(code);
    setStatus(ok ? 'success' : 'error');
  }}
  accentColor="#f5f5f5"
  inkColor="#f5f5f5"
  slotColor="#27272a"
  digitColor="#18181b"
  dangerColor="#ff3b30"
  slotSize={44}
  gap={8}
  radius={12}
  bounce={0.2}
  settle={0.3}
  rise={8}
  cascade={20}
/>
</>);
}
