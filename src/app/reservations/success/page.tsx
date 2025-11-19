import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import Link from "next/link";

export default function ReservationSuccessPage() {
  return (
    <section className="container mx-auto flex items-center justify-center min-h-[60vh]">
        <Card className="max-w-lg w-full text-center animate-fade-in-up">
            <CardHeader>
                <div className="mx-auto bg-green-100 dark:bg-green-900/50 rounded-full h-16 w-16 flex items-center justify-center">
                    <CheckCircle className="h-10 w-10 text-green-500" />
                </div>
                <CardTitle className="text-3xl font-headline mt-4">Reservation Confirmed!</CardTitle>
                <CardDescription className="text-lg">
                    Your booking at Elegance Stay is complete.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">
                    A confirmation email has been sent to you with all the details of your stay. We look forward to welcoming you and providing an unforgettable experience.
                </p>
                <Button asChild size="lg" className="mt-8">
                    <Link href="/">Return to Homepage</Link>
                </Button>
            </CardContent>
        </Card>
    </section>
  );
}
