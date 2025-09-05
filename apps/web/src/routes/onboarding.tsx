import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { cn } from "@/lib/utils"
import { zodResolver } from "@hookform/resolvers/zod"
import { createFileRoute, Link } from "@tanstack/react-router"
import { format } from "date-fns"
import { CalendarIcon, MailIcon, PhoneIcon, UserIcon } from "lucide-react"
import { useForm } from "react-hook-form"
import { z } from "zod/v4"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { toast } from "sonner"
import { ScrollArea } from "@/components/ui/scroll-area"

const formSchema = z.object({
  personalInformation: z.object({
    fullName: z.string().min(2),
    email: z.email(),
    phone: z.coerce.number(),
    dob: z.coerce.date(),
    gender: z.enum(["Male", "Female", "Other"]),
    address: z.string(),
    occupation: z.string(),
    emergencyContactName: z.string(),
    emergencyPhoneNumber: z.string(),
  }),
  medicalInfomation: z.object({
    primaryCarePhysician: z.string(),
    insuranceProvider: z.string(),
    insurancePolicyNumber: z.string(),
    allergies: z.string().optional(),
    currentMedications: z.string(),
    familyMedicalHistory: z.string().optional(),
    pastMedicalHistory: z.string(),
  }),
  identification: z.object({
    identificationType: z.string(),
    identificationNumber: z.string(),
  }),
  consentAndPrivacy: z.object({
    consent: z.coerce.boolean(),
    privacy: z.coerce.boolean(),
  }),
})

export const Route = createFileRoute("/onboarding")({
  component: RouteComponent,
})

function RouteComponent() {
  // 1. Define your form.
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      personalInformation: {
        fullName: "",
        email: "",
        phone: undefined,
        dob: undefined,
        gender: "Male",
        address: "",
        occupation: "",
        emergencyContactName: "",
        emergencyPhoneNumber: "",
      },
      medicalInfomation: {
        primaryCarePhysician: "",
        insuranceProvider: "",
        insurancePolicyNumber: "",
        allergies: "",
        currentMedications: "",
        familyMedicalHistory: "",
        pastMedicalHistory: "",
      },
      identification: {
        identificationType: "",
        identificationNumber: "",
      },
      consentAndPrivacy: {
        consent: undefined,
        privacy: undefined,
      },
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
                  <h1 className="text-2xl font-bold">Welcome 👋</h1>
                  <p className="text-sm text-balance text-muted-foreground">Let us know more about yourself</p>
                </div>

                <div className="grid gap-9">
                  <div className="text-3xl font-bold">Personal Information</div>

                  <div className="grid gap-4">
                    <FormField
                      control={form.control}
                      name="personalInformation.fullName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full name</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <UserIcon className="absolute inset-y-2 start-4 size-6 translate-y-0.5 stroke-1 text-muted-foreground" />
                              <Input placeholder="ex: Adam" className="h-11 pl-12" {...field} />
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-2 gap-3">
                      <FormField
                        control={form.control}
                        name="personalInformation.email"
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
                        name="personalInformation.phone"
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

                      <FormField
                        control={form.control}
                        name="personalInformation.dob"
                        render={({ field }) => (
                          <FormItem className="flex flex-col">
                            <FormLabel>Date of birth</FormLabel>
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
                                    {field.value ? format(field.value, "PPP") : <span>Select your birth date</span>}
                                    <CalendarIcon className="ml-auto size-4 opacity-50" />
                                  </Button>
                                </FormControl>
                              </PopoverTrigger>
                              <PopoverContent className="w-full p-0" align="start">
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

                      <FormField
                        control={form.control}
                        name="personalInformation.gender"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Gender</FormLabel>
                            <FormControl>
                              <RadioGroup
                                onValueChange={field.onChange}
                                defaultValue={field.value}
                                className="grid grid-cols-3 gap-3"
                              >
                                <FormItem className="flex h-11 items-center justify-center gap-3 rounded-lg border-2 border-dashed">
                                  <FormControl>
                                    <RadioGroupItem value="Male" />
                                  </FormControl>
                                  <FormLabel className="font-normal">Male</FormLabel>
                                </FormItem>
                                <FormItem className="flex h-11 items-center justify-center gap-3 rounded-lg border-2 border-dashed">
                                  <FormControl>
                                    <RadioGroupItem value="Female" />
                                  </FormControl>
                                  <FormLabel className="font-normal">Female</FormLabel>
                                </FormItem>
                                <FormItem className="flex h-11 items-center justify-center gap-3 rounded-lg border-2 border-dashed">
                                  <FormControl>
                                    <RadioGroupItem value="Other" />
                                  </FormControl>
                                  <FormLabel className="font-normal">Other</FormLabel>
                                </FormItem>
                              </RadioGroup>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="personalInformation.address"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Address</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <MailIcon className="absolute inset-y-2 start-4 size-6 translate-y-0.5 stroke-1 text-muted-foreground" />
                                <Input
                                  placeholder="ex: 14 street, New York, NY - 5101"
                                  className="h-11 pl-12"
                                  {...field}
                                />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="personalInformation.occupation"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Occupation</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <PhoneIcon className="absolute inset-y-2 start-4 size-6 translate-y-0.5 stroke-1 text-muted-foreground" />
                                <Input placeholder="Software Engineer" className="h-11 pl-12" {...field} />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="personalInformation.emergencyContactName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Emergency contact name</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <MailIcon className="absolute inset-y-2 start-4 size-6 translate-y-0.5 stroke-1 text-muted-foreground" />
                                <Input placeholder="Guardian’s name" className="h-11 pl-12" {...field} />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="personalInformation.emergencyPhoneNumber"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Phone number</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <PhoneIcon className="absolute inset-y-2 start-4 size-6 translate-y-0.5 stroke-1 text-muted-foreground" />
                                <Input placeholder="ex: +1 (868) 579-9831" className="h-11 pl-12" {...field} />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                </div>

                <div className="grid gap-9">
                  <div className="text-3xl font-bold">Medical Information</div>

                  <div className="grid gap-4">
                    <FormField
                      control={form.control}
                      name="medicalInfomation.primaryCarePhysician"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Primary care physician</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <UserIcon className="absolute inset-y-2 start-4 size-6 translate-y-0.5 stroke-1 text-muted-foreground" />
                              <Input placeholder="ex: Adam" className="h-11 pl-12" {...field} />
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-2 gap-3">
                      <FormField
                        control={form.control}
                        name="medicalInfomation.insurancePolicyNumber"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Insurance provider</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <MailIcon className="absolute inset-y-2 start-4 size-6 translate-y-0.5 stroke-1 text-muted-foreground" />
                                <Input placeholder="ex: BlueCross" className="h-11 pl-12" {...field} />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="medicalInfomation.insurancePolicyNumber"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Insurance policy number</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <PhoneIcon className="absolute inset-y-2 start-4 size-6 translate-y-0.5 stroke-1 text-muted-foreground" />
                                <Input placeholder="ex: ABC1234567" className="h-11 pl-12" {...field} />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="medicalInfomation.allergies"
                        render={({ field }) => (
                          <FormItem className="flex flex-col">
                            <FormLabel>Allergies (if any)</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <PhoneIcon className="absolute inset-y-2 start-4 size-6 translate-y-0.5 stroke-1 text-muted-foreground" />
                                <Input
                                  placeholder="ex: Peanuts, Penicillin, Pollen"
                                  className="h-11 pl-12"
                                  {...field}
                                />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="medicalInfomation.currentMedications"
                        render={({ field }) => (
                          <FormItem className="flex flex-col">
                            <FormLabel>Current medications</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <PhoneIcon className="absolute inset-y-2 start-4 size-6 translate-y-0.5 stroke-1 text-muted-foreground" />
                                <Input
                                  placeholder="ex: Ibuprofen 200mg, Levothyroxine 50mcg"
                                  className="h-11 pl-12"
                                  {...field}
                                />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="medicalInfomation.familyMedicalHistory"
                        render={({ field }) => (
                          <FormItem className="flex flex-col">
                            <FormLabel>Family medical history (if relevant)</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <PhoneIcon className="absolute inset-y-2 start-4 size-6 translate-y-0.5 stroke-1 text-muted-foreground" />
                                <Input placeholder="ex: Mother had breast cancer" className="h-11 pl-12" {...field} />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="medicalInfomation.currentMedications"
                        render={({ field }) => (
                          <FormItem className="flex flex-col">
                            <FormLabel>Past medical history</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <PhoneIcon className="absolute inset-y-2 start-4 size-6 translate-y-0.5 stroke-1 text-muted-foreground" />
                                <Input
                                  placeholder="ex: Asthma diagnosis in childhood"
                                  className="h-11 pl-12"
                                  {...field}
                                />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                </div>

                <div className="grid gap-9">
                  <div className="text-3xl font-bold">Identification and Verfication</div>

                  <div className="grid gap-4">
                    <FormField
                      control={form.control}
                      name="identification.identificationType"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="w-full data-[size=default]:h-11">
                                <SelectValue placeholder="Select a verified email to display" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="m@example.com">m@example.com</SelectItem>
                              <SelectItem value="m@google.com">m@google.com</SelectItem>
                              <SelectItem value="m@support.com">m@support.com</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="identification.identificationNumber"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel>Past medical history</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <PhoneIcon className="absolute inset-y-2 start-4 size-6 translate-y-0.5 stroke-1 text-muted-foreground" />
                              <Input placeholder="ex 1234567" className="h-11 pl-12" {...field} />
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                <div className="grid gap-9">
                  <div className="text-3xl font-bold">Consent and Privacy</div>

                  <div className="grid gap-4">
                    <FormField
                      control={form.control}
                      name="consentAndPrivacy.consent"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-center gap-2">
                          <FormControl>
                            <Checkbox {...field} value={String(field.value)} />
                          </FormControl>
                          <FormLabel className="text-sm font-normal">
                            I consent to receive treatment for my health condition.
                          </FormLabel>
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="consentAndPrivacy.privacy"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-center gap-2">
                          <FormControl>
                            <Checkbox {...field} value={String(field.value)} />
                          </FormControl>
                          <FormLabel className="text-sm font-normal">
                            I acknowledge that I have reviewed and agree to the privacy policy
                          </FormLabel>
                        </FormItem>
                      )}
                    />
                  </div>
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
        <img src="/assets/images/appointment-img.png" alt="Image" className="absolute inset-0 size-full object-cover" />
      </div>
    </div>
  )
}
