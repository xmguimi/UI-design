import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import GlassSurface from '../components/Components/GlassSurface/GlassSurface';
export default function Demo() {

return (<>
<GlassSurface
  width={320}
  height={76}
  borderRadius={38}
  distortionScale={-180}
  displace={0.5}
  backgroundOpacity={0.1}
>
  <span>Your content</span>
</GlassSurface>

<GlassSurface shape="/logo.svg" width={280} height={280} />

const clip = useRef(null);

<video ref={clip} src="/clip.mp4" autoPlay muted loop playsInline />
<GlassSurface backdrop={clip} width={320} height={76} borderRadius={38} />
</>);
}
