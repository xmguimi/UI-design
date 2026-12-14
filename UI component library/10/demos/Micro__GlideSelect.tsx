import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import GlideSelect from '../components/Micro/GlideSelect/GlideSelect';
export default function Demo() {

const formats = [
  { value: 'png', label: 'PNG', tag: 'Lossless' },
  { value: 'jpg', label: 'JPG', tag: 'Smallest' },
  { value: 'webp', label: 'WebP', tag: 'Modern' },
  { value: 'svg', label: 'SVG', tag: 'Vector' },
  { value: 'pdf', label: 'PDF', tag: 'Print' }
];

return (<>
<GlideSelect
  options={formats}
  defaultValue="png"
  onChange={(value, option) => console.log(value, option)}
  ariaLabel="Export format"
  showTags
  accentColor="#f5f5f5"
  surfaceColor="#27272a"
  highlightColor="#3f3f46"
  textColor="#f5f5f5"
  size="md"
  radius={10}
  menuWidth={176}
  placement="bottom"
  align="left"
  popDuration={180}
  glideDuration={220}
  rememberPosition
/>
</>);
}
