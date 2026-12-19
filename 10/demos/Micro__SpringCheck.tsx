import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import SpringCheck from '../components/Micro/SpringCheck/SpringCheck';
export default function Demo() {

return (<>
<SpringCheck
  label="Ship the build"
  defaultChecked={false}
  onChange={checked => console.log(checked)}
  color="#ffffff"
  fillColor="#ffffff"
  checkColor="#0b0b0f"
  boxSize={28}
  boxRadius={9}
  fontSize={18}
  bounce={0.2}
  strikeLag={0.12}
  doneOpacity={0.42}
  strike="left"
/>
</>);
}
