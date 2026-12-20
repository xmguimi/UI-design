import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import Folder from '../components/Components/Folder/Folder';
export default function Demo() {

const items = [
  { title: 'Brand guidelines' },
  { title: 'Launch plan' },
  { image: '/photos/pier.jpg', title: 'The pier' }
];

return (<>
<Folder
  label="Projects"
  items={items}
  onItemClick={(item, index) => console.log(item, index)}
/>

<Folder mode="book" variant="glass" color="#7aa7ff" label="Photos" items={items} />
</>);
}
