import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import MetallicPaint from '../components/Animations/MetallicPaint/MetallicPaint';
export default function Demo() {

return (<>
<div style={{ width: '100%', height: 500 }}>
  <MetallicPaint imageSrc={logo} />
</div>

<div style={{ width: '100%', height: 300 }}>
  <MetallicPaint text="Liquid" color="#f2c46b" edgeBend={0.9} />
</div>
</>);
}
