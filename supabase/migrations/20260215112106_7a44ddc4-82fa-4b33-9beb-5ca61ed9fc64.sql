
-- Columns table
CREATE TABLE public.columns (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  "order" INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Cards table
CREATE TABLE public.cards (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  column_id UUID NOT NULL REFERENCES public.columns(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  "order" INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.columns ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cards ENABLE ROW LEVEL SECURITY;

-- Public access policies (no auth per PRD)
CREATE POLICY "Public read columns" ON public.columns FOR SELECT USING (true);
CREATE POLICY "Public insert columns" ON public.columns FOR INSERT WITH CHECK (true);
CREATE POLICY "Public update columns" ON public.columns FOR UPDATE USING (true);
CREATE POLICY "Public delete columns" ON public.columns FOR DELETE USING (true);

CREATE POLICY "Public read cards" ON public.cards FOR SELECT USING (true);
CREATE POLICY "Public insert cards" ON public.cards FOR INSERT WITH CHECK (true);
CREATE POLICY "Public update cards" ON public.cards FOR UPDATE USING (true);
CREATE POLICY "Public delete cards" ON public.cards FOR DELETE USING (true);

-- Indexes
CREATE INDEX idx_cards_column_id ON public.cards(column_id);
CREATE INDEX idx_cards_order ON public.cards("order");
CREATE INDEX idx_columns_order ON public.columns("order");

-- Seed default data
INSERT INTO public.columns (id, title, "order") VALUES
  ('00000000-0000-0000-0000-000000000001', 'To Do', 0),
  ('00000000-0000-0000-0000-000000000002', 'In Progress', 1),
  ('00000000-0000-0000-0000-000000000003', 'Done', 2);

INSERT INTO public.cards (column_id, title, "order") VALUES
  ('00000000-0000-0000-0000-000000000001', 'Research project requirements', 0),
  ('00000000-0000-0000-0000-000000000001', 'Create wireframes', 1),
  ('00000000-0000-0000-0000-000000000002', 'Design system setup', 0),
  ('00000000-0000-0000-0000-000000000003', 'Project kickoff meeting', 0);
