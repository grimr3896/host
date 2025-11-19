import { ReservationForm } from "@/components/reservation-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function ReservationsPage() {
  return (
    <>
      <section className="bg-card">
        <div className="container mx-auto text-center animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary">Make a Reservation</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Secure your stay at Elegance Stay. Complete the form below to book your room and begin your journey into luxury.
          </p>
        </div>
      </section>

      <section className="container mx-auto max-w-4xl">
        <Card className="animate-fade-in-up" style={{ animationDelay: `150ms` }}>
            <CardHeader>
                <CardTitle className="font-headline text-2xl">Booking Details</CardTitle>
                <CardDescription>
                    Please provide your booking details and contact information.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <ReservationForm />
            </CardContent>
        </Card>
      </section>
    </>
  );
}
