import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import SlideCommit from '../components/Micro/SlideCommit/SlideCommit';
export default function Demo() {

return (<>
<SlideCommit
  label="Slide to pay"
  doneLabel="Paid"
  errorLabel="Payment failed"
  onConfirm={() => api.pay(order)}
  onDone={() => console.log('paid')}
  onError={reason => console.log(reason)}
  trackColor="#262626"
  handleColor="#f5f5f5"
  successColor="#22c55e"
  dangerColor="#e5484d"
  width={280}
  height={56}
  radius={28}
  speed={50}
  returnBounce={0.38}
  landingDip={0.026}
  holdMs={1500}
/>
</>);
}
