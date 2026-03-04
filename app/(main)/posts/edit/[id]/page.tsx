'use client';

import { use } from 'react';
import BackButton from '@/components/BackButton';
import * as z from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import posts from '@/data/posts';
import { toast } from "sonner"

const formSchema = z.object({
  title: z.string().min(1, { message: 'Title is required' }),

  body: z.string().min(1, { message: 'Body is required' }),

  author: z.string().min(1, { message: 'Author is required' }),

  date: z.string().min(1, { message: 'Date is required' }),
});

interface PostEditPageProps {
  params: Promise<{
    id: string;
  }>;
}

const PostEditPage = ({ params }: PostEditPageProps) => {
  const resolvedParams = use(params);
  const post = posts.find((post) => post.id === resolvedParams.id);

const form = useForm<z.infer<typeof formSchema>>({
  resolver: zodResolver(formSchema),
  defaultValues: {
    title: post?.title || '',
    body: post?.body || '',
    author: post?.author || '',
    date: post?.date || '',
  }
  
})
  
  const handleSubmit = (data: z.infer<typeof formSchema>) => {
    toast.success('Post Updated', {
      description: `The post has been updated successfully by ${post?.author || 'Unknown Author'} on ${post?.date || 'Unknown Date'}.`,
      duration: 3000,
    })
    // Here you would typically send the updated data to your backend API
  
  }

  return (
    <>
      <BackButton text="Back to Posts" link="/posts" />
      <h3 className="text-2xl font-bold mb-4">Edit Post</h3>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs uppercase text-zinc-500 dark:text-white">
                  Title
                </FormLabel>
                <FormControl>
                  <Input
                    className="bg-slate-100 border-0 focus-visible:ring text-black focus-visible:ring-offset-0 dark:text-white dark:bg-slate-500"
                    placeholder="Enter Title"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="body"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs uppercase text-zinc-500 dark:text-white">
                  Body
                </FormLabel>
                <FormControl>
                  <Textarea
                    className="bg-slate-100 border-0 focus-visible:ring text-black focus-visible:ring-offset-0 dark:text-white dark:bg-slate-500"
                    placeholder="Body"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="author"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs uppercase text-zinc-500 dark:text-white">
                  Author
                </FormLabel>
                <FormControl>
                  <Input className='bg-slate-100 border-0 focus-visible:ring text-black focus-visible:ring-offset-0 dark:text-white dark:bg-slate-500' placeholder="Author" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="date"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs uppercase text-zinc-500 dark:text-white">Date</FormLabel>
                <FormControl>
                  <Input className='bg-slate-100 border-0 focus-visible:ring text-black focus-visible:ring-offset-0 dark:text-white dark:bg-slate-500' placeholder="Date" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" className='w-full dark:bg-slate-800 dark:text-white'>Update Post</Button>
        </form>
      </Form>
    </>
  );
};

export default PostEditPage;
