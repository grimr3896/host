import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const heroImages = PlaceHolderImages.filter(img => img.id.startsWith('hero-'));

  return (
    <section className="relative h-[80svh] w-full p-0 -mt-20">
      <Carousel
        className="h-full w-full"
        opts={{
          loop: true,
        }}
      >
        <CarouselContent className="h-full">
          {heroImages.map((image, index) => (
            <CarouselItem key={index} className="h-full">
              <div className="relative h-full w-full">
                <Image
                  src={image.imageUrl}
                  alt={image.description}
                  data-ai-hint={image.imageHint}
                  fill
                  className="object-cover"
                  priority={index === 0}
                />
                <div className="absolute inset-0 bg-black/50" />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
      <div className="absolute inset-0 flex items-center justify-center text-center">
        <div className="container text-white animate-fade-in-up">
          <h1 className="text-4xl font-extrabold tracking-tight md:text-6xl lg:text-7xl font-headline text-shadow-lg">
            Your Sanctuary of Luxury
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg md:text-xl text-neutral-200">
            Discover a world where elegance meets comfort. Unforgettable moments await.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/reservations">Book Your Stay</Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="/rooms">Explore Rooms</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
