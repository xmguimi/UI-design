import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import ElasticMesh from '../components/Animations/ElasticMesh/ElasticMesh';
export default function Demo() {

return (<>
<div style={{ width: '100%', height: '500px', position: 'relative' }}>
  <ElasticMesh
    text="Squish"
    material="balloon"
    color="#3b5bff"
    inflate={1}
    stiffness={0.5}
    wobble={0.6}
    theme="dark"
  />
</div>

<div style={{ width: '100%', height: '500px', position: 'relative' }}>
  <ElasticMesh src="/logo.svg" material="chrome" imageColors={false} />
</div>
</>);
}
