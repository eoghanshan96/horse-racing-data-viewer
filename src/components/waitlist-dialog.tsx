"use client";

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Loader2 } from 'lucide-react';

const waitlistFormSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address." }),
});

type WaitlistFormValues = z.infer<typeof waitlistFormSchema>;

interface WaitlistDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function WaitlistDialog({ open, onOpenChange }: WaitlistDialogProps) {
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<WaitlistFormValues>({
    resolver: zodResolver(waitlistFormSchema),
    defaultValues: {
      email: '',
    },
  });

  useEffect(() => {
    if (!open) {
      setTimeout(() => {
        form.reset();
        setSuccess('');
        setIsLoading(false);
      }, 300);
    }
  }, [open, form]);

  async function onSubmit(data: WaitlistFormValues) {
    setIsLoading(true);
    setSuccess('');
    form.clearErrors();

    console.log(`Submitting email: ${data.email}`);
    await new Promise(resolve => setTimeout(resolve, 1500)); 

    if (data.email === "error@example.com") {
      form.setError("email", { type: "custom", message: "This email is already on the waitlist." });
    } else {
      setSuccess("Thanks for joining! We'll be in touch soon.");
      form.reset();
    }

    setIsLoading(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-white text-gray-900 rounded-2xl p-0 max-w-md data-[state=open]:animate-fade-in-scale">
        <DialogHeader className="p-8 pb-0 text-center">
          <DialogTitle className="text-2xl font-bold text-gray-900">Join the Waitlist</DialogTitle>
          <DialogDescription className="mt-2 text-gray-600">
            Be the first to know when StableM8 goes live.
          </DialogDescription>
        </DialogHeader>
        <div className="p-8 pt-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-2">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <div className="relative">
                      <FormControl>
                        <Input
                          placeholder="you@example.com"
                          {...field}
                          disabled={isLoading || !!success}
                          className="h-12 bg-gray-100 border-2 border-gray-200 text-base text-gray-800 pr-[78px] focus-visible:ring-primary placeholder:text-gray-500"
                        />
                      </FormControl>
                      <Button
                          type="submit"
                          disabled={isLoading || !!success}
                          className="absolute top-1.5 right-1.5 h-9 bg-primary text-primary-foreground hover:bg-primary/90 disabled:bg-gray-400"
                      >
                          {isLoading ? <Loader2 className="animate-spin w-5 h-5" /> : 'Join'}
                      </Button>
                    </div>
                    <FormMessage className="text-red-500" />
                  </FormItem>
                )}
              />
            </form>
          </Form>
          <div className="mt-4 text-center text-sm h-5">
              {success && <p className="text-green-600 font-semibold">{success}</p>}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
