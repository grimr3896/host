import Image from 'next/image';
import Link from 'next/link';
import type { Room } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BedDouble, Wifi, Tv, Users } from 'lucide-react';

type RoomCardProps = {
  room: Room;
};

export function RoomCard({ room }: RoomCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 animate-fade-in-up">
      <div className="relative h-60 w-full">
        <Image
          src={room.image}
          alt={room.name}
          fill
          className="object-cover"
          data-ai-hint={room.imageHint}
        />
      </div>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">{room.name}</CardTitle>
        <CardDescription>{room.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow space-y-4">
        <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <BedDouble className="h-5 w-5 text-primary" />
            <span>{room.amenities[0]}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-primary" />
            <span>Up to {room.capacity} guests</span>
          </div>
          <div className="flex items-center gap-2">
            <Wifi className="h-5 w-5 text-primary" />
            <span>High-speed Wi-Fi</span>
          </div>
          <div className="flex items-center gap-2">
            <Tv className="h-5 w-5 text-primary" />
            <span>4K Smart TV</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between items-center bg-muted/50 p-4">
        <div>
          <span className="text-xl font-bold text-primary">${room.rate}</span>
          <span className="text-sm text-muted-foreground">/night</span>
        </div>
        <Button asChild>
          <Link href="/reservations">Book Now</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
