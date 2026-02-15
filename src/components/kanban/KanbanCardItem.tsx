import { useState, useRef, useEffect } from "react";
import { Draggable } from "@hello-pangea/dnd";
import { Pencil, Trash2 } from "lucide-react";
import type { KanbanCard } from "@/hooks/useKanbanBoard";

interface Props {
  card: KanbanCard;
  index: number;
  columnId: string;
  onUpdate: (columnId: string, cardId: string, title: string) => void;
  onDelete: (columnId: string, cardId: string) => void;
}

export function KanbanCardItem({ card, index, columnId, onUpdate, onDelete }: Props) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(card.title);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (editing) inputRef.current?.focus();
  }, [editing]);

  const save = () => {
    const trimmed = value.trim();
    if (trimmed) onUpdate(columnId, card.id, trimmed);
    else setValue(card.title);
    setEditing(false);
  };

  return (
    <Draggable draggableId={card.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`group rounded-lg p-3 mb-2 bg-secondary/80 border border-border/50 cursor-grab transition-shadow ${
            snapshot.isDragging ? "shadow-lg shadow-accent/20 ring-2 ring-accent/40" : "hover:border-accent/30"
          }`}
        >
          {editing ? (
            <textarea
              ref={inputRef}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onBlur={save}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); save(); }
                if (e.key === "Escape") { setValue(card.title); setEditing(false); }
              }}
              className="w-full bg-transparent text-foreground text-sm resize-none outline-none"
              rows={2}
            />
          ) : (
            <div className="flex items-start justify-between gap-2">
              <span className="text-sm text-foreground leading-relaxed">{card.title}</span>
              <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                <button
                  onClick={() => setEditing(true)}
                  className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => onDelete(columnId, card.id)}
                  className="p-1 rounded hover:bg-destructive/20 text-muted-foreground hover:text-destructive transition-colors"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </Draggable>
  );
}
