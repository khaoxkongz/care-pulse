import { columns } from "@/components/columns"
import { Container, ContainerWrapper } from "@/components/container"
import { DataTable } from "@/components/data-table"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { createFileRoute, Link } from "@tanstack/react-router"
import { z } from "zod/v4"

const schema = z.object({
  id: z.string(),
  patient: z.object({
    id: z.string(),
    name: z.string(),
  }),
  date: z.date(),
  status: z.enum(["Pending", "Scheduled", "Cancelled"]).default("Pending"),
  doctor: z.object({
    id: z.string(),
    name: z.string(),
  }),
})

const searchSchema = z.object({
  page: z.coerce.number().default(1),
  limit: z.coerce.number().default(10),
})

export const Route = createFileRoute("/admin")({
  loader: () => ({
    data: [
      {
        id: "1",
        patient: { id: "1", name: "Phoenix Baker" },
        date: new Date("Jan 4, 2022"),
        status: "Scheduled",
        doctor: { id: "1", name: "Dr. Alex Ramirez" },
      },
      {
        id: "2",
        patient: { id: "2", name: "Candice Wu" },
        date: new Date("Jan 2, 2022"),
        status: "Pending",
        doctor: { id: "2", name: "Dr. Michael May" },
      },
      {
        id: "3",
        patient: { id: "3", name: "Lana Steiner" },
        date: new Date("Jan 4, 2022"),
        status: "Cancelled",
        doctor: { id: "3", name: "Dr. Jasmine Lee" },
      },
      {
        id: "4",
        patient: { id: "4", name: "Drew Cano" },
        date: new Date("Jan 8, 2022"),
        status: "Scheduled",
        doctor: { id: "4", name: "Dr. Hardik Sharma" },
      },
      {
        id: "5",
        patient: { id: "5", name: "Natali Craig" },
        date: new Date("Jan 6, 2022"),
        status: "Pending",
        doctor: { id: "5", name: "Dr Alyana Cruz" },
      },
    ] satisfies z.infer<typeof schema>[],
  }),
  validateSearch: searchSchema,
  component: RouteComponent,
})

function RouteComponent() {
  const { data } = Route.useLoaderData()
  const { page, limit } = Route.useSearch()

  const total = data.length
  const safeLimit = Math.max(1, limit) // ป้องกัน division by zero
  const totalPages = total === 0 ? 1 : Math.ceil(total / safeLimit)

  // ถ้าต้องการบังคับ page ให้ไม่เกินขอบเขต
  const currentPage = Math.min(Math.max(1, page), totalPages)

  const start = (currentPage - 1) * safeLimit
  const pagedData = data.slice(start, start + safeLimit)

  return (
    <div className="relative z-10 flex min-h-svh flex-col bg-[#131619]">
      <header className="sticky top-0 z-50 w-full bg-[#0D0F10]">
        <ContainerWrapper>
          <Container className="flex h-(--header-height) items-center justify-between **:data-[slot=separator]:!h-4">
            <Link to="/" className="flex items-center gap-2">
              <img src="/assets/icons/logo-icon.svg" alt="" width={32} height={32} className="size-8" />
              <span className="text-2xl font-bold">CarePulse</span>
            </Link>

            <div className="inline-flex items-center gap-1.5">
              <Avatar>
                <AvatarImage />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>

              <span>John Doe</span>
            </div>
          </Container>
        </ContainerWrapper>
      </header>

      <main className="flex flex-1 flex-col">
        <div className="flex flex-1 flex-col py-10">
          <ContainerWrapper>
            <Container className="flex flex-col gap-10">
              <div className="flex flex-col gap-3">
                <div className="text-4xl font-bold">Welcome, Admin</div>
                <div className="text-muted-foreground">Start day with managing new appointments</div>
              </div>

              <div className="grid auto-rows-[9rem] grid-cols-3 gap-10">
                <Card className="relative overflow-hidden rounded-md border-x-0 border-b-0 border-[#FFFFFF14] glass-fill">
                  <div className="absolute bottom-0 size-6 bg-[#FFD147] blur-3xl" />

                  <CardHeader className="gap-6">
                    <div className="inline-flex items-center gap-3.5">
                      <img src="/assets/icons/appointments.svg" alt="" width={32} height={32} className="size-8" />
                      <CardTitle className="text-3xl">94</CardTitle>
                    </div>
                    <CardDescription>Total number of scheduled appointments</CardDescription>
                  </CardHeader>
                </Card>

                <Card className="relative overflow-hidden rounded-md border-x-0 border-b-0 border-[#FFFFFF14] glass-fill">
                  <div className="absolute bottom-0 size-6 bg-[#FFD147] blur-3xl" />

                  <CardHeader className="gap-6">
                    <div className="inline-flex items-center gap-3.5">
                      <img src="/assets/icons/pending.svg" alt="" width={32} height={32} className="size-8" />
                      <CardTitle className="text-3xl">32</CardTitle>
                    </div>
                    <CardDescription>Total number of pending appointments</CardDescription>
                  </CardHeader>
                </Card>

                <Card className="relative overflow-hidden rounded-md border-x-0 border-b-0 border-[#FFFFFF14] glass-fill">
                  <div className="absolute bottom-0 size-6 bg-[#FFD147] blur-3xl" />

                  <CardHeader className="gap-6">
                    <div className="inline-flex items-center gap-3.5">
                      <img src="/assets/icons/cancelled.svg" alt="" width={32} height={32} className="size-8" />
                      <CardTitle className="text-3xl">56</CardTitle>
                    </div>
                    <CardDescription>Total number of cancelled appointments</CardDescription>
                  </CardHeader>
                </Card>
              </div>

              <DataTable
                columns={columns}
                data={pagedData}
                pagination={{
                  page: currentPage,
                  limit: safeLimit,
                  total,
                  totalPages,
                }}
              />
            </Container>
          </ContainerWrapper>
        </div>
      </main>
    </div>
  )
}
