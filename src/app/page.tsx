import Image from 'next/image';
import Link from 'next/link';
import { Hero } from '@/components/hero';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight } from 'lucide-react';
import { menuItems } from '@/lib/data';

export default function Home() {
  const featuredDining = menuItems.filter(item => ["Dinner", "Drinks"].includes(item.category)).slice(0, 3);

  return (
    <div className="flex flex-col">
      <Hero />

      <section id="about" className="container mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-headline font-bold mb-4 text-primary">
              Experience Unparalleled Luxury
            </h2>
            <p className="text-muted-foreground mb-6 text-lg">
              Nestled in the heart of serenity, Elegance Stay offers a tranquil escape with world-class amenities and breathtaking views. Our commitment to excellence ensures an unforgettable experience, blending modern comfort with timeless elegance.
            </p>
            <Button asChild size="lg">
              <Link href="/dining">Explore Our Menu <ArrowRight className="ml-2" /></Link>
            </Button>
          </div>
          <div className="relative h-80 w-full rounded-lg overflow-hidden shadow-2xl">
             <Image
              src={PlaceHolderImages.find(img => img.id === "lounge")?.imageUrl || ''}
              alt={PlaceHolderImages.find(img => img.id === "lounge")?.description || ''}
              data-ai-hint={PlaceHolderImages.find(img => img.id === "lounge")?.imageHint || ''}
              fill
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
        </div>
      </section>

      <section id="dining" className="bg-card animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
         <h2 className="text-3xl md:text-4xl font-headline font-bold text-center mb-2 text-primary">A Culinary Journey</h2>
          <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
            Indulge your senses with our exquisite dining options, crafted by world-renowned chefs using the finest ingredients.
          </p>
        <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 w-full rounded-lg overflow-hidden shadow-2xl">
             <Image
              src={PlaceHolderImages.find(img => img.id === "dining-main")?.imageUrl || ''}
              alt={PlaceHolderImages.find(img => img.id === "dining-main")?.description || ''}
              data-ai-hint={PlaceHolderImages.find(img => img.id === "dining-main")?.imageHint || ''}
              fill
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
          <div>
            <div className="space-y-6">
            {featuredDining.map((item) => (
              <div key={item.id} className="flex items-start space-x-4 group">
                <div className="relative h-20 w-20 rounded-md overflow-hidden flex-shrink-0">
                  <Image src={item.image} alt={item.name} fill className="object-cover" data-ai-hint={item.imageHint} />
                </div>
                <div>
                  <h4 className="font-bold font-headline">{item.name}</h4>
                  <p className="text-sm text-muted-foreground line-clamp-2">{item.description}</p>
                  <p className="text-sm font-bold text-primary mt-1">${item.price.toFixed(2)}</p>
                </div>
              </div>
            ))}
            </div>
             <div className="mt-8">
              <Button asChild size="lg">
                <Link href="/dining">Explore Full Menu <ArrowRight className="ml-2" /></Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
