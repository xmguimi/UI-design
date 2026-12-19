import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import VoicePill from '../components/Micro/VoicePill/VoicePill';
export default function Demo() {

return (<>
<VoicePill
  accentColor="#f5f5f5"
  iconColor="#a1a1aa"
  background="#27272a"
  size={28}
  shape="pill"
  reach={8}
  showTime
  waveform
  slideToCancel
  cancelDistance={64}
  attack={40}
  release={240}
  sensitivity={1}
  floor={0.1}
  openDuration={200}
  pressScale={0.95}
  mode="auto"
  holdAfter={300}
  reactive="simulated"
  onStart={({ source }) => startRecording(source)}
  onStop={({ reason, duration }) => stopRecording(reason, duration)}
/>
</>);
}
