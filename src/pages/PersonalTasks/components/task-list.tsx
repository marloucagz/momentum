import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Kanban, LayoutGrid, PlusCircle, Table2 } from "lucide-react";
import { DataTable } from "@/components/ui/data-table";
import { taskColumns } from "./task-columns";
import type {
  TaskListProps,
  ListType,
  ListTypeProps,
  ListProps,
} from "@/types/index";

import { useState } from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { KanbanBoard } from "@/components/ui/kanban-board";
import { Badge } from "@/components/ui/badge";
import dayjs from "dayjs";
import { Tiles } from "./task-tiles";
import { TaskCalendar } from "@/pages/PersonalTasks/components/calendar";
import { CreateTask } from "./create-task";

const TaskList: React.FC<TaskListProps> = ({
  tasks,
  selectedTask,
  onSelectTask,
  onChangeStatus,
}) => {
  const [listType, setListType] = useState<ListType>("table");
  const [open, setOpen] = useState<boolean>(false);
  const listTypes: ListTypeProps[] = [
    {
      listType: "table",
      icon: Table2,
    },
    {
      listType: "tile",
      icon: LayoutGrid,
    },
    {
      listType: "kanban",
      icon: Kanban,
    },
    {
      listType: "calendar",
      icon: Calendar,
    },
  ];

  return (
    <Card className={`${selectedTask ? "w-3/4" : "w-full"} h-full`}>
      <CardHeader className="flex flex-row justify-between">
        <CardTitle>Tasks</CardTitle>
        <div className="flex justify-end">
          <TooltipProvider>
            <div className="inline-flex rounded-md shadow-sm">
              {listTypes.map((list, index) => {
                const Icon = list.icon;
                return (
                  <Tooltip key={list.listType}>
                    <TooltipTrigger asChild>
                      <Button
                        key={list.listType}
                        onClick={() => setListType(list.listType)}
                        variant={
                          listType === list.listType ? "default" : "outline"
                        }
                        intent="primary"
                        size="icon"
                        className={`
                    border border-foreground
            ${index === 0 ? "rounded-r-none" : ""}
            ${index === listTypes.length - 1 ? "rounded-l-none" : ""}
            ${index > 0 && index < listTypes.length - 1 ? "rounded-none" : ""}
            ${index > 0 ? "-ml-px" : ""} 
          `}
                      >
                        <Icon className="h-4 w-4" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent side="bottom">
                      <p className="capitalize">{list.listType}</p>
                    </TooltipContent>
                  </Tooltip>
                );
              })}
            </div>
          </TooltipProvider>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-row justify-end">
          <Button onClick={() => setOpen(true)} className="self-end">
            <PlusCircle className="mr-1 h-4 w-4" /> Create Task
          </Button>
        </div>
        <List
          tasks={tasks}
          onChangeStatus={onChangeStatus}
          selectedTask={selectedTask}
          onSelectTask={onSelectTask}
          listType={listType}
        />
        <CreateTask open={open} onClose={() => setOpen(false)} />
      </CardContent>
    </Card>
  );
};

export default TaskList;

const List: React.FC<ListProps> = ({
  listType,
  tasks,
  onSelectTask,
  onChangeStatus,
}) => {
  if (listType === "table") {
    return (
      <DataTable
        data={tasks}
        columns={taskColumns(onChangeStatus)}
        onRowClick={onSelectTask}
        showPagination={true}
      />
    );
  }
  if (listType === "kanban") {
    return (
      <KanbanBoard
        data={tasks}
        groupBy="status"
        columnLabels={{
          pending: "Pending",
          "in-progress": "In Progress",
          completed: "Completed",
          cancelled: "Cancelled",
        }}
        columnColors={{
          pending: "bg-gray-400/40",
          "in-progress": "bg-warning/40",
          completed: "bg-success/40",
          cancelled: "bg-destructive/40",
        }}
        columnTitleColors={{
          pending: "text-gray-400",
          "in-progress": "text-warning",
          completed: "text-success",
          cancelled: "text-destructive",
        }}
        renderCard={(task: any) => (
          <div className="space-y-2">
            <div className="font-medium flex flex-row justify-between">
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
                  className="capitalize text-xs py-0"
                >
                  {task.priority}
                </Badge>
              </TooltipProvider>
            </div>
            <p className="text-xs text-muted-foreground">{task.description}</p>

            <div className="flex flex-row justify-between items-center text-xs">
              <p>
                {dayjs(task.startDate).format("MM/DD/YYYY")} -
                {dayjs(task.endDate).format("MM/DD/YYYY")}
              </p>

              <p>{task.allocatedTime} mins</p>
            </div>
          </div>
        )}
        onCardMove={(task: any, from, to) => {
          console.log(`Moved ${task.title} from ${from} → ${to}`);
        }}
      />
    );
  }
  if (listType === "tile") {
    return <Tiles tasks={tasks} columns={3} />;
  }
  if (listType === "calendar") {
    return <TaskCalendar events={tasks} />;
  }
  return <div>List Type not Found</div>;
};
