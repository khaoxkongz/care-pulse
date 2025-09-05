import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"
import { zodResolver } from "@hookform/resolvers/zod"
import type { Row } from "@tanstack/react-table"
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
  expectAppointmentDate: z.date(),
})

const cancelFormSchema = z.object({
  reasonforAppointment: z.string(),
})

interface DataTableRowActionsProps<TData> {
  row: Row<TData>
}

export function DataTableRowActions<TData>({}: DataTableRowActionsProps<TData>) {
  // 1. Define your form.
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      doctorId: "",
      reasonforAppointment: "",
      expectAppointmentDate: undefined,
    },
  })

  const cancelForm = useForm<z.infer<typeof cancelFormSchema>>({
    resolver: zodResolver(cancelFormSchema),
    defaultValues: {
      reasonforAppointment: "",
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

  function onCancelSubmit(values: z.infer<typeof cancelFormSchema>) {
    // Do something with the form values.
    // ✅ This will be type-safe and validated.
    toast.info("Thx", {
      description: <pre>{JSON.stringify(values, null, 2)}</pre>,
    })
  }

  return (
    <div className="inline-flex items-center gap-2.5">
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="ghost" className="text-[#24AE7C]">
            <span>Schedule</span>
          </Button>
        </DialogTrigger>
        <DialogContent className="flex flex-col gap-10 border-x-0 border-b-0 border-[#FFFFFF14] bg-[#1A1D21F5] glass-blur">
          <DialogHeader>
            <DialogTitle>Schedule Appointment</DialogTitle>
            <DialogDescription>Please fill in the following details to schedule</DialogDescription>
          </DialogHeader>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="flex h-full flex-1 flex-col justify-between gap-10">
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
                        <PopoverContent className="w-full p-0" align="start">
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
                                      className={cn("ml-auto", doctor.id === field.value ? "opacity-100" : "opacity-0")}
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

                <FormField
                  control={form.control}
                  name="reasonforAppointment"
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
                  name="expectAppointmentDate"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel>Expected appointment date</FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant={"outline"}
                              className={cn("h-11 pl-3 text-left font-normal", !field.value && "text-muted-foreground")}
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
                Schedule appointment
              </Button>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      <Dialog>
        <DialogTrigger asChild>
          <Button variant="ghost">
            <span>Cancel</span>
          </Button>
        </DialogTrigger>
        <DialogContent className="flex flex-col gap-10 border-x-0 border-b-0 border-[#FFFFFF14] bg-[#1A1D21F5] glass-blur">
          <DialogHeader>
            <DialogTitle>Cancel Appointment</DialogTitle>
            <DialogDescription>Are you sure you want to cancel your appointment</DialogDescription>
          </DialogHeader>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="flex h-full flex-1 flex-col justify-between gap-10">
              <FormField
                control={form.control}
                name="reasonforAppointment"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Reason for cancellation</FormLabel>
                    <FormControl>
                      <Textarea placeholder="ex: Urgent meeting came up" className="resize-none" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" variant="destructive" className="h-11 w-full text-foreground">
                Cancel appointment
              </Button>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
