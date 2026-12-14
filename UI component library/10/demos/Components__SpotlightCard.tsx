import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import SpotlightCard from '../components/Components/SpotlightCard/SpotlightCard';
export default function Demo() {

return (<>
<SpotlightCard
  theme="dark"
  spotlightColor="#ffffff"
  intensity={0.15}
  spotlightSize={240}
  softness={0.7}
  shape="circle"
  borderGlow={0.6}
  proximity={80}
  smoothing={0.3}
  grain={0}
  ambient={false}
  flare
>
  <h3>Ethan Harrison</h3>
  <p>Product designer</p>
  <button>Get in touch</button>
</SpotlightCard>
</>);
}
