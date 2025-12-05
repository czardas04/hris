-- ================================================================
-- Add Missing Columns for Training Approval Workflow
-- Date: November 4, 2025
-- ================================================================
-- This script adds only the missing columns needed for the approval workflow
-- Based on existing table structure shown in SQL Server Management Studio
-- ================================================================

USE hris_plus;
GO

PRINT '================================================================';
PRINT 'Adding Missing Approval Workflow Columns';
PRINT '================================================================';
PRINT '';

-- Add reviewer column (for FR -> R transition)
IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('training_plan') AND name = 'reviewer')
BEGIN
    ALTER TABLE training_plan ADD reviewer VARCHAR(255) NULL;
    PRINT '✓ Column reviewer added';
END
ELSE
BEGIN
    PRINT '○ Column reviewer already exists';
END
GO

-- Add noter column (for FN status)
IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('training_plan') AND name = 'noter')
BEGIN
    ALTER TABLE training_plan ADD noter VARCHAR(255) NULL;
    PRINT '✓ Column noter added';
END
ELSE
BEGIN
    PRINT '○ Column noter already exists';
END
GO

-- Add noter_date column (for FN -> FVP transition)
IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('training_plan') AND name = 'noter_date')
BEGIN
    ALTER TABLE training_plan ADD noter_date DATETIME NULL;
    PRINT '✓ Column noter_date added';
END
ELSE
BEGIN
    PRINT '○ Column noter_date already exists';
END
GO

-- Add rejection_reason column
IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('training_plan') AND name = 'rejection_reason')
BEGIN
    ALTER TABLE training_plan ADD rejection_reason VARCHAR(MAX) NULL;
    PRINT '✓ Column rejection_reason added';
END
ELSE
BEGIN
    PRINT '○ Column rejection_reason already exists';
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

-- Add completed_date column (when status becomes X)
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
PRINT '================================================================';
PRINT 'Migration Complete!';
PRINT '================================================================';
PRINT '';
PRINT 'Columns added:';
PRINT '  1. reviewer         - Employee who reviews (FR->R)';
PRINT '  2. noter            - Employee who notes (FN status)';
PRINT '  3. noter_date       - Date when noted (FN->FVP)';
PRINT '  4. rejection_reason - Reason for disapproval';
PRINT '  5. cancelled_date   - Date when cancelled';
PRINT '  6. completed_date   - Date when fully approved';
PRINT '';
PRINT 'Status Workflow:';
PRINT '  FR  -> For Review (reviewer approves)';
PRINT '  R   -> Reviewed';
PRINT '  FN  -> For Notation (noter approves)';
PRINT '  FVP -> For VP Approval';
PRINT '  FAP -> For All Approvers (parallel)';
PRINT '  X   -> Completed';
PRINT '  D   -> Disapproved';
PRINT '  C   -> Cancelled';
PRINT '';
PRINT 'You can now refresh the Training Approvals page!';
PRINT '================================================================';
GO
