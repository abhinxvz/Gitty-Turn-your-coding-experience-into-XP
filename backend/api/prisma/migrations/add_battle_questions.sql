-- Add questions column to battles table
ALTER TABLE battles ADD COLUMN IF NOT EXISTS questions JSONB DEFAULT '[]'::jsonb;
