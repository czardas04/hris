app.controller('trainingRequestController', function($scope, $rootScope, $state, $stateParams, adminFactory, authService, $timeout) {
    
    // Initialize variables
    $scope.loading = false;
    $scope.trainingRequests = [];
    $scope.classifications = [];
    $scope.searchText = '';
    $scope.statusFilter = '';
    $scope.requestId = $stateParams.requestId;
    $scope.isEditMode = false;
    $scope.isViewMode = false;
    
    // Approval mode parameters
    $scope.isApprovalMode = ($stateParams.approvalMode === 'true') || false;
    $scope.returnTo = $stateParams.returnTo || null;
    
    // Debug state params
    console.log('All stateParams:', $stateParams);
    console.log('Approval Mode from stateParams:', $stateParams.approvalMode);
    console.log('Return To from stateParams:', $stateParams.returnTo);
    console.log('Final isApprovalMode:', $scope.isApprovalMode);
    console.log('Final returnTo:', $scope.returnTo);
    
    // Participant-related variables
    $scope.requestParticipants = [];
    $scope.userDepartment = '';
    $scope.userDivision = '';
    $scope.userDeptCode = '';
    $scope.userDivCode = '';
    $scope.isDepartmentHead = false;
    $scope.userDeptId = '';
    $scope.availableDivisions = [];
    $scope.selectedDivision = null;
    $scope.selection = {
        division: null
    };
    $scope.availableEmployees = [];
    $scope.recommendedEmployees = [];
    $scope.otherEmployees = [];
    $scope.selectedParticipants = [];
    $scope.authentication = authService.authentication;
    
    // Status filter options
    $scope.statusOptions = [
        { code: 'D', label: 'Draft' },
        { code: 'R', label: 'Recommended' },
        { code: 'E', label: 'Endorsed' },
        { code: 'A', label: 'Approved' }
    ];
    
    // Custom filter function for status
    $scope.customFilter = function(request) {
        if (!$scope.statusFilter) {
            return true;
        }
        return request.status === $scope.statusFilter;
    };
    
    // Initialize request object
    $scope.request = {
        training_course: '',
        training_date: null,
        no_hours: '',
        classification: '',
        resource_person: '',
        objectives: '',
        date_from: null,
        date_to: null,
        venue: '',
        reg_fee: '',
        transportation: '',
        food: '',
        training_time: null,
        payable_to: '',
        bank_account_no: '',
        participants: '',
        justification: '',
        status: 'D',
        recommended_by: '',
        recommended_date: null,
        endorsed_by: '',
        endorsed_date: null,
        approved_by: '',
        training_agreement: '',
        training_certificate: '',
        training_effectiveness: '',
        echo_seminar: '',
        post_examination: '',
        other: ''
    };

    // Load training classifications
    $scope.loadClassifications = function() {
        adminFactory.getTrainingClassifications().then(function(response) {
            if (response.data && !response.data.error) {
                $scope.classifications = response.data;
            } else {
                console.error('Error loading classifications:', response.data.error);
            }
        }, function(error) {
            console.error('Error loading classifications:', error);
        });
    };

    // Load user's department and division info
    $scope.loadUserInfo = function() {
        if ($scope.authentication && $scope.authentication.userAccount) {
            var empCode = $scope.authentication.userAccount;
            
            // Check if user is department head, division head, or section head
            adminFactory.checkDepartmentHead(empCode).then(function(result) {
                console.log('Department/Division/Section head check result:', result);
                console.log('Result data divisions:', result.data);
                
                if (result.data && result.data.divisions && result.data.divisions.length > 0) {
                    // User is a department/division/section head
                    $scope.availableDivisions = result.data.divisions || [];
                    
                    // Only set isDepartmentHead to true if user has multiple divisions (actual department head)
                    // Division heads and section heads will have only 1 division
                    $scope.isDepartmentHead = ($scope.availableDivisions.length > 1);
                    
                    console.log('User IS Department/Division/Section Head!');
                    console.log('Available divisions:', $scope.availableDivisions);
                    console.log('Is Department Head (multiple divisions):', $scope.isDepartmentHead);
                    
                    // Auto-select first division if only one (division head or section head)
                    if ($scope.availableDivisions.length === 1) {
                        $scope.selection.division = $scope.availableDivisions[0];
                        $scope.selectedDivision = $scope.selection.division;
                        console.log('Auto-selected single division:', $scope.selectedDivision);
                    }
                } else {
                    // Regular user - get their division from employees list
                    $scope.isDepartmentHead = false;
                    console.log('User is NOT a Department/Division/Section Head - Regular user');
                    
                    // Load current user info including section code
                    adminFactory.getEmployeeInfo(empCode).then(function(userInfoResult) {
                        if (userInfoResult.data && !userInfoResult.data.error) {
                            var currentUser = userInfoResult.data;
                            
                            $scope.userDeptCode = currentUser.dept_code || '';
                            $scope.userDivCode = currentUser.div_code || '';
                            $scope.userSectionCode = currentUser.sect_code || '';
                            
                            // Get division name from division list
                            if ($scope.userDivCode) {
                                adminFactory.getDivisions().then(function(divResult) {
                                    if (divResult.data && Array.isArray(divResult.data)) {
                                        var userDiv = divResult.data.find(function(d) {
                                            return d.id == $scope.userDivCode;
                                        });
                                        if (userDiv) {
                                            $scope.userDivision = userDiv.Div_name || userDiv.di_name || '';
                                            $scope.userDepartment = userDiv.dept_name || '';
                                        }
                                    }
                                    
                                    // Auto-select user's division
                                    $scope.selection.division = {
                                        div_code: $scope.userDivCode,
                                        Div_name: $scope.userDivision,
                                        di_name: $scope.userDivision,
                                        dept_name: $scope.userDepartment
                                    };
                                    $scope.selectedDivision = $scope.selection.division;
                                    
                                    console.log('User division info loaded:', $scope.selectedDivision);
                                    console.log('User section code:', $scope.userSectionCode);
                                });
                            }
                        }
                    }, function(error) {
                        console.error('Error loading user info:', error);
                    });
                }
            }, function(error) {
                console.error('Error checking department head:', error);
            });
        }
    };

    // Load employees by division
    $scope.loadEmployeesByDivision = function(divCode) {
        if (!divCode) return;
        
        // UPDATED: January 5, 2026 - Pass section code for section heads to filter employees
        var sectionCode = $scope.userSectionCode || null;
        
        adminFactory.getEmployeesByDivisionId(divCode, sectionCode).then(function(response) {
            if (response.data && Array.isArray(response.data)) {
                $scope.availableEmployees = response.data;
                console.log('Loaded employees:', $scope.availableEmployees.length);
                if (sectionCode) {
                    console.log('Filtered by section code:', sectionCode);
                }
            } else {
                $scope.availableEmployees = [];
            }
        }, function(error) {
            console.error('Error loading employees:', error);
            $scope.availableEmployees = [];
        });
    };

    // Division selection handler
    $scope.onDivisionSelected = function() {
        console.log('Division selected:', $scope.selection.division);
        
        // Check if there are existing participants
        if ($scope.requestParticipants && $scope.requestParticipants.length > 0) {
            if (confirm('Changing the division will remove all current participants. Do you want to continue?')) {
                // Clear participants
                $scope.requestParticipants = [];
                $scope.selectedDivision = $scope.selection.division;
            } else {
                // Revert selection - restore previous division
                $timeout(function() {
                    $scope.selection.division = $scope.selectedDivision;
                }, 0);
            }
        } else {
            // No participants, just update
            $scope.selectedDivision = $scope.selection.division;
        }
    };

    // Load training requests list
    $scope.loadTrainingRequests = function() {
        $scope.loading = true;
        
        adminFactory.getTrainingRequests().then(function(response) {
            if (response.data && !response.data.error) {
                $scope.trainingRequests = response.data;
            } else {
                console.error('Error loading training requests:', response.data.error);
                bootbox.alert('Failed to load training requests. Please try again.');
            }
            $scope.loading = false;
        }, function(error) {
            console.error('Error:', error);
            bootbox.alert('Failed to load training requests. Please check your connection.');
            $scope.loading = false;
        });
    };

    // Initialize - Load classifications and user info
    $scope.loadClassifications();
    $scope.loadUserInfo();

    // Helper function to convert time string to Date object (like master training plan)
    function timeStringToDate(timeStr) {
        if (!timeStr) return null;
        
        // Extract HH:MM from time string
        var timeString = String(timeStr).trim();
        var cleanTime = timeString.substring(0, 5); // Get HH:MM
        
        if (!cleanTime || cleanTime.length < 5) return null;
        
        // Create a date object with today's date and the specified time
        var today = new Date();
        var parts = cleanTime.split(':');
        var hours = parseInt(parts[0], 10);
        var minutes = parseInt(parts[1], 10);
        
        var dateObj = new Date(today.getFullYear(), today.getMonth(), today.getDate(), hours, minutes, 0, 0);
        console.log('Converted time string "' + timeStr + '" to Date object:', dateObj);
        return dateObj;
    }

    // Helper function to convert Date object back to HH:MM string for saving
    function dateToTimeString(dateObj) {
        if (!dateObj) return null;
        
        var hours = dateObj.getHours();
        var minutes = dateObj.getMinutes();
        
        // Pad with zeros
        var timeString = (hours < 10 ? '0' : '') + hours + ':' + (minutes < 10 ? '0' : '') + minutes;
        console.log('Converted Date object to time string:', timeString);
        return timeString;
    }

    // Load single training request by ID
    $scope.loadTrainingRequestById = function(id) {
        $scope.loading = true;
        
        adminFactory.getTrainingRequestById(id).then(function(response) {
            if (response.data && !response.data.error) {
                $scope.request = response.data;
                
                // Set view mode if status is Recommended or beyond
                if ($scope.request.status === 'R' || $scope.request.status === 'E' || $scope.request.status === 'A') {
                    $scope.isViewMode = true;
                }
                
                // Convert date strings to Date objects for ng-model
                if ($scope.request.training_date) {
                    $scope.request.training_date = new Date($scope.request.training_date);
                }
                if ($scope.request.date_from) {
                    $scope.request.date_from = new Date($scope.request.date_from);
                }
                if ($scope.request.date_to) {
                    $scope.request.date_to = new Date($scope.request.date_to);
                }
                if ($scope.request.recommended_date) {
                    $scope.request.recommended_date = new Date($scope.request.recommended_date);
                }
                if ($scope.request.endorsed_date) {
                    $scope.request.endorsed_date = new Date($scope.request.endorsed_date);
                }
                
                // Convert time to Date object for time input (like master training plan)
                if ($scope.request.training_time) {
                    $scope.newFormattedTime = timeStringToDate($scope.request.training_time);
                    console.log('Training time converted from database:', $scope.request.training_time);
                } else {
                    $scope.newFormattedTime = null;
                }
                
                // Initialize approval steps using getStepper function
                if ($scope.request.status && $scope.request.status !== 'D') {
                    console.log('Initializing approval steps for status:', $scope.request.status);
                    $scope.approvalSteps = getStepper($scope.request);
                    console.log('Approval steps:', $scope.approvalSteps);
                } else {
                    console.log('No approval steps - status is:', $scope.request.status);
                }
                
                // Parse participants string back to array
                if ($scope.request.participants && $scope.request.participants.trim() !== '') {
                    var participantCodes = $scope.request.participants.split(',');
                    
                    // Load employee details for each participant using division ID
                    var divCode = $scope.request.div_id || $scope.userDivCode;
                    if (divCode) {
                        adminFactory.getEmployeesByDivisionId(divCode, null).then(function(empResponse) {
                            if (empResponse.data && Array.isArray(empResponse.data)) {
                                var divisionEmployees = empResponse.data;
                                $scope.requestParticipants = [];
                                
                                participantCodes.forEach(function(code) {
                                    var emp = divisionEmployees.find(function(e) {
                                        return e.emp_code === code.trim();
                                    });
                                    if (emp) {
                                        $scope.requestParticipants.push({
                                            emp_code: emp.emp_code,
                                            emp_fname: emp.emp_fname || '',
                                            emp_lname: emp.emp_lname || '',
                                            emp_suffix: emp.emp_suffix || '',
                                            position_name: emp.position_level_des || emp.position_name || emp.position || ''
                                        });
                                    }
                                });
                            }
                        });
                    }
                }
            } else {
                console.error('Error loading training request:', response.data.error);
                bootbox.alert('Failed to load training request. Please try again.');
                $state.go('training-request-list');
            }
            
            // Debug logging for approval button visibility
            console.log('=== APPROVAL BUTTON DEBUG ===');
            console.log('request.status:', $scope.request.status);
            console.log('authentication.userAccount:', $scope.authentication.userAccount);
            console.log('request.endorsed_by:', $scope.request.endorsed_by);
            console.log('request.approved_by:', $scope.request.approved_by);
            console.log('isViewMode:', $scope.isViewMode);
            console.log('=== END DEBUG ===');
            
            $scope.loading = false;
        }, function(error) {
            console.error('Error:', error);
            bootbox.alert('Failed to load training request. Please check your connection.');
            $scope.loading = false;
        });
    };

    // Add new request - redirect to form
    $scope.addNewRequest = function() {
        $state.go('training-request-form', { requestId: 'new' });
    };

    // View request details
    $scope.viewRequest = function(id) {
        $state.go('training-request-form', { requestId: id });
    };

    // Edit request
    $scope.editRequest = function(id) {
        $state.go('training-request-form', { requestId: id });
    };

    // Delete request
    $scope.deleteRequest = function(id, courseName) {
        if (confirm('Are you sure you want to delete the training request for "' + courseName + '"?')) {
            adminFactory.deleteTrainingRequest(id).then(function(response) {
                if (response.data && response.data.success) {
                    bootbox.alert('Training request deleted successfully!');
                    $scope.loadTrainingRequests();
                } else {
                    console.error('Error deleting training request:', response.data.error);
                    bootbox.alert('Failed to delete training request. Please try again.');
                }
            }, function(error) {
                console.error('Error:', error);
                bootbox.alert('Failed to delete training request. Please check your connection.');
            });
        }
    };

    // Withdraw/Cancel recommended request (change status back to Draft)
    $scope.withdrawRequest = function(id, courseName) {
        if (confirm('Are you sure you want to withdraw the recommendation for "' + courseName + '"? It will be reverted to Draft status.')) {
            adminFactory.getTrainingRequestById(id).then(function(response) {
                if (response.data && !response.data.error) {
                    var request = response.data;
                    request.status = 'D'; // Change back to Draft
                    
                    adminFactory.updateTrainingRequest(request).then(function(updateResponse) {
                        if (updateResponse.data && updateResponse.data.success) {
                            bootbox.alert('Training request recommendation withdrawn successfully and reverted to Draft.');
                            $scope.loadTrainingRequests();
                        } else {
                            console.error('Error withdrawing training request:', updateResponse.data.error);
                            bootbox.alert('Failed to withdraw training request. Please try again.');
                        }
                    }, function(error) {
                        console.error('Error:', error);
                        bootbox.alert('Failed to withdraw training request. Please check your connection.');
                    });
                } else {
                    bootbox.alert('Failed to load training request details.');
                }
            }, function(error) {
                console.error('Error:', error);
                bootbox.alert('Failed to load training request. Please check your connection.');
            });
        }
    };

    // Refresh list
    $scope.refreshList = function() {
        $scope.loadTrainingRequests();
    };

    // Save training request (insert or update)
    $scope.saveTrainingRequest = function(status) {
        // Validation
        if (!$scope.request.training_course) {
            bootbox.alert('Please enter the training course name.');
            return;
        }
        
        if (!$scope.request.classification) {
            bootbox.alert('Please select a type of training.');
            return;
        }
        
        // Validate division selection for department heads
        if ($scope.isDepartmentHead && !$scope.selection.division) {
            bootbox.alert('Please select a division.');
            return;
        }

        // Confirmation dialog
        var message = status === 'D' 
            ? 'Are you sure you want to save this training request as draft?' 
            : 'Are you sure you want to submit this training request for recommendation?';
        
        bootbox.confirm({
            message: message,
            buttons: {
                confirm: {
                    label: 'Yes',
                    className: 'btn-primary'
                },
                cancel: {
                    label: 'No',
                    className: 'btn-default'
                }
            },
            callback: function(result) {
                if (result) {
                    $scope.$apply(function() {
                        processSaveRequest(status);
                    });
                }
            }
        });
    };
    
    function processSaveRequest(requestStatus) {
        $scope.loading = true;
        
        // Proceed with saving - do NOT update $scope.request.status here
        // to prevent UI from showing approval buttons before redirect
        saveRequestWithApprovals();
        
        function saveRequestWithApprovals() {
            
            // Debug: Log what we have in scope
            console.log('=== BEFORE COPYING ===');
            console.log('$scope.recommended_by:', $scope.recommended_by);
            console.log('$scope.endorsed_by:', $scope.endorsed_by);
            console.log('$scope.approved_by:', $scope.approved_by);
            console.log('$scope.request.recommended_by:', $scope.request.recommended_by);
            console.log('$scope.request.endorsed_by:', $scope.request.endorsed_by);
            console.log('$scope.request.approved_by:', $scope.request.approved_by);
            
            // Create a copy of the request to send to API
            // This prevents updating the UI before redirect
            var requestData = angular.copy($scope.request);
            
            // Set status and date in the copy for API
            requestData.status = requestStatus;
            if (requestStatus === 'R') {
                requestData.recommended_date = new Date().toISOString();
            }
            
            // Ensure approval fields are set in request data from scope
            requestData.recommended_by = $scope.recommended_by || requestData.recommended_by;
            requestData.endorsed_by = $scope.endorsed_by || requestData.endorsed_by;
            requestData.approved_by = $scope.approved_by || requestData.approved_by;
            
            // Debug: Log what we have after copying
            console.log('=== AFTER COPYING ===');
            console.log('requestData.recommended_by:', requestData.recommended_by);
            console.log('requestData.endorsed_by:', requestData.endorsed_by);
            console.log('requestData.approved_by:', requestData.approved_by);
            console.log('Full request object:', requestData);

            // Determine if we're inserting or updating
            if ($scope.requestId === 'new') {
                // Set created_by to current username
                requestData.created_by = authService.authentication.userAccount;
                
                // Add division/department/section info from selected division
                if ($scope.selection.division) {
                    requestData.div_id = $scope.selection.division.id || $scope.selection.division.div_id;
                    requestData.dept_id = $scope.selection.division.dept_id || null;
                    requestData.sect_id = $scope.selection.division.sect_id || null;
                    requestData.comp_id = 9; // Default company ID
                }
                
                // Convert time Date object back to string for database
                if ($scope.newFormattedTime) {
                    requestData.training_time = dateToTimeString($scope.newFormattedTime);
                }
                
                // Format participants as comma-separated emp_codes
                if ($scope.requestParticipants && $scope.requestParticipants.length > 0) {
                    requestData.participants = $scope.requestParticipants.map(function(p) {
                        return p.emp_code;
                    }).join(',');
                } else {
                    requestData.participants = '';
                }
                
                // Insert new request
                adminFactory.insertTrainingRequest(requestData).then(function(response) {
                    if (response.data && response.data.success) {
                        var message = requestStatus === 'D' ? 'Training request saved as draft!' : 'Training request submitted and recommended successfully!';
                        bootbox.alert(message, function() {
                            $state.go('training-request-list');
                        });
                        // Keep loading = true to prevent UI updates before redirect
                    } else {
                        console.error('Error creating training request:', response.data.error);
                        bootbox.alert('Failed to create training request. Please try again.');
                        $scope.loading = false;
                    }
                }, function(error) {
                    console.error('Error:', error);
                    bootbox.alert('Failed to create training request. Please check your connection.');
                    $scope.loading = false;
                });
            } else {
                // Update existing request (e.g., changing draft to recommended)
                requestData.id = $scope.requestId;
                
                // Convert time Date object back to string for database
                if ($scope.newFormattedTime) {
                    requestData.training_time = dateToTimeString($scope.newFormattedTime);
                }
                
                // Format participants as comma-separated emp_codes
                if ($scope.requestParticipants && $scope.requestParticipants.length > 0) {
                    requestData.participants = $scope.requestParticipants.map(function(p) {
                        return p.emp_code;
                    }).join(',');
                } else {
                    requestData.participants = '';
                }
                
                adminFactory.updateTrainingRequest(requestData).then(function(response) {
                    if (response.data && response.data.success) {
                        var message = requestStatus === 'D' ? 'Training request saved as draft!' : 'Training request submitted and recommended successfully!';
                        bootbox.alert(message, function() {
                            $state.go('training-request-list');
                        });
                        // Keep loading = true to prevent UI updates before redirect
                    } else {
                        console.error('Error updating training request:', response.data.error);
                        bootbox.alert('Failed to update training request. Please try again.');
                        $scope.loading = false;
                    }
                }, function(error) {
                    console.error('Error:', error);
                    bootbox.alert('Failed to update training request. Please check your connection.');
                    $scope.loading = false;
                });
            }
        }
    }
    
    // Update training request
    $scope.updateTrainingRequest = function() {
        // Validation
        if (!$scope.request.training_course) {
            bootbox.alert('Please enter the training course name.');
            return;
        }
        
        if (!$scope.request.classification) {
            bootbox.alert('Please select a type of training.');
            return;
        }

        // Confirmation dialog
        bootbox.confirm({
            message: 'Are you sure you want to update this training request?',
            buttons: {
                confirm: {
                    label: 'Yes',
                    className: 'btn-primary'
                },
                cancel: {
                    label: 'No',
                    className: 'btn-default'
                }
            },
            callback: function(result) {
                if (result) {
                    $scope.$apply(function() {
                        processUpdateRequest();
                    });
                }
            }
        });
    };
    
    function processUpdateRequest() {
        $scope.loading = true;

        // Update existing request
        $scope.request.id = $scope.requestId;
        
        // Convert time Date object back to string for database
        if ($scope.newFormattedTime) {
            $scope.request.training_time = dateToTimeString($scope.newFormattedTime);
        }
        
        // Format participants as comma-separated emp_codes
        if ($scope.requestParticipants && $scope.requestParticipants.length > 0) {
            $scope.request.participants = $scope.requestParticipants.map(function(p) {
                return p.emp_code;
            }).join(',');
        } else {
            $scope.request.participants = '';
        }
        
        adminFactory.updateTrainingRequest($scope.request).then(function(response) {
            if (response.data && response.data.success) {
                bootbox.alert('Training request updated successfully!');
                $state.go('training-request-list');
                // Keep loading = true to prevent UI updates before redirect
            } else {
                console.error('Error updating training request:', response.data.error);
                bootbox.alert('Failed to update training request. Please try again.');
                $scope.loading = false;
            }
        }, function(error) {
            console.error('Error:', error);
            bootbox.alert('Failed to update training request. Please check your connection.');
            $scope.loading = false;
        });
    }
   

    // Cancel and go back to list
    $scope.cancelRequest = function() {
        // Determine where to navigate back to
        var backState = 'training-request-list'; // default
        if ($scope.isApprovalMode && $scope.returnTo) {
            if ($scope.returnTo === 'approvals-training') {
                backState = 'approvals-training';  // Correct state name
            }
        }
        
        // Only show confirmation if in edit mode (not view mode or approval mode)
        if ($scope.isViewMode || $scope.isApprovalMode) {
            $state.go(backState);
        } else {
            if (confirm('Are you sure you want to cancel? Any unsaved changes will be lost.')) {
                $state.go(backState);
            }
        }
    };

    // Print form function
    $scope.printForm = function() {
        // Fetch footer based on comp_id first
        adminFactory.getTrainingFormFooters().then(function(response) {
            var footer = null;
            if (response.data && Array.isArray(response.data)) {
                // Find footer matching the request's comp_id
                footer = response.data.find(function(f) {
                    return f.comp_id == $scope.request.comp_id;
                });
            }
            
            // Generate and open print window with footer
            generatePrintWindow(footer);
        }, function(error) {
            console.error('Error loading footer:', error);
            // Continue with print even if footer fails to load
            generatePrintWindow(null);
        });
    };
    
    function generatePrintWindow(footer) {
        var printWindow = window.open('', '', 'width=900,height=700');
        
        // Helper function to format date
        function formatDate(date) {
            if (!date) return '';
            var d = new Date(date);
            return d.toLocaleDateString();
        }
        
        // Helper function to format time as HH:MM
        function formatTime(timeStr) {
            if (!timeStr) return '';
            // Extract only HH:MM from time string (removes seconds if present)
            var cleanTime = String(timeStr).trim().substring(0, 5);
            return cleanTime;
        }
        
        // Determine company logo and details based on comp_id
        // Get base URL more reliably - use absolute path from root
        var protocol = window.location.protocol;
        var host = window.location.host;
        var baseUrl = protocol + '//' + host + '/HRIS-Plus-Version-2.0';
        
        var companyLogo = baseUrl + '/contents/images/aspac.png'; // default
        var companyName = 'ASPAC INTERNATIONAL INC.';
        var companyAddress = 'KAINGIN ROAD MULTINATIONAL VILLAGE';
        
        if ($scope.request.comp_id == '9' || $scope.request.comp_id == 9) {
            companyLogo = baseUrl + '/contents/images/aspac.png';
            companyName = 'ASPAC INTERNATIONAL INC.';
            companyAddress = 'KAINGIN ROAD MULTINATIONAL VILLAGE';
        } else if ($scope.request.comp_id == '10' || $scope.request.comp_id == 10) {
            companyLogo = baseUrl + '/contents/images/superhawk.png';
            companyName = 'SUPERHAWK LOGISTICS, INC.';
            companyAddress = 'LIIP MAMPLASAN, BIÑAN, LAGUNA';
        } else if ($scope.request.comp_id == '11' || $scope.request.comp_id == 11) {
            companyLogo = baseUrl + '/contents/images/alkhemy.png';
            companyName = 'ALKHEMY PROPERTIES INC.';
            companyAddress = '';
        } else if ($scope.request.comp_id == '12' || $scope.request.comp_id == 12) {
            companyLogo = baseUrl + '/contents/images/aspac.png';
            companyName = 'ASPAC WORLDWIDE LOGISTICS INC.';
            companyAddress = '';
        }
        
        console.log('Print Logo URL:', companyLogo);
        console.log('Company ID:', $scope.request.comp_id);
        
        // Build the print HTML
        var printHtml = '<html><head><style>' +
            '@page { size: letter; margin: 0.5in; }' +
            'body { font-family: Calibri, sans-serif; font-size: 9pt; margin: 0; padding: 0; line-height: 1.2; }' +
            'table { width: 100%; border-collapse: collapse; margin-bottom: 3px; }' +
            'td { padding: 2px 3px; vertical-align: top; }' +
            '.header { text-align: center; margin-bottom: 10px; }' +
            '.header img { height: 40px; }' +
            '.header h3 { margin: 3px 0; font-size: 11pt; font-weight: bold; }' +
            '.header h4 { margin: 2px 0; font-size: 9pt; font-weight: normal; }' +
            '.label { font-weight: bold; font-size: 11pt; display: inline-block; margin-right: 3px; }' +
            '.underline { border-bottom: 1px solid #000; display: inline-block; min-width: 120px; padding: 0 2px; font-size: 11pt; }' +
            '.field-row { margin-bottom: 4px; }' +
            '.checkbox { font-size: 12pt; margin-right: 2px; }' +
            '.checkbox-text { font-size: 11pt; }' +
            '.thick-line { border: none; border-top: 2px solid #000; margin: 6px 0; }' +
            '.participants-table { border: 1px solid #000; margin: 4px 0; border-collapse: collapse; }' +
            '.participants-table td { border: 1px solid #000; padding: 3px 4px; font-size: 11pt; }' +
            '.approval-section { margin-top: 6px; padding-top: 3px; }' +
            '.approval-table td { text-align: center; padding: 3px 2px; font-size: 11pt; }' +
            '.signature-line { border-bottom: 1px solid #000; margin: 10px 8px 2px 8px; min-height: 12px; }' +
            '.requirements-section { border-top: 2px solid #000; padding-top: 5px; margin-top: 6px; }' +
            '.footer { text-align: right; font-size: 7pt; margin-top: 105px; }' +
            '</style></head><body>';
        
        // Header
        printHtml += '<div class="header">';
        printHtml += '<img src="' + companyLogo + '" alt="Logo" onerror="this.style.display=\'none\'">';
        printHtml += '<h3>' + companyName + '</h3>';
       
        printHtml += '<h4>HR & ADMIN DIVISIONs</h4>';
        printHtml += '<h4><strong>TRAINING REQUEST FORM</strong></h4>';
        printHtml += '</div>';
        
        // Row 1: Training Course, Date, No. of Hours
        printHtml += '<table><tr>';
        printHtml += '<td width="55%"><span class="label">Training Course:</span> <span class="underline" style="min-width:280px;">' + ($scope.request.training_course || '') + '</span></td>';
        printHtml += '<td width="23%"><span class="label">Date:</span> <span class="underline" style="min-width:90px;">' + formatDate($scope.request.training_date) + '</span></td>';
        printHtml += '<td width="22%"><span class="label">No. of Hours:</span> <span class="underline" style="min-width:60px;">' + ($scope.request.no_hours || '') + '</span></td>';
        printHtml += '</tr></table>';
        
        // Row 2: Type of Training and Resource Person
        var inHouseChecked = ($scope.request.classification === 'In-house') ? '☑' : '☐';
        var outsourcedChecked = ($scope.request.classification === 'Outsourced') ? '☑' : '☐';
        printHtml += '<table><tr>';
        printHtml += '<td width="40%"><span class="label">Type of Training:</span> <span class="checkbox">' + inHouseChecked + '</span> <span class="checkbox-text">In-house</span> <span class="checkbox">' + outsourcedChecked + '</span> <span class="checkbox-text">Outsourced</span></td>';
        printHtml += '<td width="60%"><span class="label">Resource Person:</span> <span class="underline" style="min-width:280px;">' + ($scope.request.resource_person || '') + '</span></td>';
        printHtml += '</tr></table>';
        
        // Course Objectives
        printHtml += '<div class="field-row">';
        printHtml += '<span class="label">Course Objective/s:</span> <span style="font-size:8pt; font-style:italic;">(If possible, attach course syllabus/content besides of speaker/profile of a certain training institutions)</span>';
        printHtml += '</div>';
        printHtml += '<div style="border-bottom: 1px solid #000; min-height: 18px; margin-top:2px; padding:2px;">' + ($scope.request.objectives || '') + '</div>';
        printHtml += '<div style="border-bottom: 1px solid #000; min-height: 18px; margin-top:2px;"></div>';
        printHtml += '<div style="border-bottom: 1px solid #000; min-height: 18px; margin-top:2px;"></div>';
        
        // Thick separator line
        printHtml += '<hr class="thick-line">';
        
        // Single table with rowspan for Cost label
        printHtml += '<table style="width:100%; border-collapse: collapse;">';
        
        // Row 1: Date of Training and Venue
        printHtml += '<tr>';
        printHtml += '<td colspan="3" style="width:50%; vertical-align:top;"><span class="label">Date of Training:</span> <span style="font-size:10pt;">from:</span> <span class="underline" style="min-width:80px;">' + formatDate($scope.request.date_from) + '</span> <span style="font-size:10pt;">to:</span> <span class="underline" style="min-width:80px;">' + formatDate($scope.request.date_to) + '</span></td>';
        printHtml += '<td colspan="2" style="width:50%; vertical-align:top; white-space:nowrap;"><span class="label">Venue:</span> <span class="underline" style="width:100%; display:inline-block;">' + ($scope.request.venue || '') + '</span></td>';
        printHtml += '</tr>';
        
        // Row 2: Cost label (rowspan 4) and Registration Fee
        printHtml += '<tr>';
        printHtml += '<td rowspan="4" style="width:10%; vertical-align:top; padding-top:5px;"><span class="label">Cost:</span></td>';
        printHtml += '<td style="width:22%; padding-top:5px; padding-left:15px;"><span class="label">Registration Fee:</span></td>';
        printHtml += '<td style="width:18%; padding-top:5px;">₱ <span class="underline" style="display:inline-block; width:120px;">' + ($scope.request.reg_fee || '0.00') + '</span></td>';
        printHtml += '<td colspan="2" style="width:50%;"></td>';
        printHtml += '</tr>';
        
        // Row 3: Transportation and Time
        printHtml += '<tr>';
        printHtml += '<td style="padding-left:15px;"><span class="label">Transportation:</span></td>';
        printHtml += '<td><span class="underline" style="display:inline-block; width:135px;">&nbsp;&nbsp;&nbsp;&nbsp;' + ($scope.request.transportation || '0.00') + '</span></td>';
        printHtml += '<td colspan="2" style="vertical-align:top; white-space:nowrap;"><span class="label">Time:</span> <span class="underline" style="width:100%; display:inline-block;">' +  formatTime($scope.request.training_time) + '</span></td>';
        printHtml += '</tr>';
        
        // Row 4: Food/per diem and Payable to
        printHtml += '<tr>';
        printHtml += '<td style="padding-left:15px;"><span class="label">Food/per diem:</span></td>';
        printHtml += '<td><span class="underline" style="display:inline-block; width:135px;">&nbsp;&nbsp;&nbsp;&nbsp;' + ($scope.request.food || '0.00') + '</span></td>';
        printHtml += '<td colspan="2" style="vertical-align:top; white-space:nowrap;"><span class="label">Payable to:</span> <span class="underline" style="width:100%; display:inline-block;">' + ($scope.request.payable_to || '') + '</span></td>';
        printHtml += '</tr>';
        
        // Calculate total
        var regFee = parseFloat($scope.request.reg_fee || 0);
        var transportation = parseFloat($scope.request.transportation || 0);
        var food = parseFloat($scope.request.food || 0);
        var total = (regFee + transportation + food).toFixed(2);
        
        // Row 5: Total and Bank Account No.
        printHtml += '<tr>';
        printHtml += '<td style="padding-left:15px;"><span class="label" style="font-weight: bold;">Total:</span></td>';
        printHtml += '<td>₱ <span class="underline" style="display:inline-block; width:120px;">' + total + '</span></td>';
        printHtml += '<td colspan="2" style="vertical-align:top; white-space:nowrap;"><span class="label">Bank Account No.:</span> <span class="underline" style="width:100%; display:inline-block;">' + ($scope.request.bank_account_no || '') + '</span></td>';
        printHtml += '</tr>';
        printHtml += '</table>';
        
        // Recommended Participants
        printHtml += '<div style="margin-top:8px;"><span class="label">Recommended Participants:</span></div>';
        printHtml += '<table class="participants-table" style="margin-top:3px;">';
        printHtml += '<tr><td width="5%" style="text-align:center; padding: 3px;"></td><td width="55%" style="text-align:center; padding: 3px;"><strong>Name</strong></td><td width="40%" style="text-align:center; padding: 3px;"><strong>Position</strong></td></tr>';
        
        // Use requestParticipants array instead of splitting participants string
        if ($scope.requestParticipants && $scope.requestParticipants.length > 0) {
            for (var i = 0; i < $scope.requestParticipants.length; i++) {
                var participant = $scope.requestParticipants[i];
                var fullName = participant.emp_lname + ', ' + participant.emp_fname + (participant.emp_suffix ? ' ' + participant.emp_suffix : '');
                printHtml += '<tr>';
                printHtml += '<td style="text-align:center; padding: 4px 3px;">' + (i + 1) + '.</td>';
                printHtml += '<td style="padding: 4px 3px;">' + fullName + '</td>';
                printHtml += '<td style="padding: 4px 3px;">' + (participant.position_name || '') + '</td>';
                printHtml += '</tr>';
            }
        }
        
        // Fill remaining rows to make at least 5 rows
        var startRow = $scope.requestParticipants ? $scope.requestParticipants.length + 1 : 1;
        for (var i = startRow; i <= 5; i++) {
            printHtml += '<tr>';
            printHtml += '<td style="text-align:center; padding: 4px 3px;">' + i + '.</td>';
            printHtml += '<td style="padding: 4px 3px;"></td>';
            printHtml += '<td style="padding: 4px 3px;"></td>';
            printHtml += '</tr>';
        }
        printHtml += '</table>';
        
        // Justification
        printHtml += '<div style="margin-top:8px;">';
        printHtml += '<span class="label">Justification:</span>';
        printHtml += '</div>';
        printHtml += '<div style="border-bottom: 1px solid #000; min-height: 18px; margin-top:2px; padding:2px;">' + ($scope.request.justification || '') + '</div>';
        printHtml += '<div style="border-bottom: 1px solid #000; min-height: 18px; margin-top:2px;"></div>';
        printHtml += '<div style="border-bottom: 1px solid #000; min-height: 18px; margin-top:2px;"></div>';
        printHtml += '<div style="border-bottom: 1px solid #000; min-height: 18px; margin-top:2px;"></div>';
        
        // Thick separator line
        printHtml += '<hr class="thick-line">';
        
        // Approval section
        printHtml += '<div class="approval-section">';
        printHtml += '<div style="margin-bottom:6px;"><strong style="font-size: 9pt;">APPROVAL:</strong></div>';
        printHtml += '<table class="approval-table">';
        printHtml += '<tr>';
        printHtml += '<td width="33%"><strong>RECOMMENDED BY:</strong></td>';
        printHtml += '<td width="33%"><strong>ENDORSED BY:</strong></td>';
        printHtml += '<td width="33%"><strong>APPROVED BY:</strong></td>';
        printHtml += '</tr>';
        printHtml += '<tr>';
        printHtml += '<td style="padding: 20px 5px 5px 5px;">';
        printHtml += '<div style="font-weight: bold; font-size: 10pt; text-align: center; margin-bottom: 3px;">' + ($scope.request.recommended_by_name || $scope.request.recommended_by || '') + '</div>';
        printHtml += '<div style="font-size: 8pt; text-align: center; font-style: italic;">Electronically Signed</div>';
        printHtml += '<div style="font-size:9pt; margin-top:2px; text-align: center;">Date:' + formatDate($scope.request.recommended_date) + '</div>';
        printHtml += '<div class="signature-line" style="margin:-8px 8px 3px 8px;"></div>';
        printHtml += '<div style="font-size:9pt; margin-top:3px; text-align: center;">Signature over Printed Name</div>';
        printHtml += '</td>';
        printHtml += '<td style="padding: 20px 5px 5px 5px;">';
        printHtml += '<div style="font-weight: bold; font-size: 10pt; text-align: center; margin-bottom: 3px;">' + ($scope.request.endorsed_by_name || $scope.request.endorsed_by || '') + '</div>';
        printHtml += '<div style="font-size: 8pt; text-align: center; font-style: italic;">Electronically Signed</div>';
        printHtml += '<div style="font-size:9pt; margin-top:2px; text-align: center;">Date:' + formatDate($scope.request.endorsed_date) + '</div>';
        printHtml += '<div class="signature-line" style="margin:-8px 8px 3px 8px;"></div>';
        printHtml += '<div style="font-size:9pt; margin-top:3px; text-align: center;">VP-Finance & Admin</div>';
        printHtml += '</td>';
        printHtml += '<td style="padding: 20px 5px 5px 5px;">';
        printHtml += '<div style="font-weight: bold; font-size: 10pt; text-align: center; margin-bottom: 3px;">' + ($scope.request.approved_by_name || $scope.request.approved_by || '') + '</div>';
        printHtml += '<div style="font-size: 8pt; text-align: center; font-style: italic;">Electronically Signed</div>';
        printHtml += '<div style="font-size:9pt; margin-top:2px; text-align: center;">Date:' + formatDate($scope.request.approved_date) + '</div>';
        printHtml += '<div class="signature-line" style="margin:-8px 8px 3px 8px;"></div>';
        printHtml += '<div style="font-size:9pt; margin-top:3px; text-align: center;">President</div>';
        printHtml += '</td>';
        printHtml += '</tr></table>';
        printHtml += '</div>';
        
        // Requirements section with top border
        printHtml += '<div class="requirements-section">';
        printHtml += '<div style="margin-bottom:4px;"><strong style="font-size: 9pt;">REQUIREMENTS:</strong></div>';
        printHtml += '<table style="font-size: 10pt;">';
        printHtml += '<tr>';
        printHtml += '<td width="50%" style="padding: 2px 0;"><span class="checkbox">' + (($scope.request.training_agreement === 'Yes') ? '☑' : '☐') + '</span> Training Agreement</td>';
        printHtml += '<td width="50%" style="padding: 2px 0;"><span class="checkbox">' + (($scope.request.echo_seminar === 'Yes') ? '☑' : '☐') + '</span> Echo Seminar on or before <span class="underline" style="min-width:100px;"></span></td>';
        printHtml += '</tr>';
        printHtml += '<tr>';
        printHtml += '<td style="padding: 2px 0;"><span class="checkbox">' + (($scope.request.training_certificate === 'Yes') ? '☑' : '☐') + '</span> Training Certificate</td>';
        printHtml += '<td style="padding: 2px 0;"><span class="checkbox">' + (($scope.request.post_examination === 'Yes') ? '☑' : '☐') + '</span> Post Examination (if applicable) <span class="underline" style="min-width:80px;"></span></td>';
        printHtml += '</tr>';
        printHtml += '<tr>';
        printHtml += '<td style="padding: 2px 0;"><span class="checkbox">' + (($scope.request.training_effectiveness === 'Yes') ? '☑' : '☐') + '</span> Training Effectiveness</td>';
        printHtml += '<td style="padding: 2px 0;"><span class="checkbox">' + (($scope.request.other) ? '☑' : '☐') + '</span> Other: <span class="underline" style="min-width:200px;">' + ($scope.request.other || '') + '</span></td>';
        printHtml += '</tr>';
        printHtml += '</table>';
        printHtml += '</div>';
        
        printHtml += '<div class="footer">' + (footer ? footer.description : 'Form No. HRA-SLI-014 (Rev 0, Effective 10 July 2024)') + '</div>';
        
        printHtml += '</body></html>';
        
        printWindow.document.write(printHtml);
        printWindow.document.close();
        
        // Wait for images to load before printing
        printWindow.onload = function() {
            setTimeout(function() {
                printWindow.focus();
                printWindow.print();
                printWindow.close();
            }, 250);
        };
    }

    // Initialize controller based on current state
    $scope.init = function() {
        console.log('TrainingRequestController init - Current state:', $state.current.name);
        
        // Check if we're on the list page or form page
        if ($state.current.name === 'training-request-list') {
            // Load all training requests
            console.log('Loading training requests list...');
            $scope.loadTrainingRequests();
        } else if ($state.current.name === 'training-request-form') {
            // Check if we're editing an existing request or creating new
            if ($scope.requestId && $scope.requestId !== 'new') {
                $scope.isEditMode = true;
                
                // Debug approval mode
                console.log('Approval Mode:', $scope.isApprovalMode);
                console.log('Return To:', $scope.returnTo);
                
                $scope.loadTrainingRequestById($scope.requestId);
            } else {
                // New request - initialize with defaults and populate approval fields
                $scope.isEditMode = false;
                console.log('New training request - initializing approval fields...');
                
                // Initialize approval fields for new request
                $scope.initializeApprovalFields();
            }
        } else {
            // Fallback: try to detect based on requestId parameter
            console.log('State not recognized, checking requestId:', $scope.requestId);
            if (!$scope.requestId) {
                // No requestId means we're on the list page
                console.log('No requestId found, loading training requests list...');
                $scope.loadTrainingRequests();
            }
        }
    };

    // Initialize approval fields for new requests
    $scope.initializeApprovalFields = function() {
        // Set recommended_by to current user
        $scope.recommended_by = $scope.authentication.userAccount;
        $scope.request.recommended_by = $scope.authentication.userAccount;
        
        // Get endorsed_by from department_head table where dept_id = 22
        adminFactory.getDepartmentHead(22).then(function(response) {
            if (response.data && Array.isArray(response.data) && response.data.length > 0) {
                $scope.endorsed_by = response.data[0].dept_head_id;
                $scope.request.endorsed_by = response.data[0].dept_head_id;
            }
        });
        
        // Get approved_by: get user's company_code, then get company head
        var currentUser = $scope.authentication.userAccount;
        console.log('Getting approved_by for user:', currentUser);
        
        adminFactory.getEmployeeInfo(currentUser).then(function(userResponse) {
            console.log('User info response for approved_by:', userResponse);
            
            if (userResponse.data && userResponse.data.company_code) {
                var userCompanyCode = userResponse.data.company_code;
                console.log('User company_code:', userCompanyCode);
                
                // Convert company_code to comp_id (assuming 9 is for company_code '01' or similar)
                // You might need to adjust this mapping based on your company codes
                var compId = userCompanyCode === '01' ? 9 : 9; // Default to 9 for now
                console.log('Using comp_id:', compId, 'for company_code:', userCompanyCode);
                
                adminFactory.getCompanyHead(compId).then(function(compResponse) {
                    console.log('Company head response:', compResponse);
                    if (compResponse.data && Array.isArray(compResponse.data) && compResponse.data.length > 0) {
                        var compHead = compResponse.data[0];
                        console.log('Company head object:', compHead);
                        if (compHead.comp_head_id) {
                            $scope.approved_by = compHead.comp_head_id;
                            $scope.request.approved_by = compHead.comp_head_id;
                            console.log('Set approved_by to:', $scope.approved_by);
                        } else {
                            console.log('No comp_head_id in company head object:', compHead);
                        }
                    } else {
                        console.log('No company head data found in response:', compResponse.data);
                    }
                }).catch(function(error) {
                    console.error('Error getting company head:', error);
                });
            } else {
                console.log('No company_code found, using default comp_id = 9');
                adminFactory.getCompanyHead(9).then(function(compResponse) {
                    if (compResponse.data && compResponse.data.comp_head_id) {
                        $scope.approved_by = compResponse.data.comp_head_id;
                        $scope.request.approved_by = compResponse.data.comp_head_id;
                        console.log('Set approved_by to (default):', $scope.approved_by);
                    }
                });
            }
        }).catch(function(error) {
            console.error('Error getting user info for approved_by:', error);
        });
    };

    // Open participants modal
    $scope.openParticipantsModal = function() {
        console.log('Opening participants modal...');
        console.log('isDepartmentHead:', $scope.isDepartmentHead);
        console.log('selection.division:', $scope.selection.division);
        
        // Check if division is selected
        if ($scope.isDepartmentHead && !$scope.selection.division) {
            bootbox.alert('Please select a division first.');
            return;
        }
        
        // Load employees for selected division
        var divCode = $scope.selection.division ? ($scope.selection.division.id || $scope.selection.division.div_id || $scope.selection.division.div_code) : $scope.userDivCode;
        console.log('Using division code:', divCode);
        
        if (!divCode) {
            bootbox.alert('Unable to determine division. Please try again.');
            return;
        }
        
        $scope.loadEmployeesByDivision(divCode);
        
        // Reset modal variables
        $scope.selectedParticipants = [];
        $scope.searchAvailable = '';
        $scope.searchSelected = '';
        
        // Wait for employees to load then show modal
        $timeout(function() {
            // Filter out employees who are already participants
            $scope.availableEmployees = $scope.availableEmployees.filter(function(emp) {
                var isAlreadyParticipant = $scope.requestParticipants.some(function(p) {
                    return p.emp_code === emp.emp_code;
                });
                if (!isAlreadyParticipant) {
                    emp.selected = false;
                    return true;
                }
                return false;
            });
            
            $('#addParticipantsModal').modal('show');
        }, 300);
    };

    // Move selected employees to participants list
    $scope.moveToSelected = function() {
        var moved = [];
        
        angular.forEach($scope.availableEmployees, function(emp) {
            if (emp.selected) {
                $scope.selectedParticipants.push(angular.copy(emp));
                moved.push(emp);
            }
        });
        
        // Remove moved employees from available list
        $scope.availableEmployees = $scope.availableEmployees.filter(function(emp) {
            return !emp.selected;
        });
    };

    // Move participants back to available list
    $scope.moveToAvailable = function() {
        var toRemove = [];
        
        angular.forEach($scope.selectedParticipants, function(emp) {
            if (emp.selectedForRemoval) {
                emp.selected = false;
                emp.selectedForRemoval = false;
                
                // Add back to available list
                $scope.availableEmployees.push(emp);
                
                toRemove.push(emp);
            }
        });
        
        // Remove from selected list
        $scope.selectedParticipants = $scope.selectedParticipants.filter(function(emp) {
            return !emp.selectedForRemoval;
        });
    };

    // Save participants to request
    $scope.saveParticipants = function() {
        // Add selected participants to request participants list
        angular.forEach($scope.selectedParticipants, function(emp) {
            $scope.requestParticipants.push({
                emp_code: emp.emp_code,
                emp_fname: emp.emp_fname,
                emp_lname: emp.emp_lname,
                emp_suffix: emp.emp_suffix || '',
                position_name: emp.position_level_des || emp.position_name || '',
                position_level_des: emp.position_level_des || '',
                position_level: emp.position_level || ''
            });
        });
        
        $('#addParticipantsModal').modal('hide');
    };

    // Remove participant from request
    $scope.removeParticipant = function(index) {
        $scope.requestParticipants.splice(index, 1);
    };

    // Get stepper function for training request approval flow
    function getStepper(requestDetails) {
        console.log('getStepper called with:', requestDetails);
        console.log('Request status:', requestDetails['status']);
        
        const approvalStepsMap = {
            'R': [
                { stepNumber: 1, status: 'completed', statusLabel: 'Recommended', date: requestDetails['recommended_date'], approver: requestDetails['recommended_by_name'] || requestDetails['recommended_by'] || 'N/A' },
                { stepNumber: 2, status: 'current', statusLabel: 'For Endorsement', date: null, approver: requestDetails['endorsed_by_name'] || requestDetails['endorsed_by'] || 'N/A' },
                { stepNumber: 3, status: 'pending', statusLabel: 'For Approval', date: null, approver: requestDetails['approved_by_name'] || requestDetails['approved_by'] || 'N/A' }
            ],
            'E': [
                { stepNumber: 1, status: 'completed', statusLabel: 'Recommended', date: requestDetails['recommended_date'], approver: requestDetails['recommended_by_name'] || requestDetails['recommended_by'] || 'N/A' },
                { stepNumber: 2, status: 'completed', statusLabel: 'Endorsed', date: requestDetails['endorsed_date'], approver: requestDetails['endorsed_by_name'] || requestDetails['endorsed_by'] || 'N/A' },
                { stepNumber: 3, status: 'current', statusLabel: 'For Approval', date: null, approver: requestDetails['approved_by_name'] || requestDetails['approved_by'] || 'N/A' }
            ],
            'A': [
                { stepNumber: 1, status: 'completed', statusLabel: 'Recommended', date: requestDetails['recommended_date'], approver: requestDetails['recommended_by_name'] || requestDetails['recommended_by'] || 'N/A' },
                { stepNumber: 2, status: 'completed', statusLabel: 'Endorsed', date: requestDetails['endorsed_date'], approver: requestDetails['endorsed_by_name'] || requestDetails['endorsed_by'] || 'N/A' },
                { stepNumber: 3, status: 'completed', statusLabel: 'Approved', date: requestDetails['approved_date'], approver: requestDetails['approved_by_name'] || requestDetails['approved_by'] || 'N/A' }
            ]
        };

        const result = approvalStepsMap[requestDetails['status']] || [];
        console.log('getStepper returning:', result);
        return result;
    }

    // Endorse request function
    $scope.endorseRequest = function() {
        if (!$scope.requestId || $scope.requestId === 'new') {
            bootbox.alert('Cannot endorse - request not found');
            return;
        }

        if ($scope.request.status !== 'R') {
            bootbox.alert('Request must be in Recommended status to endorse');
            return;
        }

        if ($scope.authentication.userAccount !== $scope.request.endorsed_by) {
            bootbox.alert('You are not authorized to endorse this request');
            return;
        }

        if (confirm('Are you sure you want to endorse this training request?')) {
            $scope.loading = true;

            var endorseData = {
                id: $scope.requestId,
                status: 'E',
                endorsed_date: new Date().toISOString().split('T')[0] // Current date
            };

            adminFactory.updateTrainingRequestStatus(endorseData).then(function(response) {
                if (response.data && !response.data.error) {
                    $scope.request.status = 'E';
                    $scope.request.endorsed_date = endorseData.endorsed_date;
                    bootbox.alert('Training request has been endorsed successfully');
                    
                    // If in approval mode, redirect back to training approvals
                    if ($scope.isApprovalMode && $scope.returnTo === 'approvals-training') {
                        $state.go('approvals-training');
                    } else {
                        // Reload the request to get updated data
                        $scope.loadTrainingRequestById($scope.requestId);
                    }
                } else {
                    bootbox.alert('Error endorsing request: ' + (response.data.error || 'Unknown error'));
                }
                $scope.loading = false;
            }, function(error) {
                console.error('Error endorsing request:', error);
                bootbox.alert('Error endorsing request. Please try again.');
                $scope.loading = false;
            });
        }
    };

    // Approve request function
    $scope.approveRequest = function() {
        if (!$scope.requestId || $scope.requestId === 'new') {
            bootbox.alert('Cannot approve - request not found');
            return;
        }

        if ($scope.request.status !== 'E') {
            bootbox.alert('Request must be in Endorsed status to approve');
            return;
        }

        if ($scope.authentication.userAccount !== $scope.request.approved_by) {
            bootbox.alert('You are not authorized to approve this request');
            return;
        }

        if (confirm('Are you sure you want to approve this training request?')) {
            $scope.loading = true;

            var approveData = {
                id: $scope.requestId,
                status: 'A',
                approved_date: new Date().toISOString().split('T')[0] // Current date
            };

            adminFactory.updateTrainingRequestStatus(approveData).then(function(response) {
                if (response.data && !response.data.error) {
                    $scope.request.status = 'A';
                    $scope.request.approved_date = approveData.approved_date;
                    bootbox.alert('Training request has been approved successfully');
                    
                    // If in approval mode, redirect back to training approvals
                    if ($scope.isApprovalMode && $scope.returnTo === 'approvals-training') {
                        $state.go('approvals-training');
                    } else {
                        // Reload the request to get updated data
                        $scope.loadTrainingRequestById($scope.requestId);
                    }
                } else {
                    bootbox.alert('Error approving request: ' + (response.data.error || 'Unknown error'));
                }
                $scope.loading = false;
            }, function(error) {
                console.error('Error approving request:', error);
                bootbox.alert('Error approving request. Please try again.');
                $scope.loading = false;
            });
        }
    };

    // Show revert modal
    $scope.showRevertModal = function() {
        $scope.revertReason = '';
        $('#revertModal').modal('show');
    };

    // Revert request function
    $scope.revertRequest = function() {
        if (!$scope.revertReason || $scope.revertReason.trim() === '') {
            bootbox.alert('Please provide a reason for reverting');
            return;
        }

        if (!$scope.requestId || $scope.requestId === 'new') {
            bootbox.alert('Cannot revert - request not found');
            return;
        }

        $scope.loading = true;

        var revertData = {
            id: $scope.requestId,
            userAccount: $scope.authentication.userAccount,
            revert_reason: $scope.revertReason.trim()
        };

        adminFactory.revertTrainingRequest(revertData).then(function(response) {
            if (response.data && response.data.success) {
                $scope.request.status = 'D';
                $scope.request.revert_reason = revertData.revert_reason;
                $scope.request.reverted_by = $scope.authentication.userAccount;
                $scope.request.reverted_date = new Date();
                
                // Hide the modal and cleanup
                $('#revertModal').modal('hide');
                $('.modal-backdrop').remove(); // Force remove any remaining backdrop
                $('body').removeClass('modal-open'); // Remove modal-open class from body
                
                bootbox.alert('Training request has been reverted to Draft status');
                
                // If in approval mode, redirect back to training approvals with a slight delay
                if ($scope.isApprovalMode && $scope.returnTo === 'approvals-training') {
                    $timeout(function() {
                        $state.go('approvals-training');
                    }, 100);
                } else {
                    // Reload the request to get updated data
                    $scope.loadTrainingRequestById($scope.requestId);
                }
            } else {
                bootbox.alert('Error reverting request: ' + (response.data.error || 'Unknown error'));
            }
            $scope.loading = false;
        }, function(error) {
            console.error('Error reverting request:', error);
            bootbox.alert('Error reverting request. Please try again.');
            $scope.loading = false;
        });
    };

    // Run initialization
    $scope.init();

});
