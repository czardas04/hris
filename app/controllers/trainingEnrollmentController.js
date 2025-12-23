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
        $state.go('training-enrollment-view', { enrollmentId: enrollment.id });
    };
    
    // Edit training enrollment
    $scope.editEnrollment = function(enrollment) {
        console.log('Editing training enrollment:', enrollment.id);
        $state.go('training-enrollment-view', { enrollmentId: enrollment.id });
    };
    
    // Delete training enrollment
    $scope.deleteEnrollment = function(enrollment) {
        bootbox.confirm({
            message: '<i class="fa fa-trash"></i><br><br><strong>Confirm Deletion</strong><br><br>Are you sure you want to delete this training enrollment?',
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
                    // TODO: Implement delete API call
                    console.log('Delete enrollment:', enrollment.id);
                    bootbox.alert({
                        message: '<i class="fa fa-info-circle"></i><br><br><strong>Feature Coming Soon</strong><br><br>Deletion will be implemented soon.',
                        className: 'training-bootbox'
                    });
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
app.controller('trainingEnrollmentViewController', ['$scope', '$state', '$stateParams', 'adminFactory', 'authService',
    function($scope, $state, $stateParams, adminFactory, authService) {
    
    console.log('trainingEnrollmentViewController loaded');
    
    // Initialize scope variables
    $scope.authentication = authService.authentication;
    $scope.enrollmentId = $stateParams.enrollmentId;
    $scope.isCreateMode = !$scope.enrollmentId;
    $scope.masterTrainingPlans = [];
    $scope.selectedMasterPlan = null;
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
    
    // Load current user's department and division
    $scope.loadUserDepartmentInfo = function() {
        return adminFactory.checkDepartmentHead($scope.authentication.userAccount).then(function(result) {
            console.log('Department/Division/Section head check result:', result);
            if (result.data && result.data.divisions && result.data.divisions.length > 0) {
                $scope.isDepartmentHead = true;
                $scope.availableDivisions = result.data.divisions || [];
                $scope.userInfoLoaded = true;
                console.log('User is Department/Division/Section Head!');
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
                
                console.log('Approved master training plans loaded:', $scope.masterTrainingPlans);
                
                // Auto-select next year's plan if available
                var nextYear = new Date().getFullYear() + 1;
                var nextYearPlan = $scope.masterTrainingPlans.find(function(plan) {
                    return plan.tp_year == nextYear;
                });
                
                if (nextYearPlan) {
                    $scope.selectedMasterPlan = nextYearPlan;
                    $scope.selectedYear = nextYear;
                    console.log('Auto-selected next year plan:', $scope.selectedMasterPlan);
                    $scope.onMasterPlanSelected();
                } else if ($scope.masterTrainingPlans.length === 1) {
                    $scope.selectedMasterPlan = $scope.masterTrainingPlans[0];
                    $scope.selectedYear = $scope.selectedMasterPlan.tp_year;
                    console.log('Auto-selected single master plan:', $scope.selectedMasterPlan);
                    $scope.onMasterPlanSelected();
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
    
    // When user selects a master plan
    $scope.onMasterPlanSelected = function() {
        if (!$scope.selectedMasterPlan) {
            return;
        }
        
        console.log('Master plan selected:', $scope.selectedMasterPlan);
        $scope.selectedYear = $scope.selectedMasterPlan.tp_year;
        
        // Wait for user info to load before validating
        if (!$scope.userInfoLoaded) {
            console.log('Waiting for user info to load before validating...');
            return;
        }
        
        // Check if user is department/division head (only show alert once)
        if (!$scope.isDepartmentHead || $scope.availableDivisions.length === 0) {
            if (!$scope.headValidationAlertShown) {
                bootbox.alert('You must be a department or division head to create a training enrollment.');
                $scope.headValidationAlertShown = true;
            }
            $scope.selectedMasterPlan = null;
            return;
        }
        
        // Reset alert flag for future validations
        $scope.headValidationAlertShown = false;
        
        // Auto-select first division if only one available
        if ($scope.availableDivisions.length === 1) {
            $scope.selection.division = $scope.availableDivisions[0];
            console.log('Auto-selected single division:', $scope.selection.division);
        }
    };
    
    // Proceed to show courses
    $scope.proceedToShowCourses = function() {
        if (!$scope.selectedMasterPlan || !$scope.selection.division) {
            bootbox.alert('Please select both training plan and division.');
            return;
        }
        
        console.log('Proceeding to show courses...');
        console.log('Selected plan:', $scope.selectedMasterPlan);
        console.log('Selected division:', $scope.selection.division);
        
        // Hide selector and show courses
        $scope.showMasterPlanSelector = false;
        $scope.showCourseSection = true;
        
        // Load training courses with schedules and participants
        $scope.loadTrainingCoursesWithSchedules();
    };
    
    // Load training courses with schedules and participants
    $scope.loadTrainingCoursesWithSchedules = function() {
        console.log('Loading training courses with schedules for year:', $scope.selectedYear);
        
        adminFactory.getTrainingCoursesWithSchedules($scope.selectedYear)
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
                        index: index + 1,
                        display: monthParts.join(' & '),
                        time: schedule.class_time_from && schedule.class_time_to 
                            ? schedule.class_time_from + ' - ' + schedule.class_time_to 
                            : 'N/A',
                        participants: schedule.participants || 0,
                        enrolledCount: schedule.enrolled_count || 0,
                        availableSlots: (schedule.participants || 0) - (schedule.enrolled_count || 0),
                        enrolledParticipants: [] // Initialize empty array for enrolled participants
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
    $scope.loadExistingEnrollment = function() {
        console.log('Loading existing enrollment:', $scope.enrollmentId);
        // TODO: Implement loading existing enrollment
        bootbox.alert({
            message: '<i class="fa fa-info-circle"></i><br><br><strong>Feature Coming Soon</strong><br><br>Viewing existing enrollments will be available soon.',
            className: 'training-bootbox'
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
        
        // Load participants and all employees in parallel
        console.log('Loading participants and employees...');
        console.log('Division object:', $scope.selection.division);
        console.log('Division ID for employees:', $scope.selection.division.id);
        
        var participantsPromise = adminFactory.getEnrollmentParticipants(
            $scope.selectedMasterPlan.id,
            course.id,
            $scope.selection.division.div_id
        );
        
        // Use division.id which is the division_list.id
        var employeesPromise = adminFactory.getEmployeesByDivisionId($scope.selection.division.id);
        
        Promise.all([participantsPromise, employeesPromise]).then(function(results) {
            var participantsResponse = results[0];
            var employeesResponse = results[1];
            
            var trainingPlanParticipants = [];
            var otherEmployees = [];
            
            // Get training plan participants
            if (participantsResponse.data && !participantsResponse.data.error) {
                trainingPlanParticipants = participantsResponse.data;
                console.log('Training plan participants loaded:', trainingPlanParticipants.length);
            }
            
            // Collect all already enrolled participants from all schedules of this course
            var enrolledCodes = {};
            if (course.schedulesArray && course.schedulesArray.length > 0) {
                course.schedulesArray.forEach(function(sched) {
                    if (sched.enrolledParticipants && sched.enrolledParticipants.length > 0) {
                        sched.enrolledParticipants.forEach(function(p) {
                            enrolledCodes[p.emp_code] = true;
                        });
                    }
                });
            }
            
            // Filter out already enrolled participants from training plan participants
            trainingPlanParticipants = trainingPlanParticipants.filter(function(p) {
                return !enrolledCodes[p.emp_code];
            });
            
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
                otherEmployees = allEmployees.filter(function(emp) {
                    return !participantCodes[emp.emp_code] && !enrolledCodes[emp.emp_code];
                });
                
                console.log('Other employees (not in training plan):', otherEmployees.length);
            }
            
            // Build modal HTML
            var modalHtml = '<div class="modal-header" style="background-color: #337ab7; color: white;">' +
                            '   <button type="button" class="close" data-dismiss="modal" style="color: white;">&times;</button>' +
                            '   <h4 class="modal-title" style="margin: 0;"><i class="fa fa-users"></i> Add Participants - ' + course.title + '</h4>' +
                            '</div>' +
                            '<div class="modal-body" style="max-height: 600px; min-height: 600px; overflow-y: auto;">' +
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
                    
                    modalHtml += '<div class="employee-item" data-emp-name="' + emp.emp_name.toLowerCase() + '" data-section="recommended" style="padding: 5px; border-bottom: 1px solid #f0f0f0;">' +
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
                    
                    modalHtml += '<div class="employee-item" data-emp-name="' + empName.toLowerCase() + '" data-section="others" style="padding: 5px; border-bottom: 1px solid #f0f0f0;">' +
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
                    
                    var item = '<div class="employee-item" data-emp-name="' + safeEmpName.toLowerCase() + '">' +
                               '<label style="font-weight: normal; margin: 5px 0; cursor: pointer; display: block; padding: 5px; border-bottom: 1px solid #eee; background-color: #f0f8ff;">' +
                               '<input type="checkbox" class="selected-checkbox" data-emp-code="' + participant.emp_code + '" data-emp-name="' + safeEmpName + '" data-position="' + safePosition + '" checked> ' +
                               '<strong>' + participant.emp_code + '</strong> - ' + participant.emp_name +
                               '<br><small style="color: #666; margin-left: 20px;">' + participant.position + '</small>' +
                               '</label></div>';
                    
                    modalDiv.find('#selectedList').append(item);
                });
                modalDiv.find('#noSelection').hide();
                modalDiv.find('#selectedCount').text(schedule.enrolledParticipants.length);
            }
            
            // Search functionality
            modalDiv.find('#searchRecommended').on('keyup', function() {
                var searchText = $(this).val().toLowerCase();
                modalDiv.find('#recommendedList .employee-item').each(function() {
                    var empName = $(this).data('emp-name');
                    $(this).toggle(empName.indexOf(searchText) > -1);
                });
            });
            
            modalDiv.find('#searchOthers').on('keyup', function() {
                var searchText = $(this).val().toLowerCase();
                modalDiv.find('#othersList .employee-item').each(function() {
                    var empName = $(this).data('emp-name');
                    $(this).toggle(empName.indexOf(searchText) > -1);
                });
            });
            
            modalDiv.find('#searchSelected').on('keyup', function() {
                var searchText = $(this).val().toLowerCase();
                modalDiv.find('#selectedList .employee-item').each(function() {
                    var empName = $(this).data('emp-name');
                    $(this).toggle(empName.indexOf(searchText) > -1);
                });
            });
            
            // Move to selected functionality
            modalDiv.find('#moveToSelected').on('click', function() {
                var checkedBoxes = modalDiv.find('#recommendedList .participant-checkbox:checked, #othersList .participant-checkbox:checked');
                console.log('Move to selected clicked. Found checkboxes:', checkedBoxes.length);
                
                if (checkedBoxes.length === 0) {
                    bootbox.alert('Please select at least one employee to add.');
                    return;
                }
                
                checkedBoxes.each(function() {
                    var checkbox = $(this);
                    var empCode = checkbox.data('emp-code');
                    var empName = checkbox.data('emp-name');
                    var position = checkbox.data('position');
                    
                    console.log('Processing:', empCode, empName);
                    
                    // Check if already in selected list
                    if (modalDiv.find('#selectedList input[data-emp-code="' + empCode + '"]').length === 0) {
                        // Escape quotes in name and position for HTML
                        var safeEmpName = String(empName).replace(/'/g, "\\'").replace(/"/g, '&quot;');
                        var safePosition = String(position).replace(/'/g, "\\'").replace(/"/g, '&quot;');
                        
                        var item = '<div class="employee-item" data-emp-name="' + safeEmpName.toLowerCase() + '">' +
                                   '<label style="font-weight: normal; margin: 5px 0; cursor: pointer; display: block; padding: 5px; border-bottom: 1px solid #eee; background-color: #f0f8ff;">' +
                                   '<input type="checkbox" class="selected-checkbox" data-emp-code="' + empCode + '" data-emp-name="' + safeEmpName + '" data-position="' + safePosition + '" checked> ' +
                                   '<strong>' + empCode + '</strong> - ' + empName +
                                   '<br><small style="color: #666; margin-left: 20px;">' + position + '</small>' +
                                   '</label></div>';
                        
                        modalDiv.find('#selectedList').append(item);
                        modalDiv.find('#noSelection').hide();
                        console.log('Added to selected list:', empCode);
                    } else {
                        console.log('Already in selected list:', empCode);
                    }
                    
                    checkbox.prop('checked', false);
                });
                
                updateSelectedCount();
            });
            
            // Move back to available
            modalDiv.find('#moveToAvailable').on('click', function() {
                var checkedBoxes = modalDiv.find('#selectedList .selected-checkbox:checked');
                if (checkedBoxes.length === 0) {
                    bootbox.alert('Please select at least one participant to remove.');
                    return;
                }
                
                checkedBoxes.closest('.employee-item').remove();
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
                
                if (selectedParticipants.length > schedule.availableSlots) {
                    bootbox.alert({
                        message: '<i class="fa fa-exclamation-triangle"></i><br><br>You have selected ' + selectedParticipants.length + ' participants, but only ' + schedule.availableSlots + ' slots are available.',
                        className: 'training-bootbox'
                    });
                    return;
                }
                
                console.log('Enrolling participants:', selectedParticipants);
                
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
                
                // Replace the entire list with the selected participants (this handles both add and remove)
                schedule.enrolledParticipants = selectedParticipants.slice();
                
                // Update enrolled count and available slots
                schedule.enrolledCount = schedule.enrolledParticipants.length;
                schedule.availableSlots = schedule.participants - schedule.enrolledCount;
                
                // Close modal
                modalDiv.modal('hide');
                
                // Apply changes to scope
                $scope.$apply();
                
                // Show confirmation message
                bootbox.alert({
                    message: '<i class="fa fa-check-circle"></i><br><br><strong>Participants Added</strong><br><br>' +
                             'Added ' + selectedParticipants.length + ' participant(s) to ' + course.title + '.<br><br>' +
                             '<em>Click "Save Enrollment" button to save to database.</em>',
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
                        
                        // Update enrolled count and available slots
                        schedule.enrolledCount = schedule.enrolledParticipants.length;
                        schedule.availableSlots = schedule.participants - schedule.enrolledCount;
                        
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
                    // Save all enrollments to database
                    var savedCount = 0;
                    var errorCount = 0;
                    
                    // Save each enrollment
                    var savePromises = allEnrollments.map(function(enrollment) {
                        return adminFactory.saveEnrollmentParticipants(enrollment).then(
                            function(response) {
                                if (response.data && !response.data.error) {
                                    savedCount++;
                                } else {
                                    errorCount++;
                                }
                                return response;
                            },
                            function(error) {
                                errorCount++;
                                return error;
                            }
                        );
                    });
                    
                    // Wait for all saves to complete
                    Promise.all(savePromises).then(function() {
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
                    });
                }
            }
        });
    };

    // Cancel and go back
    $scope.cancel = function() {
        $state.go('training-enrollment-list');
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
