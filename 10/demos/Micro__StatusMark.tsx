import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import StatusMark from '../components/Micro/StatusMark/StatusMark';
export default function Demo() {

return (<>
<StatusMark
  status="running"
  progress={0.62}
  label="Draft supplier emails"
  color="currentColor"
  doneColor="#22c55e"
  errorColor="#ef4444"
  size={20}
  strokeWidth={2}
  dashes={8}
  fontSize={14}
  spinDuration={1100}
  arcLength={0.68}
  drawDuration={240}
  fillOpacity={0.06}
  strike
  strikeDelay={60}
/>

<StatusMark status="done" size={16} />
</>);
}
