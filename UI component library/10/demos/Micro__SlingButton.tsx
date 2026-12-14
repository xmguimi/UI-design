import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import SlingButton from '../components/Micro/SlingButton/SlingButton';
export default function Demo() {

return (<>
<SlingButton
  onSend={() => sendMessage()}
  padColor="#f5f5f5"
  iconColor="#18181b"
  accentColor="#f5f5f5"
  wellColor="#27272a"
  bandColor="#52525b"
  size={56}
  strokeWidth={3}
  armAt={48}
  maxPull={160}
  launchSpeed={2600}
  recoil={0.2}
  flight={120}
  particles={14}
  spread={60}
  axis="any"
  tapSends
/>
</>);
}
