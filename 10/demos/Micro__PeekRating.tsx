import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import PeekRating from '../components/Micro/PeekRating/PeekRating';
export default function Demo() {

return (<>
<PeekRating
  defaultValue={3}
  count={5}
  shape="star"
  labels={['Poor', 'Fair', 'Good', 'Great', 'Superb']}
  activeColor="#f5b400"
  idleColor="#52525b"
  tipColor="#27272a"
  tipTextColor="#f5f5f5"
  size={32}
  lift={7}
  magnify={1.15}
  riseDuration={320}
  popScale={1.3}
  showTip
  allowClear
  onChange={value => console.log('rated', value)}
/>
</>);
}
