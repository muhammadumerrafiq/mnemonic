import { Loader2 } from 'lucide-react';

interface LoaderProps {
  message?: string;
  size?: number;
}

export default function Loader({ message = 'Loading...', size = 6 }: LoaderProps) {
  return (
    <div className="flex flex-col items-center justify-center p-8 gap-2.5 text-slate-400">
      <Loader2 className={`h-${size} w-${size} animate-spin text-indigo-500`} />
      {message && <span className="text-[12px] font-semibold tracking-wide">{message}</span>}
    </div>
  );
}
