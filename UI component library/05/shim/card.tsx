import { cn } from './cn';
export function Card({ className, ...p }: any) { return <div className={cn('rounded-xl border border-neutral-200 bg-white p-6 shadow-sm', className)} {...p} />; }
export function CardHeader(p: any) { return <div className="mb-3" {...p} />; }
export function CardTitle(p: any) { return <h3 className="text-lg font-semibold" {...p} />; }
export function CardDescription(p: any) { return <p className="text-sm text-neutral-500" {...p} />; }
export function CardContent(p: any) { return <div {...p} />; }
export function CardFooter(p: any) { return <div className="mt-4 flex gap-2" {...p} />; }
