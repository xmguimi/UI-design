import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import BellToggle from '../components/Micro/BellToggle/BellToggle';
export default function Demo() {

return (<>
<BellToggle
  offLabel="Notify me"
  onLabel="You'll be notified"
  color="#f5f5f5"
  background="#27272a"
  onColor="#18181b"
  onBackground="#f5f5f5"
  size="md"
  radius={22}
  ringAmplitude={17}
  ringPasses={5}
  ringDecay={1}
  ringDuration={820}
  ringPivot={16}
  crossfadeMs={200}
  revealBounce={0}
  count={unread}
  badge
  badgeColor="#ef4444"
  waves
  clapper={false}
  defaultPressed={false}
  onChange={pressed => console.log(pressed)}
/>
</>);
}
