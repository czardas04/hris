# Training Plan Multi-Level Approval Workflow

## Overview
This document describes the multi-level approval workflow for Training Plans in the HRIS Plus system.

## Status Codes and Workflow

### Status Code Definitions

| Code | Name | Description |
|------|------|-------------|
| `FR` | For Review | Plan is awaiting initial review (1st level) |
| `R` | Reviewed | Plan has been reviewed (1st level completed) |
| `FN` | For Notation | Plan is awaiting notation (2nd level) |
| `FVP` | For VP Approval | Plan is awaiting VP approval (3rd level) |
| `FAP` | For All Approvers | Plan is awaiting approval from all designated approvers (4th level) |
| `X` | Completed | All approvals completed successfully |
| `D` | Disapproved | Plan has been rejected/disapproved |
| `C` | Cancelled | Plan has been cancelled |

### Approval Workflow Sequence

```
┌─────┐    Approve    ┌─────┐    Approve    ┌─────┐    Approve    ┌─────┐    Approve    ┌─────┐
│ FR  │ ────────────> │  R  │ ────────────> │ FN  │ ────────────> │ FVP │ ────────────> │ FAP │
└─────┘               └─────┘               └─────┘               └─────┘               └─────┘
   │                     │                     │                     │                     │
   │ Reject              │ Reject              │ Reject              │ Reject              │ Reject
   ├────────────────────>├────────────────────>├────────────────────>├────────────────────>│
   │                     │                     │                     │                     │
   v                     v                     v                     v                     v
┌─────┐               ┌─────┐               ┌─────┐               ┌─────┐               ┌─────┐
│  D  │               │  D  │               │  D  │               │  D  │               │  D  │
└─────┘               └─────┘               └─────┘               └─────┘               └─────┘

                                                                                           │
                                                                           All Approved    │
                                                                                           v
                                                                                        ┌─────┐
                                                                                        │  X  │
                                                                                        └─────┘
```

### Level 4 (FAP) - Parallel Approvals

When a training plan reaches **FAP** status, it requires approval from **ALL** of the following approvers in **any order**:

1. **ASPAC Approver**
2. **Alkhemy Approver**
3. **Superhawk Approver**

Only when **all three** have approved will the status automatically change to **X (Completed)**.

## Database Schema

### Training Plan Table Columns

#### Approver Columns
- `reviewer` (VARCHAR(255)) - Employee code of the reviewer (FR level)
- `noter` (VARCHAR(255)) - Employee code of the noter (FN level)
- `vp_approver` (VARCHAR(255)) - Employee code of the VP (FVP level)
- `aspac_approver` (VARCHAR(255)) - Employee code of ASPAC approver
- `alkhemy_approver` (VARCHAR(255)) - Employee code of Alkhemy approver
- `superhawk_approver` (VARCHAR(255)) - Employee code of Superhawk approver

#### Approval Date Columns
- `reviewed_date` (DATETIME) - Date when FR → R transition occurred
- `noted_date` (DATETIME) - Date when initial noting occurred
- `noter_date` (DATETIME) - Date when FN → FVP transition occurred
- `vp_approved_date` (DATETIME) - Date when FVP → FAP transition occurred
- `aspac_approved_date` (DATETIME) - Date when ASPAC approved at FAP level
- `alkhemy_approved_date` (DATETIME) - Date when Alkhemy approved at FAP level
- `superhawk_approved_date` (DATETIME) - Date when Superhawk approved at FAP level
- `completed_date` (DATETIME) - Date when all approvals completed (status → X)
- `cancelled_date` (DATETIME) - Date when plan was cancelled

#### Other Columns
- `status` (VARCHAR(255)) - Current status code (FR, R, FN, FVP, FAP, X, D, C)
- `rejection_reason` (VARCHAR(MAX)) - Reason for rejection/disapproval
- `created_at` (DATETIME) - Record creation timestamp
- `updated_at` (DATETIME) - Record last update timestamp

## API Endpoints

### Get Training Plans for Approval
**Endpoint:** `POST /api/training.php?action=getTrainingPlansForApproval`

**Request Body:**
```json
{
  "status_filter": ["FR", "FN", "FVP", "FAP"]
}
```

**Response:**
```json
{
  "status": "success",
  "data": [
    {
      "id": 1,
      "tp_year": "2025",
      "status": "FAP",
      "prepared_by": "EMP001",
      "noter": "EMP002",
      "vp_approver": "EMP003",
      "aspac_approver": "EMP004",
      "alkhemy_approver": null,
      "superhawk_approver": null,
      "aspac_approved_date": "2025-11-01 10:30:00",
      "alkhemy_approved_date": null,
      "superhawk_approved_date": null,
      "created_at": "2025-10-15 08:00:00",
      "updated_at": "2025-11-01 10:30:00"
    }
  ]
}
```

**Notes:** 
- Excludes plans with status `D` (Disapproved) or `R` (Reviewed but not yet moved forward)
- Returns only plans requiring approval action

### Approve Training Plan
**Endpoint:** `POST /api/training.php?action=approveTrainingPlan`

**Request Body:**
```json
{
  "planId": 1,
  "currentStatus": "FAP",
  "nextStatus": "FAP",
  "approverType": "aspac"
}
```

**Logic:**
1. Check current status
2. Determine next status based on workflow rules
3. Update appropriate approver and date columns
4. If FAP level and all three approvers have approved, set status to `X`

**Response:**
```json
{
  "status": "success",
  "message": "Training plan approved successfully",
  "finalStatus": "X",
  "allApproved": true
}
```

### Reject Training Plan
**Endpoint:** `POST /api/training.php?action=rejectTrainingPlan`

**Request Body:**
```json
{
  "planId": 1,
  "reason": "Budget constraints",
  "newStatus": "D"
}
```

**Response:**
```json
{
  "status": "success",
  "message": "Training plan rejected successfully"
}
```

### Cancel Training Plan
**Endpoint:** `POST /api/training.php?action=cancelTrainingPlan`

**Request Body:**
```json
{
  "planId": 1,
  "reason": "Changed priorities",
  "newStatus": "C"
}
```

**Response:**
```json
{
  "status": "success",
  "message": "Training plan cancelled successfully"
}
```

## Frontend Implementation

### Controller: `trainingApprovalsController.js`

#### Key Functions

**1. loadTrainingPlans()**
- Fetches training plans excluding D and R status
- Filters out completed or rejected plans
- Updates badge count for pending approvals

**2. approveTrainingPlan(planId, plan)**
- Handles approval logic based on current status
- Shows appropriate confirmation message
- Determines next status in workflow
- For FAP level, checks if this is the final approval

**3. rejectTrainingPlan(planId)**
- Prompts for rejection reason
- Sets status to D (Disapproved)
- Records rejection reason in database

**4. cancelTrainingPlan(planId)**
- Prompts for cancellation reason
- Sets status to C (Cancelled)
- Records cancellation date

**5. getApprovalProgress(plan)**
- For FAP status plans, shows which approvers have approved
- Displays progress message (e.g., "Approved by: ASPAC, Alkhemy")

**6. Helper Functions**
- `getStatusClass(status)` - Returns Bootstrap label class
- `getStatusDisplayText(status)` - Returns human-readable status
- `canApproveAtCurrentLevel(plan)` - Checks user authorization
- `getCurrentApproverRole()` - Gets current user's approver role

### View: `training-approvals.html`

#### Features
- Three-tab interface (Master Training Plan, Training Plan, Training Enrollment)
- Status filter dropdown with all status codes
- Dynamic status badges with color coding
- Approval progress indicator for FAP level
- Action buttons (View, Approve, Reject, Cancel)

#### Status Color Coding
- `FR` (For Review) - Orange/Warning
- `FN` (For Notation) - Blue/Info
- `FVP` (For VP Approval) - Dark Blue/Primary
- `FAP` (For All Approvers) - Orange/Warning
- `R` (Reviewed) - Green/Success
- `X` (Completed) - Green/Success
- `D` (Disapproved) - Red/Danger
- `C` (Cancelled) - Gray/Default

## Business Rules

### Approval Sequence Rules
1. **Sequential Progression**: Status must progress in order (FR → R → FN → FVP → FAP)
2. **No Skipping**: Cannot skip approval levels
3. **Parallel at FAP**: Only at FAP level can approvals happen in any order
4. **All Required**: At FAP level, all three approvers (ASPAC, Alkhemy, Superhawk) must approve

### Rejection Rules
- Plan can be rejected at any approval level
- Rejection requires a reason
- Rejected plans (status D) are excluded from approval lists
- Rejected plans can potentially be revised and resubmitted (future feature)

### Cancellation Rules
- Plans can be cancelled at any status
- Cancellation requires a reason
- Cancelled plans (status C) are excluded from approval lists
- Cancelled plans cannot be reactivated

## Authorization

### Role-Based Access
Each approval level should be restricted to specific roles:

| Status | Required Role |
|--------|---------------|
| FR → R | Reviewer Role |
| FN → FVP | Noter Role |
| FVP → FAP | VP Role |
| FAP (ASPAC) | ASPAC Approver Role |
| FAP (Alkhemy) | Alkhemy Approver Role |
| FAP (Superhawk) | Superhawk Approver Role |

**Note:** Authorization checking should be implemented in the backend API to ensure users can only approve at their designated level.

## Testing Scenarios

### 1. Normal Flow Test
- Create plan with FR status
- Approve through each level: FR → R → FN → FVP → FAP
- Have all three approvers approve at FAP level
- Verify status becomes X

### 2. Rejection Test
- Create plan at each status level
- Test rejection at each level
- Verify status becomes D
- Verify rejection reason is saved

### 3. Cancellation Test
- Create plan at various status levels
- Test cancellation
- Verify status becomes C
- Verify cancellation reason is saved

### 4. Parallel Approval Test (FAP Level)
- Create plan at FAP status
- Have approvers approve in different orders
- Verify status only changes to X when all three approve
- Test with 1, 2, then 3 approvals

### 5. Authorization Test
- Attempt to approve as unauthorized user
- Verify appropriate error message
- Ensure approval is not recorded

## Migration Steps

1. **Run SQL Migration**
   ```bash
   sqlcmd -S server -d hris_plus -i training_approval_workflow_update.sql
   ```

2. **Update Frontend Files**
   - `app/controllers/trainingApprovalsController.js` ✅
   - `app/partials/approvals/training-approvals.html` ✅

3. **Create Backend API**
   - Implement `getTrainingPlansForApproval`
   - Implement `approveTrainingPlan` with workflow logic
   - Implement `rejectTrainingPlan`
   - Implement `cancelTrainingPlan`

4. **Test Thoroughly**
   - Follow testing scenarios above
   - Verify all transitions work correctly
   - Check authorization rules

## Future Enhancements

1. **Email Notifications**
   - Notify next approver when status changes
   - Notify creator on approval/rejection
   - Notify all stakeholders on completion

2. **Audit Trail**
   - Log all approval actions
   - Track who approved/rejected and when
   - Store approval comments

3. **Resubmission Workflow**
   - Allow rejected plans to be revised
   - Track revision history
   - Reset approval chain on resubmission

4. **Delegation**
   - Allow approvers to delegate approval authority
   - Track delegation chain
   - Set delegation expiry dates

5. **Bulk Approvals**
   - Select multiple plans to approve at once
   - Batch processing for efficiency
   - Approval summary report

---

**Last Updated:** November 4, 2025  
**Version:** 1.0  
**Author:** HRIS Plus Development Team
