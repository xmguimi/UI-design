import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import StickerPeel from '../components/Animations/StickerPeel/StickerPeel';
export default function Demo() {

return (<>
<div style={{ position: 'relative', width: '100%', height: '400px' }}>
  <StickerPeel
    imageSrc={logo}
    width={200}
    finish="gloss"
    peelBackHoverPct={25}
    peelBackActivePct={40}
  />
</div>
</>);
}
