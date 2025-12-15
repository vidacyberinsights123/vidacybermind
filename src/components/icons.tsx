import type { SVGProps } from 'react';

export function CyberMindLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <title>CyberMind Logo</title>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="M12 11a4 4 0 1 0-4-4" />
      <path d="M12 15a4 4 0 0 0 4-4" />
      <path d="M12 7V5" />
      <path d="M12 17v-2" />
      <path d="M16 11h2" />
      <path d="M6 11H8" />
    </svg>
  );
}
