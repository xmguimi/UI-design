import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import ScrubField from '../components/Micro/ScrubField/ScrubField';
export default function Demo() {

return (<>
<ScrubField
  label="Radius"
  suffix="px"
  defaultValue={24}
  min={0}
  max={100}
  step={1}
  size="md"
  sensitivity={2}
  rubberReach={8}
  returnDuration={300}
  coarseMultiplier={10}
  fineMultiplier={0.1}
  showDelta
  showDirty={false}
  showFill
  accent="#f5f5f5"
  chipColor="#27272a"
  onChange={value => setRadius(value)}
  onCommit={value => save(value)}
/>
</>);
}
