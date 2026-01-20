// Training Plan Controller - 251016
app.controller('trainingPlanController', function($scope, $rootScope, $state, $stateParams, $window, $timeout, $compile, adminFactory, authService) {
    
    // Toggle course selection panel - MOVED HERE FOR EARLY DEFINITION
    $scope.toggleCourseSelection = function() {
        console.log('toggleCourseSelection called');
        
        // Initialize variables if they don't exist
        if (!$scope.trainingCourses) {
            $scope.trainingCourses = [];
        }
        if (!$scope.planDetails) {
            $scope.planDetails = [];
        }
        if (!$scope.groupedCourses) {
            $scope.groupedCourses = [];
        }
        
        if (!$scope.showCourseSelection) {
            // Opening panel - create grouped courses for selection
            console.log('Opening course selection panel...');
            console.log('Available training courses:', $scope.trainingCourses.length);
            console.log('Current plan details:', $scope.planDetails.length);
            
            // Simple grouping logic for now
            $scope.groupedCourses = [];
            
            if ($scope.trainingCourses && $scope.trainingCourses.length > 0) {
                // Get IDs of already selected courses
                var selectedCourseIds = $scope.planDetails.map(function(detail) {
                    return String(detail.training_course_id);
                });
                
                console.log('Already selected course IDs:', selectedCourseIds);
                
                // Group available courses
                var groupMap = {};
                
                $scope.trainingCourses.forEach(function(course) {
                    // Skip if course is already in the plan
                    if (selectedCourseIds.indexOf(String(course.id)) !== -1) {
                        return;
                    }
                    
                    // Determine type for grouping
                    var typeName = course.type || course.classification || 'Other';
                    
                    if (!groupMap[typeName]) {
                        groupMap[typeName] = {
                            name: typeName,
                            courses: [],
                            expanded: false
                        };
                    }
                    
                    // Add selection state and preserve all original fields
                    course.isSelected = false;
                    groupMap[typeName].courses.push(course);
                });
                
                // Convert to array and expand first group
                $scope.groupedCourses = Object.values(groupMap);
                if ($scope.groupedCourses.length > 0) {
                    $scope.groupedCourses[0].expanded = true;
                }
                
                console.log('Grouped courses created:', $scope.groupedCourses.length, 'groups');
            } else {
                console.log('No training courses available');
            }
        }
        
        $scope.showCourseSelection = !$scope.showCourseSelection;
        console.log('showCourseSelection is now:', $scope.showCourseSelection);
        
        // Force AngularJS to update the view
        if (!$scope.$$phase) {
            $scope.$apply();
        }
    };
    
    // Close course selection panel
    $scope.closeCourseSelection = function() {
        $scope.showCourseSelection = false;
        // Reset all selections
        if ($scope.groupedCourses) {
            $scope.groupedCourses.forEach(function(group) {
                if (group.courses) {
                    group.courses.forEach(function(course) {
                        course.isSelected = false;
                    });
                }
            });
        }
    };
    
    // Check if any courses are selected
    $scope.hasSelectedCourses = function() {
        if (!$scope.groupedCourses) return false;
        return $scope.groupedCourses.some(function(group) {
            return group.courses && group.courses.some(function(course) {
                return course.isSelected;
            });
        });
    };
    
    // Check if there are any available courses to add (not already in the plan)
    $scope.hasAvailableCoursesToAdd = function() {
        if (!$scope.trainingCourses || !$scope.planDetails) return false;
        
        // Get IDs of courses already in the plan
        var selectedCourseIds = $scope.planDetails.map(function(detail) {
            return String(detail.training_course_id);
        });
        
        // Check if there are any courses not yet in the plan
        return $scope.trainingCourses.some(function(course) {
            return selectedCourseIds.indexOf(String(course.id)) === -1;
        });
    };
    
    // Add selected courses to plan
    $scope.addSelectedCourses = function() {
        console.log('=================== ADD SELECTED COURSES ===================');
        console.log('Adding selected courses...');
        
        if (!$scope.groupedCourses) {
            console.log('No grouped courses available');
            return;
        }
        
        var selectedCourses = [];
        $scope.groupedCourses.forEach(function(group) {
            if (group.courses) {
                group.courses.forEach(function(course) {
                    if (course.isSelected) {
                        selectedCourses.push(course);
                    }
                });
            }
        });
        
        if (selectedCourses.length === 0) {
            alert('Please select at least one course.');
            return;
        }
        
        console.log('Selected courses:', selectedCourses.length);
        
        // Debug: Log first selected course structure
        if (selectedCourses.length > 0) {
            console.log('First selected course structure:', selectedCourses[0]);
        }
        
        // Add courses to planDetails
        selectedCourses.forEach(function(course) {
            console.log('=================== ADDING COURSE ===================');
            console.log('Course code:', course.code);
            console.log('Course title:', course.title);
            console.log('Course description field:', course.description);
            console.log('Course object keys:', Object.keys(course));
            console.log('Full course object:', course);
            
            // Check for different possible description field names
            var description = course.description || course.course_description || course.desc || '';
            console.log('Final description to use:', description);
            
            // Just use the course object directly - it already has all the data we need
            var newDetail = {
                training_course_id: course.id,
                course_code: course.code,
                course_title: course.title,
                course_description: description,
                classification_id: course.classification_id,
                classification_name: course.classification,
                type_id: course.type_id,
                type_name: course.type,
                class_hours: course.class_hours,
                cost_per_hour: course.cost_per_hour,
                training_cost: course.cost_per_pax,
                project_classes_count: 0,
                signup_count: 0,
                participants: '',
                schedules: [],
                collapsed: true,
                showScheduleForm: false
            };
            
            console.log('Created newDetail object with description:', newDetail.course_description);
            console.log('Full newDetail object:', newDetail);
            console.log('=================== END ADDING COURSE ===================');
            $scope.planDetails.push(newDetail);
        });
        
        // Close the selection panel
        $scope.closeCourseSelection();
        
        // Update grouped plan details display
        updateGroupedPlanDetails();
        
        alert(selectedCourses.length + ' course(s) added to the training plan.');
    };
    
    // Toggle all courses in a group
    $scope.toggleAllCoursesInClassification = function(group) {
        if (!group || !group.courses) return;
        
        // Check if all courses are currently selected
        var allSelected = group.courses.every(function(course) {
            return course.isSelected;
        });
        
        // If all are selected, deselect all. Otherwise, select all.
        group.courses.forEach(function(course) {
            course.isSelected = !allSelected;
        });
        
        // Update the allSelected property for the checkbox state
        group.allSelected = !allSelected;
    };
    
    // Update group selection state when individual courses are selected/deselected
    $scope.updateGroupSelection = function(group) {
        if (!group || !group.courses) return;
        
        // Check if all courses in the group are selected
        group.allSelected = group.courses.every(function(course) {
            return course.isSelected;
        });
    };
    
    // Initialize variables
    $scope.trainingPlans = [];
    $scope.trainingCourses = [];
    $scope.employees = [];
    $scope.currentPlan = {};
    $scope.planDetails = [];
    $scope.groupedPlanDetails = []; // Trainings grouped by classification
    $scope.selectedYear = new Date().getFullYear();
    $scope.availableYears = [];
    $scope.isEditMode = false;
    $scope.currentPlanId = null;
    $scope.masterPlanRequests = []; // ADDED: November 27, 2025 - Training requests for master plan
    $scope.requestsCollapsed = false; // ADDED: November 27, 2025 - Collapse state for requests section
    $scope.holidays = []; // Store holiday dates for calendar highlighting
    
    // Course selection variables
    $scope.showCourseSelection = false;
    $scope.groupedCourses = [];
    
  
    // Initialize on load
    init();

    function init() {
        // Generate available years (current year + next 3 years, no previous years)
        var currentYear = new Date().getFullYear();
        for (var i = 0; i <= 3; i++) {
            $scope.availableYears.push(currentYear + i);
        }
        
        // ALWAYS set default year to next year (2026) for new plans
        if (!$scope.isEditMode) {
            $scope.currentPlan.tp_year = String(currentYear + 1); // Convert to string for consistency
        }

        // Check which view we're on
        if ($state.current.name === 'master-training-plan') {
            loadTrainingPlans();
        } else if ($state.current.name === 'master-training-plan-form') {
            loadTrainingCourses();
            loadEmployees();
            loadHolidays(); // Load holidays for calendar highlighting
            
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
        var nextYear = new Date().getFullYear() + 1; // NEXT YEAR, not current
        $scope.currentPlan = {
            tp_year: String(nextYear), // Convert to string and use NEXT year
            status: 'Draft',
            prepared_by: authService.authentication.userAccount
        };
        $scope.planDetails = [];
        console.log('New plan initialized with NEXT YEAR:', $scope.currentPlan);
        console.log('Year set to:', $scope.currentPlan.tp_year);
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
        adminFactory.getTrainingCourses(true).then(function(result) {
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
                
                // Debug: Check the structure of the first course
                if ($scope.trainingCourses.length > 0) {
                    console.log('Training courses loaded successfully. Sample:', $scope.trainingCourses[0].code, 'Description:', $scope.trainingCourses[0].description);
                }
            }
            
            console.log('Training courses loaded:', $scope.trainingCourses);
            console.log('Number of courses:', $scope.trainingCourses.length);
            
            // Automatically add ALL active training courses for new plans
            if (!$scope.isEditMode) {
                console.log('New plan detected - automatically adding all active training courses');
                $scope.planDetails = [];
                
                // Add all active courses to the plan
                $scope.trainingCourses.forEach(function(course) {
                    var description = course.description || course.course_description || course.desc || '';
                    
                    var newDetail = {
                        training_course_id: course.id,
                        course_code: course.code,
                        course_title: course.title,
                        course_description: description,
                        classification_id: course.classification_id,
                        classification_name: course.classification,
                        type_id: course.type_id,
                        type_name: course.type,
                        class_hours: course.class_hours,
                        cost_per_hour: course.cost_per_hour,
                        training_cost: course.cost_per_pax,
                        project_classes_count: 0,
                        signup_count: 0,
                        participants: '',
                        schedules: [],
                        collapsed: true,
                        showScheduleForm: false
                    };
                    
                    $scope.planDetails.push(newDetail);
                });
                
                console.log('Auto-added', $scope.planDetails.length, 'active training courses to new plan');
                
                // Update the grouped view
                updateGroupedPlanDetails();
            }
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

    // Load holidays for the current year
    function loadHolidays() {
        var currentYear = $scope.currentPlan.tp_year || new Date().getFullYear();
        console.log('Loading holidays for year:', currentYear);

        $scope.holidays = []; // Reset holidays array
        
        return adminFactory.getCalendar().then(function(result) {
            if (result.data && Array.isArray(result.data)) {
                // Filter holidays for the current year
                $scope.holidays = result.data.filter(function(holiday) {
                    if (holiday.holiday_date) {
                        var holidayYear = new Date(holiday.holiday_date).getFullYear();
                        return holidayYear == currentYear;
                    }
                    return false;
                }).map(function(holiday) {
                    return {
                        date: holiday.holiday_date,
                        name: holiday.holiday_name || holiday.description || holiday.holiday_desc || 'Holiday',
                        type: holiday.holiday_type || 'holiday'
                    };
                });
                
                console.log('Holidays loaded for year ' + currentYear + ':', $scope.holidays.length);
                
                // Force scope update
                if (!$scope.$$phase) {
                    $scope.$apply();
                }
            }
            return $scope.holidays;
        }, function(error) {
            console.error('Error loading holidays:', error);
            $scope.holidays = [];
            return [];
        });
    }

    // Check if a date is a holiday
    $scope.isHoliday = function(dateString) {
        if (!$scope.holidays || !dateString) {
            return false;
        }
        
        // Format date to YYYY-MM-DD to match holiday format
        var checkDate;
        if (dateString instanceof Date) {
            checkDate = dateString.toISOString().split('T')[0];
        } else {
            checkDate = dateString;
        }
        
        return $scope.holidays.some(function(holiday) {
            return holiday.date === checkDate;
        });
    };

    // Watch for year changes to reload holidays
    $scope.$watch('currentPlan.tp_year', function(newYear, oldYear) {
        if (newYear && newYear !== oldYear) {
            loadHolidays();
        }
    });

    // Get holiday info for a specific date
    $scope.getHolidayInfo = function(dateString) {
        if (!$scope.holidays || !dateString) return null;
        
        var checkDate;
        if (dateString instanceof Date) {
            checkDate = dateString.toISOString().split('T')[0];
        } else {
            checkDate = dateString;
        }
        
        return $scope.holidays.find(function(holiday) {
            return holiday.date === checkDate;
        });
    };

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

    // Format dates for individual schedule display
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

    // View schedule details modal
    $scope.viewScheduleDetails = function(detail, scheduleIndex) {
        var schedule = detail.schedules[scheduleIndex];
        
        // Format dates using the same function as the table display
        var formattedPlanDates = schedule.plan_dates ? $scope.formatScheduleDates(schedule.plan_dates) : '-';
        var formattedActualDates = schedule.actual_dates ? $scope.formatScheduleDates(schedule.actual_dates) : '-';
        
        var modalContent = '<div style="padding: 15px;">';
        modalContent += '<h4 style="margin-top: 0; color: #337ab7;"><i class="fa fa-calendar"></i> Schedule Details</h4>';
        modalContent += '<hr>';
        
        // Training Info
        modalContent += '<div style="margin-bottom: 20px;">';
        modalContent += '<p><strong>Training Course:</strong> ' + detail.course_title + '</p>';
        modalContent += '</div>';
        
        // Schedule Information
        modalContent += '<table class="table table-bordered" style="margin-bottom: 0;">';
        modalContent += '<tr><td style="width: 40%; background-color: #f5f5f5;"><strong>Plan Dates</strong></td><td><span style="color: #337ab7; font-weight: 500;">' + formattedPlanDates + '</span></td></tr>';
        modalContent += '<tr><td style="background-color: #f5f5f5;"><strong>Actual Dates</strong></td><td><span style="color: #f0ad4e; font-weight: 500;">' + formattedActualDates + '</span></td></tr>';
        modalContent += '<tr><td style="background-color: #f5f5f5;"><strong>Time From</strong></td><td>' + (schedule.class_time_from || '-') + '</td></tr>';
        modalContent += '<tr><td style="background-color: #f5f5f5;"><strong>Time To</strong></td><td>' + (schedule.class_time_to || '-') + '</td></tr>';
        modalContent += '<tr><td style="background-color: #f5f5f5;"><strong>Number of Participants</strong></td><td>' + (schedule.participants || '0') + '</td></tr>';
        modalContent += '<tr><td style="background-color: #f5f5f5;"><strong>Enrolled Count</strong></td><td>' + (schedule.enrolled_count || '0') + '</td></tr>';
        modalContent += '</table>';
        modalContent += '</div>';
        
        bootbox.dialog({
            title: '<i class="fa fa-info-circle"></i> Schedule Information',
            message: modalContent,
            size: 'large',
            buttons: {
                ok: {
                    label: '<i class="fa fa-times"></i> Close',
                    className: 'btn-primary'
                }
            }
        });
    };

    // View signup details by department and division
    $scope.viewSignupDetails = function(detail) {
        if (!detail.signup_count || detail.signup_count === 0) {
            bootbox.alert('No signups for this training course yet.');
            return;
        }

        // Show loading message
        var loadingDialog = bootbox.dialog({
            message: '<div style="text-align: center;"><i class="fa fa-spinner fa-spin" style="font-size: 24px;"></i><br><br>Loading signup details...</div>',
            closeButton: false
        });

        adminFactory.getSignupDetails($scope.currentPlan.id, detail.training_course_id).then(function(response) {
            loadingDialog.modal('hide');

            if (response.data.status === 'success') {
                var signups = response.data.signups;

                if (!signups || signups.length === 0) {
                    bootbox.alert('No signup details found.');
                    return;
                }

                // Build modal content with table format
                var modalContent = '<div style="padding: 15px;">';

                // Group by department and division
                var deptGroups = {};
                signups.forEach(function(signup) {
                    var deptKey = signup.dept_id + '_' + signup.dept_name;
                    if (!deptGroups[deptKey]) {
                        deptGroups[deptKey] = {
                            dept_name: signup.dept_name,
                            divisions: {}
                        };
                    }
                    
                    var divKey = signup.div_id + '_' + signup.div_name;
                    if (!deptGroups[deptKey].divisions[divKey]) {
                        deptGroups[deptKey].divisions[divKey] = {
                            div_name: signup.div_name,
                            participants: []
                        };
                    }
                    
                    // Add all participants for this division
                    signup.participants.forEach(function(participant) {
                        deptGroups[deptKey].divisions[divKey].participants.push(participant);
                    });
                });

                // Build table
                modalContent += '<div style="max-height: 500px; overflow-y: auto;">';
                modalContent += '<table class="table table-bordered" style="font-size: 13px; margin-bottom: 0;">';
                modalContent += '<thead>';
                modalContent += '<tr>';
                modalContent += '<th style="padding: 8px;">Department</th>';
                modalContent += '<th style="padding: 8px;">Division</th>';
                modalContent += '<th style="padding: 8px;">Employee Code</th>';
                modalContent += '<th style="padding: 8px;">Name</th>';
                modalContent += '</tr>';
                modalContent += '</thead>';
                modalContent += '<tbody>';

                // Display by department and division with consolidated rows
                Object.keys(deptGroups).forEach(function(deptKey) {
                    var dept = deptGroups[deptKey];
                    var deptRowSpan = 0;
                    
                    // Calculate total department rowspan
                    Object.keys(dept.divisions).forEach(function(divKey) {
                        deptRowSpan += dept.divisions[divKey].participants.length;
                    });
                    
                    var deptFirstRow = true;
                    
                    Object.keys(dept.divisions).forEach(function(divKey) {
                        var div = dept.divisions[divKey];
                        var divRowSpan = div.participants.length;
                        
                        div.participants.forEach(function(participant, pIndex) {
                            modalContent += '<tr>';
                            
                            // Department column (only on first row of department)
                            if (deptFirstRow) {
                                modalContent += '<td rowspan="' + deptRowSpan + '" style="vertical-align: middle; font-weight: bold; padding: 8px;">' + dept.dept_name + '</td>';
                                deptFirstRow = false;
                            }
                            
                            // Division column (only on first row of division)
                            if (pIndex === 0) {
                                modalContent += '<td rowspan="' + divRowSpan + '" style="vertical-align: middle; padding: 8px;">' + div.div_name + '</td>';
                            }
                            
                            // Employee code and name (on every row)
                            modalContent += '<td style="padding: 8px;">' + participant.emp_code + '</td>';
                            modalContent += '<td style="padding: 8px;">' + participant.emp_name + '</td>';
                            modalContent += '</tr>';
                        });
                    });
                });

                modalContent += '</tbody>';
                modalContent += '</table>';
                modalContent += '</div>';
                modalContent += '</div>';

                bootbox.dialog({
                    title: '<i class="fa fa-info-circle"></i> Signup Details - ' + detail.course_title,
                    message: modalContent,
                    size: 'large',
                    buttons: {
                        ok: {
                            label: '<i class="fa fa-times"></i> Close',
                            className: 'btn-primary'
                        }
                    }
                });
            } else {
                bootbox.alert('Error loading signup details: ' + (response.data.message || 'Unknown error'));
            }
        }, function(error) {
            loadingDialog.modal('hide');
            console.error('Error fetching signup details:', error);
            bootbox.alert('Error loading signup details. Please try again.');
        });
    };

    // Combined view of schedules and signups
    $scope.viewCombinedDetails = function(detail) {
        var modalContent = '<div style="padding: 15px;">';
        
        // Training Schedules Section
        modalContent += '<h4 style="color: #337ab7; margin-top: 0;"><i class="fa fa-calendar"></i> Training Schedules</h4>';
        if (detail.schedules && detail.schedules.length > 0) {
            modalContent += '<div style="max-height: 300px; overflow-y: auto; margin-bottom: 30px;">';
            modalContent += '<table class="table table-bordered" style="font-size: 13px; margin-bottom: 0;">';
            modalContent += '<thead>';
            modalContent += '<tr style="background-color: #337ab7; color: white;">';
            modalContent += '<th style="padding: 8px; background-color: #337ab7; color: white;">Plan Dates</th>';
            // Only show Actual Dates column if plan status is 'X' (Executed/Completed)
            if ($scope.currentPlan && $scope.currentPlan.status === 'X') {
                modalContent += '<th style="padding: 8px; background-color: #337ab7; color: white;">Actual Dates</th>';
            }
            modalContent += '<th style="padding: 8px; background-color: #337ab7; color: white;">Time From</th>';
            modalContent += '<th style="padding: 8px; background-color: #337ab7; color: white;">Time To</th>';
            modalContent += '<th style="padding: 8px; background-color: #337ab7; color: white;">Max Slots</th>';
            modalContent += '<th style="padding: 8px; background-color: #337ab7; color: white;">Enrolled Count</th>';
            modalContent += '</tr>';
            modalContent += '</thead>';
            modalContent += '<tbody>';
            
            detail.schedules.forEach(function(schedule, index) {
                modalContent += '<tr>';
                modalContent += '<td style="padding: 8px;">' + ($scope.formatScheduleDates(schedule.plan_dates) || '-') + '</td>';
                // Only show Actual Dates column if plan status is 'X'
                if ($scope.currentPlan && $scope.currentPlan.status === 'X') {
                    modalContent += '<td style="padding: 8px;">' + ($scope.formatScheduleDates(schedule.actual_plan_dates) || '-') + '</td>';
                }
                modalContent += '<td style="padding: 8px;">' + (schedule.class_time_from || schedule.time_from || '-') + '</td>';
                modalContent += '<td style="padding: 8px;">' + (schedule.class_time_to || schedule.time_to || '-') + '</td>';
                modalContent += '<td style="padding: 8px; text-align: center;">' + (schedule.participants || 0) + '</td>';
                modalContent += '<td style="padding: 8px; text-align: center;">';
                modalContent += (schedule.enrolled_count || 0);
                if (schedule.enrolled_count > 0) {
                    modalContent += ' <button class="btn btn-xs btn-info view-participants-btn" data-schedule-id="' + schedule.id + '" data-detail-id="' + detail.id + '" style="margin-left: 5px;">';
                    modalContent += '<i class="fa fa-eye"></i> View</button>';
                }
                modalContent += '</td>';
                modalContent += '</tr>';
            });
            
            modalContent += '</tbody>';
            modalContent += '</table>';
            modalContent += '</div>';
        } else {
            modalContent += '<p class="text-muted">No schedules available</p>';
            modalContent += '<hr>';
        }
        
        // Training Signups Section
        modalContent += '<h4 style="color: #337ab7; margin-top: 20px;"><i class="fa fa-users"></i> Training Signups</h4>';
        
        if (!detail.signup_count || detail.signup_count === 0) {
            modalContent += '<p class="text-muted">No signups yet</p>';
            modalContent += '</div>';
            
            bootbox.dialog({
                title: '<i class="fa fa-info-circle"></i> ' + detail.course_title,
                message: modalContent,
                size: 'large',
                buttons: {
                    ok: {
                        label: '<i class="fa fa-times"></i> Close',
                        className: 'btn-primary'
                    }
                }
            });
            return;
        }
        
        // Show loading for signups
        var loadingDialog = bootbox.dialog({
            message: '<div style="text-align: center;"><i class="fa fa-spinner fa-spin" style="font-size: 24px;"></i><br><br>Loading signup details...</div>',
            closeButton: false
        });
        
        adminFactory.getSignupDetails($scope.currentPlan.id, detail.training_course_id).then(function(response) {
            loadingDialog.modal('hide');
            
            if (response.data.status === 'success' && response.data.signups && response.data.signups.length > 0) {
                var signups = response.data.signups;
                
                // Group by department and division
                var deptGroups = {};
                signups.forEach(function(signup) {
                    var deptKey = signup.dept_id + '_' + signup.dept_name;
                    if (!deptGroups[deptKey]) {
                        deptGroups[deptKey] = {
                            dept_name: signup.dept_name,
                            divisions: {}
                        };
                    }
                    
                    var divKey = signup.div_id + '_' + signup.div_name;
                    if (!deptGroups[deptKey].divisions[divKey]) {
                        deptGroups[deptKey].divisions[divKey] = {
                            div_name: signup.div_name,
                            participants: []
                        };
                    }
                    
                    // Add all participants for this division
                    signup.participants.forEach(function(participant) {
                        deptGroups[deptKey].divisions[divKey].participants.push(participant);
                    });
                });
                
                // Build signups table
                modalContent += '<div style="max-height: 300px; overflow-y: auto;">';
                modalContent += '<table class="table table-bordered" style="font-size: 13px; margin-bottom: 0;">';
                modalContent += '<thead>';
                modalContent += '<tr style="background-color: #337ab7; color: white;">';
                modalContent += '<th style="padding: 8px; background-color: #337ab7; color: white;">Department</th>';
                modalContent += '<th style="padding: 8px; background-color: #337ab7; color: white;">Division</th>';
                modalContent += '<th style="padding: 8px; background-color: #337ab7; color: white;">Employee Code</th>';
                modalContent += '<th style="padding: 8px; background-color: #337ab7; color: white;">Name</th>';
                modalContent += '</tr>';
                modalContent += '</thead>';
                modalContent += '<tbody>';
                
                Object.keys(deptGroups).forEach(function(deptKey) {
                    var dept = deptGroups[deptKey];
                    var deptRowSpan = 0;
                    
                    // Calculate total department rowspan
                    Object.keys(dept.divisions).forEach(function(divKey) {
                        deptRowSpan += dept.divisions[divKey].participants.length;
                    });
                    
                    var deptFirstRow = true;
                    
                    Object.keys(dept.divisions).forEach(function(divKey) {
                        var div = dept.divisions[divKey];
                        var divRowSpan = div.participants.length;
                        
                        div.participants.forEach(function(participant, pIndex) {
                            modalContent += '<tr>';
                            
                            // Department column (only on first row of department)
                            if (deptFirstRow) {
                                modalContent += '<td rowspan="' + deptRowSpan + '" style="vertical-align: middle; font-weight: bold; padding: 8px;">' + dept.dept_name + '</td>';
                                deptFirstRow = false;
                            }
                            
                            // Division column (only on first row of division)
                            if (pIndex === 0) {
                                modalContent += '<td rowspan="' + divRowSpan + '" style="vertical-align: middle; padding: 8px;">' + div.div_name + '</td>';
                            }
                            
                            // Employee code and name (on every row)
                            modalContent += '<td style="padding: 8px;">' + participant.emp_code + '</td>';
                            modalContent += '<td style="padding: 8px;">' + participant.emp_name + '</td>';
                            modalContent += '</tr>';
                        });
                    });
                });
                
                modalContent += '</tbody>';
                modalContent += '</table>';
                modalContent += '</div>';
            } else {
                modalContent += '<p class="text-muted">No signup details found</p>';
            }
            
            modalContent += '</div>';
            
            var dialog = bootbox.dialog({
                title: '<i class="fa fa-info-circle"></i> ' + detail.course_title,
                message: modalContent,
                size: 'large',
                buttons: {
                    ok: {
                        label: '<i class="fa fa-times"></i> Close',
                        className: 'btn-primary'
                    }
                }
            });
            
            // Add click handler for View buttons
            dialog.on('shown.bs.modal', function() {
                $('.view-participants-btn').off('click').on('click', function() {
                    var scheduleId = $(this).data('schedule-id');
                    var detailId = $(this).data('detail-id');
                    $scope.viewEnrolledParticipants(scheduleId, detailId, detail.course_title);
                });
            });
            
            // Clean up body styles when modal closes
            dialog.on('hidden.bs.modal', function() {
                $('body').css({
                    'padding-right': '',
                    'margin-right': '',
                    'overflow': ''
                }).removeClass('modal-open');
                $('.modal-backdrop').remove();
            });
        }, function(error) {
            loadingDialog.modal('hide');
            console.error('Error fetching signup details:', error);
            modalContent += '<p class="text-danger">Error loading signup details</p>';
            modalContent += '</div>';
            
            bootbox.dialog({
                title: '<i class="fa fa-info-circle"></i> ' + detail.course_title,
                message: modalContent,
                size: 'large',
                buttons: {
                    ok: {
                        label: '<i class="fa fa-times"></i> Close',
                        className: 'btn-primary'
                    }
                }
            });
        });
    };
    
    // View enrolled participants for a specific schedule
    $scope.viewEnrolledParticipants = function(scheduleId, detailId, courseTitle) {
        var loadingDialog = bootbox.dialog({
            message: '<div style="text-align: center;"><i class="fa fa-spinner fa-spin" style="font-size: 24px;"></i><br><br>Loading participants...</div>',
            closeButton: false
        });
        
        adminFactory.getEnrolledParticipants($scope.currentPlan.id, detailId, scheduleId).then(function(response) {
            loadingDialog.modal('hide');
            
            if (response.data.status === 'success' && response.data.participants && response.data.participants.length > 0) {
                var participants = response.data.participants;
                
                var participantContent = '<div style="padding: 15px;">';
                participantContent += '<h5 style="color: #337ab7; margin-top: 0;"><i class="fa fa-users"></i> Enrolled Participants</h5>';
                participantContent += '<div style="max-height: 400px; overflow-y: auto;">';
                participantContent += '<table class="table table-bordered table-striped" style="font-size: 13px; margin-bottom: 0;">';
                participantContent += '<thead>';
                participantContent += '<tr style="background-color: #337ab7; color: white;">';
                participantContent += '<th style="padding: 8px; background-color: #337ab7; color: white;">#</th>';
                participantContent += '<th style="padding: 8px; background-color: #337ab7; color: white;">Employee Code</th>';
                participantContent += '<th style="padding: 8px; background-color: #337ab7; color: white;">Name</th>';
                participantContent += '<th style="padding: 8px; background-color: #337ab7; color: white;">Department</th>';
                participantContent += '<th style="padding: 8px; background-color: #337ab7; color: white;">Division</th>';
                participantContent += '</tr>';
                participantContent += '</thead>';
                participantContent += '<tbody>';
                
                participants.forEach(function(participant, index) {
                    participantContent += '<tr>';
                    participantContent += '<td style="padding: 8px; text-align: center;">' + (index + 1) + '</td>';
                    participantContent += '<td style="padding: 8px;">' + (participant.emp_code || '-') + '</td>';
                    participantContent += '<td style="padding: 8px;">' + (participant.emp_name || '-') + '</td>';
                    participantContent += '<td style="padding: 8px;">' + (participant.dept_name || '-') + '</td>';
                    participantContent += '<td style="padding: 8px;">' + (participant.div_name || '-') + '</td>';
                    participantContent += '</tr>';
                });
                
                participantContent += '</tbody>';
                participantContent += '</table>';
                participantContent += '</div>';
                participantContent += '</div>';
                
                var participantDialog = bootbox.dialog({
                    title: '<i class="fa fa-list-alt"></i> ' + courseTitle + ' - Schedule Participants',
                    message: participantContent,
                    size: 'large',
                    buttons: {
                        ok: {
                            label: '<i class="fa fa-times"></i> Close',
                            className: 'btn-primary'
                        }
                    }
                });
                
                // Clean up body styles when modal closes
                participantDialog.on('hidden.bs.modal', function() {
                    $('body').css({
                        'padding-right': '',
                        'margin-right': '',
                        'overflow': ''
                    }).removeClass('modal-open');
                    $('.modal-backdrop').remove();
                });
            } else {
                bootbox.alert('No participants found for this schedule.');
            }
        }, function(error) {
            loadingDialog.modal('hide');
            console.error('Error fetching schedule participants:', error);
            bootbox.alert('Error loading participants. Please try again.');
        });
    };

    // Load plan for editing
    function loadPlanForEdit(planId) {
        adminFactory.getTrainingPlanById(planId).then(function(result) {
            if (result.data && result.data.status === 'success') {
                $scope.currentPlan = result.data.plan;
                
                // Ensure status is set, default to 'Draft' if missing
                if (!$scope.currentPlan.status) {
                    $scope.currentPlan.status = 'Draft';
                }
                
                // Auto-enable consolidate filter when status is not FP or D
                if ($scope.currentPlan.status && $scope.currentPlan.status !== 'FP' && $scope.currentPlan.status !== 'D') {
                    $scope.filterSignupsOnly = true;
                }
                
                $scope.planDetails = result.data.details;
                
                console.log('===== LOADING PLAN FOR EDIT =====');
                console.log('Full API response:', result.data);
                console.log('Plan details count:', $scope.planDetails.length);
                
                // Log each detail's schedules
                $scope.planDetails.forEach(function(detail, index) {
                    console.log('Detail ' + index + ' (ID: ' + detail.id + '):');
                    console.log('  - Course:', detail.course_title);
                    console.log('  - Schedules type:', typeof detail.schedules);
                    console.log('  - Schedules value:', detail.schedules);
                    console.log('  - Is array?', Array.isArray(detail.schedules));
                    if (Array.isArray(detail.schedules)) {
                        console.log('  - Schedules count:', detail.schedules.length);
                    }
                });
                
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
                    // Debug class time
                    console.log('Detail ID:', detail.id, 'Course:', detail.course_title);
                    console.log('  class_time_from:', detail.class_time_from, 'type:', typeof detail.class_time_from);
                    console.log('  class_time_to:', detail.class_time_to, 'type:', typeof detail.class_time_to);
                    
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
                    
                    // Keep class_time_from and class_time_to as strings (HH:MM format for HTML5 time input)
                    // HTML5 time inputs expect "HH:MM" format, not Date objects
                    if (detail.class_time_from) {
                        // Ensure it's in HH:MM format (remove seconds if present)
                        detail.class_time_from = detail.class_time_from.substring(0, 5);
                    }
                    if (detail.class_time_to) {
                        // Ensure it's in HH:MM format (remove seconds if present)
                        detail.class_time_to = detail.class_time_to.substring(0, 5);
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
                    
                    // Initialize schedules array if not present
                    if (!detail.schedules) {
                        detail.schedules = [];
                    } else if (typeof detail.schedules === 'string') {
                        // Parse JSON string with automatic cleaning of NULL bytes and control characters
                        try {
                            // Optimized: Single regex pass to remove all problematic characters
                            // Removes: NULL bytes, control chars (0x00-0x08, 0x0B-0x0C, 0x0E-0x1F, 0x7F)
                            // Preserves: tab(0x09), newline(0x0A), carriage return(0x0D) for valid JSON
                            var cleanedJSON = detail.schedules.replace(/[\x00-\x08\x0B-\x0C\x0E-\x1F\x7F]/g, '');
                            detail.schedules = JSON.parse(cleanedJSON);
                        } catch(e) {
                            console.error('Detail ' + detail.id + ' - JSON parse error:', e.message);
                            detail.schedules = [];
                        }
                    }
                    
                    // Ensure it's an array and process schedule times/dates
                    if (!Array.isArray(detail.schedules)) {
                        detail.schedules = [];
                    } else if (detail.schedules.length > 0) {
                        // Clean up schedule times and dates
                        detail.schedules.forEach(function(schedule) {
                            // Convert datetime strings to HH:MM format
                            if (schedule.class_time_from) {
                                schedule.class_time_from = extractTimeFromDateTime(schedule.class_time_from);
                            }
                            if (schedule.class_time_to) {
                                schedule.class_time_to = extractTimeFromDateTime(schedule.class_time_to);
                            }
                            
                            // Sort dates within each schedule (earliest to latest)
                            if (schedule.plan_dates) {
                                schedule.plan_dates = sortDatesInSchedule(schedule.plan_dates);
                            }
                            if (schedule.actual_dates) {
                                schedule.actual_dates = sortDatesInSchedule(schedule.actual_dates);
                            }
                            
                            // Convert date arrays to comma-separated strings
                            if (Array.isArray(schedule.plan_dates)) {
                                schedule.plan_dates = schedule.plan_dates.join(',');
                            }
                            if (Array.isArray(schedule.actual_dates)) {
                                schedule.actual_dates = schedule.actual_dates.join(',');
                            }
                        });
                        
                        // Sort all schedules by earliest date (chronological order)
                        detail.schedules = sortSchedulesByDate(detail.schedules);
                    }
                    
                    // Initialize schedule form state for inline calendars
                    detail.showScheduleForm = false;
                    detail.planDates = [];
                    detail.actualDates = [];
                    detail.collapsed = true;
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
                
                // Convert date strings to Date objects for Angular date filter
                if ($scope.currentPlan.reviewed_date) {
                    $scope.currentPlan.reviewed_date = new Date($scope.currentPlan.reviewed_date);
                }
                if ($scope.currentPlan.noted_date) {
                    $scope.currentPlan.noted_date = new Date($scope.currentPlan.noted_date);
                }
                if ($scope.currentPlan.vp_approved_date) {
                    $scope.currentPlan.vp_approved_date = new Date($scope.currentPlan.vp_approved_date);
                }
                if ($scope.currentPlan.aspac_approved_date) {
                    $scope.currentPlan.aspac_approved_date = new Date($scope.currentPlan.aspac_approved_date);
                }
                if ($scope.currentPlan.alkhemy_approved_date) {
                    $scope.currentPlan.alkhemy_approved_date = new Date($scope.currentPlan.alkhemy_approved_date);
                }
                if ($scope.currentPlan.superhawk_approved_date) {
                    $scope.currentPlan.superhawk_approved_date = new Date($scope.currentPlan.superhawk_approved_date);
                }
                if ($scope.currentPlan.created_at) {
                    $scope.currentPlan.created_at = new Date($scope.currentPlan.created_at);
                }
                
                // Auto-enable consolidate filter when status is not FP or D
                if ($scope.currentPlan.status && $scope.currentPlan.status !== 'FP' && $scope.currentPlan.status !== 'D') {
                    $scope.filterSignupsOnly = true;
                }
                
                console.log('Current Plan Data:', $scope.currentPlan);
                console.log('Prepared by name:', $scope.currentPlan.prepared_by_name);
                console.log('Noted by name:', $scope.currentPlan.noted_by_name);
                console.log('VP Approver:', $scope.currentPlan.vp_approver_name);
                console.log('ASPAC Approver:', $scope.currentPlan.aspac_approver_name);
                
                // Sort by ID in ascending order
                $scope.planDetails.sort(function(a, b) {
                    return (parseInt(a.id) || 0) - (parseInt(b.id) || 0);
                });
                
                // Parse schedules and aggregate dates for view
                $scope.planDetails.forEach(function(detail) {
                    // Parse schedules JSON
                    if (detail.schedules && typeof detail.schedules === 'string') {
                        try {
                            var cleanedJSON = detail.schedules.replace(/[\x00-\x08\x0B-\x0C\x0E-\x1F\x7F]/g, '');
                            detail.schedules = JSON.parse(cleanedJSON);
                        } catch(e) {
                            console.error('Error parsing schedules for detail', detail.id, ':', e);
                            detail.schedules = [];
                        }
                    }
                    
                    if (!Array.isArray(detail.schedules)) {
                        detail.schedules = [];
                    }
                    
                    // Aggregate all plan_dates and actual_dates from schedules
                    var allPlanDates = [];
                    var allActualDates = [];
                    
                    detail.schedules.forEach(function(schedule) {
                        // Collect plan dates
                        if (schedule.plan_dates) {
                            var planDates = schedule.plan_dates.split(',').map(function(d) {
                                return d.trim();
                            }).filter(function(d) {
                                return d.length > 0;
                            });
                            allPlanDates = allPlanDates.concat(planDates);
                        }
                        
                        // Collect actual dates
                        if (schedule.actual_dates) {
                            var actualDates = schedule.actual_dates.split(',').map(function(d) {
                                return d.trim();
                            }).filter(function(d) {
                                return d.length > 0;
                            });
                            allActualDates = allActualDates.concat(actualDates);
                        }
                    });
                    
                    // Remove duplicates and sort
                    allPlanDates = allPlanDates.filter(function(date, index, self) {
                        return self.indexOf(date) === index;
                    }).sort();
                    
                    allActualDates = allActualDates.filter(function(date, index, self) {
                        return self.indexOf(date) === index;
                    }).sort();
                    
                    // Set aggregated dates for view display
                    detail.plan_dates = allPlanDates;
                    detail.actual_plan_dates = allActualDates;
                    
                    // Parse participants list
                    if (detail.participants && typeof detail.participants === 'string') {
                        detail.participantsList = detail.participants.split(',').map(function(p) {
                            return p.trim();
                        });
                    }
                    
                    // Format dates for display (group same-months with &)
                    detail.planDatesFormatted = formatDatesWithAmpersand(detail.plan_dates);
                    detail.actualDatesFormatted = formatDatesWithAmpersand(detail.actual_plan_dates);

                    // Dev helper: log formatted dates for quick verification
                    console.log('Detail', detail.id, '- Schedules count:', detail.schedules.length);
                    console.log('Detail', detail.id, '- Plan dates:', allPlanDates.length, 'Actual dates:', allActualDates.length);
                    console.log('Detail', detail.id, '- Formatted PlanDates:', detail.planDatesFormatted);
                    console.log('Detail', detail.id, '- Formatted ActualDates:', detail.actualDatesFormatted);
                });
                
                // Update grouped details for print layout
                updateGroupedDetails();
                
                console.log('Plan details loaded:', $scope.currentPlan, $scope.planDetails);
                
                // ADDED: November 27, 2025 - Load all training requests for this master plan
                loadMasterPlanRequests(planId);
            }
        }, function(error) {
            console.error('Error loading plan details:', error);
            bootbox.alert('Error loading plan details. Please try again.');
        });
    }
    
    // ADDED: November 27, 2025 - Load all training requests for master training plan
    function loadMasterPlanRequests(planId) {
        console.log('Loading master plan requests for plan ID:', planId);
        adminFactory.getMasterTrainingPlanRequests(planId).then(function(result) {
            if (result.data && result.data.success) {
                $scope.masterPlanRequests = result.data.requests || [];
                console.log('Master plan requests loaded:', $scope.masterPlanRequests.length);
            } else {
                $scope.masterPlanRequests = [];
                console.log('No training requests found for this master plan');
            }
        }, function(error) {
            console.error('Error loading master plan requests:', error);
            $scope.masterPlanRequests = [];
        });
    }

    // Filter for consolidate (show only courses with signups)
    $scope.filterSignupsOnly = false;
    $scope.signupFilter = function(detail) {
        if (!$scope.filterSignupsOnly) {
            return true; // Show all courses
        }
        return detail.signup_count && detail.signup_count > 0;
    };
    
    // Check if there are any courses with signups (for consolidate message)
    $scope.hasCoursesWithSignups = function() {
        if (!$scope.groupedPlanDetails || !$scope.filterSignupsOnly) {
            return true; // Don't show message if not filtering
        }
        
        // Check if any group has courses with signups
        return $scope.groupedPlanDetails.some(function(group) {
            return group.details && group.details.some(function(detail) {
                return detail.signup_count && detail.signup_count > 0;
            });
        });
    };

    // Navigate to form page
    $scope.addNewPlan = function() {
        // Get next year (the default year for new plans)
        var nextYear = new Date().getFullYear() + 1;
        
        console.log('Checking for existing plans for year:', nextYear);
        console.log('Available plans:', $scope.trainingPlans);
        
        // Check if a master plan already exists for the next year
        if ($scope.trainingPlans && $scope.trainingPlans.length > 0) {
            var existingPlan = $scope.trainingPlans.find(function(plan) {
                console.log('Checking plan year:', plan.tp_year, 'Type:', typeof plan.tp_year);
                // Compare both as strings and numbers to handle both cases
                return parseInt(plan.tp_year, 10) === nextYear || String(plan.tp_year) === String(nextYear);
            });
            
            console.log('Found existing plan:', existingPlan);
            
            if (existingPlan) {
                bootbox.alert({
                    message: 'A Master Training Plan already exists for the next year (' + nextYear + ').<br><br>Please edit the existing plan instead.',
                    size: 'small'
                });
                return;
            }
        }
        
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

    // ADDED: October 24, 2025 - Open course selection modal
    // Group courses for Angular-based selection
    function groupCoursesForSelection() {
        var groupedCourses = {};
        var types = [];
        
        // Get IDs of already selected courses from planDetails (including unsaved ones)
        var selectedCourseIds = $scope.planDetails.map(function(detail) {
            return parseInt(detail.training_course_id);
        });
        
        $scope.trainingCourses.forEach(function(course) {
            // Skip if course is already selected in planDetails (checks both saved and unsaved)
            if (selectedCourseIds.indexOf(parseInt(course.id)) !== -1) {
                return; // Skip this course
            }
            
            var typeId, typeName;
            
            // If type_id is null, group by code prefix (IHS/OTS)
            if (!course.type_id || course.type_id === null) {
                var codePrefix = course.code ? course.code.split('-')[0] : 'Other';
                
                if (codePrefix === 'IHS') {
                    typeId = 'IHS';
                    typeName = 'In-house';
                } else if (codePrefix === 'OTS') {
                    typeId = 'OTS';
                    typeName = 'Outsourced';
                } else {
                    typeId = 'Other';
                    typeName = 'Other';
                }
            } else {
                // Use type_id and type_name from training_type
                typeId = course.type_id;
                typeName = course.type || 'Other';
            }
            
            if (!groupedCourses[typeId]) {
                groupedCourses[typeId] = {
                    id: typeId,
                    name: typeName,
                    courses: [],
                    allSelected: false,
                    expanded: false
                };
                types.push(groupedCourses[typeId]);
            }
            
            // Reset selection state
            course.isSelected = false;
            groupedCourses[typeId].courses.push(course);
        });
        
        // Sort by type ID
        types.sort(function(a, b) {
            // Handle string type IDs (IHS, OTS) separately
            var aIsString = typeof a.id === 'string' && isNaN(a.id);
            var bIsString = typeof b.id === 'string' && isNaN(b.id);
            
            if (aIsString && bIsString) {
                // Both are strings, sort alphabetically
                return a.id.localeCompare(b.id);
            } else if (aIsString) {
                // String types come after numeric types
                return 1;
            } else if (bIsString) {
                // String types come after numeric types
                return -1;
            } else {
                // Both are numeric, sort numerically
                var aId = parseInt(a.id) || 999999;
                var bId = parseInt(b.id) || 999999;
                return aId - bId;
            }
        });
        
        return types;
    }
    
    // Watch for training courses changes and update grouped courses
    $scope.$watch('trainingCourses', function(newVal) {
        if (newVal && newVal.length > 0) {
            $scope.groupedCourses = groupCoursesForSelection();
            // Expand first classification by default
            if ($scope.groupedCourses.length > 0) {
                $scope.groupedCourses[0].expanded = true;
            }
        }
    });
    
    // Toggle all courses in a classification (Select All button)
    $scope.toggleAllCoursesInClassification = function(classification) {
        console.log('Select All clicked for:', classification.name);
        console.log('Number of courses:', classification.courses.length);
        
        // Expand the card
        classification.expanded = true;
        
        // Set all to true (Select All)
        classification.allSelected = true;
        
        // Use $timeout to ensure Angular digest cycle processes this
        $timeout(function() {
            classification.courses.forEach(function(course) {
                course.isSelected = true;
            });
            console.log('All courses selected:', classification.courses.filter(function(c) { return c.isSelected; }).length);
        }, 0);
    };
    
    // Update classification "Select All" checkbox based on individual course selections
    $scope.updateClassificationSelectAll = function(classification) {
        var allSelected = classification.courses.every(function(course) {
            return course.isSelected;
        });
        classification.allSelected = allSelected;
    };
    
    // Uncheck all courses in a classification
    $scope.uncheckAllInClassification = function(classification) {
        console.log('Uncheck All clicked for:', classification.name);
        
        classification.allSelected = false;
        
        // Use $timeout to ensure Angular digest cycle processes this
        $timeout(function() {
            classification.courses.forEach(function(course) {
                course.isSelected = false;
            });
            console.log('All courses unchecked');
        }, 0);
    };
    
    // Cancel course selection and reset
    $scope.cancelCourseSelection = function() {
        // Reset all selections
        $scope.groupedCourses.forEach(function(classification) {
            classification.allSelected = false;
            classification.courses.forEach(function(course) {
                course.isSelected = false;
            });
        });
        $scope.showCourseSelection = false;
    };
    
    // Add selected courses to plan
    // Close course selection panel
    $scope.closeCourseSelection = function() {
        // Reset all selections
        $scope.groupedCourses.forEach(function(type) {
            type.allSelected = false;
            type.courses.forEach(function(course) {
                course.isSelected = false;
            });
        });
        $scope.showCourseSelection = false;
    };

    // Check if any courses are selected
    $scope.hasSelectedCourses = function() {
        if (!$scope.groupedCourses) return false;
        
        return $scope.groupedCourses.some(function(type) {
            return type.courses.some(function(course) {
                return course.isSelected;
            });
        });
    };
    
    // Open course selection (toggles Angular panel)
    $scope.openCourseSelectionModal = function() {
        // Reinitialize grouped courses to ensure clean state
        $scope.groupedCourses = groupCoursesForSelection();
        // Expand first classification by default
        if ($scope.groupedCourses.length > 0) {
            $scope.groupedCourses[0].expanded = true;
        }
        $scope.showCourseSelection = true;
    };

    // ADDED: October 24, 2025 - Group trainings by type
    function updateGroupedPlanDetails() {
        console.log('Updating grouped plan details...');
        if (!$scope.planDetails || $scope.planDetails.length === 0) {
            $scope.groupedPlanDetails = [];
            return;
        }

        console.log('Plan details to group:', $scope.planDetails.length);
        // Log the first few planDetails to see their structure
        $scope.planDetails.forEach(function(detail, index) {
            if (index < 3) {
                console.log('Plan detail', index, ':', detail);
            }
        });

        var groupMap = {};
        var displayIndex = 1;

        $scope.planDetails.forEach(function(detail) {
            var typeId, typeName;
            
            // If type_id is null, group by code prefix (IHS/OTS)
            if (!detail.type_id || detail.type_id === null) {
                var codePrefix = detail.code ? detail.code.split('-')[0] : 'other';
                
                if (codePrefix === 'IHS') {
                    typeId = 'IHS';
                    typeName = 'In-house';
                } else if (codePrefix === 'OTS') {
                    typeId = 'OTS';
                    typeName = 'Outsourced';
                } else {
                    typeId = 'other';
                    typeName = 'Other';
                }
            } else {
                typeId = detail.type_id;
                typeName = detail.type_name || 'Other';
            }

            if (!groupMap[typeId]) {
                groupMap[typeId] = {
                    type_id: typeId,
                    type_name: typeName,
                    details: [],
                    collapsed: true
                };
            }

            detail.displayIndex = displayIndex++;
            groupMap[typeId].details.push(detail);
        });

        // Convert map to array and sort by type ID
        $scope.groupedPlanDetails = Object.values(groupMap).sort(function(a, b) {
            // Handle string type IDs (IHS, OTS) separately
            var aIsString = typeof a.type_id === 'string' && isNaN(a.type_id);
            var bIsString = typeof b.type_id === 'string' && isNaN(b.type_id);
            
            if (aIsString && bIsString) {
                return a.type_id.localeCompare(b.type_id);
            } else if (aIsString) {
                return 1;
            } else if (bIsString) {
                return -1;
            } else {
                var aId = parseInt(a.type_id) || 999999;
                var bId = parseInt(b.type_id) || 999999;
                return aId - bId;
            }
        });

        console.log('Grouped plan details:', $scope.groupedPlanDetails);
    }

    // Helper function to sort schedules by earliest date (chronological order)
    function sortSchedulesByDate(schedules) {
        if (!schedules || !Array.isArray(schedules) || schedules.length === 0) {
            return schedules;
        }
        
        return schedules.sort(function(a, b) {
            // Get the earliest date from plan_dates or actual_dates
            var getEarliestDate = function(schedule) {
                var dates = [];
                
                // Parse plan_dates
                if (schedule.plan_dates) {
                    var planDates = schedule.plan_dates.split(',').map(function(d) {
                        return new Date(d.trim());
                    }).filter(function(d) {
                        return !isNaN(d.getTime());
                    });
                    dates = dates.concat(planDates);
                }
                
                // Parse actual_dates
                if (schedule.actual_dates) {
                    var actualDates = schedule.actual_dates.split(',').map(function(d) {
                        return new Date(d.trim());
                    }).filter(function(d) {
                        return !isNaN(d.getTime());
                    });
                    dates = dates.concat(actualDates);
                }
                
                // Return earliest date or null
                if (dates.length === 0) {
                    return null;
                }
                
                return new Date(Math.min.apply(null, dates));
            };
            
            var dateA = getEarliestDate(a);
            var dateB = getEarliestDate(b);
            
            // Handle null dates (schedules without dates go to the end)
            if (!dateA && !dateB) return 0;
            if (!dateA) return 1;
            if (!dateB) return -1;
            
            // Sort by earliest date (ascending - earliest first)
            return dateA - dateB;
        });
    }

    // Helper function to sort dates within a schedule and return earliest to latest
    function sortDatesInSchedule(dateString) {
        if (!dateString) return dateString;
        
        var dates = dateString.split(',').map(function(d) {
            return d.trim();
        }).filter(function(d) {
            return d.length > 0;
        });
        
        // Sort dates chronologically
        dates.sort(function(a, b) {
            return new Date(a) - new Date(b);
        });
        
        return dates.join(',');
    }

    // Watch planDetails and update grouped version
    $scope.$watch('planDetails', function(newVal, oldVal) {
        if (newVal !== oldVal) {
            updateGroupedPlanDetails();
        }
    }, true);

    // Remove training from grouped display
    $scope.removeTrainingFromGroup = function(group, index) {
        bootbox.confirm('Are you sure you want to remove this training?', function(result) {
            if (result) {
                $scope.$apply(function() {
                    var detail = group.details[index];
                    // Find in planDetails and remove
                    var planIndex = $scope.planDetails.indexOf(detail);
                    if (planIndex > -1) {
                        $scope.planDetails.splice(planIndex, 1);
                    }
                });
            }
        });
    };

    // Remove training detail from table view
    $scope.removeTrainingDetail = function(index) {
        bootbox.confirm('Are you sure you want to remove this training?', function(result) {
            if (result) {
                $scope.$apply(function() {
                    $scope.planDetails.splice(index, 1);
                });
            }
        });
    };

    // Edit training detail - opens modal with full form
    $scope.editTrainingDetail = function(detail, index) {
        // Store the detail being edited
        $scope.editingDetail = detail;
        $scope.editingDetailOriginalIndex = index;
        
        // Create modal HTML structure matching the hidden section
        var modalHtml = '<div class="modal fade" id="editTrainingModal" tabindex="-1" role="dialog">';
        modalHtml += '<div class="modal-dialog modal-lg" style="width: 90%; max-width: 1200px; height: 90vh; margin: 20px auto;" role="document">';
        modalHtml += '<div class="modal-content" style="height: 100%; display: flex; flex-direction: column;">';
        
        // Modal Header
        modalHtml += '<div class="modal-header" style="background-color: #337ab7; color: white; flex-shrink: 0;">';
        modalHtml += '<button type="button" class="close" data-dismiss="modal" style="color: white;"><span>&times;</span></button>';
        modalHtml += '<h4 class="modal-title"><i class="fa fa-edit"></i> Edit Training - ' + detail.course_code + '</h4>';
        modalHtml += '</div>';
        
        // Modal Body with scrollable content
        modalHtml += '<div class="modal-body" style="flex: 1; overflow-y: auto; overflow-x: hidden; padding: 20px;">';
        
        // Include the training detail form (copied from the hidden section)
        modalHtml += '<div class="row">';
        
        // Training Course (Read-only display)
        modalHtml += '<div class="col-md-6">';
        modalHtml += '<div class="form-group">';
        modalHtml += '<label>Training Course</label>';
        modalHtml += '<input type="text" class="form-control" ng-value="editingDetail.course_code + \' - \' + editingDetail.course_title" readonly style="background-color: #f9f9f9;">';
        modalHtml += '</div>';
        modalHtml += '</div>';
        
        // Class Hours (Auto-filled)
        modalHtml += '<div class="col-md-3">';
        modalHtml += '<div class="form-group">';
        modalHtml += '<label>Class Hours</label>';
        modalHtml += '<input type="number" class="form-control" ng-model="editingDetail.class_hours" step="0.5" readonly style="background-color: #f9f9f9;">';
        modalHtml += '</div>';
        modalHtml += '</div>';
        
        modalHtml += '</div>'; // End row
        
        modalHtml += '<div class="row">';
        
        // Project Classes Count
        modalHtml += '<div class="col-md-6">';
        modalHtml += '<div class="form-group">';
        modalHtml += '<label>Project Classes Count (Total Schedules)</label>';
        modalHtml += '<input type="number" class="form-control" ng-model="editingDetail.project_classes_count" min="1" readonly style="background-color: #f5f5f5;">';
        modalHtml += '</div>';
        modalHtml += '</div>';
        
        // Total Signups - Only show when status is FP
        if ($scope.isEditMode && $scope.currentPlan.status === 'FP') {
            modalHtml += '<div class="col-md-6">';
            modalHtml += '<div class="form-group">';
            modalHtml += '<label>Total Signups</label>';
            modalHtml += '<div style="display: flex; align-items: center; gap: 10px;">';
            modalHtml += '<input type="text" class="form-control" ng-value="editingDetail.signup_count || 0" readonly style="background-color: #f9f9f9; font-weight: bold; width: 100px;">';
            modalHtml += '<button type="button" class="btn btn-primary btn-sm" ng-click="viewSignupDetails(editingDetail)" ng-if="editingDetail.signup_count > 0">';
            modalHtml += '<i class="fa fa-eye"></i> View';
            modalHtml += '</button>';
            modalHtml += '</div>';
            modalHtml += '</div>';
            modalHtml += '</div>';
        }
        
        modalHtml += '</div>'; // End row
        
        modalHtml += '<div class="row">';
        
        // Target Participants
        modalHtml += '<div class="col-md-12">';
        modalHtml += '<div class="form-group">';
        modalHtml += '<label>Target Participants (Optional)</label>';
        modalHtml += '<textarea class="form-control" ng-model="editingDetail.participants" rows="2"></textarea>';
       
        modalHtml += '</div>';
        modalHtml += '</div>';
        
        modalHtml += '</div>'; // End row
        
        // SCHEDULES SECTION - Always show schedules
        modalHtml += '<hr style="margin: 20px 0;">';
        modalHtml += '<div class="row">';
        modalHtml += '<div class="col-md-12">';
        modalHtml += '<h5 style="margin-bottom: 15px;">';
        modalHtml += '<i class="fa fa-calendar"></i> Schedules';
        modalHtml += '<button type="button" class="btn btn-primary btn-sm pull-right" ng-click="showScheduleForm(editingDetail)" ng-if="!editingDetail.showScheduleForm">';
        modalHtml += '<i class="fa fa-plus"></i> Add Schedule';
            modalHtml += '</button>';
            modalHtml += '</h5>';
            
            // Include the schedule form and calendar from the hidden section
            modalHtml += '<div ng-show="editingDetail.showScheduleForm" style="border: 2px solid #2196f3; border-radius: 4px; padding: 15px; margin-bottom: 20px; background-color: #e3f2fd;">';
            modalHtml += '<h5 style="margin-top: 0; color: #2196f3;"><i class="fa fa-calendar-plus-o"></i> {{editingDetail.editingScheduleIndex !== null ? "Edit" : "Add"}} Schedule</h5>';
            
            // Time and Participants Fields Row
            modalHtml += '<div class="row" style="margin-bottom: 15px;">';
            modalHtml += '<div class="col-md-4">';
            modalHtml += '<label>Time From</label>';
            modalHtml += '<input type="time" class="form-control" ng-model="editingDetail.scheduleTimeFrom" ng-change="validateCurrentScheduleHours(editingDetail)">';
            modalHtml += '</div>';
            modalHtml += '<div class="col-md-4">';
            modalHtml += '<label>Time To</label>';
            modalHtml += '<input type="time" class="form-control" ng-model="editingDetail.scheduleTimeTo" ng-change="validateCurrentScheduleHours(editingDetail)">';
            modalHtml += '</div>';
            modalHtml += '<div class="col-md-4">';
            modalHtml += '<label>Max Slots</label>';
            modalHtml += '<input type="number" class="form-control" ng-model="editingDetail.scheduleParticipants" placeholder="e.g., 10 (optional)" min="1" value="10">';
            modalHtml += '</div>';
            modalHtml += '</div>';
            
            // Calendar for Plan Dates
            modalHtml += '<div class="row">';
            modalHtml += '<div class="col-md-12">';
            modalHtml += '<div style="border: 2px solid #4caf50; border-radius: 4px; padding: 10px; background-color: #f1f8e9;">';
            modalHtml += '<h6 style="margin-top: 0; color: #4caf50;"><i class="fa fa-calendar"></i> Plan Dates</h6>';
            
            // Instructions when times are not set
            modalHtml += '<div ng-show="!editingDetail.scheduleTimeFrom || !editingDetail.scheduleTimeTo" class="alert alert-warning" style="margin-bottom: 10px; padding: 8px; font-size: 12px;">';
            modalHtml += '<i class="fa fa-info-circle"></i> <strong>Please set both Time From and Time To above before selecting dates.</strong>';
            modalHtml += '</div>';
            
            // Month Navigation
            modalHtml += '<div style="text-align: center; margin-bottom: 10px;">';
            modalHtml += '<button type="button" class="btn btn-xs btn-default" ng-click="prevPlanMonth(editingDetail)">&lt;</button>';
            modalHtml += '<strong style="margin: 0 10px;">{{editingDetail.planCalendarMonth}} {{editingDetail.planCalendarYear}}</strong>';
            modalHtml += '<button type="button" class="btn btn-xs btn-default" ng-click="nextPlanMonth(editingDetail)">&gt;</button>';
            modalHtml += '</div>';
            
            // Calendar Grid
            modalHtml += '<table style="width: 100%; border-collapse: collapse;">';
            modalHtml += '<thead><tr>';
            modalHtml += '<th style="text-align: center; padding: 5px; font-size: 11px;">Sun</th>';
            modalHtml += '<th style="text-align: center; padding: 5px; font-size: 11px;">Mon</th>';
            modalHtml += '<th style="text-align: center; padding: 5px; font-size: 11px;">Tue</th>';
            modalHtml += '<th style="text-align: center; padding: 5px; font-size: 11px;">Wed</th>';
            modalHtml += '<th style="text-align: center; padding: 5px; font-size: 11px;">Thu</th>';
            modalHtml += '<th style="text-align: center; padding: 5px; font-size: 11px;">Fri</th>';
            modalHtml += '<th style="text-align: center; padding: 5px; font-size: 11px;">Sat</th>';
            modalHtml += '</tr></thead>';
            modalHtml += '<tbody>';
            modalHtml += '<tr ng-repeat="week in editingDetail.planCalendarWeeks track by $index">';
            modalHtml += '<td ng-repeat="day in week track by $index" ng-click="day.day && editingDetail.scheduleTimeFrom && editingDetail.scheduleTimeTo && togglePlanDate(editingDetail, day.dateStr)" ';
            modalHtml += 'ng-class="{\'date-cell-active\': day.day, \'date-cell-empty\': !day.day, \'date-cell-disabled\': day.day && (!editingDetail.scheduleTimeFrom || !editingDetail.scheduleTimeTo)}" ';
            modalHtml += 'style="text-align: center; padding: 8px; font-size: 12px; border: 1px solid #ddd;" ';
            modalHtml += 'ng-style="{\'background-color\': day.selected ? \'#4caf50\' : (day.isHoliday ? \'#FFB6C1\' : (day.day ? ((!editingDetail.scheduleTimeFrom || !editingDetail.scheduleTimeTo) ? \'#f0f0f0\' : \'white\') : \'#f5f5f5\')), \'color\': day.selected ? \'white\' : (day.isHoliday ? \'#8B0000\' : ((!editingDetail.scheduleTimeFrom || !editingDetail.scheduleTimeTo) && day.day ? \'#999\' : \'black\')), \'font-weight\': day.isHoliday ? \'bold\' : \'normal\', \'cursor\': day.day ? ((!editingDetail.scheduleTimeFrom || !editingDetail.scheduleTimeTo) ? \'not-allowed\' : \'pointer\') : \'default\', \'opacity\': (!editingDetail.scheduleTimeFrom || !editingDetail.scheduleTimeTo) && day.day ? \'0.5\' : \'1\'}" ';
            modalHtml += 'title="{{day.isHoliday ? (\'Holiday: \' + day.holidayName) : (day.day && (!editingDetail.scheduleTimeFrom || !editingDetail.scheduleTimeTo) ? \'Please set both time from and time to before selecting dates\' : \'\')}}">{{day.day || \'\'}} <span ng-if="day.isHoliday" style="font-size: 10px;">🎉</span></td>';
            modalHtml += '</tr>';
            modalHtml += '</tbody>';
            modalHtml += '</table>';
            
            // Selected Dates Display
            modalHtml += '<div style="margin-top: 10px; min-height: 30px;">';
            modalHtml += '<small><strong>Selected ({{(editingDetail.planDates || []).length}}):</strong></small><br>';
            modalHtml += '<span ng-repeat="date in editingDetail.planDates" class="label label-success" style="margin: 2px; font-size: 10px;">{{date}}</span>';
            modalHtml += '<span ng-if="!editingDetail.planDates || editingDetail.planDates.length === 0" class="text-muted" style="font-size: 11px;">No dates selected</span>';
            modalHtml += '</div>';
            
            modalHtml += '</div>'; // End plan dates calendar
            modalHtml += '</div>';
            modalHtml += '</div>';
            
            // Form Buttons
            modalHtml += '<div style="margin-top: 15px; text-align: right; border-top: 1px solid #ddd; padding-top: 15px;">';
            modalHtml += '<button type="button" class="btn btn-primary" ng-click="saveSchedule(editingDetail)" style="background-color: #2196f3;"><i class="fa fa-save"></i> {{editingDetail.editingScheduleIndex !== null ? "Update" : "Add"}} Schedule</button>';
            modalHtml += '<button type="button" class="btn btn-default" ng-click="cancelScheduleForm(editingDetail)"><i class="fa fa-times"></i> Cancel</button>';
            modalHtml += '</div>';
            
            modalHtml += '</div>'; // End schedule form
            
            // Schedules List
            modalHtml += '<div ng-if="!editingDetail.schedules || editingDetail.schedules.length === 0" class="alert alert-info"><i class="fa fa-info-circle"></i> No schedules added yet. Click "Add Schedule" to create one.</div>';
            
            modalHtml += '<div ng-if="editingDetail.schedules && editingDetail.schedules.length > 0" style="margin-top: 15px;">';
            modalHtml += '<div class="table-responsive" style="border: 1px solid #ddd; border-radius: 4px; overflow: visible;">';
            modalHtml += '<table class="table table-bordered table-hover" style="margin-bottom: 0; border: none;">';
            modalHtml += '<thead><tr style="background-color: #337ab7; color: white;">';
            modalHtml += '<th style="width: 40px; text-align: center; vertical-align: middle; border: 1px solid #2d6aa2;">#</th>';
            modalHtml += '<th style="width: 180px; vertical-align: middle; border: 1px solid #2d6aa2;">Plan Dates</th>';
            modalHtml += '<th style="width: 180px; vertical-align: middle; border: 1px solid #2d6aa2;">Actual Dates</th>';
            modalHtml += '<th style="width: 80px; text-align: center; vertical-align: middle; border: 1px solid #2d6aa2;">Time From</th>';
            modalHtml += '<th style="width: 80px; text-align: center; vertical-align: middle; border: 1px solid #2d6aa2;">Time To</th>';
            modalHtml += '<th style="width: 100px; text-align: center; vertical-align: middle; border: 1px solid #2d6aa2;">Max Slots</th>';
            modalHtml += '<th style="width: 80px; text-align: center; vertical-align: middle; border: 1px solid #2d6aa2;">Enrolled</th>';
            modalHtml += '<th style="width: 100px; text-align: center; vertical-align: middle; border: 1px solid #2d6aa2;">Actions</th>';
            modalHtml += '</tr></thead>';
            modalHtml += '<tbody>';
            modalHtml += '<tr ng-repeat="schedule in editingDetail.schedules track by schedule.id" ng-class="{\'schedule-odd-row\': $even, \'schedule-even-row\': $odd}" style="vertical-align: middle;">';
            modalHtml += '<td style="text-align: center; font-weight: bold;">{{$index + 1}}</td>';
            modalHtml += '<td style="padding: 8px;"><span ng-if="schedule.plan_dates"><span ng-repeat="date in schedule.plan_dates.split(\',\') track by $index" class="label label-success" style="margin: 2px; font-size: 11px; display: inline-block;">{{date.trim()}}</span></span><span ng-if="!schedule.plan_dates" class="text-muted" style="font-style: italic;">No dates</span></td>';
            modalHtml += '<td style="padding: 8px;">';
            modalHtml += '<span ng-if="schedule.actual_dates"><span ng-repeat="date in schedule.actual_dates.split(\',\') track by $index" class="label label-warning" style="margin: 2px; font-size: 11px; display: inline-block;">{{date.trim()}}</span></span>';
            modalHtml += '<span ng-if="!schedule.actual_dates" class="text-muted" style="font-style: italic;">No dates</span>';
            modalHtml += '<br><button type="button" class="btn btn-xs btn-info" ng-click="addActualDates(editingDetail, $index)" style="margin-top: 5px;"><i class="fa fa-calendar"></i> {{schedule.actual_dates ? \'Edit\' : \'Add\'}} Actual Dates</button>';
            modalHtml += '</td>';
            modalHtml += '<td style="text-align: center; font-size: 13px;"><strong>{{formatTime(schedule.class_time_from)}}</strong></td>';
            modalHtml += '<td style="text-align: center; font-size: 13px;"><strong>{{formatTime(schedule.class_time_to)}}</strong></td>';
            modalHtml += '<td style="text-align: center;"><span class="badge" style="background-color: #2196f3; font-size: 12px; padding: 5px 10px;">{{schedule.participants || 0}}</span></td>';
            modalHtml += '<td style="text-align: center;"><span class="badge" style="background-color: #6c757d; font-size: 12px; padding: 5px 10px;">{{schedule.enrolled_count || 0}}</span></td>';
            modalHtml += '<td style="text-align: center;">';
            modalHtml += '<button type="button" class="btn btn-xs btn-info" ng-click="editSchedule(editingDetail, $index)" style="margin-right: 3px;"><i class="fa fa-edit"></i> Edit</button>';
            modalHtml += '<button type="button" class="btn btn-xs btn-danger" ng-click="deleteSchedule(editingDetail, $index)"><i class="fa fa-trash"></i> Delete</button>';
            modalHtml += '</td>';
            modalHtml += '</tr>';
            modalHtml += '</tbody>';
            modalHtml += '</table>';
            modalHtml += '</div>';
            modalHtml += '</div>';
            
            modalHtml += '</div>'; // End schedules section col
            modalHtml += '</div>'; // End schedules section row
        
        modalHtml += '</div>'; // End modal body
        
        // Modal Footer - fixed at bottom
        modalHtml += '<div class="modal-footer" style="flex-shrink: 0; border-top: 1px solid #ddd;">';
        modalHtml += '<button type="button" class="btn btn-default" data-dismiss="modal"><i class="fa fa-times"></i> Close</button>';
        modalHtml += '</div>';
        
        modalHtml += '</div>'; // End modal content
        modalHtml += '</div>'; // End modal dialog
        modalHtml += '</div>'; // End modal
        
        // Remove existing modal if present
        $('#editTrainingModal').remove();
        
        // Compile and append modal
        var compiledElement = $compile(modalHtml)($scope);
        $('body').append(compiledElement);
        
        // Show modal
        $('#editTrainingModal').modal('show');
        
        // Cleanup on close
        $('#editTrainingModal').on('hidden.bs.modal', function () {
            $(this).remove();
        });
    };

    // Initialize schedules array for each training detail
    function ensureSchedulesArray(detail) {
        if (!detail.schedules) {
            detail.schedules = [];
        }
    }

    // Add Schedule function
    $scope.addSchedule = function(detail) {
        ensureSchedulesArray(detail);
        
        // Create modal content with calendars
        var modalContent = '<div class="container-fluid">';
        
        // Plan Dates Section
        modalContent += '<div class="row"><div class="col-md-12">';
        modalContent += '<h5>Plan Dates</h5>';
        modalContent += '<div id="planDatesCalendar"></div>';
        modalContent += '<div id="selectedPlanDates" style="margin-top: 10px;"></div>';
        modalContent += '</div></div>';
        
        // Actual Dates Section
        modalContent += '<div class="row" style="margin-top: 20px;"><div class="col-md-12">';
        modalContent += '<h5>Actual Dates</h5>';
        modalContent += '<div id="actualDatesCalendar"></div>';
        modalContent += '<div id="selectedActualDates" style="margin-top: 10px;"></div>';
        modalContent += '</div></div>';
        
        // Time Section
        modalContent += '<div class="row" style="margin-top: 20px;">';
        modalContent += '<div class="col-md-6">';
        modalContent += '<label>Time From</label>';
        modalContent += '<input type="time" id="timeFrom" class="form-control" value="08:00">';
        modalContent += '</div>';
        modalContent += '<div class="col-md-6">';
        modalContent += '<label>Time To</label>';
        modalContent += '<input type="time" id="timeTo" class="form-control" value="17:00">';
        modalContent += '</div>';
        modalContent += '</div>';
        
        modalContent += '</div>';
        
        var selectedPlanDates = [];
        var selectedActualDates = [];
        
        var dialog = bootbox.dialog({
            title: '<i class="fa fa-calendar-plus-o"></i> Add Schedule for ' + (detail.course_title || 'Training'),
            message: modalContent,
            size: 'large',
            buttons: {
                cancel: {
                    label: '<i class="fa fa-times"></i> Cancel',
                    className: 'btn-default'
                },
                ok: {
                    label: '<i class="fa fa-save"></i> Save Schedule',
                    className: 'btn-primary',
                    callback: function() {
                        var timeFrom = document.getElementById('timeFrom').value;
                        var timeTo = document.getElementById('timeTo').value;
                        
                        // Validate that plan dates and times are provided
                        if (!timeFrom || !timeTo) {
                            bootbox.alert({
                                message: '<i class="fa fa-exclamation-triangle" style="color: orange; font-size: 24px;"></i><br><br><strong>Missing Information</strong><br><br>Please provide both time from and time to.',
                                className: 'training-bootbox'
                            });
                            return false;
                        }
                        
                        if (selectedPlanDates.length === 0) {
                            bootbox.alert({
                                message: '<i class="fa fa-exclamation-triangle" style="color: orange; font-size: 24px;"></i><br><br><strong>Missing Information</strong><br><br>Please select at least one plan date.',
                                className: 'training-bootbox'
                            });
                            return false;
                        }
                        
                        // Calculate hours for validation
                        var fromDate = new Date('1970-01-01T' + timeFrom + ':00');
                        var toDate = new Date('1970-01-01T' + timeTo + ':00');
                        var durationHours = (toDate - fromDate) / (1000 * 60 * 60);
                        var currentScheduleHours = durationHours * selectedPlanDates.length;
                        var requiredHours = parseFloat(detail.class_hours) || 0;
                        
                        // Check if THIS schedule meets the total required hours
                        if (Math.abs(currentScheduleHours - requiredHours) > 0.1) {
                            var message = '';
                            if (currentScheduleHours < requiredHours) {
                                var remaining = requiredHours - currentScheduleHours;
                                message = '<strong>Schedule Incomplete</strong><br><br>This schedule provides only ' + formatHours(currentScheduleHours) + ' hours but needs ' + formatHours(requiredHours) + ' hours.<br><br>You need ' + formatHours(remaining) + ' more hours. Please add more dates or extend the time duration.';
                            } else {
                                var excess = currentScheduleHours - requiredHours;
                                message = '<strong>Schedule Too Long</strong><br><br>This schedule provides ' + formatHours(currentScheduleHours) + ' hours but only needs ' + formatHours(requiredHours) + ' hours.<br><br>You have ' + formatHours(excess) + ' excess hours. Please reduce dates or shorten the time duration.';
                            }
                            
                            bootbox.alert({
                                message: '<i class="fa fa-exclamation-triangle" style="color: red; font-size: 24px;"></i><br><br>' + message,
                                className: 'training-bootbox'
                            });
                            return false;
                        }
                        
                        // Create schedule object
                        var newSchedule = {
                            id: 'sched_' + new Date().getTime(),
                            plan_dates: selectedPlanDates.map(function(d) { 
                                return d.toISOString().split('T')[0]; 
                            }).join(','),
                            actual_dates: selectedActualDates.map(function(d) { 
                                return d.toISOString().split('T')[0]; 
                            }).join(','),
                            class_time_from: timeFrom,
                            class_time_to: timeTo,
                            enrolled_participants: '',
                            enrolled_count: 0
                        };
                        
                        $scope.$apply(function() {
                            // Sort dates within the schedule before adding
                            newSchedule.plan_dates = sortDatesInSchedule(newSchedule.plan_dates);
                            newSchedule.actual_dates = sortDatesInSchedule(newSchedule.actual_dates);
                            
                            detail.schedules.push(newSchedule);
                            
                            // Sort all schedules by earliest date
                            detail.schedules = sortSchedulesByDate(detail.schedules);
                            
                            // Update project_classes_count
                            detail.project_classes_count = detail.schedules.length;
                        });
                        
                        return true;
                    }
                }
            }
        });
        
        // Initialize calendars after modal is shown
        dialog.on('shown.bs.modal', function() {
            loadHolidays(); // Load holidays for calendar highlighting
            createDatePicker('planDatesCalendar', 'selectedPlanDates', selectedPlanDates, 'Plan');
            createDatePicker('actualDatesCalendar', 'selectedActualDates', selectedActualDates, 'Actual');
            
            // Add validation on time input changes
            $('#timeFrom, #timeTo').on('change', function() {
                $scope.validateModalScheduleHours();
            });
        });
        
        // Modal schedule validation function
        $scope.validateModalScheduleHours = function() {
            var timeFrom = document.getElementById('timeFrom');
            var timeTo = document.getElementById('timeTo');
            
            if (!timeFrom || !timeTo || selectedPlanDates.length === 0) {
                return;
            }
            
            var fromTime = timeFrom.value;
            var toTime = timeTo.value;
            
            if (!fromTime || !toTime) {
                return;
            }
            
            // Calculate current schedule hours
            var fromDate = new Date('1970-01-01T' + fromTime + ':00');
            var toDate = new Date('1970-01-01T' + toTime + ':00');
            var durationHours = (toDate - fromDate) / (1000 * 60 * 60);
            var currentScheduleHours = durationHours * selectedPlanDates.length;
            var requiredHours = parseFloat(detail.class_hours) || 0;
            
            $scope.showIndividualScheduleValidationFeedback(currentScheduleHours, requiredHours);
        };
    };

    // Edit Schedule function
    $scope.editSchedule = function(detail, index) {
        ensureSchedulesArray(detail);
        var schedule = detail.schedules[index];
        
        // Parse existing dates
        var existingPlanDates = schedule.plan_dates ? schedule.plan_dates.split(',').map(function(d) {
            return new Date(d.trim());
        }) : [];
        
        var existingActualDates = schedule.actual_dates ? schedule.actual_dates.split(',').map(function(d) {
            return new Date(d.trim());
        }) : [];
        
        // Find the earliest date from both plan and actual dates to show in calendar
        var earliestDate = null;
        var allDates = existingPlanDates.concat(existingActualDates).filter(function(d) {
            return d && !isNaN(d.getTime());
        });
        
        if (allDates.length > 0) {
            earliestDate = new Date(Math.min.apply(null, allDates));
            console.log('Edit Schedule - All dates:', allDates);
            console.log('Edit Schedule - Earliest date found:', earliestDate);
            console.log('Edit Schedule - Earliest month:', earliestDate.getMonth(), 'year:', earliestDate.getFullYear());
        } else {
            console.log('Edit Schedule - No dates found, will use current month');
        }
        
        // Create modal content
        var modalContent = '<div class="container-fluid">';
        
        modalContent += '<div class="row"><div class="col-md-12">';
        modalContent += '<h5>Plan Dates</h5>';
        modalContent += '<div id="planDatesCalendar"></div>';
        modalContent += '<div id="selectedPlanDates" style="margin-top: 10px;"></div>';
        modalContent += '</div></div>';
        
        modalContent += '<div class="row" style="margin-top: 20px;"><div class="col-md-12">';
        modalContent += '<h5>Actual Dates</h5>';
        modalContent += '<div id="actualDatesCalendar"></div>';
        modalContent += '<div id="selectedActualDates" style="margin-top: 10px;"></div>';
        modalContent += '</div></div>';
        
        modalContent += '<div class="row" style="margin-top: 20px;">';
        modalContent += '<div class="col-md-6">';
        modalContent += '<label>Time From</label>';
        modalContent += '<input type="time" id="timeFrom" class="form-control" value="' + (schedule.class_time_from || '08:00') + '">';
        modalContent += '</div>';
        modalContent += '<div class="col-md-6">';
        modalContent += '<label>Time To</label>';
        modalContent += '<input type="time" id="timeTo" class="form-control" value="' + (schedule.class_time_to || '17:00') + '">';
        modalContent += '</div>';
        modalContent += '</div>';
        
        modalContent += '</div>';
        
        var selectedPlanDates = existingPlanDates.slice();
        var selectedActualDates = existingActualDates.slice();
        
        var dialog = bootbox.dialog({
            title: '<i class="fa fa-edit"></i> Edit Schedule for ' + (detail.course_title || 'Training'),
            message: modalContent,
            size: 'large',
            buttons: {
                cancel: {
                    label: '<i class="fa fa-times"></i> Cancel',
                    className: 'btn-default'
                },
                ok: {
                    label: '<i class="fa fa-save"></i> Save Changes',
                    className: 'btn-primary',
                    callback: function() {
                        var timeFrom = document.getElementById('timeFrom').value;
                        var timeTo = document.getElementById('timeTo').value;
                        
                        $scope.$apply(function() {
                            // Convert dates to ISO format strings
                            var planDatesStr = selectedPlanDates.map(function(d) { 
                                return d.toISOString().split('T')[0]; 
                            }).join(',');
                            var actualDatesStr = selectedActualDates.map(function(d) { 
                                return d.toISOString().split('T')[0]; 
                            }).join(',');
                            
                            // Sort dates within the schedule (earliest to latest)
                            schedule.plan_dates = sortDatesInSchedule(planDatesStr);
                            schedule.actual_dates = sortDatesInSchedule(actualDatesStr);
                            schedule.class_time_from = timeFrom;
                            schedule.class_time_to = timeTo;
                            
                            // Sort all schedules by earliest date
                            detail.schedules = sortSchedulesByDate(detail.schedules);
                        });
                        
                        return true;
                    }
                }
            }
        });
        
        dialog.on('shown.bs.modal', function() {
            loadHolidays(); // Load holidays for calendar highlighting
            // Show calendar at the month of the earliest selected date
            createDatePicker('planDatesCalendar', 'selectedPlanDates', selectedPlanDates, 'Plan', earliestDate);
            createDatePicker('actualDatesCalendar', 'selectedActualDates', selectedActualDates, 'Actual', earliestDate);
        });
    };

    // Delete Schedule function
    // Inline Calendar Functions
    var monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 
                      'July', 'August', 'September', 'October', 'November', 'December'];
    
    // Helper function to convert time string to Date object for AngularJS time input
    function timeStringToDate(timeStr) {
        if (!timeStr) return null;
        
        // Extract HH:MM first
        var cleanTime = extractTimeFromDateTime(timeStr);
        if (!cleanTime || cleanTime.length < 5) return null;
        
        // Create a date object with today's date and the specified time
        var today = new Date();
        var parts = cleanTime.split(':');
        var hours = parseInt(parts[0], 10);
        var minutes = parseInt(parts[1], 10);
        
        var dateObj = new Date(today.getFullYear(), today.getMonth(), today.getDate(), hours, minutes, 0, 0);
        return dateObj;
    }
    
    // Helper function to extract HH:MM from datetime string or Date object
    function extractTimeFromDateTime(timeValue) {
        if (!timeValue) return '';
        
        // If it's already in HH:MM format (5 characters), return as-is
        if (typeof timeValue === 'string' && timeValue.length === 5 && timeValue.includes(':')) {
            return timeValue;
        }
        
        // If it's a datetime string like "1970-01-01T08:00:00.000Z"
        if (typeof timeValue === 'string' && timeValue.includes('T')) {
            var timePart = timeValue.split('T')[1]; // Get "08:00:00.000Z"
            return timePart.substring(0, 5); // Return "08:00"
        }
        
        // If it's a Date object
        if (timeValue instanceof Date) {
            var hours = String(timeValue.getHours()).padStart(2, '0');
            var minutes = String(timeValue.getMinutes()).padStart(2, '0');
            return hours + ':' + minutes;
        }
        
        // If it's a time string with seconds like "08:00:00"
        if (typeof timeValue === 'string' && timeValue.length >= 5) {
            return timeValue.substring(0, 5);
        }
        
        return timeValue;
    }
    
    // Expose formatTime for use in templates
    $scope.formatTime = function(timeValue) {
        var formatted = extractTimeFromDateTime(timeValue);
        return formatted || '-';
    };
    
    // Show schedule form for add/edit
    $scope.showScheduleForm = function(detail) {
        console.log('=== showScheduleForm called ===');
        console.log('Detail:', detail.course_title);
        console.log('$scope.currentPlan:', $scope.currentPlan);
        console.log('$scope.currentPlan.tp_year:', $scope.currentPlan.tp_year);
        console.log('Type of tp_year:', typeof $scope.currentPlan.tp_year);
        
        detail.showScheduleForm = true;
        detail.editingScheduleIndex = null;
        detail.scheduleTimeFrom = '';
        detail.scheduleTimeTo = '';
        detail.scheduleParticipants = 10;  // Set default to 10
        
        // IMPORTANT: Initialize as arrays
        detail.planDates = [];
        detail.actualDates = [];
        
        // UPDATED: November 13, 2025 - Initialize calendars to JANUARY of the FORM'S YEAR
        var today = new Date();
        var formYear = parseInt($scope.currentPlan.tp_year);
        
        console.log('Parsed form year:', formYear);
        console.log('Is formYear valid?', !isNaN(formYear));
        
        // Fallback to next year if parsing fails
        if (isNaN(formYear) || !formYear) {
            formYear = today.getFullYear() + 1;
            console.warn('Form year was invalid, using next year:', formYear);
        }
        
        detail.planCalendarMonth = monthNames[0]; // Start at January (month 0)
        detail.planCalendarYear = formYear; // Use form's year, not current year
        detail.actualCalendarMonth = monthNames[0]; // Start at January (month 0)
        detail.actualCalendarYear = formYear; // Use form's year, not current year
        
        console.log('SET detail.planCalendarYear to:', detail.planCalendarYear);
        console.log('SET detail.actualCalendarYear to:', detail.actualCalendarYear);
        
        // Render both calendars after a brief delay to ensure DOM is ready
        $timeout(function() {
            console.log('=== Rendering calendars ===');
            console.log('About to render with year:', detail.planCalendarYear);
            renderPlanCalendar(detail);
            renderActualCalendar(detail);
            console.log('Finished rendering calendars');
        }, 100);
    };
    
    // Edit existing schedule
    $scope.editSchedule = function(detail, index) {
        var schedule = detail.schedules[index];
        console.log('=== Edit Schedule ===');
        console.log('Raw schedule data:', schedule);
        console.log('Raw class_time_from:', schedule.class_time_from);
        console.log('Raw class_time_to:', schedule.class_time_to);
        
        detail.showScheduleForm = true;
        detail.editingScheduleIndex = index;
        
        // Convert times to Date objects for AngularJS time input binding
        detail.scheduleTimeFrom = timeStringToDate(schedule.class_time_from);
        detail.scheduleTimeTo = timeStringToDate(schedule.class_time_to);
        detail.scheduleParticipants = schedule.participants || '';
        
        console.log('Converted scheduleTimeFrom to Date:', detail.scheduleTimeFrom);
        console.log('Converted scheduleTimeTo to Date:', detail.scheduleTimeTo);
        
        // Parse existing dates
        detail.planDates = schedule.plan_dates ? schedule.plan_dates.split(',').map(function(d) { return d.trim(); }) : [];
        detail.actualDates = schedule.actual_dates ? schedule.actual_dates.split(',').map(function(d) { return d.trim(); }) : [];
        
        // UPDATED: November 13, 2025 - Initialize calendars to JANUARY of the FORM'S YEAR
        var today = new Date();
        var formYear = parseInt($scope.currentPlan.tp_year) || today.getFullYear();
        
        detail.planCalendarMonth = monthNames[0]; // Start at January (month 0)
        detail.planCalendarYear = formYear; // Use form's year, not current year
        detail.actualCalendarMonth = monthNames[0]; // Start at January (month 0)
        detail.actualCalendarYear = formYear; // Use form's year, not current year
        
        // Render both calendars after a brief delay to ensure DOM is ready
        $timeout(function() {
            console.log('After timeout - detail.scheduleTimeFrom:', detail.scheduleTimeFrom);
            console.log('After timeout - detail.scheduleTimeTo:', detail.scheduleTimeTo);
            renderPlanCalendar(detail);
            renderActualCalendar(detail);
        }, 100);
    };
    
    // Cancel schedule form
    $scope.cancelScheduleForm = function(detail) {
        detail.showScheduleForm = false;
        detail.editingScheduleIndex = null;
        detail.scheduleTimeFrom = '';
        detail.scheduleTimeTo = '';
        detail.scheduleParticipants = '';
        detail.planDates = [];
        detail.actualDates = [];
    };
    
    // Save schedule
    $scope.saveSchedule = function(detail) {
        // Validate required fields
        if (!detail.scheduleTimeFrom) {
            bootbox.alert({
                message: '<i class="fa fa-exclamation-triangle" style="color: orange; font-size: 24px;"></i><br><br><strong>Missing Information</strong><br><br>Time From is required.',
                className: 'training-bootbox'
            });
            return;
        }
        if (!detail.scheduleTimeTo) {
            bootbox.alert({
                message: '<i class="fa fa-exclamation-triangle" style="color: orange; font-size: 24px;"></i><br><br><strong>Missing Information</strong><br><br>Time To is required.',
                className: 'training-bootbox'
            });
            return;
        }
        if (!detail.scheduleParticipants || detail.scheduleParticipants <= 0) {
            bootbox.alert({
                message: '<i class="fa fa-exclamation-triangle" style="color: orange; font-size: 24px;"></i><br><br><strong>Missing Information</strong><br><br>Max Slots is required and must be greater than 0.',
                className: 'training-bootbox'
            });
            return;
        }
        if (!detail.planDates || detail.planDates.length === 0) {
            bootbox.alert({
                message: '<i class="fa fa-exclamation-triangle" style="color: orange; font-size: 24px;"></i><br><br><strong>Missing Information</strong><br><br>At least one Plan Date is required.',
                className: 'training-bootbox'
            });
            return;
        }
        
        // Extract times - handle both Date objects (from input) and strings
        var timeFrom = null;
        var timeTo = null;
        
        if (detail.scheduleTimeFrom) {
            if (detail.scheduleTimeFrom instanceof Date) {
                var hours = String(detail.scheduleTimeFrom.getHours()).padStart(2, '0');
                var minutes = String(detail.scheduleTimeFrom.getMinutes()).padStart(2, '0');
                timeFrom = hours + ':' + minutes;
            } else {
                timeFrom = extractTimeFromDateTime(detail.scheduleTimeFrom);
            }
        }
        
        if (detail.scheduleTimeTo) {
            if (detail.scheduleTimeTo instanceof Date) {
                var hours = String(detail.scheduleTimeTo.getHours()).padStart(2, '0');
                var minutes = String(detail.scheduleTimeTo.getMinutes()).padStart(2, '0');
                timeTo = hours + ':' + minutes;
            } else {
                timeTo = extractTimeFromDateTime(detail.scheduleTimeTo);
            }
        }
        
        // Calculate hours for validation
        var fromDate = new Date('1970-01-01T' + timeFrom + ':00');
        var toDate = new Date('1970-01-01T' + timeTo + ':00');
        var durationHours = (toDate - fromDate) / (1000 * 60 * 60);
        var currentScheduleHours = durationHours * detail.planDates.length;
        var requiredHours = parseFloat(detail.class_hours) || 0;
        
        // Check if THIS schedule meets the total required hours
        if (Math.abs(currentScheduleHours - requiredHours) > 0.1) {
            var message = '';
            if (currentScheduleHours < requiredHours) {
                var remaining = requiredHours - currentScheduleHours;
                message = '<strong>Schedule Incomplete</strong><br><br>This schedule provides only ' + formatHours(currentScheduleHours) + ' hours but needs ' + formatHours(requiredHours) + ' hours.<br><br>You need ' + formatHours(remaining) + ' more hours. Please add more dates or extend the time duration.';
            } else {
                var excess = currentScheduleHours - requiredHours;
                message = '<strong>Schedule Too Long</strong><br><br>This schedule provides ' + formatHours(currentScheduleHours) + ' hours but only needs ' + formatHours(requiredHours) + ' hours.<br><br>You have ' + formatHours(excess) + ' excess hours. Please reduce dates or shorten the time duration.';
            }
            
            bootbox.alert({
                message: '<i class="fa fa-exclamation-triangle" style="color: red; font-size: 24px;"></i><br><br>' + message,
                className: 'training-bootbox'
            });
            return;
        }
        
        console.log('Saving schedule with times:', timeFrom, 'to', timeTo);
        
        var schedule = {
            id: detail.editingScheduleIndex !== null ? detail.schedules[detail.editingScheduleIndex].id : 'new_' + Date.now(),
            class_time_from: timeFrom || null,
            class_time_to: timeTo || null,
            participants: parseInt(detail.scheduleParticipants) || 0,
            plan_dates: detail.planDates.join(','),
            actual_dates: detail.actualDates.join(','),
            enrolled_count: detail.editingScheduleIndex !== null ? detail.schedules[detail.editingScheduleIndex].enrolled_count : 0
        };
        
        if (detail.editingScheduleIndex !== null) {
            // Update existing
            detail.schedules[detail.editingScheduleIndex] = schedule;
        } else {
            // Add new
            if (!detail.schedules) {
                detail.schedules = [];
            }
            detail.schedules.push(schedule);
        }
        
        // Update count
        detail.project_classes_count = detail.schedules.length;
        
        // Close form
        $scope.cancelScheduleForm(detail);
    };
    
    // Plan Calendar Navigation
    // UPDATED: November 13, 2025 - Restrict calendar navigation to training plan year only
    $scope.prevPlanMonth = function(detail) {
        var monthIndex = monthNames.indexOf(detail.planCalendarMonth);
        var formYear = parseInt($scope.currentPlan.tp_year);
        
        // Only allow navigation within the same year
        if (monthIndex > 0) {
            detail.planCalendarMonth = monthNames[monthIndex - 1];
            renderPlanCalendar(detail);
        }
        // Do nothing if already at January - prevent going to previous year
    };
    
    $scope.nextPlanMonth = function(detail) {
        var monthIndex = monthNames.indexOf(detail.planCalendarMonth);
        var formYear = parseInt($scope.currentPlan.tp_year);
        
        // Only allow navigation within the same year
        if (monthIndex < 11) {
            detail.planCalendarMonth = monthNames[monthIndex + 1];
            renderPlanCalendar(detail);
        }
        // Do nothing if already at December - prevent going to next year
    };
    
    // Actual Calendar Navigation
    $scope.prevActualMonth = function(detail) {
        var monthIndex = monthNames.indexOf(detail.actualCalendarMonth);
        var formYear = parseInt($scope.currentPlan.tp_year);
        
        // Only allow navigation within the same year
        if (monthIndex > 0) {
            detail.actualCalendarMonth = monthNames[monthIndex - 1];
            renderActualCalendar(detail);
        }
        // Do nothing if already at January - prevent going to previous year
    };
    
    $scope.nextActualMonth = function(detail) {
        var monthIndex = monthNames.indexOf(detail.actualCalendarMonth);
        var formYear = parseInt($scope.currentPlan.tp_year);
        
        // Only allow navigation within the same year
        if (monthIndex < 11) {
            detail.actualCalendarMonth = monthNames[monthIndex + 1];
            renderActualCalendar(detail);
        }
        // Do nothing if already at December - prevent going to next year
    };
    
    // Validate current schedule hours in real-time
    $scope.validateCurrentScheduleHours = function(detail) {
        // Calculate hours from current time inputs
        var timeFrom = detail.scheduleTimeFrom;
        var timeTo = detail.scheduleTimeTo;
        
        if (!timeFrom || !timeTo || !detail.planDates || detail.planDates.length === 0) {
            return;
        }
        
        // Extract time values
        var fromHours, fromMinutes, toHours, toMinutes;
        
        if (timeFrom instanceof Date) {
            fromHours = timeFrom.getHours();
            fromMinutes = timeFrom.getMinutes();
        } else if (typeof timeFrom === 'string') {
            var fromParts = timeFrom.split(':');
            fromHours = parseInt(fromParts[0]) || 0;
            fromMinutes = parseInt(fromParts[1]) || 0;
        }
        
        if (timeTo instanceof Date) {
            toHours = timeTo.getHours();
            toMinutes = timeTo.getMinutes();
        } else if (typeof timeTo === 'string') {
            var toParts = timeTo.split(':');
            toHours = parseInt(toParts[0]) || 0;
            toMinutes = parseInt(toParts[1]) || 0;
        }
        
        // Calculate hours for this schedule
        var fromTotalMinutes = fromHours * 60 + fromMinutes;
        var toTotalMinutes = toHours * 60 + toMinutes;
        var durationHours = (toTotalMinutes - fromTotalMinutes) / 60;
        var currentScheduleHours = durationHours * detail.planDates.length;
        var requiredHours = parseFloat(detail.class_hours) || 0;
        
        // Show real-time feedback for individual schedule
        $scope.showIndividualScheduleValidationFeedback(currentScheduleHours, requiredHours);
    };
    
    // Helper function to calculate hours from a schedule object
    function calculateScheduleHours(schedule) {
        if (!schedule.class_time_from || !schedule.class_time_to || !schedule.plan_dates) {
            return 0;
        }
        
        var timeFrom = new Date('1970-01-01T' + schedule.class_time_from + ':00');
        var timeTo = new Date('1970-01-01T' + schedule.class_time_to + ':00');
        var diffInMs = timeTo - timeFrom;
        var diffInHours = diffInMs / (1000 * 60 * 60);
        
        var planDatesCount = schedule.plan_dates.split(',').filter(function(date) {
            return date.trim() !== '';
        }).length;
        
        return diffInHours * planDatesCount;
    }
    
    // Helper function to format hours without unnecessary decimals
    function formatHours(hours) {
        return hours % 1 === 0 ? hours.toString() : hours.toFixed(1);
    }
    
    // Show validation feedback for individual schedules
    $scope.showIndividualScheduleValidationFeedback = function(currentHours, requiredHours) {
        var feedbackElement = document.getElementById('schedule-feedback');
        if (!feedbackElement) {
            // Create feedback element if it doesn't exist
            feedbackElement = document.createElement('div');
            feedbackElement.id = 'schedule-feedback';
            feedbackElement.style.cssText = 'position: absolute; top: 10px; right: 10px; z-index: 9999; max-width: 250px; padding: 10px; border-radius: 4px; font-size: 12px; font-weight: bold; transition: all 0.3s ease; text-align: center;';
            
            // Find the modal content and append to it instead of body
            var modalContent = document.querySelector('.modal-content') || document.querySelector('.bootbox-body');
            if (modalContent) {
                modalContent.style.position = 'relative'; // Ensure modal has relative positioning
                modalContent.appendChild(feedbackElement);
            } else {
                document.body.appendChild(feedbackElement);
            }
        }
        
        var message = 'This Schedule: ' + formatHours(currentHours) + 'h / ' + formatHours(requiredHours) + 'h (Required)';
        
        if (Math.abs(currentHours - requiredHours) < 0.1) {
            feedbackElement.style.backgroundColor = '#d4edda';
            feedbackElement.style.color = '#155724';
            feedbackElement.style.border = '1px solid #c3e6cb';
            feedbackElement.innerHTML = '✅ ' + message + '<br><strong>Perfect Match!</strong>';
        } else if (currentHours < requiredHours) {
            var remaining = requiredHours - currentHours;
            feedbackElement.style.backgroundColor = '#fff3cd';
            feedbackElement.style.color = '#856404';
            feedbackElement.style.border = '1px solid #ffeaa7';
            feedbackElement.innerHTML = '⚠️ ' + message + '<br><strong>Need ' + formatHours(remaining) + 'h more</strong>';
        } else {
            var excess = currentHours - requiredHours;
            feedbackElement.style.backgroundColor = '#f8d7da';
            feedbackElement.style.color = '#721c24';
            feedbackElement.style.border = '1px solid #f5c6cb';
            feedbackElement.innerHTML = '🚫 ' + message + '<br><strong>' + formatHours(excess) + 'h over limit</strong>';
        }
        
        // Auto-hide after 5 seconds
        clearTimeout($scope.feedbackTimeout);
        $scope.feedbackTimeout = setTimeout(function() {
            if (feedbackElement && feedbackElement.parentNode) {
                feedbackElement.parentNode.removeChild(feedbackElement);
            }
        }, 5000);
    };

    // Show validation feedback
    $scope.showScheduleValidationFeedback = function(totalHours, requiredHours, currentHours) {
        var feedbackElement = document.getElementById('schedule-feedback');
        if (!feedbackElement) {
            // Create feedback element if it doesn't exist
            feedbackElement = document.createElement('div');
            feedbackElement.id = 'schedule-feedback';
            feedbackElement.style.cssText = 'position: fixed; top: 80px; right: 20px; z-index: 9999; max-width: 300px; padding: 10px; border-radius: 4px; font-size: 12px; font-weight: bold; transition: all 0.3s ease;';
            document.body.appendChild(feedbackElement);
        }
        
        var message = 'Current Schedule: ' + currentHours.toFixed(1) + 'h\n';
        message += 'Total Hours: ' + totalHours.toFixed(1) + 'h / ' + requiredHours + 'h';
        
        if (Math.abs(totalHours - requiredHours) < 0.1) {
            feedbackElement.style.backgroundColor = '#d4edda';
            feedbackElement.style.color = '#155724';
            feedbackElement.style.border = '1px solid #c3e6cb';
            feedbackElement.innerHTML = '✅ ' + message.replace('\n', '<br>') + '<br><strong>Perfect Match!</strong>';
        } else if (totalHours < requiredHours) {
            var remaining = requiredHours - totalHours;
            feedbackElement.style.backgroundColor = '#fff3cd';
            feedbackElement.style.color = '#856404';
            feedbackElement.style.border = '1px solid #ffeaa7';
            feedbackElement.innerHTML = '⚠️ ' + message.replace('\n', '<br>') + '<br><strong>Need ' + remaining.toFixed(1) + 'h more</strong>';
        } else {
            var excess = totalHours - requiredHours;
            feedbackElement.style.backgroundColor = '#f8d7da';
            feedbackElement.style.color = '#721c24';
            feedbackElement.style.border = '1px solid #f5c6cb';
            feedbackElement.innerHTML = '🚫 ' + message.replace('\n', '<br>') + '<br><strong>' + excess.toFixed(1) + 'h over limit</strong>';
        }
        
        // Auto-hide after 5 seconds
        clearTimeout($scope.feedbackTimeout);
        $scope.feedbackTimeout = setTimeout(function() {
            if (feedbackElement && feedbackElement.parentNode) {
                feedbackElement.parentNode.removeChild(feedbackElement);
            }
        }, 5000);
    };

    // Toggle Plan Date Selection
    $scope.togglePlanDate = function(detail, dateStr) {
        console.log('togglePlanDate called with:', dateStr);
        console.log('Current planDates:', detail.planDates);
        
        // Ensure planDates is an array
        if (!Array.isArray(detail.planDates)) {
            detail.planDates = [];
        }
        
        var index = detail.planDates.indexOf(dateStr);
        if (index === -1) {
            detail.planDates.push(dateStr);
            detail.planDates.sort();
            console.log('Added date, new array:', detail.planDates);
        } else {
            detail.planDates.splice(index, 1);
            console.log('Removed date, new array:', detail.planDates);
        }
        
        // Trigger validation if we have time values
        if (detail.scheduleTimeFrom && detail.scheduleTimeTo && detail.planDates.length > 0) {
            $scope.validateCurrentScheduleHours(detail);
        }
        
        // Force Angular to update
        $timeout(function() {
            renderPlanCalendar(detail);
        }, 0);
    };
    
    // Toggle Actual Date Selection
    $scope.toggleActualDate = function(detail, dateStr) {
        console.log('toggleActualDate called with:', dateStr);
        console.log('Current actualDates:', detail.actualDates);
        
        // Ensure actualDates is an array
        if (!Array.isArray(detail.actualDates)) {
            detail.actualDates = [];
        }
        
        var index = detail.actualDates.indexOf(dateStr);
        if (index === -1) {
            detail.actualDates.push(dateStr);
            detail.actualDates.sort();
            console.log('Added date, new array:', detail.actualDates);
        } else {
            detail.actualDates.splice(index, 1);
            console.log('Removed date, new array:', detail.actualDates);
        }
        
        // Force Angular to update
        $timeout(function() {
            renderActualCalendar(detail);
        }, 0);
    };
    
    // Render Plan Calendar Grid
    function renderPlanCalendar(detail) {
        console.log('renderPlanCalendar called');
        console.log('Month:', detail.planCalendarMonth, 'Year:', detail.planCalendarYear);
        console.log('Plan dates array:', detail.planDates);
        
        // Ensure planDates is an array
        if (!Array.isArray(detail.planDates)) {
            console.warn('planDates was not an array, initializing...');
            detail.planDates = [];
        }
        
        var monthIndex = monthNames.indexOf(detail.planCalendarMonth);
        var year = detail.planCalendarYear;
        var firstDay = new Date(year, monthIndex, 1);
        var lastDay = new Date(year, monthIndex + 1, 0);
        var daysInMonth = lastDay.getDate();
        var startDayOfWeek = firstDay.getDay();
        
        var weeks = [];
        var week = [];
        
        // Empty cells before first day
        for (var i = 0; i < startDayOfWeek; i++) {
            week.push({ day: null, dateStr: null, selected: false });
        }
        
        // Days of month
        for (var day = 1; day <= daysInMonth; day++) {
            var dateStr = year + '-' + String(monthIndex + 1).padStart(2, '0') + '-' + String(day).padStart(2, '0');
            var selected = detail.planDates.indexOf(dateStr) !== -1;
            var isHoliday = $scope.isHoliday(dateStr);
            var holidayInfo = isHoliday ? $scope.getHolidayInfo(dateStr) : null;
            
            week.push({ 
                day: day, 
                dateStr: dateStr, 
                selected: selected,
                isHoliday: isHoliday,
                holidayName: holidayInfo ? holidayInfo.name : null
            });
            
            if (week.length === 7) {
                weeks.push(week);
                week = [];
            }
        }
        
        // Empty cells after last day
        if (week.length > 0) {
            while (week.length < 7) {
                week.push({ day: null, dateStr: null, selected: false });
            }
            weeks.push(week);
        }
        
        detail.planCalendarWeeks = weeks;
        console.log('Generated', weeks.length, 'weeks for plan calendar');
    }
    
    // Render Actual Calendar Grid
    function renderActualCalendar(detail) {
        console.log('renderActualCalendar called');
        console.log('Month:', detail.actualCalendarMonth, 'Year:', detail.actualCalendarYear);
        console.log('Actual dates array:', detail.actualDates);
        
        // Ensure actualDates is an array
        if (!Array.isArray(detail.actualDates)) {
            console.warn('actualDates was not an array, initializing...');
            detail.actualDates = [];
        }
        
        var monthIndex = monthNames.indexOf(detail.actualCalendarMonth);
        var year = detail.actualCalendarYear;
        var firstDay = new Date(year, monthIndex, 1);
        var lastDay = new Date(year, monthIndex + 1, 0);
        var daysInMonth = lastDay.getDate();
        var startDayOfWeek = firstDay.getDay();
        
        var weeks = [];
        var week = [];
        
        // Empty cells before first day
        for (var i = 0; i < startDayOfWeek; i++) {
            week.push({ day: null, dateStr: null, selected: false });
        }
        
        // Days of month
        for (var day = 1; day <= daysInMonth; day++) {
            var dateStr = year + '-' + String(monthIndex + 1).padStart(2, '0') + '-' + String(day).padStart(2, '0');
            var selected = detail.actualDates.indexOf(dateStr) !== -1;
            var isHoliday = $scope.isHoliday(dateStr);
            var holidayInfo = isHoliday ? $scope.getHolidayInfo(dateStr) : null;
            
            week.push({ 
                day: day, 
                dateStr: dateStr, 
                selected: selected,
                isHoliday: isHoliday,
                holidayName: holidayInfo ? holidayInfo.name : null
            });
            
            if (week.length === 7) {
                weeks.push(week);
                week = [];
            }
        }
        
        // Empty cells after last day
        if (week.length > 0) {
            while (week.length < 7) {
                week.push({ day: null, dateStr: null, selected: false });
            }
            weeks.push(week);
        }
        
        detail.actualCalendarWeeks = weeks;
    }
    
    $scope.deleteSchedule = function(detail, index) {
        bootbox.confirm('Are you sure you want to delete this schedule?', function(result) {
            if (result) {
                $scope.$apply(function() {
                    detail.schedules.splice(index, 1);
                    // Update project_classes_count
                    detail.project_classes_count = detail.schedules.length;
                });
            }
        });
    };

    // Add Actual Dates to existing schedule
    $scope.addActualDates = function(detail, scheduleIndex) {
        var schedule = detail.schedules[scheduleIndex];
        
        // Get the training plan year for validation
        var planYear = parseInt($scope.currentPlan.tp_year);
        
        // Parse existing actual dates if any
        var existingActualDates = [];
        if (schedule.actual_dates) {
            existingActualDates = schedule.actual_dates.split(',').map(function(dateStr) {
                return new Date(dateStr.trim() + 'T00:00:00');
            });
        }
        
        // Create modal content with calendar
        var modalContent = '<div class="container-fluid">';
        modalContent += '<div class="row"><div class="col-md-12">';
        
        // Hours validation feedback area
        modalContent += '<div id="actualDatesValidation" style="margin-bottom: 10px;"></div>';
        
        modalContent += '<div style="border: 2px solid #4CAF50; border-radius: 4px; padding: 10px; background-color: #f1f8e9;">';
        modalContent += '<h6 style="margin-top: 0; color: #2e7d32;"><i class="fa fa-calendar"></i> Actual Dates</h6>';
        modalContent += '<p style="font-size: 12px; color: #2e7d32; margin-bottom: 5px;">Select the dates when this training actually took place.</p>';
        
        var timeFrom = extractTimeFromDateTime(schedule.class_time_from) || 'N/A';
        var timeTo = extractTimeFromDateTime(schedule.class_time_to) || 'N/A';
        
        modalContent += '<p style="font-size: 11px; color: #f57c00; margin-bottom: 10px;"><strong>Required:</strong> ' + detail.class_hours + ' hours total | Time: ' + timeFrom + ' - ' + timeTo + ' | Year: ' + planYear + '</p>';
        modalContent += '<div id="actualDatesCalendar"></div>';
        modalContent += '<div id="selectedActualDates" style="margin-top: 10px;"></div>';
        modalContent += '</div>';
        modalContent += '</div></div>';
        modalContent += '</div>';
        
        var selectedActualDates = existingActualDates.slice();
        
        // Create unique validation function name
        var uniqueValidationId = 'validateActual_' + scheduleIndex + '_' + Date.now();
        
        // Function to update hours validation display
        window[uniqueValidationId] = function() {
            var validationDiv = document.getElementById('actualDatesValidation');
            if (!validationDiv) return;
            
            var timeFrom = schedule.class_time_from;
            var timeTo = schedule.class_time_to;
            
            if (!timeFrom || !timeTo || selectedActualDates.length === 0) {
                validationDiv.innerHTML = '';
                return;
            }
            
            var fromDate = new Date('1970-01-01T' + extractTimeFromDateTime(timeFrom) + ':00');
            var toDate = new Date('1970-01-01T' + extractTimeFromDateTime(timeTo) + ':00');
            var durationHours = (toDate - fromDate) / (1000 * 60 * 60);
            var totalHours = durationHours * selectedActualDates.length;
            var requiredHours = parseFloat(detail.class_hours) || 0;
            
            var diff = totalHours - requiredHours;
            var message = '';
            var bgColor = '';
            var textColor = '';
            var icon = '';
            
            if (Math.abs(diff) < 0.1) {
                // Exact match
                bgColor = '#d4edda';
                textColor = '#155724';
                icon = '<i class="fa fa-check-circle"></i>';
                message = '<strong>Perfect!</strong> This schedule: ' + formatHours(totalHours) + ' / ' + formatHours(requiredHours) + ' (Required)';
            } else if (diff > 0) {
                // Over limit
                bgColor = '#f8d7da';
                textColor = '#721c24';
                icon = '<i class="fa fa-exclamation-triangle"></i>';
                message = '<strong>This Schedule:</strong> ' + formatHours(totalHours) + ' / ' + formatHours(requiredHours) + ' (Required) - ' + formatHours(diff) + ' over limit';
            } else {
                // Under limit
                bgColor = '#fff3cd';
                textColor = '#856404';
                icon = '<i class="fa fa-exclamation-circle"></i>';
                message = '<strong>This Schedule:</strong> ' + formatHours(totalHours) + ' / ' + formatHours(requiredHours) + ' (Required) - ' + formatHours(Math.abs(diff)) + ' remaining';
            }
            
            validationDiv.innerHTML = '<div style="padding: 10px; background-color: ' + bgColor + '; color: ' + textColor + '; border-radius: 4px; border: 1px solid ' + textColor + ';">' +
                                      icon + ' ' + message + '</div>';
        }
        
        var dialog = bootbox.dialog({
            title: '<i class="fa fa-calendar-check-o"></i> Add Actual Dates',
            message: modalContent,
            size: 'large',
            buttons: {
                cancel: {
                    label: '<i class="fa fa-times"></i> Cancel',
                    className: 'btn-default'
                },
                ok: {
                    label: '<i class="fa fa-save"></i> Save Actual Dates',
                    className: 'btn-info',
                    callback: function() {
                        // Validate: Check if dates are selected
                        if (selectedActualDates.length === 0) {
                            bootbox.alert('<i class="fa fa-exclamation-triangle" style="color: red;"></i><br><br>Please select at least one date.');
                            return false;
                        }
                        
                        // Validate: Check if all dates are in the plan year
                        var invalidYearDates = selectedActualDates.filter(function(d) {
                            return d.getFullYear() !== planYear;
                        });
                        
                        if (invalidYearDates.length > 0) {
                            bootbox.alert('<i class="fa fa-exclamation-triangle" style="color: red;"></i><br><br>All actual dates must be in year ' + planYear + '. Please remove dates from other years.');
                            return false;
                        }
                        
                        // Validate: Check if total hours match class_hours requirement
                        var timeFrom = schedule.class_time_from;
                        var timeTo = schedule.class_time_to;
                        
                        if (timeFrom && timeTo) {
                            var fromDate = new Date('1970-01-01T' + extractTimeFromDateTime(timeFrom) + ':00');
                            var toDate = new Date('1970-01-01T' + extractTimeFromDateTime(timeTo) + ':00');
                            var durationHours = (toDate - fromDate) / (1000 * 60 * 60);
                            var totalHours = durationHours * selectedActualDates.length;
                            var requiredHours = parseFloat(detail.class_hours) || 0;
                            
                            if (Math.abs(totalHours - requiredHours) > 0.1) {
                                var message = '';
                                if (totalHours < requiredHours) {
                                    var remaining = requiredHours - totalHours;
                                    message = '<strong>Insufficient Hours</strong><br><br>Selected dates provide only ' + formatHours(totalHours) + ' hours but need ' + formatHours(requiredHours) + ' hours.<br><br>You need ' + formatHours(remaining) + ' more hours. Please add more dates.';
                                } else {
                                    var excess = totalHours - requiredHours;
                                    message = '<strong>Too Many Hours</strong><br><br>Selected dates provide ' + formatHours(totalHours) + ' hours but only need ' + formatHours(requiredHours) + ' hours.<br><br>You have ' + formatHours(excess) + ' excess hours. Please reduce dates.';
                                }
                                
                                bootbox.alert({
                                    message: '<i class="fa fa-exclamation-triangle" style="color: red; font-size: 24px;"></i><br><br>' + message,
                                    className: 'training-bootbox'
                                });
                                return false;
                            }
                        }
                        
                        $scope.$apply(function() {
                            // Convert dates to ISO format strings and sort
                            var actualDatesStr = selectedActualDates.map(function(d) { 
                                return d.toISOString().split('T')[0]; 
                            }).join(',');
                            
                            // Sort dates within the schedule (earliest to latest)
                            schedule.actual_dates = sortDatesInSchedule(actualDatesStr);
                        });
                        
                        return true;
                    }
                }
            }
        });
        
        dialog.on('shown.bs.modal', function() {
            loadHolidays(); // Load holidays for calendar highlighting
            // Show calendar at the month of the earliest plan date or today
            var earliestDate = null;
            if (schedule.plan_dates) {
                var planDates = schedule.plan_dates.split(',').map(function(d) { return new Date(d.trim() + 'T00:00:00'); });
                earliestDate = planDates.sort(function(a, b) { return a - b; })[0];
            }
            
            // Create the calendar - pass planYear in closure for validation
            var allowedYear = planYear;
            createDatePicker('actualDatesCalendar', 'selectedActualDates', selectedActualDates, 'Actual', earliestDate, allowedYear, uniqueValidationId);
            
            // Initial validation display
            window[uniqueValidationId]();
        });
    };

    // Helper function to create date picker calendar
    function createDatePicker(containerId, displayId, datesArray, type, initialDate, allowedYear, validationFnName) {
        var container = document.getElementById(containerId);
        var display = document.getElementById(displayId);
        
        if (!container || !display) return;
        
        // Use initialDate if provided, otherwise use today
        var startDate = initialDate || new Date();
        var currentMonth = startDate.getMonth();
        var currentYear = startDate.getFullYear();
        
        // Create unique function names for this calendar instance
        var uniqueId = containerId.replace(/[^a-zA-Z0-9]/g, '');
        var changeMonthFn = 'changeMonth_' + uniqueId;
        var toggleDateFn = 'toggleDate_' + uniqueId;
        
        function renderCalendar(month, year) {
            var firstDay = new Date(year, month, 1);
            var lastDay = new Date(year, month + 1, 0);
            var daysInMonth = lastDay.getDate();
            var startDayOfWeek = firstDay.getDay();
            
            var html = '<div style="margin-bottom: 10px;">';
            html += '<button type="button" class="btn btn-sm btn-default" onclick="' + changeMonthFn + '(-1)">&lt; Prev</button>';
            html += '<span style="margin: 0 20px; font-weight: bold;">' + getMonthName(month) + ' ' + year + '</span>';
            html += '<button type="button" class="btn btn-sm btn-default" onclick="' + changeMonthFn + '(1)">Next &gt;</button>';
            html += '</div>';
            
            html += '<table class="table table-bordered" style="margin-bottom: 0;">';
            html += '<thead><tr>';
            html += '<th style="text-align: center; padding: 5px;">Sun</th>';
            html += '<th style="text-align: center; padding: 5px;">Mon</th>';
            html += '<th style="text-align: center; padding: 5px;">Tue</th>';
            html += '<th style="text-align: center; padding: 5px;">Wed</th>';
            html += '<th style="text-align: center; padding: 5px;">Thu</th>';
            html += '<th style="text-align: center; padding: 5px;">Fri</th>';
            html += '<th style="text-align: center; padding: 5px;">Sat</th>';
            html += '</tr></thead><tbody>';
            
            var day = 1;
            for (var week = 0; week < 6; week++) {
                html += '<tr>';
                for (var dow = 0; dow < 7; dow++) {
                    if ((week === 0 && dow < startDayOfWeek) || day > daysInMonth) {
                        html += '<td style="background-color: #f5f5f5;"></td>';
                    } else {
                        var currentDay = day; // Capture current day value
                        
                        // Construct date string directly to avoid timezone issues
                        var paddedMonth = String(month + 1).padStart(2, '0');
                        var paddedDay = String(currentDay).padStart(2, '0');
                        var dateStr = year + '-' + paddedMonth + '-' + paddedDay;
                        
                        var dateObj = new Date(dateStr + 'T00:00:00');
                        var isSelected = datesArray.some(function(d) { 
                            return d.toISOString().split('T')[0] === dateStr; 
                        });
                        var isHoliday = $scope.isHoliday(dateStr);
                        var holidayInfo = isHoliday ? $scope.getHolidayInfo(dateStr) : null;
                        
                        // Check if date is disabled (for year restriction)
                        var isDisabled = allowedYear && year !== allowedYear;
                        
                        var bgColor = isDisabled ? '#f5f5f5' :
                                      isSelected ? (type === 'Actual' ? '#FFA726' : '#4CAF50') : 
                                      isHoliday ? '#ffeb3b' : 'white';
                        var textColor = isDisabled ? '#ccc' :
                                        isSelected ? 'white' : 
                                        isHoliday ? '#e65100' : 'black';
                        var cellClass = isHoliday && !isDisabled ? 'holiday-date' : '';
                        if (isDisabled) cellClass += ' disabled-date';
                        var title = isDisabled ? 'Only dates in year ' + allowedYear + ' are allowed' :
                                    isHoliday ? 'Holiday: ' + holidayInfo.name : '';
                        var cursor = isDisabled ? 'not-allowed' : 'pointer';
                        
                        html += '<td onclick="' + (isDisabled ? '' : toggleDateFn + '(&quot;' + dateStr + '&quot;)') + '" ';
                        html += 'class="multi-date-calendar ' + cellClass + '" ';
                        html += 'title="' + title + '" ';
                        html += 'style="text-align: center; padding: 8px; cursor: ' + cursor + '; background-color: ' + bgColor + '; color: ' + textColor + '; font-weight: ' + (isHoliday && !isDisabled ? 'bold' : 'normal') + ';">';
                        html += currentDay;
                        if (isHoliday && !isDisabled) {
                            html += '<span class="holiday-icon">🎉</span>';
                        }
                        html += '</td>';
                        day++;
                    }
                }
                html += '</tr>';
                if (day > daysInMonth) break;
            }
            
            html += '</tbody></table>';
            container.innerHTML = html;
            
            updateDisplay();
        }
        
        function updateDisplay() {
            var html = '';
            if (datesArray.length > 0) {
                html = '<strong>Selected (' + datesArray.length + '):</strong> ';
                datesArray.sort(function(a, b) { return a - b; });
                datesArray.forEach(function(d) {
                    var labelClass = type === 'Actual' ? 'label-warning' : 'label-success';
                    html += '<span class="label ' + labelClass + '" style="margin: 2px; font-size: 11px;">' + 
                            d.toISOString().split('T')[0] + '</span> ';
                });
            } else {
                html = '<small class="text-muted">No dates selected</small>';
            }
            display.innerHTML = html;
        }
        
        function getMonthName(month) {
            var months = ['January', 'February', 'March', 'April', 'May', 'June',
                         'July', 'August', 'September', 'October', 'November', 'December'];
            return months[month];
        }
        
        // Make functions globally accessible with unique names for onclick handlers
        window[changeMonthFn] = function(delta) {
            currentMonth += delta;
            if (currentMonth < 0) {
                currentMonth = 11;
                currentYear--;
            } else if (currentMonth > 11) {
                currentMonth = 0;
                currentYear++;
            }
            renderCalendar(currentMonth, currentYear);
        };
        
        window[toggleDateFn] = function(dateStr) {
            console.log('toggleDateFn called with dateStr:', dateStr);
            
            // Parse the date string and create UTC date to avoid timezone issues
            var parts = dateStr.split('-');
            var year = parseInt(parts[0]);
            var month = parseInt(parts[1]) - 1; // months are 0-indexed
            var day = parseInt(parts[2]);
            var dateObj = new Date(Date.UTC(year, month, day, 0, 0, 0));
            
            console.log('Created dateObj:', dateObj);
            console.log('ISO string:', dateObj.toISOString());
            console.log('Split result:', dateObj.toISOString().split('T')[0]);
            
            var existingIndex = -1;
            for (var i = 0; i < datesArray.length; i++) {
                var existingDateStr = datesArray[i].toISOString().split('T')[0];
                if (existingDateStr === dateStr) {
                    existingIndex = i;
                    break;
                }
            }
            
            if (existingIndex > -1) {
                console.log('Removing from array');
                datesArray.splice(existingIndex, 1);
            } else {
                console.log('Adding to array');
                datesArray.push(dateObj);
            }
            
            console.log('Array now contains:', datesArray.map(function(d) { return d.toISOString().split('T')[0]; }));
            
            renderCalendar(currentMonth, currentYear);
            
            // Trigger validation for modal date selection
            if (type === 'Plan') {
                $scope.validateModalScheduleHours();
            } else if (validationFnName && typeof window[validationFnName] === 'function') {
                window[validationFnName]();
            }
        };
        
        // Initial render
        renderCalendar(currentMonth, currentYear);
    }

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
        console.log('initializePlanCalendar called for detail:', detail);
        if (!detail.planCalendarMonth && detail.planCalendarMonth !== 0) {
            detail.planCalendarMonth = new Date().getMonth();
        }
        $scope.updatePlanCalendar(detail);
        console.log('Plan calendar initialized. Weeks:', detail.planCalendarWeeks ? detail.planCalendarWeeks.length : 'none');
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

    // REMOVED OLD togglePlanDate - using new version with dateStr parameter

    // REMOVED OLD toggleActualDate - using new version with dateStr parameter

    // REMOVED OLD isPlanDateSelected - not needed for new inline calendar

    // REMOVED OLD isActualDateSelected - not needed for new inline calendar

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
    $scope.savePlan = function(status) {
        // Prevent multiple submissions
        if ($scope.savingPlan) {
            return;
        }

        // Validation
        if (!$scope.currentPlan.tp_year) {
            bootbox.alert('Please select a year.');
            return;
        }

        if ($scope.planDetails.length === 0) {
            bootbox.alert('Please add at least one training course.');
            return;
        }

        // Check if a master plan already exists for this year (only when creating new)
        if (!$scope.isEditMode) {
            var existingPlan = $scope.trainingPlans.find(function(plan) {
                return parseInt(plan.tp_year) === parseInt($scope.currentPlan.tp_year);
            });
            
            if (existingPlan) {
                bootbox.alert('A Master Training Plan already exists for year ' + $scope.currentPlan.tp_year + '. Please edit the existing plan or choose a different year.');
                return;
            }
        }

        // Store the target status but don't change current status yet
        var targetStatus = status;

        // Different confirmation messages based on action
        var confirmMessage = '';
        if ($scope.isEditMode) {
            confirmMessage = 'Are you sure you want to update this training plan? This will save all changes and redirect you to the training plan view.';
        } else {
            if (status === 'FR') {
                confirmMessage = 'Are you sure you want to submit this training plan for review? Once submitted, it will be sent to the approvers.';
            } else if (status === 'FP') {
                confirmMessage = 'Are you sure you want to submit this training plan for planning?';
            } else {
                confirmMessage = 'Save this training plan as draft?';
            }
        }

        // Show confirmation dialog
        bootbox.confirm({
            message: confirmMessage,
            buttons: {
                confirm: {
                    label: '<i class="fa fa-check"></i> ' + ($scope.isEditMode ? 'Yes, Update' : (targetStatus === 'FR' ? 'Yes, Submit for Review' : targetStatus === 'FP' ? 'Yes, Submit for Planning' : 'Yes, Save')),
                    className: targetStatus === 'FR' || targetStatus === 'FP' ? 'btn-success' : 'btn-primary'
                },
                cancel: {
                    label: '<i class="fa fa-times"></i> Cancel',
                    className: 'btn-default'
                }
            },
            callback: function(result) {
                if (result) {
                    // Set loading state and status only after user confirms
                    $scope.savingPlan = true;
                    if (targetStatus) {
                        $scope.currentPlan.status = targetStatus;
                    }
                    
                    // Set reviewed_by when saving as Draft or submitting for review
                    if ((targetStatus === 'D' || targetStatus === 'FR') && $scope.currentPlan.noted_by) {
                        $scope.currentPlan.reviewed_by = $scope.currentPlan.noted_by;
                    }
                    proceedWithSave();
                } else {
                    // Reset loading state if cancelled
                    $scope.savingPlan = false;
                    $scope.$apply();
                }
            }
        });
    };

    // Proceed with saving the plan
    function proceedWithSave() {
        // Initialize loading state if not set
        if (!$scope.savingPlan) {
            $scope.savingPlan = true;
        }
        
        // Ensure status is set
        if (!$scope.currentPlan.status) {
            $scope.currentPlan.status = 'D';
        }
        
        // Prepare data
        var planData = {
            plan: $scope.currentPlan,
            details: $scope.planDetails.map(function(detail) {
                // HTML5 time inputs return "HH:MM" strings, keep them as-is
                var timeFrom = null;
                var timeTo = null;
                
                if (detail.class_time_from) {
                    // If it's already a string in HH:MM format, use it directly
                    if (typeof detail.class_time_from === 'string') {
                        timeFrom = detail.class_time_from;
                    } else if (detail.class_time_from instanceof Date) {
                        // If somehow it's a Date object, extract the time
                        timeFrom = detail.class_time_from.toTimeString().split(' ')[0].substring(0, 5); // Gets HH:MM
                    }
                }
                
                if (detail.class_time_to) {
                    // If it's already a string in HH:MM format, use it directly
                    if (typeof detail.class_time_to === 'string') {
                        timeTo = detail.class_time_to;
                    } else if (detail.class_time_to instanceof Date) {
                        // If somehow it's a Date object, extract the time
                        timeTo = detail.class_time_to.toTimeString().split(' ')[0].substring(0, 5); // Gets HH:MM
                    }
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
                    actual_plan_dates: detail.actual_plan_dates || [],
                    schedules: detail.schedules || [] // Include schedules array
                };
            })
        };

        var apiMethod = $scope.isEditMode ? 
            adminFactory.updateTrainingPlan : 
            adminFactory.insertTrainingPlan;

        apiMethod(planData).then(function(result) {
            $scope.savingPlan = false; // Reset loading state
            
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
            $scope.savingPlan = false; // Reset loading state on error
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
        $window.history.back();
    };

    // Check if current user can approve based on status and role
    $scope.canUserApprove = function() {
        if (!$scope.currentPlan) return false;
        
        var currentUser = authService.authentication.userAccount;
        var status = $scope.currentPlan.status;
        
        // FR status - must be noted_by (the person who reviews)
        if (status === 'FR' || status === 'For Review') {
            return currentUser === $scope.currentPlan.noted_by;
        }
        
        // FN status - must be noted_by (the person who notes)
        if (status === 'FN') {
            return currentUser === $scope.currentPlan.noted_by;
        }
        
        // FVP status - must be vp_approver
        if (status === 'FVP') {
            return currentUser === $scope.currentPlan.vp_approver;
        }
        
        // FAP status - must be one of the three approvers AND not yet approved
        if (status === 'FAP') {
            // Check if user is aspac_approver and hasn't approved yet
            if (currentUser === $scope.currentPlan.aspac_approver && !$scope.currentPlan.aspac_approved_date) {
                return true;
            }
            // Check if user is alkhemy_approver and hasn't approved yet
            if (currentUser === $scope.currentPlan.alkhemy_approver && !$scope.currentPlan.alkhemy_approved_date) {
                return true;
            }
            // Check if user is superhawk_approver and hasn't approved yet
            if (currentUser === $scope.currentPlan.superhawk_approver && !$scope.currentPlan.superhawk_approved_date) {
                return true;
            }
        }
        
        return false;
    };

    // Check if current user is the one who prepared the plan
    $scope.isUserPreparer = function() {
        if (!$scope.currentPlan) return false;
        var currentUser = authService.authentication.userAccount;
        return currentUser === $scope.currentPlan.prepared_by;
    };

    // Check if current user is from HR department
    $scope.isUserHR = function() {
        return authService.authentication.isHr === true;
    };

    // Approve Master Training Plan
    $scope.approveMasterPlan = function(planId) {
        // Determine action based on current status
        var currentStatus = $scope.currentPlan ? $scope.currentPlan.status : '';
        var actionLabel = 'approved';
        var actionVerb = 'Approved';
        var successMessage = 'Master Training Plan approved successfully!';
        
        if (currentStatus === 'FR' || currentStatus === 'For Review') {
            actionLabel = 'reviewed';
            actionVerb = 'Reviewed';
            successMessage = 'Master Training Plan reviewed successfully!';
        } else if (currentStatus === 'FP' || currentStatus === 'For Planning') {
            actionLabel = 'submit for review';
            actionVerb = 'Submit for Review';
            successMessage = 'Master Training Plan submitted for review successfully!';
        } else if (currentStatus === 'FN' || currentStatus === 'For Noting') {
            actionLabel = 'note';
            actionVerb = 'Note';
            successMessage = 'Master Training Plan noted successfully!';
        }
        
        bootbox.confirm({
            message: '<i class="fa fa-question-circle" style="font-size: 24px; color: #5cb85c;"></i><br><br>Are you sure you want to <strong>' + actionLabel + '</strong> this Master Training Plan?',
            buttons: {
                confirm: {
                    label: '<i class="fa fa-check"></i> Yes, ' + actionVerb,
                    className: 'btn-success'
                },
                cancel: {
                    label: '<i class="fa fa-times"></i> Cancel',
                    className: 'btn-default'
                }
            },
            callback: function(result) {
                if (result) {
                    console.log('Approving plan ID:', planId);
                    var currentUserId = authService.authentication.userAccount;
                    console.log('Current user ID:', currentUserId);
                    
                    adminFactory.approveTrainingPlan(planId, currentUserId)
                        .then(function(response) {
                            console.log('Approval response:', response);
                            if (response.data && response.data.status === 'success') {
                                // Get the updated plan data to determine next approver
                                adminFactory.getTrainingPlanById(planId).then(function(result) {
                                    var nextApproverInfo = '';
                                    
                                    if (result.data && result.data.status === 'success') {
                                        var updatedPlan = result.data.plan;
                                        var newStatus = updatedPlan.status;
                                        
                                        if (newStatus === 'FVP') {
                                            nextApproverInfo = '<br><br><strong>Next Approver:</strong><br>' + (updatedPlan.vp_approver_name || 'N/A') + ' (VP - Finance & Admin)';
                                        } else if (newStatus === 'FAP') {
                                            var approvers = [];
                                            if (!updatedPlan.aspac_approved_date && updatedPlan.aspac_approver_name) {
                                                approvers.push(updatedPlan.aspac_approver_name + ' (ASPAC President)');
                                            }
                                            if (!updatedPlan.alkhemy_approved_date && updatedPlan.alkhemy_approver_name) {
                                                approvers.push(updatedPlan.alkhemy_approver_name + ' (Alkhemy President)');
                                            }
                                            if (!updatedPlan.superhawk_approved_date && updatedPlan.superhawk_approver_name) {
                                                approvers.push(updatedPlan.superhawk_approver_name + ' (Superhawk President)');
                                            }
                                            if (approvers.length > 0) {
                                                nextApproverInfo = '<br><br><strong>Pending Approvers:</strong><br>' + approvers.join('<br>');
                                            }
                                        }
                                    }
                                    
                                    bootbox.alert({
                                        message: '<i class="fa fa-check-circle" style="font-size: 24px; color: #5cb85c;"></i><br><br>' + successMessage + nextApproverInfo,
                                        className: 'success-alert',
                                        callback: function() {
                                            // Reload the current plan to show updated status
                                            loadPlanDetails($stateParams.planId);
                                        }
                                    });
                                });
                            } else {
                                bootbox.alert('Error: ' + (response.data.message || 'Unknown error occurred'));
                            }
                        })
                        .catch(function(error) {
                            console.error('Error approving master training plan:', error);
                            console.error('Error details:', error.data);
                            bootbox.alert('Error approving Master Training Plan. Please try again. Error: ' + (error.statusText || error.message || 'Unknown error'));
                        });
                }
            }
        });
    };

    // Revert Master Training Plan (formerly Reject)
    $scope.rejectMasterPlan = function(planId) {
        bootbox.prompt({
            title: '<i class="fa fa-undo" style="color: #f0ad4e;"></i> Revert Master Training Plan ',
            message: 'Please provide a reason for reverting this plan back to For Planning status:',
            inputType: 'textarea',
            buttons: {
                confirm: {
                    label: '<i class="fa fa-undo"></i> Revert to For Planning',
                    className: 'btn-warning'
                },
                cancel: {
                    label: '<i class="fa fa-ban"></i> Cancel',
                    className: 'btn-default'
                }
            },
            callback: function(reason) {
                if (reason !== null && reason.trim() !== '') {
                    var currentUser = $scope.authentication ? $scope.authentication.userAccount : null;
                    adminFactory.rejectTrainingPlan(planId, reason, currentUser)
                        .then(function(response) {
                            if (response.data && response.data.status === 'success') {
                                bootbox.alert({
                                    message: '<i class="fa fa-check-circle" style="font-size: 24px; color: #5cb85c;"></i><br><br>Master Training Plan reverted to For Planning status successfully!<br><small>The preparer can now make changes and resubmit.</small>',
                                    className: 'success-alert',
                                    callback: function() {
                                        // Reload the current plan to show updated status
                                        loadPlanDetails($stateParams.planId);
                                    }
                                });
                            } else {
                                bootbox.alert('Error reverting Master Training Plan: ' + (response.data.message || 'Unknown error'));
                            }
                        })
                        .catch(function(error) {
                            console.error('Error reverting master training plan:', error);
                            bootbox.alert('Error reverting Master Training Plan. Please try again.');
                        });
                } else if (reason !== null) {
                    bootbox.alert('Please provide a reason for reverting.');
                }
            }
        });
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
            case 'FR': return 'label-warning'; // For Review - orange/yellow
            case 'For Review': return 'label-warning'; // For Review (legacy) - orange/yellow
            case 'FP': return 'label-success'; // For Planning - green
            case 'FN': return 'label-warning'; // For Notation - orange/yellow
            case 'FVP': return 'label-info'; // For VP Approval - blue
            case 'FAP': return 'label-info'; // For All Approvers - blue
            case 'X': return 'label-success'; // Completed - green
            case 'Pending': return 'label-warning';
            case 'Approved': return 'label-success';
            case 'Rejected': return 'label-danger';
            default: return 'label-info';
        }
    };

    // Get card border style based on status
    $scope.getCardBorderStyle = function(status) {
        switch(status) {
            case 'FR': // For Review
            case 'For Review': // For Review (legacy)
                return 'border: 3px solid #f0ad4e; box-shadow: 0 0 10px rgba(240, 173, 78, 0.5);';
            case 'FP': // For Planning
                return 'border: 3px solid #5cb85c; box-shadow: 0 0 10px rgba(92, 184, 92, 0.5);';
            case 'FN': // For Notation
                return 'border: 3px solid #f0ad4e; box-shadow: 0 0 10px rgba(240, 173, 78, 0.5);';
            case 'FVP': // For VP Approval
            case 'FAP': // For All Approvers
                return 'border: 3px solid #5bc0de; box-shadow: 0 0 10px rgba(91, 192, 222, 0.5);';
            case 'X': // Completed
                return 'border: 3px solid #5cb85c; box-shadow: 0 0 10px rgba(92, 184, 92, 0.5);';
            default:
                return 'border: 1px solid #ddd;';
        }
    };

    // Get label text for "Reviewed By" based on status
    $scope.getReviewerLabel = function(status) {
        if (status === 'FR' || status === 'For Review') {
            return 'FOR REVIEW';
        } else {
            return 'REVIEWED BY';
        }
    };

    // Get status display text
    $scope.getStatusDisplayText = function(status) {
        switch(status) {
            case 'D': return 'Draft';
            case 'FR': return 'For Review';
            case 'For Review': return 'For Review'; // Legacy support
            case 'FP': return 'For Planning';
            case 'FN': return 'For Notation';
            case 'FVP': return 'For VP Approval';
            case 'FAP': return 'For Approval';
            case 'X': return 'Approved';
            case 'Draft': return 'Draft'; // Legacy support
            default: return status;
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
    // Format class time for display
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

    // Get class time from schedules (for display when detail.class_time_from is null)
    $scope.getClassTimeFromSchedules = function(detail) {
        // First check if detail has direct class_time_from and class_time_to
        if (detail.class_time_from && detail.class_time_to) {
            return $scope.formatClassTime(detail.class_time_from, detail.class_time_to);
        }
        
        // Otherwise, get from first schedule
        if (detail.schedules && Array.isArray(detail.schedules) && detail.schedules.length > 0) {
            var schedule = detail.schedules[0];
            if (schedule.class_time_from && schedule.class_time_to) {
                return $scope.formatClassTime(schedule.class_time_from, schedule.class_time_to);
            }
        }
        
        return '';
    };

    // Group training details by type
    // Cache the result to prevent infinite digest loop
    $scope.groupedDetails = [];
    
    function updateGroupedDetails() {
        if (!$scope.planDetails || $scope.planDetails.length === 0) {
            $scope.groupedDetails = [];
            return;
        }

        var groups = {};
        var typeData = [];

        // Group details by type_name and store type_id
        $scope.planDetails.forEach(function(detail) {
            var typeName, typeId;
            
            // If type_id is null, group by code prefix (IHS/OTS)
            if (!detail.type_id || detail.type_id === null) {
                var codePrefix = detail.code ? detail.code.split('-')[0] : 'OTHERS';
                
                if (codePrefix === 'IHS') {
                    typeId = 'IHS';
                    typeName = 'In-house';
                } else if (codePrefix === 'OTS') {
                    typeId = 'OTS';
                    typeName = 'Outsourced';
                } else {
                    typeId = 999;
                    typeName = 'OTHERS';
                }
            } else {
                typeId = detail.type_id;
                typeName = detail.type_name || 'OTHERS';
            }
            
            if (!groups[typeName]) {
                groups[typeName] = {
                    name: typeName,
                    id: typeId,
                    details: [],
                    collapsed: true
                };
                typeData.push(groups[typeName]);
            }
            
            groups[typeName].details.push(detail);
        });

        // Sort types by type_id in ascending order
        typeData.sort(function(a, b) {
            // Handle string type IDs (IHS, OTS) separately
            var aIsString = typeof a.id === 'string' && isNaN(a.id);
            var bIsString = typeof b.id === 'string' && isNaN(b.id);
            
            if (aIsString && bIsString) {
                return a.id.localeCompare(b.id);
            } else if (aIsString) {
                return 1;
            } else if (bIsString) {
                return -1;
            } else {
                return (parseInt(a.id) || 999) - (parseInt(b.id) || 999);
            }
        });

        $scope.groupedDetails = typeData;
    }
    
    // Keep the function for backward compatibility, but return cached result
    $scope.groupByClassification = function() {
        return $scope.groupedDetails;
    };

    // Get continuous index across all classifications (for print view)
    $scope.getContinuousIndex = function(groupIndex, detailIndex) {
        // Safeguard: ensure groupedDetails is initialized
        if (!$scope.groupedDetails || !Array.isArray($scope.groupedDetails)) {
            return detailIndex + 1;
        }
        
        var count = 0;
        
        // Count all items in previous groups
        for (var i = 0; i < groupIndex; i++) {
            if ($scope.groupedDetails[i] && $scope.groupedDetails[i].details) {
                if ($scope.filterSignupsOnly && typeof $scope.signupFilter === 'function') {
                    // When consolidating, count only filtered items (with signups)
                    count += $scope.groupedDetails[i].details.filter($scope.signupFilter).length;
                } else {
                    // When not consolidating, count all items
                    count += $scope.groupedDetails[i].details.length;
                }
            }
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
            
            // Group data by type
            var groups = $scope.groupByClassification();
            var rowIndex = 1;
            
            groups.forEach(function(group) {
                // Filter details based on consolidate toggle
                var detailsToExport = group.details.filter(function(detail) {
                    return $scope.signupFilter(detail);
                });
                
                // Skip this group if no details after filtering
                if (detailsToExport.length === 0) {
                    return;
                }
                
                // Type header row
                html += '<tr><td colspan="19" class="classification">' + group.name + '</td></tr>';
                
                // Add training details for this type
                detailsToExport.forEach(function(detail) {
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
            
            // Add Requested Training Section if available
            if ($scope.masterPlanRequests && $scope.masterPlanRequests.length > 0) {
                html += '<tr><td colspan="19" class="no-border" style="background-color: white; padding: 20px 0 10px 0;">&nbsp;</td></tr>';
                html += '<tr><td colspan="19" style="background-color: #f0f0f0; padding: 8px; border-left: 4px solid #337ab7; font-weight: bold; font-size: 10pt;">Requested Trainings</td></tr>';
                html += '<tr>';
                html += '<th class="header" style="background-color: #46EC04; width: 30px; border: 1px solid #333; padding: 5px; text-align: center; font-size: 8pt;">#</th>';
                html += '<th class="header" style="background-color: #46EC04; width: 150px; border: 1px solid #333; padding: 5px; text-align: center; font-size: 8pt;">Training Name</th>';
                html += '<th class="header" style="background-color: #46EC04; width: 200px; border: 1px solid #333; padding: 5px; text-align: center; font-size: 8pt;">Description</th>';
                html += '<th class="header" style="background-color: #46EC04; width: 80px; border: 1px solid #333; padding: 5px; text-align: center; font-size: 8pt;">Division</th>';
                html += '<th class="header" style="background-color: #46EC04; width: 80px; border: 1px solid #333; padding: 5px; text-align: center; font-size: 8pt;">Department</th>';
                html += '<th class="header" style="background-color: #46EC04; width: 60px; border: 1px solid #333; padding: 5px; text-align: center; font-size: 8pt;">Class Hours</th>';
                html += '<th class="header" style="background-color: #46EC04; width: 80px; border: 1px solid #333; padding: 5px; text-align: center; font-size: 8pt;">Cost per Hour</th>';
                html += '<th class="header" style="background-color: #46EC04; width: 80px; border: 1px solid #333; padding: 5px; text-align: center; font-size: 8pt;">Cost per Pax</th>';
                html += '<th colspan="11" class="header" style="background-color: #46EC04; border: 1px solid #333; padding: 5px; text-align: center; font-size: 8pt;">Participants</th>';
                html += '</tr>';
                
                $scope.masterPlanRequests.forEach(function(request, index) {
                    html += '<tr>';
                    html += '<td style="text-align: center; vertical-align: middle; font-size: 8pt; border: 1px solid #333; padding: 3px;">' + (index + 1) + '</td>';
                    html += '<td style="vertical-align: middle; font-size: 8pt; border: 1px solid #333; padding: 3px;"><strong>' + (request.name || '') + '</strong></td>';
                    html += '<td style="vertical-align: middle; font-size: 8pt; border: 1px solid #333; padding: 3px;">' + (request.description || '') + '</td>';
                    html += '<td style="vertical-align: middle; font-size: 8pt; border: 1px solid #333; padding: 3px;">' + (request.division_name || '') + '</td>';
                    html += '<td style="vertical-align: middle; font-size: 8pt; border: 1px solid #333; padding: 3px;">' + (request.department_name || '') + '</td>';
                    html += '<td style="text-align: center; vertical-align: middle; font-size: 8pt; border: 1px solid #333; padding: 3px;">' + (request.class_hours || '') + '</td>';
                    html += '<td style="text-align: center; vertical-align: middle; font-size: 8pt; border: 1px solid #333; padding: 3px;">' + (request.cost_per_hour ? parseFloat(request.cost_per_hour).toFixed(2) : '') + '</td>';
                    html += '<td style="text-align: center; vertical-align: middle; font-size: 8pt; border: 1px solid #333; padding: 3px;">' + (request.cost_per_pax ? parseFloat(request.cost_per_pax).toFixed(2) : '') + '</td>';
                    html += '<td colspan="11" style="vertical-align: middle; font-size: 7pt; border: 1px solid #333; padding: 3px;">' + (request.participants_display || 'No participants') + '</td>';
                    html += '</tr>';
                });
            }
            
            // Add signature section
            html += '<tr><td colspan="19" class="no-border" style="background-color: white; padding: 20px 0 10px 0;">&nbsp;</td></tr>';
            html += '<tr>';
            html += '<td colspan="4" style="vertical-align: top; padding: 10px; border: none; font-size: 8pt; font-family: Calibri, sans-serif;">';
            html += '<strong>Prepared by</strong><br><br>';
            html += '<strong style="text-decoration: underline;">' + ($scope.currentPlan.prepared_by_name || 'N/A') + '</strong><br>';
            html += 'Quality Systems Coordinator<br>';
            if ($scope.currentPlan.created_at) {
                var createdDate = new Date($scope.currentPlan.created_at);
                html += createdDate.toLocaleDateString('en-US', {month: 'long', day: 'numeric', year: 'numeric'}) + '<br>';
                html += '<span style="font-size: 7pt; color: #666; font-style: italic;">Electronically Signed</span>';
            } else {
                html += 'DATE SIGNED: _______________';
            }
            html += '</td>';
            html += '<td colspan="3" style="vertical-align: top; padding: 10px; border: none; font-size: 8pt; font-family: Calibri, sans-serif;">';
            html += '<strong>Noted by</strong><br><br>';
            html += '<strong style="text-decoration: underline;">' + ($scope.currentPlan.noted_by_name || 'N/A') + '</strong><br>';
            html += 'Manager - HR & Admin<br>';
            if ($scope.currentPlan.noted_date) {
                var notedDate = new Date($scope.currentPlan.noted_date);
                html += notedDate.toLocaleDateString('en-US', {month: 'long', day: 'numeric', year: 'numeric'}) + '<br>';
                html += '<span style="font-size: 7pt; color: #666; font-style: italic;">Electronically Signed</span>';
            } else {
                html += 'DATE SIGNED: _______________';
            }
            html += '</td>';
            html += '<td colspan="12" style="vertical-align: top; padding: 10px; border: none; font-size: 8pt; font-family: Calibri, sans-serif;">';
            html += '<strong>Approved By:</strong><br><br>';
            html += '<table style="width: 100%; border-collapse: collapse;"><tr>';
            html += '<td style="width: 25%; vertical-align: top; padding: 0 10px 0 0; border: none;">';
            html += '<strong style="text-decoration: underline;">' + ($scope.currentPlan.vp_approver_name || 'N/A') + '</strong><br>';
            html += 'Vice President - Finance & Admin<br>';
            if ($scope.currentPlan.vp_approved_date) {
                var vpDate = new Date($scope.currentPlan.vp_approved_date);
                html += vpDate.toLocaleDateString('en-US', {month: 'long', day: 'numeric', year: 'numeric'}) + '<br>';
                html += '<span style="font-size: 7pt; color: #666; font-style: italic;">Electronically Signed</span>';
            } else {
                html += 'DATE SIGNED: _______________';
            }
            html += '</td>';
            html += '<td style="width: 25%; vertical-align: top; padding: 0 10px 0 0; border: none;">';
            html += '<strong style="text-decoration: underline;">' + ($scope.currentPlan.aspac_approver_name || 'N/A') + '</strong><br>';
            html += 'President - ASPAC International Inc.<br>';
            if ($scope.currentPlan.aspac_approved_date) {
                var aspacDate = new Date($scope.currentPlan.aspac_approved_date);
                html += aspacDate.toLocaleDateString('en-US', {month: 'long', day: 'numeric', year: 'numeric'}) + '<br>';
                html += '<span style="font-size: 7pt; color: #666; font-style: italic;">Electronically Signed</span>';
            } else {
                html += 'DATE SIGNED: _______________';
            }
            html += '</td>';
            html += '<td style="width: 25%; vertical-align: top; padding: 0 10px 0 0; border: none;">';
            html += '<strong style="text-decoration: underline;">' + ($scope.currentPlan.alkhemy_approver_name || 'N/A') + '</strong><br>';
            html += 'President - Alkhemy Properties Inc.<br>';
            if ($scope.currentPlan.alkhemy_approved_date) {
                var alkhemyDate = new Date($scope.currentPlan.alkhemy_approved_date);
                html += alkhemyDate.toLocaleDateString('en-US', {month: 'long', day: 'numeric', year: 'numeric'}) + '<br>';
                html += '<span style="font-size: 7pt; color: #666; font-style: italic;">Electronically Signed</span>';
            } else {
                html += 'DATE SIGNED: _______________';
            }
            html += '</td>';
            html += '<td style="width: 25%; vertical-align: top; padding: 0; border: none;">';
            html += '<strong style="text-decoration: underline;">' + ($scope.currentPlan.superhawk_approver_name || 'N/A') + '</strong><br>';
            html += 'President - Superhawk Logistics Inc.<br>';
            if ($scope.currentPlan.superhawk_approved_date) {
                var superhawkDate = new Date($scope.currentPlan.superhawk_approved_date);
                html += superhawkDate.toLocaleDateString('en-US', {month: 'long', day: 'numeric', year: 'numeric'}) + '<br>';
                html += '<span style="font-size: 7pt; color: #666; font-style: italic;">Electronically Signed</span>';
            } else {
                html += 'DATE SIGNED: _______________';
            }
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
    
    // Initialize filter variables
    $scope.searchText = '';
    $scope.statusFilter = '';
    
    // Custom filter function to handle both text search and status filtering
    $scope.customFilter = function(planDiv) {
        var textMatch = true;
        var statusMatch = true;
        
        // Text search filter (searches across multiple fields)
        if ($scope.searchText && $scope.searchText.trim() !== '') {
            var searchTerm = $scope.searchText.toLowerCase();
            textMatch = (planDiv.tp_year && planDiv.tp_year.toString().toLowerCase().indexOf(searchTerm) !== -1) ||
                       (planDiv.dept_name && planDiv.dept_name.toLowerCase().indexOf(searchTerm) !== -1) ||
                       (planDiv.Div_name && planDiv.Div_name.toLowerCase().indexOf(searchTerm) !== -1) ||
                       (planDiv.di_name && planDiv.di_name.toLowerCase().indexOf(searchTerm) !== -1) ||
                       (planDiv.created_by_name && planDiv.created_by_name.toLowerCase().indexOf(searchTerm) !== -1);
        }
        
        // Status filter
        if ($scope.statusFilter && $scope.statusFilter !== '') {
            statusMatch = planDiv.status === $scope.statusFilter;
        }
        
        return textMatch && statusMatch;
    };
    
    // Status options for dropdown filter - UPDATED: November 13, 2025 - Use status codes with display text
    $scope.statusOptions = [
        { code: 'D', label: 'Draft' },
        { code: 'S', label: 'Submitted' },
        { code: 'A', label: 'Approved' }
    ];
    
    // Check if current user can edit a plan (must be preparer and status must be Draft)
    $scope.canEditPlan = function(planDiv) {
        var isPreparer = planDiv.prepared_by === $scope.authentication.userAccount || 
                        planDiv.created_by === $scope.authentication.userAccount;
        var isDraft = planDiv.status === 'D' || planDiv.status === 'Draft';
        return isPreparer && isDraft;
    };
    
    // Initialize
    $scope.init = function() {
        console.log('Training Plan List Controller initialized');
        console.log('Current user:', $scope.authentication.userAccount);
        $scope.loadMyTrainingPlanDivisions();
     
    };
    
    // Load user's training plan divisions
    $scope.loadMyTrainingPlanDivisions = function() {
        console.log('Loading my training plan divisions...');
        // Now loads both: plans created by user AND plans where user is dept_approver
        adminFactory.getMyTrainingPlanDivisions($scope.authentication.userAccount)
            .then(function(response) {
                if (response.data && !response.data.error) {
                    $scope.myTrainingPlanDivisions = response.data;
                    console.log('My training plan divisions loaded (includes dept_approver):', $scope.myTrainingPlanDivisions);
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
        if (planDiv.status !== 'D' && planDiv.status !== 'Draft') {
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
        if (planDiv.status !== 'D' && planDiv.status !== 'Draft') {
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
    
    // Cancel training plan division submission
    $scope.cancelTrainingPlanDiv = function(planDiv) {
        if (planDiv.status !== 'S') {
            bootbox.alert({
                message: '<i class="fa fa-exclamation-triangle" style="color: orange; font-size: 24px;"></i><br><br><strong>Not Submitted</strong><br><br>This training plan is not currently submitted.',
                className: 'training-bootbox'
            });
            return;
        }
        
        bootbox.confirm({
            message: '<i class="fa fa-ban" style="color: orange; font-size: 24px;"></i><br><br><strong>Cancel Submission</strong><br><br>Are you sure you want to cancel the submission of this training plan?<br><br>You will be able to edit it again after cancellation.',
            className: 'training-bootbox',
            buttons: {
                confirm: {
                    label: '<i class="fa fa-ban"></i> Cancel Submission',
                    className: 'btn-warning'
                },
                cancel: {
                    label: '<i class="fa fa-times"></i> Keep Submitted',
                    className: 'btn-default'
                }
            },
            callback: function(result) {
                if (result) {
                    adminFactory.cancelTrainingPlanDivision(planDiv.id).then(function(response) {
                        if (response.data && response.data.success) {
                            bootbox.alert({
                                message: '<i class="fa fa-check-circle" style="color: green; font-size: 24px;"></i><br><br><strong>Success!</strong><br><br>Training plan submission cancelled successfully!',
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
                                message: 'Error: ' + (response.data.message || 'Failed to cancel submission'),
                                className: 'training-bootbox'
                            });
                        }
                    }, function(error) {
                        console.error('Error cancelling submission:', error);
                        bootbox.alert({
                            message: 'Error cancelling training plan submission',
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
                                // Show approver information
                                var approverMessage = '<i class="fa fa-check-circle" style="color: green; font-size: 24px;"></i><br><br><strong>Success!</strong><br><br>Training plan submitted successfully!';
                                
                                if (planDiv.dept_approver_name) {
                                    approverMessage += '<br><br><div style="border-top: 1px solid #ddd; margin-top: 15px; padding-top: 15px;"><i class="fa fa-user"></i> <strong>Next Approver:</strong><br>' + planDiv.dept_approver_name + '</div>';
                                }
                                
                                bootbox.alert({
                                    message: approverMessage,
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
            case 'D':
            case 'Draft':
                return 'label-warning';
            case 'S':
            case 'Submitted':
                return 'label-info';
            case 'A':
            case 'Approved':
                return 'label-success';
            case 'R':
            case 'Rejected':
                return 'label-danger';
            default:
                return 'label-default';
        }
    };
    
    // Get status display text
    $scope.getStatusDisplayText = function(status) {
        switch(status) {
            case 'D':
                return 'Draft';
            case 'S':
                return 'Submitted';
            case 'A':
                return 'Approved';
            case 'R':
                return 'Rejected';
            case 'Draft':
                return 'Draft';
            case 'Submitted':
                return 'Submitted';
            case 'Approved':
                return 'Approved';
            case 'Rejected':
                return 'Rejected';
            default:
                return status;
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
app.controller('trainingPlanViewController', ['$scope', '$state', '$stateParams', '$timeout', '$window', 'adminFactory', 'authService',
    function($scope, $state, $stateParams, $timeout, $window, adminFactory, authService) {
    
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
    $scope.userInfoLoaded = false; // ADDED: December 10, 2025 - Track if user info has been loaded
    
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
    $scope.masterPlansInApproval = []; // Plans that are in approval process
    $scope.masterPlansProcessed = []; // Plans with status X (already processed/approved)
    $scope.selectedMasterPlan = null;
    $scope.currentPlanDiv = null; // The training_plan_div entry being viewed/created
    $scope.courseParticipants = []; // Array to hold participants for each course before saving
    $scope.deletedTrainingRequests = []; // ADDED: December 10, 2025 - Track deleted training requests for database removal
    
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
    // UPDATED: December 10, 2025 - Return promise for proper async handling
    $scope.loadUserDepartmentInfo = function() {
        // Check if user is department head, division head, or section head
        return adminFactory.checkDepartmentHead($scope.authentication.userAccount).then(function(result) {
            console.log('Department/Division/Section head check result:', result);
            // Allow if they have any divisions (department head, division head, OR section head)
            if (result.data && result.data.divisions && result.data.divisions.length > 0) {
                $scope.isDepartmentHead = true;
                $scope.availableDivisions = result.data.divisions || [];
                $scope.userInfoLoaded = true;
                console.log('User is Department/Division/Section Head!');
                console.log('Available divisions:', $scope.availableDivisions);
                
                // Auto-select first division if only one
                if ($scope.availableDivisions.length === 1) {
                    $scope.selectedDivisionForParticipants = $scope.availableDivisions[0];
                    console.log('Auto-selected single division:', $scope.selectedDivisionForParticipants);
                }
                
                // FIXED: December 10, 2025 - If master plan was auto-selected, validate it now
                if ($scope.selectedMasterPlan) {
                    console.log('Re-validating auto-selected master plan now that user info is loaded');
                    $scope.onMasterPlanSelected();
                }
            } else {
                $scope.isDepartmentHead = false;
                $scope.availableDivisions = [];
                $scope.userInfoLoaded = true; // ADDED: December 10, 2025 - Mark user info as loaded even if not a head
                console.log('User is NOT a Department/Division/Section Head');
                
                // FIXED: December 10, 2025 - Show error if master plan was auto-selected but user is not a head
                if ($scope.selectedMasterPlan) {
                    bootbox.alert('You must be a department or division head to create a training plan.');
                    $scope.selectedMasterPlan = null;
                }
            }
        }, function(error) {
            console.error('Error checking head status:', error);
            $scope.isDepartmentHead = false;
            $scope.userInfoLoaded = true; // ADDED: December 10, 2025 - Mark user info as loaded even on error
        });
    };
    
    // ADDED: October 22, 2025 - Load available master training plans for selection
    $scope.loadAvailableMasterPlans = function() {
        console.log('Loading available master training plans...');
        adminFactory.getTrainingPlans().then(function(result) {
            if (result.data && result.data.status === 'success') {
                var allPlans = result.data.data || [];
                
                // Filter to show only For Planning (FP) status plans
                $scope.masterTrainingPlans = allPlans.filter(function(plan) {
                    return plan.status === 'FP' || plan.status === 'For Planning';
                });
                
                // Track plans with status X (already processed/approved)
                $scope.masterPlansProcessed = allPlans.filter(function(plan) {
                    return plan.status === 'X';
                });
                
                // Track plans in approval process (not FP, D, or X status)
                $scope.masterPlansInApproval = allPlans.filter(function(plan) {
                    return plan.status !== 'FP' && plan.status !== 'For Planning' && 
                           plan.status !== 'D' && plan.status !== 'Draft' && 
                           plan.status !== 'X';
                });
                
                console.log('For Planning master training plans loaded:', $scope.masterTrainingPlans);
                console.log('Master plans processed (X):', $scope.masterPlansProcessed);
                console.log('Master plans in approval:', $scope.masterPlansInApproval);
                
                // Auto-select if only one plan available
                if ($scope.masterTrainingPlans.length === 1) {
                    $scope.selectedMasterPlan = $scope.masterTrainingPlans[0];
                    console.log('Auto-selected single master plan:', $scope.selectedMasterPlan);
                    $scope.onMasterPlanSelected();
                }
            } else {
                $scope.masterTrainingPlans = [];
                $scope.masterPlansInApproval = [];
                $scope.masterPlansProcessed = [];
                bootbox.alert('Error loading training plans. Please try again.');
            }
        }, function(error) {
            console.error('Error loading master plans:', error);
            $scope.masterTrainingPlans = [];
            $scope.masterPlansInApproval = [];
            $scope.masterPlansProcessed = [];
            bootbox.alert('Error loading training plans. Please try again.');
        });
    };
    
    // ADDED: October 22, 2025 - Load existing training_plan_div entry
    $scope.loadExistingPlanDiv = function() {
        console.log('Loading existing training plan division entry:', $scope.planDivId);
        
        // Load the training_plan_div details - try user's own plans first
        adminFactory.getMyTrainingPlanDivisions($scope.authentication.userAccount)
            .then(function(response) {
                if (response.data && !response.data.error) {
                    // Find the specific entry
                    var planDiv = response.data.find(function(item) {
                        return item.id == $scope.planDivId;
                    });
                    
                    if (planDiv) {
                        // Found in user's own plans
                        $scope.processPlanDivData(planDiv);
                    } else {
                        // Not found in user's plans - check if user is the approver
                        console.log('Plan not found in user plans, checking approval list...');
                        $scope.loadPlanDivFromApprovalList();
                    }
                } else {
                    // Error or no data - check approval list
                    console.log('Error or no data from getMyTrainingPlanDivisions, checking approval list...');
                    $scope.loadPlanDivFromApprovalList();
                }
            }, function(error) {
                console.error('Error loading user plans, checking approval list:', error);
                $scope.loadPlanDivFromApprovalList();
            });
    };
    
    // ADDED: Load plan from approval list if user is the dept_approver
    $scope.loadPlanDivFromApprovalList = function() {
        adminFactory.getTrainingPlanDivForApproval($scope.authentication.userAccount)
            .then(function(response) {
                if (response.data && response.data.status === 'success') {
                    // Find the specific entry where user is the approver
                    var planDiv = response.data.data.find(function(item) {
                        return item.id == $scope.planDivId;
                    });
                    
                    if (planDiv) {
                        // Found in approval list - user is the dept_approver
                        console.log('Found plan in approval list - user is dept_approver');
                        $scope.processPlanDivData(planDiv);
                    } else {
                        // Not found - show error
                        bootbox.alert({
                            message: '<i class="fa fa-exclamation-triangle" style="color: orange; font-size: 24px;"></i><br><br><strong>Not Found</strong><br><br>Training plan division entry not found or you do not have permission to view it.',
                            className: 'training-bootbox',
                            callback: function() {
                                $state.go('training-plan-list');
                            }
                        });
                    }
                } else {
                    // Not in approval list either - show error
                    bootbox.alert({
                        message: '<i class="fa fa-exclamation-triangle" style="color: orange; font-size: 24px;"></i><br><br><strong>Not Found</strong><br><br>Training plan division entry not found.',
                        className: 'training-bootbox',
                        callback: function() {
                            $state.go('training-plan-list');
                        }
                    });
                }
            }, function(error) {
                console.error('Error loading approval list:', error);
                bootbox.alert({
                    message: '<i class="fa fa-exclamation-triangle" style="color: red; font-size: 24px;"></i><br><br><strong>Error</strong><br><br>Error loading training plan division.',
                    className: 'training-bootbox',
                    callback: function() {
                        $state.go('training-plan-list');
                    }
                });
            });
    };
    
    // ADDED: Process plan division data (common logic)
    $scope.processPlanDivData = function(planDiv) {
        $scope.currentPlanDiv = planDiv;
        $scope.planId = planDiv.training_plan_id;
        
        // IMPORTANT: Determine if this is view mode (read-only) or edit mode (Draft)
        // View mode: status is 'For Approval' or 'Approved' - read-only
        // UPDATED: November 10, 2025 - Check for 'D' status (Draft)
        // UPDATED: November 12, 2025 - Also check if current user is the creator
        // Edit mode: status is 'D' AND current user is the creator - can edit and update
        var isCreator = (planDiv.created_by === $scope.authentication.userAccount);
        var isDraft = (planDiv.status === 'D' || planDiv.status === 'Draft');
        $scope.isViewMode = !(isDraft && isCreator);
        
        console.log('=== TRAINING PLAN DIV LOADED ===');
        console.log('Status:', planDiv.status);
        console.log('Created by:', planDiv.created_by);
        console.log('Current user:', $scope.authentication.userAccount);
        console.log('Is creator:', isCreator);
        console.log('Is draft:', isDraft);
        console.log('isViewMode:', $scope.isViewMode);
        console.log('dept_approver:', planDiv.dept_approver);
        console.log('remarks:', planDiv.remarks);
        console.log('Should show revert message:', isDraft && planDiv.remarks);
        console.log('Should show approval buttons:', planDiv.status === 'S' && planDiv.dept_approver == $scope.authentication.userAccount);
        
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
    // FIXED: December 10, 2025 - Proper validation after user info loaded
    $scope.onMasterPlanSelected = function() {
        if (!$scope.selectedMasterPlan) {
            return;
        }
        
        console.log('Master plan selected:', $scope.selectedMasterPlan);
        
        // FIXED: December 10, 2025 - Wait for user info to load before validating
        if (!$scope.userInfoLoaded) {
            console.log('Waiting for user info to load before validating...');
            return; // Will be called again after auto-selection once user info loads
        }
        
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
    // Store the previous division to revert if needed
    $scope.previousDivision = null;
    
    $scope.onDivisionSelected = function() {
        console.log('Division selected:', $scope.selection.division);
        
        // UPDATED: January 5, 2026 - Allow multiple training plans for same division
        // Duplicate participant checking happens at the course participant level
        // Store the selected division
        if ($scope.selection.division) {
            $scope.previousDivision = $scope.selection.division;
        }
        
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
        
        // UPDATED: January 5, 2026 - Allow multiple training plans for same division
        // Duplicate checking happens at the participant level
        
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
                
                // ADDED: October 27, 2025 - Override division_name with the one from currentPlanDiv
                if ($scope.currentPlanDiv && $scope.currentPlanDiv.di_name) {
                    $scope.currentPlan.division_name = $scope.currentPlanDiv.di_name;
                }
                
                // ADDED: November 13, 2025 - Override signatories with division-specific ones
                if ($scope.currentPlanDiv) {
                    $scope.currentPlan.submitted_by_name = $scope.currentPlanDiv.submitted_by_name;
                    $scope.currentPlan.submitted_at = $scope.currentPlanDiv.submitted_at;
                    $scope.currentPlan.dept_approver_name = $scope.currentPlanDiv.dept_approver_name;
                    $scope.currentPlan.dept_approved_date = $scope.currentPlanDiv.dept_approved_date;
                }
                
                console.log('Current Plan:', $scope.currentPlan);
                console.log('Plan Details:', $scope.planDetails);
                console.log('Number of details:', $scope.planDetails.length);
                
                // Auto-enable consolidate filter when status is not FP or D
                if ($scope.currentPlan.status && $scope.currentPlan.status !== 'FP' && $scope.currentPlan.status !== 'D') {
                    $scope.filterSignupsOnly = true;
                }
                
                // Process plan details for display
                if ($scope.planDetails && $scope.planDetails.length > 0) {
                    $scope.planDetails.forEach(function(detail) {
                        console.log('Processing detail:', detail.id, 'Schedules type:', typeof detail.schedules);
                        console.log('Schedules raw value:', detail.schedules);
                        
                        // Parse schedules JSON if it's a string
                        if (detail.schedules && typeof detail.schedules === 'string') {
                            try {
                                var cleanedJSON = detail.schedules.replace(/[\x00-\x08\x0B-\x0C\x0E-\x1F\x7F]/g, '');
                                console.log('Cleaned JSON:', cleanedJSON);
                                var parsed = JSON.parse(cleanedJSON);
                                console.log('Parsed result:', parsed);
                                console.log('Is array?', Array.isArray(parsed));
                                
                                // Ensure it's an array
                                if (Array.isArray(parsed)) {
                                    detail.schedules = parsed;
                                } else if (parsed && typeof parsed === 'object') {
                                    // If it's an object, wrap it in an array
                                    detail.schedules = [parsed];
                                } else {
                                    detail.schedules = [];
                                }
                                
                                console.log('Final schedules for detail', detail.id, ':', detail.schedules);
                                console.log('Schedule count:', detail.schedules.length);
                                if (detail.schedules.length > 0) {
                                    console.log('First schedule plan_dates:', detail.schedules[0].plan_dates);
                                }
                            } catch(e) {
                                console.error('Error parsing schedules for detail', detail.id, ':', e);
                                console.error('Failed JSON string:', detail.schedules);
                                detail.schedules = [];
                            }
                        }
                        
                        if (!Array.isArray(detail.schedules)) {
                            console.log('Schedules is not an array for detail', detail.id, ', setting to empty array');
                            detail.schedules = [];
                        } else {
                            console.log('Detail', detail.id, 'has', detail.schedules.length, 'schedules');
                        }
                        
                        // Pre-process schedules to create display properties (like enrollment view)
                        if (detail.schedules && detail.schedules.length > 0) {
                            detail.schedules.forEach(function(schedule, index) {
                                // Create display property for dates - inline formatting to avoid scope issues
                                if (schedule.plan_dates) {
                                    var monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                                                      'July', 'August', 'September', 'October', 'November', 'December'];
                                    
                                    var dates = schedule.plan_dates.split(',').map(function(d) {
                                        return d.trim();
                                    }).filter(function(d) {
                                        return d.length > 0;
                                    });
                                    
                                    if (dates.length > 0) {
                                        // Group dates by month
                                        var monthMap = {};
                                        dates.forEach(function(dateStr) {
                                            var dateObj = new Date(dateStr);
                                            if (!isNaN(dateObj.getTime())) {
                                                var m = dateObj.getMonth();
                                                var day = dateObj.getDate();
                                                monthMap[m] = monthMap[m] || [];
                                                if (monthMap[m].indexOf(day) === -1) {
                                                    monthMap[m].push(day);
                                                }
                                            }
                                        });
                                        
                                        var months = Object.keys(monthMap).map(function(k) { return parseInt(k, 10); });
                                        if (months.length > 0) {
                                            months.sort(function(a, b) { return a - b; });
                                            
                                            var parts = months.map(function(m) {
                                                var days = monthMap[m];
                                                days.sort(function(a, b) { return a - b; });
                                                return monthNames[m] + ' ' + days.join(',');
                                            });
                                            
                                            schedule.display = parts.join(' & ');
                                        } else {
                                            schedule.display = 'No dates';
                                        }
                                    } else {
                                        schedule.display = 'No dates';
                                    }
                                } else {
                                    schedule.display = 'No dates';
                                }
                                
                                // Create time property
                                if (schedule.class_time_from && schedule.class_time_to) {
                                    schedule.time = schedule.class_time_from + ' - ' + schedule.class_time_to;
                                } else {
                                    schedule.time = 'N/A';
                                }
                                
                                // Add index for reference
                                schedule.index = index + 1;
                                
                                console.log('Schedule', schedule.index, 'display:', schedule.display, 'time:', schedule.time);
                            });
                        }
                        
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
                
                // ADDED: November 27, 2025 - Load training requests if planDivId exists
                if ($scope.planDivId) {
                    adminFactory.getTrainingPlanRequests($scope.planDivId).then(function(requestResult) {
                        if (requestResult.data && requestResult.data.success && requestResult.data.requests) {
                            var requests = requestResult.data.requests;
                            console.log('Training requests loaded:', requests);
                            
                            // Convert each request to training detail format and add to planDetails
                            requests.forEach(function(request) {
                                var requestDetail = {
                                    id: 'request_' + request.id,
                                    database_id: request.id, // ADDED: December 10, 2025 - Store database ID for deletion tracking
                                    course_id: null,
                                    course_code: 'REQ-' + request.id,
                                    course_title: request.name,
                                    course_description: request.description || '',
                                    classification_id: null,
                                    classification_name: 'Requested Trainings',
                                    type_id: 'request',
                                    type_name: 'Requested Trainings',
                                    class_hours: request.class_hours,
                                    cost_per_hour: request.cost_per_hour || 0,
                                    training_cost: request.cost_per_pax || 0,
                                    project_classes_count: 0,
                                    participants: request.participants || '',
                                    is_request: true,
                                    request_name: request.name,
                                    request_description: request.description,
                                    request_class_hours: request.class_hours,
                                    request_cost_per_hour: request.cost_per_hour || 0,
                                    request_cost_per_pax: request.cost_per_pax || 0
                                };
                                
                                $scope.planDetails.push(requestDetail);
                                
                                // If request has participants, add them to courseParticipants with names
                                if (request.participants_with_names && request.participants_with_names.length > 0) {
                                    // Add to courseParticipants with proper name formatting
                                    var existingEntry = null;
                                    for (var i = 0; i < $scope.courseParticipants.length; i++) {
                                        if ($scope.courseParticipants[i].detailId === requestDetail.id) {
                                            existingEntry = $scope.courseParticipants[i];
                                            break;
                                        }
                                    }
                                    
                                    if (!existingEntry) {
                                        $scope.courseParticipants.push({
                                            detailId: requestDetail.id,
                                            participants: request.participants_with_names
                                        });
                                    }
                                } else if (request.participants) {
                                    // Fallback: If participants_with_names not available, use old method
                                    var participantCodes = request.participants.split(',');
                                    var participantObjects = [];
                                    
                                    // For each emp_code, we need to get employee details
                                    // For now, just add emp_code - you might want to fetch full employee details
                                    participantCodes.forEach(function(empCode) {
                                        if (empCode) {
                                            participantObjects.push({
                                                emp_code: empCode.trim(),
                                                emp_name: empCode.trim() // Will be replaced when employee details are loaded
                                            });
                                        }
                                    });
                                    
                                    // Add to courseParticipants if there are any
                                    if (participantObjects.length > 0) {
                                        var existingEntry = null;
                                        for (var i = 0; i < $scope.courseParticipants.length; i++) {
                                            if ($scope.courseParticipants[i].detailId === requestDetail.id) {
                                                existingEntry = $scope.courseParticipants[i];
                                                break;
                                            }
                                        }
                                        
                                        if (!existingEntry) {
                                            $scope.courseParticipants.push({
                                                detailId: requestDetail.id,
                                                participants: participantObjects
                                            });
                                        }
                                    }
                                }
                            });
                            
                            console.log('After adding requests, planDetails count:', $scope.planDetails.length);
                        }
                        
                        // Update grouped details for view
                        updateGroupedDetails();
                        
                        // ADDED: October 23, 2025 - Mark courses as fully loaded
                        $scope.coursesLoaded = true;
                        console.log('Courses loaded successfully');
                        
                    }, function(error) {
                        console.error('Error loading training requests:', error);
                        // Continue even if requests fail to load
                        updateGroupedDetails();
                        $scope.coursesLoaded = true;
                    });
                } else {
                    // No planDivId, just update grouped details
                    updateGroupedDetails();
                    $scope.coursesLoaded = true;
                    console.log('Courses loaded successfully');
                }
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

    // Group training details by type
    $scope.groupedDetails = [];
    
    function updateGroupedDetails() {
        if (!$scope.planDetails || $scope.planDetails.length === 0) {
            $scope.groupedDetails = [];
            return;
        }

        var groups = {};
        var typeData = [];

        // Group details by type_name and store type_id
        // UPDATED: November 27, 2025 - Only include courses that have participants (in VIEW mode only)
        // UPDATED: December 1, 2025 - Always show training requests even without participants
        $scope.planDetails.forEach(function(detail) {
            // Check if this course has participants
            var hasParticipants = false;
            for (var i = 0; i < $scope.courseParticipants.length; i++) {
                if ($scope.courseParticipants[i].detailId === detail.id && 
                    $scope.courseParticipants[i].participants.length > 0) {
                    hasParticipants = true;
                    break;
                }
            }
            
            // Skip courses without participants ONLY in view mode, BUT always show training requests
            if (!hasParticipants && $scope.isViewMode && !detail.is_request) {
                return;
            }
            
            var typeName, typeId;
            
            // If type_id is null, group by code prefix (IHS/OTS)
            if (!detail.type_id || detail.type_id === null) {
                var codePrefix = detail.code ? detail.code.split('-')[0] : 'OTHERS';
                
                if (codePrefix === 'IHS') {
                    typeId = 'IHS';
                    typeName = 'In-house';
                } else if (codePrefix === 'OTS') {
                    typeId = 'OTS';
                    typeName = 'Outsourced';
                } else {
                    typeId = 999;
                    typeName = 'OTHERS';
                }
            } else {
                typeId = detail.type_id;
                typeName = detail.type_name || 'OTHERS';
            }
            
            if (!groups[typeName]) {
                groups[typeName] = {
                    name: typeName,
                    id: typeId,
                    details: [],
                    collapsed: true
                };
                typeData.push(groups[typeName]);
            }
            
            groups[typeName].details.push(detail);
        });

        // Sort types by type_id in ascending order
        typeData.sort(function(a, b) {
            // Handle string type IDs (IHS, OTS) separately
            var aIsString = typeof a.id === 'string' && isNaN(a.id);
            var bIsString = typeof b.id === 'string' && isNaN(b.id);
            
            if (aIsString && bIsString) {
                return a.id.localeCompare(b.id);
            } else if (aIsString) {
                return 1;
            } else if (bIsString) {
                return -1;
            } else {
                return (parseInt(a.id) || 999) - (parseInt(b.id) || 999);
            }
        });

        $scope.groupedDetails = typeData;
        console.log('Grouped Details:', $scope.groupedDetails);
    }
    
    // Return grouped details for display
    $scope.groupByClassification = function() {
        return $scope.groupedDetails;
    };

    // Get continuous index across all classifications (for print view)
    $scope.getContinuousIndex = function(groupIndex, detailIndex) {
        // Safeguard: ensure groupedDetails is initialized
        if (!$scope.groupedDetails || !Array.isArray($scope.groupedDetails)) {
            return detailIndex + 1;
        }
        
        var count = 0;
        
        // Count all items in previous groups
        for (var i = 0; i < groupIndex; i++) {
            if ($scope.groupedDetails[i] && $scope.groupedDetails[i].details) {
                if ($scope.filterSignupsOnly && typeof $scope.signupFilter === 'function') {
                    // When consolidating, count only filtered items (with signups)
                    count += $scope.groupedDetails[i].details.filter($scope.signupFilter).length;
                } else {
                    // When not consolidating, count all items
                    count += $scope.groupedDetails[i].details.length;
                }
            }
        }
        
        return count + detailIndex + 1;
    };
    
    // Get status class for label styling
    $scope.getStatusClass = function(status) {
        switch(status) {
            case 'D':
            case 'Draft':
                return 'label-warning';
            case 'S':
            case 'Submitted':
                return 'label-primary';
            case 'A':
            case 'Approved':
                return 'label-success';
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
    
    $scope.getStatusDisplayText = function(status) {
        switch(status) {
            case 'D':
                return 'Draft';
            case 'S':
                return 'Submitted';
            case 'A':
                return 'Approved';
            case 'Draft':
                return 'Draft';
            case 'Submitted':
                return 'Submitted';
            case 'Approved':
                return 'Approved';
            default:
                return status;
        }
    };
    
    // Add participants (open modal and load employees)
    $scope.addParticipants = function(detailId, typeId) {
        console.log('Add participants clicked for detail ID:', detailId, 'Type ID:', typeId);
        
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
        // UPDATED: November 25, 2025 - Changed from classificationId to typeId
        proceedToAddParticipants(detailId, typeId);
    };
    
    // ADDED: October 22, 2025 - Separated logic for adding participants
    // UPDATED: November 25, 2025 - Changed from classificationId to typeId
    // UPDATED: November 27, 2025 - Handle training requests differently
    function proceedToAddParticipants(detailId, typeId) {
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
            type_id: typeId,
            required_levels: selectedDetail.required_levels || '',
            is_request: selectedDetail.is_request || false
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
                // Check if this is a training request
                if ($scope.selectedCourse.is_request) {
                    console.log('Loading ALL employees for training request (no filtering)');
                    loadAllEmployeesForRequest(existingParticipantCodes);
                } else {
                    console.log('Loading employees with required_levels filtering');
                    loadEmployeesForTraining(existingParticipantCodes);
                }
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
    // UPDATED: November 27, 2025 - Use hierarchical filtering based on user's section/division/department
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
            
            var empCode = $scope.authentication.userAccount;
            
            // UPDATED: December 2, 2025 - Use current plan's division ID instead of user's division
            var divisionId = null;
            if ($scope.currentPlanDiv && $scope.currentPlanDiv.div_id) {
                divisionId = $scope.currentPlanDiv.div_id;
            } else if ($scope.selection.division && $scope.selection.division.id) {
                divisionId = $scope.selection.division.id;
            }
            
            console.log('=== LOADING EMPLOYEES WITH PLAN DIVISION FILTERING ===');
            console.log('emp_code:', empCode);
            console.log('Plan division ID:', divisionId);
            console.log('Using getEmployeesByDivisionId to filter by plan\'s division');
            
            if (!divisionId) {
                console.log('No division ID available for filtering');
                return;
            }
            
            // UPDATED: January 6, 2026 - Use authentication flags to determine head role
            // Section heads see only their section employees
            // Division/Department heads see all division employees
            // Regular users are NOT allowed
            var userSectionCode = null;
            
            console.log('User authentication:', $scope.authentication);
            console.log('isDepartmentHead:', $scope.authentication.isDepartmentHead);
            console.log('isDivisionHead:', $scope.authentication.isDivisionHead);
            console.log('isSectionHead:', $scope.authentication.isSectionHead);
            
            if ($scope.authentication && $scope.authentication.userAccount) {
                // Check if user is department head or division head
                if ($scope.authentication.isDepartmentHead || $scope.authentication.isDivisionHead) {
                    // Department or division head - show all employees in division without section filter
                    console.log('User is department/division head - showing all employees without section filter');
                    loadEmployeesForModal(divisionId, null, requiredLevels, existingParticipantCodes);
                } else if ($scope.authentication.isSectionHead) {
                    // User is section head - get their section code and filter
                    console.log('User is section head - fetching section code for filtering');
                    adminFactory.getEmployeeInfo($scope.authentication.userAccount).then(function(userInfoResult) {
                        if (userInfoResult.data && userInfoResult.data.sect_code) {
                            userSectionCode = userInfoResult.data.sect_code;
                            console.log('Section head filtering by section code:', userSectionCode);
                            // Load employees with section filter
                            loadEmployeesForModal(divisionId, userSectionCode, requiredLevels, existingParticipantCodes);
                        } else {
                            console.log('Section head but no section code found');
                            bootbox.alert({
                                message: '<i class="fa fa-exclamation-triangle" style="color: orange; font-size: 24px;"></i><br><br><strong>Warning!</strong><br><br>Section code not found for your account. Please contact administrator.',
                                className: 'training-bootbox'
                            });
                        }
                    }, function(error) {
                        console.error('Error getting user info:', error);
                        bootbox.alert({
                            message: '<i class="fa fa-exclamation-triangle" style="color: red; font-size: 24px;"></i><br><br><strong>Error!</strong><br><br>Failed to load user information. Please try again.',
                            className: 'training-bootbox'
                        });
                    });
                } else {
                    // Regular user - NOT ALLOWED
                    console.log('Access denied - user is not a department/division/section head');
                    bootbox.alert({
                        message: '<i class="fa fa-exclamation-triangle" style="color: red; font-size: 24px;"></i><br><br><strong>Access Denied!</strong><br><br>Only Department Heads, Division Heads, or Section Heads can add participants to training plans.',
                        className: 'training-bootbox'
                    });
                }
            } else {
                bootbox.alert({
                    message: '<i class="fa fa-exclamation-triangle" style="color: red; font-size: 24px;"></i><br><br><strong>Error!</strong><br><br>User authentication not found. Please login again.',
                    className: 'training-bootbox'
                });
            }
        }, function(error) {
            console.error('Error loading training course:', error);
        });
    };
    
    // Helper function to load employees and populate modal lists
    function loadEmployeesForModal(divisionId, sectionCode, requiredLevels, existingParticipantCodes) {
        console.log('=== LOADING EMPLOYEES FOR MODAL ===');
        console.log('Division ID:', divisionId);
        console.log('Section Code (filter):', sectionCode);
        console.log('Required Levels:', requiredLevels);
        console.log('Section filter is', sectionCode ? 'ACTIVE' : 'INACTIVE');
        
        adminFactory.getEmployeesByDivisionId(divisionId, sectionCode).then(function(empResult) {
                        console.log('=== API RESPONSE (Already filtered by section if code provided) ===');
                        console.log('Employees result:', empResult);
                        
                        if (empResult.data && Array.isArray(empResult.data)) {
                            var allEmployees = empResult.data;
                            console.log('Total employees returned from API:', allEmployees.length);
                            console.log('NOTE: These employees are ALREADY filtered by section code:', sectionCode || 'No section filter');
                            
                            // ADDED: December 1, 2025 - Remove duplicate employees based on emp_code
                            var uniqueEmployees = [];
                            var empCodesSeen = {};
                            
                            for (var idx = 0; idx < allEmployees.length; idx++) {
                                var emp = allEmployees[idx];
                                if (!empCodesSeen[emp.emp_code]) {
                                    empCodesSeen[emp.emp_code] = true;
                                    uniqueEmployees.push(emp);
                                } else {
                                    console.log('Duplicate emp_code found and removed:', emp.emp_code);
                                }
                            }
                            
                            allEmployees = uniqueEmployees;
                            console.log('Total unique employees after deduplication:', allEmployees.length);
                            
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
                        // IMPORTANT: API already filtered by section, so BOTH lists only contain section employees
                        console.log('Separating employees into Recommended vs Other based on position level...');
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
                                console.log('Added to RECOMMENDED:', emp.emp_code, emp.emp_fname, emp.emp_lname, '| Section:', emp.sect_code);
                            } else {
                                $scope.otherEmployees.push(emp);
                                console.log('Added to OTHER:', emp.emp_code, emp.emp_fname, emp.emp_lname, '| Section:', emp.sect_code);
                            }
                        });
                        
                        console.log('=== SUMMARY ===');
                        console.log('Recommended employees (matching position level):', $scope.recommendedEmployees.length);
                        console.log('Other employees (not matching position level):', $scope.otherEmployees.length);
                        console.log('BOTH lists contain ONLY employees from section:', sectionCode || 'All sections');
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
    }
    
    // ADDED: November 27, 2025 - Load all employees for training requests (no filtering by required_levels)
    // UPDATED: November 27, 2025 - Support hierarchical filtering: section > division > department
    // UPDATED: November 27, 2025 - Send user's emp_code to get their section/div/dept info from employee_record
    function loadAllEmployeesForRequest(existingParticipantCodes) {
        console.log('Loading ALL employees for training request...');
        console.log('Selected division:', $scope.selection.division);
        console.log('Selected course:', $scope.selectedCourse);
        console.log('Existing participant codes:', existingParticipantCodes);
        
        if (!$scope.selection.division) {
            console.log('No division selected');
            return;
        }
        
        // Clear previous data
        $scope.recommendedEmployees = [];
        $scope.otherEmployees = [];
        
        var empCode = $scope.authentication.userAccount;
        
        // UPDATED: December 2, 2025 - Use current plan's division ID instead of user's division
        var divisionId = null;
        if ($scope.currentPlanDiv && $scope.currentPlanDiv.div_id) {
            divisionId = $scope.currentPlanDiv.div_id;
        } else if ($scope.selection.division && $scope.selection.division.id) {
            divisionId = $scope.selection.division.id;
        }
        
        console.log('=== LOADING ALL EMPLOYEES FOR REQUEST WITH PLAN DIVISION ===');
        console.log('emp_code:', empCode);
        console.log('Plan division ID:', divisionId);
        console.log('Using getEmployeesByDivisionId to filter by plan\'s division');
        
        if (!divisionId) {
            console.log('No division ID available for filtering');
            return;
        }
        
        // Load employees based on plan's division ID
        adminFactory.getEmployeesByDivisionId(divisionId).then(function(empResult) {
            console.log('=== API RESPONSE ===');
            console.log('Employees result:', empResult);
            
            if (empResult.data && Array.isArray(empResult.data)) {
                var allEmployees = empResult.data;
                console.log('Total employees loaded:', allEmployees.length);
                console.log('Filtered by user\'s section/division/department from employee_record');
                
                // ADDED: December 1, 2025 - Remove duplicate employees based on emp_code
                var uniqueEmployees = [];
                var empCodesSeen = {};
                
                for (var idx = 0; idx < allEmployees.length; idx++) {
                    var emp = allEmployees[idx];
                    if (!empCodesSeen[emp.emp_code]) {
                        empCodesSeen[emp.emp_code] = true;
                        uniqueEmployees.push(emp);
                    } else {
                        console.log('Duplicate emp_code found and removed:', emp.emp_code);
                    }
                }
                
                allEmployees = uniqueEmployees;
                console.log('Total unique employees after deduplication:', allEmployees.length);
                
                // For training requests, put all employees in otherEmployees (no recommended list)
                allEmployees.forEach(function(emp) {
                    emp.selected = false;
                    emp.selectedForRemoval = false;
                    emp.isRecommended = false; // No recommendations for requests
                    
                    $scope.otherEmployees.push(emp);
                });
                
                console.log('All employees added to other list:', $scope.otherEmployees.length);
                
                // Move existing participants to selectedParticipants
                if (existingParticipantCodes && existingParticipantCodes.length > 0) {
                    console.log('Moving existing participants to selected:', existingParticipantCodes);
                    
                    for (var i = $scope.otherEmployees.length - 1; i >= 0; i--) {
                        if (existingParticipantCodes.indexOf($scope.otherEmployees[i].emp_code) !== -1) {
                            var emp = $scope.otherEmployees.splice(i, 1)[0];
                            $scope.selectedParticipants.push(emp);
                        }
                    }
                }
                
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
    }
    
    // Move selected employees to participants list
    // UPDATED: December 1, 2025 - Check for duplicates when clicking arrow button
    $scope.moveToSelected = function() {
        var duplicates = [];
        var employeesToMove = [];
        
        // Check if this is a training request (skip duplicate check for requests)
        var isTrainingRequest = $scope.selectedCourse && $scope.selectedCourse.is_request;
        
        // Collect employees to move from recommended
        for (var i = $scope.recommendedEmployees.length - 1; i >= 0; i--) {
            if ($scope.recommendedEmployees[i].selected) {
                employeesToMove.push({
                    emp: $scope.recommendedEmployees[i],
                    fromList: 'recommended',
                    index: i
                });
            }
        }
        
        // Collect employees to move from other
        for (var j = $scope.otherEmployees.length - 1; j >= 0; j--) {
            if ($scope.otherEmployees[j].selected) {
                employeesToMove.push({
                    emp: $scope.otherEmployees[j],
                    fromList: 'other',
                    index: j
                });
            }
        }
        
        if (employeesToMove.length === 0) {
            return;
        }
        
        // For training requests, skip duplicate check and add directly
        if (isTrainingRequest) {
            console.log('Training request - skipping duplicate validation');
            for (var n = 0; n < employeesToMove.length; n++) {
                var item = employeesToMove[n];
                var employee = item.emp;
                employee.selected = false;
                employee.selectedForRemoval = false;
                employee.isRecommended = (item.fromList === 'recommended');
                $scope.selectedParticipants.push(employee);
                
                // FIXED: December 1, 2025 - Remove by emp_code instead of index
                if (item.fromList === 'recommended') {
                    for (var ri0 = $scope.recommendedEmployees.length - 1; ri0 >= 0; ri0--) {
                        if ($scope.recommendedEmployees[ri0].emp_code === employee.emp_code) {
                            $scope.recommendedEmployees.splice(ri0, 1);
                            break;
                        }
                    }
                } else {
                    for (var oi0 = $scope.otherEmployees.length - 1; oi0 >= 0; oi0--) {
                        if ($scope.otherEmployees[oi0].emp_code === employee.emp_code) {
                            $scope.otherEmployees.splice(oi0, 1);
                            break;
                        }
                    }
                }
            }
            return;
        }
        
        // For regular training courses, check for duplicates in memory first
        var courseEntry = $scope.getCourseParticipants($scope.selectedCourse.detailId);
        
        if (courseEntry && courseEntry.participants && courseEntry.participants.length > 0) {
            for (var m = 0; m < employeesToMove.length; m++) {
                var empToCheck = employeesToMove[m].emp;
                for (var p = 0; p < courseEntry.participants.length; p++) {
                    if (courseEntry.participants[p].emp_code === empToCheck.emp_code) {
                        duplicates.push(empToCheck.emp_fname + ' ' + empToCheck.emp_lname + ' (' + empToCheck.emp_code + ')');
                        empToCheck.selected = false;
                        break;
                    }
                }
            }
        }
        
        // If duplicates found in memory, show notification and stop
        if (duplicates.length > 0) {
            var memDupList = duplicates.join('<br>');
            bootbox.alert({
                message: '<i class="fa fa-exclamation-triangle" style="color: orange; font-size: 24px;"></i><br><br><strong>Duplicate Participants Found</strong><br><br>The following employees are already participants in this course:<br><br>' + memDupList,
                className: 'training-bootbox'
            });
            return;
        }
        
        // Also check against already selected participants in the modal
        var alreadySelectedDups = [];
        for (var q = 0; q < employeesToMove.length; q++) {
            var empToMove = employeesToMove[q].emp;
            for (var r = 0; r < $scope.selectedParticipants.length; r++) {
                if ($scope.selectedParticipants[r].emp_code === empToMove.emp_code) {
                    alreadySelectedDups.push(empToMove.emp_fname + ' ' + empToMove.emp_lname + ' (' + empToMove.emp_code + ')');
                    empToMove.selected = false;
                    break;
                }
            }
        }
        
        if (alreadySelectedDups.length > 0) {
            var selDupList = alreadySelectedDups.join('<br>');
            bootbox.alert({
                message: '<i class="fa fa-exclamation-triangle" style="color: orange; font-size: 24px;"></i><br><br><strong>Already Selected</strong><br><br>The following employees are already in the selected list:<br><br>' + selDupList,
                className: 'training-bootbox'
            });
            return;
        }
        
        // Check database for duplicates (works even without planDivId)
        var empCodesToCheck = [];
        for (var s = 0; s < employeesToMove.length; s++) {
            empCodesToCheck.push(employeesToMove[s].emp.emp_code);
        }
        
        // UPDATED: December 1, 2025 - Check using training_plan_details_id
        console.log('DEBUG - selectedCourse object:', $scope.selectedCourse);
        console.log('DEBUG - training_plan_details_id:', $scope.selectedCourse ? $scope.selectedCourse.detailId : 'undefined');
        console.log('DEBUG - planDivId value:', $scope.planDivId);
        console.log('DEBUG - emp_codes to check:', empCodesToCheck);
        
        if (!$scope.selectedCourse || !$scope.selectedCourse.detailId) {
            console.error('ERROR: selectedCourse.detailId is missing!');
            bootbox.alert({
                message: '<i class="fa fa-exclamation-triangle" style="color: orange; font-size: 24px;"></i><br><br><strong>Error</strong><br><br>Course information is missing. Please close and reopen the modal.',
                className: 'training-bootbox'
            });
            return;
        }
        
        // Call API - check if employee already participant with this training_plan_details_id
        var checkData = {
            training_plan_details_id: $scope.selectedCourse.detailId,
            training_plan_div_id: $scope.planDivId || 0,
            emp_codes: empCodesToCheck
        };
        
        console.log('DEBUG - checkData being sent to API:', checkData);
        
        adminFactory.checkDuplicateParticipants(checkData).then(function(response) {
            if (response.data && response.data.success) {
                var existingParticipants = response.data.existing_participants || [];
                
                // Process each employee
                for (var s = employeesToMove.length - 1; s >= 0; s--) {
                    var item3 = employeesToMove[s];
                    var employee3 = item3.emp;
                    
                    // Check if this employee is a duplicate
                    var isDuplicate = false;
                    var duplicateInfo = null;
                    
                    for (var t = 0; t < existingParticipants.length; t++) {
                        var existingPart = existingParticipants[t];
                        // UPDATED: December 1, 2025 - Handle new object format with details
                        var empCode = typeof existingPart === 'string' ? existingPart : existingPart.emp_code;
                        
                        if (empCode === employee3.emp_code) {
                            isDuplicate = true;
                            duplicateInfo = existingPart;
                            
                            // Build duplicate message with details
                            var dupMsg = employee3.emp_fname + ' ' + employee3.emp_lname + ' (' + employee3.emp_code + ')';
                            if (typeof existingPart === 'object') {
                                dupMsg += '<br><span style="font-size: 11px; color: #666; margin-left: 20px;">';
                                dupMsg += 'Status: <strong>' + existingPart.status_name + '</strong>';
                                if (existingPart.created_by_name) {
                                    dupMsg += ' | Created by: ' + existingPart.created_by_name;
                                }
                                dupMsg += '</span>';
                            }
                            duplicates.push(dupMsg);
                            employee3.selected = false;
                            break;
                        }
                    }
                    
                    // If not duplicate, move to selected list
                    if (!isDuplicate) {
                        employee3.selected = false;
                        employee3.selectedForRemoval = false;
                        employee3.isRecommended = (item3.fromList === 'recommended');
                        $scope.selectedParticipants.push(employee3);
                        
                        // FIXED: December 1, 2025 - Remove by emp_code instead of index to avoid index shifting issues
                        if (item3.fromList === 'recommended') {
                            for (var ri = $scope.recommendedEmployees.length - 1; ri >= 0; ri--) {
                                if ($scope.recommendedEmployees[ri].emp_code === employee3.emp_code) {
                                    $scope.recommendedEmployees.splice(ri, 1);
                                    break;
                                }
                            }
                        } else {
                            for (var oi = $scope.otherEmployees.length - 1; oi >= 0; oi--) {
                                if ($scope.otherEmployees[oi].emp_code === employee3.emp_code) {
                                    $scope.otherEmployees.splice(oi, 1);
                                    break;
                                }
                            }
                        }
                    }
                }
                
                // Show notification if duplicates found
                if (duplicates.length > 0) {
                    var duplicateList = duplicates.join('<br>');
                    bootbox.alert({
                        message: '<i class="fa fa-exclamation-triangle" style="color: orange; font-size: 24px;"></i><br><br><strong>Duplicate Participants Found</strong><br><br>The following employees are already participants in this course:<br><br>' + duplicateList,
                        className: 'training-bootbox'
                    });
                }
            } else {
                console.error('Error checking duplicates:', response.data);
                // On error, add anyway
                for (var u = 0; u < employeesToMove.length; u++) {
                    var item4 = employeesToMove[u];
                    var employee4 = item4.emp;
                    employee4.selected = false;
                    employee4.selectedForRemoval = false;
                    employee4.isRecommended = (item4.fromList === 'recommended');
                    $scope.selectedParticipants.push(employee4);
                    
                    // FIXED: December 1, 2025 - Remove by emp_code instead of index
                    if (item4.fromList === 'recommended') {
                        for (var ri2 = $scope.recommendedEmployees.length - 1; ri2 >= 0; ri2--) {
                            if ($scope.recommendedEmployees[ri2].emp_code === employee4.emp_code) {
                                $scope.recommendedEmployees.splice(ri2, 1);
                                break;
                            }
                        }
                    } else {
                        for (var oi2 = $scope.otherEmployees.length - 1; oi2 >= 0; oi2--) {
                            if ($scope.otherEmployees[oi2].emp_code === employee4.emp_code) {
                                $scope.otherEmployees.splice(oi2, 1);
                                break;
                            }
                        }
                    }
                }
            }
        }, function(error) {
            console.error('Error checking duplicates:', error);
            // On error, add anyway
            for (var v = 0; v < employeesToMove.length; v++) {
                var item5 = employeesToMove[v];
                var employee5 = item5.emp;
                employee5.selected = false;
                employee5.selectedForRemoval = false;
                employee5.isRecommended = (item5.fromList === 'recommended');
                $scope.selectedParticipants.push(employee5);
                
                // FIXED: December 1, 2025 - Remove by emp_code instead of index
                if (item5.fromList === 'recommended') {
                    for (var ri3 = $scope.recommendedEmployees.length - 1; ri3 >= 0; ri3--) {
                        if ($scope.recommendedEmployees[ri3].emp_code === employee5.emp_code) {
                            $scope.recommendedEmployees.splice(ri3, 1);
                            break;
                        }
                    }
                } else {
                    for (var oi3 = $scope.otherEmployees.length - 1; oi3 >= 0; oi3--) {
                        if ($scope.otherEmployees[oi3].emp_code === employee5.emp_code) {
                            $scope.otherEmployees.splice(oi3, 1);
                            break;
                        }
                    }
                }
            }
        });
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
    // UPDATED: December 1, 2025 - Simplified, validation happens on arrow click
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
    
    // Request Training Modal Functions
    $scope.trainingRequest = {
        name: '',
        description: '',
        class_hours: null,
        cost_per_hour: null,
        cost_per_pax: null
    };
    
    // Auto-calculate cost_per_pax function
    $scope.calculateTrainingCost = function() {
        if ($scope.trainingRequest.class_hours && $scope.trainingRequest.cost_per_hour) {
            $scope.trainingRequest.cost_per_pax = parseFloat($scope.trainingRequest.class_hours) * parseFloat($scope.trainingRequest.cost_per_hour);
        } else {
            $scope.trainingRequest.cost_per_pax = 0;
        }
    };
    
    // Watch for changes in class_hours or cost_per_hour
    $scope.$watch('trainingRequest.class_hours', function(newVal, oldVal) {
        if (newVal !== oldVal) {
            $scope.calculateTrainingCost();
        }
    });
    
    $scope.$watch('trainingRequest.cost_per_hour', function(newVal, oldVal) {
        if (newVal !== oldVal) {
            $scope.calculateTrainingCost();
        }
    });
    
    $scope.openRequestTrainingModal = function() {
        // Reset form
        $scope.trainingRequest = {
            name: '',
            description: '',
            class_hours: null,
            cost_per_hour: null,
            cost_per_pax: 0,
            isEditing: false,
            editingDetail: null
        };
        
        $('#requestTrainingModal').modal('show');
    };
    
    $scope.submitTrainingRequest = function() {
        if (!$scope.trainingRequest.name) {
            bootbox.alert('Please enter the Training Name.');
            return;
        }
        
        // Check if editing existing request
        if ($scope.trainingRequest.isEditing && $scope.trainingRequest.editingDetail) {
            // Update existing training request
            var detail = $scope.trainingRequest.editingDetail;
            
            console.log('=== EDITING TRAINING REQUEST ===');
            console.log('Before update:', {
                course_title: detail.course_title,
                request_name: detail.request_name,
                class_hours: detail.class_hours,
                request_class_hours: detail.request_class_hours
            });
            
            // Update display fields
            detail.course_title = $scope.trainingRequest.name;
            detail.course_description = $scope.trainingRequest.description || '';
            detail.class_hours = parseFloat($scope.trainingRequest.class_hours) || 0;
            detail.cost_per_hour = parseFloat($scope.trainingRequest.cost_per_hour) || 0;
            detail.training_cost = parseFloat($scope.trainingRequest.cost_per_pax) || 0;
            
            // Update request-specific fields (used for saving to database)
            detail.request_name = $scope.trainingRequest.name;
            detail.request_description = $scope.trainingRequest.description || '';
            detail.request_class_hours = parseFloat($scope.trainingRequest.class_hours) || 0;
            detail.request_cost_per_hour = parseFloat($scope.trainingRequest.cost_per_hour) || 0;
            detail.request_cost_per_pax = parseFloat($scope.trainingRequest.cost_per_pax) || 0;
            
            console.log('After update:', {
                course_title: detail.course_title,
                request_name: detail.request_name,
                class_hours: detail.class_hours,
                request_class_hours: detail.request_class_hours
            });
            
            // Update grouped details
            updateGroupedDetails();
            
            // Close modal
            $('#requestTrainingModal').modal('hide');
            
            // Show success message
            bootbox.alert({
                message: '<i class="fa fa-check-circle" style="color: green; font-size: 24px;"></i><br><br>' +
                         '<strong>Requested Training Updated</strong><br><br>' +
                         'The requested training has been updated successfully.',
                className: 'training-bootbox'
            });
        } else {
            // Create a new training detail object with request data
            var newDetail = {
                id: 'request_' + Date.now(), // Temporary ID
                course_id: null, // No course ID for requests
                course_code: 'REQ-' + (Date.now().toString().slice(-4)), // Generate request code
                course_title: $scope.trainingRequest.name,
                course_description: $scope.trainingRequest.description || '',
                classification_id: null,
                classification_name: 'Requested Trainings',
                type_id: 'request',
                type_name: 'Requested Trainings',
                class_hours: $scope.trainingRequest.class_hours,
                cost_per_hour: $scope.trainingRequest.cost_per_hour || 0,
                training_cost: $scope.trainingRequest.cost_per_pax || 0,
                project_classes_count: 0,
                participants: '',
                is_request: true, // Flag to identify this as a request
                // Store request-specific fields for saving to database
                request_name: $scope.trainingRequest.name,
                request_description: $scope.trainingRequest.description,
                request_class_hours: $scope.trainingRequest.class_hours,
                request_cost_per_hour: $scope.trainingRequest.cost_per_hour || 0,
                request_cost_per_pax: $scope.trainingRequest.cost_per_pax || 0
            };
            
            // Add to planDetails
            $scope.planDetails.push(newDetail);
            
            // Update grouped details
            updateGroupedDetails();
            
            // Close modal
            $('#requestTrainingModal').modal('hide');
            
            // Show success message
            bootbox.alert({
                message: '<i class="fa fa-check-circle" style="color: green; font-size: 24px;"></i><br><br>' +
                         '<strong>Requested Training Added</strong><br><br>' +
                         'The requested training has been added to your plan. It will be saved when you submit the training plan.',
                className: 'training-bootbox'
            });
        }
    };
    
    // ADDED: December 10, 2025 - Edit training request
    $scope.editTrainingRequest = function(detail) {
        if (!detail.is_request) {
            return;
        }
        
        // Populate form with existing data
        $scope.trainingRequest = {
            name: detail.request_name,
            description: detail.request_description,
            class_hours: detail.request_class_hours,
            cost_per_hour: detail.request_cost_per_hour,
            cost_per_pax: detail.request_cost_per_pax,
            isEditing: true,
            editingDetail: detail
        };
        
        // Open modal
        $('#requestTrainingModal').modal('show');
    };
    
    // ADDED: December 10, 2025 - Delete training request
    $scope.deleteTrainingRequest = function(detail) {
        if (!detail.is_request) {
            return;
        }
        
        bootbox.confirm({
            message: '<i class="fa fa-exclamation-triangle" style="color: #d9534f; font-size: 24px;"></i><br><br>' +
                     '<strong>Delete Requested Training?</strong><br><br>' +
                     'Are you sure you want to delete "' + detail.course_title + '"?<br><br>' ,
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
            callback: function(confirmed) {
                if (confirmed) {
                    // Track for database deletion if it has a real database ID (not a temp ID)
                    if (detail.database_id) {
                        $scope.deletedTrainingRequests.push(detail.database_id);
                        console.log('Marked training request for deletion:', detail.database_id);
                    }
                    
                    // Remove from planDetails
                    var index = $scope.planDetails.indexOf(detail);
                    if (index > -1) {
                        $scope.planDetails.splice(index, 1);
                    }
                    
                    // Also remove from courseParticipants if exists
                    for (var i = $scope.courseParticipants.length - 1; i >= 0; i--) {
                        if ($scope.courseParticipants[i].detailId === detail.id) {
                            $scope.courseParticipants.splice(i, 1);
                            break;
                        }
                    }
                    
                    // Update grouped details
                    updateGroupedDetails();
                    
                    // Clear the form to prevent old data from appearing
                    $scope.trainingRequest = {
                        name: '',
                        description: '',
                        class_hours: null,
                        cost_per_hour: null,
                        cost_per_pax: 0,
                        isEditing: false,
                        editingDetail: null
                    };
                    
                    // Apply changes
                    if (!$scope.$$phase) {
                        $scope.$apply();
                    }
                    
                    // Show success message
                    bootbox.alert({
                        message: '<i class="fa fa-check-circle" style="color: green; font-size: 24px;"></i><br><br>' +
                                 '<strong>Requested Training Deleted</strong><br><br>' +
                                 'The requested training has been removed from your plan.',
                        className: 'training-bootbox'
                    });
                }
            }
        });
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
    
    // ADDED: December 1, 2025 - Check if group has any courses with participants (for print layout)
    // ADDED: December 1, 2025 - Check if group has any courses with participants (for print layout)
    // UPDATED: December 1, 2025 - Also show groups with training requests even without participants
    $scope.groupHasParticipants = function(group) {
        if (!group || !group.details) return false;
        for (var i = 0; i < group.details.length; i++) {
            var detail = group.details[i];
            
            // Show group if it has training requests (even without participants)
            if (detail.is_request) {
                return true;
            }
            
            // Show group if any course has participants
            var courseEntry = $scope.getCourseParticipants(detail.id);
            if (courseEntry && courseEntry.participants.length > 0) {
                return true;
            }
        }
        return false;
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
        // Check master plan status first
        if ($scope.selectedMasterPlan && $scope.selectedMasterPlan.status !== 'FP') {
            var statusDisplay = $scope.selectedMasterPlan.status === 'FR' ? 'For Review' :
                               $scope.selectedMasterPlan.status === 'FVP' ? 'For VP Approval' :
                               $scope.selectedMasterPlan.status === 'FAP' ? 'For All Approvers' :
                               $scope.selectedMasterPlan.status === 'A' ? 'Approved' :
                               $scope.selectedMasterPlan.status === 'X' ? 'Completed' :
                               $scope.selectedMasterPlan.status;
            
            bootbox.alert({
                message: '<div style="text-align: center; padding: 20px;"><i class="fa fa-exclamation-triangle" style="color: #f0ad4e; font-size: 48px;"></i><br><br><h4 style="color: #f0ad4e; margin: 20px 0 10px 0;">Cannot Save Training Plan</h4><p style="font-size: 16px; color: #333; line-height: 1.5;">This training plan cannot be saved because the master training plan is currently in <strong>"' + statusDisplay + '"</strong> status and is undergoing approval process.</p><p style="font-size: 14px; color: #666; margin-top: 15px;"><i class="fa fa-info-circle"></i> Training plans can only be saved when the master plan status is <strong>"For Planning"</strong>.</p></div>',
                className: 'training-bootbox'
            });
            return;
        }
      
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
    // UPDATED: December 1, 2025 - Allow submitting if there are training requests without participants
    $scope.submitTrainingPlan = function() {
        // Check master plan status first
        if ($scope.selectedMasterPlan && $scope.selectedMasterPlan.status !== 'FP') {
            var statusDisplay = $scope.selectedMasterPlan.status === 'FR' ? 'For Review' :
                               $scope.selectedMasterPlan.status === 'FVP' ? 'For VP Approval' :
                               $scope.selectedMasterPlan.status === 'FAP' ? 'For All Approvers' :
                               $scope.selectedMasterPlan.status === 'A' ? 'Approved' :
                               $scope.selectedMasterPlan.status === 'X' ? 'Completed' :
                               $scope.selectedMasterPlan.status;
            
            bootbox.alert({
                message: '<div style="text-align: center; padding: 20px;"><i class="fa fa-exclamation-triangle" style="color: #f0ad4e; font-size: 48px;"></i><br><br><h4 style="color: #f0ad4e; margin: 20px 0 10px 0;">Cannot Submit Training Plan</h4><p style="font-size: 16px; color: #333; line-height: 1.5;">This training plan cannot be submitted because the master training plan is currently in <strong>"' + statusDisplay + '"</strong> status and is undergoing approval process.</p><p style="font-size: 14px; color: #666; margin-top: 15px;"><i class="fa fa-info-circle"></i> Training plans can only be submitted when the master plan status is <strong>"For Planning"</strong>.</p></div>',
                className: 'training-bootbox'
            });
            return;
        }
        
        // Check if there are any training requests in planDetails
        var hasTrainingRequests = false;
        for (var r = 0; r < $scope.planDetails.length; r++) {
            if ($scope.planDetails[r].is_request) {
                hasTrainingRequests = true;
                break;
            }
        }
        
        // Require participants only if there are no training requests
        if ((!$scope.courseParticipants || $scope.courseParticipants.length === 0) && !hasTrainingRequests) {
            bootbox.alert({
                message: 'Please add at least one participant or training request before submitting.',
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
        
        // Count training requests
        var totalRequests = 0;
        for (var q = 0; q < $scope.planDetails.length; q++) {
            if ($scope.planDetails[q].is_request) {
                totalRequests++;
            }
        }
        
        // Build message based on what's included
        var messageContent = '';
        if (totalParticipants > 0 && totalRequests > 0) {
            messageContent = 'with <strong>' + totalParticipants + ' participants</strong> across <strong>' + $scope.courseParticipants.length + ' courses</strong> and <strong>' + totalRequests + ' training request(s)</strong>';
        } else if (totalParticipants > 0) {
            messageContent = 'with <strong>' + totalParticipants + ' participants</strong> across <strong>' + $scope.courseParticipants.length + ' courses</strong>';
        } else {
            messageContent = 'with <strong>' + totalRequests + ' training request(s)</strong>';
        }
        
        // UPDATED: November 10, 2025 - Use proper status codes
        // ALWAYS submit as 'S' (Submitted) - requires approval workflow
        // Department Head will approve through separate approval process
        var status = 'S'; // Submitted - needs approval
        var statusDisplay = 'Submitted for Approval';
        
        console.log('Determined status:', status, 'Display:', statusDisplay);
        
        bootbox.confirm({
            message: '<i class="fa fa-paper-plane"></i> <strong>Submit Training Plan</strong><br><br>Are you sure you want to submit this training plan ' + messageContent + '?<br><br><span style="color: #337ab7;"><i class="fa fa-info-circle"></i> Status will be set to: <strong>' + statusDisplay + '</strong></span>',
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
    // UPDATED: November 10, 2025 - Convert 'Draft' to 'D' for database compatibility
    function saveTrainingPlanWithStatus(status) {
        console.log('=================== SAVE TRAINING PLAN ===================');
        console.log('Saving training plan with status:', status);
        console.log('isCreateMode:', $scope.isCreateMode);
        console.log('planDivId:', $scope.planDivId);
        console.log('Total planDetails:', $scope.planDetails.length);
        console.log('planDetails:', $scope.planDetails);
        
        // ADDED: November 10, 2025 - Convert 'Draft' to 'D' for database
        if (status === 'Draft') {
            status = 'D';
        }
        
        if (!$scope.selectedMasterPlan || !$scope.selection.division) {
            bootbox.alert({
                message: '<i class="fa fa-exclamation-triangle" style="color: orange; font-size: 24px;"></i><br><br><strong>Missing Information</strong><br><br>Please select both training plan and division.',
                className: 'training-bootbox'
            });
            return;
        }
        
        // Format participants as comma-separated emp_codes for each course
        var participantsToSave = [];
        
        // ADDED: November 27, 2025 - Separate training requests from regular courses
        var trainingRequests = [];
        
        // UPDATED: December 1, 2025 - Process training requests from planDetails (includes requests without participants)
        // First, collect all training request IDs that have been processed
        var processedRequestIds = [];
        
        for (var i = 0; i < $scope.courseParticipants.length; i++) {
            var courseEntry = $scope.courseParticipants[i];
            var empCodes = [];
            
            // Collect emp_codes
            for (var j = 0; j < courseEntry.participants.length; j++) {
                empCodes.push(courseEntry.participants[j].emp_code);
            }
            
            // Check if this is a training request
            var isRequest = false;
            var requestData = null;
            for (var k = 0; k < $scope.planDetails.length; k++) {
                if ($scope.planDetails[k].id === courseEntry.detailId && $scope.planDetails[k].is_request) {
                    isRequest = true;
                    requestData = $scope.planDetails[k];
                    break;
                }
            }
            
            if (isRequest && requestData) {
                // Add to training requests array (with participants)
                trainingRequests.push({
                    name: requestData.request_name,
                    description: requestData.request_description,
                    class_hours: requestData.request_class_hours,
                    cost_per_hour: requestData.request_cost_per_hour,
                    cost_per_pax: requestData.request_cost_per_pax,
                    participants: empCodes.join(',') // Format: "05-083,12-081,A24021"
                });
                processedRequestIds.push(courseEntry.detailId);
            } else {
                // Create entry for regular courses
                participantsToSave.push({
                    training_plan_details_id: courseEntry.detailId,
                    plan_participants: empCodes.join(','), // Format: "A24026,A24025"
                    actual_participants: '' // Empty for now, filled during actual training
                });
            }
        }
        
        // ADDED: December 1, 2025 - Add training requests WITHOUT participants
        // Check planDetails for requests that weren't in courseParticipants
        console.log('Checking for training requests without participants...');
        for (var m = 0; m < $scope.planDetails.length; m++) {
            var detail = $scope.planDetails[m];
            console.log('Detail', m, '- is_request:', detail.is_request, 'id:', detail.id);
            if (detail.is_request && processedRequestIds.indexOf(detail.id) === -1) {
                console.log('Found training request without participants:', detail);
                console.log('  - request_name:', detail.request_name);
                console.log('  - request_class_hours:', detail.request_class_hours);
                console.log('  - request_cost_per_hour:', detail.request_cost_per_hour);
                console.log('  - request_cost_per_pax:', detail.request_cost_per_pax);
                
                // This is a training request without participants - include it anyway
                trainingRequests.push({
                    name: detail.request_name,
                    description: detail.request_description,
                    class_hours: detail.request_class_hours,
                    cost_per_hour: detail.request_cost_per_hour,
                    cost_per_pax: detail.request_cost_per_pax,
                    participants: '' // No participants
                });
            }
        }
        
        console.log('Final training requests to save:', trainingRequests.length, trainingRequests);
        console.log('Deleted training requests (tracked):', $scope.deletedTrainingRequests);
        
        // IMPORTANT: Check if this is an UPDATE or CREATE
        if (!$scope.isCreateMode && $scope.planDivId) {
            // UPDATE existing training plan div
            var updateData = {
                id: $scope.planDivId,
                status: status,
                submitted_by: $scope.authentication.userAccount,
                participants: participantsToSave,
                deletedTrainingRequests: $scope.deletedTrainingRequests // ADDED: December 10, 2025 - Send deleted request IDs
            };
            
            // NOTE: November 10, 2025 - dept_approver is automatically fetched from department_head table in API
            
            console.log('Updating existing training plan div:', updateData);
            console.log('Training requests to save:', trainingRequests);
            
            adminFactory.updateTrainingPlanDivision(updateData)
                .then(function(response) {
                    if (response.data && response.data.success) {
                        // UPDATED: December 10, 2025 - Always call saveTrainingPlanRequests to handle deletions
                        // The API does DELETE all existing requests then re-inserts, so we need to call it even with empty array
                        console.log('Saving training requests...');
                        var requestData = {
                            training_plan_id: $scope.selectedMasterPlan.id,
                            training_plan_div_id: $scope.planDivId,
                            requests: trainingRequests
                        };
                        
                        console.log('Request data being sent:', requestData);
                        
                        adminFactory.saveTrainingPlanRequests(requestData)
                            .then(function(requestResponse) {
                                console.log('Training requests save response:', requestResponse);
                                if (!requestResponse.data || !requestResponse.data.success) {
                                    console.error('Error saving training requests:', requestResponse.data);
                                } else {
                                    console.log('Training requests saved successfully!');
                                }
                            }, function(error) {
                                console.error('Error saving training requests:', error);
                            });
                        
                        // ADDED: December 10, 2025 - Clear deleted requests array after successful save
                        $scope.deletedTrainingRequests = [];
                        console.log('Cleared deleted training requests array');
                        
                        var totalSaved = 0;
                        for (var i = 0; i < $scope.courseParticipants.length; i++) {
                            totalSaved += $scope.courseParticipants[i].participants.length;
                        }
                        
                        var statusMessage = status === 'D' ? 'updated as Draft' : 
                                           status === 'A' ? 'submitted and approved' : 
                                           status === 'S' ? 'submitted for approval' :
                                           'submitted';
                        var displayStatus = status === 'D' ? 'Draft' : 
                                          status === 'S' ? 'Submitted' :
                                          status === 'A' ? 'Approved' : status;
                        
                        // Build success message with approver info - UPDATED: December 1, 2025
                        var successMessage = '<i class="fa fa-check-circle" style="color: green; font-size: 24px;"></i><br><br><strong>Success!</strong><br><br>Training plan ' + statusMessage;
                        
                        // Add participants info if any
                        if (totalSaved > 0) {
                            successMessage += ' with <strong>' + totalSaved + ' participants</strong> across <strong>' + $scope.courseParticipants.length + ' courses</strong>';
                        }
                        
                        // Add request count if any
                        if (trainingRequests.length > 0) {
                            if (totalSaved > 0) {
                                successMessage += ' and <strong>' + trainingRequests.length + ' training request(s)</strong>';
                            } else {
                                successMessage += ' with <strong>' + trainingRequests.length + ' training request(s)</strong>';
                            }
                        }
                        
                        successMessage += '.<br><br><span style="color: #337ab7;"><i class="fa fa-info-circle"></i> Status: <strong>' + displayStatus + '</strong></span>';
                        
                        // Add approver info if status is Submitted
                        if (status === 'S' && response.data.dept_approver_name) {
                            successMessage += '<br><br><div style="border-top: 1px solid #ddd; margin-top: 15px; padding-top: 15px;"><i class="fa fa-user"></i> <strong>Next Approver:</strong><br>' + response.data.dept_approver_name + '</div>';
                        }
                        
                        bootbox.alert({
                            message: successMessage,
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
            
            // NOTE: November 10, 2025 - dept_approver is automatically fetched from department_head table in API
            
            console.log('Creating new training plan div with participants:', divData);
            
            // Single API call handles both training_plan_div AND participants in one transaction
            adminFactory.createTrainingPlanDivision(divData)
                .then(function(response) {
                    if (response.data && response.data.success) {
                        $scope.planDivId = response.data.id;
                        $scope.isCreateMode = false;
                        
                        console.log('Training plan div created with ID:', $scope.planDivId);
                        console.log('Training requests to save:', trainingRequests);
                        
                        // Save training requests if any
                        if (trainingRequests.length > 0) {
                            console.log('Saving training requests...');
                            var requestData = {
                                training_plan_id: $scope.selectedMasterPlan.id,
                                training_plan_div_id: $scope.planDivId,
                                requests: trainingRequests
                            };
                            
                            console.log('Request data being sent:', requestData);
                            
                            adminFactory.saveTrainingPlanRequests(requestData)
                                .then(function(requestResponse) {
                                    console.log('Training requests save response:', requestResponse);
                                    if (!requestResponse.data || !requestResponse.data.success) {
                                        console.error('Error saving training requests:', requestResponse.data);
                                    } else {
                                        console.log('Training requests saved successfully!');
                                    }
                                }, function(error) {
                                    console.error('Error saving training requests:', error);
                                });
                        } else {
                            console.log('No training requests to save');
                        }
                        
                        var totalSaved = 0;
                        for (var i = 0; i < $scope.courseParticipants.length; i++) {
                            totalSaved += $scope.courseParticipants[i].participants.length;
                        }
                        
                        var statusMessage = status === 'D' ? 'saved as Draft' : 
                                           status === 'A' ? 'submitted and approved' : 
                                           status === 'S' ? 'submitted for approval' :
                                           'submitted';
                        var displayStatus = status === 'D' ? 'Draft' : 
                                          status === 'S' ? 'Submitted' :
                                          status === 'A' ? 'Approved' : status;
                        
                        // Build success message with approver info - UPDATED: December 1, 2025
                        var successMessage = '<i class="fa fa-check-circle" style="color: green; font-size: 24px;"></i><br><br><strong>Success!</strong><br><br>Training plan ' + statusMessage;
                        
                        // Add participants info if any
                        if (totalSaved > 0) {
                            successMessage += ' with <strong>' + totalSaved + ' participants</strong> across <strong>' + $scope.courseParticipants.length + ' courses</strong>';
                        }
                        
                        // Add request count if any
                        if (trainingRequests.length > 0) {
                            if (totalSaved > 0) {
                                successMessage += ' and <strong>' + trainingRequests.length + ' training request(s)</strong>';
                            } else {
                                successMessage += ' with <strong>' + trainingRequests.length + ' training request(s)</strong>';
                            }
                        }
                        
                        successMessage += '.<br><br><strong>Status: ' + displayStatus + '</strong>';
                        
                        // Add approver info if status is Submitted
                        if (status === 'S' && response.data.dept_approver_name) {
                            successMessage += '<br><br><div style="border-top: 1px solid #ddd; margin-top: 15px; padding-top: 15px;"><i class="fa fa-user"></i> <strong>Next Approver:</strong><br>' + response.data.dept_approver_name + '</div>';
                        }
                        
                        bootbox.alert({
                            message: successMessage,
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
        // UPDATED: November 10, 2025 - Check for 'D' status (Draft)
        if (planDiv.status !== 'D' && planDiv.status !== 'Draft') {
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
                                // Show approver information
                                var approverMessage = '<i class="fa fa-check-circle" style="color: green; font-size: 24px;"></i><br><br><strong>Success!</strong><br><br>Training plan submitted successfully!';
                                
                                if (planDiv.dept_approver_name) {
                                    approverMessage += '<br><br><div style="border-top: 1px solid #ddd; margin-top: 15px; padding-top: 15px;"><i class="fa fa-user"></i> <strong>Next Approver:</strong><br>' + planDiv.dept_approver_name + '</div>';
                                }
                                
                                bootbox.alert({
                                    message: approverMessage,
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
    
    // ADDED: November 10, 2025 - Approve training plan division
    $scope.approvePlan = function() {
        // Check master plan status first
        if ($scope.selectedMasterPlan && $scope.selectedMasterPlan.status !== 'FP') {
            var statusDisplay = $scope.selectedMasterPlan.status === 'FR' ? 'For Review' :
                               $scope.selectedMasterPlan.status === 'FVP' ? 'For VP Approval' :
                               $scope.selectedMasterPlan.status === 'FAP' ? 'For All Approvers' :
                               $scope.selectedMasterPlan.status === 'A' ? 'Approved' :
                               $scope.selectedMasterPlan.status === 'X' ? 'Completed' :
                               $scope.selectedMasterPlan.status;
            
            bootbox.alert({
                message: '<div style="text-align: center; padding: 20px;"><i class="fa fa-exclamation-triangle" style="color: #f0ad4e; font-size: 48px;"></i><br><br><h4 style="color: #f0ad4e; margin: 20px 0 10px 0;">Cannot Approve Training Plan</h4><p style="font-size: 16px; color: #333; line-height: 1.5;">This training plan cannot be approved because the master training plan is currently in <strong>"' + statusDisplay + '"</strong> status and is undergoing approval process.</p><p style="font-size: 14px; color: #666; margin-top: 15px;"><i class="fa fa-info-circle"></i> Training plans can only be approved when the master plan status is <strong>"For Planning"</strong>.</p></div>',
                className: 'training-bootbox'
            });
            return;
        }
        
        bootbox.confirm({
            title: '<i class="fa fa-check-circle"></i> Approve Training Plan',
            message: '<p>Are you sure you want to approved this training plan?</p>',
            buttons: {
                confirm: {
                    label: '<i class="fa fa-check"></i> Yes, Approved',
                    className: 'btn-success'
                },
                cancel: {
                    label: '<i class="fa fa-times"></i> Cancel',
                    className: 'btn-default'
                }
            },
            buttons: {
                confirm: {
                    label: '<i class="fa fa-check"></i> Yes, Approved',
                    className: 'btn-success'
                },
                cancel: {
                    label: '<i class="fa fa-times"></i> Cancel',
                    className: 'btn-default'
                }
            },
            callback: function(result) {
                if (result) {
                    console.log('Approving training plan division:', $scope.planDivId);
                    adminFactory.approveTrainingPlanDiv($scope.planDivId, $scope.authentication.userAccount)
                        .then(function(response) {
                            console.log('Approve response:', response);
                            console.log('Response data:', response.data);
                            console.log('Success flag:', response.data ? response.data.status : 'no data');
                            
                            if (response.data && response.data.status === 'success') {
                                console.log('SUCCESS BRANCH - Showing success dialog');
                                bootbox.dialog({
                                    message: '<div style="text-align: center; padding: 20px;"><i class="fa fa-check-circle" style="color: #5cb85c; font-size: 64px;"></i><br><br><h3 style="color: #5cb85c; margin: 20px 0 10px 0; font-weight: bold;">Success!</h3><p style="font-size: 16px; color: #333;">Training plan division approved successfully!</p></div>',
                                    closeButton: false,
                                    buttons: {
                                        ok: { 
                                            label: 'OK',
                                            className: 'btn-primary',
                                            callback: function() {
                                                // Navigate back to approvals page
                                                $timeout(function() {
                                                    $state.go('approvals-training', {}, {reload: true});
                                                }, 100);
                                                return true; // Allow dialog to close
                                            }
                                        }
                                    }
                                });
                            } else {
                                console.log('ERROR BRANCH - Response not successful');
                                bootbox.dialog({
                                    message: '<div style="text-align: center; padding: 20px;"><i class="fa fa-exclamation-triangle" style="color: #d9534f; font-size: 64px;"></i><br><br><h3 style="color: #d9534f; margin: 20px 0 10px 0; font-weight: bold;">Error</h3><p style="font-size: 16px; color: #333;">' + (response.data.message || 'Failed to approve training plan.') + '</p></div>',
                                    closeButton: false,
                                    buttons: {
                                        ok: {
                                            label: 'OK',
                                            className: 'btn-primary'
                                        }
                                    }
                                });
                            }
                        })
                        .catch(function(error) {
                            console.error('Error approving:', error);
                            bootbox.dialog({
                                message: '<div style="text-align: center; padding: 20px;"><i class="fa fa-exclamation-triangle" style="color: #d9534f; font-size: 64px;"></i><br><br><h3 style="color: #d9534f; margin: 20px 0 10px 0; font-weight: bold;">Error</h3><p style="font-size: 16px; color: #333;">Failed to approve training plan. Please try again.</p></div>',
                                closeButton: false,
                                buttons: {
                                    ok: {
                                        label: 'OK',
                                        className: 'btn-primary'
                                    }
                                }
                            });
                        });
                }
            }
        });
    };
    
    // ADDED: November 10, 2025 - Reject training plan division
    $scope.revertPlanDiv = function() {
        bootbox.prompt({
            title: '<i class="fa fa-undo"></i> Revert Training Plan to Draft',
            message: '<p>Please provide a reason for reverting this training plan back to draft:</p>',
            inputType: 'textarea',
            buttons: {
                confirm: {
                    label: '<i class="fa fa-undo"></i> Revert to Draft',
                    className: 'btn-warning'
                },
                cancel: {
                    label: '<i class="fa fa-arrow-left"></i> Cancel',
                    className: 'btn-default'
                }
            },
            callback: function(reason) {
                if (reason !== null) {
                    if (!reason || reason.trim() === '') {
                        bootbox.alert({
                            message: '<div style="text-align: center;"><i class="fa fa-exclamation-triangle" style="color: orange; font-size: 48px;"></i><br><br><h4 style="color: orange; margin: 15px 0;">Required</h4><p style="font-size: 16px;">Please provide a reason for reverting to draft.</p></div>'
                        });
                        return false;
                    }
                    
                    console.log('Reverting training plan division to draft:', $scope.planDivId, 'Reason:', reason);
                    adminFactory.revertTrainingPlanDiv($scope.planDivId, $scope.authentication.userAccount, reason)
                        .then(function(response) {
                            console.log('Revert response:', response);
                            if (response.data && response.data.status === 'success') {
                                bootbox.dialog({
                                    message: '<div style="text-align: center; padding: 20px;"><i class="fa fa-undo" style="color: #f0ad4e; font-size: 64px;"></i><br><br><h3 style="color: #f0ad4e; margin: 20px 0 10px 0; font-weight: bold;">Reverted to Draft</h3><p style="font-size: 16px; color: #333;">Training plan has been reverted to draft status for revision.</p></div>',
                                    closeButton: false,
                                    buttons: {
                                        ok: {
                                            label: 'OK',
                                            className: 'btn-primary',
                                            callback: function() {
                                                // Navigate back to approvals page
                                                $timeout(function() {
                                                    $state.go('approvals-training', {}, {reload: true});
                                                }, 100);
                                                return true; // Allow dialog to close
                                            }
                                        }
                                    }
                                });
                            } else {
                                bootbox.dialog({
                                    message: '<div style="text-align: center; padding: 20px;"><i class="fa fa-exclamation-triangle" style="color: #d9534f; font-size: 64px;"></i><br><br><h3 style="color: #d9534f; margin: 20px 0 10px 0; font-weight: bold;">Error</h3><p style="font-size: 16px; color: #333;">' + (response.data.message || 'Failed to revert training plan.') + '</p></div>',
                                    closeButton: false,
                                    buttons: {
                                        ok: {
                                            label: 'OK',
                                            className: 'btn-primary'
                                        }
                                    }
                                });
                            }
                        })
                        .catch(function(error) {
                            console.error('Error reverting:', error);
                            bootbox.dialog({
                                message: '<div style="text-align: center; padding: 20px;"><i class="fa fa-exclamation-triangle" style="color: #d9534f; font-size: 64px;"></i><br><br><h3 style="color: #d9534f; margin: 20px 0 10px 0; font-weight: bold;">Error</h3><p style="font-size: 16px; color: #333;">Failed to revert training plan. Please try again.</p></div>',
                                closeButton: false,
                                buttons: {
                                    ok: {
                                        label: 'OK',
                                        className: 'btn-primary'
                                    }
                                }
                            });
                        });
                }
            }
        });
    };
    
    // Go back to previous page
    $scope.cancel = function() {
        console.log('Cancel clicked - going back');
        // Use browser history to go back to previous page
        $window.history.back();
    };
    
    // Initialize on load
    $scope.init();
    
}]);

