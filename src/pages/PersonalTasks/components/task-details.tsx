import React, { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Play,
  Pause,
  Square,
  Send,
  CheckCheckIcon,
  CheckCircle2Icon,
} from "lucide-react";
import type { Task } from "@/types/index";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
import { motion, AnimatePresence } from "framer-motion";

type TaskDetailsProps = {
  task: Task | null;
};

interface ProgressBarProps {
  elapsedTime: number; // in seconds
  totalTime: number; // in minutes
}

export function TaskProgress({ elapsedTime, totalTime }: ProgressBarProps) {
  const percentage = (elapsedTime / (totalTime * 60)) * 100;

  let color: "bg-success" | "bg-warning" | "bg-destructive" = "bg-success";

  if (percentage >= 90) {
    color = "bg-destructive";
  } else if (percentage >= 70) {
    color = "bg-warning";
  }

  return <Progress value={Math.min(percentage, 100)} color={color} />;
}

const TaskDetails: React.FC<TaskDetailsProps> = ({ task }) => {
  const [messages, setMessages] = useState<
    { sender: "user" | "ai"; text: string }[]
  >([]);
  const [loading, setLoading] = useState(false);

  const [input, setInput] = useState("");
  const [elapsedTime, setElapsedTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isPause, setIsPause] = useState(false);
  const [isStop, setIsStop] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const totalTime = task?.allocatedTime || 0;

  useEffect(() => {
    if (task) {
      setLoading(true);
      setElapsedTime(0);
      setIsRunning(false);
      setIsPause(false);
      setIsStop(false);

      const timer = setTimeout(() => {
        setLoading(false);
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [task]);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return [h, m, s].map((v) => String(v).padStart(2, "0")).join(":");
  };
  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setElapsedTime((prev) => prev + 1);
      }, 1000);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isRunning]);
  const handleSend = () => {
    if (!input.trim()) return;
    setMessages((prev) => [...prev, { sender: "user", text: input }]);
    // Simulate AI reply
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { sender: "ai", text: "This is an AI response." },
      ]);
    }, 800);
    setInput("");
  };
  const handleStart = () => {
    setIsPause(false);
    setIsStop(false);
    setIsRunning(true);
  };
  const handlePause = () => {
    setIsPause(true);
    setIsStop(false);
    setIsRunning(false);
  };
  const handleStop = () => {
    setIsRunning(false);
    setIsPause(false);
    setIsStop(true);
  };

  if (!task) return null;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        className="w-1/3"
        key="parent"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3 }}
      >
        <Card className="flex flex-col h-full">
          <CardHeader>
            {loading ? (
              <motion.div key="skeleton-header">
                <CardTitle>
                  <Skeleton className="h-4 w-3/4" />
                </CardTitle>
              </motion.div>
            ) : (
              <CardTitle>{task.name}</CardTitle>
            )}
          </CardHeader>
          <CardContent className="flex flex-col gap-4 flex-1 overflow-hidden">
            <AnimatePresence mode="wait">
              {loading ? (
                <motion.div
                  key="skeleton"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col gap-4 flex-1"
                >
                  {/* Skeleton for task info */}
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                    <Skeleton className="h-4 w-2/3" />
                    <Skeleton className="h-4 w-1/3" />
                    <Skeleton className="h-4 w-1/4" />
                    <div className="flex gap-2">
                      <Skeleton className="h-6 w-16 rounded-full" />
                      <Skeleton className="h-6 w-20 rounded-full" />
                    </div>
                  </div>

                  {/* Skeleton for timer controls */}
                  <div className="space-y-2">
                    <Skeleton className="h-5 w-20" />
                    <Skeleton className="h-3 w-full" />
                  </div>

                  {/* Skeleton for chat */}
                  <div className="flex flex-col flex-1 border rounded-lg p-2">
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-6 w-1/2" />
                      <Skeleton className="h-6 w-2/3" />
                    </div>
                    <div className="flex gap-2 mt-2">
                      <Skeleton className="h-9 w-full" />
                      <Skeleton className="h-9 w-9 rounded-full" />
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="details"
                  className="flex flex-col gap-4 flex-1 overflow-hidden"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Task Info */}
                  <div className="space-y-2 text-sm">
                    <p>
                      <span className="font-semibold">Description:</span>{" "}
                      {task.description}
                    </p>
                    <p>
                      <span className="font-semibold">Start:</span>{" "}
                      {new Date(task.startDate).toDateString()}
                    </p>
                    <p>
                      <span className="font-semibold">End:</span>{" "}
                      {new Date(task.endDate).toDateString()}
                    </p>
                    <p>
                      <span className="font-semibold">Allocated Time:</span>{" "}
                      {task.allocatedTime}{" "}
                      {task.allocatedTime > 1 ? "mins" : "min"}
                    </p>
                    <p className="capitalize">
                      <span className="font-semibold">Status:</span>{" "}
                      {task.status}
                    </p>
                    <p className="capitalize">
                      <span className="font-semibold">Priority:</span>{" "}
                      {task.priority}
                    </p>
                    <div className="flex gap-2">
                      {task.tags.map((tag) => (
                        <Badge
                          className="capitalize"
                          key={tag}
                          variant="secondary"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Timer Controls */}
                  {!isStop ? (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-mono">
                          {formatTime(elapsedTime)}
                        </span>
                        <div className="flex gap-2">
                          <Button
                            disabled={isRunning}
                            size="sm"
                            onClick={handleStart}
                          >
                            Start
                            <Play className="h-4 w-4" />
                          </Button>
                          <Button
                            disabled={!isRunning || isPause}
                            size="sm"
                            variant="secondary"
                            onClick={handlePause}
                          >
                            Pause <Pause className="h-4 w-4" />
                          </Button>
                          <Button
                            disabled={!isRunning || isStop}
                            size="sm"
                            variant="destructive"
                            onClick={handleStop}
                          >
                            Stop <Square className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      <TaskProgress
                        elapsedTime={elapsedTime}
                        totalTime={totalTime}
                      />
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <Alert variant="default">
                        <CheckCheckIcon className="h-4 w-4" />
                        <AlertTitle>Task Stopped</AlertTitle>
                        <AlertDescription>
                          The timer has been stopped. You can{" "}
                          <strong>resume</strong> to continue working, or{" "}
                          <strong>mark as done</strong> to complete the task.
                        </AlertDescription>
                      </Alert>
                      <div className="flex items-center justify-between gap-2">
                        <Button size="sm" className="w-full" variant="info">
                          Resume
                          <Play />
                        </Button>

                        <Button size="sm" className="w-full" variant="success">
                          Mark as Done
                          <CheckCircle2Icon />
                        </Button>
                      </div>
                    </div>
                  )}
                  {/* Chat Box */}
                  <div className="flex flex-col flex-1 border rounded-lg p-2 overflow-hidden">
                    <div className="flex-1 overflow-y-auto space-y-2">
                      {messages.map((m, idx) => (
                        <div
                          key={idx}
                          className={`p-2 rounded-lg text-sm max-w-[80%] ${
                            m.sender === "user"
                              ? "ml-auto bg-primary text-primary-foreground"
                              : "mr-auto bg-muted"
                          }`}
                        >
                          {m.text}
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <Input
                        placeholder="Ask Momentum AI..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleSend()}
                      />
                      <Button size="icon" onClick={handleSend}>
                        <Send className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>
      </motion.div>
    </AnimatePresence>
  );
};

export default TaskDetails;
