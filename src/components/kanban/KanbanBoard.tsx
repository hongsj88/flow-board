import { DragDropContext, type DropResult } from "@hello-pangea/dnd";
import { Plus } from "lucide-react";
import { useState } from "react";
import { useKanbanBoard } from "@/hooks/useKanbanBoard";
import { KanbanColumnView } from "./KanbanColumnView";

export function KanbanBoard() {
  const { columns, loading, addCard, updateCard, deleteCard, addColumn, renameColumn, deleteColumn, moveCard } =
  useKanbanBoard();
  const [addingList, setAddingList] = useState(false);
  const [listName, setListName] = useState("");

  const onDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    const { source, destination } = result;
    moveCard(source.droppableId, destination.droppableId, source.index, destination.index);
  };

  const submitList = () => {
    const t = listName.trim();
    if (t) addColumn(t);
    setListName("");
    setAddingList(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[hsl(var(--gradient-from))] to-[hsl(var(--gradient-to))]">
      {loading ?
      <div className="flex items-center justify-center min-h-screen text-muted-foreground">Loading board…</div> :

      <>
      {/* Header */}
      <header className="px-8 py-6">
        <h1 className="font-bold text-foreground tracking-tight text-5xl">​Raon Board</h1>
      </header>

      {/* Board */}
      <DragDropContext onDragEnd={onDragEnd}>
        <div className="flex gap-5 px-8 pb-8 overflow-x-auto items-start">
          {columns.map((col) =>
            <KanbanColumnView
              key={col.id}
              column={col}
              onAddCard={addCard}
              onUpdateCard={updateCard}
              onDeleteCard={deleteCard}
              onRename={renameColumn}
              onDelete={deleteColumn} />

            )}

          {/* Add list */}
          {addingList ?
            <div className="w-72 shrink-0 rounded-xl bg-[hsl(var(--column-bg))] border border-border/30 p-3">
              <input
                autoFocus
                value={listName}
                onChange={(e) => setListName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") submitList();
                  if (e.key === "Escape") {setListName("");setAddingList(false);}
                }}
                placeholder="Enter list title…"
                className="w-full bg-secondary/80 border border-border/50 rounded-lg p-2 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-1 focus:ring-accent" />

              <div className="flex gap-2 mt-2">
                <button
                  onClick={submitList}
                  className="px-3 py-1.5 text-sm rounded-lg bg-accent text-accent-foreground hover:bg-accent/80 transition-colors">

                  Add list
                </button>
                <button
                  onClick={() => {setListName("");setAddingList(false);}}
                  className="px-3 py-1.5 text-sm rounded-lg text-muted-foreground hover:text-foreground transition-colors">

                  Cancel
                </button>
              </div>
            </div> :

            <button
              onClick={() => setAddingList(true)}
              className="flex items-center gap-2 w-72 shrink-0 rounded-xl border border-dashed border-border/40 p-4 text-sm text-muted-foreground hover:text-foreground hover:border-accent/40 hover:bg-muted/20 transition-colors">

              <Plus className="h-4 w-4" />
              Add another list
            </button>
            }
        </div>
      </DragDropContext>
      </>
      }
    </div>);

}