import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import BlobCursor from '../components/Animations/BlobCursor/BlobCursor';
export default function Demo() {

return (<>
<div style={{ position: 'relative', height: '500px' }}>
  <BlobCursor material="chrome" color="#3B82F6" size={140} />
</div>
</>);
}
