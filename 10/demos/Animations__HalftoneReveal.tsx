import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import HalftoneReveal from '../components/Animations/HalftoneReveal/HalftoneReveal';
export default function Demo() {

return (<>
<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <HalftoneReveal
    src="https://images.unsplash.com/photo-1693250707557-a846a014b321?q=80&w=1400&auto=format&fit=crop"
    mode="mono"
    shape="dot"
    cellSize={6}
    angle={45}
    inkColor="#120f17"
    paperColor="#ffffff"
    revealRadius={160}
  />
</div>
</>);
}
