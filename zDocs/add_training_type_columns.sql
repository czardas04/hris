-- Add type_id and num columns to training_courses table
-- This enables automatic course code generation based on training type

-- Add type_id column (foreign key reference to training_type table)
ALTER TABLE training_courses 
ADD type_id INT NULL;

-- Add num column to store the sequential number for each type
ALTER TABLE training_courses 
ADD num INT NULL;

-- Add index for better query performance
CREATE INDEX idx_training_courses_type_id ON training_courses(type_id);

-- Note: The code column already exists and will store the formatted code (e.g., BAS-001)
-- The num column stores the integer value (e.g., 1)
-- The type_id references the training_type table
