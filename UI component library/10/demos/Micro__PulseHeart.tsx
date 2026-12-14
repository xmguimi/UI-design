import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import PulseHeart from '../components/Micro/PulseHeart/PulseHeart';
export default function Demo() {

return (<>
<PulseHeart
  count={1204}
  defaultLiked={false}
  onChange={(liked, count) => console.log(liked, count)}
  showCount
  icon="heart"
  idleOutline
  size={40}
  corner={32}
  likedColor="#ff4d6d"
  idleColor="#8b8b93"
  pillColor="#232326"
  textColor="#f5f5f5"
  duration={560}
  dotSize={0.3}
  overshoot={1.7}
  beat={3}
  rollDuration={350}
/>
</>);
}
