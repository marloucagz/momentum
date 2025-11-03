import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import { CalendarIcon, LoaderPinwheel } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTasks } from "@/hooks/useTask";
import { toast } from "sonner";

const taskSchema = z
  .object({
    name: z.string().min(1, "Task name is required"),
    description: z.string().optional(),
    startDate: z
      .date()
      .optional()
      .refine((val) => !!val, { message: "Start date is required" }),
    endDate: z
      .date()
      .optional()
      .refine((val) => !!val, { message: "End date is required" }),
    allocatedTime: z.number().min(1, "Allocated time is required"),
    status: z.enum(["PENDING", "IN_PROGRESS", "CANCELLED", "COMPLETED"]),
    priority: z.enum(["LOW", "MEDIUM", "HIGH"]),
    tags: z.array(z.string()).optional(),
  })
  .refine(
    (data) => data.endDate && data.startDate && data.endDate >= data.startDate,
    {
      message: "End date should not be earlier than the start date",
      path: ["endDate"],
    }
  )
  .refine(
    (data) => {
      if (!data.startDate || !data.endDate || !data.allocatedTime) return true;

      const diffInMinutes =
        (data.endDate.getTime() - data.startDate.getTime()) / (1000 * 60);

      // Allow equality (allocatedTime == total duration)
      return data.allocatedTime <= diffInMinutes;
    },
    {
      message: "Allocated time exceeds the available time range",
      path: ["allocatedTime"],
    }
  );
type TaskFormValues = z.infer<typeof taskSchema>;

interface CreateTaskProps {
  open: boolean;
  onClose: () => void;
}
export function CreateTask({ open, onClose }: CreateTaskProps) {
  const form = useForm<TaskFormValues>({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      name: "",
      description: "",
      allocatedTime: 1,
      status: "PENDING",
      priority: "LOW",
      tags: [],
    },
  });
  const handleClose = () => {
    onClose();
    form.reset();
  };
  const { createTask } = useTasks();
  const { mutateAsync: submitTask, isPending } = createTask;
  const onSubmit = async (values: TaskFormValues) => {
    try {
      await submitTask(values);
      handleClose();
      toast.success("Task has been successfully created");
    } catch (error: any) {
      const serverError = error.data.response;
      if (serverError?.errors) {
        Object.entries(serverError.errors).forEach(([field, message]) => {
          form.setError(field as keyof TaskFormValues, {
            message: String(message),
          });
        });
      } else {
        toast.error("Something went wrong, please try again.");
      }
    }
  };

  const startDate = form.watch("startDate");
  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Create New Task</DialogTitle>
          <DialogDescription>
            Fill in the details below to create a new task.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            {/* Name */}
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Task Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter task name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Description */}
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Enter description..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Start Date */}
            <FormField
              control={form.control}
              name="startDate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Start Date</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full justify-start text-left font-normal",
                            !field.value && "text-muted-foreground"
                          )}
                        >
                          {field.value
                            ? format(field.value, "MM/dd/yyyy")
                            : "Pick a start date"}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent align="start" className="p-0">
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange}
                        disabled={(date) => {
                          const now = new Date();
                          return date <= now;
                        }}
                      />
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* End Date */}
            <FormField
              control={form.control}
              name="endDate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>End Date</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant="outline"
                          disabled={!startDate}
                          className={cn(
                            "w-full justify-start text-left font-normal",
                            !field.value && "text-muted-foreground"
                          )}
                        >
                          {field.value
                            ? format(field.value, "MM/dd/yyyy")
                            : "Pick an end date"}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent align="start" className="p-0">
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange}
                        disabled={(date) => {
                          if (!startDate) {
                            return false;
                          }
                          return date < startDate;
                        }}
                      />
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Allocated Time */}
            <FormField
              control={form.control}
              name="allocatedTime"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Allocated Time (in minutes)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      min={1}
                      placeholder="e.g. 60"
                      {...field}
                      onChange={(e) => field.onChange(Number(e.target.value))}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Status */}
            <FormField
              control={form.control}
              name="status"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Status</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="PENDING">Pending</SelectItem>
                      <SelectItem value="IN_PROGRESS">In Progress</SelectItem>
                      <SelectItem value="CANCELLED">Cancelled</SelectItem>
                      <SelectItem value="COMPLETED">Completed</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Priority */}
            <FormField
              control={form.control}
              name="priority"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Priority</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select priority" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="LOW">Low</SelectItem>
                      <SelectItem value="MEDIUM">Medium</SelectItem>
                      <SelectItem value="HIGH">High</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter>
              <Button type="submit" disabled={isPending}>
                {isPending ? (
                  <LoaderPinwheel className="animate-spin h-4 w-4 mr-2" />
                ) : null}
                {isPending ? "Creating Task..." : "Create Task"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
