import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import GradientText from '../components/TextAnimations/GradientText/GradientText';
export default function Demo() {

return (<>
<GradientText
  colors={['#5227FF', '#FF9FFC', '#B497CF']}
  animationSpeed={8}
  variant="flow"
  glow={0.4}
>
  Add a splash of color!
</GradientText>
</>);
}
