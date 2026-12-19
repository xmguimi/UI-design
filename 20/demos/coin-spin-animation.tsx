import React from "react";
import * as M from "../components/coin-spin-animation";

const mod: any = M as any;
const key = Object.keys(mod).find((k) => /^[A-Z]/.test(k));
const C: any = mod.default || (key ? mod[key] : null);

export function Demo() {
  if (!C) return null;
  return <C />;
}
