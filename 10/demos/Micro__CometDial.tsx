import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import CometDial from '../components/Micro/CometDial/CometDial';
export default function Demo() {

return (<>
<CometDial
  defaultValue={62}
  min={0}
  max={100}
  step={1}
  unit="%"
  label="Level"
  accent="#f5f5f5"
  ink="#fdfdfd"
  size={250}
  sweep={320}
  thickness={5}
  speed={25}
  tapBounce={0.2}
  flickBounce={0.1}
  momentum={1}
  cometReach={180}
  cometWidth={12}
  onChange={value => console.log(value)}
  onChangeEnd={(value, { velocity, bounce }) => console.log('settling toward', value, velocity, bounce)}
/>
</>);
}
