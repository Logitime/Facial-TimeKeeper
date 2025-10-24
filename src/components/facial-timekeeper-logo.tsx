import type { SVGProps } from 'react';
import { cn } from '@/lib/utils';

export function FacialTimeKeeperLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn('h-6 w-6', props.className)}
      {...props}
    >
      <title>Facial TimeKeeper Logo</title>
      <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z" />
      <path d="M12 6v6l4 2" />
      <path d="M12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" opacity="0.5" />
      <path d="M16 19a4 4 0 0 0-8 0" opacity="0.5" />
    </svg>
  );
}
