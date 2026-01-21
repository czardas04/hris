/**
 * Training Enrollment Controllers
 * CREATED: December 18, 2025
 * Contains all enrollment-related controllers
 */

// Training Enrollment List Controller
app.controller('trainingEnrollmentListController', ['$scope', '$state', 'adminFactory', 'authService',
    function($scope, $state, adminFactory, authService) {
    
    console.log('trainingEnrollmentListController loaded');
    
    // Initialize scope variables
    $scope.myTrainingEnrollments = [];
    $scope.authentication = authService.authentication;
    $scope.searchText = '';
    
    // Initialize
    $scope.init = function() {
        console.log('Training Enrollment List Controller initialized');
        console.log('Current user:', $scope.authentication.userAccount);
        $scope.loadMyTrainingEnrollments();
    };
    
    // Load user's training enrollment divisions
    $scope.loadMyTrainingEnrollments = function() {
        console.log('Loading my training enrollments...');
        
        adminFactory.getMyTrainingEnrollments($scope.authentication.userAccount)
            .then(function(response) {
                if (response.data && !response.data.error) {
                    $scope.myTrainingEnrollments = response.data;
                    console.log('My training enrollments loaded:', $scope.myTrainingEnrollments);
                } else {
                    $scope.myTrainingEnrollments = [];
                    console.error('Error loading training enrollments:', response.data ? response.data.error : 'Unknown error');
                }
            }, function(error) {
                console.error('Error loading training enrollments:', error);
                $scope.myTrainingEnrollments = [];
            });
    };
    
    // Add new training enrollment
    $scope.addNewEnrollment = function() {
        console.log('Adding new training enrollment');
        $state.go('training-enrollment-view', { enrollmentId: null });
    };
    
    // View training enrollment details
    $scope.viewEnrollment = function(enrollment) {
        console.log('Viewing training enrollment:', enrollment.id);
        $state.go('training-enrollment-view', { enrollmentId: enrollment.id, mode: 'view' });
    };
    
    // Edit training enrollment
    $scope.editEnrollment = function(enrollment) {
        console.log('Editing training enrollment:', enrollment.id);
        $state.go('training-enrollment-view', { enrollmentId: enrollment.id, mode: 'edit' });
    };
    
    // Delete training enrollment
    $scope.deleteEnrollment = function(enrollment) {
        bootbox.confirm({
            message: '<i class="fa fa-trash"></i><br><br><strong>Confirm Deletion</strong><br><br>Are you sure you want to delete this training enrollment?<br><br>This will also delete all associated participants, accountability records, and assessment forms.',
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
                    console.log('Deleting enrollment:', enrollment.id);
                    
                    adminFactory.deleteTrainingEnrollment(enrollment.id).then(
                        function(response) {
                            if (response.data && response.data.success) {
                                bootbox.alert({
                                    message: '<i class="fa fa-check-circle"></i><br><br><strong>Success!</strong><br><br>Training enrollment deleted successfully.',
                                    className: 'training-bootbox',
                                    callback: function() {
                                        // Reload the list
                                        $scope.loadMyTrainingEnrollments();
                                    }
                                });
                            } else {
                                bootbox.alert({
                                    message: '<i class="fa fa-exclamation-triangle"></i><br><br><strong>Error</strong><br><br>' + 
                                             (response.data.message || 'Failed to delete training enrollment'),
                                    className: 'training-bootbox'
                                });
                            }
                        },
                        function(error) {
                            console.error('Error deleting enrollment:', error);
                            bootbox.alert({
                                message: '<i class="fa fa-exclamation-triangle"></i><br><br><strong>Error</strong><br><br>An error occurred while deleting the training enrollment.',
                                className: 'training-bootbox'
                            });
                        }
                    );
                }
            }
        });
    };
    
    // Custom filter for search
    $scope.customFilter = function(enrollment) {
        if (!$scope.searchText) {
            return true;
        }
        
        var searchLower = $scope.searchText.toLowerCase();
        
        return (enrollment.tp_year && enrollment.tp_year.toString().toLowerCase().indexOf(searchLower) !== -1) ||
               (enrollment.dept_name && enrollment.dept_name.toLowerCase().indexOf(searchLower) !== -1) ||
               (enrollment.Div_name && enrollment.Div_name.toLowerCase().indexOf(searchLower) !== -1) ||
               (enrollment.di_name && enrollment.di_name.toLowerCase().indexOf(searchLower) !== -1) ||
               (enrollment.created_by_name && enrollment.created_by_name.toLowerCase().indexOf(searchLower) !== -1);
    };
}]);

// Training Enrollment View Controller
app.controller('trainingEnrollmentViewController', ['$scope', '$state', '$stateParams', '$timeout', 'adminFactory', 'authService',
    function($scope, $state, $stateParams, $timeout, adminFactory, authService) {
    
    console.log('trainingEnrollmentViewController loaded');
    
    // Initialize scope variables
    $scope.authentication = authService.authentication;
    $scope.enrollmentId = $stateParams.enrollmentId;
    $scope.mode = $stateParams.mode || 'edit'; // 'view', 'edit', or 'create'
    $scope.isCreateMode = !$scope.enrollmentId;
    $scope.isViewMode = $scope.mode === 'view';
    $scope.masterTrainingPlans = [];
    $scope.selectedMasterPlan = null;
    $scope.selectedPlanId = ''; // Track selected plan ID separately - initialize as empty string
    $scope.selectedYear = new Date().getFullYear() + 1; // Default to next year
    $scope.trainingCourses = [];
    $scope.selectedCourses = [];
    $scope.searchText = '';
    $scope.availableDivisions = [];
    $scope.isDepartmentHead = false;
    $scope.userInfoLoaded = false;
    $scope.showMasterPlanSelector = false;
    $scope.showCourseSection = false;
    
    // Use object to avoid ng-if scope issues
    $scope.selection = {
        division: null
    };

       // Initialize
    $scope.init = function() {
        console.log('Training Enrollment View Controller initialized');
        console.log('Current user:', $scope.authentication.userAccount);
        console.log('enrollmentId:', $scope.enrollmentId);
        console.log('isCreateMode:', $scope.isCreateMode);
        
        // Load user info for authorization
        $scope.loadUserDepartmentInfo();
        
        if ($scope.isCreateMode) {
            // Creating new enrollment - show master plan selector
            console.log('CREATE MODE: Show master plan selector');
            $scope.showMasterPlanSelector = true;
            $scope.showCourseSection = false;
            $scope.loadAvailableMasterPlans();
        } else {
            // Viewing/editing existing enrollment
            console.log('VIEW MODE: Load existing enrollment');
            $scope.loadExistingEnrollment();
        }
    };
    
    // Removed watcher - causing conflicts with manual selection
    
    // When user selects a year from dropdown
    $scope.onYearChanged = function() {
        console.log('=== YEAR SELECTED FROM DROPDOWN ===');
        console.log('Selected year:', $scope.selectedYear, 'Type:', typeof $scope.selectedYear);
        console.log('Available plans:', $scope.masterTrainingPlans.map(function(p) { 
            return {id: p.id, year: p.tp_year, yearType: typeof p.tp_year}; 
        }));
        
        if (!$scope.selectedYear) {
            $scope.selectedMasterPlan = null;
            return;
        }
        
        // Find plan by year - convert both to strings for comparison
        var selectedYearStr = String($scope.selectedYear);
        $scope.selectedMasterPlan = $scope.masterTrainingPlans.find(function(plan) {
            var planYearStr = String(plan.tp_year);
            console.log('Comparing:', planYearStr, '===', selectedYearStr, '?', planYearStr === selectedYearStr);
            return planYearStr === selectedYearStr;
        });
        
        console.log('Found plan for year', $scope.selectedYear, ':', $scope.selectedMasterPlan);
        
        if ($scope.selectedMasterPlan) {
            console.log('Calling onMasterPlanSelected with plan:', $scope.selectedMasterPlan);
            $scope.onMasterPlanSelected();
        } else {
            console.error('No plan found for year:', $scope.selectedYear);
        }
    };
    
 
    
    // Load current user's department and division
    $scope.loadUserDepartmentInfo = function() {
        return adminFactory.checkDepartmentHead($scope.authentication.userAccount).then(function(result) {
            console.log('Department/Division/Section head check result:', result);
            console.log('Result data:', result.data);
            console.log('isDepartmentHead:', result.data.isDepartmentHead);
            console.log('Divisions:', result.data.divisions);
            
            if (result.data && result.data.isDepartmentHead && result.data.divisions && result.data.divisions.length > 0) {
                $scope.isDepartmentHead = true;
                $scope.isSectionHead = result.data.isSectionHead || false;
                $scope.availableDivisions = result.data.divisions || [];
                $scope.userInfoLoaded = true;
                console.log('User is Department/Division/Section Head!');
                console.log('Is Section Head:', $scope.isSectionHead);
                console.log('Available divisions:', $scope.availableDivisions);
                
                // Auto-select first division if only one
                if ($scope.availableDivisions.length === 1) {
                    $scope.selection.division = $scope.availableDivisions[0];
                    console.log('Auto-selected single division:', $scope.selection.division);
                }
                
                // If master plan was auto-selected, validate it now
                if ($scope.selectedMasterPlan) {
                    console.log('Re-validating auto-selected master plan now that user info is loaded');
                    $scope.onMasterPlanSelected();
                }
            } else {
                $scope.isDepartmentHead = false;
                $scope.isSectionHead = false;
                $scope.availableDivisions = [];
                $scope.userInfoLoaded = true;
                console.log('User is NOT a Department/Division/Section Head');
                
                // Clear selected plan without showing alert (will be shown in onMasterPlanSelected if needed)
                if ($scope.selectedMasterPlan) {
                    $scope.selectedMasterPlan = null;
                }
            }
        }, function(error) {
            console.error('Error checking head status:', error);
            $scope.isDepartmentHead = false;
            $scope.isSectionHead = false;
            $scope.userInfoLoaded = true;
        });
    };
    
    // Load available master training plans (only approved ones with status X)
    $scope.loadAvailableMasterPlans = function() {
        console.log('Loading available master training plans...');
        adminFactory.getTrainingPlans().then(function(result) {
            if (result.data && result.data.status === 'success') {
                var allPlans = result.data.data || [];
                
                // Filter to show only Approved (X) status plans
                $scope.masterTrainingPlans = allPlans.filter(function(plan) {
                    return plan.status === 'X';
                });
                
                // Sort plans by year in ASCENDING order (oldest first) so 2026 appears before 2027
                $scope.masterTrainingPlans.sort(function(a, b) {
                    return parseInt(a.tp_year) - parseInt(b.tp_year);
                });
                
                console.log('Approved master training plans loaded:', $scope.masterTrainingPlans);
                console.log('Plans details:', $scope.masterTrainingPlans.map(function(p) { 
                    return {id: p.id, year: p.tp_year, status: p.status}; 
                }));
                console.log('masterTrainingPlans.length:', $scope.masterTrainingPlans.length);
                
                // Auto-select if only one plan available
                if ($scope.masterTrainingPlans.length === 1) {
                    $scope.selectedMasterPlan = $scope.masterTrainingPlans[0];
                    $scope.selectedYear = $scope.selectedMasterPlan.tp_year;
                    console.log('Auto-selected single plan:', $scope.selectedMasterPlan.tp_year);
                }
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
    
    // When user selects a plan by ID from dropdown
    $scope.onPlanIdSelected = function() {
        console.log('=== PLAN ID SELECTED FROM DROPDOWN ===');
        console.log('selectedPlanId (type:', typeof $scope.selectedPlanId, '):', $scope.selectedPlanId);
        console.log('Available plans:', $scope.masterTrainingPlans.map(function(p) { return {id: p.id, idType: typeof p.id, year: p.tp_year}; }));
        
        if (!$scope.selectedPlanId) {
            $scope.selectedMasterPlan = null;
            $scope.selectedYear = null;
            return;
        }
        
        // Find the plan object by ID - comparing as strings since dropdown value is string
        var planId = String($scope.selectedPlanId);
        $scope.selectedMasterPlan = $scope.masterTrainingPlans.find(function(plan) {
            return String(plan.id) === planId;
        });
        
        console.log('Searching for plan ID:', planId);
        console.log('Found plan object:', $scope.selectedMasterPlan);
        
        if ($scope.selectedMasterPlan) {
            console.log('Plan year:', $scope.selectedMasterPlan.tp_year);
            $scope.selectedYear = $scope.selectedMasterPlan.tp_year;
            console.log('Updated selectedYear to:', $scope.selectedYear);
            $scope.onMasterPlanSelected();
        } else {
            console.error('Could not find plan with ID:', planId, '(original type:', typeof $scope.selectedPlanId, ')');
        }
    };
    
    // When user selects a master plan
    $scope.onMasterPlanSelected = function(plan) {
        console.log('=== onMasterPlanSelected called ===');
        console.log('Plan parameter:', plan);
        
        if (!plan) {
            console.log('No master plan selected');
            $scope.selectedMasterPlan = null;
            $scope.selectedYear = null;
            return;
        }
        
        $scope.selectedMasterPlan = plan;
        $scope.selectedYear = plan.tp_year;
        console.log('✓ Selected Plan Year:', plan.tp_year, 'ID:', plan.id);
        
        // Wait for user info to load before validating
        if (!$scope.userInfoLoaded) {
            console.log('Waiting for user info to load before validating...');
            return;
        }
        
        // Check if user is department/division/section head (only show alert once)
        if (!$scope.isDepartmentHead || $scope.availableDivisions.length === 0) {
            if (!$scope.headValidationAlertShown) {
                bootbox.alert('You must be a department, division, or section head to create a training enrollment.');
                $scope.headValidationAlertShown = true;
            }
            $scope.selectedMasterPlan = null;
            $scope.selectedYear = null;
            return;
        }
        
        // Reset alert flag for future validations
        $scope.headValidationAlertShown = false;
        
        // Auto-select first division if only one available
        if ($scope.availableDivisions.length === 1) {
            $scope.selection.division = $scope.availableDivisions[0];
            console.log('Auto-selected single division:', $scope.selection.division);
            // ADDED: December 23, 2025 - Trigger division validation for auto-selected division
            // COMMENTED OUT: January 2, 2026 - Allow multiple divisions to have enrollment records
            // $scope.onDivisionSelected();
        }
    };

    // ADDED: December 23, 2025 - Track previous division for validation
    // COMMENTED OUT: January 2, 2026 - Allow multiple divisions to have enrollment records
    // $scope.previousDivision = null;
    // $scope.checkingExistingEnrollment = false; // Prevent duplicate checks

    // ADDED: December 23, 2025 - Handle division selection change
    // COMMENTED OUT: January 2, 2026 - Allow multiple divisions to have enrollment records
    $scope.onDivisionSelected = function() {
        // Validation disabled - allow creating multiple enrollment records per division
        console.log('Division selected:', $scope.selection.division);
        
        /*
        var selectedDiv = $scope.selection.division;
        
        if (!selectedDiv || !$scope.selectedMasterPlan) {
            return;
        }
        
        // Prevent duplicate API calls if already checking
        if ($scope.checkingExistingEnrollment) {
            console.log('Already checking existing enrollment, skipping duplicate call');
            return;
        }
        
        console.log('Division selected:', selectedDiv);
        
        // Check if this division already has an enrollment for this plan
        var data = {
            training_plan_id: $scope.selectedMasterPlan.id,
            div_id: selectedDiv.div_id,
            tp_year: $scope.selectedYear
        };
        
        $scope.checkingExistingEnrollment = true;
        
        adminFactory.checkExistingEnrollmentDiv(data)
            .then(function(response) {
                $scope.checkingExistingEnrollment = false;
                
                if (response.data && response.data.exists) {
                    var existing = response.data.enrollment;
                    var createdDate = existing.created_at ? new Date(existing.created_at) : null;
                    var dateStr = createdDate ? createdDate.toLocaleString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                        hour12: true
                    }) : 'unknown date';
                    
                    bootbox.alert({
                        message: '<div style="text-align: center;">' +
                                '<i class="fa fa-exclamation-triangle" style="font-size: 48px; color: #f0ad4e; margin-bottom: 15px;"></i>' +
                                '<h4>Division Already Has Training Enrollment</h4>' +
                                '<p style="margin-top: 15px;">This division already has training enrollment records for ' + $scope.selectedYear + '.</p>' +
                                '<div style="background-color: #f9f9f9; padding: 15px; border-radius: 5px; margin-top: 15px; text-align: left;">' +
                                '<p><strong>Created by:</strong> ' + (existing.created_by_name || existing.created_by) + '</p>' +
                                '<p><strong>Created:</strong> ' + dateStr + '</p>' +
                                '</div>' +
                                '<p style="margin-top: 15px; color: #666;">To add more enrollees, please edit the existing enrollment record instead of creating a new one.</p>' +
                                '</div>',
                        title: 'Training Enrollment Already Exists',
                        className: 'bootbox-warning'
                    });
                    
                    // Reset division selection to previous or null
                    $scope.selection.division = $scope.previousDivision;
                    if (!$scope.$$phase) {
                        $scope.$apply();
                    }
                } else {
                    // No existing enrollment, keep the selection
                    $scope.previousDivision = selectedDiv;
                }
            }, function(error) {
                $scope.checkingExistingEnrollment = false;
                console.error('Error checking existing enrollment:', error);
            });
        */
    };
    
    // Proceed to show courses
    $scope.proceedToShowCourses = function() {
        if (!$scope.selectedMasterPlan || !$scope.selection.division) {
            bootbox.alert('Please select both training plan and division.');
            return;
        }
        
        console.log('Proceeding to show courses...');
        console.log('Selected plan:', $scope.selectedMasterPlan);
        console.log('Selected plan ID:', $scope.selectedMasterPlan.id);
        console.log('Selected plan year:', $scope.selectedMasterPlan.tp_year);
        console.log('Scope selectedYear:', $scope.selectedYear);
        console.log('Selected division:', $scope.selection.division);
        
        // Make sure selectedYear is synced with selected plan
        $scope.selectedYear = $scope.selectedMasterPlan.tp_year;
        console.log('After sync, selectedYear is now:', $scope.selectedYear);
        console.log('Will load courses for plan ID:', $scope.selectedMasterPlan.id, 'year:', $scope.selectedYear);
        
        // Hide selector and show courses
        $scope.showMasterPlanSelector = false;
        $scope.showCourseSection = true;
        
        // Load training courses with schedules and participants
        $scope.loadTrainingCoursesWithSchedules();
    };
    
    // Load training courses with schedules and participants
    $scope.loadTrainingCoursesWithSchedules = function() {
        console.log('Loading training courses with schedules for year:', $scope.selectedYear);
        
        return adminFactory.getTrainingCoursesWithSchedules($scope.selectedYear)
            .then(function(response) {
                if (response.data && !response.data.error) {
                    $scope.trainingCourses = response.data;
                    console.log('Training courses with schedules loaded:', $scope.trainingCourses);
                    
                    // Process and format schedules for each course ONCE
                    $scope.trainingCourses.forEach(function(course) {
                        // Parse and format schedules into array
                        course.schedulesArray = $scope.formatSchedulesDisplay(course);
                    });
                    
                    // Group courses by type and cache the result
                    $scope.courseGroups = $scope.createCourseGroups();
                    
                    // Fetch enrolled counts for all schedules
                    if ($scope.selectedMasterPlan) {
                        $scope.fetchEnrolledCounts();
                    }
                } else {
                    $scope.trainingCourses = [];
                    $scope.courseGroups = [];
                    console.error('Error loading training courses:', response.data ? response.data.error : 'Unknown error');
                }
            }, function(error) {
                console.error('Error loading training courses:', error);
                $scope.trainingCourses = [];
                $scope.courseGroups = [];
            });
    };
    
    // Create course groups ONCE and cache it
    $scope.createCourseGroups = function() {
        if (!$scope.trainingCourses || $scope.trainingCourses.length === 0) {
            return [];
        }
        
        var groups = {};
        
        $scope.trainingCourses.forEach(function(course) {
            var type = course.type || 'Unclassified';
            
            if (!groups[type]) {
                groups[type] = {
                    name: type,
                    details: [],
                    collapsed: false
                };
            }
            
            groups[type].details.push(course);
        });
        
        // Convert to array
        var groupArray = [];
        for (var key in groups) {
            groupArray.push(groups[key]);
        }
        
        return groupArray;
    };
    
    // Helper function: Format schedules display - called once per course
    // Returns array of formatted schedule objects
    $scope.formatSchedulesDisplay = function(course) {
        if (!course.schedules) {
            return [];
        }
        
        try {
            // Clean JSON string by removing NULL bytes and control characters
            // Same pattern used in trainingPlanController.js
            var cleanedJSON = course.schedules.replace(/[\x00-\x08\x0B-\x0C\x0E-\x1F\x7F]/g, '');
            var schedulesArray = JSON.parse(cleanedJSON);
            
            if (!schedulesArray || schedulesArray.length === 0) {
                return [];
            }
            
            var monthNames = ['', 'JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 
                            'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'];
            
            // Process each schedule separately
            var formattedSchedules = [];
            schedulesArray.forEach(function(schedule, index) {
                if (schedule.plan_dates) {
                    var monthGroups = {};
                    var dates = schedule.plan_dates.split(',');
                    
                    dates.forEach(function(dateStr) {
                        var trimmedDate = dateStr.trim();
                        if (trimmedDate) {
                            var parts = trimmedDate.split('-');
                            if (parts.length === 3) {
                                var month = parseInt(parts[1]);
                                var day = parseInt(parts[2]);
                                
                                if (!monthGroups[month]) {
                                    monthGroups[month] = [];
                                }
                                monthGroups[month].push(day);
                            }
                        }
                    });
                    
                    // Sort months and format output for this schedule
                    var sortedMonths = Object.keys(monthGroups).sort(function(a, b) {
                        return parseInt(a) - parseInt(b);
                    });
                    
                    var monthParts = [];
                    sortedMonths.forEach(function(month) {
                        var monthName = monthNames[parseInt(month)];
                        monthParts.push(monthName + ' ' + monthGroups[month].join(','));
                    });
                    
                    formattedSchedules.push({
                        id: schedule.id, // ADDED: December 23, 2025 - Include schedule ID for matching with enrolled participants
                        index: index + 1,
                        display: monthParts.join(' & '),
                        time: schedule.class_time_from && schedule.class_time_to 
                            ? schedule.class_time_from + ' - ' + schedule.class_time_to 
                            : 'N/A',
                        participants: schedule.participants || 0,
                        capacity: schedule.participants || 0, // ADDED: December 23, 2025 - Add capacity for slot calculation
                        enrolledCount: schedule.enrolled_count || 0, // Total enrolled from ALL divisions (from API)
                        availableSlots: (schedule.participants || 0) - (schedule.enrolled_count || 0), // Capacity minus total enrolled
                        enrolledParticipants: [] // Initialize empty array for enrolled participants from THIS division
                    });
                }
            });
            
            return formattedSchedules;
        } catch (e) {
            console.error('Error parsing schedule:', e, course.schedules);
            return [];
        }
    };
    
    // Load existing enrollment
    // UPDATED: December 23, 2025 - Load existing enrollment details
    $scope.loadExistingEnrollment = function() {
        console.log('Loading existing enrollment:', $scope.enrollmentId);
        
        adminFactory.getEnrollmentById($scope.enrollmentId)
            .then(function(response) {
                if (response.data && !response.data.error) {
                    var enrollment = response.data;
                    console.log('Enrollment loaded:', enrollment);
                    
                    // Set enrollment data
                    $scope.enrollmentData = enrollment;
                    $scope.selectedYear = enrollment.tp_year;
                    
                    // Set division
                    $scope.selection.division = {
                        id: enrollment.div_id,
                        div_id: enrollment.div_id,
                        dept_id: enrollment.dept_id,
                        Div_name: enrollment.Div_name,
                        di_name: enrollment.di_name,
                        dept_name: enrollment.dept_name
                    };
                    
                    // Load the master plan
                    adminFactory.getTrainingPlans().then(function(result) {
                        if (result.data && result.data.status === 'success') {
                            var allPlans = result.data.data || [];
                            $scope.selectedMasterPlan = allPlans.find(function(plan) {
                                return plan.id == enrollment.training_plan_id;
                            });
                            
                            if ($scope.selectedMasterPlan) {
                                console.log('Master plan found:', $scope.selectedMasterPlan);
                                
                                // Load courses and schedules
                                $scope.loadTrainingCoursesWithSchedules().then(function() {
                                    // Map enrolled participants to schedules
                                    if (enrollment.participants && enrollment.participants.length > 0) {
                                        console.log('=== PARTICIPANT MAPPING DEBUG ===');
                                        console.log('Total participants from API:', enrollment.participants.length);
                                        console.log('Participants data:', enrollment.participants);
                                        
                                        // Group participants by course and schedule
                                        var participantsByCourseSchedule = {};
                                        enrollment.participants.forEach(function(p) {
                                            var key = p.course_id + '_' + p.training_schedule_id;
                                            console.log('Building participant key:', key, 'for', p.emp_code, p.emp_name);
                                            console.log('  - Course ID:', p.course_id, '(type: ' + typeof p.course_id + ')');
                                            console.log('  - Schedule ID:', p.training_schedule_id, '(type: ' + typeof p.training_schedule_id + ')');
                                            
                                            if (!participantsByCourseSchedule[key]) {
                                                participantsByCourseSchedule[key] = {
                                                    course_id: p.course_id,
                                                    schedule_id: p.training_schedule_id,
                                                    participants: []
                                                };
                                            }
                                            participantsByCourseSchedule[key].participants.push({
                                                emp_code: p.emp_code,
                                                emp_name: p.emp_name,
                                                position: p.position || p.position_level_des || 'N/A',
                                                position_level: p.position_level || '',
                                                position_level_des: p.position_level_des || ''
                                            });
                                        });
                                        
                                        console.log('Participants grouped by course/schedule:', participantsByCourseSchedule);
                                        console.log('Available keys:', Object.keys(participantsByCourseSchedule));
                                        
                                        // Map to course schedules
                                        $scope.trainingCourses.forEach(function(course) {
                                            console.log('Processing course:', course.id, '-', course.title, '(type: ' + typeof course.id + ')');
                                            if (course.schedulesArray && course.schedulesArray.length > 0) {
                                                course.schedulesArray.forEach(function(schedule) {
                                                    var key = course.id + '_' + schedule.id;
                                                    console.log('  Looking for schedule key:', key);
                                                    console.log('    - Course ID:', course.id, '(type: ' + typeof course.id + ')');
                                                    console.log('    - Schedule ID:', schedule.id, '(type: ' + typeof schedule.id + ')');
                                                    console.log('    - Key exists in map?', key in participantsByCourseSchedule);
                                                    
                                                    if (participantsByCourseSchedule[key]) {
                                                        schedule.enrolledParticipants = participantsByCourseSchedule[key].participants;
                                                        console.log('  ✓ MATCHED! Mapped ' + schedule.enrolledParticipants.length + ' participants to schedule ' + schedule.index);
                                                    } else {
                                                        console.log('  ✗ NO MATCH for key:', key);
                                                        schedule.enrolledParticipants = []; // Initialize to empty array
                                                    }
                                                });
                                            }
                                        });
                                        console.log('=== END PARTICIPANT MAPPING ===');
                                        
                                        // Fetch enrolled counts for all schedules
                                        $scope.fetchEnrolledCounts();
                                    } else {
                                        console.log('No participants found in enrollment data');
                                    }
                                    
                                    // Show course section
                                    $scope.showMasterPlanSelector = false;
                                    $scope.showCourseSection = true;
                                });
                            } else {
                                bootbox.alert('Error: Training plan not found.');
                                $state.go('training-enrollment-list');
                            }
                        }
                    });
                } else {
                    bootbox.alert({
                        message: '<i class="fa fa-exclamation-triangle"></i><br><br><strong>Error</strong><br><br>' + 
                                 (response.data && response.data.message ? response.data.message : 'Failed to load enrollment.'),
                        className: 'training-bootbox',
                        callback: function() {
                            $state.go('training-enrollment-list');
                        }
                    });
                }
            }, function(error) {
                console.error('Error loading enrollment:', error);
                bootbox.alert({
                    message: '<i class="fa fa-exclamation-triangle"></i><br><br><strong>Error</strong><br><br>Failed to load enrollment details.',
                    className: 'training-bootbox',
                    callback: function() {
                        $state.go('training-enrollment-list');
                    }
                });
            });
    };

    // Enroll in specific schedule
    $scope.enrollInSchedule = function(course, schedule) {
        console.log('Enrolling in schedule:', schedule.index, 'for course:', course.title);
        
        // Check if slots are available
        if (schedule.availableSlots <= 0) {
            bootbox.alert({
                message: '<i class="fa fa-exclamation-triangle"></i><br><br><strong>No Slots Available</strong><br><br>This schedule is fully booked.',
                className: 'training-bootbox'
            });
            return;
        }
        
        // First, get all employees already enrolled in this course/schedule across ALL enrollments
        console.log('Getting globally enrolled participants for course:', course.id, 'schedule:', schedule.id);
        adminFactory.getEnrolledParticipantsByCourseSchedule(
            $scope.selectedMasterPlan.id,
            course.id,
            schedule.id
        ).then(function(enrolledResponse) {
            console.log('Global enrolled participants response:', enrolledResponse.data);
            
            // Build map of globally enrolled participants
            var globalEnrolledCodes = {};
            if (enrolledResponse.data && Array.isArray(enrolledResponse.data)) {
                enrolledResponse.data.forEach(function(empCode) {
                    globalEnrolledCodes[empCode] = true;
                    console.log('Globally enrolled:', empCode);
                });
            }
            console.log('Total globally enrolled:', Object.keys(globalEnrolledCodes).length);
            
            // Now load participants and all employees in parallel
            console.log('Loading participants and employees...');
            console.log('Division object:', $scope.selection.division);
            console.log('Division ID for employees:', $scope.selection.division.id);
            
            // Pass section_id if user is a section head to filter planned participants and employees by section
            var sectionId = $scope.selection.division.is_section_head ? $scope.selection.division.sect_id : null;
            var participantsPromise = adminFactory.getEnrollmentParticipants(
                $scope.selectedMasterPlan.id,
                course.id,
                $scope.selection.division.div_id,
                sectionId
            );
            
            // Use division.id which is the division_list.id
            var employeesPromise = adminFactory.getEmployeesByDivisionId($scope.selection.division.id, sectionId);
            
            return Promise.all([participantsPromise, employeesPromise, Promise.resolve(globalEnrolledCodes)]);
        }).then(function(results) {
            var participantsResponse = results[0];
            var employeesResponse = results[1];
            var globalEnrolledCodes = results[2]; // Get global enrolled codes from previous promise
            
            var trainingPlanParticipants = [];
            var otherEmployees = [];
            
            // Get training plan participants
            if (participantsResponse.data && !participantsResponse.data.error) {
                trainingPlanParticipants = participantsResponse.data;
                console.log('Training plan participants loaded:', trainingPlanParticipants.length);
            }
            
            // Store global enrolled codes for checking during transfer (don't filter lists yet)
            console.log('=== STORING GLOBAL ENROLLED CODES ===');
            console.log('Global enrolled codes:', globalEnrolledCodes);
            console.log('Total globally enrolled employees:', Object.keys(globalEnrolledCodes).length);
            
            // Store globalEnrolledCodes in scope for use in moveToSelected handler
            $scope.currentScheduleEnrolledCodes = globalEnrolledCodes;
            
            // Get all employees and filter out those already in training plan or already enrolled
            if (employeesResponse.data && Array.isArray(employeesResponse.data)) {
                var allEmployees = employeesResponse.data;
                console.log('All division employees loaded:', allEmployees.length);
                
                // Create a map of participant emp_codes (training plan participants)
                var participantCodes = {};
                trainingPlanParticipants.forEach(function(p) {
                    participantCodes[p.emp_code] = true;
                });
                
                // Filter employees not in training plan participants and not already enrolled
                var beforeOtherFilter = allEmployees.length;
                console.log('=== FILTERING OTHER EMPLOYEES ===');
                console.log('All employees count:', allEmployees.length);
                console.log('Sample employee codes:', allEmployees.slice(0, 3).map(function(e) { return e.emp_code + ' (type: ' + typeof e.emp_code + ')'; }));
                
                otherEmployees = allEmployees.filter(function(emp) {
                    var isParticipant = participantCodes[emp.emp_code];
                    // Don't filter out globally enrolled - just filter out training plan participants
                    return !isParticipant;
                });
                
                console.log('Other employees before filter:', beforeOtherFilter, 'after filter:', otherEmployees.length);
                console.log('Other employees (not in training plan):', otherEmployees.length);
            }
            
            // Check if current user is in any of the lists, if not, fetch and add them
            var currentUserCode = $scope.authentication.userAccount;
            var userInParticipants = trainingPlanParticipants.some(function(p) { return p.emp_code === currentUserCode; });
            var userInOthers = otherEmployees.some(function(e) { return e.emp_code === currentUserCode; });
            
            console.log('Current user check:', currentUserCode, 'inParticipants:', userInParticipants, 'inOthers:', userInOthers);
            
            if (!userInParticipants && !userInOthers) {
                console.log('Current user not in lists, fetching user info...');
                // Fetch current user's info and add to otherEmployees
                return adminFactory.getEmployeeInfo(currentUserCode).then(function(userResponse) {
                    if (userResponse.data && !userResponse.data.error) {
                        console.log('Current user info loaded:', userResponse.data);
                        otherEmployees.unshift(userResponse.data); // Add at the beginning
                    }
                    return { trainingPlanParticipants: trainingPlanParticipants, otherEmployees: otherEmployees };
                });
            } else {
                return Promise.resolve({ trainingPlanParticipants: trainingPlanParticipants, otherEmployees: otherEmployees });
            }
        }).then(function(employeeLists) {
            var trainingPlanParticipants = employeeLists.trainingPlanParticipants;
            var otherEmployees = employeeLists.otherEmployees;
            
            // Build modal HTML
            var modalHtml = '<div class="modal-header" style="background-color: #337ab7; color: white;">' +
                            '   <button type="button" class="close" data-dismiss="modal" style="color: white;">&times;</button>' +
                            '   <h4 class="modal-title" style="margin: 0;"><i class="fa fa-users"></i> Add Participants - ' + course.title + '</h4>' +
                            '</div>' +
                            '<div class="modal-body" style="max-height: 70vh; overflow-y: auto;">' +
                            '   <div class="alert alert-info" style="margin-bottom: 15px;">' +
                            '       <i class="fa fa-building"></i> <strong>Division:</strong> ' + ($scope.selection.division.Div_name || $scope.selection.division.di_name) + '<br>' +
                            '       <i class="fa fa-calendar"></i> <strong>Schedule:</strong> ' + schedule.display + '<br>' +
                            '       <i class="fa fa-clock-o"></i> <strong>Time:</strong> ' + schedule.time + '<br>' +
                            '       <i class="fa fa-users"></i> <strong>Available Slots:</strong> <span style="color: #337ab7; font-weight: bold;">' + schedule.availableSlots + '</span>' +
                            '   </div>' +
                            '   <div class="row">' +
                            '       <div class="col-md-5">' +
                            '           <h5 style="margin-top: 0; border-bottom: 2px solid #337ab7; padding-bottom: 5px;"><i class="fa fa-list"></i> Available Employees</h5>' +
                            '           <div class="form-group">' +
                            '               <input type="text" class="form-control input-sm" id="searchRecommended" placeholder="Search employees...">' +
                            '           </div>' +
                            '           <div style="background-color: #d9edf7; padding: 5px 10px; margin-bottom: 5px; border-left: 3px solid #31708f;"><strong><i class="fa fa-star"></i> Planned Participants</strong></div>' +
                            '           <div style="max-height: ' + (otherEmployees.length === 0 ? '360px' : '150px') + '; overflow-y: auto; border: 1px solid #ddd; padding: 5px; margin-bottom: 10px;" id="recommendedList">';
            
            if (trainingPlanParticipants.length === 0) {
                modalHtml += '<p class="text-muted text-center" style="padding: 10px;">No training plan participants</p>';
            } else {
                trainingPlanParticipants.forEach(function(emp) {
                    var level = emp.position_level || '';
                    var position = emp.position_level_des || emp.position || '';
                    var levelText = '';
                    
                    if (level && position && position !== 'N/A') {
                        levelText = 'Level: ' + level + ' - ' + position;
                    } else if (level) {
                        levelText = 'Level: ' + level;
                    } else if (position && position !== 'N/A') {
                        levelText = position;
                    } else {
                        levelText = 'No position info';
                    }
                    
                    modalHtml += '<div class="employee-item" data-emp-name="' + emp.emp_name.toLowerCase() + '" data-emp-code="' + emp.emp_code + '" data-section="recommended" style="padding: 5px; border-bottom: 1px solid #f0f0f0;">' +
                                 '<label style="font-weight: normal; margin: 0; cursor: pointer;">' +
                                 '<input type="checkbox" class="participant-checkbox" data-emp-code="' + emp.emp_code + '" data-emp-name="' + emp.emp_name + '" data-position="' + (position || 'N/A') + '" style="margin-right: 8px;"> ' +
                                 '<strong>' + emp.emp_code + '</strong> - ' + emp.emp_name +
                                 '<br><small class="text-muted" style="margin-left: 20px;">' + levelText + '</small>' +
                                 '</label></div>';
                });
            }
            
            modalHtml += '   </div>';
            
            // Add "Other Employees" section if there are any
            if (otherEmployees.length > 0) {
                modalHtml += '   <div style="background-color: #fcf8e3; padding: 5px 10px; margin-bottom: 5px; border-left: 3px solid #8a6d3b;"><strong><i class="fa fa-users"></i> Other Employees</strong></div>' +
                             '   <div style="max-height: 200px; overflow-y: auto; border: 1px solid #ddd; padding: 5px;" id="othersList">';
            
                otherEmployees.forEach(function(emp) {
                    var empName = emp.emp_name || (emp.emp_fname + ' ' + emp.emp_lname);
                    var position = emp.position_level_des || emp.position || emp.emp_position || 'N/A';
                    var level = emp.position_level || 'N/A';
                    
                    modalHtml += '<div class="employee-item" data-emp-name="' + empName.toLowerCase() + '" data-emp-code="' + emp.emp_code + '" data-section="others" style="padding: 5px; border-bottom: 1px solid #f0f0f0;">' +
                                 '<label style="font-weight: normal; margin: 0; cursor: pointer;">' +
                                 '<input type="checkbox" class="participant-checkbox" data-emp-code="' + emp.emp_code + '" data-emp-name="' + empName + '" data-position="' + position + '" style="margin-right: 8px;"> ' +
                                 '<strong>' + emp.emp_code + '</strong> - ' + empName +
                                 '<br><small class="text-muted" style="margin-left: 20px;">Level: ' + level + ' - ' + position + '</small>' +
                                 '</label></div>';
                });
                
                modalHtml += '   </div>';
            }
            
            modalHtml += '   </div>' +
                         '   <div class="col-md-2 text-center" style="display: flex; flex-direction: column; justify-content: center; align-items: center; padding-top: 80px;">' +
                         '       <button type="button" class="btn btn-primary btn-sm" id="moveToSelected" title="Add selected employees" style="margin-bottom: 10px; width: 60px;"><i class="fa fa-arrow-right"></i></button>' +
                         '       <button type="button" class="btn btn-default btn-sm" id="moveToAvailable" title="Remove selected participants" style="width: 60px;"><i class="fa fa-arrow-left"></i></button>' +
                         '   </div>' +
                         '   <div class="col-md-5">' +
                         '       <h5 style="margin-top: 0; border-bottom: 2px solid #5cb85c; padding-bottom: 5px;"><i class="fa fa-check-square-o"></i> Selected Participants (<span id="selectedCount">0</span>)</h5>' +
                         '       <div class="form-group">' +
                         '           <input type="text" class="form-control input-sm" id="searchSelected" placeholder="Search selected...">' +
                         '       </div>' +
                         '       <div style="max-height: 380px; overflow-y: auto; border: 1px solid #ddd; padding: 10px; background-color: #f9f9f9;" id="selectedList">' +
                         '           <p class="text-muted text-center" style="padding: 20px;" id="noSelection"><i class="fa fa-info-circle"></i> No participants selected yet</p>' +
                         '       </div>' +
                         '   </div>' +
                         '   </div>' +
                         '</div>' +
                         '<div class="modal-footer">' +
                         '   <button type="button" class="btn btn-default" data-dismiss="modal"><i class="fa fa-times"></i> Cancel</button>' +
                         '   <button type="button" class="btn btn-primary" id="confirmEnrollBtn"><i class="fa fa-plus"></i> Add Participants</button>' +
                         '</div>';
            
            // Create and show modal
            var modalDiv = $('<div class="modal fade" tabindex="-1" role="dialog" style="z-index: 9999;">' +
                            '<div class="modal-dialog modal-lg" role="document" style="width: 90%; max-width: 1000px; margin: 30px auto;">' +
                            '<div class="modal-content">' + modalHtml + '</div></div></div>');
            
            $('body').append(modalDiv);
            modalDiv.modal('show');
            
            // Pre-populate selected participants with already enrolled ones
            if (schedule.enrolledParticipants && schedule.enrolledParticipants.length > 0) {
                schedule.enrolledParticipants.forEach(function(participant) {
                    var safeEmpName = String(participant.emp_name).replace(/'/g, "\\'").replace(/"/g, '&quot;');
                    var safePosition = String(participant.position || 'N/A').replace(/'/g, "\\'").replace(/"/g, '&quot;');
                    
                    var item = '<div class="employee-item" data-emp-name="' + safeEmpName.toLowerCase() + '" data-emp-code="' + participant.emp_code + '">' +
                               '<label style="font-weight: normal; margin: 5px 0; cursor: pointer; display: block; padding: 5px; border-bottom: 1px solid #eee; background-color: #f0f8ff;">' +
                               '<input type="checkbox" class="selected-checkbox" data-emp-code="' + participant.emp_code + '" data-emp-name="' + safeEmpName + '" data-position="' + safePosition + '"> ' +
                               '<strong>' + participant.emp_code + '</strong> - ' + participant.emp_name +
                               '<br><small style="color: #666; margin-left: 20px;">' + participant.position + '</small>' +
                               '</label></div>';
                    
                    modalDiv.find('#selectedList').append(item);
                    
                    // Hide this employee from the available lists
                    modalDiv.find('#recommendedList .employee-item[data-emp-code="' + participant.emp_code + '"], #othersList .employee-item[data-emp-code="' + participant.emp_code + '"]').hide();
                });
                modalDiv.find('#noSelection').hide();
                modalDiv.find('#selectedCount').text(schedule.enrolledParticipants.length);
            }
            
            // Search functionality - search by both emp_code and emp_name in both lists
            modalDiv.find('#searchRecommended').on('keyup', function() {
                var searchText = $(this).val().toLowerCase();
                // Search in Planned Participants
                modalDiv.find('#recommendedList .employee-item').each(function() {
                    var empName = $(this).data('emp-name');
                    var empCode = $(this).data('emp-code').toLowerCase();
                    $(this).toggle(empName.indexOf(searchText) > -1 || empCode.indexOf(searchText) > -1);
                });
                // Search in Other Employees
                modalDiv.find('#othersList .employee-item').each(function() {
                    var empName = $(this).data('emp-name');
                    var empCode = $(this).data('emp-code').toLowerCase();
                    $(this).toggle(empName.indexOf(searchText) > -1 || empCode.indexOf(searchText) > -1);
                });
            });
            
            modalDiv.find('#searchOthers').on('keyup', function() {
                var searchText = $(this).val().toLowerCase();
                modalDiv.find('#othersList .employee-item').each(function() {
                    var empName = $(this).data('emp-name');
                    var empCode = $(this).data('emp-code').toLowerCase();
                    $(this).toggle(empName.indexOf(searchText) > -1 || empCode.indexOf(searchText) > -1);
                });
            });
            
            modalDiv.find('#searchSelected').on('keyup', function() {
                var searchText = $(this).val().toLowerCase();
                modalDiv.find('#selectedList .employee-item').each(function() {
                    var empName = $(this).data('emp-name');
                    var empCode = $(this).data('emp-code').toLowerCase();
                    $(this).toggle(empName.indexOf(searchText) > -1 || empCode.indexOf(searchText) > -1);
                });
            });
            
            // Move to selected functionality
            modalDiv.find('#moveToSelected').on('click', function() {
                var checkedBoxes = modalDiv.find('#recommendedList .participant-checkbox:checked, #othersList .participant-checkbox:checked');
                console.log('Move to selected clicked. Found checkboxes:', checkedBoxes.length);
                
                if (checkedBoxes.length === 0) {
                    bootbox.alert({
                        message: 'Please select at least one employee to add.',
                        className: 'modal-on-top'
                    });
                    return;
                }
                
                var duplicates = [];
                var employeesToAdd = [];
                
                // Collect employees to add and check for duplicates
                checkedBoxes.each(function() {
                    var checkbox = $(this);
                    var empCode = checkbox.data('emp-code');
                    var empName = checkbox.data('emp-name');
                    var position = checkbox.data('position');
                    
                    console.log('Processing:', empCode, empName);
                    
                    // Check if already in selected list
                    if (modalDiv.find('#selectedList input[data-emp-code="' + empCode + '"]').length > 0) {
                        console.log('Already in selected list:', empCode);
                        checkbox.prop('checked', false);
                        return; // Skip this one
                    }
                    
                    // Check if already enrolled globally (in ANY training_enrollment_div for this course/schedule)
                    var alreadyEnrolled = false;
                    if ($scope.currentScheduleEnrolledCodes && $scope.currentScheduleEnrolledCodes[empCode]) {
                        duplicates.push(empName + ' (' + empCode + ') - already enrolled in this schedule');
                        alreadyEnrolled = true;
                        checkbox.prop('checked', false);
                        console.log('Blocked transfer - already enrolled globally:', empCode);
                    }
                    
                    if (!alreadyEnrolled) {
                        employeesToAdd.push({
                            empCode: empCode,
                            empName: empName,
                            position: position,
                            checkbox: checkbox
                        });
                    }
                });
                
                // Show duplicate warning if any found
                if (duplicates.length > 0) {
                    var dupList = duplicates.join('<br>');
                    bootbox.alert({
                        message: '<i class="fa fa-exclamation-triangle" style="color: orange; font-size: 24px;"></i><br><br><strong>Already Enrolled</strong><br><br>The following employees are already enrolled in this course:<br><br>' + dupList,
                        className: 'modal-on-top'
                    });
                }
                
                // Add employees that are not duplicates
                employeesToAdd.forEach(function(emp) {
                    // Escape quotes in name and position for HTML
                    var safeEmpName = String(emp.empName).replace(/'/g, "\\'").replace(/"/g, '&quot;');
                    var safePosition = String(emp.position).replace(/'/g, "\\'").replace(/"/g, '&quot;');
                    
                    var item = '<div class="employee-item" data-emp-name="' + safeEmpName.toLowerCase() + '" data-emp-code="' + emp.empCode + '">' +
                               '<label style="font-weight: normal; margin: 5px 0; cursor: pointer; display: block; padding: 5px; border-bottom: 1px solid #eee; background-color: #f0f8ff;">' +
                               '<input type="checkbox" class="selected-checkbox" data-emp-code="' + emp.empCode + '" data-emp-name="' + safeEmpName + '" data-position="' + safePosition + '"> ' +
                               '<strong>' + emp.empCode + '</strong> - ' + emp.empName +
                               '<br><small style="color: #666; margin-left: 20px;">' + emp.position + '</small>' +
                               '</label></div>';
                    
                    modalDiv.find('#selectedList').append(item);
                    modalDiv.find('#noSelection').hide();
                    console.log('Added to selected list:', emp.empCode);
                    
                    // Hide the employee item from the available lists
                    emp.checkbox.closest('.employee-item').hide();
                    emp.checkbox.prop('checked', false);
                });
                
                updateSelectedCount();
            });
            
            // Move back to available
            modalDiv.find('#moveToAvailable').on('click', function() {
                var checkedBoxes = modalDiv.find('#selectedList .selected-checkbox:checked');
                if (checkedBoxes.length === 0) {
                    bootbox.alert({
                        message: 'Please select at least one participant to remove.',
                        className: 'modal-on-top'
                    });
                    return;
                }
                
                checkedBoxes.each(function() {
                    var empCode = $(this).data('emp-code');
                    
                    // Show the employee item back in the available lists
                    modalDiv.find('#recommendedList .employee-item[data-emp-code="' + empCode + '"], #othersList .employee-item[data-emp-code="' + empCode + '"]').show();
                    
                    // Remove from selected list
                    $(this).closest('.employee-item').remove();
                });
                
                updateSelectedCount();
                
                if (modalDiv.find('#selectedList .employee-item').length === 0) {
                    modalDiv.find('#noSelection').show();
                }
            });
            
            function updateSelectedCount() {
                var count = modalDiv.find('#selectedList .employee-item').length;
                modalDiv.find('#selectedCount').text(count);
            }
            
            // Handle confirm button
            modalDiv.find('#confirmEnrollBtn').on('click', function() {
                var selectedParticipants = [];
                modalDiv.find('#selectedList .selected-checkbox').each(function() {
                    selectedParticipants.push({
                        emp_code: $(this).data('emp-code'),
                        emp_name: $(this).data('emp-name'),
                        position: $(this).data('position')
                    });
                });
                
                if (selectedParticipants.length === 0) {
                    bootbox.alert({
                        message: '<i class="fa fa-exclamation-triangle"></i><br><br>Please select at least one participant.',
                        className: 'training-bootbox'
                    });
                    return;
                }
                
                // Calculate how many NEW participants we're adding (considering what's already enrolled from THIS division)
                var currentParticipantsFromThisDivision = schedule.enrolledParticipants ? schedule.enrolledParticipants.length : 0;
                var newParticipantsCount = selectedParticipants.length;
                var netChange = newParticipantsCount - currentParticipantsFromThisDivision;
                var newTotalEnrolled = parseInt(schedule.enrolledCount || 0) + netChange;
                
                // Check if the new total would exceed capacity
                if (newTotalEnrolled > schedule.capacity) {
                    var slotsNeeded = newTotalEnrolled - schedule.capacity;
                    bootbox.alert({
                        message: '<i class="fa fa-exclamation-triangle"></i><br><br>' +
                                 'Cannot save: This would result in ' + newTotalEnrolled + ' total participants, but capacity is only ' + schedule.capacity + '.<br><br>' +
                                 'Currently enrolled across ALL divisions: ' + schedule.enrolledCount + '<br>' +
                                 'Available slots: ' + schedule.availableSlots + '<br>' +
                                 'You are trying to add: ' + netChange + ' more participant(s).<br><br>' +
                                 'Please reduce your selection by ' + slotsNeeded + ' participant(s).',
                        className: 'training-bootbox'
                    });
                    return;
                }
                
                console.log('Enrolling participants:', selectedParticipants);
                console.log('Current from this division:', currentParticipantsFromThisDivision, 'New selection:', newParticipantsCount, 'Net change:', netChange);
                
                var enrollmentData = {
                    training_plan_id: $scope.selectedMasterPlan.id,
                    tp_year: $scope.selectedYear,
                    dept_id: $scope.selection.division.dept_id,
                    div_id: $scope.selection.division.div_id,
                    course_id: course.id,
                    schedule_index: schedule.index,
                    participants: selectedParticipants.map(function(p) { return p.emp_code; }),
                    created_by: $scope.authentication.userAccount
                };
                
                console.log('Enrollment data prepared (will save on final submit):', enrollmentData);
                
                // Update UI only - don't save to database yet
                if (!schedule.enrolledParticipants) {
                    schedule.enrolledParticipants = [];
                }
                
                // Calculate how many participants we're adding/removing from this division
                var previousCount = schedule.enrolledParticipants.length;
                var newCount = selectedParticipants.length;
                var difference = newCount - previousCount;
                
                // Replace the entire list with the selected participants (this handles both add and remove)
                schedule.enrolledParticipants = selectedParticipants.slice();
                
                // Update total enrolled count across ALL divisions
                // enrolledCount represents total from all divisions, so adjust it by the difference
                schedule.enrolledCount = Math.max(0, parseInt(schedule.enrolledCount || 0) + difference);
                
                // Available slots = capacity - total enrolled from ALL divisions
                schedule.availableSlots = Math.max(0, schedule.capacity - schedule.enrolledCount);
                
                // Close modal
                modalDiv.modal('hide');
                
                // Apply changes to scope
                $scope.$apply();
                
                // Show confirmation message
                bootbox.alert({
                    message: '<i class="fa fa-check-circle"></i><br><br><strong>Participants Added</strong><br><br>' +
                             'Added ' + selectedParticipants.length + ' participant(s) to ' + course.title + '.',
                    className: 'training-bootbox'
                });
            });
            
            // Remove modal from DOM when hidden
            modalDiv.on('hidden.bs.modal', function() {
                $(this).remove();
            });
            
        }, function(error) {
            console.error('Error loading data:', error);
            bootbox.alert({
                message: '<i class="fa fa-exclamation-triangle"></i><br><br><strong>Error</strong><br><br>Failed to load employee data.',
                className: 'training-bootbox'
            });
        });
    };

    // Remove participant from schedule
    $scope.removeParticipant = function(course, schedule, participant) {
        bootbox.confirm({
            message: '<i class="fa fa-exclamation-triangle"></i><br><br>Are you sure you want to remove <strong>' + participant.emp_name + '</strong> from this schedule?',
            buttons: {
                confirm: {
                    label: '<i class="fa fa-check"></i> Yes, Remove',
                    className: 'btn-danger'
                },
                cancel: {
                    label: '<i class="fa fa-times"></i> Cancel',
                    className: 'btn-default'
                }
            },
            className: 'training-bootbox',
            callback: function(result) {
                if (result) {
                    // Find and remove the participant
                    var index = schedule.enrolledParticipants.findIndex(function(p) {
                        return p.emp_code === participant.emp_code;
                    });
                    
                    if (index > -1) {
                        schedule.enrolledParticipants.splice(index, 1);
                        
                        // Update total enrolled count across ALL divisions (decrement by 1)
                        schedule.enrolledCount = Math.max(0, parseInt(schedule.enrolledCount || 0) - 1);
                        
                        // Available slots = capacity - total enrolled from ALL divisions
                        schedule.availableSlots = Math.max(0, schedule.capacity - schedule.enrolledCount);
                        
                        $scope.$apply();
                        
                        bootbox.alert({
                            message: '<i class="fa fa-check-circle"></i><br><br><strong>Participant Removed</strong><br><br>' + participant.emp_name + ' has been removed from the schedule.',
                            className: 'training-bootbox'
                        });
                    }
                }
            }
        });
    };

    // Back to master plan selector
    $scope.backToSelector = function() {
        $scope.showMasterPlanSelector = true;
        $scope.showCourseSection = false;
    };

    // Save Enrollment - Final confirmation and save to database
    $scope.saveEnrollment = function() {
        // Collect all enrollments across all courses and schedules
        var allEnrollments = [];
        var totalEnrolled = 0;
        var coursesWithEnrollees = 0;
        
        $scope.trainingCourses.forEach(function(course) {
            if (course.schedulesArray && course.schedulesArray.length > 0) {
                course.schedulesArray.forEach(function(schedule) {
                    if (schedule.enrolledParticipants && schedule.enrolledParticipants.length > 0) {
                        totalEnrolled += schedule.enrolledParticipants.length;
                        coursesWithEnrollees++;
                        
                        // Prepare enrollment data for this schedule
                        allEnrollments.push({
                            training_plan_id: $scope.selectedMasterPlan.id,
                            tp_year: $scope.selectedYear,
                            dept_id: $scope.selection.division.dept_id,
                            div_id: $scope.selection.division.div_id,
                            course_id: course.id,
                            schedule_index: schedule.index,
                            participants: schedule.enrolledParticipants.map(function(p) { return p.emp_code; }),
                            created_by: $scope.authentication.userAccount
                        });
                    }
                });
            }
        });
        
        if (totalEnrolled === 0) {
            bootbox.alert({
                message: '<i class="fa fa-exclamation-triangle"></i><br><br><strong>No Enrollees</strong><br><br>Please add participants to at least one schedule before saving.',
                className: 'training-bootbox'
            });
            return;
        }
        
        bootbox.confirm({
            message: '<i class="fa fa-info-circle"></i><br><br><strong>Confirm Save</strong><br><br>' +
                     'You are about to save <strong>' + totalEnrolled + '</strong> participant(s) across <strong>' + coursesWithEnrollees + '</strong> course schedule(s) to the database.<br><br>' +
                     'Do you want to proceed?',
            buttons: {
                confirm: {
                    label: '<i class="fa fa-save"></i> Yes, Save to Database',
                    className: 'btn-primary'
                },
                cancel: {
                    label: '<i class="fa fa-times"></i> Cancel',
                    className: 'btn-default'
                }
            },
            className: 'training-bootbox',
            callback: function(result) {
                if (result) {
                    // Save all enrollments to database sequentially to avoid race condition
                    var savedCount = 0;
                    var errorCount = 0;
                    
                    // Save enrollments one by one sequentially
                    var saveSequentially = function(index) {
                        if (index >= allEnrollments.length) {
                            // All done, show result
                            if (errorCount === 0) {
                                bootbox.alert({
                                    message: '<i class="fa fa-check-circle"></i><br><br><strong>Success!</strong><br><br>' +
                                             'Successfully saved ' + totalEnrolled + ' participant(s) across ' + coursesWithEnrollees + ' course schedule(s).',
                                    className: 'training-bootbox',
                                    callback: function() {
                                        $state.go('training-enrollment-list');
                                    }
                                });
                            } else {
                                bootbox.alert({
                                    message: '<i class="fa fa-exclamation-triangle"></i><br><br><strong>Partial Success</strong><br><br>' +
                                             'Saved ' + savedCount + ' schedule(s) successfully, but ' + errorCount + ' failed.<br><br>' +
                                             'Please check the console for details.',
                                    className: 'training-bootbox'
                                });
                            }
                            return;
                        }
                        
                        // Save current enrollment
                        adminFactory.saveEnrollmentParticipants(allEnrollments[index]).then(
                            function(response) {
                                if (response.data && !response.data.error) {
                                    savedCount++;
                                } else {
                                    errorCount++;
                                    console.error('Error saving enrollment:', response.data);
                                }
                                // Save next enrollment
                                saveSequentially(index + 1);
                            },
                            function(error) {
                                errorCount++;
                                console.error('Error saving enrollment:', error);
                                // Continue with next enrollment even if this one failed
                                saveSequentially(index + 1);
                            }
                        );
                    };
                    
                    // Start saving from first enrollment
                    saveSequentially(0);
                }
            }
        });
    };

    // Cancel and go back
    $scope.cancel = function() {
        $state.go('training-enrollment-list');
    };
    
    // Fetch enrolled counts for all schedules - ADDED: December 26, 2025
    $scope.fetchEnrolledCounts = function() {
        if (!$scope.selectedMasterPlan) {
            console.log('No selected master plan, skipping enrolled counts fetch');
            return;
        }
        
        console.log('Fetching enrolled counts for plan ID:', $scope.selectedMasterPlan.id);
        
        adminFactory.getAllScheduleEnrolledCounts($scope.selectedMasterPlan.id)
            .then(function(response) {
                console.log('Raw response from API:', response.data);
                
                if (response.data && !response.data.error) {
                    var counts = response.data;
                    console.log('Enrolled counts fetched:', counts);
                    
                    // Map counts to schedules
                    $scope.trainingCourses.forEach(function(course) {
                        console.log('Processing course:', course.id, course.title, 'Detail ID:', course.training_plan_detail_id);
                        if (course.schedulesArray && course.schedulesArray.length > 0) {
                            course.schedulesArray.forEach(function(schedule) {
                                console.log('Checking schedule:', schedule.id, 'for course detail:', course.training_plan_detail_id);
                                
                                var match = counts.find(function(c) {
                                    var matches = c.training_plan_details_id == course.training_plan_detail_id && 
                                                  c.training_schedule_id == schedule.id;
                                    console.log('  Comparing:', c.training_plan_details_id, '==', course.training_plan_detail_id, '&&', c.training_schedule_id, '==', schedule.id, '=', matches);
                                    return matches;
                                });
                                
                                if (match) {
                                    schedule.enrolledCount = match.enrolled_count || 0;
                                    schedule.availableSlots = Math.max(0, schedule.capacity - schedule.enrolledCount);
                                    console.log('✓ Updated schedule ' + schedule.id + ': enrolled=' + schedule.enrolledCount + ', available=' + schedule.availableSlots);
                                } else {
                                    console.log('✗ No match found for schedule:', schedule.id);
                                }
                            });
                        }
                    });
                    
                    // Apply changes
                    if (!$scope.$$phase) {
                        $scope.$apply();
                    }
                }
            })
            .catch(function(error) {
                console.error('Error fetching enrolled counts:', error);
            });
    };
    
    // Filter courses by search text
    $scope.filterCourses = function(course) {
        if (!$scope.searchText) {
            return true;
        }
        
        var searchLower = $scope.searchText.toLowerCase();
        return (course.title && course.title.toLowerCase().indexOf(searchLower) > -1) ||
               (course.code && course.code.toLowerCase().indexOf(searchLower) > -1) ||
               (course.classification && course.classification.toLowerCase().indexOf(searchLower) > -1) ||
               (course.type && course.type.toLowerCase().indexOf(searchLower) > -1);
    };

    // Helper function: Get continuous index across groups
    $scope.getContinuousIndex = function(groupIndex, detailIndex) {
        var index = 1;
        
        for (var i = 0; i < groupIndex; i++) {
            if ($scope.courseGroups[i]) {
                index += $scope.courseGroups[i].details.length;
            }
        }
        
        return index + detailIndex;
    };

    // Helper function: Get classes count from schedules
    $scope.getClassesCount = function(course) {
        return course.schedulesArray ? course.schedulesArray.length : 0;
    };

    // Helper function: Get signup count (total enrolled across all schedules)
    $scope.getSignupCount = function(course) {
        if (!course.schedulesArray || course.schedulesArray.length === 0) {
            return 0;
        }
        
        var total = 0;
        course.schedulesArray.forEach(function(schedule) {
            total += schedule.enrolledCount || 0;
        });
        
        return total;
    };
    
    // Initialize on load
    $scope.init();
}]);

/* Training Accountability Form Controller */
app.controller('trainingAccountabilityFormController', ['$scope', '$state', '$stateParams', '$timeout', '$location', '$anchorScroll', '$rootScope', 'adminFactory', 'authService',
function($scope, $state, $stateParams, $timeout, $location, $anchorScroll, $rootScope, adminFactory, authService) {
    console.log('trainingAccountabilityFormController loaded');
    
    $scope.accountabilityId = $stateParams.accountabilityId;
    $scope.mode = $stateParams.mode; // 'view', 'edit', or 'review'
    $scope.fromApprovals = $stateParams.fromApprovals || false; // Track if coming from approvals page
    $scope.accountability = {};
    $scope.isLoading = true;
    
    // Load accountability details
    $scope.loadAccountabilityDetails = function() {
        $scope.isLoading = true;
        
        adminFactory.getAccountabilityDetails({ accountabilityId: $scope.accountabilityId })
            .then(function(response) {
                console.log('Accountability details:', response.data);
                
                if (response.data.error) {
                    alert('Error: ' + response.data.error);
                    $state.go('accountability-plan-list');
                    return;
                }
                
                $scope.accountability = response.data;
                $scope.isLoading = false;
                
                // Debug logging
                console.log('Accountability dr_status:', $scope.accountability.dr_status);
                console.log('Accountability trainee_id:', $scope.accountability.trainee_id);
                console.log('Current user userAccount:', authService.authentication.userAccount);
                console.log('Is trainee?', $scope.isTrainee());
            })
            .catch(function(error) {
                console.error('Error loading accountability details:', error);
                alert('Failed to load accountability details');
                $scope.isLoading = false;
            });
    };
    
    // Back to list
    $scope.backToList = function() {
        if ($scope.fromApprovals) {
            // If coming from approvals page, go back to approvals
            $state.go('approvals-training');
        } else {
            // Otherwise go to accountability plan list
            $state.go('accountability-plan-list');
        }
    };
    
    // Get status class for label styling
    $scope.getStatusClass = function(status) {
        if (!status) return 'label-default';
        
        switch(status.toLowerCase()) {
            case 'pending':
                return 'label-warning';
            case 'submitted':
                return 'label-info';
            case 'approved':
                return 'label-success';
            default:
                return 'label-default';
        }
    };
    
    // Get status display text
    $scope.getStatusDisplayText = function(status) {
        if (!status) return 'Pending';
        return status.charAt(0).toUpperCase() + status.slice(1);
    };
    
    // Format schedule dates for display (e.g., "Feb 2,4,9,11")
    $scope.formatScheduleDates = function(dateString) {
        if (!dateString) {
            return 'No dates';
        }
        
        var monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
                          'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        
        var dates = dateString.split(',').map(function(d) {
            return d.trim();
        }).filter(function(d) {
            return d.length > 0;
        });
        
        if (dates.length === 0) {
            return 'No dates';
        }
        
        // Group dates by month
        var monthMap = {};
        dates.forEach(function(dateStr) {
            var dateObj = new Date(dateStr);
            if (isNaN(dateObj.getTime())) return;
            var m = dateObj.getMonth();
            var day = dateObj.getDate();
            monthMap[m] = monthMap[m] || [];
            if (monthMap[m].indexOf(day) === -1) {
                monthMap[m].push(day);
            }
        });
        
        var months = Object.keys(monthMap).map(function(k) { return parseInt(k, 10); });
        if (months.length === 0) return 'No dates';
        
        months.sort(function(a, b) { return a - b; });
        
        var parts = months.map(function(m) {
            var days = monthMap[m];
            days.sort(function(a, b) { return a - b; });
            return monthNames[m] + ' ' + days.join(',');
        });
        
        return parts.join(' & ');
    };
    
    // Save accountability (draft)
    $scope.saveAccountability = function() {
        var loadingDialog = bootbox.dialog({
            message: '<div style="text-align: center;"><i class="fa fa-spinner fa-spin" style="font-size: 24px;"></i><br><br>Saving draft...</div>',
            closeButton: false
        });
        
        adminFactory.updateDRstatus({
            accountabilityId: $scope.accountabilityId,
            newStatus: 'DR',
            drRemarks: $scope.accountability.dr_remarks || '',
            updatedBy: authService.authentication.userAccount
        }).then(function(response) {
            loadingDialog.modal('hide');
            
            if (response.data.status === 'success') {
                // Redirect immediately without showing success dialog to prevent button changes
                $state.go('accountability-plan-list');
            } else {
                bootbox.alert('<i class="fa fa-exclamation-triangle"></i> Error: ' + response.data.message);
            }
        }).catch(function(error) {
            loadingDialog.modal('hide');
            console.error('Error saving draft:', error);
            bootbox.alert('<i class="fa fa-exclamation-triangle"></i> Failed to save draft. Please try again.');
        });
    };
    
    // Check if accountability is new (status D or DR or empty)
    $scope.isNew = function() {
        if (!$scope.accountability.dr_status) return true;
        return $scope.accountability.dr_status === 'D' || $scope.accountability.dr_status === 'DR';
    };
    
    // Get draft button text based on status
    $scope.getDraftButtonText = function() {
        if (!$scope.accountability.dr_status || $scope.accountability.dr_status === 'D') {
            return 'Save as Draft';
        }
        return 'Update';
    };
    
    // Check if current user is the trainee
    $scope.isTrainee = function() {
        if (!$scope.accountability.trainee_id || !authService.authentication.userAccount) return false;
        // Trim and convert to string for comparison
        var traineeId = String($scope.accountability.trainee_id).trim();
        var currentUserId = String(authService.authentication.userAccount).trim();
        console.log('Comparing trainee_id:', traineeId, 'with userAccount:', currentUserId, 'Match:', traineeId === currentUserId);
        return traineeId === currentUserId;
    };
    
    // Check if current user is the approver for the current status
    $scope.isCurrentApprover = function() {
        if (!$scope.accountability || !authService.authentication.userAccount) return false;
        
        var currentUserId = String(authService.authentication.userAccount).trim();
        var status = $scope.accountability.dr_status;
        
        // FA status: check if user is dr_approved_by
        if (status === 'FA') {
            if (!$scope.accountability.dr_approved_by) return false;
            var approver = String($scope.accountability.dr_approved_by).trim();
            return currentUserId === approver;
        }
        
        // FR status: check if user is dr_received_by
        if (status === 'FR') {
            if (!$scope.accountability.dr_received_by) return false;
            var receiver = String($scope.accountability.dr_received_by).trim();
            return currentUserId === receiver;
        }
        
        return false;
    };
    
    // Agree to accountability (status FD -> FA)
    $scope.agreeAccountability = function() {
        bootbox.confirm({
            message: '<br><br><strong>Agree to Accountability?</strong><br><br>By clicking Accept, you confirm that you have discussed this accountability plan and accept to submit it for approval.',
            buttons: {
                confirm: {
                    label: '<i class="fa fa-check"></i> Accept',
                    className: 'btn-success'
                },
                cancel: {
                    label: '<i class="fa fa-times"></i> Cancel',
                    className: 'btn-default'
                }
            },
            callback: function(result) {
                if (result) {
                    var loadingDialog = bootbox.dialog({
                        message: '<div style="text-align: center;"><i class="fa fa-spinner fa-spin" style="font-size: 24px;"></i><br><br>Processing...</div>',
                        closeButton: false
                    });
                    
                    adminFactory.updateDRstatus({
                        accountabilityId: $scope.accountabilityId,
                        newStatus: 'FA',
                        updatedBy: authService.authentication.userAccount
                    }).then(function(response) {
                        loadingDialog.modal('hide');
                        
                        if (response.data.status === 'success') {
                            // Refresh notifications
                            $rootScope.$broadcast('refreshAccountabilityNotifications');
                            // Show success message then redirect
                            bootbox.alert({
                                message: '<div style="text-align: center;"><i class="fa fa-check-circle" style="font-size: 48px; color: #5cb85c;"></i><br><br><strong>Success!</strong><br><br>Accountability plan has been accepted and submitted for approval.</div>',
                                className: 'text-center',
                                callback: function() {
                                    $state.go('accountability-plan-list');
                                }
                            });
                        } else {
                            bootbox.alert('<i class="fa fa-exclamation-triangle"></i> Error: ' + response.data.message);
                        }
                    }).catch(function(error) {
                        loadingDialog.modal('hide');
                        console.error('Error agreeing to accountability:', error);
                        bootbox.alert('<i class="fa fa-exclamation-triangle"></i> Failed to agree to accountability. Please try again.');
                    });
                }
            }
        });
    };
    
    // Submit accountability for review
    $scope.submitAccountability = function() {
        if (!$scope.accountability.dr_remarks || $scope.accountability.dr_remarks.trim() === '') {
            bootbox.alert({
                message: '<i class="fa fa-exclamation-triangle"></i> Please fill in the Desired Result field before submitting.',
                className: 'text-center'
            });
            return;
        }
        
        bootbox.confirm({
            message: '<i class="fa fa-question-circle"></i><br><br><strong>Submit for Discussion?</strong><br><br>Are you sure you want to submit this accountability plan for discussion?',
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
                    var loadingDialog = bootbox.dialog({
                        message: '<div style="text-align: center;"><i class="fa fa-spinner fa-spin" style="font-size: 24px;"></i><br><br>Submitting...</div>',
                        closeButton: false
                    });
                    
                    adminFactory.updateDRstatus({
                        accountabilityId: $scope.accountabilityId,
                        newStatus: 'FD',
                        drRemarks: $scope.accountability.dr_remarks,
                        updatedBy: authService.authentication.userAccount
                    }).then(function(response) {
                        loadingDialog.modal('hide');
                        
                        console.log('Submit SUCCESS response:', response);
                        console.log('Response data:', response.data);
                        console.log('Response status:', response.data ? response.data.status : 'no data');
                        
                        // Check if response exists and has data
                        if (response && response.data) {
                            if (response.data.status === 'success') {
                                // Refresh notifications
                                $rootScope.$broadcast('refreshAccountabilityNotifications');
                                // Redirect immediately without showing success dialog to prevent button changes
                                $state.go('accountability-plan-list');
                            } else {
                                var errorMsg = response.data.message ? response.data.message : 'Unknown error occurred';
                                bootbox.alert('<i class="fa fa-exclamation-triangle"></i> Error: ' + errorMsg);
                            }
                        } else {
                            bootbox.alert('<i class="fa fa-exclamation-triangle"></i> Invalid response received');
                        }
                    }, function(error) {
                        loadingDialog.modal('hide');
                        console.error('Submit ERROR response:', error);
                        console.error('Error data:', error.data);
                        console.error('Error status:', error.status);
                        
                        // Even if there's an "error", check if it was actually successful
                        if (error && error.data && error.data.status === 'success') {
                            console.log('Error response actually contains success - redirecting anyway');
                            $rootScope.$broadcast('refreshAccountabilityNotifications');
                            $state.go('accountability-plan-list');
                        } else {
                            var errorMsg = error.data && error.data.message ? error.data.message : 'Failed to submit accountability plan. Please try again.';
                            bootbox.alert('<i class="fa fa-exclamation-triangle"></i> ' + errorMsg);
                        }
                    });
                }
            }
        });
    };
    
    // Approve accountability - changes status from FA (For Approval) to FR (For Receiving)
    $scope.approveAccountability = function() {
        if(!$scope.accountability || !$scope.accountability.id) {
            bootbox.alert('<i class="fa fa-exclamation-triangle"></i> No accountability plan selected.');
            return;
        }
        
        bootbox.confirm({
            message: ' Are you sure you want to approve this accountability plan?',
            buttons: {
                confirm: { label: 'Approved', className: 'btn-success' },
                cancel: { label: 'No', className: 'btn-default' }
            },
            callback: function(result) {
                if(result) {
                    var data = {
                        accountabilityId: $scope.accountability.id,
                        newStatus: 'FR',
                        updatedBy: authService.authentication.userAccount
                    };
                    
                    adminFactory.updateDRstatus(data).then(function(response) {
                        if(response.data.status === 'success') {
                            // Refresh notifications
                            $rootScope.$broadcast('refreshAccountabilityNotifications');
                            bootbox.alert({
                                message: '<div style="text-align: center;"><i class="fa fa-check-circle" style="font-size: 48px; color: #5cb85c;"></i><br><br><strong>Success!</strong><br><br>The accountability plan has been approved successfully.</div>',
                                className: 'text-center',
                                callback: function() {
                                    // Redirect to approvals page if coming from approvals, otherwise to accountability list
                                    if ($scope.fromApprovals) {
                                        $state.go('approvals-training');
                                    } else {
                                        $state.go('accountability-plan-list');
                                    }
                                }
                            });
                        } else {
                            bootbox.alert('<i class="fa fa-exclamation-triangle"></i> ' + response.data.message);
                        }
                    }, function(error) {
                        console.error('Error approving accountability:', error);
                        bootbox.alert('<i class="fa fa-exclamation-triangle"></i> Failed to approve accountability plan. Please try again.');
                    });
                }
            }
        });
    };
    
    // Receive accountability - changes status from FR (For Receiving) to X (Completed)
    $scope.receiveAccountability = function() {
        if(!$scope.accountability || !$scope.accountability.id) {
            bootbox.alert('<i class="fa fa-exclamation-triangle"></i> No accountability plan selected.');
            return;
        }
        
        bootbox.confirm({
            message: '<i class="fa fa-question-circle"></i> Are you sure you want to receive this accountability plan?',
            buttons: {
                confirm: { label: 'Received', className: 'btn-success' },
                cancel: { label: 'No', className: 'btn-default' }
            },
            callback: function(result) {
                if(result) {
                    var data = {
                        accountabilityId: $scope.accountability.id,
                        newStatus: 'X',
                        updatedBy: authService.authentication.userAccount
                    };
                    
                    adminFactory.updateDRstatus(data).then(function(response) {
                        if(response.data.status === 'success') {
                            // Refresh notifications
                            $rootScope.$broadcast('refreshAccountabilityNotifications');
                            bootbox.alert({
                                message: '<div style="text-align: center;"><i class="fa fa-check-circle" style="font-size: 48px; color: #5cb85c;"></i><br><br><strong>Success!</strong><br><br>The accountability plan has been received.</div>',
                                className: 'text-center',
                                callback: function() {
                                    // Redirect to approvals page if coming from approvals, otherwise to accountability list
                                    if ($scope.fromApprovals) {
                                        $state.go('approvals-training');
                                    } else {
                                        $state.go('accountability-plan-list');
                                    }
                                }
                            });
                        } else {
                            bootbox.alert('<i class="fa fa-exclamation-triangle"></i> ' + response.data.message);
                        }
                    }, function(error) {
                        console.error('Error receiving accountability:', error);
                        bootbox.alert('<i class="fa fa-exclamation-triangle"></i> Failed to receive accountability plan. Please try again.');
                    });
                }
            }
        });
    };
    
    // Return accountability for revision - reverts status to DR (Draft)
    $scope.revertAccountability = function() {
        if(!$scope.accountability || !$scope.accountability.id) {
            bootbox.alert('<i class="fa fa-exclamation-triangle"></i> No accountability plan selected.');
            return;
        }
        
        bootbox.prompt({
            title: '<i class="fa fa-undo"></i> Revert to Draft',
            message: 'Please provide a reason for reverting this accountability plan:',
            inputType: 'textarea',
            buttons: {
                confirm: { label: 'Revert', className: 'btn-danger' },
                cancel: { label: 'Cancel', className: 'btn-default' }
            },
            callback: function(remarks) {
                if(remarks && remarks.trim() !== '') {
                    var data = {
                        accountabilityId: $scope.accountability.id,
                        newStatus: 'DR',
                        updateAccStatus: false,
                        newAccStatus: '',
                        drRemarks: remarks.trim(),
                        drRevertedRemarks: remarks.trim(),
                        updatedBy: authService.authentication.userAccount
                    };
                    
                    adminFactory.updateDRstatus(data).then(function(response) {
                        if(response.data.status === 'success') {
                            // Refresh notifications
                            $rootScope.$broadcast('refreshAccountabilityNotifications');
                            // Redirect to approvals page if coming from approvals, otherwise to accountability list
                            if ($scope.fromApprovals) {
                                $state.go('approvals-training');
                            } else {
                                $state.go('accountability-plan-list');
                            }
                        } else {
                            bootbox.alert('<i class="fa fa-exclamation-triangle"></i> ' + response.data.message);
                        }
                    }, function(error) {
                        console.error('Error reverting accountability:', error);
                        bootbox.alert('<i class="fa fa-exclamation-triangle"></i> Failed to revert accountability plan. Please try again.');
                    });
                }
            }
        });
    };
    
    // View Accountability Assessment
    $scope.viewAccountabilityAssessment = function() {
        $scope.showAssessment = true;
        $timeout(function() {
            $location.hash('assessmentSection');
            $anchorScroll();
        }, 100);
    };
    
    // Print Accountability Assessment
    $scope.printAssessment = function() {
        document.body.classList.add('print-assessment');
        window.print();
        setTimeout(function() {
            document.body.classList.remove('print-assessment');
        }, 100);
    };
    
    // Save Accountability As Draft
    $scope.saveAccountabilityAsDraft = function() {
        if (!$scope.accountability || !$scope.accountability.id) {
            bootbox.alert('<i class="fa fa-exclamation-triangle"></i> No accountability plan selected.');
            return;
        }

        bootbox.confirm({
            message: ' Are you sure you want to save the changes you made?',
            buttons: {
                confirm: { label: 'Yes, Save', className: 'btn-info' },
                cancel: { label: 'Cancel', className: 'btn-default' }
            },
            callback: function(result) {
                if (result) {
                    var loadingDialog = bootbox.dialog({
                        message: '<div style="text-align: center;"><i class="fa fa-spinner fa-spin" style="font-size: 24px;"></i><br><br>Saving as draft...</div>',
                        closeButton: false
                    });

                    var data = {
                        accountabilityId: $scope.accountability.id,
                        desired_result: $scope.accountability.desired_result,
                        desired_result_remarks: $scope.accountability.desired_result_remarks,
                        guidelines: $scope.accountability.guidelines,
                        guideline_remarks: $scope.accountability.guideline_remarks,
                        resources: $scope.accountability.resources,
                        resources_remarks: $scope.accountability.resources_remarks,
                        accountability: $scope.accountability.accountability,
                        accountability_remarks: $scope.accountability.accountability_remarks,
                        consequence: $scope.accountability.consequence,
                        consequence_remarks: $scope.accountability.consequence_remarks,
                        negative: $scope.accountability.negative,
                        negative_remarks: $scope.accountability.negative_remarks,
                        overall_comments: $scope.accountability.overall_comments,
                        status: 'DR',
                        updatedBy: authService.authentication.userAccount
                    };

                    adminFactory.updateAccountabilityAssessment(data).then(function(response) {
                        loadingDialog.modal('hide');
                        
                        if (response.data.status === 'success') {
                            bootbox.alert({
                                message: '<div style="text-align: center;"><i class="fa fa-check-circle" style="font-size: 48px; color: #f0ad4e;"></i><br><br><strong>Success!</strong><br><br>Update has been saved.</div>',
                                className: 'text-center',
                                callback: function() {
                                    $scope.loadAccountabilityDetails();
                                }
                            });
                        } else {
                            bootbox.alert('<i class="fa fa-exclamation-triangle"></i> ' + response.data.message);
                        }
                    }).catch(function(error) {
                        loadingDialog.modal('hide');
                        console.error('Error saving accountability assessment as draft:', error);
                        bootbox.alert('<i class="fa fa-exclamation-triangle"></i> Failed to save accountability assessment as draft. Please try again.');
                    });
                }
            }
        });
    };
    
    // Approve Assessment
    $scope.approveAssessment = function() {
        if (!$scope.accountability || !$scope.accountability.id) {
            bootbox.alert('<i class="fa fa-exclamation-triangle"></i> No accountability plan selected.');
            return;
        }

        bootbox.confirm({
            message: '<</i> Are you sure you want to approve this accountability assessment?',
            buttons: {
                confirm: { label: '<i class="fa fa-thumbs-up"></i> Yes, Approve', className: 'btn-success' },
                cancel: { label: 'Cancel', className: 'btn-default' }
            },
            callback: function(result) {
                if (result) {
                    var loadingDialog = bootbox.dialog({
                        message: '<div style="text-align: center;"><i class="fa fa-spinner fa-spin" style="font-size: 24px;"></i><br><br>Approving assessment...</div>',
                        closeButton: false
                    });

                    var data = {
                        accountabilityId: $scope.accountability.id,
                        desired_result: $scope.accountability.desired_result,
                        desired_result_remarks: $scope.accountability.desired_result_remarks,
                        guidelines: $scope.accountability.guidelines,
                        guideline_remarks: $scope.accountability.guideline_remarks,
                        resources: $scope.accountability.resources,
                        resources_remarks: $scope.accountability.resources_remarks,
                        accountability: $scope.accountability.accountability,
                        accountability_remarks: $scope.accountability.accountability_remarks,
                        consequence: $scope.accountability.consequence,
                        consequence_remarks: $scope.accountability.consequence_remarks,
                        negative: $scope.accountability.negative,
                        negative_remarks: $scope.accountability.negative_remarks,
                        overall_comments: $scope.accountability.overall_comments,
                        status: 'FR',
                        updatedBy: authService.authentication.userAccount
                    };

                    adminFactory.updateAccountabilityAssessment(data).then(function(response) {
                        loadingDialog.modal('hide');
                        
                        if (response.data.status === 'success') {
                            bootbox.alert({
                                message: '<div style="text-align: center;"><i class="fa fa-check-circle" style="font-size: 48px; color: #5cb85c;"></i><br><br><strong>Success!</strong><br><br>Assessment approved successfully.</div>',
                                className: 'text-center',
                                callback: function() {
                                    if ($scope.fromApprovals) {
                                        $state.go('approvals-training');
                                    } else {
                                        $state.go('accountability-plan-list');
                                    }
                                }
                            });
                        } else {
                            bootbox.alert('<i class="fa fa-exclamation-triangle"></i> ' + response.data.message);
                        }
                    }).catch(function(error) {
                        loadingDialog.modal('hide');
                        console.error('Error approving assessment:', error);
                        bootbox.alert('<i class="fa fa-exclamation-triangle"></i> Failed to approve assessment. Please try again.');
                    });
                }
            }
        });
    };
    
    // Receive Assessment
    $scope.receiveAssessment = function() {
        if (!$scope.accountability || !$scope.accountability.id) {
            bootbox.alert('<i class="fa fa-exclamation-triangle"></i> No accountability plan selected.');
            return;
        }

        bootbox.confirm({
            message: '<i class="fa fa-question-circle"></i> Are you sure you want to receive this accountability assessment?',
            buttons: {
                confirm: { label: '<i class="fa fa-inbox"></i> Yes, Receive', className: 'btn-success' },
                cancel: { label: 'Cancel', className: 'btn-default' }
            },
            callback: function(result) {
                if (result) {
                    var loadingDialog = bootbox.dialog({
                        message: '<div style="text-align: center;"><i class="fa fa-spinner fa-spin" style="font-size: 24px;"></i><br><br>Receiving assessment...</div>',
                        closeButton: false
                    });

                    var data = {
                        accountabilityId: $scope.accountability.id,
                        desired_result: $scope.accountability.desired_result,
                        desired_result_remarks: $scope.accountability.desired_result_remarks,
                        guidelines: $scope.accountability.guidelines,
                        guideline_remarks: $scope.accountability.guideline_remarks,
                        resources: $scope.accountability.resources,
                        resources_remarks: $scope.accountability.resources_remarks,
                        accountability: $scope.accountability.accountability,
                        accountability_remarks: $scope.accountability.accountability_remarks,
                        consequence: $scope.accountability.consequence,
                        consequence_remarks: $scope.accountability.consequence_remarks,
                        negative: $scope.accountability.negative,
                        negative_remarks: $scope.accountability.negative_remarks,
                        overall_comments: $scope.accountability.overall_comments,
                        status: 'X',
                        updatedBy: authService.authentication.userAccount
                    };

                    adminFactory.updateAccountabilityAssessment(data).then(function(response) {
                        loadingDialog.modal('hide');
                        
                        if (response.data.status === 'success') {
                            bootbox.alert({
                                message: '<div style="text-align: center;"><i class="fa fa-check-circle" style="font-size: 48px; color: #5cb85c;"></i><br><br><strong>Success!</strong><br><br>Assessment received successfully.</div>',
                                className: 'text-center',
                                callback: function() {
                                    if ($scope.fromApprovals) {
                                        $state.go('approvals-training');
                                    } else {
                                        $state.go('accountability-plan-list');
                                    }
                                }
                            });
                        } else {
                            bootbox.alert('<i class="fa fa-exclamation-triangle"></i> ' + response.data.message);
                        }
                    }).catch(function(error) {
                        loadingDialog.modal('hide');
                        console.error('Error receiving assessment:', error);
                        bootbox.alert('<i class="fa fa-exclamation-triangle"></i> Failed to receive assessment. Please try again.');
                    });
                }
            }
        });
    };
    
    // Revert Assessment Approval
    $scope.revertAssessmentApproval = function() {
        if (!$scope.accountability || !$scope.accountability.id) {
            bootbox.alert('<i class="fa fa-exclamation-triangle"></i> No accountability plan selected.');
            return;
        }

        // Determine the revert target based on current acc_status
        var accStatus = $scope.accountability.acc_status ? $scope.accountability.acc_status.toUpperCase() : '';
        var revertStatus = '';
        var revertMessage = '';
        
        if (accStatus === 'FA') {
            // FA → FE (For Approval → For Evaluation)
            revertStatus = 'FE';
            revertMessage = 'Revert to For Evaluation';
        } else if (accStatus === 'FE') {
            // FE → DR (For Evaluation → Draft)
            revertStatus = 'DR';
            revertMessage = 'Revert to Draft';
        } else {
            // Default: revert to DR
            revertStatus = 'DR';
            revertMessage = 'Revert Assessment';
        }

        bootbox.prompt({
            title: '<i class="fa fa-undo"></i> ' + revertMessage,
            message: 'Please provide a reason for reverting this assessment:',
            inputType: 'textarea',
            buttons: {
                confirm: { label: 'Revert', className: 'btn-danger' },
                cancel: { label: 'Cancel', className: 'btn-default' }
            },
            callback: function(remarks) {
                if (remarks && remarks.trim() !== '') {
                    var loadingDialog = bootbox.dialog({
                        message: '<div style="text-align: center;"><i class="fa fa-spinner fa-spin" style="font-size: 24px;"></i><br><br>Reverting assessment...</div>',
                        closeButton: false
                    });

                    var data = {
                        accountabilityId: $scope.accountability.id,
                        desired_result: $scope.accountability.desired_result,
                        desired_result_remarks: $scope.accountability.desired_result_remarks,
                        guidelines: $scope.accountability.guidelines,
                        guideline_remarks: $scope.accountability.guideline_remarks,
                        resources: $scope.accountability.resources,
                        resources_remarks: $scope.accountability.resources_remarks,
                        accountability: $scope.accountability.accountability,
                        accountability_remarks: $scope.accountability.accountability_remarks,
                        consequence: $scope.accountability.consequence,
                        consequence_remarks: $scope.accountability.consequence_remarks,
                        negative: $scope.accountability.negative,
                        negative_remarks: $scope.accountability.negative_remarks,
                        overall_comments: $scope.accountability.overall_comments,
                        status: revertStatus,
                        acc_reverted_remarks: remarks,
                        acc_reverted_by: authService.authentication.userAccount
                    };

                    adminFactory.updateAccountabilityAssessment(data).then(function(response) {
                        loadingDialog.modal('hide');
                        
                        if (response.data.status === 'success') {
                            var successMessage = revertStatus === 'FE' ? 'Reverted to For Evaluation.' : 'Reverted to Draft.';
                            bootbox.alert({
                                message: '<div style="text-align: center;"><i class="fa fa-check-circle" style="font-size: 48px; color: #f0ad4e;"></i><br><br><strong>Success!</strong><br><br>' + successMessage + '</div>',
                                className: 'text-center',
                                callback: function() {
                                    if ($scope.fromApprovals) {
                                        $state.go('approvals-training');
                                    } else {
                                        $state.go('accountability-plan-list');
                                    }
                                }
                            });
                        } else {
                            bootbox.alert('<i class="fa fa-exclamation-triangle"></i> ' + response.data.message);
                        }
                    }).catch(function(error) {
                        loadingDialog.modal('hide');
                        console.error('Error reverting assessment:', error);
                        bootbox.alert('<i class="fa fa-exclamation-triangle"></i> Failed to revert assessment. Please try again.');
                    });
                }
            }
        });
    };
    
    // Update Assessment Data (without changing status)
    $scope.updateAssessmentData = function() {
        if (!$scope.accountability || !$scope.accountability.id) {
            bootbox.alert('<i class="fa fa-exclamation-triangle"></i> No accountability plan selected.');
            return;
        }

        bootbox.confirm({
            message: '<i class="fa fa-question-circle"></i> Are you sure you want to update this assessment data?',
            buttons: {
                confirm: { label: '<i class="fa fa-refresh"></i> Yes, Update', className: 'btn-info' },
                cancel: { label: 'Cancel', className: 'btn-default' }
            },
            callback: function(result) {
                if (result) {
                    var loadingDialog = bootbox.dialog({
                        message: '<div style="text-align: center;"><i class="fa fa-spinner fa-spin" style="font-size: 24px;"></i><br><br>Updating data...</div>',
                        closeButton: false
                    });

                    var data = {
                        accountabilityId: $scope.accountability.id,
                        desired_result: $scope.accountability.desired_result,
                        desired_result_remarks: $scope.accountability.desired_result_remarks,
                        guidelines: $scope.accountability.guidelines,
                        guideline_remarks: $scope.accountability.guideline_remarks,
                        resources: $scope.accountability.resources,
                        resources_remarks: $scope.accountability.resources_remarks,
                        accountability: $scope.accountability.accountability,
                        accountability_remarks: $scope.accountability.accountability_remarks,
                        consequence: $scope.accountability.consequence,
                        consequence_remarks: $scope.accountability.consequence_remarks,
                        negative: $scope.accountability.negative,
                        negative_remarks: $scope.accountability.negative_remarks,
                        overall_comments: $scope.accountability.overall_comments,
                        status: $scope.accountability.acc_status,
                        updatedBy: authService.authentication.userAccount
                    };

                    adminFactory.updateAccountabilityAssessment(data).then(function(response) {
                        loadingDialog.modal('hide');
                        
                        if (response.data.status === 'success') {
                            bootbox.alert({
                                message: '<div style="text-align: center;"><i class="fa fa-check-circle" style="font-size: 48px; color: #5cb85c;"></i><br><br><strong>Success!</strong><br><br>Assessment data updated successfully.</div>',
                                className: 'text-center',
                                callback: function() {
                                    $scope.loadAccountabilityDetails();
                                }
                            });
                        } else {
                            bootbox.alert('<i class="fa fa-exclamation-triangle"></i> ' + response.data.message);
                        }
                    }).catch(function(error) {
                        loadingDialog.modal('hide');
                        console.error('Error updating assessment data:', error);
                        bootbox.alert('<i class="fa fa-exclamation-triangle"></i> Failed to update assessment data. Please try again.');
                    });
                }
            }
        });
    };
    
    // Revert Assessment to Draft
    $scope.revertAssessmentToDraft = function() {
        if (!$scope.accountability || !$scope.accountability.id) {
            bootbox.alert('<i class="fa fa-exclamation-triangle"></i> No accountability plan selected.');
            return;
        }

        bootbox.prompt({
            title: '<i class="fa fa-undo"></i> Revert to Draft',
            message: 'Please provide a reason for reverting this assessment:',
            inputType: 'textarea',
            buttons: {
                confirm: { label: 'Revert', className: 'btn-danger' },
                cancel: { label: 'Cancel', className: 'btn-default' }
            },
            callback: function(remarks) {
                if (remarks && remarks.trim() !== '') {
                    var loadingDialog = bootbox.dialog({
                        message: '<div style="text-align: center;"><i class="fa fa-spinner fa-spin" style="font-size: 24px;"></i><br><br>Reverting to draft...</div>',
                        closeButton: false
                    });

                    var data = {
                        accountabilityId: $scope.accountability.id,
                        desired_result: $scope.accountability.desired_result,
                        desired_result_remarks: $scope.accountability.desired_result_remarks,
                        guidelines: $scope.accountability.guidelines,
                        guideline_remarks: $scope.accountability.guideline_remarks,
                        resources: $scope.accountability.resources,
                        resources_remarks: $scope.accountability.resources_remarks,
                        accountability: $scope.accountability.accountability,
                        accountability_remarks: $scope.accountability.accountability_remarks,
                        consequence: $scope.accountability.consequence,
                        consequence_remarks: $scope.accountability.consequence_remarks,
                        negative: $scope.accountability.negative,
                        negative_remarks: $scope.accountability.negative_remarks,
                        overall_comments: $scope.accountability.overall_comments,
                        status: 'DR',
                        acc_reverted_remarks: remarks,
                        acc_reverted_by: authService.authentication.userAccount
                    };

                    adminFactory.updateAccountabilityAssessment(data).then(function(response) {
                        loadingDialog.modal('hide');
                        
                        if (response.data.status === 'success') {
                            bootbox.alert({
                                message: '<div style="text-align: center;"><i class="fa fa-check-circle" style="font-size: 48px; color: #f0ad4e;"></i><br><br><strong>Success!</strong><br><br>Reverted to draft.</div>',
                                className: 'text-center',
                                callback: function() {
                                    if ($scope.fromApprovals) {
                                        $state.go('approvals-training');
                                    } else {
                                        $state.go('accountability-plan-list');
                                    }
                                }
                            });
                        } else {
                            bootbox.alert('<i class="fa fa-exclamation-triangle"></i> ' + response.data.message);
                        }
                    }).catch(function(error) {
                        loadingDialog.modal('hide');
                        console.error('Error reverting assessment:', error);
                        bootbox.alert('<i class="fa fa-exclamation-triangle"></i> Failed to revert assessment. Please try again.');
                    });
                }
            }
        });
    };
    
    // Submit Assessment for Approval
    $scope.submitAssessmentForApproval = function() {
        if (!$scope.accountability || !$scope.accountability.id) {
            bootbox.alert('<i class="fa fa-exclamation-triangle"></i> No accountability plan selected.');
            return;
        }

        // Validate all required assessment answer fields (comments/remarks only)
        var missingFields = [];
        
        if (!$scope.accountability.desired_result_remarks || $scope.accountability.desired_result_remarks.trim() === '') {
            missingFields.push('Desired Result Comments');
        }
        if (!$scope.accountability.guideline_remarks || $scope.accountability.guideline_remarks.trim() === '') {
            missingFields.push('Guidelines Comments');
        }
        if (!$scope.accountability.resources_remarks || $scope.accountability.resources_remarks.trim() === '') {
            missingFields.push('Resources Comments');
        }
        if (!$scope.accountability.accountability_remarks || $scope.accountability.accountability_remarks.trim() === '') {
            missingFields.push('Accountability Comments');
        }
        if (!$scope.accountability.consequence_remarks || $scope.accountability.consequence_remarks.trim() === '') {
            missingFields.push('Consequence Comments');
        }
        if (!$scope.accountability.negative_remarks || $scope.accountability.negative_remarks.trim() === '') {
            missingFields.push('Negative Impact Comments');
        }
        if (!$scope.accountability.overall_comments || $scope.accountability.overall_comments.trim() === '') {
            missingFields.push('Overall Comments');
        }
        
        // If there are missing fields, show error message
        if (missingFields.length > 0) {
            var errorMessage = '<div style="text-align: left;"><strong>Please fill in all required answer fields:</strong><ul style="margin-top: 10px;">';
            for (var i = 0; i < missingFields.length; i++) {
                errorMessage += '<li>' + missingFields[i] + '</li>';
            }
            errorMessage += '</ul></div>';
            
            bootbox.alert({
                message: errorMessage,
                className: 'text-left'
            });
            return;
        }

        bootbox.confirm({
            message: '<i class="fa fa-question-circle"></i> Are you sure you want to submit this accountability assessment for approval?',
            buttons: {
                confirm: { label: '<i class="fa fa-check-circle"></i> Yes, Submit for Approval', className: 'btn-success' },
                cancel: { label: 'Cancel', className: 'btn-default' }
            },
            callback: function(result) {
                if (result) {
                    var loadingDialog = bootbox.dialog({
                        message: '<div style="text-align: center;"><i class="fa fa-spinner fa-spin" style="font-size: 24px;"></i><br><br>Submitting for approval...</div>',
                        closeButton: false
                    });

                    var data = {
                        accountabilityId: $scope.accountability.id,
                        desired_result: $scope.accountability.desired_result,
                        desired_result_remarks: $scope.accountability.desired_result_remarks,
                        guidelines: $scope.accountability.guidelines,
                        guideline_remarks: $scope.accountability.guideline_remarks,
                        resources: $scope.accountability.resources,
                        resources_remarks: $scope.accountability.resources_remarks,
                        accountability: $scope.accountability.accountability,
                        accountability_remarks: $scope.accountability.accountability_remarks,
                        consequence: $scope.accountability.consequence,
                        consequence_remarks: $scope.accountability.consequence_remarks,
                        negative: $scope.accountability.negative,
                        negative_remarks: $scope.accountability.negative_remarks,
                        overall_comments: $scope.accountability.overall_comments,
                        status: 'FA',
                        updatedBy: authService.authentication.userAccount
                    };

                    adminFactory.updateAccountabilityAssessment(data).then(function(response) {
                        loadingDialog.modal('hide');
                        
                        if (response.data.status === 'success') {
                            bootbox.alert({
                                message: '<div style="text-align: center;"><i class="fa fa-check-circle" style="font-size: 48px; color: #5cb85c;"></i><br><br><strong>Success!</strong><br><br>Assessment submitted for approval successfully.</div>',
                                className: 'text-center',
                                callback: function() {
                                    $state.go('accountability-plan-list');
                                }
                            });
                        } else {
                            bootbox.alert('<i class="fa fa-exclamation-triangle"></i> ' + response.data.message);
                        }
                    }).catch(function(error) {
                        loadingDialog.modal('hide');
                        console.error('Error submitting assessment for approval:', error);
                        bootbox.alert('<i class="fa fa-exclamation-triangle"></i> Failed to submit assessment for approval. Please try again.');
                    });
                }
            }
        });
    };
    
    // Save Accountability Assessment
    $scope.saveAccountabilityAssessment = function() {
        if (!$scope.accountability || !$scope.accountability.id) {
            bootbox.alert('<i class="fa fa-exclamation-triangle"></i> No accountability plan selected.');
            return;
        }

        // Validate all required YES/NO answer fields
        var missingFields = [];
        
        if (!$scope.accountability.desired_result || $scope.accountability.desired_result.trim() === '') {
            missingFields.push('Desired Result');
        }
        if (!$scope.accountability.guidelines || $scope.accountability.guidelines.trim() === '') {
            missingFields.push('Guidelines');
        }
        if (!$scope.accountability.resources || $scope.accountability.resources.trim() === '') {
            missingFields.push('Resources');
        }
        if (!$scope.accountability.accountability || $scope.accountability.accountability.trim() === '') {
            missingFields.push('Accountability');
        }
        if (!$scope.accountability.consequence || $scope.accountability.consequence.trim() === '') {
            missingFields.push('Consequence - Positive ');
        }
        if (!$scope.accountability.negative || $scope.accountability.negative.trim() === '') {
            missingFields.push('Consequence - Negative ');
        }
        
        // If there are missing fields, show error message
        if (missingFields.length > 0) {
            var errorMessage = '<div style="text-align: left;"><strong>Please answer all required questions:</strong><ul style="margin-top: 10px;">';
            for (var i = 0; i < missingFields.length; i++) {
                errorMessage += '<li>' + missingFields[i] + '</li>';
            }
            errorMessage += '</ul></div>';
            
            bootbox.alert({
                message: errorMessage,
                className: 'text-left'
            });
            return;
        }

        bootbox.confirm({
            message: ' Are you sure you want to submit this accountability assessment for evaluation?',
            buttons: {
                confirm: { label: '<i class="fa fa-paper-plane"></i> Yes, Submit', className: 'btn-success' },
                cancel: { label: 'Cancel', className: 'btn-default' }
            },
            callback: function(result) {
                if (result) {
                    var loadingDialog = bootbox.dialog({
                        message: '<div style="text-align: center;"><i class="fa fa-spinner fa-spin" style="font-size: 24px;"></i><br><br>Submitting for evaluation...</div>',
                        closeButton: false
                    });

                    var data = {
                        accountabilityId: $scope.accountability.id,
                        desired_result: $scope.accountability.desired_result,
                        desired_result_remarks: $scope.accountability.desired_result_remarks,
                        guidelines: $scope.accountability.guidelines,
                        guideline_remarks: $scope.accountability.guideline_remarks,
                        resources: $scope.accountability.resources,
                        resources_remarks: $scope.accountability.resources_remarks,
                        accountability: $scope.accountability.accountability,
                        accountability_remarks: $scope.accountability.accountability_remarks,
                        consequence: $scope.accountability.consequence,
                        consequence_remarks: $scope.accountability.consequence_remarks,
                        negative: $scope.accountability.negative,
                        negative_remarks: $scope.accountability.negative_remarks,
                        overall_comments: $scope.accountability.overall_comments,
                        status: 'FE',
                        updatedBy: authService.authentication.userAccount
                    };

                    adminFactory.updateAccountabilityAssessment(data).then(function(response) {
                        loadingDialog.modal('hide');
                        
                        if (response.data.status === 'success') {
                            bootbox.alert({
                                message: '<div style="text-align: center;"><i class="fa fa-check-circle" style="font-size: 48px; color: #5cb85c;"></i><br><br><strong>Success!</strong><br><br>Assessment submitted for evaluation successfully.</div>',
                                className: 'text-center',
                                callback: function() {
                                    $state.go('accountability-plan-list');
                                }
                            });
                        } else {
                            bootbox.alert('<i class="fa fa-exclamation-triangle"></i> ' + response.data.message);
                        }
                    }).catch(function(error) {
                        loadingDialog.modal('hide');
                        console.error('Error submitting accountability assessment:', error);
                        bootbox.alert('<i class="fa fa-exclamation-triangle"></i> Failed to submit accountability assessment. Please try again.');
                    });
                }
            }
        });
    };
    
    // Print accountability form
    $scope.printAccountability = function() {
        document.body.classList.add('print-accountability');
        window.print();
        setTimeout(function() {
            document.body.classList.remove('print-accountability');
        }, 100);
    };
    
    // Initialize
    $scope.loadAccountabilityDetails();
}]);

// Training Accountability List Controller
app.controller('trainingAccountabilityListController', ['$scope', '$state', 'adminFactory', 'authService',
    function($scope, $state, adminFactory, authService) {
    
    console.log('trainingAccountabilityListController loaded');
    
    // Initialize scope variables
    $scope.myAccountabilityRecords = [];
    $scope.personnelAccountabilityRecords = [];
    $scope.myEffectivenessRecords = [];
    $scope.authentication = authService.authentication;
    $scope.activeTab = 'myAccountability';
    $scope.myAccountabilityCount = 0;
    $scope.personnelAccountabilityCount = 0;
    $scope.myEffectivenessCount = 0;
    $scope.forEvaluationCount = 0;
    
    // Search and filter models
    $scope.searchMyAccountability = '';
    $scope.searchPersonnelAccountability = '';
    $scope.searchMyEffectiveness = '';
    $scope.myAccountabilityStatusFilter = '';
    $scope.personnelAccountabilityStatusFilter = '';
    $scope.myEffectivenessStatusFilter = '';
    
    // Initialize
    $scope.init = function() {
        console.log('Training Accountability List Controller initialized');
        console.log('Current user:', $scope.authentication.userAccount);
        $scope.loadAccountabilityCounts();
        $scope.loadMyAccountability();
        $scope.loadMyEffectiveness();
        
        // Load personnel accountability if user is a head
        if ($scope.authentication.isDivisionHead || $scope.authentication.isSectionHead || $scope.authentication.isDepartmentHead) {
            $scope.loadPersonnelAccountability();
        }
    };
    
    // Set active tab
    $scope.setActiveTab = function(tab, event) {
        if (event) {
            event.preventDefault();
        }
        $scope.activeTab = tab;
        console.log('Active tab changed to:', tab);
    };
    
    // Load accountability counts from API
    $scope.loadAccountabilityCounts = function() {
        if($scope.authentication.isAuth && $scope.authentication.userAccount) {
            adminFactory.getAccountabilityNotificationCounts($scope.authentication.userAccount).then(function(response) {
                if(response.data && response.data.status === 'success') {
                    $scope.myAccountabilityCount = response.data.my_accountability_count;
                    $scope.personnelAccountabilityCount = response.data.my_personnel_accountability_count;
                    console.log('Accountability counts loaded:', response.data);
                } else {
                    $scope.myAccountabilityCount = 0;
                    $scope.personnelAccountabilityCount = 0;
                }
            }).catch(function(error) {
                console.error('Error loading accountability counts:', error);
                $scope.myAccountabilityCount = 0;
                $scope.personnelAccountabilityCount = 0;
            });
        }
    };
    
    // Load my accountability records
    $scope.loadMyAccountability = function() {
        console.log('Loading my accountability records...');
        
        adminFactory.getMyAccountability($scope.authentication.userAccount)
            .then(function(response) {
                if (response.data && !response.data.error) {
                    $scope.myAccountabilityRecords = response.data;
                    console.log('My accountability records loaded:', $scope.myAccountabilityRecords);
                } else {
                    $scope.myAccountabilityRecords = [];
                    console.error('Error loading accountability records:', response.data ? response.data.error : 'Unknown error');
                }
            }, function(error) {
                console.error('Error loading accountability records:', error);
                $scope.myAccountabilityRecords = [];
            });
    };
    
    // Load personnel accountability records
    $scope.loadPersonnelAccountability = function() {
        console.log('Loading personnel accountability records...');
        
        adminFactory.getPersonnelAccountability($scope.authentication.userAccount)
            .then(function(response) {
                if (response.data && !response.data.error) {
                    $scope.personnelAccountabilityRecords = response.data;
                    console.log('Personnel accountability records loaded:', $scope.personnelAccountabilityRecords);
                } else {
                    $scope.personnelAccountabilityRecords = [];
                    console.error('Error loading personnel accountability records:', response.data ? response.data.error : 'Unknown error');
                }
            }, function(error) {
                console.error('Error loading personnel accountability records:', error);
                $scope.personnelAccountabilityRecords = [];
            });
    };
    
    // Load my effectiveness records
    $scope.loadMyEffectiveness = function() {
        console.log('Loading my effectiveness records...');
        
        adminFactory.getMyEffectiveness($scope.authentication.userAccount)
            .then(function(response) {
                if (response.data && !response.data.error) {
                    $scope.myEffectivenessRecords = response.data;
                    $scope.myEffectivenessCount = response.data.length;
                    console.log('My effectiveness records loaded:', $scope.myEffectivenessRecords);
                    // Debug: Check status field
                    if ($scope.myEffectivenessRecords.length > 0) {
                        console.log('First record status:', $scope.myEffectivenessRecords[0].status);
                        console.log('Status type:', typeof $scope.myEffectivenessRecords[0].status);
                    }
                } else {
                    $scope.myEffectivenessRecords = [];
                    $scope.myEffectivenessCount = 0;
                    console.error('Error loading effectiveness records:', response.data ? response.data.error : 'Unknown error');
                }
            }, function(error) {
                console.error('Error loading effectiveness records:', error);
                $scope.myEffectivenessRecords = [];
                $scope.myEffectivenessCount = 0;
            });
    };
    
    // View accountability details
    $scope.viewAccountability = function(accountabilityId) {
        console.log('Viewing accountability:', accountabilityId);
        // Navigate to accountability form page
        $state.go('accountability-plan-form', { accountabilityId: accountabilityId, mode: 'view' });
    };
    
    // Fill accountability form
    $scope.fillAccountability = function(accountabilityId) {
        console.log('Filling accountability:', accountabilityId);
        // Navigate to accountability form page
        $state.go('accountability-plan-form', { accountabilityId: accountabilityId, mode: 'edit' });
    };
    
    // Review personnel accountability
    $scope.reviewAccountability = function(accountabilityId) {
        console.log('Reviewing accountability:', accountabilityId);
        // Navigate to accountability form page for review
        $state.go('accountability-plan-form', { accountabilityId: accountabilityId, mode: 'review' });
    };
    
    // Check if action is needed for My Accountability
    $scope.needsMyAction = function(record) {
        if (!record) return false;
        
        var drStatus = record.dr_status ? record.dr_status.toUpperCase() : '';
        var accStatus = record.acc_status ? record.acc_status.toUpperCase() : '';
        
        // Action needed if:
        // 1. dr_status = 'FD' (need to agree/fill accountability)
        // 2. dr_status = 'X' AND acc_status IN ('D', 'DR') (need to fill assessment)
        return drStatus === 'FD' || (drStatus === 'X' && (accStatus === 'D' || accStatus === 'DR'));
    };
    
    // Check if action is needed for Personnel Accountability
    $scope.needsPersonnelAction = function(record) {
        if (!record) return false;
        
        var drStatus = record.dr_status ? record.dr_status.toUpperCase() : '';
        var accStatus = record.acc_status ? record.acc_status.toUpperCase() : '';
        
        // Action needed if:
        // 1. dr_status IN ('D', 'DR') (need to review/approve)
        // 2. acc_status = 'FE' (need to evaluate)
        return (drStatus === 'D' || drStatus === 'DR') || accStatus === 'FE';
    };
    
    // Get button text based on whether action is needed
    $scope.getActionButtonText = function(record, isMyAccountability) {
        if (isMyAccountability) {
            return $scope.needsMyAction(record) ? 'Take Action' : 'View';
        } else {
            return $scope.needsPersonnelAction(record) ? 'Take Action' : 'View';
        }
    };
    
    // Get button class based on whether action is needed
    $scope.getActionButtonClass = function(record, isMyAccountability) {
        if (isMyAccountability) {
            return $scope.needsMyAction(record) ? 'btn-warning' : 'btn-primary';
        } else {
            return $scope.needsPersonnelAction(record) ? 'btn-warning' : 'btn-primary';
        }
    };
    
    // Get status class for label styling
    $scope.getStatusClass = function(status) {
        if (!status) return 'label-default';
        
        switch(status.toLowerCase()) {
            case 'pending':
                return 'label-warning';
            case 'submitted':
                return 'label-info';
            case 'approved':
                return 'label-success';
            case 'rejected':
                return 'label-danger';
            default:
                return 'label-default';
        }
    };
    
    // Get status display text
    $scope.getStatusDisplayText = function(status) {
        if (!status) return 'Unknown';
        
        switch(status.toLowerCase()) {
            case 'pending':
                return 'Pending';
            case 'submitted':
                return 'Submitted';
            case 'approved':
                return 'Approved';
            case 'rejected':
                return 'Rejected';
            default:
                return status;
        }
    };
    
    // Format schedule dates for display (e.g., "January 5,6,7 & March 9,10")
    $scope.formatScheduleDates = function(dateString) {
        if (!dateString) {
            return 'No dates';
        }
        
        var monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                          'July', 'August', 'September', 'October', 'November', 'December'];
        
        var dates = dateString.split(',').map(function(d) {
            return d.trim();
        }).filter(function(d) {
            return d.length > 0;
        });
        
        if (dates.length === 0) {
            return 'No dates';
        }
        
        // Group dates by month
        var monthMap = {};
        dates.forEach(function(dateStr) {
            var dateObj = new Date(dateStr);
            if (isNaN(dateObj.getTime())) return;
            var m = dateObj.getMonth();
            var day = dateObj.getDate();
            monthMap[m] = monthMap[m] || [];
            if (monthMap[m].indexOf(day) === -1) {
                monthMap[m].push(day);
            }
        });
        
        var months = Object.keys(monthMap).map(function(k) { return parseInt(k, 10); });
        if (months.length === 0) return 'No dates';
        
        months.sort(function(a, b) { return a - b; });
        
        var parts = months.map(function(m) {
            var days = monthMap[m];
            days.sort(function(a, b) { return a - b; });
            return monthNames[m] + ' ' + days.join(',');
        });
        
        return parts.join(' & ');
    };
    
    // Get effectiveness status class
    $scope.getEffectivenessStatusClass = function(status) {
        if (!status) return 'label-default';
        
        switch(status.toUpperCase()) {
            case 'D':
                return 'label-default'; // Gray for Pending
            case 'DR':
                return 'label-default'; // Gray for Draft
            case 'S':
                return 'label-info'; // Blue for Submitted
            case 'R':
                return 'label-success'; // Green for Received
            default:
                return 'label-default';
        }
    };
    
    // Get effectiveness status text
    $scope.getEffectivenessStatusText = function(status) {
        if (!status) return 'Pending';
        
        switch(status.toUpperCase()) {
            case 'D':
                return 'Pending';
            case 'DR':
                return 'Draft';
            case 'S':
                return 'Submitted';
            case 'R':
                return 'Received';
            default:
                return status;
        }
    };
    
    // View effectiveness details
    $scope.viewEffectiveness = function(effectivenessId) {
        console.log('Viewing effectiveness:', effectivenessId);
        // TODO: Navigate to effectiveness form page when created
        // $state.go('effectiveness-form', { effectivenessId: effectivenessId });
        bootbox.alert('Effectiveness form will be implemented soon.');
    };
    
    // Get DR Status class for label styling
    $scope.getDRStatusClass = function(status) {
        if (!status) return 'label-default';
        
        switch(status.toUpperCase()) {
            case 'D':
                return 'label-default'; // Pending - Gray
            case 'DR':
                return 'label-default'; // Draft - Gray
            case 'FD':
                return 'label-info'; // For Discussion - Info
            case 'FA':
                return 'label-info'; // For Approval - Info
            case 'FR':
                return 'label-info'; // For Receiving - Info
            case 'X':
                return 'label-success'; // Received - Green
            default:
                return 'label-default';
        }
    };
    
    // Get DR Status display text
    $scope.getDRStatusText = function(status) {
        if (!status) return 'Pending';
        
        switch(status.toUpperCase()) {
            case 'D':
                return 'Pending';
            case 'DR':
                return 'Draft';
            case 'FD':
                return 'For Discussion';
            case 'FA':
                return 'For Approval';
            case 'FR':
                return 'For Receiving';
            case 'X':
                return 'Received';
            default:
                return status;
        }
    };
    
    // Get Accountability Status class for label styling
    $scope.getAccStatusClass = function(status) {
        if (!status) return 'label-default';
        
        switch(status.toUpperCase()) {
            case 'D':
                return 'label-default'; // Pending - Gray
            case 'DR':
                return 'label-default'; // Draft - Gray
            case 'FE':
                return 'label-info'; // For Evaluation - Info
            case 'FA':
                return 'label-info'; // For Approval - Info
            case 'FR':
                return 'label-info'; // For Receiving - Info
            case 'X':
                return 'label-success'; // Received - Green
            default:
                return 'label-default';
        }
    };
    
    // Get Accountability Status display text
    $scope.getAccStatusText = function(status) {
        if (!status) return 'Pending';
        
        switch(status.toUpperCase()) {
            case 'D':
                return 'Pending';
            case 'DR':
                return 'Draft';
            case 'FE':
                return 'For Evaluation';
            case 'FA':
                return 'For Approval';
            case 'FR':
                return 'For Receiving';
            case 'X':
                return 'Received';
            default:
                return status;
        }
    };
    
    // Initialize on load
    $scope.init();
}]);
