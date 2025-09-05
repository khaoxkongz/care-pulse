import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { cn } from "@/lib/utils"
import type { ColumnDef } from "@tanstack/react-table"
import { format } from "date-fns"
import { z } from "zod/v4"
import { DataTableColumnHeader } from "./data-table-column-header"
import { DataTableRowActions } from "./data-table-row-actions"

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

export const columns: ColumnDef<z.infer<typeof schema>>[] = [
  {
    accessorKey: "patient",
    header: "Patient",
    cell: ({ row }) => (
      <div className="flex items-center gap-1.5">
        <Avatar className="size-10">
          <AvatarImage />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>

        <div className="font-semibold">{row.original.patient.name}</div>
      </div>
    ),
  },
  {
    accessorKey: "date",
    header: "Date",
    cell: ({ row }) => <p>{format(row.original.date, "MMM dd, yyyy")}</p>,
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => (
      <Badge
        className={cn(
          "border-none bg-emerald-700/30 text-emerald-500 capitalize",
          row.original.status === "Pending" ? "bg-sky-700/30 text-sky-500 capitalize" : "",
          row.original.status === "Cancelled" ? "bg-destructive/30 text-destructive capitalize" : ""
        )}
      >
        {row.original.status}
      </Badge>
    ),
  },
  {
    accessorKey: "doctor",
    header: "Doctor",
    cell: ({ row }) => (
      <div className="flex items-center gap-1.5">
        <Avatar className="size-10">
          <AvatarImage />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>

        <div className="font-semibold">{row.original.doctor.name}</div>
      </div>
    ),
  },
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => <DataTableRowActions row={row} />,
  },
]
