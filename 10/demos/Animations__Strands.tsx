import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import Strands from '../components/Animations/Strands/Strands';
export default function Demo() {

return (<>
<div style={{ width: '100%', height: '480px', position: 'relative' }}>
  <Strands />
</div>

<div style={{ width: '100%', height: '480px', position: 'relative' }}>
  <Strands listening />
</div>

<div style={{ width: '100%', height: '480px', position: 'relative' }}>
  <Strands level={micLevel} />
</div>

<div style={{ width: '100%', height: '320px', position: 'relative' }}>
  <Strands glass={false} energy={0.6} />
</div>
</>);
}
