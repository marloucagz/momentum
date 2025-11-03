import type { CreateTaskPayload, Task, UpdateTaskPayload } from "@/types";
import api from "./axiosInstance";

export const TaskAPI = {
  getAll: () => api.get<Task[]>("/tasks"),
  getById: (taskId: string) => api.get<Task>(`/tasks/${taskId}`),
  createTask: (data: CreateTaskPayload) => api.post<Task>("/tasks", data),
  updateTask: (taskId: string, data: UpdateTaskPayload) =>
    api.patch<Task>(`/tasks/${taskId}`, data),
  deleteTask: (taskId: string) => api.delete(`/tasks/${taskId}`),
  startTimer: (taskId: string) => api.post<Task>(`/tasks/${taskId}/start`),
  stopTimer: (taskId: string) => api.post<Task>(`/tasks/${taskId}/stop`),
};
