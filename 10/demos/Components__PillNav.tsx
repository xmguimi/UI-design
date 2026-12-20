import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import PillNav from '../components/Components/PillNav/PillNav';
export default function Demo() {

return (<>
<PillNav
  logo={logo}
  logoAlt="Company"
  items={[
    { label: 'Home', href: '/' },
    { label: 'Journal', href: '/journal' },
    { label: 'Photos', href: '/photos' },
    { label: 'About', href: '/about' }
  ]}
  activeHref="/"
  itemStyle="pill"
  hoverEffect="fill"
  indicator="dot"
/>
</>);
}
