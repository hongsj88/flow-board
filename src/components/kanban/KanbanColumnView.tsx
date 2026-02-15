import { useState, useRef, useEffect } from "react";
import { Droppable } from "@hello-pangea/dnd";
import { MoreHorizontal, Plus, Star } from "lucide-react";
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
    <div className="flex flex-col w-[min(288px,85vw)] sm:w-72 shrink-0 rounded-2xl bubble-border sticker-gloss bg-white/95 max-h-[calc(100dvh-6rem)] sm:max-h-[calc(100vh-8rem)] overflow-hidden">
      {/* Column Header: 스티커 패널 타이틀 + 작은 별 장식 */}
      <div className="flex items-center justify-between px-3 sm:px-4 py-2.5 sm:py-3 border-b-2 border-kawaii-text/20 bg-white/80 shrink-0">
        {renaming ? (
          <input
            ref={renameRef}
            value={colName}
            onChange={(e) => setColName(e.target.value)}
            onBlur={submitRename}
            onKeyDown={(e) => {
              if (e.key === "Enter") submitRename();
              if (e.key === "Escape") {
                setColName(column.title);
                setRenaming(false);
              }
            }}
            className="bg-transparent text-kawaii-text font-bubble font-semibold text-sm outline-none border-b-2 border-kawaii-cyan w-full min-h-[44px]"
          />
        ) : (
          <h3 className="text-sm font-bold font-bubble text-kawaii-text tracking-wide flex items-center gap-1.5 min-h-[44px] items-center">
            <Star className="h-3.5 w-3.5 text-kawaii-hotpink fill-current shrink-0" aria-hidden />
            <span className="truncate">{column.title}</span>
          </h3>
        )}
        <div className="flex items-center gap-1 shrink-0">
          <span className="text-xs text-kawaii-text bg-kawaii-cyan/20 rounded-full px-2.5 py-1 font-kawaii font-semibold border border-kawaii-text/30">
            {column.cards.length}
          </span>
          <Popover open={menuOpen} onOpenChange={setMenuOpen}>
            <PopoverTrigger asChild>
              <button className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg hover:bg-kawaii-hotpink/20 active:bg-kawaii-hotpink/25 text-kawaii-text transition-colors touch-target" aria-label="Column menu">
                <MoreHorizontal className="h-4 w-4" />
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-48 sm:w-44 p-1.5 rounded-xl bubble-border bg-white border-kawaii-text/30 shadow-lg" align="end" sideOffset={8}>
              <button
                className="w-full text-left px-3 py-3 min-h-[44px] text-sm rounded-lg hover:bg-kawaii-cyan/20 active:bg-kawaii-cyan/30 text-kawaii-text font-kawaii transition-colors touch-target flex items-center"
                onClick={() => {
                  setMenuOpen(false);
                  setRenaming(true);
                }}
              >
                Rename
              </button>
              <button
                className="w-full text-left px-3 py-3 min-h-[44px] text-sm rounded-lg hover:bg-destructive/20 active:bg-destructive/30 text-destructive font-kawaii touch-target flex items-center"
                onClick={() => {
                  setMenuOpen(false);
                  onDelete(column.id);
                }}
              >
                Delete list
              </button>
            </PopoverContent>
          </Popover>
        </div>
      </div>

      <Droppable droppableId={column.id}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`flex-1 overflow-y-auto px-3 pb-2 min-h-[2rem] transition-colors rounded-b-2xl ${
              snapshot.isDraggingOver ? "bg-kawaii-cyan/10" : "bg-white/50"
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

      {/* Add card: 모바일 터치 영역 확대 */}
      <div className="px-3 pb-3 pt-1 shrink-0">
        {adding ? (
          <div>
            <textarea
              ref={addRef}
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  submitCard();
                }
                if (e.key === "Escape") {
                  setNewTitle("");
                  setAdding(false);
                }
              }}
              placeholder="Enter a title…"
              className="w-full bg-kawaii-bg/50 border-2 border-kawaii-text/30 rounded-xl p-2.5 text-base sm:text-sm text-kawaii-text placeholder:text-kawaii-text/60 resize-none outline-none focus:ring-2 focus:ring-kawaii-cyan font-kawaii min-h-[88px]"
              rows={2}
            />
            <div className="flex gap-2 mt-2">
              <button
                onClick={submitCard}
                className="flex-1 min-h-[44px] px-3 py-2.5 text-sm rounded-xl bg-kawaii-cyan text-kawaii-text font-bubble font-semibold hover:opacity-90 active:opacity-80 transition-opacity border-2 border-kawaii-text/20 touch-target"
              >
                Add card
              </button>
              <button
                onClick={() => {
                  setNewTitle("");
                  setAdding(false);
                }}
                className="flex-1 min-h-[44px] px-3 py-2.5 text-sm rounded-xl text-kawaii-text hover:bg-kawaii-hotpink/20 active:bg-kawaii-hotpink/30 font-kawaii transition-colors touch-target"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setAdding(true)}
            className="flex items-center justify-center gap-2 w-full min-h-[44px] text-sm text-kawaii-text hover:text-kawaii-hotpink font-kawaii font-semibold py-3 px-3 rounded-xl hover:bg-kawaii-hotpink/15 active:bg-kawaii-hotpink/25 transition-colors border-2 border-dashed border-transparent hover:border-kawaii-hotpink/40 touch-target"
          >
            <Plus className="h-4 w-4 shrink-0" />
            Add a card
          </button>
        )}
      </div>
    </div>
  );
}
