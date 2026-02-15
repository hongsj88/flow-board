import { useState, useEffect, useCallback } from "react";

export interface KanbanCard {
  id: string;
  title: string;
}

export interface KanbanColumn {
  id: string;
  title: string;
  cards: KanbanCard[];
}

const STORAGE_KEY = "kanban-board-data";

const defaultColumns: KanbanColumn[] = [
  {
    id: "todo",
    title: "To Do",
    cards: [
      { id: "c1", title: "Research project requirements" },
      { id: "c2", title: "Create wireframes" },
    ],
  },
  {
    id: "in-progress",
    title: "In Progress",
    cards: [
      { id: "c3", title: "Design system setup" },
    ],
  },
  {
    id: "done",
    title: "Done",
    cards: [
      { id: "c4", title: "Project kickoff meeting" },
    ],
  },
];

function loadColumns(): KanbanColumn[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) return JSON.parse(data);
  } catch {}
  return defaultColumns;
}

let idCounter = Date.now();
const newId = () => `id-${idCounter++}`;

export function useKanbanBoard() {
  const [columns, setColumns] = useState<KanbanColumn[]>(loadColumns);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(columns));
  }, [columns]);

  const addCard = useCallback((columnId: string, title: string) => {
    setColumns((cols) =>
      cols.map((col) =>
        col.id === columnId
          ? { ...col, cards: [...col.cards, { id: newId(), title }] }
          : col
      )
    );
  }, []);

  const updateCard = useCallback((columnId: string, cardId: string, title: string) => {
    setColumns((cols) =>
      cols.map((col) =>
        col.id === columnId
          ? { ...col, cards: col.cards.map((c) => (c.id === cardId ? { ...c, title } : c)) }
          : col
      )
    );
  }, []);

  const deleteCard = useCallback((columnId: string, cardId: string) => {
    setColumns((cols) =>
      cols.map((col) =>
        col.id === columnId
          ? { ...col, cards: col.cards.filter((c) => c.id !== cardId) }
          : col
      )
    );
  }, []);

  const addColumn = useCallback((title: string) => {
    setColumns((cols) => [...cols, { id: newId(), title, cards: [] }]);
  }, []);

  const renameColumn = useCallback((columnId: string, title: string) => {
    setColumns((cols) =>
      cols.map((col) => (col.id === columnId ? { ...col, title } : col))
    );
  }, []);

  const deleteColumn = useCallback((columnId: string) => {
    setColumns((cols) => cols.filter((col) => col.id !== columnId));
  }, []);

  const moveCard = useCallback(
    (sourceColId: string, destColId: string, sourceIdx: number, destIdx: number) => {
      setColumns((cols) => {
        const next = cols.map((col) => ({ ...col, cards: [...col.cards] }));
        const srcCol = next.find((c) => c.id === sourceColId)!;
        const [moved] = srcCol.cards.splice(sourceIdx, 1);
        const destCol = next.find((c) => c.id === destColId)!;
        destCol.cards.splice(destIdx, 0, moved);
        return next;
      });
    },
    []
  );

  return { columns, addCard, updateCard, deleteCard, addColumn, renameColumn, deleteColumn, moveCard };
}
