import { useMemo, useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export interface KanbanBoardProps<T extends { id: string }> {
  data: T[];
  groupBy: keyof T;
  columnLabels?: Record<string, string>;
  columnColors?: Record<string, string>;
  columnTitleColors?: Record<string, string>;
  renderCard: (item: T) => React.ReactNode; // ✅ Required: you decide how to display a card
  onCardMove?: (card: T, from: string, to: string) => void;
}

export function KanbanBoard<T extends { id: string }>({
  data,
  groupBy,
  columnLabels = {},
  columnColors = {},
  columnTitleColors = {},
  renderCard,
  onCardMove,
}: KanbanBoardProps<T>) {
  const groupedData = useMemo(() => {
    return data.reduce((acc, item) => {
      const key = String(item[groupBy] ?? "uncategorized");
      if (!acc[key]) acc[key] = [];
      acc[key].push(item);
      return acc;
    }, {} as Record<string, T[]>);
  }, [data, groupBy]);

  const [columns, setColumns] = useState(groupedData);

  useEffect(() => {
    setColumns(groupedData);
  }, [groupedData]);

  const handleDragStart = (
    e: React.DragEvent,
    card: T,
    sourceColumn: string
  ) => {
    e.dataTransfer.setData("card", JSON.stringify({ card, sourceColumn }));
  };

  const handleDrop = (e: React.DragEvent, targetColumn: string) => {
    e.preventDefault();
    const { card, sourceColumn } = JSON.parse(e.dataTransfer.getData("card"));

    if (sourceColumn === targetColumn) return;

    setColumns((prev) => {
      const sourceCards = prev[sourceColumn].filter((c) => c.id !== card.id);
      const targetCards = [...(prev[targetColumn] ?? []), card];

      const newState = {
        ...prev,
        [sourceColumn]: sourceCards,
        [targetColumn]: targetCards,
      };

      onCardMove?.(card, sourceColumn, targetColumn);
      return newState;
    });
  };

  return (
    <div
      className="max-h-full overflow-y-auto grid gap-4"
      style={{
        gridTemplateColumns: `repeat(${
          Object.keys(columns).length
        }, minmax(250px, 1fr))`,
      }}
    >
      {Object.entries(columns).map(([column, cards]) => (
        <Card
          key={column}
          className={`flex-1 overflow-auto ${
            columnColors[column] ?? "bg-muted"
          } transition-colors`}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => handleDrop(e, column)}
        >
          <CardHeader className="pb-2">
            <CardTitle
              className={`text-lg font-bold capitalize ${
                columnTitleColors[column] ?? "text-foreground"
              }`}
            >
              {columnLabels[column] ?? column.replace("-", " ")}
            </CardTitle>
          </CardHeader>
          <CardContent className="max-h-[67vh] overflow-y-auto">
            <div className="flex flex-col overflow-y-auto gap-2">
              {cards.length === 0 && (
                <p className="text-sm text-muted-foreground italic">No items</p>
              )}
              {cards.map((card) => (
                <div
                  key={card.id}
                  className="p-3 bg-card rounded-lg shadow-sm cursor-grab active:cursor-grabbing"
                  draggable
                  onDragStart={(e) => handleDragStart(e, card, column)}
                >
                  {renderCard(card)}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
