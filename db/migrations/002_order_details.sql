-- Keep a copy of the subject details on the order. The order then still shows
-- the right book in My Orders after a syllabus update deletes or renames it.
ALTER TABLE orders ADD COLUMN IF NOT EXISTS board text;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS subject_class integer;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS subject_name text;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS subject_slug text;

-- The admin writes a short reason when a payment is rejected.
ALTER TABLE orders ADD COLUMN IF NOT EXISTS reject_reason text;
