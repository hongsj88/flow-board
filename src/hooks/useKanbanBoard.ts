import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";

export interface KanbanCard {
  id: string;
  title: string;
  order: number;
}

export interface KanbanColumn {
  id: string;
  title: string;
  order: number;
  cards: KanbanCard[];
}

export function useKanbanBoard() {
  const [columns, setColumns] = useState<KanbanColumn[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch columns and cards from Supabase
  const fetchBoard = useCallback(async () => {
    const [colRes, cardRes] = await Promise.all([
      supabase.from("columns").select("*").order("order"),
      supabase.from("cards").select("*").order("order"),
    ]);

    if (colRes.data && cardRes.data) {
      const cols: KanbanColumn[] = colRes.data.map((col) => ({
        id: col.id,
        title: col.title,
        order: col.order,
        cards: cardRes.data
          .filter((c) => c.column_id === col.id)
          .map((c) => ({ id: c.id, title: c.title, order: c.order })),
      }));
      setColumns(cols);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchBoard();
  }, [fetchBoard]);

  const addCard = useCallback(async (columnId: string, title: string) => {
    const col = columns.find((c) => c.id === columnId);
    const order = col ? col.cards.length : 0;
    const { data } = await supabase
      .from("cards")
      .insert({ column_id: columnId, title, order })
      .select()
      .single();
    if (data) {
      setColumns((cols) =>
        cols.map((c) =>
          c.id === columnId
            ? { ...c, cards: [...c.cards, { id: data.id, title: data.title, order: data.order }] }
            : c
        )
      );
    }
  }, [columns]);

  const updateCard = useCallback(async (columnId: string, cardId: string, title: string) => {
    await supabase.from("cards").update({ title }).eq("id", cardId);
    setColumns((cols) =>
      cols.map((col) =>
        col.id === columnId
          ? { ...col, cards: col.cards.map((c) => (c.id === cardId ? { ...c, title } : c)) }
          : col
      )
    );
  }, []);

  const deleteCard = useCallback(async (columnId: string, cardId: string) => {
    await supabase.from("cards").delete().eq("id", cardId);
    setColumns((cols) =>
      cols.map((col) =>
        col.id === columnId
          ? { ...col, cards: col.cards.filter((c) => c.id !== cardId) }
          : col
      )
    );
  }, []);

  const addColumn = useCallback(async (title: string) => {
    const order = columns.length;
    const { data } = await supabase
      .from("columns")
      .insert({ title, order })
      .select()
      .single();
    if (data) {
      setColumns((cols) => [...cols, { id: data.id, title: data.title, order: data.order, cards: [] }]);
    }
  }, [columns]);

  const renameColumn = useCallback(async (columnId: string, title: string) => {
    await supabase.from("columns").update({ title }).eq("id", columnId);
    setColumns((cols) =>
      cols.map((col) => (col.id === columnId ? { ...col, title } : col))
    );
  }, []);

  const deleteColumn = useCallback(async (columnId: string) => {
    await supabase.from("columns").delete().eq("id", columnId);
    setColumns((cols) => cols.filter((col) => col.id !== columnId));
  }, []);

  const moveCard = useCallback(
    async (sourceColId: string, destColId: string, sourceIdx: number, destIdx: number) => {
      // Optimistic update
      let movedCard: KanbanCard | undefined;
      setColumns((cols) => {
        const next = cols.map((col) => ({ ...col, cards: [...col.cards] }));
        const srcCol = next.find((c) => c.id === sourceColId)!;
        const [moved] = srcCol.cards.splice(sourceIdx, 1);
        movedCard = moved;
        const destCol = next.find((c) => c.id === destColId)!;
        destCol.cards.splice(destIdx, 0, moved);
        // Update order values
        srcCol.cards.forEach((c, i) => (c.order = i));
        destCol.cards.forEach((c, i) => (c.order = i));
        return next;
      });

      if (!movedCard) return;

      // Persist: update the moved card's column and order
      await supabase
        .from("cards")
        .update({ column_id: destColId, order: destIdx })
        .eq("id", movedCard.id);

      // Update order for all cards in affected columns
      // Update order for all cards in affected columns
      setColumns((cols) => {
        const affected = new Set([sourceColId, destColId]);
        for (const col of cols) {
          if (affected.has(col.id)) {
            col.cards.forEach((card, i) => {
              supabase.from("cards").update({ order: i }).eq("id", card.id).then(() => {});
            });
          }
        }
        return cols;
      });
    },
    []
  );

  return { columns, loading, addCard, updateCard, deleteCard, addColumn, renameColumn, deleteColumn, moveCard };
}
