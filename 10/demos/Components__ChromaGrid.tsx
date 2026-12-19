import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import ChromaGrid from '../components/Components/ChromaGrid/ChromaGrid';
export default function Demo() {

const items = [
  {
    image: '/photos/field.jpg',
    title: 'Canola Field',
    subtitle: 'Midday',
    accent: '#ffd23f'
  },
  {
    image: '/photos/pier.jpg',
    title: 'The Pier',
    subtitle: 'Clear sky',
    accent: '#3fb8ff',
    url: 'https://example.com'
  }
];

return (<>
<ChromaGrid items={items} columns={3} radius={260} />
</>);
}
