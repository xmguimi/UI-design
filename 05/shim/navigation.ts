import * as React from 'react';
export function useRouter() { return { push() {}, replace() {}, back() {}, refresh() {} }; }
export function usePathname() { return '/'; }
export function useSearchParams() { return new URLSearchParams(); }
export function useParams() { return {}; }
