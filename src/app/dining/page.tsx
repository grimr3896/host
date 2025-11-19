import Image from "next/image";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { menuItems, diningReviews } from "@/lib/data";
import type { MenuItem, Testimonial } from "@/lib/types";
import { Star } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

function MenuCategory({ items }: { items: MenuItem[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {items.map((item, index) => (
        <Card key={item.id} className="flex flex-row overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 animate-fade-in-up" style={{ animationDelay: `${index * 50}ms` }}>
          <div className="relative w-1/3 min-w-[120px] md:w-1/4">
            <Image
              src={item.image}
              alt={item.name}
              fill
              className="object-cover"
              data-ai-hint={item.imageHint}
            />
          </div>
          <div className="flex flex-col justify-center p-4">
            <h3 className="font-bold font-headline">{item.name}</h3>
            <p className="text-sm text-muted-foreground mt-1 mb-2 line-clamp-2">{item.description}</p>
            <p className="font-semibold text-primary">${item.price.toFixed(2)}</p>
          </div>
        </Card>
      ))}
    </div>
  );
}

function renderStars(rating: number) {
  return (
    <div className="flex items-center">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`h-5 w-5 ${
            i < rating ? "text-primary fill-primary" : "text-muted"
          }`}
        />
      ))}
    </div>
  );
}

export default function DiningPage() {
  const categories = ["Breakfast", "Lunch", "Dinner", "Desserts", "Drinks"];
  const categorizedMenu = categories.map(category => ({
    category,
    items: menuItems.filter(item => item.category === category),
  }));

  return (
    <>
      <section className="bg-card">
        <div className="container mx-auto text-center animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary">Our Culinary Offerings</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Embark on a gastronomic journey with our diverse menu, curated by our expert chefs to delight your palate.
          </p>
        </div>
      </section>

      <section className="container mx-auto">
        <Tabs defaultValue="Breakfast" className="w-full">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 md:grid-cols-5 mb-8">
            {categories.map(category => (
              <TabsTrigger key={category} value={category}>{category}</TabsTrigger>
            ))}
          </TabsList>
          
          {categorizedMenu.map(({ category, items }) => (
            <TabsContent key={category} value={category}>
              <MenuCategory items={items} />
            </TabsContent>
          ))}
        </Tabs>
      </section>
      <section id="reviews" className="bg-card">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-center mb-12 text-primary">From Our Diners</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {diningReviews.map((review, index) => (
              <Card key={index} className="flex flex-col justify-between animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Avatar>
                        <AvatarImage src={review.avatar} alt={review.name} />
                        <AvatarFallback>{review.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <CardTitle className="text-lg font-bold font-body">{review.name}</CardTitle>
                      </div>
                    </div>
                    {renderStars(review.rating)}
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground italic">&quot;{review.comment}&quot;</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
