import Link from 'next/link';

export function Logo() {
  return (
    <Link href="/dashboard" className="flex items-center gap-2 group" aria-label="Hanifaru Portal Home">
      <div className="p-1.5 bg-primary rounded-lg group-hover:bg-primary/90 transition-colors">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="hsl(var(--primary-foreground))"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-8 w-8"
        >
          <title>Baa Atoll UNESCO Biosphere Reserve Logo</title>
          {/* Outer circle */}
          <circle cx="12" cy="12" r="10" strokeWidth="0.5"/>
          
          {/* Island */}
          <path d="M6 14c1-1 3-1.5 6-1.5s5 0.5 6 1.5" strokeWidth="0.5" />
          <path d="M7 13.5s0-1 1-1.5 2-1 4-1 4 0.5 4 1" fill="hsl(var(--primary-foreground))" stroke="none"/>

          {/* Palm Trees */}
          <path d="M10 11.5s-0.5-2 0-3" strokeWidth="0.5" />
          <path d="M9.5 9l-1-1" strokeWidth="0.5" />
          <path d="M10.5 9l1-1" strokeWidth="0.5" />
          
          <path d="M12 11s-0.5-2 0-3" strokeWidth="0.5" />
          <path d="M11.5 8.5l-1-1" strokeWidth="0.5" />
          <path d="M12.5 8.5l1-1" strokeWidth="0.5" />

          <path d="M14 12s-0.5-2 0-3" strokeWidth="0.5" />
          <path d="M13.5 9.5l-1-1" strokeWidth="0.5" />
          <path d="M14.5 9.5l1-1" strokeWidth="0.5" />

          {/* Birds */}
          <path d="M9 8c0.5-1 1.5-1 2 0" strokeWidth="0.5" />
          <path d="M11 7c0.5-1 1.5-1 2 0" strokeWidth="0.5" />
          <path d="M13 8c0.5-1 1.5-1 2 0" strokeWidth="0.5" />

          {/* Underwater */}
          <path d="M8 16s1 1 2 0" strokeWidth="0.5" />
          <path d="M14 17s1 1 2 0" strokeWidth="0.5" />
          <path d="M7 18s2-1 3 0" strokeWidth="0.5" />
          <path d="M15 15.5s1-1 2 0" strokeWidth="0.5" />
          
        </svg>
      </div>
      <h1 className="text-xl font-headline font-bold text-primary group-hover:text-primary/90 transition-colors group-data-[state=collapsed]:hidden">
        Hanifaru Portal
      </h1>
    </Link>
  );
}
