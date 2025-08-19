import { Plane } from 'lucide-react';
import type { ReactNode } from 'react';

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4">
      <div className="flex items-center gap-3 mb-8">
        <Plane className="h-10 w-10 text-primary" />
        <h1 className="text-4xl font-bold font-headline">SkyWise</h1>
      </div>
      {children}
    </main>
  );
}
