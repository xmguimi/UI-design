import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import HoldButton from '../components/Micro/HoldButton/HoldButton';
export default function Demo() {

return (<>
<HoldButton
  doneLabel="Deleted"
  backgroundColor="#27272a"
  fillColor="#5227FF"
  textColor="#f5f5f5"
  fillTextColor="#ffffff"
  size="md"
  radius={14}
  fillDirection="right"
  holdTime={2000}
  releaseTime={200}
  pressScale={0.97}
  wave
  waveAmplitude={6}
  glow
  resetAfter={1200}
  onHold={() => console.log('confirmed')}
>
  Hold to delete
</HoldButton>
</>);
}
