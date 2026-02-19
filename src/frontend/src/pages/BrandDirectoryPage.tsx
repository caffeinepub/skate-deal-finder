import { brands } from '../data/brands';
import BrandCard from '../components/BrandCard';
import { Button } from '@/components/ui/button';
import { Shuffle } from 'lucide-react';

export default function BrandDirectoryPage() {
  const handleRandomBrand = () => {
    const randomIndex = Math.floor(Math.random() * brands.length);
    const randomBrand = brands[randomIndex];
    window.open(randomBrand.url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="mb-8 md:mb-12">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-3 text-foreground tracking-tight">
          SKATE BRANDS
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground font-medium">
          Discover the brands that define skateboarding culture
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
        {brands.map((brand) => (
          <BrandCard key={brand.id} brand={brand} />
        ))}
      </div>

      <div className="flex justify-center">
        <Button
          onClick={handleRandomBrand}
          size="lg"
          className="font-black uppercase tracking-wide text-lg px-8 py-6 bg-secondary hover:bg-secondary/90 text-secondary-foreground shadow-lg hover:shadow-xl transition-all duration-200"
        >
          <Shuffle className="h-5 w-5 mr-3" />
          Discover Random Brand
        </Button>
      </div>
    </div>
  );
}
