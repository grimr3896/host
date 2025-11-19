'use client';
import { useParams } from 'next/navigation';
import { useState, useMemo } from 'react';
import Image from 'next/image';
import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useFirestore, useUser, addDocumentNonBlocking, useCollection, useMemoFirebase } from '@/firebase';
import { collection, serverTimestamp, query, where, orderBy } from 'firebase/firestore';
import { getStorage, ref, uploadString, getDownloadURL } from 'firebase/storage';
import { menuItems } from '@/lib/data';
import type { FoodReview } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Star } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { formatDistanceToNow } from 'date-fns';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Link from 'next/link';

const reviewSchema = z.object({
  reviewerName: z.string().min(2, 'Name is required.'),
  rating: z.number().min(1, 'Please select a rating.').max(5),
  reviewText: z.string().min(10, 'Review must be at least 10 characters.'),
  photo: z.any().optional(),
});

function StarRatingInput({ field }: { field: any }) {
  const [hover, setHover] = useState(0);
  return (
    <div className="flex items-center gap-1">
      {[...Array(5)].map((_, index) => {
        const ratingValue = index + 1;
        return (
          <button
            type="button"
            key={ratingValue}
            onClick={() => field.onChange(ratingValue)}
            onMouseEnter={() => setHover(ratingValue)}
            onMouseLeave={() => setHover(0)}
            className="focus:outline-none"
          >
            <Star
              className={`h-8 w-8 cursor-pointer transition-colors ${
                ratingValue <= (hover || field.value)
                  ? 'text-primary fill-primary'
                  : 'text-muted-foreground'
              }`}
            />
          </button>
        );
      })}
    </div>
  );
}

function ReviewCard({ review }: { review: FoodReview }) {
    return (
        <Card className="animate-fade-in-up">
            <CardHeader>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Avatar>
                            <AvatarFallback>{review.reviewerName.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <CardTitle className="text-lg font-bold font-body">{review.reviewerName}</CardTitle>
                            <CardDescription>
                                {review.createdAt ? formatDistanceToNow(review.createdAt.toDate(), { addSuffix: true }) : 'Just now'}
                            </CardDescription>
                        </div>
                    </div>
                    <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                            <Star key={i} className={`h-5 w-5 ${i < review.rating ? 'text-primary fill-primary' : 'text-muted'}`} />
                        ))}
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground mb-4">{review.reviewText}</p>
                {review.photoUrl && (
                    <div className="relative h-48 w-full mt-4 rounded-lg overflow-hidden">
                        <Image src={review.photoUrl} alt="Review photo" fill className="object-cover"/>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}

export default function ReviewPage() {
  const params = useParams();
  const menuItemId = params.menuItemId as string;
  const menuItem = menuItems.find(item => item.id === menuItemId);

  const { toast } = useToast();
  const firestore = useFirestore();
  const { user } = useUser();
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);

  const reviewsRef = useMemoFirebase(() => collection(firestore, `menuItems/${menuItemId}/foodReviews`), [firestore, menuItemId]);
  const reviewsQuery = useMemoFirebase(() => query(reviewsRef, orderBy('createdAt', 'desc')), [reviewsRef]);
  const { data: reviews, isLoading: isLoadingReviews } = useCollection<FoodReview>(reviewsQuery);

  const form = useForm<z.infer<typeof reviewSchema>>({
    resolver: zodResolver(reviewSchema),
    defaultValues: { reviewerName: '', rating: 0, reviewText: '' },
  });

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
        form.setValue('photo', reader.result);
      };
      reader.readAsDataURL(file);
    }
  };
  
  const uploadPhoto = async (photoDataUrl: string): Promise<string> => {
      const storage = getStorage();
      const storageRef = ref(storage, `reviews/${menuItemId}/${Date.now()}`);
      const snapshot = await uploadString(storageRef, photoDataUrl, 'data_url');
      return await getDownloadURL(snapshot.ref);
  }

  const onSubmit = async (values: z.infer<typeof reviewSchema>) => {
    if (!user) {
      toast({ variant: 'destructive', title: 'Authentication Required', description: 'You must be signed in to leave a review.' });
      return;
    }

    let photoUrl: string | undefined = undefined;
    if (values.photo) {
        try {
            photoUrl = await uploadPhoto(values.photo);
        } catch(e) {
            toast({ variant: 'destructive', title: 'Photo Upload Failed', description: 'Could not upload your photo. Please try again.' });
            return;
        }
    }

    const newReview: Omit<FoodReview, 'id' | 'createdAt'> & { createdAt: any } = {
      menuItemId: menuItemId,
      reviewerName: values.reviewerName,
      rating: values.rating,
      reviewText: values.reviewText,
      createdAt: serverTimestamp(),
      ...(photoUrl && { photoUrl }),
    };

    addDocumentNonBlocking(reviewsRef, newReview);

    toast({ title: 'Review Submitted!', description: 'Thank you for your feedback.' });
    form.reset();
    setPhotoPreview(null);
  };

  if (!menuItem) {
    return (
        <section className="container mx-auto text-center py-24">
            <h1 className="text-4xl font-bold">Menu Item Not Found</h1>
            <p className="text-muted-foreground mt-4">We couldn't find the item you're looking for.</p>
            <Button asChild className="mt-8">
                <Link href="/dining">Back to Menu</Link>
            </Button>
        </section>
    );
  }

  return (
    <>
      <section className="bg-card">
        <div className="container mx-auto text-center animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary">Leave a Review</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Share your thoughts on the <span className="font-bold">{menuItem.name}</span>.
          </p>
        </div>
      </section>

      <section className="container mx-auto">
        <div className="grid md:grid-cols-3 gap-12">
          <div className="md:col-span-1 space-y-8">
             <Card>
                <CardHeader className="p-0">
                    <div className="relative h-48 w-full">
                        <Image src={menuItem.image} alt={menuItem.name} fill className="object-cover rounded-t-lg" data-ai-hint={menuItem.imageHint}/>
                    </div>
                </CardHeader>
                <CardContent className="p-6">
                    <h2 className="text-2xl font-bold font-headline">{menuItem.name}</h2>
                    <p className="text-muted-foreground mt-2">{menuItem.description}</p>
                    <p className="text-primary font-bold text-lg mt-4">${menuItem.price.toFixed(2)}</p>
                </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Write Your Review</CardTitle>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                     <FormField
                      control={form.control}
                      name="reviewerName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Your Name</FormLabel>
                          <FormControl><Input placeholder="Jane Doe" {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="rating"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Your Rating</FormLabel>
                          <FormControl><StarRatingInput field={field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                     <FormField
                      control={form.control}
                      name="reviewText"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Your Review</FormLabel>
                          <FormControl><Textarea placeholder="It was delicious..." {...field} className="min-h-[120px]"/></FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormItem>
                        <FormLabel>Add a Photo (Optional)</FormLabel>
                        <FormControl><Input type="file" accept="image/*" onChange={handlePhotoChange} /></FormControl>
                        {photoPreview && <Image src={photoPreview} alt="Photo preview" width={100} height={100} className="rounded-md mt-2 object-cover"/>}
                    </FormItem>

                    <Button type="submit" disabled={form.formState.isSubmitting || !user} size="lg">
                      {form.formState.isSubmitting ? 'Submitting...' : 'Submit Review'}
                    </Button>
                     {!user && <p className="text-xs text-muted-foreground mt-2">Please sign in to submit a review.</p>}
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>
          <div className="md:col-span-2 space-y-6">
            <h2 className="text-2xl font-headline font-bold">Reviews for {menuItem.name}</h2>
            {isLoadingReviews && <p>Loading reviews...</p>}
            {reviews && reviews.length > 0 ? (
                reviews.map(review => <ReviewCard key={review.id} review={review} />)
            ) : (
                !isLoadingReviews && <p className="text-muted-foreground">No reviews yet for this item. Be the first to leave one!</p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
