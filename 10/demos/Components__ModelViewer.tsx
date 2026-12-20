import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';
import ModelViewer from '../components/Components/ModelViewer/ModelViewer';
export default function Demo() {

return (<>
<ModelViewer
  url="https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/MaterialsVariantsShoe/glTF-Binary/MaterialsVariantsShoe.glb"
  width={500}
  height={500}
  environment="studio"
  autoRotate
/>
</>);
}
