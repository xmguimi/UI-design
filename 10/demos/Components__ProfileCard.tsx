import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import ProfileCard from '../components/Components/ProfileCard/ProfileCard';
export default function Demo() {

return (<>
<ProfileCard
  name="Javi A. Torres"
  title="Software Engineer"
  handle="javicodes"
  status="Online"
  contactText="Contact"
  avatarUrl="/path/to/portrait.png"
  iconUrl="/path/to/pattern.png"
  holo={0.8}
  glare={0.5}
  tiltStrength={12}
  parallax={8}
  radius={16}
  enableTilt={true}
  intro={true}
  showUserInfo={true}
  enableMobileTilt={false}
  theme="dark"
  onContactClick={() => console.log('Contact clicked')}
/>
</>);
}
