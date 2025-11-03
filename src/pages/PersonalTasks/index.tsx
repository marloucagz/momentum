import type { Task, TaskStatus } from "@/types/index";
import TaskDetails from "./components/task-details";
import TaskList from "./components/task-list";
import { useState } from "react";
import { useTasks } from "@/hooks/useTask";

export default function PersonalTasks() {
  const { tasks, isLoading } = useTasks();

  // const [tasks, setTasks] = useState<Task[]>(dummyTasks);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const handleStatusChange = (taskId: string, newStatus: TaskStatus) => {
    console.log(taskId);
    // setTasks((prev: Task[]): Task[] =>
    //   prev.map((task: Task) =>
    //     task.id === taskId ? { ...task, status: newStatus } : task
    //   )
    // );
  };
  return (
    <div className="flex h-full flex-row gap-2">
      {isLoading ? (
        <p>Loading...</p>
      ) : (
        <>
          <TaskList
            onChangeStatus={handleStatusChange}
            tasks={tasks}
            selectedTask={selectedTask}
            onSelectTask={setSelectedTask}
          />
          <TaskDetails task={selectedTask} />
        </>
      )}
    </div>
  );
}
