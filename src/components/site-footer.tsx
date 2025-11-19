import Link from "next/link";
import { Crown, Mail, Phone, Twitter, Instagram, Facebook } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="bg-card border-t">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="flex flex-col space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <Crown className="h-8 w-8 text-primary" />
              <span className="font-bold text-lg font-headline">Elegance Stay</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Experience unparalleled luxury and comfort.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4 font-headline">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/rooms" className="text-muted-foreground hover:text-primary">Rooms</Link></li>
              <li><Link href="/dining" className="text-muted-foreground hover:text-primary">Dining</Link></li>
              <li><Link href="/reservations" className="text-muted-foreground hover:text-primary">Reservations</Link></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-primary">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 font-headline">Contact Us</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>(123) 456-7890</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>contact@elegancestay.com</span>
              </li>
            </ul>
          </div>
           <div>
            <h4 className="font-semibold mb-4 font-headline">Follow Us</h4>
            <div className="flex space-x-4">
              <Link href="#" className="text-muted-foreground hover:text-primary"><Twitter /></Link>
              <Link href="#" className="text-muted-foreground hover:text-primary"><Facebook /></Link>
              <Link href="#" className="text-muted-foreground hover:text-primary"><Instagram /></Link>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Elegance Stay. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
