import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import Noise from '../components/Animations/Noise/Noise';
export default function Demo() {

return (<>
<div style={{ position: 'relative', width: '100%', height: 500 }}>
  <img src="/photo.jpg" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
  <Noise
    opacity={0.2}
    size={1}
    fps={24}
    blendMode="overlay"
    contrast={0.6}
    colored={false}
    dust={0}
    scratches={0}
    scanlines={0}
    flicker={0}
  />
</div>
</>);
}
