import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";

export function FloatingReservationButton() {
  return (
    <div className="fixed bottom-4 right-4 z-50 md:hidden">
      <Button asChild size="lg" className="rounded-full shadow-lg">
        <Link href="/reservations">
          <Calendar className="mr-2 h-5 w-5" />
          Reserve
        </Link>
      </Button>
    </div>
  );
}
