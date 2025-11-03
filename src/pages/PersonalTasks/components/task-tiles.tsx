import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import dayjs from "dayjs";
import type { Task } from "@/types";

interface TilesProps {
  tasks: Task[];
  columns?: number;
  pageSize?: number;
  className?: string;
}

export function Tiles({
  tasks,
  columns = 3,
  pageSize = 12,
  className,
}: TilesProps) {
  const [page, setPage] = useState(0);

  const totalPages = Math.ceil(tasks.length / pageSize);
  const paginatedTasks = tasks.slice(page * pageSize, (page + 1) * pageSize);

  return (
    <div className="space-y-4">
      {/* Grid of tiles */}
      <div
        className={`grid gap-4 ${className}`}
        style={{
          gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
        }}
      >
        {paginatedTasks.map((task) => (
          <div
            key={task.id}
            className="rounded-xl border p-4 shadow-sm bg-card hover:shadow-md transition-shadow"
          >
            <div className="space-y-2">
              {/* Header */}
              <div className="font-medium flex flex-row justify-between items-start gap-2">
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <span className="truncate overflow-hidden whitespace-nowrap max-w-[160px] cursor-pointer">
                        {task.name}
                      </span>
                    </TooltipTrigger>
                    <TooltipContent side="bottom">
                      <p>{task.name}</p>
                    </TooltipContent>
                  </Tooltip>

                  <Badge
                    variant={
                      task.priority === "high"
                        ? "destructive"
                        : task.priority === "medium"
                        ? "warning"
                        : "outline"
                    }
                    className="capitalize text-xs py-0 shrink-0"
                  >
                    {task.priority}
                  </Badge>
                </TooltipProvider>
              </div>

              {/* Description */}
              <p className="text-xs text-muted-foreground line-clamp-2">
                {task.description}
              </p>

              {/* Footer */}
              <div className="flex flex-row justify-between items-center text-xs text-muted-foreground">
                <p>
                  {dayjs(task.startDate).format("MM/DD/YYYY")} –{" "}
                  {dayjs(task.endDate).format("MM/DD/YYYY")}
                </p>
                <p>{task.allocatedTime} mins</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-between items-center">
          <p className="w-full text-sm text-foreground">
            Showing {page * pageSize + 1}–
            {Math.min((page + 1) * pageSize, tasks.length)} of {tasks.length}
          </p>

          <Pagination className="mx-0 justify-end">
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  onClick={() => setPage((p) => Math.max(p - 1, 0))}
                  className={page === 0 ? "pointer-events-none opacity-50" : ""}
                />
              </PaginationItem>
              {Array.from({ length: totalPages }, (_, i) => (
                <PaginationItem key={i}>
                  <button
                    onClick={() => setPage(i)}
                    className={`px-3 py-1 rounded-md ${
                      page === i
                        ? "bg-primary text-primary-foreground"
                        : "hover:bg-muted"
                    }`}
                  >
                    {i + 1}
                  </button>
                </PaginationItem>
              ))}
              <PaginationItem>
                <PaginationNext
                  onClick={() =>
                    setPage((p) => Math.min(p + 1, totalPages - 1))
                  }
                  className={
                    page === totalPages - 1
                      ? "pointer-events-none opacity-50"
                      : ""
                  }
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      )}
    </div>
  );
}
