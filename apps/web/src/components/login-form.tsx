import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@/components/ui/input-otp"
import { cn } from "@/lib/utils"
import { zodResolver } from "@hookform/resolvers/zod"
import { Link } from "@tanstack/react-router"
import { REGEXP_ONLY_DIGITS_AND_CHARS } from "input-otp"
import { MailIcon, PhoneIcon, UserIcon } from "lucide-react"
import * as React from "react"
import { useForm } from "react-hook-form"
import { z } from "zod/v4"

const formSchema = z.object({
  fullName: z.string().min(2),
  email: z.email(),
  phone: z.coerce.number(),
})

function LoginForm({ className, ...props }: React.ComponentProps<"form">) {
  const [open, setOpen] = React.useState(false)

  // 1. Define your form.
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: undefined,
    },
  })

  // 2. Define a submit handler.
  function onSubmit(values: z.infer<typeof formSchema>) {
    // Do something with the form values.
    // ✅ This will be type-safe and validated.
    setOpen(true)
  }

  return (
    <>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className={cn("flex h-full flex-1 flex-col justify-between gap-16", className)}
          {...props}
        >
          <div className="flex justify-center gap-2 md:justify-start">
            <Link to="/" className="flex items-center gap-2">
              <img src="/assets/icons/logo-icon.svg" alt="" width={32} height={32} className="size-8" />
              <span className="text-2xl font-bold">CarePulse</span>
            </Link>
          </div>

          <div className="flex flex-col gap-2">
            <h1 className="text-2xl font-bold">Hi there, ....</h1>
            <p className="text-sm text-balance text-muted-foreground">Get Started with Appointments.</p>
          </div>

          <div className="grid gap-12">
            <div className="grid gap-6">
              <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full name</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <UserIcon className="absolute inset-y-2 start-4 size-6 translate-y-0.5 stroke-1 text-muted-foreground" />
                        <Input placeholder="m@example.com" className="h-11 pl-12" {...field} />
                      </div>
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
                    <FormLabel>Email address</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <MailIcon className="absolute inset-y-2 start-4 size-6 translate-y-0.5 stroke-1 text-muted-foreground" />
                        <Input type="email" placeholder="m@example.com" className="h-11 pl-12" {...field} />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone number</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <PhoneIcon className="absolute inset-y-2 start-4 size-6 translate-y-0.5 stroke-1 text-muted-foreground" />
                        <Input type="tel" placeholder="+00 0342 0453 34" className="h-11 pl-12" {...field} />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <Button type="submit" className="h-11 w-full text-foreground">
              Get Started
            </Button>
          </div>

          <div className="text-muted-foreground">@carepulse copyright</div>
        </form>
      </Form>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Verify OTP</DialogTitle>
            <DialogDescription>Please enter the OTP sent to your registered mobile number.</DialogDescription>
          </DialogHeader>

          <div>
            <InputOTP maxLength={6} pattern={REGEXP_ONLY_DIGITS_AND_CHARS}>
              <InputOTPGroup>
                <InputOTPSlot index={0} />
                <InputOTPSlot index={1} />
                <InputOTPSlot index={2} />
              </InputOTPGroup>
              <InputOTPSeparator />
              <InputOTPGroup>
                <InputOTPSlot index={3} />
                <InputOTPSlot index={4} />
                <InputOTPSlot index={5} />
              </InputOTPGroup>
            </InputOTP>
          </div>

          <DialogFooter>
            <Button className="h-12 w-full text-foreground">Verify</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}

export { LoginForm }
