-- Add submitted_by column to training_plan_div table if it doesn't exist
-- October 22, 2025

IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('training_plan_div') AND name = 'submitted_by')
BEGIN
    ALTER TABLE training_plan_div
    ADD submitted_by VARCHAR(255) NULL;
    
    PRINT 'Column submitted_by added to training_plan_div table';
END
ELSE
BEGIN
    PRINT 'Column submitted_by already exists in training_plan_div table';
END
GO
