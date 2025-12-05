-- Update existing training courses to have type_id based on their code prefix
-- Run this AFTER running add_training_type_columns.sql

-- First, check if you have any types in training_type table
-- SELECT * FROM training_type;

-- Example: Update courses with code starting with 'BAS-' to Basic type (assuming id=1)
-- UPDATE training_courses 
-- SET type_id = 1, num = CAST(SUBSTRING(code, 5, 3) AS INT)
-- WHERE code LIKE 'BAS-%';

-- Example: Update courses with code starting with 'PRE-' to Premium type (assuming id=2)
-- UPDATE training_courses 
-- SET type_id = 2, num = CAST(SUBSTRING(code, 5, 3) AS INT)
-- WHERE code LIKE 'PRE-%';

-- Example: Update courses with code starting with 'ADV-' to Advanced type (assuming id=3)
-- UPDATE training_courses 
-- SET type_id = 3, num = CAST(SUBSTRING(code, 5, 3) AS INT)
-- WHERE code LIKE 'ADV-%';

-- OR: Manually set a default type for all existing courses
-- UPDATE training_courses 
-- SET type_id = 1  -- Set all to Basic type
-- WHERE type_id IS NULL;

-- IMPORTANT: You need to first check your training_type table to see what IDs exist
-- Then update the codes above accordingly
