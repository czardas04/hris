-- Check if schedules column exists in training_plan_details table
-- And show sample data

-- Check column existence
SELECT 
    COLUMN_NAME,
    DATA_TYPE,
    CHARACTER_MAXIMUM_LENGTH,
    IS_NULLABLE
FROM INFORMATION_SCHEMA.COLUMNS
WHERE TABLE_NAME = 'training_plan_details' 
AND COLUMN_NAME = 'schedules';

-- Show sample data from training_plan_details to see schedules column
SELECT TOP 5
    id,
    training_plan_id,
    training_course_id,
    project_classes_count,
    schedules,
    LEN(schedules) as schedules_length,
    CASE 
        WHEN schedules IS NULL THEN 'NULL'
        WHEN schedules = '' THEN 'EMPTY STRING'
        ELSE 'HAS DATA'
    END as schedules_status
FROM training_plan_details
WHERE training_plan_id = 18
ORDER BY id DESC;
