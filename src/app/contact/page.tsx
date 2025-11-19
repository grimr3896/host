import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Mail, Phone, MapPin } from "lucide-react";

// Using a custom SVG for WhatsApp icon
const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 32 32" {...props}>
    <path d=" M19.11 17.205c-.372 0-1.088 1.39-1.518 1.39a.63.63 0 0 1-.315-.1c-.802-.402-1.504-.817-2.163-1.447-.545-.516-1.146-1.29-1.46-1.963a.426.426 0 0 1-.073-.215c0-.33.99-.945.99-1.49 0-.546-.827-1.116-.975-1.297a.426.426 0 0 0-.57-.073c-.372.244-.787.61-1.15.99-.402.402-1.088 1.026-1.088 2.163 0 1.137 1.026 2.223 1.15 2.34a6.5 6.5 0 0 0 1.39 1.088c.61.325 1.15.488 1.59.488.442 0 .975-.073 1.39-.244.545-.22 1.518-.945 1.83-1.59.315-.645.315-1.22.244-1.39a.426.426 0 0 0-.244-.315l-.073-.073Z" fill="currentColor"></path>
    <path d=" M22.71 18.355c.22.442.22.975.073 1.447-.146.473-1.088 1.026-1.59 1.22-.442.146-.975.22-1.39.22-1.137 0-2.34-.402-3.832-1.15-.545-.22-1.137-.488-1.662-.893-.546-.402-1.01-." fill="currentColor"></path>
    <path d=" M16 .01C7.17.01 0 7.18 0 16.01c0 3.136 1.026 6.01 2.78 8.355L0 32l7.79-2.78c2.27.945 4.88 1.518 7.57 1.518 8.83 0 16-7.17 16-15.99C32 7.18 24.83.01 16 .01Z" fill="currentColor"></path>
  </svg>
);


export default function ContactPage() {
  const mapImage = PlaceHolderImages.find(img => img.id === 'contact-map');

  return (
    <>
       <section className="bg-card">
        <div className="container mx-auto text-center animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary">Get in Touch</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            We're here to help with any questions you may have. Reach out to us, and we'll respond as soon as possible.
          </p>
        </div>
      </section>

      <section className="container mx-auto">
        <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl">Contact Information</CardTitle>
                        <CardDescription>Our lines are open 24/7 for your convenience.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center gap-4">
                            <MapPin className="h-6 w-6 text-primary flex-shrink-0" />
                            <p>123 Luxury Lane, Serenity City, 90210</p>
                        </div>
                         <div className="flex items-center gap-4">
                            <Phone className="h-6 w-6 text-primary flex-shrink-0" />
                            <p>(123) 456-7890</p>
                        </div>
                         <div className="flex items-center gap-4">
                            <Mail className="h-6 w-6 text-primary flex-shrink-0" />
                            <p>contact@elegancestay.com</p>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl">Send us a Message</CardTitle>
                        <CardDescription>Fill out the form and our team will get back to you.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ContactForm />
                    </CardContent>
                </Card>
                <Button asChild size="lg" className="w-full bg-green-600 hover:bg-green-700 text-white">
                  <Link href="https://wa.me/11234567890" target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon className="h-6 w-6 mr-2"/>
                    Chat on WhatsApp
                  </Link>
                </Button>
            </div>
             <div className="relative min-h-[400px] md:min-h-full rounded-lg overflow-hidden animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                {mapImage && (
                    <Image
                        src={mapImage.imageUrl}
                        alt={mapImage.description}
                        data-ai-hint={mapImage.imageHint}
                        fill
                        className="object-cover"
                    />
                )}
             </div>
        </div>
      </section>
    </>
  );
}
