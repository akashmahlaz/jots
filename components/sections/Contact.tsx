"use client"

import { z } from "zod"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"

const Schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  budget: z.string().optional(),
  message: z.string().min(10),
})

export function ContactSection() {
  const [open, setOpen] = useState(false)
  const form = useForm<z.infer<typeof Schema>>({
    resolver: zodResolver(Schema),
    defaultValues: { name: "", email: "", budget: "", message: "" },
  })

  async function onSubmit(values: z.infer<typeof Schema>) {
    // For now, just show a dialog. Could post to /api/contact.
    console.log(values)
    setOpen(true)
    form.reset()
  }

  return (
    <section id="contact" className="container mx-auto px-4 py-16">
      <h2 className="text-2xl font-semibold sm:text-3xl">Tell us about your project</h2>
      <p className="text-muted-foreground">We’ll reply within one business day.</p>

      <div className="mt-6 max-w-2xl">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Your name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="you@company.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="budget"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Budget</FormLabel>
                  <FormControl>
                    <Input placeholder="$5k – $50k" {...field} />
                  </FormControl>
                  <FormDescription>Rough range is fine.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Project details</FormLabel>
                  <FormControl>
                    <Textarea rows={5} placeholder="What are you building?" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-fit">Send</Button>
          </form>
        </Form>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Thanks! We’ll be in touch.</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">We’ve received your message and will respond soon.</p>
        </DialogContent>
      </Dialog>
    </section>
  )
}
