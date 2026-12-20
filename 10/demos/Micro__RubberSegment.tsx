import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import RubberSegment from '../components/Micro/RubberSegment/RubberSegment';
export default function Demo() {

return (<>
<RubberSegment
  items={['Day', 'Week', 'Month', 'Year']}
  defaultValue="Week"
  onChange={(value, index) => console.log(value, index)}
  trackColor="#27272a"
  thumbColor="#fafafa"
  textColor="#fafafa"
  activeTextColor="#18181b"
  size="md"
  radius={10}
  inset={3}
  equalSlots
  stretch={100}
  squash={3}
  speed={1}
  glide={75}
  draggable
/>
</>);
}
