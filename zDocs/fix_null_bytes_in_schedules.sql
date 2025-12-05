ff-- Fix corrupted JSON in schedules column by removing NULL bytes
-- Run this to clean the existing data

UPDATE training_plan_details
SET schedules = REPLACE(CAST(schedules AS NVARCHAR(MAX)), CHAR(0), '')
WHERE schedules IS NOT NULL 
AND schedules LIKE '%' + CHAR(0) + '%';

-- Check the result
SELECT id, training_plan_id, 
       LEN(schedules) as schedules_length,
       CASE WHEN schedules LIKE '%' + CHAR(0) + '%' THEN 'HAS NULL BYTES' ELSE 'CLEAN' END as status
FROM training_plan_details
WHERE id = 83;
