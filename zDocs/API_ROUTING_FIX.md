# API Routing Fix - Training Approval Endpoints

## Issue
**Error:** 404 Page Not Found when calling `/api/index.php/getTrainingPlansForApproval`

**Root Cause:** The 4 new training approval API endpoints were implemented in `api/training.php` but were not registered in the Slim router (`api/index.php`).

## Solution

Added the missing route registrations to `api/index.php`:

```php
// Training Approval Workflow API - 251104
$app->post('/getTrainingPlansForApproval', 'getTrainingPlansForApproval');
$app->post('/approveTrainingPlan', 'approveTrainingPlan');
$app->post('/rejectTrainingPlan', 'rejectTrainingPlan');
$app->post('/cancelTrainingPlan', 'cancelTrainingPlan');
```

## Changes Made

### File: `api/index.php`
**Location:** Lines 558-561 (before `$app->run();`)

Added 4 new POST route registrations that map to the functions already implemented in `api/training.php`.

## Verification

The following routes are now available:

1. **GET Training Plans for Approval**
   - URL: `POST /api/index.php/getTrainingPlansForApproval`
   - Function: `getTrainingPlansForApproval()` in `api/training.php`
   - Purpose: Fetches all training plans with approval statuses (FR, FN, FVP, FAP)

2. **Approve Training Plan**
   - URL: `POST /api/index.php/approveTrainingPlan`
   - Function: `approveTrainingPlan()` in `api/training.php`
   - Purpose: Advances training plan to next approval level

3. **Reject Training Plan**
   - URL: `POST /api/index.php/rejectTrainingPlan`
   - Function: `rejectTrainingPlan()` in `api/training.php`
   - Purpose: Sets training plan status to 'D' (Disapproved)

4. **Cancel Training Plan**
   - URL: `POST /api/index.php/cancelTrainingPlan`
   - Function: `cancelTrainingPlan()` in `api/training.php`
   - Purpose: Sets training plan status to 'C' (Cancelled)

## How Slim Routing Works

1. `api/index.php` requires `training.php` at line 5
2. Route registration: `$app->post('/getTrainingPlansForApproval', 'getTrainingPlansForApproval')`
3. When a POST request hits `/api/index.php/getTrainingPlansForApproval`, Slim:
   - Matches the route pattern
   - Calls the function `getTrainingPlansForApproval()` from `training.php`
   - Returns the JSON response

## Testing

Now you can test the API endpoints:

```bash
# Test getTrainingPlansForApproval
curl -X POST http://localhost/HRIS-Plus-Version-3.0/api/index.php/getTrainingPlansForApproval

# Test approveTrainingPlan
curl -X POST http://localhost/HRIS-Plus-Version-3.0/api/index.php/approveTrainingPlan \
  -d "plan_id=118&current_user_id=00-046"

# Test rejectTrainingPlan
curl -X POST http://localhost/HRIS-Plus-Version-3.0/api/index.php/rejectTrainingPlan \
  -d "plan_id=118&rejection_reason=Not approved"

# Test cancelTrainingPlan
curl -X POST http://localhost/HRIS-Plus-Version-3.0/api/index.php/cancelTrainingPlan \
  -d "plan_id=118"
```

## Files Modified
- ✅ `api/index.php` - Added 4 route registrations

## Files Referenced (No Changes)
- `api/training.php` - Contains the 4 function implementations
- `app/services/adminFactory.js` - Contains the 4 service methods
- `app/controllers/trainingApprovalsController.js` - Calls adminFactory methods

## Status
✅ **COMPLETE** - All routes registered and ready to use.

## Date
November 4, 2025
