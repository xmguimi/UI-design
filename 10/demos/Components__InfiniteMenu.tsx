import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import InfiniteMenu from '../components/Components/InfiniteMenu/InfiniteMenu';
export default function Demo() {

const items = [
  {
    image: '/assets/demo/day-portrait.webp',
    link: 'https://reactbits.dev',
    title: 'The Pier',
    description: 'Concrete and open water under a bright morning sky.'
  },
  {
    image: '/assets/demo/night-landscape.webp',
    link: 'https://reactbits.dev',
    title: 'Moonlit Field',
    description: 'A single pole in a field of rapeseed under the full moon.'
  },
  {
    image: '/assets/demo/day-landscape.webp',
    link: 'https://reactbits.dev',
    title: 'Rapeseed',
    description: 'The same field at noon, yellow all the way to the horizon.'
  }
];

return (<>
<div style={{ height: 600, position: 'relative' }}>
  <InfiniteMenu
    items={items}
    count={160}
    tileSize={0.63}
    roundness={0.2}
    zoom={1.65}
    pullBack={1}
    stretch={0.6}
    inertia={0.6}
    autoplay={3}
    grayscale={true}
    dim={0.5}
    intro={true}
    showInfo={true}
    theme="dark"
  />
</div>
</>);
}
