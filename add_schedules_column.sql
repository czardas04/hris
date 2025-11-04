-- Add schedules column to training_plan_details table
-- This column will store multiple schedules as JSON
-- Date: 2025-10-27

USE [your_database_name];
GO

-- Check if column exists before adding
IF NOT EXISTS (
    SELECT * 
    FROM INFORMATION_SCHEMA.COLUMNS 
    WHERE TABLE_NAME = 'training_plan_details' 
    AND COLUMN_NAME = 'schedules'
)
BEGIN
    ALTER TABLE training_plan_details
    ADD schedules NVARCHAR(MAX) NULL;
    
    PRINT 'Column schedules added successfully to training_plan_details table!';
END
ELSE
BEGIN
    PRINT 'Column schedules already exists in training_plan_details table.';
END
GO
