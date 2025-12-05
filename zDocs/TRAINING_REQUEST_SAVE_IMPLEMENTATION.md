# Training Request Save Implementation

## Overview
Implemented feature to save training requests to the `training_plan_request` table when a training plan is saved or submitted.

## Date Implemented
November 27, 2025

## Changes Made

### 1. Modal UI Simplification (`training-plan-view.html`)

**Location:** Lines 1003-1083

**Changes:**
- Changed modal header color from green (#5cb85c) to primary blue (#337ab7)
- Changed button text from "Submit Request" to "Add"
- Changed button class from `btn-success` to `btn-primary`
- Removed unnecessary fields:
  - Training Provider
  - Preferred Schedule/Date
  - Section/Unit
  - Justification/Reason for Request
- Made cost_per_pax field readonly (auto-calculated)
- Updated validation to only require: name, description, and class_hours

**Simplified Form Fields:**
1. **Training Name*** (required) - text input
2. **Description*** (required) - textarea
3. **Total No. of Class Hours*** (required) - number input
4. **Cost Per Hour (Php)** (optional) - number input
5. **Training Cost Per Pax (Php)** (readonly, auto-calculated) - number input

### 2. Controller Updates (`trainingPlanController.js`)

#### A. Auto-Calculation Feature

**Location:** Lines 5264-5284 (`openRequestTrainingModal` function)

**Implementation:**
```javascript
// Auto-calculate cost_per_pax when class_hours or cost_per_hour changes
$scope.$watch('[trainingRequest.class_hours, trainingRequest.cost_per_hour]', function() {
    if ($scope.trainingRequest.class_hours && $scope.trainingRequest.cost_per_hour) {
        $scope.trainingRequest.cost_per_pax = $scope.trainingRequest.class_hours * $scope.trainingRequest.cost_per_hour;
    } else {
        $scope.trainingRequest.cost_per_pax = null;
    }
}, true);
```

**Formula:** `cost_per_pax = class_hours × cost_per_hour`

#### B. Simplified Training Request Object

**Location:** Lines 5286-5341 (`submitTrainingRequest` function)

**Removed Fields:**
- provider
- preferred_schedule
- section
- justification

**Retained Fields:**
- name (from trainingRequest.name)
- description (from trainingRequest.description)
- class_hours (from trainingRequest.class_hours)
- cost_per_hour (from trainingRequest.cost_per_hour)
- cost_per_pax (auto-calculated)

#### C. Training Request Filtering and Save Logic

**Location:** Lines 5479-5519 (`saveTrainingPlanWithStatus` function)

**Implementation:**
1. **Filter Training Requests:**
   - Loop through all courseParticipants
   - Check if each course is a training request (is_request flag)
   - Separate into two arrays:
     - `trainingRequests[]` - for requests
     - `participantsToSave[]` - for regular courses

2. **Training Request Structure:**
```javascript
{
    name: requestData.request_name,
    description: requestData.request_description,
    class_hours: requestData.request_class_hours,
    cost_per_hour: requestData.request_cost_per_hour,
    cost_per_pax: requestData.request_cost_per_pax,
    participants: [emp_codes array]
}
```

#### D. Save Training Requests - UPDATE Mode

**Location:** Lines 5537-5555

**Implementation:**
```javascript
// Save training requests if any
if (trainingRequests.length > 0) {
    var requestData = {
        training_plan_id: $scope.selectedMasterPlan.id,
        training_plan_div_id: $scope.planDivId,
        requests: trainingRequests
    };
    
    adminFactory.saveTrainingPlanRequests(requestData)
        .then(function(requestResponse) {
            if (!requestResponse.data || !requestResponse.data.success) {
                console.error('Error saving training requests:', requestResponse.data);
            }
        }, function(error) {
            console.error('Error saving training requests:', error);
        });
}
```

**Success Message Enhancement:**
- Shows count of training requests: `"X training request(s) included"`

#### E. Save Training Requests - CREATE Mode

**Location:** Lines 5617-5635

**Implementation:**
- Same logic as UPDATE mode
- Saves requests after creating new training_plan_div
- Uses newly created $scope.planDivId

### 3. API Function (`api/training.php`)

**Location:** Lines 3454-3514

**Function:** `saveTrainingPlanRequests()`

**Already Implemented** - No changes needed

**Logic:**
1. Receives: training_plan_id, training_plan_div_id, requests[]
2. Begins transaction
3. Deletes existing requests for this training_plan_div_id
4. Inserts new requests
5. Commits transaction

**Database Columns:**
- name
- description
- class_hours
- cost_per_hour
- cost_per_pax
- participants (JSON encoded)
- training_plan_id
- training_plan_div_id

### 4. Service Factory (`adminFactory.js`)

**Location:** Lines 5367-5375

**Already Implemented** - No changes needed

```javascript
adminFactory.saveTrainingPlanRequests = function(data) {
    return $http({
        method: 'POST',
        url: urlBase + '/saveTrainingPlanRequests',
        data: data
    });
};
```

### 5. API Route (`api/index.php`)

**Location:** Line 560

**Already Implemented** - No changes needed

```php
$app->post('/saveTrainingPlanRequests', 'saveTrainingPlanRequests');
```

## Complete Workflow

### User Flow:
1. User clicks "Request Training" button
2. Modal opens with simplified form (blue header)
3. User enters:
   - Training name (required)
   - Description (required)
   - Class hours (required)
   - Cost per hour (optional)
4. Cost per pax auto-calculates (class_hours × cost_per_hour)
5. User clicks "Add" button
6. Request added locally to planDetails array with `is_request: true`
7. Request appears under "Training Request" banner/group
8. User can add participants (uses hierarchical filtering)
9. When user saves/submits training plan:
   - Regular courses saved to training_plan_details
   - Training requests saved to training_plan_request table
10. Success message shows: "X training request(s) included"

### Technical Flow:
```
submitTrainingRequest()
    ↓
Add to planDetails with is_request: true
    ↓
updateGroupedDetails() - groups under "Training Request"
    ↓
User adds participants (hierarchical filtering)
    ↓
saveTrainingPlanWithStatus()
    ↓
Filter requests vs regular courses
    ↓
Save training_plan_div + regular participants
    ↓
If trainingRequests.length > 0
    ↓
adminFactory.saveTrainingPlanRequests()
    ↓
API: saveTrainingPlanRequests()
    ↓
DELETE existing + INSERT new requests
    ↓
Success message with request count
```

## Database Schema

**Table:** `training_plan_request`

| Column | Type | Description |
|--------|------|-------------|
| id | int (PK, auto-increment) | Primary key |
| name | varchar | Training name |
| description | text | Training description |
| class_hours | int | Number of class hours |
| cost_per_hour | decimal | Cost per hour amount |
| cost_per_pax | decimal | Auto-calculated: class_hours × cost_per_hour |
| participants | text (JSON) | Array of emp_codes |
| training_plan_id | int (FK) | Foreign key to training_plan |
| training_plan_div_id | int (FK) | Foreign key to training_plan_division |

## Key Features

### 1. Auto-Calculation
- **Formula:** `cost_per_pax = class_hours × cost_per_hour`
- **Implementation:** AngularJS $watch on both fields
- **Behavior:** 
  - Calculates when both values present
  - Clears when either value removed
  - Field is readonly (user cannot edit)

### 2. Hierarchical Filtering
Training requests use same employee filtering as regular courses:
- If user has sect_code → filter by section
- Else if user has div_code → filter by division
- Else if user has dept_code → filter by department

### 3. Simplified UI
- Primary blue color (matches system theme)
- "Add" button (not "Submit Request") - clarifies local action
- Only 5 fields (removed 4 unnecessary fields)
- Cleaner, more focused form

### 4. Participant Management
- Training requests can have participants just like regular courses
- Participants saved as JSON array in database
- Loaded and displayed same way as regular course participants

### 5. Status Display
Success message enhanced to show:
- Total participant count
- Training request count (if any)
- Training plan status
- Next approver (if submitted)

## Testing Checklist

- [ ] Open Request Training modal → verify blue header
- [ ] Enter class_hours and cost_per_hour → verify auto-calculation
- [ ] Submit with only required fields → verify success
- [ ] Add participants to request → verify hierarchical filtering
- [ ] Save training plan as Draft → verify requests saved
- [ ] Submit training plan for approval → verify requests saved
- [ ] Check database → verify training_plan_request records created
- [ ] Verify participants JSON format in database
- [ ] Load existing plan with requests → verify display
- [ ] Update plan with requests → verify DELETE + INSERT logic

## Files Modified

1. `app/partials/training/training-plan-view.html` (lines 1003-1083)
2. `app/controllers/trainingPlanController.js` (lines 5264-5635)
3. `api/training.php` (lines 3454-3514) - Already existed
4. `api/index.php` (line 560) - Already existed
5. `app/services/adminFactory.js` (lines 5367-5375) - Already existed

## Notes

### Success Message Examples:

**Draft:**
```
✓ Success!
Training plan updated as Draft with 15 participants.
Status: Draft
+ 2 training request(s) included
```

**Submitted:**
```
✓ Success!
Training plan submitted for approval with 15 participants.
Status: Submitted
+ 2 training request(s) included

Next Approver:
John Doe (Department Head)
```

### Error Handling:
- If saveTrainingPlanRequests fails, error logged to console
- Main training plan save still succeeds (requests are optional)
- Future improvement: Consider making request save atomic with main save

### Transaction Safety:
- API uses DELETE + INSERT pattern within transaction
- Ensures no duplicate requests
- Rollback on error

## Future Enhancements

1. **Request Approval Workflow:**
   - Separate approval flow for training requests
   - Request-specific approvers
   - Request status tracking

2. **Request to Course Conversion:**
   - Convert approved requests to actual courses
   - Maintain audit trail

3. **Budget Tracking:**
   - Track cost_per_pax × participant count
   - Budget allocation and monitoring

4. **Request Templates:**
   - Save frequently requested trainings as templates
   - Quick request creation

5. **Atomic Transactions:**
   - Make request save atomic with main plan save
   - Implement proper error handling and rollback

## Related Documentation

- `TRAINING_APPROVAL_IMPLEMENTATION_SUMMARY.md` - Training approval workflow
- `VIEW_SCHEDULES_INTEGRATION.md` - Schedule management
- `schedules_implementation_summary.md` - Schedule feature details
