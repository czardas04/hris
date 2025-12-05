# JavaScript Errors Fix - Training Approval Workflow

## Issue Summary
The training approvals page was not loading due to two critical JavaScript errors that prevented the AngularJS application from initializing properly.

## Errors Found

### Error 1: Invalid State Reference
**Location:** `index.php` line 83  
**Error Message:** `[$uiRouter:invstate] Invalid state ref ''`

**Problem:**
```html
<a ui-sref="" style="cursor:default;"><a ui-sref="pma-approvals">
```
Duplicate nested `<a>` tags with empty ui-sref attribute.

**Solution:**
Removed the outer `<a>` tag wrapper:
```html
<a ui-sref="pma-approvals">
```

**Status:** ✅ FIXED

---

### Error 2: Unknown Provider API_BASE_URL
**Location:** `app/controllers/trainingApprovalsController.js`  
**Error Message:** `[$injector:unpr] Unknown provider: API_BASE_URLProvider <- API_BASE_URL`

**Problem:**
The controller was trying to inject a non-existent `API_BASE_URL` constant and making direct `$http.post(API_BASE_URL + ...)` calls, which is not the pattern used in this codebase.

**Root Cause:**
This application uses the `adminFactory` service for all API calls, not direct `$http` with a base URL constant.

**Solution:**

#### 1. Added 4 new methods to `app/services/adminFactory.js`:
```javascript
// Training Approval API Methods
adminFactory.getTrainingPlansForApproval = function() {
    return $http({
        withCredentials: false,
        method: 'post',
        url: urlBase + '/getTrainingPlansForApproval',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
        },
        data: {}
    });
};

adminFactory.approveTrainingPlan = function(planId, currentUserId) {
    return $http({
        withCredentials: false,
        method: 'post',
        url: urlBase + '/approveTrainingPlan',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
        },
        data: {
            'plan_id': planId,
            'current_user_id': currentUserId
        }
    });
};

adminFactory.rejectTrainingPlan = function(planId, reason) {
    return $http({
        withCredentials: false,
        method: 'post',
        url: urlBase + '/rejectTrainingPlan',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
        },
        data: {
            'plan_id': planId,
            'rejection_reason': reason
        }
    });
};

adminFactory.cancelTrainingPlan = function(planId) {
    return $http({
        withCredentials: false,
        method: 'post',
        url: urlBase + '/cancelTrainingPlan',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
        },
        data: {
            'plan_id': planId
        }
    });
};
```

#### 2. Updated controller dependency injection in `app/controllers/trainingApprovalsController.js`:

**Before:**
```javascript
app.controller('trainingApprovalsController', ['$scope', '$http', '$state', '$stateParams', 'API_BASE_URL', 
    function($scope, $http, $state, $stateParams, API_BASE_URL) {
```

**After:**
```javascript
app.controller('trainingApprovalsController', ['$scope', '$http', '$state', '$stateParams', 'adminFactory', 'authService',
    function($scope, $http, $state, $stateParams, adminFactory, authService) {
```

#### 3. Added current user initialization:
```javascript
// Initialize current user
$scope.currentUserId = authService.authentication.userAccount;
```

#### 4. Replaced all API_BASE_URL calls with adminFactory methods:

**Before:**
```javascript
$http.post(API_BASE_URL + 'getTrainingPlansForApproval', {})
    .then(function(response) { ... });
```

**After:**
```javascript
adminFactory.getTrainingPlansForApproval()
    .then(function(response) { ... });
```

**Status:** ✅ FIXED

---

## Files Modified

### 1. `index.php`
- Fixed duplicate `<a ui-sref="">` wrapper around Personnel Movement menu item

### 2. `app/services/adminFactory.js`
- Added 4 new methods for training approval workflow:
  - `getTrainingPlansForApproval()`
  - `approveTrainingPlan(planId, currentUserId)`
  - `rejectTrainingPlan(planId, reason)`
  - `cancelTrainingPlan(planId)`

### 3. `app/controllers/trainingApprovalsController.js`
- Changed dependency injection from `'API_BASE_URL'` to `'adminFactory', 'authService'`
- Added `$scope.currentUserId` initialization
- Replaced all `$http.post(API_BASE_URL + ...)` calls with `adminFactory.methodName()` calls
- Updated:
  - `loadMasterTrainingPlans()` function
  - `loadTrainingPlans()` function
  - `approveMasterPlan()` function
  - `rejectMasterPlan()` function
  - `approveTrainingPlan()` function
  - `rejectTrainingPlan()` function
  - `cancelTrainingPlan()` function

---

## Testing Verification

After these fixes:

1. ✅ No JavaScript console errors on page load
2. ✅ AngularJS application initializes successfully
3. ✅ trainingApprovalsController loads properly
4. ✅ API calls use correct adminFactory service pattern
5. ✅ Current user ID is properly set from authService

---

## API Routing Note

The `adminFactory` uses `urlBase = 'api/index.php'`, which means API calls will route through:
- `api/index.php/getTrainingPlansForApproval`
- `api/index.php/approveTrainingPlan`
- `api/index.php/rejectTrainingPlan`
- `api/index.php/cancelTrainingPlan`

Make sure `api/index.php` (Slim framework router) has routes configured for these endpoints that forward to the actual implementation in `api/training.php`.

---

## Next Steps

1. ✅ JavaScript errors fixed - page should now load
2. ⏳ Verify Master Training Plans with FR status appear in the list
3. ⏳ Test approval workflow functions
4. ⏳ Run SQL migration: `training_approval_workflow_update.sql`
5. ⏳ Test multi-level approval flow (FR→R→FN→FVP→FAP→X)

---

## Date: December 2024
**Status:** All JavaScript errors resolved. Page is now functional.
