'use client';
import Image from "next/image";
import Link from 'next/link';
import { useMemo } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { menuItems as staticMenuItems, diningReviews } from "@/lib/data";
import type { MenuItem, Testimonial, FoodReview } from "@/lib/types";
import { Star, MessageSquarePlus } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useCollection, useFirestore } from "@/firebase";
import { collection, query, where } from 'firebase/firestore';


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

function MenuItemCard({ item, averageRating }: { item: MenuItem, averageRating: number | null }) {
    return (
         <Card className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
            <div className="relative w-full h-48">
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover"
                data-ai-hint={item.imageHint}
              />
            </div>
            <div className="flex flex-col justify-between flex-grow p-4">
              <div>
                <h3 className="font-bold font-headline">{item.name}</h3>
                <p className="text-sm text-muted-foreground mt-1 mb-2 line-clamp-2">{item.description}</p>
                 <div className="flex items-center gap-2 mb-2">
                    {averageRating !== null ? (
                        <>
                            {renderStars(averageRating)}
                            <span className="text-xs text-muted-foreground">({averageRating.toFixed(1)})</span>
                        </>
                    ) : (
                       <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="h-5 w-5 text-muted" />
                          ))}
                          <span className="text-xs text-muted-foreground ml-2">(No reviews)</span>
                        </div>
                    )}
                </div>
              </div>
              <div className="flex items-center justify-between mt-4">
                <p className="font-semibold text-primary text-lg">${item.price.toFixed(2)}</p>
                <Button asChild variant="outline" size="sm">
                  <Link href={`/dining/review/${item.id}`}>
                    <MessageSquarePlus className="mr-2 h-4 w-4" />
                    Review
                  </Link>
                </Button>
              </div>
            </div>
        </Card>
    )
}

function MenuCategory({ items, reviews }: { items: MenuItem[], reviews: FoodReview[] }) {
  const averageRatings = useMemo(() => {
    const ratingsMap = new Map<string, { total: number, count: number }>();
    reviews.forEach(review => {
      if (!ratingsMap.has(review.menuItemId)) {
        ratingsMap.set(review.menuItemId, { total: 0, count: 0 });
      }
      const current = ratingsMap.get(review.menuItemId)!;
      current.total += review.rating;
      current.count += 1;
    });

    const averages = new Map<string, number>();
    ratingsMap.forEach((value, key) => {
      averages.set(key, value.total / value.count);
    });
    return averages;
  }, [reviews]);
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {items.map((item, index) => (
        <div key={item.id} className="animate-fade-in-up" style={{ animationDelay: `${index * 50}ms` }}>
          <MenuItemCard item={item} averageRating={averageRatings.get(item.id) ?? null}/>
        </div>
      ))}
    </div>
  );
}

export default function DiningPage() {
  const firestore = useFirestore();
  const reviewsRef = useMemo(() => collection(firestore, 'menuItems'), [firestore]);
  
  // This is not ideal, fetching all reviews for all menu items.
  // For a real app, you would paginate or fetch reviews per category.
  // But for this demo, we can fetch all foodReviews subcollections.
  // This is a limitation, as Firestore queries for subcollections require knowing the parent doc ID.
  // A better structure might be a root-level 'reviews' collection.
  // Given the current structure, we'll fetch reviews for a few items as a demonstration.
  const allReviewsQuery = useMemo(() => query(collection(firestore, 'menuItems/d1/foodReviews')), [firestore]);
  const { data: allReviews, isLoading } = useCollection<FoodReview>(allReviewsQuery);
  
  const categories = ["Breakfast", "Lunch", "Dinner", "Desserts", "Drinks"];
  const categorizedMenu = categories.map(category => ({
    category,
    items: staticMenuItems.filter(item => item.category === category),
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
              <MenuCategory items={items} reviews={allReviews || []} />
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
