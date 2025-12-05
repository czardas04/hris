-- ================================================================
-- Training Plan Multi-Level Approval Workflow Update
-- Date: November 4, 2025
-- ================================================================
-- This script adds additional columns needed for the multi-level 
-- approval workflow and documents the status codes.
--
-- STATUS CODES WORKFLOW:
-- ----------------------
-- FR  -> For Review (1st level) -> Approved to: R
-- R   -> Reviewed (completed 1st level)
-- FN  -> For Notation (2nd level) -> Approved to: FVP
-- FVP -> For VP Approval (3rd level) -> Approved to: FAP
-- FAP -> For All Approvers (4th level - parallel) -> Approved to: X
-- X   -> Completed (all approvals done)
-- D   -> Disapproved (rejected at any level)
-- C   -> Cancelled (plan cancelled)
--
-- APPROVERS AT FAP LEVEL (Must all approve):
-- - ASPAC Approver
-- - Alkhemy Approver  
-- - Superhawk Approver
-- ================================================================

USE hris_plus;
GO

-- Add rejection/cancellation reason column if not exists
IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('training_plan') AND name = 'rejection_reason')
BEGIN
    ALTER TABLE training_plan
    ADD rejection_reason VARCHAR(MAX) NULL;
    
    PRINT 'Column rejection_reason added to training_plan table';
END
ELSE
BEGIN
    PRINT 'Column rejection_reason already exists in training_plan table';
END
GO

-- Add reviewed_date column if not exists (for R status)
IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('training_plan') AND name = 'reviewed_date')
BEGIN
    ALTER TABLE training_plan
    ADD reviewed_date DATETIME NULL;
    
    PRINT 'Column reviewed_date added to training_plan table';
END
ELSE
BEGIN
    PRINT 'Column reviewed_date already exists in training_plan table';
END
GO

-- Ensure approver columns exist (should already be there from training_module.md)
-- vp_approver, aspac_approver, alkhemy_approver, superhawk_approver

-- Ensure approval date columns exist
IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('training_plan') AND name = 'vp_approved_date')
BEGIN
    ALTER TABLE training_plan
    ADD vp_approved_date DATETIME NULL;
    
    PRINT 'Column vp_approved_date added to training_plan table';
END
ELSE
BEGIN
    PRINT 'Column vp_approved_date already exists in training_plan table';
END
GO

IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('training_plan') AND name = 'aspac_approved_date')
BEGIN
    ALTER TABLE training_plan
    ADD aspac_approved_date DATETIME NULL;
    
    PRINT 'Column aspac_approved_date added to training_plan table';
END
ELSE
BEGIN
    PRINT 'Column aspac_approved_date already exists in training_plan table';
END
GO

IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('training_plan') AND name = 'alkhemy_approved_date')
BEGIN
    ALTER TABLE training_plan
    ADD alkhemy_approved_date DATETIME NULL;
    
    PRINT 'Column alkhemy_approved_date added to training_plan table';
END
ELSE
BEGIN
    PRINT 'Column alkhemy_approved_date already exists in training_plan table';
END
GO

IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('training_plan') AND name = 'superhawk_approved_date')
BEGIN
    ALTER TABLE training_plan
    ADD superhawk_approved_date DATETIME NULL;
    
    PRINT 'Column superhawk_approved_date added to training_plan table';
END
ELSE
BEGIN
    PRINT 'Column superhawk_approved_date already exists in training_plan table';
END
GO

-- Add reviewer column (for FR -> R transition)
IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('training_plan') AND name = 'reviewer')
BEGIN
    ALTER TABLE training_plan
    ADD reviewer VARCHAR(255) NULL;
    
    PRINT 'Column reviewer added to training_plan table';
END
ELSE
BEGIN
    PRINT 'Column reviewer already exists in training_plan table';
END
GO

-- Add noter column (for FN status)
IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('training_plan') AND name = 'noter')
BEGIN
    ALTER TABLE training_plan
    ADD noter VARCHAR(255) NULL;
    
    PRINT 'Column noter added to training_plan table';
END
ELSE
BEGIN
    PRINT 'Column noter already exists in training_plan table';
END
GO

-- Add noter_date column (for FN -> FVP transition)
IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('training_plan') AND name = 'noter_date')
BEGIN
    ALTER TABLE training_plan
    ADD noter_date DATETIME NULL;
    
    PRINT 'Column noter_date added to training_plan table';
END
ELSE
BEGIN
    PRINT 'Column noter_date already exists in training_plan table';
END
GO

-- Add cancelled_date column
IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('training_plan') AND name = 'cancelled_date')
BEGIN
    ALTER TABLE training_plan
    ADD cancelled_date DATETIME NULL;
    
    PRINT 'Column cancelled_date added to training_plan table';
END
ELSE
BEGIN
    PRINT 'Column cancelled_date already exists in training_plan table';
END
GO

-- Add completed_date column (when status becomes X)
IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('training_plan') AND name = 'completed_date')
BEGIN
    ALTER TABLE training_plan
    ADD completed_date DATETIME NULL;
    
    PRINT 'Column completed_date added to training_plan table';
END
ELSE
BEGIN
    PRINT 'Column completed_date already exists in training_plan table';
END
GO

-- Create index on status for faster querying
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = 'idx_training_plan_status' AND object_id = OBJECT_ID('training_plan'))
BEGIN
    CREATE INDEX idx_training_plan_status ON training_plan(status);
    PRINT 'Index idx_training_plan_status created on training_plan table';
END
ELSE
BEGIN
    PRINT 'Index idx_training_plan_status already exists on training_plan table';
END
GO

-- Create a view for easier querying of training plans with full approval status
IF OBJECT_ID('v_training_plan_approvals', 'V') IS NOT NULL
    DROP VIEW v_training_plan_approvals;
GO

CREATE VIEW v_training_plan_approvals AS
SELECT 
    tp.id,
    tp.tp_year,
    tp.status,
    tp.prepared_by,
    tp.noted_by,
    tp.reviewer,
    tp.noter,
    tp.vp_approver,
    tp.aspac_approver,
    tp.alkhemy_approver,
    tp.superhawk_approver,
    tp.reviewed_date,
    tp.noted_date,
    tp.noter_date,
    tp.vp_approved_date,
    tp.aspac_approved_date,
    tp.alkhemy_approved_date,
    tp.superhawk_approved_date,
    tp.completed_date,
    tp.cancelled_date,
    tp.rejection_reason,
    tp.created_at,
    tp.updated_at,
    -- Calculated fields
    CASE 
        WHEN tp.status = 'FR' THEN 'For Review'
        WHEN tp.status = 'R' THEN 'Reviewed'
        WHEN tp.status = 'FN' THEN 'For Notation'
        WHEN tp.status = 'FVP' THEN 'For VP Approval'
        WHEN tp.status = 'FAP' THEN 'For All Approvers'
        WHEN tp.status = 'X' THEN 'Completed'
        WHEN tp.status = 'D' THEN 'Disapproved'
        WHEN tp.status = 'C' THEN 'Cancelled'
        ELSE tp.status
    END AS status_display,
    -- Count of approvers who have approved at FAP level
    (CASE WHEN tp.aspac_approved_date IS NOT NULL THEN 1 ELSE 0 END +
     CASE WHEN tp.alkhemy_approved_date IS NOT NULL THEN 1 ELSE 0 END +
     CASE WHEN tp.superhawk_approved_date IS NOT NULL THEN 1 ELSE 0 END) AS fap_approvals_count,
    -- Check if all approvers have approved
    CASE 
        WHEN tp.aspac_approved_date IS NOT NULL 
         AND tp.alkhemy_approved_date IS NOT NULL 
         AND tp.superhawk_approved_date IS NOT NULL 
        THEN 1 
        ELSE 0 
    END AS all_fap_approved
FROM training_plan tp;
GO

PRINT '============================================';
PRINT 'Training Plan Approval Workflow Update Complete!';
PRINT '============================================';
PRINT '';
PRINT 'Status Codes Reference:';
PRINT 'FR  = For Review (1st approval)';
PRINT 'R   = Reviewed (1st approved)';
PRINT 'FN  = For Notation (2nd approval)';
PRINT 'FVP = For VP Approval (3rd approval)';
PRINT 'FAP = For All Approvers (4th - parallel approvals)';
PRINT 'X   = Completed (all approved)';
PRINT 'D   = Disapproved';
PRINT 'C   = Cancelled';
PRINT '';
PRINT 'View created: v_training_plan_approvals';
PRINT '============================================';
GO
