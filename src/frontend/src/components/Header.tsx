import { Flame } from 'lucide-react';

export default function Header() {
  return (
    <header className="relative border-b-4 border-primary bg-background">
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: 'url(/assets/generated/hero-skate.dim_1200x400.png)' }}
      />
      <div className="relative container mx-auto px-4 py-6 md:py-8">
        <div className="flex items-center gap-3">
          <div className="bg-primary p-2 rounded-lg">
            <Flame className="h-8 w-8 md:h-10 md:w-10 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-black text-foreground tracking-tighter uppercase">
              Skate Brands
            </h1>
            <p className="text-sm md:text-base text-muted-foreground font-bold uppercase tracking-wide">
              Discover Your Next Favorite
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
