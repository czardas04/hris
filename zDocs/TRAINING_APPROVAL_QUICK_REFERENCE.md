# Training Approval Quick Reference Guide

## Status Codes at a Glance

| Code | Status Name | Badge Color | Next Action | Changes To |
|------|------------|-------------|-------------|------------|
| FR | For Review | 🟠 Orange | Reviewer approves | R |
| R | Reviewed | 🟢 Green | Move to notation | FN |
| FN | For Notation | 🔵 Blue | Noter approves | FVP |
| FVP | For VP Approval | 🔷 Dark Blue | VP approves | FAP |
| FAP | For All Approvers | 🟠 Orange | All 3 approve | X |
| X | Completed | 🟢 Green | Done! | - |
| D | Disapproved | 🔴 Red | Rejected | - |
| C | Cancelled | ⚫ Gray | Cancelled | - |

---

## Approval Flow Diagram

```
┌──────────────────────────────────────────────────────────────────┐
│                    TRAINING PLAN APPROVAL WORKFLOW                │
└──────────────────────────────────────────────────────────────────┘

┌─────────────┐
│   FR        │  📝 For Review
│ (For Review)│  ▶ Reviewer must approve
└──────┬──────┘
       │ ✅ Approve
       ▼
┌─────────────┐
│   R         │  ✔️  Reviewed  
│ (Reviewed)  │  ▶ Ready to move forward
└──────┬──────┘
       │ 🔄 Move to Notation
       ▼
┌─────────────┐
│   FN        │  📋 For Notation
│(For Notation)│  ▶ Noter must approve
└──────┬──────┘
       │ ✅ Approve
       ▼
┌─────────────┐
│   FVP       │  👔 For VP Approval
│  (For VP)   │  ▶ VP must approve
└──────┬──────┘
       │ ✅ Approve
       ▼
┌─────────────┐
│   FAP       │  👥 For All Approvers
│(For All)    │  ▶ Need ALL THREE:
└──────┬──────┘    • ASPAC ✅
       │           • Alkhemy ✅
       │           • Superhawk ✅
       │ (Parallel - any order)
       │
       │ When all 3 ✅
       ▼
┌─────────────┐
│   X         │  🎉 Completed!
│ (Completed) │  ▶ All approvals done
└─────────────┘

       ❌ Reject at any level → D (Disapproved)
       🚫 Cancel at any level → C (Cancelled)
```

---

## FAP Level Detail (Parallel Approvals)

```
┌────────────────────────────────────────────────────┐
│          FAP - FOR ALL APPROVERS                    │
│                                                     │
│  ┌───────────────┐  ┌───────────────┐  ┌─────────┐│
│  │   ASPAC       │  │   Alkhemy     │  │Superhawk││
│  │   Approver    │  │   Approver    │  │Approver ││
│  └───────┬───────┘  └───────┬───────┘  └────┬────┘│
│          │                  │                │     │
│          ✅                 ✅               ✅    │
│          │                  │                │     │
│          └──────────────────┴────────────────┘     │
│                      │                             │
│                      ▼                             │
│           ┌────────────────────┐                   │
│           │   All Approved?    │                   │
│           │   Status → X       │                   │
│           └────────────────────┘                   │
└────────────────────────────────────────────────────┘

✨ KEY POINTS:
• Approvals can happen in ANY ORDER
• Status stays FAP until ALL THREE approve
• Progress shown: "Approved by: ASPAC, Alkhemy" 
• When 3rd approver approves → Status changes to X
```

---

## Button Actions by Status

### FR (For Review)
- 👁️ **View** - See plan details
- ✅ **Approve** - Change to R (Reviewed)
- ❌ **Reject** - Change to D (with reason)
- 🚫 **Cancel** - Change to C (with reason)

### FN (For Notation)
- 👁️ **View** - See plan details
- ✅ **Approve** - Change to FVP
- ❌ **Reject** - Change to D (with reason)
- 🚫 **Cancel** - Change to C (with reason)

### FVP (For VP Approval)
- 👁️ **View** - See plan details
- ✅ **Approve** - Change to FAP
- ❌ **Reject** - Change to D (with reason)
- 🚫 **Cancel** - Change to C (with reason)

### FAP (For All Approvers)
- 👁️ **View** - See plan details
- ✅ **Approve** - Record your approval (→ X if last one)
- ❌ **Reject** - Change to D (with reason)
- 🚫 **Cancel** - Change to C (with reason)

### X (Completed)
- 👁️ **View** - See plan details only
- ℹ️ No approval actions available

### D (Disapproved) / C (Cancelled)
- 👁️ **View** - See plan details and reason
- ℹ️ No approval actions available

---

## Database Columns Quick Reference

### Approver Columns:
```
reviewer             VARCHAR(255)  -- FR → R
noter                VARCHAR(255)  -- FN → FVP  
vp_approver          VARCHAR(255)  -- FVP → FAP
aspac_approver       VARCHAR(255)  -- FAP level
alkhemy_approver     VARCHAR(255)  -- FAP level
superhawk_approver   VARCHAR(255)  -- FAP level
```

### Date Columns:
```
reviewed_date            DATETIME  -- When FR → R
noter_date               DATETIME  -- When FN → FVP
vp_approved_date         DATETIME  -- When FVP → FAP
aspac_approved_date      DATETIME  -- ASPAC approval
alkhemy_approved_date    DATETIME  -- Alkhemy approval
superhawk_approved_date  DATETIME  -- Superhawk approval
completed_date           DATETIME  -- When → X
cancelled_date           DATETIME  -- When → C
```

### Other Columns:
```
status              VARCHAR(255)  -- Current status code
rejection_reason    VARCHAR(MAX)  -- Why rejected/cancelled
created_at          DATETIME      -- Record created
updated_at          DATETIME      -- Last modified
```

---

## API Endpoint Summary

### 1. Get Training Plans for Approval
```
POST /api/training.php?action=getTrainingPlansForApproval

Response:
{
  "status": "success",
  "data": [
    {
      "id": 1,
      "status": "FAP",
      "aspac_approved_date": "2025-11-01 10:00:00",
      "alkhemy_approved_date": null,
      "superhawk_approved_date": null,
      ...
    }
  ]
}
```

### 2. Approve Training Plan
```
POST /api/training.php?action=approveTrainingPlan

Body:
{
  "planId": 1,
  "currentStatus": "FAP",
  "nextStatus": "FAP"
}

Response:
{
  "status": "success",
  "finalStatus": "X",  // or "FAP" if more approvals needed
  "allApproved": true  // or false
}
```

### 3. Reject Training Plan
```
POST /api/training.php?action=rejectTrainingPlan

Body:
{
  "planId": 1,
  "reason": "Budget constraints",
  "newStatus": "D"
}

Response:
{
  "status": "success",
  "message": "Training plan rejected successfully"
}
```

### 4. Cancel Training Plan
```
POST /api/training.php?action=cancelTrainingPlan

Body:
{
  "planId": 1,
  "reason": "Changed priorities",
  "newStatus": "C"
}

Response:
{
  "status": "success",
  "message": "Training plan cancelled successfully"
}
```

---

## Filter Dropdown Options

```
Training Plan Approvals Tab

Status Filter:
┌─────────────────────────┐
│ All Status              │ ← Shows all
│ For Review (FR)         │ ← Orange badge
│ For Notation (FN)       │ ← Blue badge
│ For VP Approval (FVP)   │ ← Dark blue badge
│ For All Approvers (FAP) │ ← Orange badge
│ Completed (X)           │ ← Green badge
│ Cancelled (C)           │ ← Gray badge
└─────────────────────────┘

Note: D (Disapproved) and R (Reviewed) are excluded from approval lists
```

---

## Common Queries

### Get all plans needing approval:
```sql
SELECT * FROM training_plan 
WHERE status IN ('FR', 'FN', 'FVP', 'FAP')
ORDER BY created_at DESC;
```

### Get plans at FAP level with approval progress:
```sql
SELECT 
    id,
    tp_year,
    CASE WHEN aspac_approved_date IS NOT NULL THEN 'Yes' ELSE 'No' END AS aspac_approved,
    CASE WHEN alkhemy_approved_date IS NOT NULL THEN 'Yes' ELSE 'No' END AS alkhemy_approved,
    CASE WHEN superhawk_approved_date IS NOT NULL THEN 'Yes' ELSE 'No' END AS superhawk_approved
FROM training_plan
WHERE status = 'FAP';
```

### Get completed plans:
```sql
SELECT * FROM training_plan 
WHERE status = 'X'
ORDER BY completed_date DESC;
```

### Get rejected/cancelled plans:
```sql
SELECT id, tp_year, status, rejection_reason 
FROM training_plan 
WHERE status IN ('D', 'C')
ORDER BY updated_at DESC;
```

---

## Troubleshooting

### Tab redirects to home?
✅ **Fixed!** Using `href="javascript:void(0)"` and `$event.preventDefault()`

### Status badge not showing?
✅ Check `getStatusClass()` includes your status code

### Approval button not appearing?
✅ Check ng-if condition includes status in array: `['FR', 'FN', 'FVP', 'FAP']`

### FAP progress not showing?
✅ Verify `getApprovalProgress()` function is called
✅ Check if approval date columns are populated

### API returns error?
✅ Check SQL Server connection
✅ Verify table columns exist (run migration SQL)
✅ Check PHP error logs

---

**Quick Tip:** Use `v_training_plan_approvals` view for comprehensive queries!

**Last Updated:** November 4, 2025
