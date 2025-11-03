import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { TaskAPI } from "@/api/task.api";
import type { CreateTaskPayload, UpdateTaskPayload, Task } from "@/types/index";

export const useTasks = () => {
  const queryClient = useQueryClient();

  // Get all tasks
  const {
    data: tasks = [],
    isLoading,
    isError,
  } = useQuery<Task[]>({
    queryKey: ["tasks"],
    queryFn: async () => {
      const res = await TaskAPI.getAll();
      return res.data;
    },
  });

  // Create a task
  const createTask = useMutation({
    mutationFn: (data: CreateTaskPayload) => TaskAPI.createTask(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tasks"] }),
  });

  // Update a task
  const updateTask = useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateTaskPayload }) =>
      TaskAPI.updateTask(id, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tasks"] }),
  });

  // Delete a task
  const deleteTask = useMutation({
    mutationFn: (id: string) => TaskAPI.deleteTask(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tasks"] }),
  });

  // Timer controls
  const startTimer = useMutation({
    mutationFn: (id: string) => TaskAPI.startTimer(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tasks"] }),
  });

  const stopTimer = useMutation({
    mutationFn: (id: string) => TaskAPI.stopTimer(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tasks"] }),
  });

  return {
    tasks,
    isLoading,
    isError,
    createTask,
    updateTask: updateTask.mutate,
    deleteTask: deleteTask.mutate,
    startTimer: startTimer.mutate,
    stopTimer: stopTimer.mutate,
  };
};
