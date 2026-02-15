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
          className={`group rounded-xl p-3 mb-2 transition-all cursor-grab touch-pan-y ${
            snapshot.isDragging
              ? "sticker-gloss shadow-lg ring-2 ring-kawaii-cyan bg-white border-2 border-kawaii-hotpink scale-105"
              : "bg-white/90 border-2 border-kawaii-text/25 hover:border-kawaii-hotpink/50 sticker-gloss hover:shadow-md"
          }`}
        >
          {editing ? (
            <textarea
              ref={inputRef}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onBlur={save}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  save();
                }
                if (e.key === "Escape") {
                  setValue(card.title);
                  setEditing(false);
                }
              }}
              className="w-full bg-transparent text-kawaii-text text-base sm:text-sm resize-none outline-none font-kawaii min-h-[60px]"
              rows={2}
            />
          ) : (
            <div className="flex items-start justify-between gap-2 min-h-[44px]">
              <span className="text-base sm:text-sm text-kawaii-text leading-relaxed font-kawaii flex-1 break-words pr-2">
                {card.title}
              </span>
              {/* 모바일: 항상 표시 / 데스크톱: 호버 시 표시 (터치 디바이스는 hover 없음) */}
              <div className="flex gap-0.5 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity shrink-0">
                <button
                  onClick={(e) => { e.stopPropagation(); setEditing(true); }}
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg hover:bg-kawaii-cyan/20 active:bg-kawaii-cyan/30 text-kawaii-text transition-colors touch-target"
                  aria-label="Edit card"
                >
                  <Pencil className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); onDelete(columnId, card.id); }}
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg hover:bg-destructive/20 active:bg-destructive/30 text-kawaii-text hover:text-destructive transition-colors touch-target"
                  aria-label="Delete card"
                >
                  <Trash2 className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </Draggable>
  );
}
