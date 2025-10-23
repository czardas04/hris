// Training Plan Controller - 251016
app.controller('trainingPlanController', function($scope, $rootScope, $state, $stateParams, $window, $timeout, adminFactory, authService) {
    
    // Initialize variables
    $scope.trainingPlans = [];
    $scope.trainingCourses = [];
    $scope.employees = [];
    $scope.currentPlan = {};
    $scope.planDetails = [];
    $scope.selectedYear = new Date().getFullYear();
    $scope.availableYears = [];
    $scope.isEditMode = false;
    $scope.currentPlanId = null;

    // Initialize on load
    init();

    function init() {
        // Generate available years (current year + 2 years)
        var currentYear = new Date().getFullYear();
        for (var i = -1; i <= 2; i++) {
            $scope.availableYears.push(currentYear + i);
        }

        // Check which view we're on
        if ($state.current.name === 'master-training-plan') {
            loadTrainingPlans();
        } else if ($state.current.name === 'master-training-plan-form') {
            loadTrainingCourses();
            loadEmployees();
            
            // Check if editing (planId will be a string from URL or undefined)
            if ($stateParams.planId && $stateParams.planId !== 'null' && $stateParams.planId !== 'undefined') {
                $scope.isEditMode = true;
                $scope.currentPlanId = $stateParams.planId;
                loadPlanForEdit($stateParams.planId);
            } else {
                initializeNewPlan();
            }
        } else if ($state.current.name === 'master-training-plan-view') {
            if ($stateParams.planId) {
                loadPlanDetails($stateParams.planId);
            }
        }
    }

    // Initialize new plan
    function initializeNewPlan() {
        $scope.currentPlan = {
            tp_year: new Date().getFullYear(),
            status: 'Draft',
            prepared_by: authService.authentication.userAccount
        };
        $scope.planDetails = [];
        console.log('New plan initialized:', $scope.currentPlan);
        console.log('Status set to:', $scope.currentPlan.status);
        console.log('Prepared by:', $scope.currentPlan.prepared_by);
    }

    // Load all training plans
    function loadTrainingPlans() {
        adminFactory.getTrainingPlans().then(function(result) {
            console.log('Training plans result:', result);
            if (result.data && result.data.status === 'success') {
                $scope.trainingPlans = result.data.data;
                console.log('Training plans loaded:', $scope.trainingPlans);
            }
        }, function(error) {
            console.error('Error loading training plans:', error);
            bootbox.alert('Error loading training plans. Please try again.');
        });
    }

    // Load training courses
    function loadTrainingCourses() {
        adminFactory.getTrainingCourses().then(function(result) {
            console.log('Raw training courses response:', result);
            
            if (result.data && Array.isArray(result.data)) {
                $scope.trainingCourses = result.data;
            } else if (result.data && result.data.courses && Array.isArray(result.data.courses)) {
                $scope.trainingCourses = result.data.courses;
            } else {
                $scope.trainingCourses = [];
                console.warn('Training courses data is not in expected format:', result.data);
            }
            
            // Convert all course IDs to strings for dropdown binding
            if ($scope.trainingCourses && Array.isArray($scope.trainingCourses)) {
                $scope.trainingCourses.forEach(function(course) {
                    course.id = String(course.id);
                });
            }
            
            console.log('Training courses loaded:', $scope.trainingCourses);
            console.log('Number of courses:', $scope.trainingCourses.length);
        }, function(error) {
            console.error('Error loading training courses:', error);
            $scope.trainingCourses = [];
            bootbox.alert('Error loading training courses. Please try again.');
        });
    }

    // Load employees
    function loadEmployees() {
        adminFactory.getEmployees().then(function(result) {
            if (result.data && Array.isArray(result.data)) {
                $scope.employees = result.data;
            } else if (result.data && result.data.employees && Array.isArray(result.data.employees)) {
                $scope.employees = result.data.employees;
            } else {
                $scope.employees = [];
                console.warn('Employees data is not in expected format:', result.data);
            }
            console.log('Employees loaded:', $scope.employees);
        }, function(error) {
            console.error('Error loading employees:', error);
            $scope.employees = [];
        });
    }

    // Format dates grouping same month - e.g., "OCTOBER 16,18,19 & NOVEMBER 16"
    function formatDatesWithAmpersand(dates) {
        // Accept arrays of Date objects or date strings
        if (!dates || !Array.isArray(dates) || dates.length === 0) {
            return '';
        }

        var monthNames = ['JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE',
                          'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'];

        // Build map: monthIndex (0-11) => array of unique day numbers
        var monthMap = {};
        dates.forEach(function(d) {
            if (!d) return;
            var dateObj = (d instanceof Date) ? d : new Date(d);
            if (isNaN(dateObj.getTime())) return;
            var m = dateObj.getMonth();
            var day = dateObj.getDate();
            monthMap[m] = monthMap[m] || [];
            if (monthMap[m].indexOf(day) === -1) {
                monthMap[m].push(day);
            }
        });

        var months = Object.keys(monthMap).map(function(k) { return parseInt(k, 10); });
        if (months.length === 0) return '';

        months.sort(function(a, b) { return a - b; });

        var parts = months.map(function(m) {
            var days = monthMap[m];
            days.sort(function(a, b) { return a - b; });
            // Join days without spaces to match existing compact format like "16,18,19"
            return monthNames[m] + ' ' + days.join(',');
        });

        return parts.join(' & ');
    }

    // Load plan for editing
    function loadPlanForEdit(planId) {
        adminFactory.getTrainingPlanById(planId).then(function(result) {
            if (result.data && result.data.status === 'success') {
                $scope.currentPlan = result.data.plan;
                
                // Ensure status is set, default to 'Draft' if missing
                if (!$scope.currentPlan.status) {
                    $scope.currentPlan.status = 'Draft';
                }
                
                $scope.planDetails = result.data.details;
                
                console.log('Raw planDetails from API:', $scope.planDetails.map(function(d) {
                    return { id: d.id, title: d.course_title };
                }));
                
                // Sort by ID in ascending order
                $scope.planDetails.sort(function(a, b) {
                    return (parseInt(a.id) || 0) - (parseInt(b.id) || 0);
                });
                
                console.log('Sorted planDetails:', $scope.planDetails.map(function(d) {
                    return { id: d.id, title: d.course_title };
                }));
                
                // Parse JSON fields in details
                $scope.planDetails.forEach(function(detail) {
                    // Parse plan_dates
                    if (detail.plan_dates && typeof detail.plan_dates === 'string') {
                        try {
                            detail.plan_dates = JSON.parse(detail.plan_dates);
                        } catch(e) {
                            detail.plan_dates = detail.plan_dates.split(',').filter(function(d) { return d.trim() !== ''; });
                        }
                    }
                    if (!detail.plan_dates) {
                        detail.plan_dates = [];
                    }
                    // Convert to Date objects
                    detail.plan_dates = detail.plan_dates.map(function(d) {
                        return new Date(d);
                    });
                    
                    // Parse actual_plan_dates
                    if (detail.actual_plan_dates && typeof detail.actual_plan_dates === 'string') {
                        try {
                            detail.actual_plan_dates = JSON.parse(detail.actual_plan_dates);
                        } catch(e) {
                            detail.actual_plan_dates = detail.actual_plan_dates.split(',').filter(function(d) { return d.trim() !== ''; });
                        }
                    }
                    if (!detail.actual_plan_dates) {
                        detail.actual_plan_dates = [];
                    }
                    // Convert to Date objects
                    detail.actual_plan_dates = detail.actual_plan_dates.map(function(d) {
                        return new Date(d);
                    });
                    
                    // Set participants as string
                    if (detail.participants && typeof detail.participants === 'string') {
                        detail.participants = detail.participants;
                    }
                    
                    // Ensure class_time_from and class_time_to are set
                    if (detail.class_time_from) {
                        // Convert SQL time to datetime for HTML5 time input
                        var today = new Date().toISOString().split('T')[0];
                        detail.class_time_from = new Date(today + 'T' + detail.class_time_from);
                    }
                    if (detail.class_time_to) {
                        var today = new Date().toISOString().split('T')[0];
                        detail.class_time_to = new Date(today + 'T' + detail.class_time_to);
                    }
                    
                    // Convert training_course_id to string for dropdown binding
                    console.log('Before conversion - training_course_id:', detail.training_course_id, 'Type:', typeof detail.training_course_id);
                    if (detail.training_course_id) {
                        detail.training_course_id = String(detail.training_course_id);
                        console.log('After conversion - training_course_id:', detail.training_course_id, 'Type:', typeof detail.training_course_id);
                    }
                    
                    // Convert classification_id to string for dropdown binding
                    if (detail.classification_id) {
                        detail.classification_id = String(detail.classification_id);
                    }
                    
                    // Initialize calendars for editing
                    $scope.initializePlanCalendar(detail);
                    $scope.initializeActualCalendar(detail);
                });
                
                console.log('Plan loaded for editing:', $scope.currentPlan);
                console.log('Plan details:', $scope.planDetails);
                console.log('Available training courses:', $scope.trainingCourses);
            }
        }, function(error) {
            console.error('Error loading plan:', error);
            bootbox.alert('Error loading plan. Please try again.');
        });
    }

    // Load plan details for view
    function loadPlanDetails(planId) {
        adminFactory.getTrainingPlanById(planId).then(function(result) {
            if (result.data && result.data.status === 'success') {
                $scope.currentPlan = result.data.plan;
                $scope.planDetails = result.data.details;
                
                console.log('Current Plan Data:', $scope.currentPlan);
                console.log('Prepared by name:', $scope.currentPlan.prepared_by_name);
                console.log('Noted by name:', $scope.currentPlan.noted_by_name);
                console.log('VP Approver:', $scope.currentPlan.vp_approver_name);
                console.log('ASPAC Approver:', $scope.currentPlan.aspac_approver_name);
                
                // Sort by ID in ascending order
                $scope.planDetails.sort(function(a, b) {
                    return (parseInt(a.id) || 0) - (parseInt(b.id) || 0);
                });
                
                // Parse JSON fields in details
                $scope.planDetails.forEach(function(detail) {
                    if (detail.plan_dates && typeof detail.plan_dates === 'string') {
                        try {
                            detail.plan_dates = JSON.parse(detail.plan_dates);
                        } catch(e) {
                            detail.plan_dates = detail.plan_dates.split(',').filter(function(d) { return d.trim() !== ''; });
                        }
                    }
                    if (!detail.plan_dates) {
                        detail.plan_dates = [];
                    }
                    
                    if (detail.actual_plan_dates && typeof detail.actual_plan_dates === 'string') {
                        try {
                            detail.actual_plan_dates = JSON.parse(detail.actual_plan_dates);
                        } catch(e) {
                            detail.actual_plan_dates = detail.actual_plan_dates.split(',').filter(function(d) { return d.trim() !== ''; });
                        }
                    }
                    if (!detail.actual_plan_dates) {
                        detail.actual_plan_dates = [];
                    }
                    
                    if (detail.participants && typeof detail.participants === 'string') {
                        detail.participantsList = detail.participants.split(',');
                    }
                    
                    // Format dates for display (group same-months with &)
                    detail.planDatesFormatted = formatDatesWithAmpersand(detail.plan_dates);
                    detail.actualDatesFormatted = formatDatesWithAmpersand(detail.actual_plan_dates);

                    // Dev helper: log formatted dates for quick verification
                    console.log('Formatted PlanDates:', detail.planDatesFormatted, 'ActualDates:', detail.actualDatesFormatted);
                });
                
                // Update grouped details for print layout
                updateGroupedDetails();
                
                console.log('Plan details loaded:', $scope.currentPlan, $scope.planDetails);
            }
        }, function(error) {
            console.error('Error loading plan details:', error);
            bootbox.alert('Error loading plan details. Please try again.');
        });
    }

    // Navigate to form page
    $scope.addNewPlan = function() {
        $state.go('master-training-plan-form', { planId: '' });
    };

    $scope.editPlan = function(planId) {
        $state.go('master-training-plan-form', { planId: planId });
    };

    $scope.viewPlan = function(planId) {
        $state.go('master-training-plan-view', { planId: planId });
    };

    // Add training course to plan
    $scope.addTrainingToPlan = function() {
        console.log('Add Training clicked! Current planDetails:', $scope.planDetails);
        var newDetail = {
            training_course_id: null,
            class_hours: 0,
            project_classes_count: 1,
            signup_count: 0,
            class_time_from: '',
            class_time_to: '',
            participants: '',
            plan_dates: [],
            actual_plan_dates: []
        };
        
        // Initialize calendars
        $scope.initializePlanCalendar(newDetail);
        $scope.initializeActualCalendar(newDetail);
        
        $scope.planDetails.push(newDetail);
        console.log('After push, planDetails length:', $scope.planDetails.length);
    };

    // Remove training from plan
    $scope.removeTraining = function(index) {
        bootbox.confirm('Are you sure you want to remove this training?', function(result) {
            if (result) {
                $scope.$apply(function() {
                    $scope.planDetails.splice(index, 1);
                });
            }
        });
    };

    // When training course is selected, auto-fill class hours
    $scope.onCourseChange = function(detail) {
        console.log('onCourseChange called');
        console.log('Selected training_course_id:', detail.training_course_id);
        console.log('Available courses:', $scope.trainingCourses);
        
        if (!$scope.trainingCourses || !Array.isArray($scope.trainingCourses)) {
            console.error('trainingCourses is not available or not an array');
            return;
        }
        
        if (detail.training_course_id) {
            var course = $scope.trainingCourses.find(function(c) {
                // Use == for type-flexible comparison since select value might be string
                return c.id == detail.training_course_id;
            });
            
            console.log('Found course:', course);
            
            if (course) {
                detail.class_hours = course.class_hours || 0;
                detail.classification_id = course.classification_id;
                detail.course_title = course.title;
                detail.course_code = course.code;
                console.log('Updated detail:', detail);
                
                // Sort planDetails by training_plan_details.id (database record ID) in ascending order
                $scope.planDetails.sort(function(a, b) {
                    // Use the detail.id which is the training_plan_details table primary key
                    var aId = a.id ? parseInt(a.id) : 999999; // Put new items (no ID yet) at the end
                    var bId = b.id ? parseInt(b.id) : 999999;
                    return aId - bId;
                });
                
                console.log('Sorted planDetails by id:', $scope.planDetails.map(function(d) { 
                    return { id: d.id, title: d.course_title }; 
                }));
            } else {
                console.log('Course not found in trainingCourses array');
            }
        }
    };

    // Add date to plan dates array
    $scope.addPlanDate = function(detail) {
        if (!detail.plan_dates) {
            detail.plan_dates = [];
        }
        if (!detail.newDate) {
            bootbox.alert('Please select a date from the date picker first.');
            return;
        }
        
        // Format date - handle both string and Date object
        var formattedDate;
        if (typeof detail.newDate === 'string') {
            formattedDate = detail.newDate; // Already in YYYY-MM-DD format from HTML5 date input
        } else {
            formattedDate = moment(detail.newDate).format('YYYY-MM-DD');
        }
        
        console.log('Adding date:', formattedDate);
        
        if (detail.plan_dates.indexOf(formattedDate) === -1) {
            detail.plan_dates.push(formattedDate);
            detail.newDate = null;
            console.log('Date added. Total dates:', detail.plan_dates.length);
        } else {
            bootbox.alert('This date is already added.');
        }
    };

    // Add single plan date (new simplified function)
    $scope.addSinglePlanDate = function(detail) {
        if (!detail.plan_dates) {
            detail.plan_dates = [];
        }
        if (!detail.tempPlanDate) {
            bootbox.alert('Please select a date from the calendar.');
            return;
        }
        
        // Format date
        var formattedDate;
        if (typeof detail.tempPlanDate === 'string') {
            formattedDate = detail.tempPlanDate;
        } else {
            formattedDate = moment(detail.tempPlanDate).format('YYYY-MM-DD');
        }
        
        // Add if not duplicate
        if (detail.plan_dates.indexOf(formattedDate) === -1) {
            detail.plan_dates.push(formattedDate);
            // Don't clear tempPlanDate so user can easily select adjacent dates
        } else {
            bootbox.alert('This date is already added.');
        }
    };

    // Remove date from plan dates
    $scope.removePlanDate = function(detail, index) {
        detail.plan_dates.splice(index, 1);
    };

    // Add date to actual plan dates array
    $scope.addActualDate = function(detail) {
        if (!detail.actual_plan_dates) {
            detail.actual_plan_dates = [];
        }
        if (!detail.newActualDate) {
            bootbox.alert('Please select a date from the date picker first.');
            return;
        }
        
        // Format date - handle both string and Date object
        var formattedDate;
        if (typeof detail.newActualDate === 'string') {
            formattedDate = detail.newActualDate; // Already in YYYY-MM-DD format from HTML5 date input
        } else {
            formattedDate = moment(detail.newActualDate).format('YYYY-MM-DD');
        }
        
        console.log('Adding actual date:', formattedDate);
        
        if (detail.actual_plan_dates.indexOf(formattedDate) === -1) {
            detail.actual_plan_dates.push(formattedDate);
            detail.newActualDate = null;
            console.log('Actual date added. Total dates:', detail.actual_plan_dates.length);
        } else {
            bootbox.alert('This date is already added.');
        }
    };

    // Add single actual date (new simplified function)
    $scope.addSingleActualDate = function(detail) {
        if (!detail.actual_plan_dates) {
            detail.actual_plan_dates = [];
        }
        if (!detail.tempActualDate) {
            bootbox.alert('Please select a date from the calendar.');
            return;
        }
        
        // Format date
        var formattedDate;
        if (typeof detail.tempActualDate === 'string') {
            formattedDate = detail.tempActualDate;
        } else {
            formattedDate = moment(detail.tempActualDate).format('YYYY-MM-DD');
        }
        
        // Add if not duplicate
        if (detail.actual_plan_dates.indexOf(formattedDate) === -1) {
            detail.actual_plan_dates.push(formattedDate);
            // Don't clear tempActualDate so user can easily select adjacent dates
        } else {
            bootbox.alert('This date is already added.');
        }
    };

    // Remove date from actual plan dates
    $scope.removeActualDate = function(detail, index) {
        detail.actual_plan_dates.splice(index, 1);
    };

    // Calendar helper functions
    $scope.getYearRange = function() {
        var currentYear = new Date().getFullYear();
        var years = [];
        for (var i = currentYear - 5; i <= currentYear + 10; i++) {
            years.push(i);
        }
        return years;
    };

    // Initialize calendar for plan dates
    $scope.initializePlanCalendar = function(detail) {
        if (!detail.planCalendarMonth) {
            detail.planCalendarMonth = new Date().getMonth();
        }
        $scope.updatePlanCalendar(detail);
    };

    // Initialize calendar for actual dates
    $scope.initializeActualCalendar = function(detail) {
        if (!detail.actualCalendarMonth) {
            detail.actualCalendarMonth = new Date().getMonth();
        }
        $scope.updateActualCalendar(detail);
    };

    // Update plan calendar when month/year changes
    $scope.updatePlanCalendar = function(detail) {
        if (!detail.planCalendarMonth && detail.planCalendarMonth !== 0) {
            detail.planCalendarMonth = new Date().getMonth();
        }

        // Use the year from the top-level form
        var year = parseInt($scope.currentPlan.tp_year) || new Date().getFullYear();
        var month = parseInt(detail.planCalendarMonth);
        
        // Get first day of month
        var firstDay = new Date(year, month, 1);
        var startingDayOfWeek = firstDay.getDay();
        
        // Get last day of month
        var lastDay = new Date(year, month + 1, 0);
        var daysInMonth = lastDay.getDate();
        
        // Build calendar weeks
        var weeks = [];
        var currentWeek = [];
        
        // Fill in empty cells before month starts
        for (var i = 0; i < startingDayOfWeek; i++) {
            currentWeek.push({ date: null, isCurrentMonth: false });
        }
        
        // Fill in days of the month
        for (var day = 1; day <= daysInMonth; day++) {
            currentWeek.push({
                date: day,
                isCurrentMonth: true,
                fullDate: new Date(year, month, day)
            });
            
            // If week is complete, add to weeks and start new week
            if (currentWeek.length === 7) {
                weeks.push(currentWeek);
                currentWeek = [];
            }
        }
        
        // Fill in remaining cells
        while (currentWeek.length > 0 && currentWeek.length < 7) {
            currentWeek.push({ date: null, isCurrentMonth: false });
        }
        if (currentWeek.length > 0) {
            weeks.push(currentWeek);
        }
        
        detail.planCalendarWeeks = weeks;
    };

    // Update actual calendar when month/year changes
    $scope.updateActualCalendar = function(detail) {
        if (!detail.actualCalendarMonth && detail.actualCalendarMonth !== 0) {
            detail.actualCalendarMonth = new Date().getMonth();
        }

        // Use the year from the top-level form
        var year = parseInt($scope.currentPlan.tp_year) || new Date().getFullYear();
        var month = parseInt(detail.actualCalendarMonth);
        
        // Get first day of month
        var firstDay = new Date(year, month, 1);
        var startingDayOfWeek = firstDay.getDay();
        
        // Get last day of month
        var lastDay = new Date(year, month + 1, 0);
        var daysInMonth = lastDay.getDate();
        
        // Build calendar weeks
        var weeks = [];
        var currentWeek = [];
        
        // Fill in empty cells before month starts
        for (var i = 0; i < startingDayOfWeek; i++) {
            currentWeek.push({ date: null, isCurrentMonth: false });
        }
        
        // Fill in days of the month
        for (var day = 1; day <= daysInMonth; day++) {
            currentWeek.push({
                date: day,
                isCurrentMonth: true,
                fullDate: new Date(year, month, day)
            });
            
            // If week is complete, add to weeks and start new week
            if (currentWeek.length === 7) {
                weeks.push(currentWeek);
                currentWeek = [];
            }
        }
        
        // Fill in remaining cells
        while (currentWeek.length > 0 && currentWeek.length < 7) {
            currentWeek.push({ date: null, isCurrentMonth: false });
        }
        if (currentWeek.length > 0) {
            weeks.push(currentWeek);
        }
        
        detail.actualCalendarWeeks = weeks;
    };

    // Toggle plan date selection
    $scope.togglePlanDate = function(detail, day) {
        if (!day.isCurrentMonth || !day.fullDate) {
            return;
        }

        if (!detail.plan_dates) {
            detail.plan_dates = [];
        }

        // Create date at midnight UTC to avoid timezone issues
        var selectedDate = new Date(Date.UTC(day.fullDate.getFullYear(), day.fullDate.getMonth(), day.fullDate.getDate()));
        
        // Check if date is already selected
        var existingIndex = -1;
        for (var i = 0; i < detail.plan_dates.length; i++) {
            var existingDate = new Date(detail.plan_dates[i]);
            if (existingDate.toDateString() === selectedDate.toDateString()) {
                existingIndex = i;
                break;
            }
        }

        if (existingIndex >= 0) {
            // Date is already selected, remove it
            detail.plan_dates.splice(existingIndex, 1);
        } else {
            // Add the new date
            detail.plan_dates.push(selectedDate);
        }
    };

    // Toggle actual date selection
    $scope.toggleActualDate = function(detail, day) {
        if (!day.isCurrentMonth || !day.fullDate) {
            return;
        }

        if (!detail.actual_plan_dates) {
            detail.actual_plan_dates = [];
        }

        // Create date at midnight UTC to avoid timezone issues
        var selectedDate = new Date(Date.UTC(day.fullDate.getFullYear(), day.fullDate.getMonth(), day.fullDate.getDate()));
        
        // Check if date is already selected
        var existingIndex = -1;
        for (var i = 0; i < detail.actual_plan_dates.length; i++) {
            var existingDate = new Date(detail.actual_plan_dates[i]);
            if (existingDate.toDateString() === selectedDate.toDateString()) {
                existingIndex = i;
                break;
            }
        }

        if (existingIndex >= 0) {
            // Date is already selected, remove it
            detail.actual_plan_dates.splice(existingIndex, 1);
        } else {
            // Add the new date
            detail.actual_plan_dates.push(selectedDate);
        }
    };

    // Check if plan date is selected
    $scope.isPlanDateSelected = function(detail, day) {
        if (!day.isCurrentMonth || !day.fullDate || !detail.plan_dates || detail.plan_dates.length === 0) {
            return false;
        }

        var dayDate = day.fullDate;
        for (var i = 0; i < detail.plan_dates.length; i++) {
            var selectedDate = new Date(detail.plan_dates[i]);
            if (selectedDate.toDateString() === dayDate.toDateString()) {
                return true;
            }
        }
        return false;
    };

    // Check if actual date is selected
    $scope.isActualDateSelected = function(detail, day) {
        if (!day.isCurrentMonth || !day.fullDate || !detail.actual_plan_dates || detail.actual_plan_dates.length === 0) {
            return false;
        }

        var dayDate = day.fullDate;
        for (var i = 0; i < detail.actual_plan_dates.length; i++) {
            var selectedDate = new Date(detail.actual_plan_dates[i]);
            if (selectedDate.toDateString() === dayDate.toDateString()) {
                return true;
            }
        }
        return false;
    };

    // Add multiple plan dates at once
    $scope.addMultiplePlanDates = function(detail) {
        if (!detail.plan_dates) {
            detail.plan_dates = [];
        }
        if (!detail.newDateText || detail.newDateText.trim() === '') {
            bootbox.alert('Please enter dates in the format: MM/DD/YYYY, MM/DD/YYYY');
            return;
        }

        // Split by comma and process each date
        var dateStrings = detail.newDateText.split(',');
        var addedCount = 0;
        var invalidDates = [];

        dateStrings.forEach(function(dateStr) {
            dateStr = dateStr.trim();
            if (dateStr === '') return;

            // Try to parse the date (supports MM/DD/YYYY, M/D/YYYY, etc.)
            var parsedDate = new Date(dateStr);
            
            // Validate date
            if (isNaN(parsedDate.getTime())) {
                invalidDates.push(dateStr);
                return;
            }

            // Format to YYYY-MM-DD
            var formattedDate = parsedDate.getFullYear() + '-' + 
                                String(parsedDate.getMonth() + 1).padStart(2, '0') + '-' + 
                                String(parsedDate.getDate()).padStart(2, '0');

            // Add if not duplicate
            if (detail.plan_dates.indexOf(formattedDate) === -1) {
                detail.plan_dates.push(formattedDate);
                addedCount++;
            }
        });

        // Clear input
        detail.newDateText = '';

        // Show result message
        if (invalidDates.length > 0) {
            bootbox.alert('Some dates were invalid and skipped: ' + invalidDates.join(', ') + 
                         '<br><br>' + addedCount + ' valid date(s) added.');
        } else if (addedCount > 0) {
            bootbox.alert(addedCount + ' date(s) added successfully.');
        } else {
            bootbox.alert('No new dates were added. Dates may already exist.');
        }
    };

    // Add multiple actual dates at once
    $scope.addMultipleActualDates = function(detail) {
        if (!detail.actual_plan_dates) {
            detail.actual_plan_dates = [];
        }
        if (!detail.newActualDateText || detail.newActualDateText.trim() === '') {
            bootbox.alert('Please enter dates in the format: MM/DD/YYYY, MM/DD/YYYY');
            return;
        }

        // Split by comma and process each date
        var dateStrings = detail.newActualDateText.split(',');
        var addedCount = 0;
        var invalidDates = [];

        dateStrings.forEach(function(dateStr) {
            dateStr = dateStr.trim();
            if (dateStr === '') return;

            // Try to parse the date (supports MM/DD/YYYY, M/D/YYYY, etc.)
            var parsedDate = new Date(dateStr);
            
            // Validate date
            if (isNaN(parsedDate.getTime())) {
                invalidDates.push(dateStr);
                return;
            }

            // Format to YYYY-MM-DD
            var formattedDate = parsedDate.getFullYear() + '-' + 
                                String(parsedDate.getMonth() + 1).padStart(2, '0') + '-' + 
                                String(parsedDate.getDate()).padStart(2, '0');

            // Add if not duplicate
            if (detail.actual_plan_dates.indexOf(formattedDate) === -1) {
                detail.actual_plan_dates.push(formattedDate);
                addedCount++;
            }
        });

        // Clear input
        detail.newActualDateText = '';

        // Show result message
        if (invalidDates.length > 0) {
            bootbox.alert('Some dates were invalid and skipped: ' + invalidDates.join(', ') + 
                         '<br><br>' + addedCount + ' valid date(s) added.');
        } else if (addedCount > 0) {
            bootbox.alert(addedCount + ' date(s) added successfully.');
        } else {
            bootbox.alert('No new dates were added. Dates may already exist.');
        }
    };

    // Save training plan
    $scope.savePlan = function() {
        // Validation
        if (!$scope.currentPlan.tp_year) {
            bootbox.alert('Please select a year.');
            return;
        }

        if ($scope.planDetails.length === 0) {
            bootbox.alert('Please add at least one training course.');
            return;
        }

        // Validate each detail
        for (var i = 0; i < $scope.planDetails.length; i++) {
            var detail = $scope.planDetails[i];
            if (!detail.training_course_id) {
                bootbox.alert('Please select a training course for item #' + (i + 1));
                return;
            }
            // Plan dates are optional - removed validation
        }

        // Show confirmation dialog for updates
        if ($scope.isEditMode) {
            bootbox.confirm({
                message: 'Are you sure you want to update this training plan? This will save all changes and redirect you to the training plan view.',
                buttons: {
                    confirm: {
                        label: '<i class="fa fa-check"></i> Yes, Update',
                        className: 'btn-primary'
                    },
                    cancel: {
                        label: '<i class="fa fa-times"></i> Cancel',
                        className: 'btn-default'
                    }
                },
                callback: function(result) {
                    if (result) {
                        proceedWithSave();
                    }
                }
            });
        } else {
            // For new plans, save directly without confirmation
            proceedWithSave();
        }
    };

    // Proceed with saving the plan
    function proceedWithSave() {
        // Ensure status is set
        if (!$scope.currentPlan.status) {
            $scope.currentPlan.status = 'Draft';
        }
        
        // Prepare data
        var planData = {
            plan: $scope.currentPlan,
            details: $scope.planDetails.map(function(detail) {
                // Extract time from datetime (HTML5 time input returns full datetime)
                var timeFrom = null;
                var timeTo = null;
                
                if (detail.class_time_from) {
                    var dateFrom = new Date(detail.class_time_from);
                    timeFrom = dateFrom.toTimeString().split(' ')[0]; // Gets HH:mm:ss
                }
                
                if (detail.class_time_to) {
                    var dateTo = new Date(detail.class_time_to);
                    timeTo = dateTo.toTimeString().split(' ')[0]; // Gets HH:mm:ss
                }
                
                return {
                    id: detail.id || null,
                    training_course_id: detail.training_course_id,
                    classification_id: detail.classification_id || null,
                    class_hours: detail.class_hours,
                    project_classes_count: detail.project_classes_count || 1,
                    signup_count: 0, // Always 0, auto-computed
                    class_time_from: timeFrom,
                    class_time_to: timeTo,
                    participants: detail.participants || '',
                    plan_dates: detail.plan_dates || [],
                    actual_plan_dates: detail.actual_plan_dates || []
                };
            })
        };

        var apiMethod = $scope.isEditMode ? 
            adminFactory.updateTrainingPlan : 
            adminFactory.insertTrainingPlan;

        apiMethod(planData).then(function(result) {
            if (result.data && result.data.status === 'success') {
                var successMessage = $scope.isEditMode ? 
                    'Training plan updated successfully!' : 
                    'Training plan created successfully!';
                
                // Show success notification
                Notification.show(successMessage);
                
                // Redirect to view page after update, or list page after create
                if ($scope.isEditMode && $scope.currentPlanId) {
                    console.log('Redirecting to master-training-plan-view with ID:', $scope.currentPlanId);
                    $state.go('master-training-plan-view', { planId: $scope.currentPlanId });
                } else {
                    $state.go('master-training-plan');
                }
            } else {
                bootbox.alert('Error: ' + (result.data.message || 'Unknown error occurred'));
            }
        }, function(error) {
            console.error('Error saving plan:', error);
            bootbox.alert('Error saving training plan. Please try again.');
        });
    }

    // Delete training plan
    $scope.deletePlan = function(planId) {
        bootbox.confirm('Are you sure you want to delete this training plan?', function(result) {
            if (result) {
                adminFactory.deleteTrainingPlan(planId).then(function(response) {
                    if (response.data && response.data.status === 'success') {
                        Notification.show('Training plan deleted successfully!');
                        loadTrainingPlans();
                    } else {
                        bootbox.alert('Error: ' + (response.data.message || 'Unknown error'));
                    }
                }, function(error) {
                    console.error('Error deleting plan:', error);
                    bootbox.alert('Error deleting training plan. Please try again.');
                });
            }
        });
    };

    // Cancel and go back
    $scope.cancel = function() {
        $state.go('master-training-plan');
    };

    // Get employee name by code
    $scope.getEmployeeName = function(empCode) {
        if (!$scope.employees || !Array.isArray($scope.employees)) {
            return empCode;
        }
        var emp = $scope.employees.find(function(e) {
            return e.emp_code === empCode;
        });
        return emp ? emp.emp_fname + ' ' + emp.emp_lname : empCode;
    };

    // Get course title by ID
    $scope.getCourseTitle = function(courseId) {
        if (!$scope.trainingCourses || !Array.isArray($scope.trainingCourses)) {
            return '';
        }
        var course = $scope.trainingCourses.find(function(c) {
            return c.id == courseId;
        });
        return course ? course.title : '';
    };

    // Get status badge class
    $scope.getStatusClass = function(status) {
        switch(status) {
            case 'Draft': return 'label-default';
            case 'Pending': return 'label-warning';
            case 'Approved': return 'label-success';
            case 'Rejected': return 'label-danger';
            default: return 'label-info';
        }
    };

    // Calculate total class hours
    $scope.getTotalClassHours = function() {
        var total = 0;
        for (var i = 0; i < $scope.planDetails.length; i++) {
            total += parseFloat($scope.planDetails[i].class_hours) || 0;
        }
        return total;
    };

    // Calculate total classes count
    $scope.getTotalClassesCount = function() {
        var total = 0;
        for (var i = 0; i < $scope.planDetails.length; i++) {
            total += parseInt($scope.planDetails[i].project_classes_count) || 0;
        }
        return total;
    };

    // Get dates for a specific month (1-12) from plan_dates array
    // Returns dates formatted like "12,14,17,19" for that month
    $scope.getMonthDates = function(planDates, monthNumber) {
        if (!planDates || planDates.length === 0) {
            return '';
        }
        
        // Parse plan_dates if it's a string
        var datesArray = planDates;
        if (typeof planDates === 'string') {
            datesArray = planDates.split(',');
        }
        
        var daysInMonth = [];
        
        for (var i = 0; i < datesArray.length; i++) {
            var dateStr = datesArray[i];
            if (!dateStr) continue;
            
            var date = new Date(dateStr);
            // Check if this date is in the requested month (monthNumber is 1-12)
            if (date.getMonth() + 1 === monthNumber) {
                daysInMonth.push(date.getDate());
            }
        }
        
        if (daysInMonth.length === 0) {
            return '';
        }
        
        // Sort days and return as comma-separated string
        daysInMonth.sort(function(a, b) { return a - b; });
        return daysInMonth.join(',');
    };

    // Get dates with month name - for display like "OCTOBER 16,17"
    $scope.getMonthDatesWithName = function(planDates, monthNumber) {
        var dates = $scope.getMonthDates(planDates, monthNumber);
        
        if (!dates) {
            return '';
        }
        
        var monthNames = ['JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 
                          'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'];
        
        return monthNames[monthNumber - 1] + ' ' + dates;
    };

    // Format time from SQL time format to 0800H-0900H format
    $scope.formatClassTime = function(timeFrom, timeTo) {
        if (!timeFrom || !timeTo) {
            return '';
        }
        
        // Extract HH:mm from time strings (e.g., "11:00:00.0000000" -> "11:00")
        var fromParts = timeFrom.toString().split(':');
        var toParts = timeTo.toString().split(':');
        
        if (fromParts.length < 2 || toParts.length < 2) {
            return '';
        }
        
        var fromHour = fromParts[0].padStart(2, '0');
        var fromMin = fromParts[1].padStart(2, '0');
        var toHour = toParts[0].padStart(2, '0');
        var toMin = toParts[1].padStart(2, '0');
        
        return fromHour + fromMin + 'H-' + toHour + toMin + 'H';
    };

    // Group training details by classification
    // Cache the result to prevent infinite digest loop
    $scope.groupedDetails = [];
    
    function updateGroupedDetails() {
        if (!$scope.planDetails || $scope.planDetails.length === 0) {
            $scope.groupedDetails = [];
            return;
        }

        var groups = {};
        var classificationData = [];

        // Group details by classification_name and store classification_id
        $scope.planDetails.forEach(function(detail) {
            var className = detail.classification_name || 'UNCATEGORIZED';
            var classId = detail.classification_id || 999;
            
            if (!groups[className]) {
                groups[className] = {
                    name: className,
                    id: classId,
                    details: []
                };
                classificationData.push(groups[className]);
            }
            
            groups[className].details.push(detail);
        });

        // Sort classifications by classification_id in ascending order
        classificationData.sort(function(a, b) {
            return (parseInt(a.id) || 999) - (parseInt(b.id) || 999);
        });

        $scope.groupedDetails = classificationData;
    }
    
    // Keep the function for backward compatibility, but return cached result
    $scope.groupByClassification = function() {
        return $scope.groupedDetails;
    };

    // Get continuous index across all classifications (for print view)
    $scope.getContinuousIndex = function(groupIndex, detailIndex) {
        var count = 0;
        for (var i = 0; i < groupIndex; i++) {
            count += $scope.groupedDetails[i].details.length;
        }
        return count + detailIndex + 1;
    };

    // Export training plan to Excel (matching print layout format with colors)
    $scope.exportToExcel = function() {
        if (!$scope.currentPlan || !$scope.planDetails || $scope.planDetails.length === 0) {
            bootbox.alert('No training plan data to export.');
            return;
        }

        try {
            // Build HTML table with inline styles (Excel recognizes this format)
            var html = '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">';
            html += '<head><meta charset="utf-8"><!--[if gte mso 9]><xml><x:ExcelWorkbook><x:ExcelWorksheets><x:ExcelWorksheet>';
            html += '<x:Name>Training Plan ' + $scope.currentPlan.tp_year + '</x:Name>';
            html += '<x:WorksheetOptions><x:DisplayGridlines/></x:WorksheetOptions></x:ExcelWorksheet></x:ExcelWorksheets></x:ExcelWorkbook></xml><![endif]-->';
            html += '<style>';
            html += 'table { border-collapse: collapse; width: 100%; font-family: Calibri, sans-serif; }';
            html += 'th, td { border: 0.5pt solid black; padding: 2px; vertical-align: middle; font-size: 8pt; }';
            html += 'th { background-color: #46EC04; }';
            html += '.no-border { border: none !important; }';
            html += '.logo-cell { text-align: center; padding: 5px; border: none !important; }';
            html += '.logo-img { height: 40px; margin: 0 10px; }';
            html += '.title { font-size: 14pt; font-weight: bold; text-align: center; padding: 10px; border: none !important; background-color: white; }';
            html += '.subtitle { font-size: 11pt; font-weight: bold; text-align: center; padding: 5px; border: none !important; background-color: white; }';
            html += '.header { background-color: #46EC04; font-weight: bold; text-align: center; font-size: 8pt; }';
            html += '.classification { background-color: #FFFF00; font-weight: bold; text-align: center; padding: 3px; font-size: 8pt; }';
            html += '.plan-date { background-color: #90EE90; text-align: center; font-size: 8pt; }';
            html += '.actual-date { background-color: #FFFF99; text-align: center; font-size: 8pt; }';
            html += '.empty-cell { background-color: #FFFFFF; font-size: 8pt; }';
            html += '.info-cell { text-align: center; font-size: 8pt; background-color: #FFFFFF; }';
            html += '.col-num { width: 20px; }';
            html += '.col-training { width: 200px; }';
            html += '.col-hours { width: 50px; }';
            html += '.col-classes { width: 50px; }';
            html += '.col-signups { width: 50px; }';
            html += '.col-time { width: 80px; }';
            html += '.col-participants { width: 150px; }';
            html += '.col-month { width: 60px; }';
            html += '</style></head><body>';
            
            // Title (without logos - images don't export well to Excel)
            html += '<table>';
            html += '<tr><td colspan="19" class="title">' + $scope.currentPlan.tp_year + ' MASTER TRAINING PLAN FOR ASPAC GROUP OF COMPANIES</td></tr>';
            html += '<tr><td colspan="19" class="subtitle">Effective: ' + (new Date($scope.currentPlan.created_at).toLocaleDateString('en-US', {month: 'long', day: 'numeric', year: 'numeric'})) + '</td></tr>';
            html += '<tr><td colspan="19" class="no-border" style="background-color: white;">&nbsp;</td></tr>';
            
            // Header row 1
            html += '<tr>';
            html += '<th rowspan="2" class="header col-num" style="background-color: #46EC04;">#</th>';
            html += '<th rowspan="2" class="header col-training" style="background-color: #46EC04;">LIST OF TRAININGS</th>';
            html += '<th rowspan="2" class="header col-hours" style="background-color: #46EC04;">TOTAL NO. OF CLASS HOURS</th>';
            html += '<th rowspan="2" class="header col-classes" style="background-color: #46EC04;">NO. OF PROJ. CLASSES</th>';
            html += '<th rowspan="2" class="header col-signups" style="background-color: #46EC04;">NO. OF SIGN UPS</th>';
            html += '<th rowspan="2" class="header col-time" style="background-color: #46EC04;">CLASS TIME</th>';
            html += '<th rowspan="2" class="header col-participants" style="background-color: #46EC04;">TARGET PARTICIPANTS</th>';
            html += '<th colspan="12" class="header" style="background-color: #46EC04;">TRAINING SCHEDULE</th>';
            html += '</tr>';
            
            // Header row 2 - Months
            html += '<tr>';
            var months = ['JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 
                         'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'];
            months.forEach(function(month) {
                html += '<th class="header col-month" style="background-color: #46EC04;">' + month + '</th>';
            });
            html += '</tr>';
            
            // Group data by classification
            var groups = $scope.groupByClassification();
            var rowIndex = 1;
            
            groups.forEach(function(group) {
                // Classification header row
                html += '<tr><td colspan="19" class="classification">' + group.name + '</td></tr>';
                
                // Add training details for this classification
                group.details.forEach(function(detail) {
                    // Helper function to find consecutive month groups
                    function getConsecutiveMonthGroups(months) {
                        if (months.length === 0) return [];
                        var groups = [];
                        var currentGroup = [months[0]];
                        
                        for (var i = 1; i < months.length; i++) {
                            if (months[i] === months[i-1] + 1) {
                                // Consecutive month
                                currentGroup.push(months[i]);
                            } else {
                                // Not consecutive, start new group
                                groups.push(currentGroup);
                                currentGroup = [months[i]];
                            }
                        }
                        groups.push(currentGroup); // Add last group
                        return groups;
                    }
                    
                    // Check which months have plan dates
                    var planMonths = [];
                    var actualMonths = [];
                    for (var m = 1; m <= 12; m++) {
                        if ($scope.getMonthDates(detail.plan_dates, m)) planMonths.push(m);
                        if ($scope.getMonthDates(detail.actual_plan_dates, m)) actualMonths.push(m);
                    }
                    
                    // Get consecutive groups
                    var planGroups = getConsecutiveMonthGroups(planMonths);
                    var actualGroups = getConsecutiveMonthGroups(actualMonths);
                    
                    // Determine all months that have either plan or actual dates
                    var allMonthsWithData = [];
                    for (var m = 1; m <= 12; m++) {
                        if (planMonths.indexOf(m) !== -1 || actualMonths.indexOf(m) !== -1) {
                            allMonthsWithData.push(m);
                        }
                    }
                    
                    // Plan Dates Row
                    html += '<tr>';
                    html += '<td rowspan="2" class="info-cell">' + rowIndex + '</td>';
                    html += '<td rowspan="2" class="info-cell" style="text-align: left;"><strong>' + (detail.course_title || '') + '</strong></td>';
                    html += '<td rowspan="2" class="info-cell">' + (detail.class_hours || '') + '</td>';
                    html += '<td rowspan="2" class="info-cell">' + (detail.project_classes_count || '') + '</td>';
                    html += '<td rowspan="2" class="info-cell">' + (detail.signup_count || '') + '</td>';
                    html += '<td rowspan="2" class="info-cell">' + ($scope.formatClassTime(detail.class_time_from, detail.class_time_to) || '') + '</td>';
                    html += '<td rowspan="2" class="info-cell" style="text-align: left;">' + (detail.participants || '') + '</td>';
                    
                    // Add plan dates - iterate through each group
                    var processedPlanMonths = [];
                    for (var m = 1; m <= 12; m++) {
                        if (processedPlanMonths.indexOf(m) !== -1) continue;
                        
                        var hasPlanDates = planMonths.indexOf(m) !== -1;
                        var hasActualDates = actualMonths.indexOf(m) !== -1;
                        
                        if (hasPlanDates || hasActualDates) {
                            // Find which plan group this month belongs to
                            var groupIndex = -1;
                            for (var g = 0; g < planGroups.length; g++) {
                                if (planGroups[g].indexOf(m) !== -1) {
                                    groupIndex = g;
                                    break;
                                }
                            }
                            
                            if (groupIndex !== -1 && planGroups[groupIndex][0] === m) {
                                // Start of a consecutive group
                                var group = planGroups[groupIndex];
                                var colspan = group.length;
                                
                                // Build combined date string for this group
                                var groupDateStr = [];
                                for (var gm = 0; gm < group.length; gm++) {
                                    var monthDates = $scope.getMonthDatesWithName(detail.plan_dates, group[gm]);
                                    if (monthDates) groupDateStr.push(monthDates);
                                }
                                
                                html += '<td colspan="' + colspan + '" class="plan-date">' + groupDateStr.join(' & ') + '</td>';
                                
                                // Mark these months as processed
                                for (var gm = 0; gm < group.length; gm++) {
                                    processedPlanMonths.push(group[gm]);
                                }
                                m = group[group.length - 1]; // Skip to end of group
                            } else if (!hasPlanDates) {
                                // This month has actual but not plan
                                html += '<td class="empty-cell"></td>';
                            }
                        } else {
                            // Empty cell with rowspan
                            html += '<td rowspan="2" class="empty-cell"></td>';
                        }
                    }
                    html += '</tr>';
                    
                    // Actual Dates Row
                    html += '<tr>';
                    var processedActualMonths = [];
                    for (var m = 1; m <= 12; m++) {
                        if (processedActualMonths.indexOf(m) !== -1) continue;
                        
                        var hasPlanDates = planMonths.indexOf(m) !== -1;
                        var hasActualDates = actualMonths.indexOf(m) !== -1;
                        
                        if (hasPlanDates || hasActualDates) {
                            // Find which actual group this month belongs to
                            var groupIndex = -1;
                            for (var g = 0; g < actualGroups.length; g++) {
                                if (actualGroups[g].indexOf(m) !== -1) {
                                    groupIndex = g;
                                    break;
                                }
                            }
                            
                            if (groupIndex !== -1 && actualGroups[groupIndex][0] === m) {
                                // Start of a consecutive group
                                var group = actualGroups[groupIndex];
                                var colspan = group.length;
                                
                                // Build combined date string for this group
                                var groupDateStr = [];
                                for (var gm = 0; gm < group.length; gm++) {
                                    var monthDates = $scope.getMonthDatesWithName(detail.actual_plan_dates, group[gm]);
                                    if (monthDates) groupDateStr.push(monthDates);
                                }
                                
                                html += '<td colspan="' + colspan + '" class="actual-date">' + groupDateStr.join(' & ') + '</td>';
                                
                                // Mark these months as processed
                                for (var gm = 0; gm < group.length; gm++) {
                                    processedActualMonths.push(group[gm]);
                                }
                                m = group[group.length - 1]; // Skip to end of group
                            } else if (!hasActualDates) {
                                // This month has plan but not actual
                                html += '<td class="empty-cell"></td>';
                            }
                        }
                        // Empty cells with rowspan were already added in plan row
                    }
                    html += '</tr>';
                    
                    rowIndex++;
                });
                
                // Don't reset rowIndex - keep it continuous across all classifications
            });
            
            // Add signature section
            html += '<tr><td colspan="19" class="no-border" style="background-color: white; padding: 20px 0 10px 0;">&nbsp;</td></tr>';
            html += '<tr>';
            html += '<td colspan="4" style="vertical-align: top; padding: 10px; border: none; font-size: 8pt; font-family: Calibri, sans-serif;">';
            html += '<strong>Prepared by</strong><br><br>';
            html += '<strong style="text-decoration: underline;">' + ($scope.currentPlan.prepared_by_name || 'N/A') + '</strong><br>';
            html += 'Quality Systems Coordinator<br>';
            html += 'DATE SIGNED: _______________';
            html += '</td>';
            html += '<td colspan="3" style="vertical-align: top; padding: 10px; border: none; font-size: 8pt; font-family: Calibri, sans-serif;">';
            html += '<strong>Noted by</strong><br><br>';
            html += '<strong style="text-decoration: underline;">' + ($scope.currentPlan.noted_by_name || 'N/A') + '</strong><br>';
            html += 'Manager - HR & Admin<br>';
            html += 'DATE SIGNED: _______________';
            html += '</td>';
            html += '<td colspan="12" style="vertical-align: top; padding: 10px; border: none; font-size: 8pt; font-family: Calibri, sans-serif;">';
            html += '<strong>Approved By:</strong><br><br>';
            html += '<table style="width: 100%; border-collapse: collapse;"><tr>';
            html += '<td style="width: 25%; vertical-align: top; padding: 0 10px 0 0; border: none;">';
            html += '<strong style="text-decoration: underline;">' + ($scope.currentPlan.vp_approver_name || 'N/A') + '</strong><br>';
            html += 'Vice President - Finance & Admin<br>';
            html += 'DATE SIGNED: _______________';
            html += '</td>';
            html += '<td style="width: 25%; vertical-align: top; padding: 0 10px 0 0; border: none;">';
            html += '<strong style="text-decoration: underline;">' + ($scope.currentPlan.aspac_approver_name || 'N/A') + '</strong><br>';
            html += 'President - ASPAC International Inc.<br>';
            html += 'DATE SIGNED: _______________';
            html += '</td>';
            html += '<td style="width: 25%; vertical-align: top; padding: 0 10px 0 0; border: none;">';
            html += '<strong style="text-decoration: underline;">' + ($scope.currentPlan.alkhemy_approver_name || 'N/A') + '</strong><br>';
            html += 'President - Alkhemy Properties Inc.<br>';
            html += 'DATE SIGNED: _______________';
            html += '</td>';
            html += '<td style="width: 25%; vertical-align: top; padding: 0; border: none;">';
            html += '<strong style="text-decoration: underline;">' + ($scope.currentPlan.superhawk_approver_name || 'N/A') + '</strong><br>';
            html += 'President - Superhawk Logistics Inc.<br>';
            html += 'DATE SIGNED: _______________';
            html += '</td>';
            html += '</tr></table>';
            html += '</td>';
            html += '</tr>';
            
            html += '</table></body></html>';
            
            // Create blob and download
            var blob = new Blob([html], {
                type: 'application/vnd.ms-excel;charset=utf-8'
            });
            
            var filename = 'Training_Plan_' + $scope.currentPlan.tp_year + '_' + 
                          new Date().toISOString().slice(0, 10).replace(/-/g, '') + '.xls';
            
            // Use saveAs or create download link
            if (navigator.msSaveBlob) { // IE 10+
                navigator.msSaveBlob(blob, filename);
            } else {
                var link = document.createElement('a');
                if (link.download !== undefined) {
                    var url = URL.createObjectURL(blob);
                    link.setAttribute('href', url);
                    link.setAttribute('download', filename);
                    link.style.visibility = 'hidden';
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                    URL.revokeObjectURL(url);
                }
            }

            console.log('Excel file exported successfully:', filename);
        } catch (error) {
            console.error('Error exporting to Excel:', error);
            bootbox.alert('Error exporting to Excel. Please try again.');
        }
    };

});

/**
 * Training Plan List Controller (View Only)
 * This controller handles the view-only training plan list
 * No add, edit, or delete functionality - only viewing
 * Uses same API as master-training-plan
 */
app.controller('trainingPlanListController', ['$scope', '$state', 'adminFactory', 'authService', '$timeout',
    function($scope, $state, adminFactory, authService, $timeout) {
    
    // UPDATED: October 22, 2025 - Load user's training_plan_div entries instead of master plans
    $scope.myTrainingPlanDivisions = [];
    $scope.authentication = authService.authentication;
    
    // Status options for dropdown filter
    $scope.statusOptions = ['Draft', 'Submitted', 'Approved', 'Rejected'];
    
    // Initialize
    $scope.init = function() {
        console.log('Training Plan List Controller initialized');
        console.log('Current user:', $scope.authentication.userAccount);
        $scope.loadMyTrainingPlanDivisions();
     
    };
    
    // Load user's training plan divisions
    $scope.loadMyTrainingPlanDivisions = function() {
        console.log('Loading my training plan divisions...');
        adminFactory.getMyTrainingPlanDivisions($scope.authentication.userAccount)
            .then(function(response) {
                if (response.data && !response.data.error) {
                    $scope.myTrainingPlanDivisions = response.data;
                    console.log('My training plan divisions loaded:', $scope.myTrainingPlanDivisions);
                } else {
                    $scope.myTrainingPlanDivisions = [];
                    console.error('Error loading training plan divisions:', response.data ? response.data.error : 'Unknown error');
                }
            }, function(error) {
                console.error('Error loading training plan divisions:', error);
                $scope.myTrainingPlanDivisions = [];
            });
    };
    
    // Add new training plan - Redirect to training-plan-view without planDivId
    $scope.addNewTrainingPlan = function() {
        console.log('Adding new training plan');
        $state.go('training-plan-view', { planDivId: null });
    };
    
    // View training plan division - Redirect to training-plan-view with planDivId
    $scope.viewTrainingPlanDiv = function(planDiv) {
        console.log('Viewing training plan division:', planDiv.id);
        $state.go('training-plan-view', { planDivId: planDiv.id });
    };
    
    // Edit training plan division (same as view for now)
    $scope.editTrainingPlanDiv = function(planDiv) {
        if (planDiv.status !== 'Draft') {
            bootbox.alert({
                message: '<i class="fa fa-exclamation-triangle" style="color: orange; font-size: 24px;"></i><br><br><strong>Not Allowed</strong><br><br>Only Draft training plans can be edited.',
                className: 'training-bootbox'
            });
            return;
        }
        $scope.viewTrainingPlanDiv(planDiv);
    };
    
    // Delete training plan division
    $scope.deleteTrainingPlanDiv = function(planDiv) {
        if (planDiv.status !== 'Draft') {
            bootbox.alert({
                message: '<i class="fa fa-exclamation-triangle" style="color: orange; font-size: 24px;"></i><br><br><strong>Not Allowed</strong><br><br>Only Draft training plans can be deleted.',
                className: 'training-bootbox'
            });
            return;
        }
        
        bootbox.confirm({
            message: '<i class="fa fa-trash"></i><br><br><strong>Confirm Deletion</strong><br><br>Are you sure you want to delete this training plan division entry?<br><br>All participants will be removed.',
            className: 'training-bootbox',
            buttons: {
                confirm: {
                    label: '<i class="fa fa-trash"></i> Delete',
                    className: 'btn-danger'
                },
                cancel: {
                    label: '<i class="fa fa-times"></i> Cancel',
                    className: 'btn-default'
                }
            },
            callback: function(result) {
                if (result) {
                    adminFactory.deleteTrainingPlanDivision(planDiv.id)
                        .then(function(response) {
                            if (response.data && response.data.success) {
                                bootbox.alert({
                                    message: 'Training plan division deleted successfully!',
                                    className: 'training-bootbox',
                                    callback: function() {
                                        $scope.$apply(function() {
                                            $scope.loadMyTrainingPlanDivisions();
                                        });
                                        $timeout(function() {
                                            window.scrollTo(0, 0);
                                        }, 100);
                                    }
                                });
                            } else {
                                bootbox.alert({
                                    message: 'Error: ' + (response.data.message || 'Failed to delete'),
                                    className: 'training-bootbox'
                                });
                            }
                        }, function(error) {
                            console.error('Error deleting:', error);
                            bootbox.alert({
                                message: 'Error deleting training plan division',
                                className: 'training-bootbox'
                            });
                        });
                }
            }
        });
    };
    
    // Submit training plan division
    $scope.submitTrainingPlanDiv = function(planDiv) {
        if (planDiv.status !== 'Draft') {
            bootbox.alert({
                message: '<i class="fa fa-info-circle" style="color: blue; font-size: 24px;"></i><br><br><strong>Already Submitted</strong><br><br>This training plan has already been submitted.',
                className: 'training-bootbox'
            });
            return;
        }
        
        bootbox.confirm({
            message: '<i class="fa fa-paper-plane"></i><br><br><strong>Submit Training Plan</strong><br><br>Are you sure you want to submit this training plan?<br><br>You will not be able to edit it after submission.',
            className: 'training-bootbox',
            buttons: {
                confirm: {
                    label: '<i class="fa fa-check"></i> Submit',
                    className: 'btn-success'
                },
                cancel: {
                    label: '<i class="fa fa-times"></i> Cancel',
                    className: 'btn-default'
                }
            },
            callback: function(result) {
                if (result) {
                    adminFactory.submitTrainingPlanDivision(planDiv.id)
                        .then(function(response) {
                            if (response.data && response.data.success) {
                                bootbox.alert({
                                    message: '<i class="fa fa-check-circle" style="color: green; font-size: 24px;"></i><br><br><strong>Success!</strong><br><br>Training plan submitted successfully!',
                                    className: 'training-bootbox',
                                    callback: function() {
                                        $scope.loadMyTrainingPlanDivisions();
                                        $timeout(function() {
                                            window.scrollTo(0, 0);
                                        }, 100);
                                    }
                                });
                            } else {
                                bootbox.alert({
                                    message: '<i class="fa fa-exclamation-triangle" style="color: red; font-size: 24px;"></i><br><br><strong>Error!</strong><br><br>' + (response.data.message || 'Failed to submit'),
                                    className: 'training-bootbox'
                                });
                            }
                        }, function(error) {
                            console.error('Error submitting:', error);
                            bootbox.alert({
                                message: '<i class="fa fa-exclamation-triangle" style="color: red; font-size: 24px;"></i><br><br><strong>Error!</strong><br><br>Failed to submit training plan. Please try again.',
                                className: 'training-bootbox'
                            });
                        });
                }
            }
        });
    };
    
    // Get status class for label styling
    $scope.getStatusClass = function(status) {
        switch(status) {
            case 'Draft':
                return 'label-warning';
            case 'Submitted':
                return 'label-info';
            case 'Approved':
                return 'label-success';
            case 'Rejected':
                return 'label-danger';
            default:
                return 'label-default';
        }
    };
    
    // Initialize on load
    $scope.init();
    
}]);

/**
 * Training Plan View Controller
 * UPDATED: October 22, 2025 - Handles both view and create modes
 * If planDivId exists: load existing entry and show courses
 * If planDivId is null: show master plan selector first
 */
app.controller('trainingPlanViewController', ['$scope', '$state', '$stateParams', '$timeout', 'adminFactory', 'authService',
    function($scope, $state, $stateParams, $timeout, adminFactory, authService) {
    
    // Initialize scope variables
    $scope.currentPlan = {};
    $scope.planDetails = [];
    $scope.authentication = authService.authentication;
    $scope.userDepartment = '';
    $scope.userDivision = '';
    $scope.userDeptCode = '';
    $scope.userDivCode = '';
    $scope.isDepartmentHead = false;
    $scope.userDeptId = '';
    $scope.availableDivisions = [];
    
    // UPDATED: October 22, 2025 - Use object to avoid ng-if scope issues
    $scope.selection = {
        division: null,
        masterPlan: null
    };
    
    // ADDED: October 22, 2025 - New variables for create/view modes
    $scope.planDivId = $stateParams.planDivId;
    $scope.isCreateMode = !$scope.planDivId; // true if creating new, false if viewing existing
    // UPDATED: October 22, 2025 - Initialize to true to prevent button flash, will be set to false if Draft status
    $scope.isViewMode = !$scope.isCreateMode; // Start as true for existing plans, will update after loading status
    $scope.showMasterPlanSelector = false;
    $scope.showCourseSection = false;
    $scope.coursesLoaded = false; // ADDED: October 23, 2025 - Track if courses are fully loaded
    $scope.masterTrainingPlans = []; // List of available master plans (2025, 2024, etc.)
    $scope.selectedMasterPlan = null;
    $scope.currentPlanDiv = null; // The training_plan_div entry being viewed/created
    $scope.courseParticipants = []; // Array to hold participants for each course before saving
    
    // Initialize
    // UPDATED: October 22, 2025 - Check if viewing existing or creating new
    $scope.init = function() {
        console.log('Training Plan View Controller initialized');
        console.log('Current user account:', $scope.authentication.userAccount);
        console.log('planDivId from route:', $scope.planDivId);
        console.log('isCreateMode:', $scope.isCreateMode);
        
        // Load user info for authorization
        $scope.loadUserDepartmentInfo();
        
        if ($scope.isCreateMode) {
            // Creating new - show master plan selector
            console.log('CREATE MODE: Show master plan selector');
            $scope.showMasterPlanSelector = true;
            $scope.showCourseSection = false;
            $scope.loadAvailableMasterPlans();
        } else {
            // Viewing existing - load the entry and show courses
            console.log('VIEW MODE: Load existing entry and show courses');
            $scope.showMasterPlanSelector = false;
            $scope.showCourseSection = true;
            $scope.loadExistingPlanDiv();
        }
    };
    
    // Load current user's department and division
    $scope.loadUserDepartmentInfo = function() {
        // Check if user is department head or division head
        adminFactory.checkDepartmentHead($scope.authentication.userAccount).then(function(result) {
            console.log('Department/Division head check result:', result);
            if (result.data && result.data.isDepartmentHead) {
                $scope.isDepartmentHead = true;
                $scope.availableDivisions = result.data.divisions || [];
                console.log('User is Department/Division Head!');
                console.log('Available divisions:', $scope.availableDivisions);
                
                // Auto-select first division if only one
                if ($scope.availableDivisions.length === 1) {
                    $scope.selectedDivisionForParticipants = $scope.availableDivisions[0];
                    console.log('Auto-selected single division:', $scope.selectedDivisionForParticipants);
                }
            } else {
                $scope.isDepartmentHead = false;
                $scope.availableDivisions = [];
                console.log('User is NOT a Department/Division Head');
            }
        }, function(error) {
            console.error('Error checking head status:', error);
            $scope.isDepartmentHead = false;
        });
    };
    
    // ADDED: October 22, 2025 - Load available master training plans for selection
    $scope.loadAvailableMasterPlans = function() {
        console.log('Loading available master training plans...');
        adminFactory.getTrainingPlans().then(function(result) {
            if (result.data && result.data.status === 'success') {
                $scope.masterTrainingPlans = result.data.data;
                console.log('Master training plans loaded:', $scope.masterTrainingPlans);
            } else {
                $scope.masterTrainingPlans = [];
                bootbox.alert('Error loading training plans. Please try again.');
            }
        }, function(error) {
            console.error('Error loading master plans:', error);
            $scope.masterTrainingPlans = [];
            bootbox.alert('Error loading training plans. Please try again.');
        });
    };
    
    // ADDED: October 22, 2025 - Load existing training_plan_div entry
    $scope.loadExistingPlanDiv = function() {
        console.log('Loading existing training plan division entry:', $scope.planDivId);
        
        // Load the training_plan_div details
        adminFactory.getMyTrainingPlanDivisions($scope.authentication.userAccount)
            .then(function(response) {
                if (response.data && !response.data.error) {
                    // Find the specific entry
                    var planDiv = response.data.find(function(item) {
                        return item.id == $scope.planDivId;
                    });
                    
                    if (planDiv) {
                        $scope.currentPlanDiv = planDiv;
                        $scope.planId = planDiv.training_plan_id;
                        
                        // IMPORTANT: Determine if this is view mode (read-only) or edit mode (Draft)
                        // View mode: status is 'For Approval' or 'Approved' - read-only
                        // Edit mode: status is 'Draft' - can edit and update
                        $scope.isViewMode = (planDiv.status !== 'Draft');
                        console.log('Status:', planDiv.status, 'isViewMode:', $scope.isViewMode);
                        
                        // IMPORTANT: Set the division from the existing planDiv record
                        $scope.selection.division = {
                            id: planDiv.div_id,
                            Div_name: planDiv.Div_name,
                            di_name: planDiv.di_name,
                            dept_id: planDiv.dept_id,
                            dept_name: planDiv.dept_name
                        };
                        
                        console.log('Found plan div entry:', $scope.currentPlanDiv);
                        console.log('Set division to:', $scope.selection.division);
                        
                        // Load the master training plan for reference
                        adminFactory.getTrainingPlans().then(function(result) {
                            if (result.data && result.data.status === 'success') {
                                var masterPlan = result.data.data.find(function(plan) {
                                    return plan.id == planDiv.training_plan_id;
                                });
                                if (masterPlan) {
                                    $scope.selectedMasterPlan = masterPlan;
                                    console.log('Set master plan to:', $scope.selectedMasterPlan);
                                }
                            }
                        });
                        
                        // Load the training plan details (courses)
                        $scope.loadPlanDetails();
                        
                        // Load existing participants
                        $scope.loadExistingParticipants();
                        
                        // Show course section directly (skip master plan selector)
                        $scope.showMasterPlanSelector = false;
                        $scope.showCourseSection = true;
                    } else {
                        bootbox.alert({
                            message: '<i class="fa fa-exclamation-triangle" style="color: orange; font-size: 24px;"></i><br><br><strong>Not Found</strong><br><br>Training plan division entry not found.',
                            className: 'training-bootbox',
                            callback: function() {
                                $state.go('training-plan-list');
                            }
                        });
                    }
                } else {
                    bootbox.alert({
                        message: '<i class="fa fa-exclamation-triangle" style="color: red; font-size: 24px;"></i><br><br><strong>Error</strong><br><br>Error loading training plan division.',
                        className: 'training-bootbox',
                        callback: function() {
                            $state.go('training-plan-list');
                        }
                    });
                }
            }, function(error) {
                console.error('Error loading plan div:', error);
                bootbox.alert({
                    message: '<i class="fa fa-exclamation-triangle" style="color: red; font-size: 24px;"></i><br><br><strong>Error</strong><br><br>Error loading training plan division.',
                    className: 'training-bootbox',
                    callback: function() {
                        $state.go('training-plan-list');
                    }
                });
            });
    };
    
    // ADDED: October 22, 2025 - Load existing participants from database
    $scope.loadExistingParticipants = function() {
        console.log('Loading existing participants for planDivId:', $scope.planDivId);
        
        adminFactory.getTrainingPlanDivParticipants($scope.planDivId)
            .then(function(response) {
                console.log('=== PARTICIPANTS API RESPONSE ===');
                console.log('Full response:', response);
                console.log('Response data:', response.data);
                
                if (response.data && response.data.success) {
                    var participants = response.data.participants || [];
                    console.log('Loaded participants from database:', participants);
                    console.log('Number of participant records:', participants.length);
                    
                    // UPDATED: October 22, 2025 - API now returns expanded participants with emp names
                    $scope.courseParticipants = participants.map(function(dbParticipant) {
                        console.log('Mapping participant:', dbParticipant);
                        console.log('  - training_plan_details_id:', dbParticipant.training_plan_details_id);
                        console.log('  - participants:', dbParticipant.participants);
                        return {
                            detailId: dbParticipant.training_plan_details_id,
                            course_title: dbParticipant.course_title,
                            course_code: dbParticipant.course_code,
                            participants: dbParticipant.participants // Already expanded with emp_name from API
                        };
                    });
                    
                    console.log('=== FINAL courseParticipants ARRAY ===');
                    console.log('courseParticipants:', $scope.courseParticipants);
                    console.log('Number of courses with participants:', $scope.courseParticipants.length);
                    
                    // Log each course participants
                    $scope.courseParticipants.forEach(function(cp, index) {
                        console.log('Course ' + index + ':', {
                            detailId: cp.detailId,
                            course_title: cp.course_title,
                            participantCount: cp.participants.length
                        });
                    });
                } else {
                    console.log('No existing participants found or API returned error');
                    $scope.courseParticipants = [];
                }
            }, function(error) {
                console.error('Error loading participants:', error);
                $scope.courseParticipants = [];
            });
    };
    
    // ADDED: October 22, 2025 - When user selects a master training plan
    // UPDATED: October 22, 2025 - Show division selector after master plan selected
    $scope.onMasterPlanSelected = function() {
        if (!$scope.selectedMasterPlan) {
            return;
        }
        
        console.log('Master plan selected:', $scope.selectedMasterPlan);
        
        // Check if user is department/division head
        if (!$scope.isDepartmentHead || $scope.availableDivisions.length === 0) {
            bootbox.alert('You must be a department or division head to create a training plan.');
            $scope.selectedMasterPlan = null;
            return;
        }
        
        // Auto-select first division if only one available
        if ($scope.availableDivisions.length === 1) {
            $scope.selection.division = $scope.availableDivisions[0];
            console.log('Auto-selected single division:', $scope.selection.division);
            // Don't auto-proceed, wait for user to click Proceed button
        } else {
            // Multiple divisions - keep selector visible and wait for division selection
            console.log('Multiple divisions available, waiting for selection');
            $scope.selection.division = null;
        }
    };
    
    // ADDED: October 22, 2025 - When user selects a division
    $scope.onDivisionSelected = function() {
        console.log('Division selected:', $scope.selection.division);
        
        // Force AngularJS to update
        if (!$scope.$$phase) {
            $scope.$apply();
        }
    };
    
    // ADDED: October 22, 2025 - Proceed button clicked - show courses
    $scope.proceedToShowCourses = function() {
        if (!$scope.selectedMasterPlan || !$scope.selection.division) {
            bootbox.alert('Please select both training plan and division.');
            return;
        }
        
        console.log('Proceeding to show courses...');
        console.log('Selected plan:', $scope.selectedMasterPlan);
        console.log('Selected division:', $scope.selection.division);
        
        // UPDATED: October 22, 2025 - Set isViewMode BEFORE showing course section to prevent button flash
        $scope.isViewMode = false;
        
        // Hide selector and show courses
        $scope.showMasterPlanSelector = false;
        $scope.showCourseSection = true;
        
        // Load the training plan courses
        $scope.planId = $scope.selectedMasterPlan.id;
        $scope.loadPlanDetails();
    };
    
    // ADDED: October 22, 2025 - Create new training_plan_div entry
    $scope.createTrainingPlanDiv = function() {
        if (!$scope.selectedMasterPlan || !$scope.selection.division) {
            bootbox.alert('Please select both training plan and division.');
            return;
        }
        
        var data = {
            training_plan_id: $scope.selectedMasterPlan.id,
            dept_id: $scope.selection.division.dept_id,
            div_id: $scope.selection.division.id,
            created_by: $scope.authentication.userAccount
        };
        
        console.log('Creating training_plan_div entry:', data);
        
        adminFactory.createTrainingPlanDivision(data)
            .then(function(response) {
                if (response.data && response.data.success) {
                    $scope.planDivId = response.data.id;
                    $scope.isCreateMode = false;
                    $scope.showMasterPlanSelector = false;
                    $scope.showCourseSection = true;
                    
                    // Load the training plan details
                    $scope.planId = $scope.selectedMasterPlan.id;
                    $scope.loadPlanDetails();
                    
                    bootbox.alert('Training plan created successfully! You can now add participants.');
                } else {
                    bootbox.alert('Error: ' + (response.data.message || 'Failed to create training plan'));
                }
            }, function(error) {
                console.error('Error creating training plan div:', error);
                bootbox.alert('Error creating training plan. Please try again.');
            });
    };
    
    // Load plan details using API
    $scope.loadPlanDetails = function() {
        console.log('Loading plan details for ID:', $scope.planId);
        $scope.coursesLoaded = false; // Reset loading state
        
        adminFactory.getTrainingPlanById($scope.planId).then(function(result) {
            console.log('Plan details result:', result);
            console.log('Response data:', result.data);
            
            if (result.data && result.data.status === 'success') {
                $scope.currentPlan = result.data.plan;
                $scope.planDetails = result.data.details || [];
                
                console.log('Current Plan:', $scope.currentPlan);
                console.log('Plan Details:', $scope.planDetails);
                console.log('Number of details:', $scope.planDetails.length);
                
                // Process plan details for display
                if ($scope.planDetails && $scope.planDetails.length > 0) {
                    $scope.planDetails.forEach(function(detail) {
                        // Format plan_dates if it's a string
                        if (typeof detail.plan_dates === 'string' && detail.plan_dates) {
                            detail.plan_dates = detail.plan_dates.split(',');
                        }
                        // Format actual_plan_dates if it's a string
                        if (typeof detail.actual_plan_dates === 'string' && detail.actual_plan_dates) {
                            detail.actual_plan_dates = detail.actual_plan_dates.split(',');
                        }
                    });
                }
                
                // Update grouped details for view
                updateGroupedDetails();
                
                // ADDED: October 23, 2025 - Mark courses as fully loaded
                $scope.coursesLoaded = true;
                console.log('Courses loaded successfully');
            } else {
                console.error('Error loading plan details:', result.data);
                bootbox.alert('Error loading training plan details.');
                $scope.coursesLoaded = false;
            }
        }, function(error) {
            console.error('API Error:', error);
            bootbox.alert('Error loading training plan details. Please try again.');
            $scope.coursesLoaded = false;
        });
    };
    
    // Helper Functions for Display
    
    // Get dates for a specific month from plan_dates array
    $scope.getMonthDates = function(planDates, monthNumber) {
        if (!planDates || planDates.length === 0) {
            return '';
        }
        
        // Parse plan_dates if it's a string
        var datesArray = planDates;
        if (typeof planDates === 'string') {
            datesArray = planDates.split(',');
        }
        
        var daysInMonth = [];
        
        for (var i = 0; i < datesArray.length; i++) {
            var dateStr = datesArray[i];
            if (!dateStr) continue;
            
            var date = new Date(dateStr);
            // Check if this date is in the requested month (monthNumber is 1-12)
            if (date.getMonth() + 1 === monthNumber) {
                daysInMonth.push(date.getDate());
            }
        }
        
        if (daysInMonth.length === 0) {
            return '';
        }
        
        // Sort days and return as comma-separated string
        daysInMonth.sort(function(a, b) { return a - b; });
        return daysInMonth.join(',');
    };

    // Get dates with month name - for display like "OCTOBER 16,17"
    $scope.getMonthDatesWithName = function(planDates, monthNumber) {
        var dates = $scope.getMonthDates(planDates, monthNumber);
        
        if (!dates) {
            return '';
        }
        
        var monthNames = ['JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 
                          'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'];
        
        return monthNames[monthNumber - 1] + ' ' + dates;
    };

    // Format time from SQL time format to 0800H-0900H format
    $scope.formatClassTime = function(timeFrom, timeTo) {
        if (!timeFrom || !timeTo) {
            return '';
        }
        
        // Extract HH:mm from time strings (e.g., "11:00:00.0000000" -> "11:00")
        var fromParts = timeFrom.toString().split(':');
        var toParts = timeTo.toString().split(':');
        
        if (fromParts.length < 2 || toParts.length < 2) {
            return '';
        }
        
        var fromHour = fromParts[0].padStart(2, '0');
        var fromMin = fromParts[1].padStart(2, '0');
        var toHour = toParts[0].padStart(2, '0');
        var toMin = toParts[1].padStart(2, '0');
        
        return fromHour + fromMin + 'H-' + toHour + toMin + 'H';
    };

    // Group training details by classification
    $scope.groupedDetails = [];
    
    function updateGroupedDetails() {
        if (!$scope.planDetails || $scope.planDetails.length === 0) {
            $scope.groupedDetails = [];
            return;
        }

        var groups = {};
        var classificationData = [];

        // Group details by classification_name and store classification_id
        $scope.planDetails.forEach(function(detail) {
            var className = detail.classification_name || 'UNCATEGORIZED';
            var classId = detail.classification_id || 999;
            
            if (!groups[className]) {
                groups[className] = {
                    name: className,
                    id: classId,
                    details: []
                };
                classificationData.push(groups[className]);
            }
            
            groups[className].details.push(detail);
        });

        // Sort classifications by classification_id in ascending order
        classificationData.sort(function(a, b) {
            return (parseInt(a.id) || 999) - (parseInt(b.id) || 999);
        });

        $scope.groupedDetails = classificationData;
        console.log('Grouped Details:', $scope.groupedDetails);
    }
    
    // Return grouped details for display
    $scope.groupByClassification = function() {
        return $scope.groupedDetails;
    };

    // Get continuous index across all classifications (for print view)
    $scope.getContinuousIndex = function(groupIndex, detailIndex) {
        var count = 0;
        for (var i = 0; i < groupIndex; i++) {
            count += $scope.groupedDetails[i].details.length;
        }
        return count + detailIndex + 1;
    };
    
    // Get status class for label styling
    $scope.getStatusClass = function(status) {
        switch(status) {
            case 'Draft':
                return 'label-warning';
            case 'Active':
                return 'label-success';
            case 'Completed':
                return 'label-info';
            case 'Cancelled':
                return 'label-danger';
            default:
                return 'label-default';
        }
    };
    
    // Add participants (open modal and load employees)
    $scope.addParticipants = function(detailId, classificationId) {
        console.log('Add participants clicked for detail ID:', detailId, 'Classification ID:', classificationId);
        
        // Check if user is authorized (department head or division head)
        if (!$scope.isDepartmentHead) {
            bootbox.alert({
                message: '<i class="fa fa-exclamation-triangle" style="color: orange; font-size: 24px;"></i><br><br><strong>Not Authorized</strong><br><br>You are not allowed to add participants. Only Department Heads and Division Heads can manage training participants.',
                className: 'training-bootbox'
            });
            return;
        }
        
        // UPDATED: October 22, 2025 - Just show modal, don't create entry yet
        // Entry will be created when user clicks Save in the modal
        proceedToAddParticipants(detailId, classificationId);
    };
    
    // ADDED: October 22, 2025 - Separated logic for adding participants
    function proceedToAddParticipants(detailId, classificationId) {
        console.log('Proceeding to add participants for detail ID:', detailId);
        
        // Find the selected course detail
        var selectedDetail = null;
        for (var i = 0; i < $scope.planDetails.length; i++) {
            if ($scope.planDetails[i].id == detailId) {
                selectedDetail = $scope.planDetails[i];
                break;
            }
        }
        
        if (!selectedDetail) {
            bootbox.alert({
                message: '<i class="fa fa-exclamation-triangle" style="color: orange; font-size: 24px;"></i><br><br><strong>Error</strong><br><br>Course detail not found.',
                className: 'training-bootbox'
            });
            return;
        }
        
        $scope.selectedCourse = {
            detailId: detailId,
            course_title: selectedDetail.course_title,
            course_code: selectedDetail.course_code,
            training_course_id: selectedDetail.training_course_id,
            classification_id: classificationId,
            required_levels: selectedDetail.required_levels || ''
        };
        
        // Initialize arrays
        $scope.recommendedEmployees = [];
        $scope.otherEmployees = [];
        $scope.selectedParticipants = [];
        $scope.searchAvailable = '';
        $scope.searchSelected = '';
        
        // ADDED: October 22, 2025 - Pre-select existing participants for this course
        var existingCourseEntry = $scope.getCourseParticipants(detailId);
        var existingParticipantCodes = [];
        if (existingCourseEntry && existingCourseEntry.participants.length > 0) {
            for (var i = 0; i < existingCourseEntry.participants.length; i++) {
                existingParticipantCodes.push(existingCourseEntry.participants[i].emp_code);
            }
            console.log('Pre-selecting existing participants:', existingParticipantCodes);
        }
        
        // UPDATED: October 22, 2025 - Use division selected from initial selector (consistency)
        // Division is already set from master plan selector, so we don't change it
        if ($scope.selection.division) {
            console.log('Using division from selector:', $scope.selection.division);
            $scope.selectedDivisionId = $scope.selection.division.id;
            
            // Always load employees when modal opens
            $timeout(function() {
                console.log('Loading employees after modal opened...');
                loadEmployeesForTraining(existingParticipantCodes);
            }, 150);
        } else {
            console.log('ERROR: No division selected!');
            bootbox.alert({
                message: '<i class="fa fa-exclamation-triangle" style="color: orange; font-size: 24px;"></i><br><br><strong>Missing Selection</strong><br><br>Please select a division first.',
                className: 'training-bootbox'
            });
            return;
        }
        
        // Show modal
        $('#addParticipantsModal').modal('show');
    }
    
    // When department head selects a division - UPDATED: October 21, 2025
    $scope.onDivisionChange = function(divisionId) {
        console.log('=== onDivisionChange FIRED ===');
        console.log('Parameter divisionId:', divisionId);
        console.log('Model selectedDivisionId:', $scope.selectedDivisionId);
        
        // Use the parameter if provided, otherwise use the model
        var selectedId = divisionId || $scope.selectedDivisionId;
        
        if (selectedId) {
            // Find the division object from availableDivisions
            $scope.selectedDivisionForParticipants = null;
            for (var i = 0; i < $scope.availableDivisions.length; i++) {
                if ($scope.availableDivisions[i].id == selectedId) {
                    $scope.selectedDivisionForParticipants = $scope.availableDivisions[i];
                    break;
                }
            }
            
            console.log('selectedDivisionForParticipants object:', $scope.selectedDivisionForParticipants);
            console.log('Division Name:', $scope.selectedDivisionForParticipants ? ($scope.selectedDivisionForParticipants.Div_name || $scope.selectedDivisionForParticipants.di_name) : 'NULL');
            
            // Clear previous data
            $scope.recommendedEmployees = [];
            $scope.otherEmployees = [];
            $scope.selectedParticipants = [];
            
            // Load employees for new division
            loadEmployeesForTraining();
        } else {
            console.log('No division selected - clearing lists');
            $scope.recommendedEmployees = [];
            $scope.otherEmployees = [];
            $scope.selectedParticipants = [];
            $scope.selectedDivisionForParticipants = null;
        }
    };
    
    // Load employees for training selection
    // UPDATED: October 22, 2025 - Added parameter to pre-select existing participants
    function loadEmployeesForTraining(existingParticipantCodes) {
        console.log('Loading employees for training...');
        console.log('Required levels:', $scope.selectedCourse.required_levels);
        console.log('Selected division:', $scope.selection.division);
        console.log('Existing participant codes:', existingParticipantCodes);
        
        if (!$scope.selection.division) {
            console.log('No division selected');
            return;
        }
        
        // Clear previous data
        $scope.recommendedEmployees = [];
        $scope.otherEmployees = [];
        
        // Get training course details to check required levels
        adminFactory.getTrainingCourseById($scope.selectedCourse.training_course_id).then(function(result) {
            console.log('Training course result:', result);
            
            var requiredLevels = [];
            if (result.data && result.data.required_levels) {
                requiredLevels = result.data.required_levels.split(',').map(function(level) {
                    return level.trim();
                });
                console.log('Required levels array:', requiredLevels);
            }
            
            // UPDATED: October 22, 2025 - Use selection.division.id to get employees
            var divisionId = $scope.selection.division.id;
            
            console.log('=== LOADING EMPLOYEES ===');
            console.log('selection.division object:', $scope.selection.division);
            console.log('division_id being sent to API:', divisionId);
            console.log('Expected division name:', $scope.selection.division.di_name);
            
            // Load employees for selected division using new API
            adminFactory.getEmployeesByDivisionId(divisionId).then(function(empResult) {
                        console.log('=== API RESPONSE ===');
                        console.log('Employees result:', empResult);
                        
                        if (empResult.data && Array.isArray(empResult.data)) {
                            var allEmployees = empResult.data;
                            console.log('Total employees loaded:', allEmployees.length);
                            
                            // Log first employee to see division info
                            if (allEmployees.length > 0) {
                                console.log('First employee division info:', {
                                    div_code: allEmployees[0].div_code,
                                    div_des: allEmployees[0].div_des,
                                    dept_code: allEmployees[0].dept_code,
                                    dept_des: allEmployees[0].dept_des
                                });
                            }
                            
                            // STEP 1: Separate ALL employees into recommended and other based on position_level
                            allEmployees.forEach(function(emp) {
                                emp.selected = false;
                                emp.selectedForRemoval = false;
                                
                                // Determine if employee belongs to recommended or other
                                var empLevel = emp.position_level ? emp.position_level.trim() : '';
                                var isRecommendedLevel = requiredLevels.length > 0 && empLevel && 
                                    requiredLevels.indexOf(empLevel) !== -1;
                                
                                // Set isRecommended flag for later use by return button
                                emp.isRecommended = isRecommendedLevel;
                                
                                // Add to appropriate list
                                if (isRecommendedLevel) {
                                    $scope.recommendedEmployees.push(emp);
                                } else {
                                    $scope.otherEmployees.push(emp);
                                }
                            });
                            
                            console.log('Initial - Recommended employees:', $scope.recommendedEmployees.length);
                            console.log('Initial - Other employees:', $scope.otherEmployees.length);
                            
                            // STEP 2: Move existing participants from recommended/other to selectedParticipants
                            if (existingParticipantCodes && existingParticipantCodes.length > 0) {
                                console.log('Moving existing participants to selected:', existingParticipantCodes);
                                
                                // Move from recommended list
                                for (var i = $scope.recommendedEmployees.length - 1; i >= 0; i--) {
                                    if (existingParticipantCodes.indexOf($scope.recommendedEmployees[i].emp_code) !== -1) {
                                        var emp = $scope.recommendedEmployees.splice(i, 1)[0];
                                        $scope.selectedParticipants.push(emp);
                                    }
                                }
                                
                                // Move from other list
                                for (var j = $scope.otherEmployees.length - 1; j >= 0; j--) {
                                    if (existingParticipantCodes.indexOf($scope.otherEmployees[j].emp_code) !== -1) {
                                        var emp2 = $scope.otherEmployees.splice(j, 1)[0];
                                        $scope.selectedParticipants.push(emp2);
                                    }
                                }
                            }
                            
                            console.log('Final - Recommended employees:', $scope.recommendedEmployees.length);
                            console.log('Final - Other employees:', $scope.otherEmployees.length);
                            console.log('Final - Pre-selected participants:', $scope.selectedParticipants.length);
                        } else {
                            console.error('No employees data returned');
                        }
                    }, function(error) {
                        console.error('Error loading employees:', error);
                        bootbox.alert({
                            message: '<i class="fa fa-exclamation-triangle" style="color: red; font-size: 24px;"></i><br><br><strong>Error!</strong><br><br>Failed to load employees. Please try again.',
                            className: 'training-bootbox'
                        });
                    });
        }, function(error) {
            console.error('Error loading course details:', error);
        });
    }
    
    // Move selected employees to participants list
    // UPDATED: October 21, 2025 - Mark employees with their origin (recommended or other)
    $scope.moveToSelected = function() {
        // Move from recommended
        for (var i = $scope.recommendedEmployees.length - 1; i >= 0; i--) {
            if ($scope.recommendedEmployees[i].selected) {
                var emp = $scope.recommendedEmployees.splice(i, 1)[0];
                emp.selected = false;
                emp.selectedForRemoval = false;
                emp.isRecommended = true; // Mark as came from recommended
                $scope.selectedParticipants.push(emp);
            }
        }
        
        // Move from other
        for (var j = $scope.otherEmployees.length - 1; j >= 0; j--) {
            if ($scope.otherEmployees[j].selected) {
                var emp2 = $scope.otherEmployees.splice(j, 1)[0];
                emp2.selected = false;
                emp2.selectedForRemoval = false;
                emp2.isRecommended = false; // Mark as came from other
                $scope.selectedParticipants.push(emp2);
            }
        }
    };
    
    // Move selected participants back to available list
    // UPDATED: October 21, 2025 - Use isRecommended flag to return to correct list
    $scope.moveToAvailable = function() {
        for (var i = $scope.selectedParticipants.length - 1; i >= 0; i--) {
            if ($scope.selectedParticipants[i].selectedForRemoval) {
                var emp = $scope.selectedParticipants.splice(i, 1)[0];
                emp.selected = false;
                emp.selectedForRemoval = false;
                
                // Use the flag set when moving to determine where to return
                if (emp.isRecommended === true) {
                    $scope.recommendedEmployees.push(emp);
                } else {
                    $scope.otherEmployees.push(emp);
                }
            }
        }
    };
    
    // Save participants
    $scope.saveParticipants = function() {
        if ($scope.selectedParticipants.length === 0) {
            bootbox.alert({
                message: '<i class="fa fa-exclamation-triangle" style="color: orange; font-size: 24px;"></i><br><br><strong>No Selection</strong><br><br>Please select at least one participant.',
                className: 'training-bootbox'
            });
            return;
        }
        
        console.log('Adding participants to course:', $scope.selectedCourse);
        console.log('Selected participants:', $scope.selectedParticipants);
        
        // UPDATED: October 22, 2025 - Add participants to display list (not save to DB yet)
        // Find or create course participants entry
        var courseEntry = null;
        for (var i = 0; i < $scope.courseParticipants.length; i++) {
            if ($scope.courseParticipants[i].detailId === $scope.selectedCourse.detailId) {
                courseEntry = $scope.courseParticipants[i];
                break;
            }
        }
        
        if (!courseEntry) {
            // Create new entry for this course
            courseEntry = {
                detailId: $scope.selectedCourse.detailId,
                course_title: $scope.selectedCourse.course_title,
                course_code: $scope.selectedCourse.course_code,
                participants: []
            };
            $scope.courseParticipants.push(courseEntry);
        }
        
        // Add new participants (avoid duplicates)
        for (var j = 0; j < $scope.selectedParticipants.length; j++) {
            var participant = $scope.selectedParticipants[j];
            var exists = false;
            
            for (var k = 0; k < courseEntry.participants.length; k++) {
                if (courseEntry.participants[k].emp_code === participant.emp_code) {
                    exists = true;
                    break;
                }
            }
            
            if (!exists) {
                courseEntry.participants.push({
                    emp_code: participant.emp_code,
                    emp_name: participant.emp_fname + ' ' + participant.emp_lname,
                    position: participant.job_title || participant.position
                });
            }
        }
        
        console.log('Course participants updated:', $scope.courseParticipants);
        
        // Close modal
        $('#addParticipantsModal').modal('hide');
        
        // Clear selected participants for next time
        $scope.selectedParticipants = [];
    };
    
    // ADDED: October 21, 2025 - View employee training history
    // UPDATED: Best practice - hide participants modal first, then restore after closing
    $scope.viewEmployeeTraining = function(employee) {
        // Store employee info for display in modal
        $scope.selectedEmployeeForTraining = employee;
        $scope.employeeTrainingHistory = [];
        $scope.loadingTrainingHistory = true;
        
        // Hide the participants modal temporarily
        $('#addParticipantsModal').modal('hide');
        
        // Wait for participants modal to finish hiding, then show training modal
        $timeout(function() {
            $('#employeeTrainingHistoryModal').modal('show');
            
            // Load training history
            adminFactory.getEmployeeTrainingHistory(employee.emp_code)
                .then(function(response) {
                    $scope.loadingTrainingHistory = false;
                    if (response.data && !response.data.error) {
                        $scope.employeeTrainingHistory = response.data;
                    } else {
                        $scope.employeeTrainingHistory = [];
                        if (response.data.error) {
                            console.error('Error loading training history:', response.data.error);
                        }
                    }
                }, function(error) {
                    $scope.loadingTrainingHistory = false;
                    console.error('Error loading training history:', error);
                    bootbox.alert('Error loading training history. Please try again.');
                });
        }, 300); // Wait for modal hide animation
    };
    
    // ADDED: October 21, 2025 - Restore participants modal after training history modal closes
    $scope.closeTrainingHistoryModal = function() {
        $('#employeeTrainingHistoryModal').modal('hide');
        
        // Restore the participants modal after training modal finishes hiding
        $timeout(function() {
            $('#addParticipantsModal').modal('show');
        }, 300); // Wait for modal hide animation
    };
    
    // ADDED: October 22, 2025 - Get participants for a specific course
    $scope.getCourseParticipants = function(detailId) {
        for (var i = 0; i < $scope.courseParticipants.length; i++) {
            if ($scope.courseParticipants[i].detailId === detailId) {
                return $scope.courseParticipants[i];
            }
        }
        return null;
    };
    
    // ADDED: October 22, 2025 - Remove participant from course
    $scope.removeParticipant = function(detailId, empCode) {
        var courseEntry = $scope.getCourseParticipants(detailId);
        if (courseEntry) {
            for (var i = courseEntry.participants.length - 1; i >= 0; i--) {
                if (courseEntry.participants[i].emp_code === empCode) {
                    courseEntry.participants.splice(i, 1);
                    break;
                }
            }
            
            // Remove course entry if no participants left
            if (courseEntry.participants.length === 0) {
                for (var j = $scope.courseParticipants.length - 1; j >= 0; j--) {
                    if ($scope.courseParticipants[j].detailId === detailId) {
                        $scope.courseParticipants.splice(j, 1);
                        break;
                    }
                }
            }
        }
    };
    
    // ADDED: October 22, 2025 - Save as Draft
    // UPDATED: October 22, 2025 - Save as Draft (Create or Update)
    $scope.saveDraft = function() {
      
        var totalParticipants = 0;
        for (var i = 0; i < $scope.courseParticipants.length; i++) {
            totalParticipants += $scope.courseParticipants[i].participants.length;
        }
        
        // Show different message for Create vs Update
        var message = '';
        if (!$scope.isCreateMode && $scope.planDivId) {
            message = '<strong>Update Draft</strong><br><br>Update this training plan draft with ' + totalParticipants + ' participants across ' + $scope.courseParticipants.length + ' courses?';
        } else {
            message = '<strong>Save as Draft</strong><br><br>Save this training plan as Draft with ' + totalParticipants + ' participants across ' + $scope.courseParticipants.length + ' courses?';
        }
        
        bootbox.confirm({
            message: message,
            className: 'training-bootbox',
            buttons: {
                confirm: {
                    label: '<i class="fa fa-check"></i> Yes',
                    className: 'btn-primary'
                },
                cancel: {
                    label: '<i class="fa fa-times"></i> Cancel',
                    className: 'btn-default'
                }
            },
            callback: function(confirmed) {
                if (confirmed) {
                    saveTrainingPlanWithStatus('Draft');
                }
            }
        });
    };
    
    // UPDATED: October 22, 2025 - Submit training plan with status based on user role
    $scope.submitTrainingPlan = function() {
        if (!$scope.courseParticipants || $scope.courseParticipants.length === 0) {
            bootbox.alert({
                message: 'Please add at least one participant before submitting.',
                className: 'training-bootbox'
            });
            return;
        }
        
        console.log('Submitting training plan with participants:', $scope.courseParticipants);
        console.log('User is department head:', $scope.isDepartmentHead);
        console.log('User divisions:', $scope.availableDivisions);
        
        // Calculate total participants
        var totalParticipants = 0;
        for (var i = 0; i < $scope.courseParticipants.length; i++) {
            totalParticipants += $scope.courseParticipants[i].participants.length;
        }
        
        // Determine status based on user role
        // If Department Head: status = 'Approved'
        // If Division Head (not Department Head): status = 'For Approval'
        var status = 'For Approval'; // Default for division heads
        
        // Check if user is a department head by checking if they have dept_id in availableDivisions
        if ($scope.availableDivisions && $scope.availableDivisions.length > 0) {
            var firstDiv = $scope.availableDivisions[0];
            // If user has multiple divisions or is explicitly a department head
            if ($scope.isDepartmentHead) {
                status = 'Approved';
            }
        }
        
        console.log('Determined status:', status);
        
        bootbox.confirm({
            message: '<i class="fa fa-paper-plane"></i> <strong>Submit Training Plan</strong><br><br>Are you sure you want to submit this training plan with <strong>' + totalParticipants + ' participants</strong> across <strong>' + $scope.courseParticipants.length + ' courses</strong>?<br><br><span style="color: #337ab7;"><i class="fa fa-info-circle"></i> Status will be set to: <strong>' + status + '</strong></span>',
            className: 'training-bootbox',
            buttons: {
                confirm: {
                    label: '<i class="fa fa-check"></i> Submit',
                    className: 'btn-success'
                },
                cancel: {
                    label: '<i class="fa fa-times"></i> Cancel',
                    className: 'btn-default'
                }
            },
            callback: function(confirmed) {
                if (confirmed) {
                    saveTrainingPlanWithStatus(status);
                }
            }
        });
    };
    
    // UPDATED: October 22, 2025 - Unified function to save training plan with specified status
    // Now sends BOTH division info AND participants in ONE API call with transaction
    // UPDATED: October 22, 2025 - Added UPDATE logic when editing existing draft
    function saveTrainingPlanWithStatus(status) {
        console.log('Saving training plan with status:', status);
        console.log('isCreateMode:', $scope.isCreateMode);
        console.log('planDivId:', $scope.planDivId);
        
        if (!$scope.selectedMasterPlan || !$scope.selection.division) {
            bootbox.alert({
                message: '<i class="fa fa-exclamation-triangle" style="color: orange; font-size: 24px;"></i><br><br><strong>Missing Information</strong><br><br>Please select both training plan and division.',
                className: 'training-bootbox'
            });
            return;
        }
        
        // Format participants as comma-separated emp_codes for each course
        var participantsToSave = [];
        
        for (var i = 0; i < $scope.courseParticipants.length; i++) {
            var courseEntry = $scope.courseParticipants[i];
            var empCodes = [];
            
            // Collect emp_codes
            for (var j = 0; j < courseEntry.participants.length; j++) {
                empCodes.push(courseEntry.participants[j].emp_code);
            }
            
            // Create entry for this course
            participantsToSave.push({
                training_plan_details_id: courseEntry.detailId,
                plan_participants: empCodes.join(','), // Format: "A24026,A24025"
                actual_participants: '' // Empty for now, filled during actual training
            });
        }
        
        // IMPORTANT: Check if this is an UPDATE or CREATE
        if (!$scope.isCreateMode && $scope.planDivId) {
            // UPDATE existing training plan div
            var updateData = {
                id: $scope.planDivId,
                status: status,
                submitted_by: $scope.authentication.userAccount,
                participants: participantsToSave
            };
            
            console.log('Updating existing training plan div:', updateData);
            
            adminFactory.updateTrainingPlanDivision(updateData)
                .then(function(response) {
                    if (response.data && response.data.success) {
                        var totalSaved = 0;
                        for (var i = 0; i < $scope.courseParticipants.length; i++) {
                            totalSaved += $scope.courseParticipants[i].participants.length;
                        }
                        
                        var statusMessage = status === 'Draft' ? 'updated as Draft' : 
                                           status === 'Approved' ? 'submitted and approved' : 
                                           'submitted for approval';
                        
                        bootbox.alert({
                            message: '<i class="fa fa-check-circle" style="color: green; font-size: 24px;"></i><br><br><strong>Success!</strong><br><br>Training plan ' + statusMessage + ' with <strong>' + totalSaved + ' participants</strong>.<br><br><span style="color: #337ab7;"><i class="fa fa-info-circle"></i> Status: <strong>' + status + '</strong></span><br><br><small>Redirecting to list...</small>',
                            className: 'training-bootbox',
                           
                        });
                        $state.go('training-plan-list');
                    } else {
                        bootbox.alert({
                            message: '<i class="fa fa-exclamation-triangle" style="color: #d9534f;"></i> <strong>Error</strong><br><br>Error updating training plan: ' + (response.data.message || 'Unknown error'),
                            className: 'training-bootbox'
                        });
                    }
                }, function(error) {
                    console.error('Error updating training plan:', error);
                    bootbox.alert({
                        message: '<i class="fa fa-exclamation-triangle" style="color: #d9534f;"></i> <strong>Error</strong><br><br>Error updating training plan. Please try again.',
                        className: 'training-bootbox'
                    });
                });
        } else {
            // CREATE new training plan div
            var divData = {
                training_plan_id: $scope.selectedMasterPlan.id,
                dept_id: $scope.selection.division.dept_id,
                div_id: $scope.selection.division.id,
                created_by: $scope.authentication.userAccount,
                status: status,
                submitted_by: $scope.authentication.userAccount,
                participants: participantsToSave // Include participants in same request
            };
            
            console.log('Creating new training plan div with participants:', divData);
            
            // Single API call handles both training_plan_div AND participants in one transaction
            adminFactory.createTrainingPlanDivision(divData)
                .then(function(response) {
                    if (response.data && response.data.success) {
                        $scope.planDivId = response.data.id;
                        $scope.isCreateMode = false;
                        
                        var totalSaved = 0;
                        for (var i = 0; i < $scope.courseParticipants.length; i++) {
                            totalSaved += $scope.courseParticipants[i].participants.length;
                        }
                        
                        var statusMessage = status === 'Draft' ? 'saved as Draft' : 
                                           status === 'Approved' ? 'submitted and approved' : 
                                           'submitted for approval';
                        
                        bootbox.alert({
                            message: '<i class="fa fa-check-circle" style="color: green; font-size: 24px;"></i><br><br><strong>Success!</strong><br><br>Training plan ' + statusMessage + ' with <strong>' + totalSaved + ' participants</strong>.<br><br><strong>Status: ' + status + '</strong><br><br>Redirecting to list...',
                            className: 'training-bootbox',
                            callback: function() {
                                $state.go('training-plan-list', {}, {reload: true});
                            }
                        });
                    } else {
                        bootbox.alert({
                            message: '<i class="fa fa-exclamation-triangle" style="color: red; font-size: 24px;"></i><br><br><strong>Error!</strong><br><br>Failed to create training plan.<br><br>' + (response.data.message || 'Unknown error'),
                            className: 'training-bootbox'
                        });
                    }
                }, function(error) {
                    console.error('Error creating training plan:', error);
                    bootbox.alert({
                        message: '<i class="fa fa-exclamation-triangle" style="color: red; font-size: 24px;"></i><br><br><strong>Error!</strong><br><br>Failed to create training plan. Please try again.',
                        className: 'training-bootbox'
                    });
                });
        }
    }

    // ============================================================================================
    // ADDED: October 22, 2025 - Training Plan Division List Management
    // ============================================================================================
    
    // Initialize list view
    $scope.showListView = true; // Show list by default
    $scope.showDetailView = false; // Hide detail view initially
    $scope.myTrainingPlanDivisions = [];
    $scope.selectedTrainingPlanDiv = null;
    
    // Load user's training plan divisions
    $scope.loadMyTrainingPlanDivisions = function() {
        adminFactory.getMyTrainingPlanDivisions($scope.authentication.userAccount)
            .then(function(response) {
                if (response.data && !response.data.error) {
                    $scope.myTrainingPlanDivisions = response.data;
                    console.log('My training plan divisions:', $scope.myTrainingPlanDivisions);
                } else {
                    $scope.myTrainingPlanDivisions = [];
                    console.error('Error loading training plan divisions:', response.data ? response.data.error : 'Unknown error');
                }
            }, function(error) {
                console.error('Error loading training plan divisions:', error);
                $scope.myTrainingPlanDivisions = [];
            });
    };
    
    // View training plan courses/details
    $scope.viewTrainingPlanDiv = function(planDiv) {
        $scope.selectedTrainingPlanDiv = planDiv;
        $scope.showListView = false;
        $scope.showDetailView = true;
        
        // Load the training plan details
        $scope.planId = planDiv.training_plan_id;
        $scope.loadPlanDetails();
    };
    
    // Add new training plan division
    $scope.addNewTrainingPlanDiv = function() {
        // Check if user is department/division head
        if (!$scope.isDepartmentHead || $scope.availableDivisions.length === 0) {
            bootbox.alert('You must be a department or division head to add a training plan.');
            return;
        }
        
        // Show modal to select training plan and division
        bootbox.dialog({
            title: '<i class="fa fa-plus"></i> Add New Training Plan',
            message: '<p>Coming soon: Select training plan and division to add participants.</p>',
            buttons: {
                cancel: {
                    label: '<i class="fa fa-times"></i> Close',
                    className: 'btn-default'
                }
            }
        });
    };
    
    // Edit training plan division (edit participants)
    $scope.editTrainingPlanDiv = function(planDiv) {
        if (planDiv.status !== 'Draft') {
            bootbox.alert({
                message: '<i class="fa fa-exclamation-triangle" style="color: orange; font-size: 24px;"></i><br><br><strong>Not Allowed</strong><br><br>Only Draft training plans can be edited.',
                className: 'training-bootbox'
            });
            return;
        }
        
        $scope.viewTrainingPlanDiv(planDiv);
    };
    
    // Delete training plan division
    $scope.deleteTrainingPlanDiv = function(planDiv) {
        if (planDiv.status !== 'Draft') {
            bootbox.alert({
                message: '<i class="fa fa-exclamation-triangle" style="color: orange; font-size: 24px;"></i><br><br><strong>Not Allowed</strong><br><br>Only Draft training plans can be deleted.',
                className: 'training-bootbox'
            });
            return;
        }
        
        bootbox.confirm({
            message: '<i class="fa fa-trash"></i><br><br><strong>Confirm Deletion</strong><br><br>Are you sure you want to delete this training plan division entry?<br><br>All participants will be removed.',
            className: 'training-bootbox',
            buttons: {
                confirm: {
                    label: '<i class="fa fa-trash"></i> Delete',
                    className: 'btn-danger'
                },
                cancel: {
                    label: '<i class="fa fa-times"></i> Cancel',
                    className: 'btn-default'
                }
            },
            callback: function(result) {
                if (result) {
                    adminFactory.deleteTrainingPlanDivision(planDiv.id)
                        .then(function(response) {
                            if (response.data && response.data.success) {
                                bootbox.alert({
                                    message: '<i class="fa fa-check-circle" style="color: green; font-size: 24px;"></i><br><br><strong>Success!</strong><br><br>Training plan division deleted successfully!',
                                    className: 'training-bootbox',
                                    callback: function() {
                                        $state.go('training-plan-list', {}, {reload: true});
                                    }
                                });
                            } else {
                                bootbox.alert({
                                    message: '<i class="fa fa-exclamation-triangle" style="color: red; font-size: 24px;"></i><br><br><strong>Error!</strong><br><br>' + (response.data.message || 'Failed to delete'),
                                    className: 'training-bootbox'
                                });
                            }
                        }, function(error) {
                            console.error('Error deleting:', error);
                            bootbox.alert({
                                message: '<i class="fa fa-exclamation-triangle" style="color: red; font-size: 24px;"></i><br><br><strong>Error!</strong><br><br>Failed to delete training plan division. Please try again.',
                                className: 'training-bootbox'
                            });
                        });
                }
            }
        });
    };
    
    // Submit training plan division
    $scope.submitTrainingPlanDiv = function(planDiv) {
        if (planDiv.status !== 'Draft') {
            bootbox.alert({
                message: '<i class="fa fa-info-circle" style="color: blue; font-size: 24px;"></i><br><br><strong>Already Submitted</strong><br><br>This training plan has already been submitted.',
                className: 'training-bootbox'
            });
            return;
        }
        
        bootbox.confirm({
            message: '<i class="fa fa-paper-plane"></i><br><br><strong>Submit Training Plan</strong><br><br>Are you sure you want to submit this training plan?<br><br>You will not be able to edit it after submission.',
            className: 'training-bootbox',
            buttons: {
                confirm: {
                    label: '<i class="fa fa-check"></i> Submit',
                    className: 'btn-success'
                },
                cancel: {
                    label: '<i class="fa fa-times"></i> Cancel',
                    className: 'btn-default'
                }
            },
            callback: function(result) {
                if (result) {
                    adminFactory.submitTrainingPlanDivision(planDiv.id)
                        .then(function(response) {
                            if (response.data && response.data.success) {
                                bootbox.alert({
                                    message: '<i class="fa fa-check-circle" style="color: green; font-size: 24px;"></i><br><br><strong>Success!</strong><br><br>Training plan submitted successfully!',
                                    className: 'training-bootbox',
                                    callback: function() {
                                        $scope.loadMyTrainingPlanDivisions();
                                        $timeout(function() {
                                            window.scrollTo(0, 0);
                                        }, 100);
                                    }
                                });
                            } else {
                                bootbox.alert({
                                    message: '<i class="fa fa-exclamation-triangle" style="color: red; font-size: 24px;"></i><br><br><strong>Error!</strong><br><br>' + (response.data.message || 'Failed to submit'),
                                    className: 'training-bootbox'
                                });
                            }
                        }, function(error) {
                            console.error('Error submitting:', error);
                            bootbox.alert({
                                message: '<i class="fa fa-exclamation-triangle" style="color: red; font-size: 24px;"></i><br><br><strong>Error!</strong><br><br>Failed to submit training plan. Please try again.',
                                className: 'training-bootbox'
                            });
                        });
                }
            }
        });
    };
    
    // Back to list view
    $scope.backToListView = function() {
        $scope.showListView = true;
        $scope.showDetailView = false;
        $scope.selectedTrainingPlanDiv = null;
    };
    
    // Export to Excel (placeholder)
    $scope.exportToExcel = function() {
        alert('Export to Excel functionality will be implemented later');
    };
    
    // Go back to list
    $scope.cancel = function() {
        $state.go('training-plan-list', {}, {reload: true});
    };
    
    // Initialize on load
    $scope.init();
    
}]);

