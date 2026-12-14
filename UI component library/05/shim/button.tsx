import { cn } from './cn';
export const Button: any = ({ className, ...p }: any) => (
  <button className={cn('inline-flex items-center justify-center gap-2 rounded-md bg-neutral-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-neutral-700', className)} {...p} />
);
export default Button;
