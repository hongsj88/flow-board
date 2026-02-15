import { useState, useRef, useEffect } from "react";
import { Droppable } from "@hello-pangea/dnd";
import { MoreHorizontal, Plus } from "lucide-react";
import { KanbanCardItem } from "./KanbanCardItem";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import type { KanbanColumn } from "@/hooks/useKanbanBoard";

interface Props {
  column: KanbanColumn;
  onAddCard: (columnId: string, title: string) => void;
  onUpdateCard: (columnId: string, cardId: string, title: string) => void;
  onDeleteCard: (columnId: string, cardId: string) => void;
  onRename: (columnId: string, title: string) => void;
  onDelete: (columnId: string) => void;
}

export function KanbanColumnView({ column, onAddCard, onUpdateCard, onDeleteCard, onRename, onDelete }: Props) {
  const [adding, setAdding] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [renaming, setRenaming] = useState(false);
  const [colName, setColName] = useState(column.title);
  const [menuOpen, setMenuOpen] = useState(false);
  const addRef = useRef<HTMLTextAreaElement>(null);
  const renameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (adding) addRef.current?.focus();
  }, [adding]);

  useEffect(() => {
    if (renaming) renameRef.current?.focus();
  }, [renaming]);

  const submitCard = () => {
    const t = newTitle.trim();
    if (t) onAddCard(column.id, t);
    setNewTitle("");
    setAdding(false);
  };

  const submitRename = () => {
    const t = colName.trim();
    if (t) onRename(column.id, t);
    else setColName(column.title);
    setRenaming(false);
  };

  return (
    <div className="flex flex-col w-72 shrink-0 rounded-xl bg-[hsl(var(--column-bg))] border border-border/30 max-h-[calc(100vh-8rem)]">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3">
        {renaming ? (
          <input
            ref={renameRef}
            value={colName}
            onChange={(e) => setColName(e.target.value)}
            onBlur={submitRename}
            onKeyDown={(e) => {
              if (e.key === "Enter") submitRename();
              if (e.key === "Escape") { setColName(column.title); setRenaming(false); }
            }}
            className="bg-transparent text-foreground font-semibold text-sm outline-none border-b border-accent w-full"
          />
        ) : (
          <h3 className="text-sm font-semibold text-foreground tracking-wide">{column.title}</h3>
        )}
        <div className="flex items-center gap-1">
          <span className="text-xs text-muted-foreground bg-muted/50 rounded-full px-2 py-0.5">
            {column.cards.length}
          </span>
          <Popover open={menuOpen} onOpenChange={setMenuOpen}>
            <PopoverTrigger asChild>
              <button className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground transition-colors">
                <MoreHorizontal className="h-4 w-4" />
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-40 p-1" align="end">
              <button
                className="w-full text-left px-3 py-2 text-sm rounded hover:bg-muted text-foreground"
                onClick={() => { setMenuOpen(false); setRenaming(true); }}
              >
                Rename
              </button>
              <button
                className="w-full text-left px-3 py-2 text-sm rounded hover:bg-destructive/20 text-destructive"
                onClick={() => { setMenuOpen(false); onDelete(column.id); }}
              >
                Delete list
              </button>
            </PopoverContent>
          </Popover>
        </div>
      </div>

      {/* Cards */}
      <Droppable droppableId={column.id}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`flex-1 overflow-y-auto px-3 pb-2 min-h-[2rem] transition-colors rounded-b-xl ${
              snapshot.isDraggingOver ? "bg-accent/10" : ""
            }`}
          >
            {column.cards.map((card, i) => (
              <KanbanCardItem
                key={card.id}
                card={card}
                index={i}
                columnId={column.id}
                onUpdate={onUpdateCard}
                onDelete={onDeleteCard}
              />
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>

      {/* Add card */}
      <div className="px-3 pb-3">
        {adding ? (
          <div>
            <textarea
              ref={addRef}
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); submitCard(); }
                if (e.key === "Escape") { setNewTitle(""); setAdding(false); }
              }}
              placeholder="Enter a title…"
              className="w-full bg-secondary/80 border border-border/50 rounded-lg p-2 text-sm text-foreground placeholder:text-muted-foreground resize-none outline-none focus:ring-1 focus:ring-accent"
              rows={2}
            />
            <div className="flex gap-2 mt-2">
              <button
                onClick={submitCard}
                className="px-3 py-1.5 text-sm rounded-lg bg-accent text-accent-foreground hover:bg-accent/80 transition-colors"
              >
                Add card
              </button>
              <button
                onClick={() => { setNewTitle(""); setAdding(false); }}
                className="px-3 py-1.5 text-sm rounded-lg text-muted-foreground hover:text-foreground transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setAdding(true)}
            className="flex items-center gap-1.5 w-full text-sm text-muted-foreground hover:text-foreground py-2 px-2 rounded-lg hover:bg-muted/50 transition-colors"
          >
            <Plus className="h-4 w-4" />
            Add a card
          </button>
        )}
      </div>
    </div>
  );
}
