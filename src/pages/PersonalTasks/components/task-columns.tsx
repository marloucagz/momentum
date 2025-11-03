import type { ColumnDef } from "@tanstack/react-table";
import dayjs from "dayjs";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";
import { SortableHeader } from "@/components/ui/sortable-header";
import type { Task, TaskStatus } from "@/types/index";

type Align = "left" | "center" | "right";

export type ExtendedColumnDef<TData, TValue = unknown> = ColumnDef<
  TData,
  TValue
> & {
  align?: Align;
  rowClassName?: string;
  showBorder?: boolean;
};

export const taskColumns = (
  onStatusChange: (taskId: string, newStatus: TaskStatus) => void
): ExtendedColumnDef<Task>[] => [
  {
    accessorKey: "name",
    align: "left",
    showBorder: true,
    rowClassName: "",
    header: ({ column }) => (
      <SortableHeader align="left" column={column} title="Name" />
    ),
  },
  {
    accessorKey: "description",
    align: "left",
    showBorder: true,

    rowClassName: "",
    header: ({ column }) => (
      <SortableHeader align="left" column={column} title="Description" />
    ),
  },
  {
    accessorKey: "startDate",
    align: "center",
    rowClassName: "",
    showBorder: true,

    header: ({ column }) => (
      <SortableHeader column={column} title="Start Date" align="center" />
    ),
    cell: ({ getValue }) => (
      <div className="text-center">
        {dayjs(getValue<Date>()).format("MM/DD/YYYY")}
      </div>
    ),
  },
  {
    accessorKey: "endDate",
    align: "center",
    rowClassName: "",
    showBorder: true,

    header: ({ column }) => (
      <SortableHeader column={column} title="End Date" align="center" />
    ),
    cell: ({ getValue }) => (
      <div className="text-center">
        {dayjs(getValue<Date>()).format("MM/DD/YYYY")}
      </div>
    ),
  },
  {
    accessorKey: "allocatedTime",
    align: "right",
    rowClassName: "",
    showBorder: true,

    header: ({ column }) => (
      <SortableHeader column={column} title="Allocated" align="right" />
    ),
    cell: ({ getValue }) => (
      <div className="text-right">{getValue<number>()} min</div>
    ),
  },
  {
    accessorKey: "priority",
    align: "center",
    rowClassName: "",
    showBorder: true,
    header: ({ column }) => (
      <SortableHeader column={column} title="Priority" align="center" />
    ),
    cell: ({ getValue }) => {
      const value = getValue<string>();
      return (
        <div className="text-center">
          <Badge
            variant={
              value === "HIGH"
                ? "destructive"
                : value === "MEDIUM"
                ? "warning"
                : "outline"
            }
            className="capitalize"
          >
            {value}
          </Badge>
        </div>
      );
    },
  },
  {
    accessorKey: "status",
    align: "center",
    rowClassName: "p-0",
    showBorder: false,
    header: ({ column }) => (
      <SortableHeader column={column} title="Status" align="center" />
    ),
    cell: ({ row, getValue }) => {
      const value = getValue<string>();
      const statusStyles: Record<string, string> = {
        PENDING: "bg-gray-200/40 text-gray-800",
        IN_PROGRESS: "bg-warning/40 text-warning",
        COMPLETED: "bg-success/40 text-success",
        CANCELLED: "bg-destructive/40 text-destructive",
      };

      return (
        <div className="w-full">
          <Select
            defaultValue={value}
            onValueChange={(value: TaskStatus) => {
              const rowValue = row.original;
              onStatusChange(rowValue.id, value);
            }}
          >
            <SelectTrigger
              className={`w-full capitalize border-none rounded-none ${
                statusStyles[value] || "bg-gray-100"
              }`}
            >
              <SelectValue placeholder="Select status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="PENDING" className="capitalize">
                Pending
              </SelectItem>
              <SelectItem value="IN_PROGRESS" className="capitalize">
                In-Progress
              </SelectItem>
              <SelectItem value="COMPLETED" className="capitalize">
                Completed
              </SelectItem>
              <SelectItem value="CANCELLED" className="capitalize">
                Cancelled
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      );
    },
  },
];
