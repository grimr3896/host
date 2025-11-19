import { RoomCard } from "@/components/room-card";
import { rooms } from "@/lib/data";

export default function PricesPage() {
  return (
    <>
      <section className="bg-card">
        <div className="container mx-auto text-center animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary">Rooms & Rates</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Find the perfect accommodation for your stay. All prices are per night and include our signature amenities.
          </p>
        </div>
      </section>

      <section className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {rooms.map((room, index) => (
             <div key={room.id} className="animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
              <RoomCard room={room} />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
