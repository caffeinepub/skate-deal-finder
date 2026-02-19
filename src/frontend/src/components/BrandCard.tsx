import { Brand } from '../types/brand';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ExternalLink } from 'lucide-react';

interface BrandCardProps {
  brand: Brand;
}

export default function BrandCard({ brand }: BrandCardProps) {
  const handleVisitBrand = () => {
    window.open(brand.url, '_blank', 'noopener,noreferrer');
  };

  return (
    <Card className="group overflow-hidden border-2 border-border hover:border-primary transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <CardContent className="p-6">
        <h3 className="font-black text-2xl mb-3 text-foreground uppercase tracking-tight group-hover:text-primary transition-colors">
          {brand.name}
        </h3>
        <p className="text-sm text-muted-foreground mb-6 leading-relaxed min-h-[4rem]">
          {brand.description}
        </p>
        <Button 
          onClick={handleVisitBrand}
          className="w-full font-black uppercase tracking-wide bg-primary hover:bg-primary/90 text-primary-foreground shadow-md hover:shadow-lg transition-all duration-200"
          size="lg"
        >
          <ExternalLink className="h-4 w-4 mr-2" />
          Visit Brand
        </Button>
      </CardContent>
    </Card>
  );
}
