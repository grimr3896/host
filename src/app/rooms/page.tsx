import { RoomCard } from "@/components/room-card";
import { rooms } from "@/lib/data";

export default function RoomsPage() {
  return (
    <>
      <section className="bg-card">
        <div className="container mx-auto text-center animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary">Our Rooms & Suites</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Each of our rooms is a haven of tranquility, meticulously designed to provide you with the ultimate comfort and a memorable stay.
          </p>
        </div>
      </section>

      <section className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((room, index) => (
            <div key={room.id} style={{ animationDelay: `${index * 100}ms` }}>
              <RoomCard room={room} />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
