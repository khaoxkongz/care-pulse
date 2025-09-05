import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"
import { zodResolver } from "@hookform/resolvers/zod"
import { createFileRoute, Link } from "@tanstack/react-router"
import { format } from "date-fns"
import { CalendarIcon, CheckIcon, ChevronsUpDownIcon, SearchIcon } from "lucide-react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import { z } from "zod/v4"

const doctors = [
  { id: "DCT-00001", name: "Dr. Sarah Safari" },
  { id: "DCT-00002", name: "Dr. Ava Williams" },
  { id: "DCT-00003", name: "Dr. Adam Smith" },
] as const

const formSchema = z.object({
  doctorId: z.string(),
  reasonforAppointment: z.string(),
  additionalNote: z.string().optional(),
  expectAppointmentDate: z.date(),
})

export const Route = createFileRoute("/appointments")({
  component: RouteComponent,
})

function RouteComponent() {
  // 1. Define your form.
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      doctorId: "",
      reasonforAppointment: "",
      additionalNote: "",
      expectAppointmentDate: undefined,
    },
  })

  // 2. Define a submit handler.
  function onSubmit(values: z.infer<typeof formSchema>) {
    // Do something with the form values.
    // ✅ This will be type-safe and validated.
    toast.info("Thx", {
      description: <pre>{JSON.stringify(values, null, 2)}</pre>,
    })
  }

  return (
    <div className="grid min-h-svh overflow-hidden lg:grid-cols-3">
      <ScrollArea className="h-screen p-6 md:col-span-2 md:p-10">
        <div className="flex items-center justify-center">
          <div className="relative w-full max-w-2xl space-y-16">
            <div className="sticky top-0 z-50 flex justify-center gap-2 bg-background py-4 md:justify-start">
              <Link to="/" className="flex items-center gap-2">
                <img src="/assets/icons/logo-icon.svg" alt="" width={32} height={32} className="size-8" />
                <span className="text-2xl font-bold">CarePulse</span>
              </Link>
            </div>

            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="flex h-full flex-1 flex-col justify-between gap-16"
              >
                <div className="flex flex-col gap-2">
                  <h1 className="text-2xl font-bold">Hey there 👋</h1>
                  <p className="text-sm text-balance text-muted-foreground">Request a new appointment in 10 seconds</p>
                </div>

                <div className="grid gap-9">
                  <FormField
                    control={form.control}
                    name="doctorId"
                    render={({ field }) => (
                      <FormItem className="flex flex-col">
                        <FormLabel>Doctor</FormLabel>
                        <Popover>
                          <PopoverTrigger asChild>
                            <FormControl>
                              <Button
                                variant="outline"
                                role="combobox"
                                className={cn(
                                  "relative h-11 justify-between py-2",
                                  !field.value && "text-muted-foreground"
                                )}
                              >
                                <SearchIcon className="absolute inset-y-4 start-4 -translate-y-0.5" />
                                <>
                                  {field.value ? (
                                    <div
                                      className={cn(
                                        "ml-9 px-3 py-1",
                                        "inline-flex w-fit items-center gap-1.5 rounded-sm",
                                        "border border-muted-foreground/30",
                                        "bg-linear-to-br from-input to-transparent"
                                      )}
                                    >
                                      <Avatar className="size-6">
                                        <AvatarImage />
                                        <AvatarFallback>CN</AvatarFallback>
                                      </Avatar>
                                      <span>{doctors.find((doctor) => doctor.id === field.value)?.name}</span>
                                    </div>
                                  ) : (
                                    <span className="pl-9">Select doctor</span>
                                  )}
                                </>
                                <ChevronsUpDownIcon className="opacity-50" />
                              </Button>
                            </FormControl>
                          </PopoverTrigger>
                          <PopoverContent className="w-2xl p-0">
                            <Command className="*:data-[slot=command-input-wrapper]:h-12">
                              <CommandInput placeholder="Search doctor..." />
                              <CommandList>
                                <CommandEmpty>No doctors found.</CommandEmpty>
                                <CommandGroup>
                                  {doctors.map((doctor) => (
                                    <CommandItem
                                      key={doctor.id}
                                      value={doctor.name}
                                      className="h-16"
                                      onSelect={() => {
                                        form.setValue("doctorId", doctor.id)
                                      }}
                                    >
                                      <Avatar className="size-12">
                                        <AvatarImage />
                                        <AvatarFallback>CN</AvatarFallback>
                                      </Avatar>
                                      <span>{doctor.name}</span>
                                      <CheckIcon
                                        className={cn(
                                          "ml-auto",
                                          doctor.id === field.value ? "opacity-100" : "opacity-0"
                                        )}
                                      />
                                    </CommandItem>
                                  ))}
                                </CommandGroup>
                              </CommandList>
                            </Command>
                          </PopoverContent>
                        </Popover>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-2 gap-3">
                    <FormField
                      control={form.control}
                      name="additionalNote"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Reason for appointment</FormLabel>
                          <FormControl>
                            <Textarea placeholder="ex: Annual montly check-up" className="resize-none" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="additionalNote"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Additional comments/notes</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="ex: Prefer afternoon appointments, if possible"
                              className="resize-none"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="expectAppointmentDate"
                    render={({ field }) => (
                      <FormItem className="flex flex-col">
                        <FormLabel>Expected appointment date</FormLabel>
                        <Popover>
                          <PopoverTrigger asChild>
                            <FormControl>
                              <Button
                                variant={"outline"}
                                className={cn(
                                  "h-11 pl-3 text-left font-normal",
                                  !field.value && "text-muted-foreground"
                                )}
                              >
                                {field.value ? format(field.value, "PPP") : <span>Select your appointment date</span>}
                                <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                              </Button>
                            </FormControl>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                              mode="single"
                              selected={field.value}
                              onSelect={field.onChange}
                              disabled={(date) => date > new Date() || date < new Date("1900-01-01")}
                              captionLayout="dropdown"
                            />
                          </PopoverContent>
                        </Popover>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <Button type="submit" className="h-11 w-full text-foreground">
                  Submit and continue
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </ScrollArea>

      <div className="relative hidden overflow-hidden rounded-xl bg-muted lg:block">
        <img src="/assets/images/register-img.png" alt="Image" className="absolute inset-0 size-full object-cover" />
      </div>
    </div>
  )
}
