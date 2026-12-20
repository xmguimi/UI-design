import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import ClickSpark from '../components/Animations/ClickSpark/ClickSpark';
export default function Demo() {

return (<>
<ClickSpark
  sparkColor="#fff"
  shape="line"
  sparkCount={8}
  sparkSize={14}
  sparkRadius={30}
  duration={500}
>
  {/* Your content here */}
</ClickSpark>
</>);
}
