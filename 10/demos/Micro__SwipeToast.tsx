import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import SwipeToast from '../components/Micro/SwipeToast/SwipeToast';
export default function Demo() {

const [open, setOpen] = useState(true);

return (<>
<SwipeToast
  open={open}
  onClose={reason => setOpen(false)}
  title="File archived"
  description="Moved to Archive"
  actionLabel="Undo"
  onAction={() => restore()}
  background="#27272a"
  color="#f5f5f5"
  fuseColor="#f5a524"
  width={356}
  radius={12}
  slideMs={400}
  settleBounce={0.2}
  swipeDistance={40}
  duration={4000}
  fuse="bottom"
  pauseOnHover
  closeButton={false}
/>

const [toasts, setToasts] = useState([]);
const notify = () => setToasts(t => [...t, { id: Date.now() }]);

<div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 10 }}>
  {toasts.map(t => (
    <SwipeToast key={t.id} inline title="Link copied" duration={2500} onClose={() => setToasts(s => s.filter(x => x.id !== t.id))} />
  ))}
</div>
</>);
}
