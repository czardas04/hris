# API Fixed to Match Actual Database Schema

## Date: November 4, 2025

## Problem
The API functions in `api/training.php` were referencing columns that don't exist in your actual `training_plan` table.

## Your Actual Table Structure
```sql
training_plan columns:
- id
- status
- prepared_by
- noted_by
- reviewed_by          ← (not 'reviewer')
- vp_approver
- aspac_approver
- alkhemy_approver
- superhawk_approver
- noted_date
- reviewed_date
- vp_approved_date
- aspac_approved_date
- alkhemy_approved_date
- superhawk_approved_date
- tp_year
- created_at
- updated_at
- cancelled_date       ← NEW
- completed_date       ← NEW
- cancelled_by         ← NEW
```

## Changes Made to `api/training.php`

### 1. Fixed `getTrainingPlansForApproval()` function
**Changed:**
- `tp.reviewer` → `tp.reviewed_by`
- `tp.noter` → Removed (using `noted_by` instead)
- `tp.noter_date` → Removed (using `noted_date`)
- `tp.rejection_reason` → Removed (column doesn't exist)
- Added `tp.cancelled_date`, `tp.cancelled_by`
- Added LEFT JOIN for `reviewed_by` name

**Fixed SQL:**
```sql
SELECT 
    tp.id,
    tp.tp_year,
    tp.status,
    tp.prepared_by,
    tp.noted_by,
    tp.reviewed_by,           -- Fixed
    tp.vp_approver,
    tp.aspac_approver,
    tp.alkhemy_approver,
    tp.superhawk_approver,
    tp.reviewed_date,
    tp.noted_date,
    tp.vp_approved_date,
    tp.aspac_approved_date,
    tp.alkhemy_approved_date,
    tp.superhawk_approved_date,
    tp.completed_date,        -- Added
    tp.cancelled_date,        -- Added
    tp.cancelled_by,          -- Added
    tp.created_at,
    tp.updated_at,
    preparer.emp_fname + ' ' + preparer.emp_lname as prepared_by_name,
    noter_emp.emp_fname + ' ' + noter_emp.emp_lname as noted_by_name,
    reviewer.emp_fname + ' ' + reviewer.emp_lname as reviewed_by_name
FROM training_plan tp
LEFT JOIN comp201 preparer ON tp.prepared_by = preparer.emp_code
LEFT JOIN comp201 noter_emp ON tp.noted_by = noter_emp.emp_code
LEFT JOIN comp201 reviewer ON tp.reviewed_by = reviewer.emp_code
WHERE tp.status IN ('FR', 'FN', 'FVP', 'FAP')
ORDER BY tp.created_at DESC
```

### 2. Fixed `approveTrainingPlan()` function

**FR → R transition:**
```php
// OLD (wrong):
SET status = ?, reviewer = ?, reviewed_date = ?, updated_at = ?

// NEW (correct):
SET status = ?, reviewed_by = ?, reviewed_date = ?, updated_at = ?
```

**FN → FVP transition:**
```php
// OLD (wrong):
SET status = ?, noter = ?, noter_date = ?, updated_at = ?

// NEW (correct):
SET status = ?, noted_by = ?, noted_date = ?, updated_at = ?
```

### 3. Fixed `rejectTrainingPlan()` function
- Removed `rejection_reason` column (doesn't exist in table)
- Simplified to just update `status` and `updated_at`

```php
UPDATE training_plan 
SET status = 'D',
    updated_at = ?
WHERE id = ?
```

### 4. Fixed `cancelTrainingPlan()` function
- Changed from `rejection_reason` to `cancelled_by`
- Added `cancelled_date`
- Gets current user from session

```php
UPDATE training_plan 
SET status = 'C',
    cancelled_by = ?,
    cancelled_date = ?,
    updated_at = ?
WHERE id = ?
```

## Status Workflow (Remains Unchanged)

```
FR  → For Review         (reviewed_by fills, status → R)
R   → Reviewed          (completed first approval)
FN  → For Notation      (noted_by fills, status → FVP)
FVP → For VP Approval   (vp_approver fills, status → FAP)
FAP → For All Approvers (aspac/alkhemy/superhawk approve)
X   → Completed         (all approved, completed_date set)
D   → Disapproved       (rejected)
C   → Cancelled         (cancelled_by, cancelled_date set)
```

## Files Modified
1. ✅ `api/training.php` - Fixed 4 functions to match actual database schema

## Database Migration Already Run
✅ Added `cancelled_date`, `completed_date`, `cancelled_by` columns

## Testing
Now you should be able to:
1. Refresh the Training Approvals page
2. See your training plan with FR status
3. Approve it without SQL errors

## Next Steps
The page should now work correctly! Try it and let me know if you see any other issues.

