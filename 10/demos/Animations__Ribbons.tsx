import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import Ribbons from '../components/Animations/Ribbons/Ribbons';
export default function Demo() {

return (<>
<div style={{ height: '500px', position: 'relative', overflow: 'hidden' }}>
  <Ribbons
    colors={['#3847ff', '#7c84ff', '#c7cbff']}
    thickness={30}
    length={1.4}
  />
</div>
</>);
}
