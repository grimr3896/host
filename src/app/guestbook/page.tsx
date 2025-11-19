'use client';

import { useCollection, useFirestore, useUser, addDocumentNonBlocking, useMemoFirebase } from '@/firebase';
import { collection, serverTimestamp, query, orderBy } from 'firebase/firestore';
import type { ExperienceComment } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useToast } from '@/hooks/use-toast';
import { formatDistanceToNow } from 'date-fns';
import { useMemo } from 'react';

const experienceCommentSchema = z.object({
    commenterName: z.string().min(2, 'Name is required.'),
    commentText: z.string().min(10, 'Comment must be at least 10 characters.'),
});

function CommentCard({ comment }: { comment: ExperienceComment }) {
    return (
        <Card className="animate-fade-in-up">
            <CardHeader className="flex flex-row items-start gap-4">
                 <Avatar>
                    <AvatarFallback>{comment.commenterName.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                    <CardTitle className="font-bold font-body">{comment.commenterName}</CardTitle>
                    <CardDescription>
                        {comment.createdAt ? formatDistanceToNow(comment.createdAt.toDate(), { addSuffix: true }) : 'Just now'}
                    </CardDescription>
                </div>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">{comment.commentText}</p>
            </CardContent>
        </Card>
    );
}

export default function GuestbookPage() {
    const firestore = useFirestore();
    const { user } = useUser();
    const { toast } = useToast();

    const commentsRef = useMemoFirebase(() => collection(firestore, 'experienceComments'), [firestore]);
    const commentsQuery = useMemoFirebase(() => query(commentsRef, orderBy('createdAt', 'desc')), [commentsRef]);
    
    const { data: comments, isLoading } = useCollection<ExperienceComment>(commentsQuery);

    const form = useForm<z.infer<typeof experienceCommentSchema>>({
        resolver: zodResolver(experienceCommentSchema),
        defaultValues: { commenterName: '', commentText: '' },
    });

    const onSubmit = (values: z.infer<typeof experienceCommentSchema>) => {
        if (!user) {
            toast({
                variant: 'destructive',
                title: 'Authentication Required',
                description: 'You must be signed in to leave a comment.',
            });
            return;
        }

        const newComment: Omit<ExperienceComment, 'id' | 'createdAt'> & { createdAt: any } = {
            ...values,
            createdAt: serverTimestamp(),
        };

        addDocumentNonBlocking(commentsRef, newComment);

        toast({
            title: 'Comment Submitted!',
            description: 'Thank you for your feedback.',
        });
        form.reset();
    };

    return (
        <>
            <section className="bg-card">
                <div className="container mx-auto text-center animate-fade-in-up">
                    <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary">Guestbook</h1>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                        Share your experience with us and read what others have to say.
                    </p>
                </div>
            </section>

            <section className="container mx-auto">
                <div className="grid md:grid-cols-3 gap-12">
                    <div className="md:col-span-1 space-y-8">
                        <Card>
                            <CardHeader>
                                <CardTitle>Leave a Comment</CardTitle>
                                <CardDescription>We'd love to hear about your general experience.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Form {...form}>
                                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                                        <FormField
                                            control={form.control}
                                            name="commenterName"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Your Name</FormLabel>
                                                    <FormControl>
                                                        <Input placeholder="John Doe" {...field} />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                        <FormField
                                            control={form.control}
                                            name="commentText"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Your Comment</FormLabel>
                                                    <FormControl>
                                                        <Textarea placeholder="It was a wonderful stay..." {...field} className="min-h-[120px]"/>
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                        <Button type="submit" disabled={form.formState.isSubmitting || !user}>
                                            {form.formState.isSubmitting ? 'Submitting...' : 'Submit Comment'}
                                        </Button>
                                        {!user && <p className="text-xs text-muted-foreground mt-2">Please sign in to submit a comment.</p>}
                                    </form>
                                </Form>
                            </CardContent>
                        </Card>
                    </div>
                    <div className="md:col-span-2 space-y-6">
                        <h2 className="text-2xl font-headline font-bold">Recent Comments</h2>
                        {isLoading && <p>Loading comments...</p>}
                        {comments && comments.length > 0 ? (
                            comments.map(comment => <CommentCard key={comment.id} comment={comment} />)
                        ) : (
                           !isLoading && <p>No comments yet. Be the first to leave one!</p>
                        )}
                    </div>
                </div>
            </section>
        </>
    );
}
