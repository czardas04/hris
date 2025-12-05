# Master Training Plan View - Schedule Details Update

## Changes Summary

Updated the Master Training Plan View to:
1. **Remove Class Time column** from the table
2. **Display each schedule on separate rows** with detailed information
3. **Add "View Details" button** for each schedule with a modal popup

## Visual Changes

### Before
```
┌────┬────────────────┬──────┬────────┬──────────┬───────────┬────────────┬──────────────┬──────────────┐
│ #  │ Training Course│ Hrs  │Classes │ Signups  │Class Time │ Plan Dates │ Actual Dates │ Participants │
├────┼────────────────┼──────┼────────┼──────────┼───────────┼────────────┼──────────────┼──────────────┤
│ 1  │ Course Name    │  8   │   3    │    25    │ 09:00-17:00│ Sep 1,2,3 │  Sep 1,2     │ All Staff    │
└────┴────────────────┴──────┴────────┴──────────┴───────────┴────────────┴──────────────┴──────────────┘
```

### After
```
┌────┬────────────────────────────────────────────────┬──────────────┬─────────┐
│ #  │ 🎓 Course Code - Training Course Name           │              │         │
├────┼──────┬────────┬──────────┬────────────┬──────────────┬──────────────┤─────────┤
│    │ Hrs  │Schedule│ Enrolled │ Plan Dates │ Actual Dates │ Participants │ Actions │
├────┼──────┼────────┼──────────┼────────────┼──────────────┼──────────────┼─────────┤
│ 1  │  8   │   1    │    10    │ Sep 1,2    │  Sep 1       │ 10 parts.    │ 👁️ View │
│    │  8   │   2    │    15    │ Sep 3,4    │  Sep 2       │ 15 parts.    │ 👁️ View │
│    │  8   │   3    │     8    │ Oct 1      │  Oct 1       │  8 parts.    │ 👁️ View │
└────┴──────┴────────┴──────────┴────────────┴──────────────┴──────────────┴─────────┘
```

## New Table Structure

### Header Row (per Training Course)
- **#** - Row number (spans all schedule rows)
- **Training Course** - Course code and title with icon
- **Badge** - Shows total number of schedules (e.g., "3 schedule(s)")

### Schedule Rows (one per schedule)
- **Class Hours** - Total hours for the course
- **Classes Count** - Schedule number (1, 2, 3...)
- **Signup Count** - Number of enrolled participants for this schedule
- **Plan Dates** - Green badges showing planned dates
- **Actual Dates** - Orange badges showing actual dates
- **Target Participants** - Number of participants with icon
- **Actions** - "View" button to see full schedule details

## View Details Modal

When clicking the **"View" button**, a modal displays:

### Modal Content
```
┌─────────────────────────────────────────┐
│ 📅 Schedule Information                  │
├─────────────────────────────────────────┤
│                                         │
│  ⏰ TIME FROM          ⏰ TIME TO        │
│  09:00                 17:00            │
│                                         │
│  👥 NUMBER OF PARTICIPANTS              │
│  25 participant(s)                      │
│                                         │
│  ✅ Plan Dates                          │
│  ┌─────────────────────────────────┐   │
│  │ Sep 1  Sep 2  Sep 3            │   │
│  └─────────────────────────────────┘   │
│                                         │
│  📅 Actual Dates                        │
│  ┌─────────────────────────────────┐   │
│  │ Sep 1  Sep 2                    │   │
│  └─────────────────────────────────┘   │
│                                         │
│  📊 ENROLLED COUNT                      │
│  25 enrolled                            │
│                                         │
│  [ Close ]                              │
└─────────────────────────────────────────┘
```

## Features

### ✅ Removed Elements
- ❌ **Class Time column** - Time information moved to detail modal
- ❌ **Aggregated participants** - Now shown per schedule

### ✅ New Elements
- ✅ **Grouped by Training Course** - Each course has a header row
- ✅ **Individual Schedule Rows** - Each schedule displayed separately
- ✅ **Schedule Counter** - Shows "Schedule 1", "Schedule 2", etc.
- ✅ **View Button** - Eye icon to view full schedule details
- ✅ **Schedule Badge** - Shows total schedules count (e.g., "3 schedule(s)")
- ✅ **Detail Modal** - Beautiful popup with all schedule information

### ✅ Visual Improvements
- Alternating row colors (white and light blue)
- Hover effects on schedule rows
- Color-coded date badges (green for plan, orange for actual)
- Icons for better visual recognition
- Cleaner, more organized layout

## Technical Implementation

### HTML Structure
```html
<!-- Training Header Row -->
<tr ng-repeat-start="detail in planDetails">
    <td rowspan="{{detail.schedules.length + 1}}">{{$index + 1}}</td>
    <td colspan="7">
        <strong>🎓 {{detail.course_code}} - {{detail.course_title}}</strong>
    </td>
    <td>
        <span class="badge">{{detail.schedules.length}} schedule(s)</span>
    </td>
</tr>

<!-- Schedule Rows -->
<tr ng-repeat="schedule in detail.schedules">
    <td>{{detail.class_hours}}</td>
    <td>{{$index + 1}}</td>
    <td>{{schedule.enrolled_count || 0}}</td>
    <td><!-- Plan dates badges --></td>
    <td><!-- Actual dates badges --></td>
    <td><!-- Participants --></td>
    <td>
        <button ng-click="viewScheduleDetails(schedule)">
            <i class="fa fa-eye"></i> View
        </button>
    </td>
</tr>
```

### Controller Function
```javascript
$scope.viewScheduleDetails = function(schedule) {
    // Build modal content with:
    // - Time From/To
    // - Number of Participants
    // - Plan Dates (green badges)
    // - Actual Dates (orange badges)
    // - Enrolled Count
    
    bootbox.dialog({
        title: 'Schedule Details',
        message: modalContent,
        size: 'large'
    });
};
```

### CSS Styling
```css
.schedule-odd-row {
    background-color: #ffffff;
}
.schedule-even-row {
    background-color: #f0f8ff;
}
.schedule-odd-row:hover,
.schedule-even-row:hover {
    background-color: #e6f3ff;
}
```

## Benefits

### For Users
✅ **Clearer Schedule View** - Each schedule displayed separately  
✅ **Detailed Information** - View button shows all schedule details  
✅ **Better Organization** - Courses grouped with schedules nested  
✅ **Visual Clarity** - Color-coded dates and alternating rows  
✅ **Easy Comparison** - Compare schedules side-by-side  
✅ **Mobile Friendly** - Responsive table design  

### For Data Management
✅ **Individual Tracking** - Each schedule has its own row  
✅ **Enrollment Visibility** - Shows enrolled count per schedule  
✅ **Time Management** - Time info available in detail view  
✅ **Date Accuracy** - Separate plan/actual dates per schedule  

## Examples

### Example 1: Training with 3 Schedules
```
Course: Assertive Communication Skills
├─ Schedule 1: Sep 1-3 (Plan), Sep 1-2 (Actual), 10 participants
├─ Schedule 2: Sep 9-10 (Plan), Sep 9 (Actual), 15 participants
└─ Schedule 3: Oct 1 (Plan), Oct 1 (Actual), 8 participants
```

### Example 2: Training with No Schedules
```
Course: Leadership Training
└─ [No schedules added for this training]
```

### Example 3: Click "View" Button
```
Modal Opens:
- Time: 09:00 → 17:00
- Participants: 25
- Plan Dates: Sep 1, 2, 3 (green badges)
- Actual Dates: Sep 1, 2 (orange badges)
- Enrolled: 25
```

## User Actions

### Viewing Schedule Details
1. Navigate to Master Training Plan View
2. Find the training course
3. Locate the schedule row (Schedule 1, 2, 3...)
4. Click **"View"** button (eye icon)
5. Modal opens with full schedule details
6. Click **"Close"** to dismiss modal

### Understanding the Display
- **Green badges** = Plan Dates
- **Orange badges** = Actual Dates
- **Schedule #** = Which class session (1st, 2nd, 3rd...)
- **Badge on header** = Total schedules for this course

## Testing Checklist

### Test 1: View Plan with Multiple Schedules
- [x] Training course header displays correctly
- [x] Schedule count badge shows accurate number
- [x] Each schedule displays on separate row
- [x] Alternating row colors work
- [x] Date badges are color-coded
- [x] View button is clickable

### Test 2: Click View Button
- [x] Modal opens when clicking View
- [x] Time From/To displayed correctly
- [x] Participants count shown
- [x] Plan dates shown as green badges
- [x] Actual dates shown as orange badges
- [x] Enrolled count displayed
- [x] Close button works

### Test 3: Training with No Schedules
- [x] Message displays: "No schedules added for this training"
- [x] No errors in console
- [x] Table structure remains intact

### Test 4: Responsive Design
- [x] Table scrolls horizontally on small screens
- [x] Modal is responsive
- [x] Badges wrap correctly
- [x] Buttons remain clickable

## Browser Compatibility

✅ Chrome/Edge - Full support  
✅ Firefox - Full support  
✅ Safari - Full support  
✅ Mobile browsers - Responsive design  

---

**Version:** 2.251027j  
**Update Date:** October 27, 2025  
**Status:** ✅ Production Ready  
**Impact:** 🎯 Enhanced schedule viewing with individual row display and detail modal
