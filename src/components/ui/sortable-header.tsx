import { Button } from "@/components/ui/button";
import { ArrowUpDown, ArrowDownUp } from "lucide-react";
import type { Column } from "@tanstack/react-table";

interface SortableHeaderProps<TData> {
  column: Column<TData, unknown>;
  title: string;
  align?: "left" | "center" | "right";
}

export function SortableHeader<TData>({
  column,
  title,
  align = "left",
}: SortableHeaderProps<TData>) {
  const isSorted = column.getIsSorted(); // "asc" | "desc" | false
  const justify =
    align === "left" ? "start" : align === "right" ? "end" : "center";
  return (
    <Button
      variant="text"
      className={`px-2 w-full text-primary font-semibold justify-${justify}`}
      onClick={() => column.toggleSorting(isSorted === "asc")}
    >
      {title}
      {isSorted === "asc" ? (
        <ArrowUpDown className="ml-2 h-4 w-4" />
      ) : isSorted === "desc" ? (
        <ArrowDownUp className="ml-2 h-4 w-4" />
      ) : (
        <ArrowUpDown className="ml-2 h-4 w-4 opacity-30" />
      )}
    </Button>
  );
}
