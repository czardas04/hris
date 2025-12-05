-- ================================================================
-- Add Only Missing Columns: cancelled_date and completed_date
-- Date: November 4, 2025
-- ================================================================

USE hris_plus;
GO

-- Add cancelled_by column
IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('training_plan') AND name = 'cancelled_by')
BEGIN
    ALTER TABLE training_plan ADD cancelled_by VARCHAR(255) NULL;
    PRINT '✓ Column cancelled_by added';
END
ELSE
BEGIN
    PRINT '○ Column cancelled_by already exists';
END
GO

-- Add cancelled_date column
IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('training_plan') AND name = 'cancelled_date')
BEGIN
    ALTER TABLE training_plan ADD cancelled_date DATETIME NULL;
    PRINT '✓ Column cancelled_date added';
END
ELSE
BEGIN
    PRINT '○ Column cancelled_date already exists';
END
GO

-- Add completed_date column
IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('training_plan') AND name = 'completed_date')
BEGIN
    ALTER TABLE training_plan ADD completed_date DATETIME NULL;
    PRINT '✓ Column completed_date added';
END
ELSE
BEGIN
    PRINT '○ Column completed_date already exists';
END
GO

PRINT '';
PRINT '✓ Migration complete!';
PRINT '';
