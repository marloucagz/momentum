import { useCallback, useEffect, useMemo, useState } from "react";
import { Calendar, dayjsLocalizer, Views } from "react-big-calendar";
import dayjs from "dayjs";
import withDragAndDrop, {
  type EventInteractionArgs,
} from "react-big-calendar/lib/addons/dragAndDrop";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { stringOrDate } from "react-big-calendar";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import "react-big-calendar/lib/css/react-big-calendar.css";
import "react-big-calendar/lib/addons/dragAndDrop/styles.css";
import "./calendar.custom.css";

// Localizer using dayjs instead of date-fns
const localizer = dayjsLocalizer(dayjs);

interface CalendarEvent {
  id: string;
  name: string;
  description?: string;
  startDate: string;
  endDate: string;
  priority: string;
}

interface MappedEvent {
  id: string;
  title: string;
  start: stringOrDate;
  end: stringOrDate;
  description?: string;
  priority: string;
  allDay?: boolean;
}
interface CalendarProps {
  events: CalendarEvent[];
  onEventClick?: (event: MappedEvent) => void;
}
const DragAndDropCalendar = withDragAndDrop<MappedEvent>(Calendar);

function CalendarEventComponent({ event }: { event: MappedEvent }) {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <span className="truncate text-xs font-medium cursor-pointer">
            {event.title}
          </span>
        </TooltipTrigger>
        <TooltipContent side="top">
          <p className="font-medium">{event.title}</p>
          {event.description && (
            <p className="text-xs text-muted-foreground mt-1">
              {event.description}
            </p>
          )}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

export function TaskCalendar({ events, onEventClick }: CalendarProps) {
  const [selectedEvent, setSelectedEvent] = useState<MappedEvent | null>(null);

  const [myEvents, setMyEvents] = useState<MappedEvent[]>([]);
  useEffect(() => {
    const mappedEvents: MappedEvent[] = events.map((e) => ({
      id: e.id,
      title: e.name,
      start: new Date(e.startDate),
      end: new Date(e.endDate),
      description: e.description,
      priority: e.priority,
    }));
    setMyEvents(mappedEvents);
  }, [events]);

  const moveEvent = useCallback(
    ({
      event,
      start,
      end,
      isAllDay: droppedOnAllDaySlot = false,
    }: EventInteractionArgs<MappedEvent>) => {
      const { allDay } = event;

      if (!allDay && droppedOnAllDaySlot) {
        event.allDay = true;
      }
      if (allDay && !droppedOnAllDaySlot) {
        event.allDay = false;
      }

      setMyEvents((prev: MappedEvent[]) => {
        const existing = prev.find((ev) => ev.id === event.id);
        const filtered = prev.filter((ev) => ev.id !== event.id);

        return [
          ...filtered,
          {
            ...existing!,
            start: new Date(start),
            end: new Date(end),
            allDay: event.allDay,
          },
        ];
      });
    },
    [setMyEvents]
  );

  const resizeEvent = useCallback(
    ({ event, start, end }: EventInteractionArgs<MappedEvent>) => {
      setMyEvents((prev: MappedEvent[]) => {
        const existing = prev.find((ev) => ev.id === event.id);
        const filtered = prev.filter((ev) => ev.id !== event.id);

        return [
          ...filtered,
          {
            ...existing!,
            start: new Date(start),
            end: new Date(end),
          },
        ];
      });
    },
    [setMyEvents]
  );
  const defaultDate: Date = useMemo(() => new Date(), []);

  return (
    <div className="h-[700px] rounded-xl border shadow-sm bg-card p-2">
      <DragAndDropCalendar
        defaultDate={defaultDate}
        defaultView={Views.MONTH}
        startAccessor="start"
        endAccessor="end"
        localizer={localizer}
        events={myEvents}
        views={["month", "week", "day"]}
        popup
        eventPropGetter={(event) => ({
          style: {
            backgroundColor:
              event.priority === "HIGH"
                ? "#f87171"
                : event.priority === "MEDIUM"
                ? "#facc15"
                : "#34d399",
            borderRadius: "6px",
          },
        })}
        style={{ height: "100%" }}
        onSelectEvent={(event: any) => {
          setSelectedEvent(event);
          onEventClick?.(event);
        }}
        onEventDrop={moveEvent}
        onEventResize={resizeEvent}
        components={{
          event: CalendarEventComponent,
        }}
      />

      {/* Shadcn Dialog for event details */}
      <Dialog
        open={!!selectedEvent}
        onOpenChange={() => setSelectedEvent(null)}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{selectedEvent?.title}</DialogTitle>
          </DialogHeader>
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">
              {dayjs(selectedEvent?.start).format("MMM D, YYYY h:mm A")} –{" "}
              {dayjs(selectedEvent?.end).format("MMM D, YYYY h:mm A")}
            </p>
            {selectedEvent?.description && (
              <p className="text-sm">{selectedEvent.description}</p>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
