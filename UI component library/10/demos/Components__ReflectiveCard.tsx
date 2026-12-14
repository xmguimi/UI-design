import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import ReflectiveCard from '../components/Components/ReflectiveCard/ReflectiveCard';
export default function Demo() {

return (<>
<ReflectiveCard
  name="Alexander Doe"
  role="Senior Developer"
  videoSrc="/videos/reflection.mp4"
  webcam={false}
  tint="#ffffff"
  metalness={1}
  roughness={0.3}
  blurStrength={6}
  shine={1}
  glare={0.5}
/>

</>);
}
