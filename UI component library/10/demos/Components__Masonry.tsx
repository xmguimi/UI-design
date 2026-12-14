import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import Masonry from '../components/Components/Masonry/Masonry';
export default function Demo() {

const items = [
  {
    id: '1',
    img: 'https://picsum.photos/id/1015/600/900?grayscale',
    width: 600,
    height: 900,
    title: 'Alexey Topolyanskiy',
    url: 'https://unsplash.com/photos/-oWyJoSqBRM'
  },
  {
    id: '2',
    img: 'https://picsum.photos/id/1011/600/750?grayscale',
    width: 600,
    height: 750,
    title: 'Roberto Nickson',
    url: 'https://unsplash.com/photos/7BjmDICVloE'
  },
  // ...more items
];

return (<>
<Masonry
  items={items}
  columnWidth={240}
  gap={12}
  radius={12}
  animateFrom="bottom"
  hoverEffect="zoom"
  captions="hover"
  lightbox
  draggable
/>
</>);
}
