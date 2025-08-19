'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Ticket } from 'lucide-react';

interface PriceCardProps {
  price: number | null;
  isLoading: boolean;
}

export default function PriceCard({ price, isLoading }: PriceCardProps) {
  if (isLoading) {
    return (
        <div className="flex flex-col items-center justify-center text-center mt-8">
            <Card className="w-full max-w-md bg-accent/30 border-dashed">
                <CardHeader>
                    <Skeleton className="h-8 w-3/4 mx-auto" />
                </CardHeader>
                <CardContent className="flex flex-col items-center gap-4">
                    <Skeleton className="h-16 w-16 rounded-full" />
                    <Skeleton className="h-12 w-1/2" />
                </CardContent>
            </Card>
      </div>
    );
  }

  if (price === null) {
    return null;
  }

  return (
    <div className="flex flex-col items-center justify-center text-center mt-8">
      <Card className="w-full max-w-md bg-accent/30 shadow-lg animate-in fade-in-50 zoom-in-95">
        <CardHeader>
          <CardTitle className="text-2xl font-headline text-foreground">
            Estimated Flight Fare
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-4">
            <div className="p-4 bg-primary/20 rounded-full">
                <Ticket className="h-12 w-12 text-primary" />
            </div>
            <p className="text-5xl font-bold text-primary">
            ₹{price.toLocaleString('en-IN', { maximumFractionDigits: 2, minimumFractionDigits: 2 })}
            </p>
            <p className="text-muted-foreground">This is an estimated price. Prices may vary.</p>
        </CardContent>
      </Card>
    </div>
  );
}
