import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import AnimatedList from '../components/Components/AnimatedList/AnimatedList';
export default function Demo() {

const items = [
  { title: 'Brand assets', description: '24 files', meta: '2m' },
  { title: 'Launch hero.png', description: '2.4 MB', meta: '18m' },
  { title: 'Product tour.mp4', description: '148 MB', meta: '1h' },
  { title: 'Pricing notes', description: '1,240 words', meta: '3h' }
];

return (<>
<AnimatedList
  items={items}
  onItemSelect={(item, index) => console.log(item, index)}
  animation="pop"
  theme="dark"
/>
</>);
}
