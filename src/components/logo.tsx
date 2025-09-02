import Link from 'next/link';

export function Logo() {
  return (
    <Link href="/dashboard" className="flex items-center gap-3 group" aria-label="Hanifaru Observer Home">
      <div className="p-1.5 bg-primary rounded-lg group-hover:bg-primary/90 transition-colors">
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="hsl(var(--primary-foreground))"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-6 w-6"
        >
          <title>Hanifaru Observer Logo</title>
          <path d="M16 10c-2.13 2.13-4.24 4.24-6.36 6.36C5.52 12.24 3.4 10.12 2 8c2.12-2.12 4.24-4.24 6.36-6.36C12.48 5.76 14.6 7.88 16 10z"/>
          <path d="M22 8c-2.12 2.12-4.24 4.24-6.36 6.36C11.52 12.24 9.4 10.12 8 8c2.12-2.12 4.24-4.24 6.36-6.36C18.48 5.76 20.6 7.88 22 8z"/>
          <path d="M12 12a3 3 0 100-6 3 3 0 000 6z"/>
        </svg>
      </div>
      <h1 className="text-xl font-headline font-bold text-primary group-hover:text-primary/90 transition-colors group-data-[state=collapsed]:hidden">
        Hanifaru Observer
      </h1>
    </Link>
  );
}
