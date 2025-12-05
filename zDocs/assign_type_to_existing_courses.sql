-- Assign a default type to all existing courses that don't have one
-- Replace the type_id value (1, 2, or 3) based on what you want as default

-- First, check what types you have:
-- SELECT * FROM training_type;

-- Option 1: Set all existing courses without type to "Basic" (assuming Basic has id=1)
UPDATE training_courses 
SET type_id = 1 
WHERE type_id IS NULL;

-- Option 2: If you want to assign based on course code pattern
-- UPDATE training_courses 
-- SET type_id = 1 
-- WHERE code LIKE 'BAS-%' AND type_id IS NULL;

-- UPDATE training_courses 
-- SET type_id = 2 
-- WHERE code LIKE 'PRE-%' AND type_id IS NULL;

-- UPDATE training_courses 
-- SET type_id = 3 
-- WHERE code LIKE 'ADV-%' AND type_id IS NULL;

-- After running this, refresh your page to see the courses grouped by type!
