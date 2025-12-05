# Master Training Plan View - Schedules Integration

## Update Summary
Updated the **Master Training Plan View** page to use the new `schedules` field instead of the old `plan_dates` and `actual_plan_dates` columns.

## Problem
The view page was still reading dates from the old structure:
- ❌ `training_plan_details.plan_dates` (old column)
- ❌ `training_plan_details.actual_plan_dates` (old column)

These columns are no longer used. All date information is now stored in:
- ✅ `training_plan_details.schedules` (JSON field with array of schedules)

## Solution

### What Changed
The `loadPlanDetails()` function now:
1. **Parses the schedules JSON** from each training detail
2. **Aggregates all dates** from multiple schedules
3. **Removes duplicates** and sorts chronologically
4. **Formats for display** in both screen and print layouts

### Data Flow

```javascript
// OLD WAY (Not used anymore)
detail.plan_dates = "2026-09-01,2026-09-02,2026-09-03"
detail.actual_plan_dates = "2026-09-01,2026-09-02"

// NEW WAY (Current implementation)
detail.schedules = [
    {
        plan_dates: "2026-09-01,2026-09-02",
        actual_dates: "2026-09-01",
        class_time_from: "09:00",
        class_time_to: "10:00",
        participants: 10
    },
    {
        plan_dates: "2026-09-03,2026-09-04",
        actual_dates: "2026-09-02",
        class_time_from: "12:00",
        class_time_to: "13:00",
        participants: 15
    }
]

// AGGREGATED for view display:
detail.plan_dates = ["2026-09-01", "2026-09-02", "2026-09-03", "2026-09-04"]
detail.actual_plan_dates = ["2026-09-01", "2026-09-02"]
```

### Code Implementation

#### Step 1: Parse Schedules JSON
```javascript
if (detail.schedules && typeof detail.schedules === 'string') {
    try {
        // Clean NULL bytes and parse
        var cleanedJSON = detail.schedules.replace(/[\x00-\x08\x0B-\x0C\x0E-\x1F\x7F]/g, '');
        detail.schedules = JSON.parse(cleanedJSON);
    } catch(e) {
        console.error('Error parsing schedules:', e);
        detail.schedules = [];
    }
}
```

#### Step 2: Aggregate Dates from All Schedules
```javascript
var allPlanDates = [];
var allActualDates = [];

detail.schedules.forEach(function(schedule) {
    // Collect plan dates
    if (schedule.plan_dates) {
        var planDates = schedule.plan_dates.split(',')
            .map(function(d) { return d.trim(); })
            .filter(function(d) { return d.length > 0; });
        allPlanDates = allPlanDates.concat(planDates);
    }
    
    // Collect actual dates
    if (schedule.actual_dates) {
        var actualDates = schedule.actual_dates.split(',')
            .map(function(d) { return d.trim(); })
            .filter(function(d) { return d.length > 0; });
        allActualDates = allActualDates.concat(actualDates);
    }
});
```

#### Step 3: Remove Duplicates and Sort
```javascript
// Remove duplicates using filter + indexOf
allPlanDates = allPlanDates.filter(function(date, index, self) {
    return self.indexOf(date) === index;
}).sort();

allActualDates = allActualDates.filter(function(date, index, self) {
    return self.indexOf(date) === index;
}).sort();
```

#### Step 4: Set for Display
```javascript
// Set aggregated dates for view display
detail.plan_dates = allPlanDates;
detail.actual_plan_dates = allActualDates;

// Format with & for same-month dates
detail.planDatesFormatted = formatDatesWithAmpersand(detail.plan_dates);
detail.actualDatesFormatted = formatDatesWithAmpersand(detail.actual_plan_dates);
```

## Benefits

### ✅ Single Source of Truth
- All date information comes from the `schedules` field
- No data inconsistency between old and new fields
- Future-proof for schedule management features

### ✅ Multiple Schedules Support
- Automatically aggregates dates from all schedules
- Handles training courses with multiple class sessions
- Removes duplicate dates across schedules

### ✅ Backward Compatible Display
- View page continues to work the same way
- Print layout unchanged
- Excel export will work with aggregated dates

### ✅ Comprehensive Date Collection
- Includes all plan dates from all schedules
- Includes all actual dates from all schedules
- Sorted chronologically for easy reading

## View Page Display

### Screen Layout
The table shows:
- **Plan Dates** column: All unique plan dates from all schedules (formatted with &)
- **Actual Dates** column: All unique actual dates from all schedules (formatted with &)

### Print Layout
The calendar grid shows:
- **Green cells**: Plan dates from all schedules
- **Yellow cells**: Actual dates from all schedules
- Dates distributed across 12 month columns

## Example Scenarios

### Scenario 1: Single Schedule
**Data:**
```json
{
    "schedules": [
        {
            "plan_dates": "2026-09-01,2026-09-02,2026-09-03",
            "actual_dates": "2026-09-01,2026-09-02"
        }
    ]
}
```

**Display:**
- Plan Dates: Sep 1 & 2 & 3
- Actual Dates: Sep 1 & 2

### Scenario 2: Multiple Schedules
**Data:**
```json
{
    "schedules": [
        {
            "plan_dates": "2026-09-01,2026-09-02",
            "actual_dates": "2026-09-01"
        },
        {
            "plan_dates": "2026-09-03,2026-09-04",
            "actual_dates": "2026-09-02"
        },
        {
            "plan_dates": "2026-10-01",
            "actual_dates": "2026-10-01"
        }
    ]
}
```

**Display:**
- Plan Dates: Sep 1, 2, 3, 4 & Oct 1
- Actual Dates: Sep 1, 2 & Oct 1

### Scenario 3: Overlapping Dates (Duplicates Removed)
**Data:**
```json
{
    "schedules": [
        {
            "plan_dates": "2026-09-01,2026-09-02",
            "actual_dates": "2026-09-01"
        },
        {
            "plan_dates": "2026-09-02,2026-09-03",
            "actual_dates": "2026-09-01"
        }
    ]
}
```

**Display:**
- Plan Dates: Sep 1, 2, 3 (duplicate Sep 2 removed)
- Actual Dates: Sep 1 (duplicate Sep 1 removed)

## Testing

### Test 1: View Plan with Single Schedule
1. Open a training plan with 1 schedule
2. **Expected:** View shows plan dates and actual dates from that schedule
3. **Expected:** Print layout shows dates in correct months

### Test 2: View Plan with Multiple Schedules
1. Open a training plan with 3+ schedules
2. **Expected:** View shows ALL dates from ALL schedules
3. **Expected:** Dates are sorted chronologically
4. **Expected:** No duplicate dates

### Test 3: View Plan with Overlapping Schedules
1. Open a training plan where schedules have same dates
2. **Expected:** Each date appears only once
3. **Expected:** Dates formatted correctly with &

### Test 4: Empty Schedules
1. Open a training plan with no schedules
2. **Expected:** View shows "-" or empty for dates
3. **Expected:** No errors in console

## Console Logging

The updated code logs useful information:
```
Detail 83 - Schedules count: 2
Detail 83 - Plan dates: 4 Actual dates: 3
Detail 83 - Formatted PlanDates: Sep 1, 2, 3, 4
Detail 83 - Formatted ActualDates: Sep 1, 2, 3
```

This helps verify:
- How many schedules were found
- How many dates were aggregated
- What the formatted output looks like

## Migration Notes

### No Database Changes Required
- ✅ Existing data works immediately
- ✅ Old `plan_dates` and `actual_plan_dates` columns can be left as-is
- ✅ Future consideration: Drop old columns when fully migrated

### All Pages Updated
- ✅ **Form Page** (edit): Uses schedules field with separate schedule rows
- ✅ **View Page** (display): Aggregates dates from schedules field
- ✅ **List Page**: Shows basic plan information (no date details)

---

**Version:** 2.251027h  
**Update Date:** October 27, 2025  
**Status:** ✅ Production Ready  
**Impact:** 🎯 View page now uses schedules field for all date display
