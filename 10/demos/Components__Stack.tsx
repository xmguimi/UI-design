import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import Stack from '../components/Components/Stack/Stack';
export default function Demo() {

const images = [
  'https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?q=80&w=500&auto=format',
  'https://images.unsplash.com/photo-1449844908441-8829872d2607?q=80&w=500&auto=format',
  'https://images.unsplash.com/photo-1452626212852-811d58933cae?q=80&w=500&auto=format',
  'https://images.unsplash.com/photo-1572120360610-d971b9d7767c?q=80&w=500&auto=format'
];

return (<>
<div style={{ width: 230, height: 230 }}>
  <Stack
    layout="fan"
    sendToBackOnClick
    cards={images.map((src, i) => <img key={src} src={src} alt={\`Card \${i + 1}\`} />)}
  />
</div>
</>);
}
