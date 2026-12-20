import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import DodgeField from '../components/Micro/DodgeField/DodgeField';
export default function Demo() {

return (<>
<DodgeField />

<DodgeField
  inkColor="#f5f5f5"
  contrastColor="#18181b"
  fieldHeight={240}
  reach={72}
  radius={120}
  falloff={2}
  fleeDuration={130}
  returnDuration={620}
  returnBounce={0.1}
  axis="both"
  wall="clamp"
  patience={4}
  onCatch={() => console.log('caught')}
>
  <img className="avatar" src="/me.png" alt="" />
</DodgeField>

<DodgeField patience={3}>
  {({ dodges, gave }) => (
    <button type="button">{gave ? 'Okay, okay' : dodges ? \`Nope x\${dodges}\` : 'Catch me'}</button>
  )}
</DodgeField>
</>);
}
