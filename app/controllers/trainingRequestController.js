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
        { code: 'S', label: 'Submitted' },
        { code: 'R', label: 'Recommended' },
        { code: 'VPA', label: 'VP Approved' },
        { code: 'X', label: 'Completed' }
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
                
                if (result.data && result.data.divisions && result.data.divisions.length > 0) {
                    // User is a department/division/section head
                    $scope.isDepartmentHead = true;
                    $scope.availableDivisions = result.data.divisions || [];
                    
                    console.log('User is Department/Division/Section Head!');
                    console.log('Available divisions:', $scope.availableDivisions);
                    
                    // Auto-select first division if only one
                    if ($scope.availableDivisions.length === 1) {
                        $scope.selection.division = $scope.availableDivisions[0];
                        $scope.selectedDivision = $scope.selection.division;
                        console.log('Auto-selected single division:', $scope.selectedDivision);
                    }
                } else {
                    // Regular user - get their division from employees list
                    $scope.isDepartmentHead = false;
                    
                    // Load employees and find current user
                    adminFactory.getEmployees().then(function(empResult) {
                        var employees = empResult.data;
                        if (Array.isArray(employees)) {
                            var currentUser = employees.find(function(emp) {
                                return emp.emp_code === empCode;
                            });
                            
                            if (currentUser) {
                                $scope.userDepartment = currentUser.dept_name || '';
                                $scope.userDivision = currentUser.di_name || currentUser.Div_name || '';
                                $scope.userDeptCode = currentUser.dept_code || '';
                                $scope.userDivCode = currentUser.div_code || '';
                                
                                // Auto-select user's division
                                $scope.selection.division = {
                                    div_code: $scope.userDivCode,
                                    Div_name: $scope.userDivision,
                                    di_name: $scope.userDivision,
                                    dept_name: $scope.userDepartment
                                };
                                $scope.selectedDivision = $scope.selection.division;
                                
                                console.log('User division info loaded:', $scope.selectedDivision);
                            }
                        }
                    }, function(error) {
                        console.error('Error loading employees:', error);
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
        
        adminFactory.getEmployeesByDivisionId(divCode, null).then(function(response) {
            if (response.data && Array.isArray(response.data)) {
                $scope.availableEmployees = response.data;
                console.log('Loaded employees:', $scope.availableEmployees.length);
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
        // Keep backward compatibility
        $scope.selectedDivision = $scope.selection.division;
    };

    // Load training requests list
    $scope.loadTrainingRequests = function() {
        $scope.loading = true;
        
        adminFactory.getTrainingRequests().then(function(response) {
            if (response.data && !response.data.error) {
                $scope.trainingRequests = response.data;
            } else {
                console.error('Error loading training requests:', response.data.error);
                alert('Failed to load training requests. Please try again.');
            }
            $scope.loading = false;
        }, function(error) {
            console.error('Error:', error);
            alert('Failed to load training requests. Please check your connection.');
            $scope.loading = false;
        });
    };

    // Initialize - Load classifications and user info
    $scope.loadClassifications();
    $scope.loadUserInfo();

    // Load single training request by ID
    $scope.loadTrainingRequestById = function(id) {
        $scope.loading = true;
        
        adminFactory.getTrainingRequestById(id).then(function(response) {
            if (response.data && !response.data.error) {
                $scope.request = response.data;
                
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
            } else {
                console.error('Error loading training request:', response.data.error);
                alert('Failed to load training request. Please try again.');
                $state.go('training-request-list');
            }
            $scope.loading = false;
        }, function(error) {
            console.error('Error:', error);
            alert('Failed to load training request. Please check your connection.');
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
                    alert('Training request deleted successfully!');
                    $scope.loadTrainingRequests();
                } else {
                    console.error('Error deleting training request:', response.data.error);
                    alert('Failed to delete training request. Please try again.');
                }
            }, function(error) {
                console.error('Error:', error);
                alert('Failed to delete training request. Please check your connection.');
            });
        }
    };

    // Refresh list
    $scope.refreshList = function() {
        $scope.loadTrainingRequests();
    };

    // Save training request (insert or update)
    $scope.saveTrainingRequest = function() {
        // Validation
        if (!$scope.request.training_course) {
            alert('Please enter the training course name.');
            return;
        }
        
        if (!$scope.request.classification) {
            alert('Please select a classification.');
            return;
        }

        $scope.loading = true;

        // Determine if we're inserting or updating
        if ($scope.requestId === 'new') {
            // Set created_by to current username
            $scope.request.created_by = authService.authentication.userAccount;
            
            // Insert new request
            adminFactory.insertTrainingRequest($scope.request).then(function(response) {
                if (response.data && response.data.success) {
                    alert('Training request created successfully!');
                    $state.go('training-request-list');
                } else {
                    console.error('Error creating training request:', response.data.error);
                    alert('Failed to create training request. Please try again.');
                }
                $scope.loading = false;
            }, function(error) {
                console.error('Error:', error);
                alert('Failed to create training request. Please check your connection.');
                $scope.loading = false;
            });
        } else {
            // Update existing request
            $scope.request.id = $scope.requestId;
            
            adminFactory.updateTrainingRequest($scope.request).then(function(response) {
                if (response.data && response.data.success) {
                    alert('Training request updated successfully!');
                    $state.go('training-request-list');
                } else {
                    console.error('Error updating training request:', response.data.error);
                    alert('Failed to update training request. Please try again.');
                }
                $scope.loading = false;
            }, function(error) {
                console.error('Error:', error);
                alert('Failed to update training request. Please check your connection.');
                $scope.loading = false;
            });
        }
    };

    // Cancel and go back to list
    $scope.cancelRequest = function() {
        if (confirm('Are you sure you want to cancel? Any unsaved changes will be lost.')) {
            $state.go('training-request-list');
        }
    };

    // Print form function
    $scope.printForm = function() {
        var printWindow = window.open('', '', 'width=900,height=700');
        
        // Helper function to format date
        function formatDate(date) {
            if (!date) return '';
            var d = new Date(date);
            return d.toLocaleDateString();
        }
        
        // Build the print HTML
        var printHtml = '<html><head><style>' +
            '@page { size: letter; margin: 0.4in; }' +
            'body { font-family: Calibri, sans-serif; font-size: 10pt; margin: 0; padding: 0; }' +
            'table { width: 100%; border-collapse: collapse; margin-bottom: 3px; }' +
            'td { padding: 1px 3px; vertical-align: top; }' +
            '.header { text-align: center; margin-bottom: 10px; }' +
            '.header img { height: 40px; }' +
            '.header h3 { margin: 1px 0; font-size: 12pt; font-weight: bold; }' +
            '.header h4 { margin: 1px 0; font-size: 10pt; font-weight: normal; }' +
            '.label { font-weight: bold; font-size: 10pt; display: inline-block; margin-right: 3px; }' +
            '.underline { border-bottom: 1px solid #000; display: inline-block; min-width: 150px; padding: 0 2px; font-size: 10pt; }' +
            '.field-row { margin-bottom: 5px; }' +
            '.checkbox { font-size: 12pt; margin-right: 2px; }' +
            '.thick-line { border: none; border-top: 2px solid #000; margin: 6px 0; }' +
            '.participants-table { border: 1px solid #000; margin: 3px 0; border-collapse: collapse; }' +
            '.participants-table td { border: 1px solid #000; padding: 4px 3px; font-size: 10pt; }' +
            '.approval-section { margin-top: 10px; padding-top: 5px; }' +
            '.approval-table td { text-align: center; padding: 5px 3px; font-size: 10pt; }' +
            '.signature-line { border-bottom: 1px solid #000; margin: 20px 8px 3px 8px; min-height: 18px; }' +
            '.requirements-section { border-top: 2px solid #000; padding-top: 8px; margin-top: 10px; }' +
            '.footer { text-align: right; font-size: 8pt; margin-top: 10px; }' +
            '.cost-label { font-weight: normal; font-size: 10pt; font-style: italic; }' +
            '</style></head><body>';
        
        // Header
        printHtml += '<div class="header">';
        printHtml += '<img src="contents/images/aspac-logo.png" alt="Logo" onerror="this.style.display=\'none\'">';
        printHtml += '<h3>SUPERHAWK LOGISTICS, INC.</h3>';
        printHtml += '<h4>HR & ADMIN DIVISION</h4>';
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
        printHtml += '<td width="40%"><span class="label">Type of Training:</span> <span class="checkbox">' + inHouseChecked + '</span> In-house <span class="checkbox">' + outsourcedChecked + '</span> Outsourced</td>';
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
        
        // Date of Training and Venue
        printHtml += '<table><tr>';
        printHtml += '<td width="50%"><span class="label">Date of Training:</span> from: <span class="underline" style="min-width:80px;">' + formatDate($scope.request.date_from) + '</span> to: <span class="underline" style="min-width:80px;">' + formatDate($scope.request.date_to) + '</span></td>';
        printHtml += '<td width="50%"><span class="label">Venue:</span> <span class="underline" style="min-width:280px;">' + ($scope.request.venue || '') + '</span></td>';
        printHtml += '</tr></table>';
        
        // Cost section
        printHtml += '<table style="margin-top:5px;"><tr>';
        printHtml += '<td width="100%"><span class="label">Cost:</span> <span class="cost-label" style="margin-left:15px;">Registration Fee:</span> ₱ <span class="underline" style="min-width:80px;">' + ($scope.request.reg_fee || '0.00') + '</span></td>';
        printHtml += '</tr></table>';
        
        printHtml += '<table><tr>';
        printHtml += '<td width="33%"><span class="cost-label" style="margin-left:50px;">Transportation:</span> <span class="underline" style="min-width:80px;">' + ($scope.request.transportation || '0.00') + '</span></td>';
        printHtml += '<td width="33%"><span class="label">Time:</span> <span class="underline" style="min-width:100px;">' + ($scope.request.training_time || '') + '</span></td>';
        printHtml += '<td width="34%"></td>';
        printHtml += '</tr></table>';
        
        printHtml += '<table><tr>';
        printHtml += '<td width="33%"><span class="cost-label" style="margin-left:50px;">Food per diem:</span> <span class="underline" style="min-width:80px;">' + ($scope.request.food || '0.00') + '</span></td>';
        printHtml += '<td width="67%"><span class="label">Payable to:</span> <span class="underline" style="min-width:300px;">' + ($scope.request.payable_to || '') + '</span></td>';
        printHtml += '</tr></table>';
        
        printHtml += '<table><tr>';
        printHtml += '<td width="33%"><span class="cost-label" style="margin-left:50px;">Total:</span> ₱ <span class="underline" style="min-width:80px;"></span></td>';
        printHtml += '<td width="67%"><span class="label">Bank Account No.:</span> <span class="underline" style="min-width:300px;">' + ($scope.request.bank_account_no || '') + '</span></td>';
        printHtml += '</tr></table>';
        
        // Recommended Participants
        printHtml += '<div style="margin-top:8px;"><span class="label">Recommended Participants:</span></div>';
        printHtml += '<table class="participants-table" style="margin-top:3px;">';
        printHtml += '<tr><td width="5%" style="text-align:center; padding: 3px;"></td><td width="55%" style="text-align:center; padding: 3px;"><strong>Name</strong></td><td width="40%" style="text-align:center; padding: 3px;"><strong>Position</strong></td></tr>';
        
        var participants = ($scope.request.participants || '').split('\n');
        for (var i = 1; i <= 5; i++) {
            printHtml += '<tr>';
            printHtml += '<td style="text-align:center; padding: 4px 3px;">' + i + '.</td>';
            printHtml += '<td style="padding: 4px 3px;">' + (participants[i-1] || '') + '</td>';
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
        printHtml += '<div style="margin-bottom:8px;"><strong style="font-size: 10pt;">APPROVAL:</strong></div>';
        printHtml += '<table class="approval-table">';
        printHtml += '<tr>';
        printHtml += '<td width="33%"><strong>RECOMMENDED BY:</strong></td>';
        printHtml += '<td width="33%"><strong>ENDORSED BY:</strong></td>';
        printHtml += '<td width="33%"><strong>APPROVED BY:</strong></td>';
        printHtml += '</tr>';
        printHtml += '<tr>';
        printHtml += '<td><div class="signature-line">' + ($scope.request.recommended_by || '') + '</div><div style="font-size:9pt; margin-top:3px;">Signature over Printed Name</div></td>';
        printHtml += '<td><div class="signature-line">' + ($scope.request.endorsed_by || '') + '</div><div style="font-size:9pt; margin-top:3px;">VP-Finance & Admin</div></td>';
        printHtml += '<td><div class="signature-line">' + ($scope.request.approved_by || '') + '</div><div style="font-size:9pt; margin-top:3px;">President</div></td>';
        printHtml += '</tr></table>';
        printHtml += '</div>';
        
        // Requirements section with top border
        printHtml += '<div class="requirements-section">';
        printHtml += '<div style="margin-bottom:6px;"><strong style="font-size: 10pt;">REQUIREMENTS:</strong></div>';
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
        
        printHtml += '<div class="footer">Form No. HRA-SLI-014 (Rev 0, Effective 10 July 2024)</div>';
        
        printHtml += '</body></html>';
        
        printWindow.document.write(printHtml);
        printWindow.document.close();
        printWindow.focus();
        printWindow.print();
        printWindow.close();
    };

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
                $scope.loadTrainingRequestById($scope.requestId);
            } else {
                // New request - initialize with defaults
                $scope.isEditMode = false;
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

    // Open participants modal
    $scope.openParticipantsModal = function() {
        console.log('Opening participants modal...');
        console.log('isDepartmentHead:', $scope.isDepartmentHead);
        console.log('selection.division:', $scope.selection.division);
        
        // Check if division is selected
        if ($scope.isDepartmentHead && !$scope.selection.division) {
            alert('Please select a division first.');
            return;
        }
        
        // Load employees for selected division
        var divCode = $scope.selection.division ? ($scope.selection.division.id || $scope.selection.division.div_id || $scope.selection.division.div_code) : $scope.userDivCode;
        console.log('Using division code:', divCode);
        
        if (!divCode) {
            alert('Unable to determine division. Please try again.');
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

    // Run initialization
    $scope.init();

});
