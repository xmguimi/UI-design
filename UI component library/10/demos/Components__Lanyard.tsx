import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import Lanyard from '../components/Components/Lanyard/Lanyard';
export default function Demo() {

return (<>
<div style={{ width: '100%', height: '600px' }}>
  <Lanyard frontImage="/card-front.png" backImage="/card-back.png" strapImage="/band.png" />
</div>
</>);
}
