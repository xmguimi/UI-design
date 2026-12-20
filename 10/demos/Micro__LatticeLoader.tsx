import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import LatticeLoader from '../components/Micro/LatticeLoader/LatticeLoader';
export default function Demo() {

return (<>
<LatticeLoader
  status={isDone ? 'done' : 'working'}
  label="Thinking"
  doneLabel="Done in"
  errorLabel="Failed after"
  pattern="orbit"
  grid={3}
  shape="round"
  doneColor="#22c55e"
  errorColor="#ef4444"
  cellSize={6}
  gap={2}
  fontSize={14}
  step={90}
  idleOpacity={0.15}
  glow={false}
  glowColor=""
  showTimer
/>
</>);
}
