import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import ThoughtLine from '../components/Micro/ThoughtLine/ThoughtLine';
export default function Demo() {

return (<>
<ThoughtLine
  working={isStreaming}
  steps={['Reading the question', 'Searching your notes', 'Drafting an answer']}
  label="Thinking…"
  doneLabel="Thought for"
  glyph="sparkle"
  fontSize={16}
  breathPeriod={1.6}
  breathDepth={0.45}
  settleDuration={350}
  settleBlur={2}
  collapsible
  collapseOnSettle
  showTimer
  onSettle={seconds => console.log(\`thought for \${seconds}s\`)}
/>
</>);
}
