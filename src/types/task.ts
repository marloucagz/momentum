import type { LucideIcon } from "lucide-react";

export type TaskStatus = "PENDING" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED";
export type TaskPriority = "LOW" | "NORMAL" | "HIGH";

export interface Task {
  id: string;
  name: string;
  userId: string;
  description?: string;
  startDate: string;
  endDate: string;
  allocatedTime: number;
  status: TaskStatus;
  priority: TaskPriority;
  tags: string[];
  timeSpent: number;
  isRunning: boolean;
  lastStartedAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTaskPayload {
  name: string;
  description?: string;
  startDate?: Date;
  endDate?: Date;
  allocatedTime: number;
  status: "PENDING" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED";
  priority: "LOW" | "MEDIUM" | "HIGH";
  tags?: string[];
}

export interface UpdateTaskPayload extends Partial<CreateTaskPayload> {}

export type SelectTask = (task: Task) => void;

export type ListType = "table" | "calendar" | "kanban" | "tile";

export type StatusChange = (taskId: string, newStatus: TaskStatus) => void;

export interface ListTypeProps {
  listType: ListType;
  icon: LucideIcon;
}

export interface ListProps extends TaskListProps {
  listType: ListType;
}

export interface TaskListProps {
  tasks: Task[];
  selectedTask: Task | null;
  onSelectTask: SelectTask;
  onChangeStatus: StatusChange;
}
