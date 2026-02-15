import { DragDropContext, type DropResult } from "@hello-pangea/dnd";
import { Plus, Star, Heart } from "lucide-react";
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
    <div className="min-h-screen min-h-[100dvh] bg-kawaii-pattern safe-x safe-bottom">
      {loading ? (
        <div className="flex items-center justify-center min-h-screen min-h-[100dvh] text-kawaii-text font-bubble text-xl">
          Loading board…
        </div>
      ) : (
        <>
          {/* Header: 모바일에서 작게, 중앙 정렬 / 데스크톱에서 크게 */}
          <header className="safe-top px-3 sm:px-8 py-4 sm:py-6 flex flex-wrap items-center justify-center sm:justify-start gap-2 sm:gap-3">
            <span className="text-kawaii-cyan drop-shadow-sm max-sm:hidden" aria-hidden>
              <Star className="h-5 w-5 sm:h-6 sm:w-6 fill-current" />
            </span>
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold font-bubble text-bubble tracking-tight">
              Raon Board
            </h1>
            <span className="text-kawaii-hotpink drop-shadow-sm" aria-hidden>
              <Heart className="h-5 w-5 sm:h-6 sm:w-6 fill-current" />
            </span>
            <span className="text-kawaii-cyan drop-shadow-sm max-sm:hidden" aria-hidden>
              <Star className="h-5 w-5 sm:h-6 sm:w-6 fill-current" />
            </span>
          </header>

          <DragDropContext onDragEnd={onDragEnd}>
            <div className="flex gap-3 sm:gap-5 pl-[max(0.75rem,env(safe-area-inset-left))] pr-[max(0.75rem,env(safe-area-inset-right))] sm:px-0 pb-6 sm:pb-8 overflow-x-auto scroll-touch items-start">
              {columns.map((col) => (
                <KanbanColumnView
                  key={col.id}
                  column={col}
                  onAddCard={addCard}
                  onUpdateCard={updateCard}
                  onDeleteCard={deleteCard}
                  onRename={renameColumn}
                  onDelete={deleteColumn}
                />
              ))}

              {/* Add list: 모바일에서 컬럼과 동일 너비, 터치 영역 확보 */}
              {addingList ? (
                <div className="w-[min(288px,85vw)] sm:w-72 shrink-0 rounded-2xl bubble-border sticker-gloss bg-white/95 p-3 sm:p-4">
                  <input
                    autoFocus
                    value={listName}
                    onChange={(e) => setListName(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") submitList();
                      if (e.key === "Escape") {
                        setListName("");
                        setAddingList(false);
                      }
                    }}
                    placeholder="Enter list title…"
                    className="w-full bg-kawaii-bg/50 border-2 border-kawaii-text/30 rounded-xl p-2.5 text-base sm:text-sm text-kawaii-text placeholder:text-kawaii-text/60 outline-none focus:ring-2 focus:ring-kawaii-cyan focus:border-kawaii-hotpink font-kawaii"
                  />
                  <div className="flex gap-2 mt-3">
                    <button
                      onClick={submitList}
                      className="flex-1 min-h-[44px] px-4 py-2.5 text-sm rounded-xl bg-kawaii-cyan text-kawaii-text font-bubble font-semibold shadow-md hover:opacity-90 active:opacity-80 transition-opacity border-2 border-kawaii-text/20 touch-target"
                    >
                      Add list
                    </button>
                    <button
                      onClick={() => {
                        setListName("");
                        setAddingList(false);
                      }}
                      className="flex-1 min-h-[44px] px-4 py-2.5 text-sm rounded-xl text-kawaii-text hover:bg-kawaii-hotpink/20 active:bg-kawaii-hotpink/30 font-kawaii transition-colors border-2 border-transparent touch-target"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setAddingList(true)}
                  className="flex items-center justify-center gap-2 w-[min(288px,85vw)] sm:w-72 shrink-0 min-h-[120px] sm:min-h-0 rounded-2xl border-2 border-dashed border-kawaii-text/50 p-4 sm:p-5 text-sm text-kawaii-text font-kawaii font-semibold hover:border-kawaii-hotpink hover:bg-white/60 hover:text-kawaii-hotpink active:bg-white/80 transition-all touch-target"
                >
                  <Plus className="h-5 w-5 shrink-0" />
                  <span className="text-left">Add another list</span>
                </button>
              )}
            </div>
          </DragDropContext>
        </>
      )}
    </div>
  );
}
