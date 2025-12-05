-- Add submitted_by and dept_approver columns to training_plan table
-- October 27, 2025
-- These columns store employee codes for signatories on the printed training plan

-- Add submitted_by column (Division Head)
IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('training_plan') AND name = 'submitted_by')
BEGIN
    ALTER TABLE training_plan
    ADD submitted_by VARCHAR(50) NULL;
    
    PRINT 'Column submitted_by added to training_plan table';
END
ELSE
BEGIN
    PRINT 'Column submitted_by already exists in training_plan table';
END
GO

-- Add dept_approver column (Department Head)
IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('training_plan') AND name = 'dept_approver')
BEGIN
    ALTER TABLE training_plan
    ADD dept_approver VARCHAR(50) NULL;
    
    PRINT 'Column dept_approver added to training_plan table';
END
ELSE
BEGIN
    PRINT 'Column dept_approver already exists in training_plan table';
END
GO

-- Add submitted_at column if not exists (to track when plan was submitted)
IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('training_plan') AND name = 'submitted_at')
BEGIN
    ALTER TABLE training_plan
    ADD submitted_at DATETIME NULL;
    
    PRINT 'Column submitted_at added to training_plan table';
END
ELSE
BEGIN
    PRINT 'Column submitted_at already exists in training_plan table';
END
GO

PRINT 'Training plan signatory columns migration completed';
