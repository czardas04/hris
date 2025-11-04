# Schedules Saving - Implementation Summary
Date: October 27, 2025

## Overview
The schedules are now saved as **JSON** in the `schedules` column of the `training_plan_details` table, instead of creating a separate table.

## Database Changes Required

### Step 1: Add the `schedules` column to `training_plan_details` table

Run the SQL script: `add_schedules_column.sql`

```sql
ALTER TABLE training_plan_details
ADD schedules NVARCHAR(MAX) NULL;
```

This adds a column to store schedules as JSON format.

## Backend API Changes (Already Updated)

### 1. `insertTrainingPlan()` function
- Now saves the `schedules` array as JSON in the `schedules` column
- Converts schedules array to JSON using `json_encode()`

### 2. `updateTrainingPlan()` function  
- Updates the `schedules` column with new JSON data
- Replaces old schedules with new ones

### 3. `getTrainingPlanById()` function
- Retrieves the `schedules` column from database
- Parses JSON back to array using `json_decode()`
- Returns schedules array to frontend

## How It Works

### Saving (Frontend → Backend → Database)
1. Frontend: Multiple schedules stored in `detail.schedules` array
2. Backend: Converts array to JSON string using `json_encode($detail['schedules'])`
3. Database: Stores JSON string in `schedules` column (NVARCHAR(MAX))

Example JSON stored in database:
```json
[
  {
    "id": "new_1698380400000",
    "class_time_from": "08:00",
    "class_time_to": "09:00",
    "participants": 10,
    "plan_dates": "2026-10-01,2026-10-02",
    "actual_dates": "2026-10-04",
    "enrolled_count": 0
  },
  {
    "id": "new_1698380500000",
    "class_time_from": "10:00",
    "class_time_to": "11:00",
    "participants": 20,
    "plan_dates": "2026-10-05",
    "actual_dates": "2026-10-06",
    "enrolled_count": 0
  }
]
```

### Loading (Database → Backend → Frontend)
1. Database: Returns JSON string from `schedules` column
2. Backend: Parses JSON to array using `json_decode($detail['schedules'], true)`
3. Frontend: Receives schedules as array in `detail.schedules`

## Testing Steps

1. **Run the SQL script** to add the `schedules` column
2. **Create a new training plan** with multiple schedules
3. **Save the plan** (Draft or For Review)
4. **Verify in database** that schedules column contains JSON data
5. **Edit the plan** to verify schedules load correctly
6. **Add/Edit/Delete schedules** and save again to verify updates work

## Files Modified

### SQL Scripts
- `add_schedules_column.sql` - Adds schedules column to training_plan_details table
- `create_training_plan_schedules.sql` - NOT NEEDED (we're using JSON instead)

### Backend API
- `api/training.php`
  - Line ~825: Updated INSERT to include schedules column
  - Line ~857: Added JSON encoding for schedules
  - Line ~990: Updated INSERT in updateTrainingPlan to include schedules
  - Line ~1032: Added JSON encoding for schedules in update
  - Line ~693: Added schedules to SELECT query
  - Line ~710: Added JSON parsing for schedules

### Frontend (No changes needed)
- `app/controllers/trainingPlanController.js` - Already sending schedules array
- `app/partials/training/master-training-plan-form.html` - Already displaying schedules

## Advantages of JSON Approach

✅ **Simpler**: No need for separate table and foreign keys
✅ **Atomic**: Schedules are saved/deleted with parent detail automatically
✅ **Flexible**: Easy to add more schedule properties without schema changes
✅ **Efficient**: Single query to save/load instead of multiple INSERT statements
✅ **Database agnostic**: JSON is supported by most modern databases

## Notes

- The `schedules` column is nullable - empty array if no schedules
- JSON encoding/decoding is handled automatically in PHP
- Frontend already works with schedules as array, no changes needed
- The `create_training_plan_schedules.sql` file is not needed and can be deleted
