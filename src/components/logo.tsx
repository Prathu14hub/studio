import { HeartPulse } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const Logo = ({ className }: { className?: string }) => {
  return (
    <Link href="/" className={cn("flex items-center gap-2 text-primary", className)}>
      <HeartPulse className="h-6 w-6" />
      <span className="text-xl font-bold font-headline tracking-wider">MediCheck</span>
    </Link>
  );
};

export default Logo;
