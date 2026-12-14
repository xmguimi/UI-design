import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import CallChip from '../components/Micro/CallChip/CallChip';
export default function Demo() {

return (<>
<CallChip
  icon="terminal"
  name="bash"
  argument="npm test"
  status={call.status}
  expectedMs={2500}
  size={34}
  radius={10}
  color="currentColor"
  surfaceColor="#27272a"
  progressColor="currentColor"
  progressOpacity={0.08}
  doneColor="#22c55e"
  errorColor="#ef4444"
  washOpacity={0.14}
  shake={6}
  showTimer
  onRetry={() => rerun(call.id)}
/>
</>);
}
