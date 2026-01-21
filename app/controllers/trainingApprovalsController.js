// Training Approvals Controller
app.controller('trainingApprovalsController', ['$scope', '$http', '$state', '$stateParams', 'adminFactory', 'authService',
    function($scope, $http, $state, $stateParams, adminFactory, authService) {
    
    console.log('Training Approvals Controller loaded successfully!');
    
    // Initialize current user
    $scope.currentUserId = authService.authentication.userAccount;
    $scope.userType = authService.authentication.userType;
    
    // Check if user is HR/HR staff from authentication
    $scope.isHRUser = authService.authentication.isHr;
    
    // Initialize - will determine which tab to show based on what approvals user has
    $scope.masterTrainingPlans = [];
    $scope.trainingPlans = [];
    $scope.enrollments = [];
    $scope.trainingRequests = [];
    $scope.accountabilities = [];
    
    // Counts for badges
    $scope.masterPlanCount = 0;
    $scope.trainingPlanCount = 0;
    $scope.enrollmentCount = 0;
    $scope.trainingRequestCount = 0;
    $scope.accountabilityCount = 0;
    
    // Default to Training Plan tab, will switch to Master Plan if user has those approvals
    $scope.activeTab = 'trainingPlan';
    
    // Filter models
    $scope.masterPlanStatusFilter = ''; // Default to All Status (empty string shows all)
    $scope.trainingPlanStatusFilter = ''; // Default to All Status
    $scope.enrollmentStatusFilter = 'P'; // Default to Pending
    $scope.trainingRequestStatusFilter = ''; // Default to All Status
    $scope.accountabilityStatusFilter = ''; // Default to All Status (FA or FR)
    
    // Set active tab function
    $scope.setActiveTab = function(tab, $event) {
        console.log('Switching to tab:', tab);
        
        // Prevent default navigation
        if ($event) {
            $event.preventDefault();
            $event.stopPropagation();
        }
        
        $scope.activeTab = tab;
        
        // Load data for the selected tab if not already loaded
        if (tab === 'masterPlan' && $scope.masterTrainingPlans.length === 0) {
            console.log('Loading master training plans...');
            $scope.loadMasterTrainingPlans();
        } else if (tab === 'trainingPlan' && $scope.trainingPlans.length === 0) {
            console.log('Loading training plans...');
            $scope.loadTrainingPlans();
        } else if (tab === 'enrollment' && $scope.enrollments.length === 0) {
            console.log('Loading enrollments...');
            $scope.loadEnrollments();
        } else if (tab === 'trainingRequest' && $scope.trainingRequests.length === 0) {
            console.log('Loading training requests...');
            $scope.loadTrainingRequests();
        } else if (tab === 'accountability' && $scope.accountabilities.length === 0) {
            console.log('Loading accountabilities...');
            $scope.loadAccountabilities();
        }
    };
    
    // Load Master Training Plans
    $scope.loadMasterTrainingPlans = function() {
        console.log('Fetching master training plans from API...');
        console.log('Current User ID:', $scope.currentUserId);
        
        // Master Training Plan uses the same training_plan table
        adminFactory.getTrainingPlansForApproval($scope.currentUserId)
            .then(function(response) {
                console.log('API Response:', response.data);
                
                if (response.data && response.data.status === 'success') {
                    $scope.masterTrainingPlans = response.data.data || [];
                    
                    // Convert date strings to Date objects
                    $scope.masterTrainingPlans.forEach(function(plan) {
                        if (plan.created_at) {
                            plan.created_at = new Date(plan.created_at);
                        }
                        if (plan.updated_at) {
                            plan.updated_at = new Date(plan.updated_at);
                        }
                    });
                    
                    console.log('Raw plans from API:', $scope.masterTrainingPlans);
                    console.log('Number of plans:', $scope.masterTrainingPlans.length);
                    
                    // Count all plans returned by API (already filtered by approver on backend)
                    $scope.masterPlanCount = $scope.masterTrainingPlans.length;
                    
                    console.log('Master training plans loaded:', $scope.masterTrainingPlans.length, 'total,', $scope.masterPlanCount, 'pending approval');
                    
                    // Set active tab to masterPlan if user has master plan approvals
                    if ($scope.masterPlanCount > 0) {
                        $scope.activeTab = 'masterPlan';
                    }
                    
                    // Trigger digest cycle to update view
                    if (!$scope.$$phase) {
                        $scope.$apply();
                    }
                } else {
                    $scope.masterTrainingPlans = [];
                    $scope.masterPlanCount = 0;
                    console.log('No master training plans returned from API or invalid response');
                }
            })
            .catch(function(error) {
                console.error('Error loading master training plans:', error);
                $scope.masterTrainingPlans = [];
                $scope.masterPlanCount = 0;
                bootbox.alert('Error loading master training plans. Please try again.');
            });
    };
    
    // Load Training Plans - Division Training Plans for Department Head Approval
    $scope.loadTrainingPlans = function() {
        console.log('Fetching training plan divisions for approval from API...');
        console.log('Current User ID:', $scope.currentUserId);
        
        adminFactory.getTrainingPlanDivForApproval($scope.currentUserId)
            .then(function(response) {
                console.log('API Response:', response.data);
                
                if (response.data && response.data.status === 'success') {
                    $scope.trainingPlans = response.data.data || [];
                    
                    // Convert date strings to Date objects
                    $scope.trainingPlans.forEach(function(plan) {
                        if (plan.created_at) {
                            plan.created_at = new Date(plan.created_at);
                        }
                        if (plan.updated_at) {
                            plan.updated_at = new Date(plan.updated_at);
                        }
                        if (plan.submitted_at) {
                            plan.submitted_at = new Date(plan.submitted_at);
                        }
                        if (plan.dept_approved_date) {
                            plan.dept_approved_date = new Date(plan.dept_approved_date);
                        }
                    });
                    
                    // Count plans pending approval (status='S')
                    $scope.trainingPlanCount = $scope.trainingPlans.filter(function(plan) {
                        return plan.status === 'S';
                    }).length;
                    
                    console.log('Training plan divisions loaded:', $scope.trainingPlans.length, 'total,', $scope.trainingPlanCount, 'pending approval');
                    
                    // Trigger digest cycle to update view
                    if (!$scope.$$phase) {
                        $scope.$apply();
                    }
                } else {
                    $scope.trainingPlans = [];
                    $scope.trainingPlanCount = 0;
                    console.log('No training plan divisions returned from API or invalid response');
                }
            })
            .catch(function(error) {
                console.error('Error loading training plan divisions:', error);
                $scope.trainingPlans = [];
                $scope.trainingPlanCount = 0;
                bootbox.alert('Error loading training plan divisions. Please try again.');
            });
    };
    
    // Load Training Enrollments
    $scope.loadEnrollments = function() {
        console.log('Fetching training enrollments from API...');
        
        // For now, use empty array until API is ready
        // TODO: Uncomment when API is ready
        /*
        $http.post(API_BASE_URL + 'getTrainingEnrollmentsForApproval', {})
            .then(function(response) {
                if (response.data && response.data.status === 'success') {
                    $scope.enrollments = response.data.data || [];
                    // Count enrollments pending approval
                    $scope.enrollmentCount = $scope.enrollments.filter(function(enrollment) {
                        return enrollment.status === 'P';
                    }).length;
                } else {
                    $scope.enrollments = [];
                    $scope.enrollmentCount = 0;
                }
            })
            .catch(function(error) {
                console.error('Error loading enrollments:', error);
                $scope.enrollments = [];
                $scope.enrollmentCount = 0;
                bootbox.alert('Error loading training enrollments. Please try again.');
            });
        */
        
        // Temporary: Set empty array
        $scope.enrollments = [];
        $scope.enrollmentCount = 0;
        console.log('Training enrollments loaded (empty for now - API not implemented)');
    };

    // Load Training Requests for Approval
    $scope.loadTrainingRequests = function() {
        console.log('Fetching training requests for approval from API...');
        
        adminFactory.getTrainingRequestsForApproval($scope.currentUserId)
            .then(function(response) {
                if (response.data && Array.isArray(response.data)) {
                    $scope.trainingRequests = response.data;
                    // Count based on user's role - requests where user is the current approver
                    $scope.trainingRequestCount = $scope.trainingRequests.filter(function(request) {
                        return ((request.status === 'R' && request.endorsed_by === $scope.currentUserId) ||
                                (request.status === 'E' && request.approved_by === $scope.currentUserId));
                    }).length;
                    
                    console.log('Training requests loaded:', $scope.trainingRequests.length, 'total,', $scope.trainingRequestCount, 'pending approval');
                } else {
                    $scope.trainingRequests = [];
                    $scope.trainingRequestCount = 0;
                    console.log('No training requests returned from API or invalid response');
                }
            })
            .catch(function(error) {
                console.error('Error loading training requests:', error);
                $scope.trainingRequests = [];
                $scope.trainingRequestCount = 0;
                bootbox.alert('Error loading training requests. Please try again.');
            });
    };

    // Filter function for training requests by status
    $scope.filterTrainingRequestsByStatus = function(request) {
        if (!$scope.trainingRequestStatusFilter) {
            return true; // Show all if no filter selected
        }
        return request.status === $scope.trainingRequestStatusFilter;
    };

    // Training Request Approval Functions
    
    // View Training Request
    $scope.viewTrainingRequest = function(requestId, approvalMode) {
        var params = { requestId: requestId };
        if (approvalMode) {
            params.approvalMode = 'true';  // Use string instead of boolean
            params.returnTo = 'approvals-training';  // Correct state name
        }
        console.log('Navigating with params:', params);
        $state.go('training-request-form', params);
    };

    // Approve Training Request (handles both endorse and approve)
    $scope.approveTrainingRequestAction = function(requestId, action) {
        var actionText = action === 'endorse' ? 'endorse' : 'approve';
        var actionTitle = action === 'endorse' ? 'Endorse' : 'Approve';
        
        bootbox.confirm({
            title: '<i class="fa fa-check-circle"></i> ' + actionTitle + ' Training Request',
            message: '<p>Are you sure you want to ' + actionText + ' this training request?</p>',
            buttons: {
                confirm: {
                    label: '<i class="fa fa-check"></i> Yes, ' + actionTitle,
                    className: action === 'endorse' ? 'btn-success' : 'btn-primary'
                },
                cancel: {
                    label: '<i class="fa fa-times"></i> Cancel',
                    className: 'btn-default'
                }
            },
            callback: function(result) {
                if (result) {
                    var requestData = {
                        id: requestId,
                        userAccount: $scope.currentUserId,
                        action: action
                    };
                    
                    adminFactory.approveTrainingRequest(requestData)
                        .then(function(response) {
                            if (response.data && response.data.success) {
                                bootbox.alert({
                                    title: '<i class="fa fa-check-circle text-success"></i> Success',
                                    message: '<p>' + response.data.message + '</p>',
                                    callback: function() {
                                        // Reload training requests
                                        $scope.loadTrainingRequests();
                                    }
                                });
                            } else {
                                bootbox.alert({
                                    title: '<i class="fa fa-exclamation-triangle text-danger"></i> Error',
                                    message: '<p>' + (response.data.error || 'Failed to ' + actionText + ' training request.') + '</p>'
                                });
                            }
                        })
                        .catch(function(error) {
                            console.error('Error ' + actionText + 'ing training request:', error);
                            bootbox.alert({
                                title: '<i class="fa fa-exclamation-triangle text-danger"></i> Error',
                                message: '<p>An error occurred while ' + actionText + 'ing the training request. Please try again.</p>'
                            });
                        });
                }
            }
        });
    };

    // Show Revert Training Request Modal
    $scope.selectedTrainingRequestId = null;
    $scope.revertTrainingRequestReason = '';
    
    $scope.showRevertTrainingRequestModal = function(requestId) {
        $scope.selectedTrainingRequestId = requestId;
        $scope.revertTrainingRequestReason = '';
        $('#revertTrainingRequestModal').modal('show');
    };

    // Confirm Revert Training Request
    $scope.confirmRevertTrainingRequest = function() {
        if (!$scope.revertTrainingRequestReason || $scope.revertTrainingRequestReason.trim() === '') {
            bootbox.alert('Please provide a reason for reverting this training request.');
            return;
        }

        var requestData = {
            id: $scope.selectedTrainingRequestId,
            userAccount: $scope.currentUserId,
            revert_reason: $scope.revertTrainingRequestReason.trim()
        };

        adminFactory.revertTrainingRequest(requestData)
            .then(function(response) {
                if (response.data && response.data.success) {
                    $('#revertTrainingRequestModal').modal('hide');
                    bootbox.alert({
                        title: '<i class="fa fa-check-circle text-success"></i> Success',
                        message: '<p>' + response.data.message + '</p>',
                        callback: function() {
                            // Reload training requests
                            $scope.loadTrainingRequests();
                        }
                    });
                } else {
                    bootbox.alert({
                        title: '<i class="fa fa-exclamation-triangle text-danger"></i> Error',
                        message: '<p>' + (response.data.error || 'Failed to revert training request.') + '</p>'
                    });
                }
            })
            .catch(function(error) {
                console.error('Error reverting training request:', error);
                bootbox.alert({
                    title: '<i class="fa fa-exclamation-triangle text-danger"></i> Error',
                    message: '<p>An error occurred while reverting the training request. Please try again.</p>'
                });
            });
    };
    
    // View Master Training Plan
    $scope.viewMasterPlan = function(planId) {
        $state.go('master-training-plan-view', { planId: planId });
    };
    
    // Approve Master Training Plan
    $scope.approveMasterPlan = function(planId) {
        bootbox.confirm({
            title: '<i class="fa fa-check-circle"></i> Approve Training Plan',
            message: '<p>Are you sure you want to approve this Master Training Plan?</p><p>This will allow departments to create their division training plans.</p>',
            buttons: {
                confirm: {
                    label: '<i class="fa fa-check"></i> Yes, Approve',
                    className: 'btn-success'
                },
                cancel: {
                    label: '<i class="fa fa-times"></i> Cancel',
                    className: 'btn-default'
                }
            },
            callback: function(result) {
                if (result) {
                    adminFactory.approveTrainingPlan(planId, $scope.currentUserId)
                        .then(function(response) {
                            if (response.data && response.data.status === 'success') {
                                bootbox.alert({
                                    message: '<div style="text-align: center;"><i class="fa fa-check-circle" style="color: green; font-size: 48px;"></i><br><br><h4 style="color: green; margin: 15px 0;">Success!</h4><p style="font-size: 16px;">Master Training Plan approved successfully!</p></div>',
                                    callback: function() {
                                        $scope.loadMasterTrainingPlans(); // Reload data
                                    }
                                });
                            } else {
                                bootbox.alert({
                                    message: '<div style="text-align: center;"><i class="fa fa-exclamation-triangle" style="color: red; font-size: 48px;"></i><br><br><h4 style="color: red; margin: 15px 0;">Error</h4><p style="font-size: 16px;">' + (response.data.message || 'Failed to approve Master Training Plan.') + '</p></div>'
                                });
                            }
                        })
                        .catch(function(error) {
                            console.error('Error approving master training plan:', error);
                            bootbox.alert({
                                message: '<div style="text-align: center;"><i class="fa fa-exclamation-triangle" style="color: red; font-size: 48px;"></i><br><br><h4 style="color: red; margin: 15px 0;">Error</h4><p style="font-size: 16px;">Error approving Master Training Plan. Please try again.</p></div>'
                            });
                        });
                }
            }
        });
    };
    
    // Reject Master Training Plan
    $scope.rejectMasterPlan = function(planId) {
        bootbox.prompt({
            title: '<i class="fa fa-times-circle"></i> Reject Training Plan',
            message: '<p>Please provide a reason for rejecting this Master Training Plan:</p>',
            inputType: 'textarea',
            buttons: {
                confirm: {
                    label: '<i class="fa fa-times"></i> Reject',
                    className: 'btn-danger'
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
                            title: '<i class="fa fa-exclamation-triangle" style="color: orange;"></i> Required',
                            message: 'Please provide a reason for rejection.'
                        });
                        return false;
                    }
                    
                    adminFactory.rejectTrainingPlan(planId, reason)
                        .then(function(response) {
                            if (response.data && response.data.status === 'success') {
                                bootbox.alert({
                                    message: '<div style="text-align: center;"><i class="fa fa-times-circle" style="color: #d9534f; font-size: 48px;"></i><br><br><h4 style="color: #d9534f; margin: 15px 0;">Rejected</h4><p style="font-size: 16px;">Master Training Plan has been rejected.</p></div>',
                                    callback: function() {
                                        $scope.loadMasterTrainingPlans(); // Reload data
                                    }
                                });
                            } else {
                                bootbox.alert({
                                    message: '<div style="text-align: center;"><i class="fa fa-exclamation-triangle" style="color: red; font-size: 48px;"></i><br><br><h4 style="color: red; margin: 15px 0;">Error</h4><p style="font-size: 16px;">' + (response.data.message || 'Failed to reject Master Training Plan.') + '</p></div>'
                                });
                            }
                        })
                        .catch(function(error) {
                            console.error('Error rejecting master training plan:', error);
                            bootbox.alert({
                                message: '<div style="text-align: center;"><i class="fa fa-exclamation-triangle" style="color: red; font-size: 48px;"></i><br><br><h4 style="color: red; margin: 15px 0;">Error</h4><p style="font-size: 16px;">Error rejecting Master Training Plan. Please try again.</p></div>'
                            });
                        });
                }
            }
        });
    };
    
    // Approve Training Plan Division (Department Head Approval)
    // Changes status from S (Submitted) to A (Approved)
    $scope.approveTrainingPlan = function(planDivId, plan) {
        var divisionName = plan ? plan.div_name : 'this division';
        var departmentName = plan ? plan.dept_name : 'this department';
        
        bootbox.confirm({
            message: '<i class="fa fa-question-circle" style="font-size: 24px; color: #5cb85c;"></i><br><br>' +
                     'Are you sure you want to <strong>approve</strong> the training plan for <strong>' + divisionName + '</strong>?<br><br>' +
                     '<small>Department: ' + departmentName + '</small>',
            buttons: {
                confirm: {
                    label: '<i class="fa fa-check"></i> Yes, Approve',
                    className: 'btn-success'
                },
                cancel: {
                    label: '<i class="fa fa-times"></i> Cancel',
                    className: 'btn-default'
                }
            },
            callback: function(result) {
                if (result) {
                    adminFactory.approveTrainingPlanDiv(planDivId, $scope.currentUserId)
                    .then(function(response) {
                        if (response.data && response.data.status === 'success') {
                            bootbox.alert({
                                message: '<i class="fa fa-check-circle" style="font-size: 24px; color: #5cb85c;"></i><br><br>Training Plan approved successfully!',
                                className: 'success-alert'
                            });
                            $scope.loadTrainingPlans();
                        } else {
                            bootbox.alert('Error approving Training Plan: ' + (response.data.message || 'Unknown error'));
                        }
                    })
                    .catch(function(error) {
                        console.error('Error:', error);
                        bootbox.alert('Error approving Training Plan. Please try again.');
                    });
                }
            }
        });
    };
    
    // Reject Training Plan Division (Department Head Rejection)
    // Changes status from S (Submitted) to R (Rejected)
    $scope.rejectTrainingPlan = function(planDivId, plan) {
        var divisionName = plan ? plan.div_name : 'this division';
        
        bootbox.prompt({
            title: '<i class="fa fa-exclamation-triangle" style="color: #d9534f;"></i> Reject Training Plan for ' + divisionName,
            message: 'Please provide a reason for rejection:',
            inputType: 'textarea',
            buttons: {
                confirm: {
                    label: '<i class="fa fa-times"></i> Reject',
                    className: 'btn-danger'
                },
                cancel: {
                    label: '<i class="fa fa-ban"></i> Cancel',
                    className: 'btn-default'
                }
            },
            callback: function(reason) {
                if (reason !== null && reason.trim() !== '') {
                    adminFactory.revertTrainingPlanDiv(planDivId, $scope.currentUserId, reason)
                    .then(function(response) {
                        if (response.data && response.data.status === 'success') {
                            bootbox.alert({
                                message: '<i class="fa fa-check-circle" style="font-size: 24px; color: #5cb85c;"></i><br><br>Training Plan rejected successfully!',
                                className: 'success-alert'
                            });
                            $scope.loadTrainingPlans();
                        } else {
                            bootbox.alert('Error rejecting Training Plan: ' + (response.data.message || 'Unknown error'));
                        }
                    })
                    .catch(function(error) {
                        console.error('Error:', error);
                        bootbox.alert('Error rejecting Training Plan. Please try again.');
                    });
                } else if (reason !== null) {
                    bootbox.alert('Please provide a reason for rejection.');
                }
            }
        });
    };
    
    // Cancel Training Plan
    $scope.cancelTrainingPlan = function(planId) {
        bootbox.prompt({
            title: '<i class="fa fa-ban" style="color: #f0ad4e;"></i> Cancel Training Plan',
            message: 'Please provide a reason for cancellation:',
            inputType: 'textarea',
            buttons: {
                confirm: {
                    label: '<i class="fa fa-ban"></i> Cancel Plan',
                    className: 'btn-warning'
                },
                cancel: {
                    label: '<i class="fa fa-times"></i> Close',
                    className: 'btn-default'
                }
            },
            callback: function(reason) {
                if (reason !== null && reason.trim() !== '') {
                    adminFactory.cancelTrainingPlan(planId)
                    .then(function(response) {
                        if (response.data && response.data.status === 'success') {
                            bootbox.alert({
                                message: '<i class="fa fa-check-circle" style="font-size: 24px; color: #5cb85c;"></i><br><br>Training Plan cancelled successfully!',
                                className: 'success-alert'
                            });
                            $scope.loadTrainingPlans();
                        } else {
                            bootbox.alert('Error cancelling Training Plan: ' + (response.data.message || 'Unknown error'));
                        }
                    })
                    .catch(function(error) {
                        console.error('Error:', error);
                        bootbox.alert('Error cancelling Training Plan. Please try again.');
                    });
                } else if (reason !== null) {
                    bootbox.alert('Please provide a reason for cancellation.');
                }
            }
        });
    };
    
    // Helper: Get current user's approver role
    $scope.getCurrentApproverRole = function() {
        // TODO: Get from user session/context
        // This should check which approver role the current user has
        // For now, return generic message
        return 'Approver';
    };
    
    // Helper: Check if current user can approve at this level
    $scope.canApproveAtCurrentLevel = function(plan) {
        if (!plan) return false;
        
        // TODO: Implement proper authorization check based on:
        // 1. Current user's role
        // 2. Plan's current status
        // 3. Which approvers have already approved
        
        var status = plan.status;
        var userRole = $scope.getCurrentApproverRole(); // Get from session
        
        // Simple check for now
        switch(status) {
            case 'FR': // For Review - needs reviewer
                return true; // TODO: Check if user is reviewer
            case 'FN': // For Notation - needs noter
                return true; // TODO: Check if user is noter
            case 'FVP': // For VP Approval - needs VP
                return true; // TODO: Check if user is VP
            case 'FAP': // For All Approvers - needs ASPAC, Alkhemy, or Superhawk
                return true; // TODO: Check if user is one of these approvers
            default:
                return false;
        }
    };
    
    // Helper: Get approval progress for FAP status
    $scope.getApprovalProgress = function(plan) {
        if (!plan || plan.status !== 'FAP') return '';
        
        var approved = [];
        if (plan.aspac_approved_date) approved.push('ASPAC');
        if (plan.alkhemy_approved_date) approved.push('Alkhemy');
        if (plan.superhawk_approved_date) approved.push('Superhawk');
        
        if (approved.length === 0) return 'Pending all approvers';
        if (approved.length === 3) return 'All approved';
        
        return 'Approved by: ' + approved.join(', ');
    };
    
    // Approve Training Enrollment
    $scope.approveEnrollment = function(enrollmentId) {
        bootbox.confirm('Are you sure you want to approve this training enrollment?', function(result) {
            if (result) {
                $http.post(API_BASE_URL + 'approveTrainingEnrollment', { enrollmentId: enrollmentId })
                    .then(function(response) {
                        if (response.data && response.data.status === 'success') {
                            bootbox.alert('Training Enrollment approved successfully!');
                            $scope.loadEnrollments();
                        } else {
                            bootbox.alert('Error approving Training Enrollment.');
                        }
                    })
                    .catch(function(error) {
                        console.error('Error:', error);
                        bootbox.alert('Error approving Training Enrollment. Please try again.');
                    });
            }
        });
    };
    
    // Reject Training Enrollment
    $scope.rejectEnrollment = function(enrollmentId) {
        bootbox.prompt('Please provide a reason for rejection:', function(reason) {
            if (reason !== null && reason.trim() !== '') {
                $http.post(API_BASE_URL + 'rejectTrainingEnrollment', { 
                    enrollmentId: enrollmentId,
                    reason: reason
                })
                .then(function(response) {
                    if (response.data && response.data.status === 'success') {
                        bootbox.alert('Training Enrollment rejected successfully!');
                        $scope.loadEnrollments();
                    } else {
                        bootbox.alert('Error rejecting Training Enrollment.');
                    }
                })
                .catch(function(error) {
                    console.error('Error:', error);
                    bootbox.alert('Error rejecting Training Enrollment. Please try again.');
                });
            }
        });
    };
    
    // View functions
    $scope.viewTrainingPlan = function(planDivId) {
        console.log('Navigating to training plan view with planDivId:', planDivId);
        $state.go('training-plan-view', { planDivId: planDivId });
    };
    
    $scope.viewEnrollment = function(enrollmentId) {
        bootbox.alert('View Enrollment functionality coming soon...');
        // TODO: Implement view enrollment
    };
    
    // Status helper functions
    $scope.getStatusClass = function(status) {
        switch(status) {
            case 'D': return 'label-default'; // Draft (gray)
            case 'Draft': return 'label-default';
            case 'S': return 'label-warning'; // Submitted (orange)
            case 'A': return 'label-success'; // Approved (green)
            case 'R': return 'label-danger'; // Rejected (red)
            case 'FR': return 'label-warning'; // For Review (orange)
            case 'For Review': return 'label-warning';
            case 'FN': return 'label-info'; // For Notation (blue)
            case 'FVP': return 'label-primary'; // For VP Approval (dark blue)
            case 'FAP': return 'label-warning'; // For All Approvers (orange)
            case 'X': return 'label-success'; // Completed (green)
            case 'C': return 'label-default'; // Cancelled (gray)
            case 'P': return 'label-warning'; // Pending (orange)
            case 'FA': return 'label-warning'; // For Approval (orange)
            default: return 'label-info';
        }
    };
    
    $scope.getStatusDisplayText = function(status) {
        switch(status) {
            case 'D': return 'Draft';
            case 'Draft': return 'Draft';
            case 'S': return 'Submitted';
            case 'A': return 'Approved';
            case 'R': return 'Rejected';
            case 'FR': return 'For Review';
            case 'For Review': return 'For Review';
            case 'FN': return 'For Notation';
            case 'FVP': return 'For VP Approval';
            case 'FAP': return 'For Approval';
            case 'X': return 'Completed';
            case 'FA': return 'For Approval';
            case 'C': return 'Cancelled';
            case 'P': return 'Pending';
            default: return status;
        }
    };
    
    // Load Accountabilities for Approval (FA or FR status where user is approver)
    $scope.loadAccountabilities = function() {
        console.log('Fetching accountabilities for approval...');
        console.log('Current User ID:', $scope.currentUserId);
        
        var params = {
            emp_code: $scope.currentUserId
        };
        
        adminFactory.getAccountabilityForApproval(params)
            .then(function(response) {
                console.log('Accountabilities API Response:', response.data);
                
                if (response.data && !response.data.error) {
                    $scope.accountabilities = response.data || [];
                    
                    // Convert date strings to Date objects
                    $scope.accountabilities.forEach(function(accountability) {
                        if (accountability.dr_created_at) {
                            accountability.dr_created_at = new Date(accountability.dr_created_at);
                        }
                        if (accountability.training_date) {
                            accountability.training_date = new Date(accountability.training_date);
                        }
                    });
                    
                    console.log('Accountabilities loaded:', $scope.accountabilities.length);
                    
                    // Count total accountabilities
                    $scope.accountabilityCount = $scope.accountabilities.length;
                    
                } else {
                    console.error('Error loading accountabilities:', response.data ? response.data.error : 'Unknown error');
                    $scope.accountabilities = [];
                    $scope.accountabilityCount = 0;
                }
                
                // Trigger digest cycle
                if (!$scope.$$phase) {
                    $scope.$apply();
                }
            })
            .catch(function(error) {
                console.error('Error loading accountabilities:', error);
                $scope.accountabilities = [];
                $scope.accountabilityCount = 0;
            });
    };
    
    // Filter accountabilities by status
    $scope.filterAccountabilityByStatus = function(accountability) {
        if (!$scope.accountabilityStatusFilter) {
            return true; // Show all if no filter selected
        }
        return accountability.dr_status === $scope.accountabilityStatusFilter;
    };
    
    // View accountability details
    $scope.viewAccountability = function(accountabilityId) {
        console.log('Viewing accountability:', accountabilityId);
        $state.go('accountability-plan-form', { 
            accountabilityId: accountabilityId,
            mode: 'review',
            fromApprovals: true 
        });
    };
    
    // Get DR status class for badges
    $scope.getDRStatusClass = function(status) {
        if (!status) return 'label-default';
        
        switch(status.toUpperCase()) {
            case 'D':
                return 'label-default'; // Pending - Gray
            case 'DR':
                return 'label-default'; // Draft - Gray
            case 'FD':
                return 'label-warning'; // For Discussion - Orange
            case 'FA':
                return 'label-info'; // For Approval - Blue
            case 'FR':
                return 'label-primary'; // For Receiving - Dark Blue
            case 'X':
                return 'label-success'; // Received - Green
            default:
                return 'label-default';
        }
    };
    
    // Get DR status display text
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
    
    // Get Accountability status class for badges
    $scope.getAccStatusClass = function(status, drStatus) {
        if (!status) return 'label-default';
        
        switch(status.toUpperCase()) {
            case 'D':
                return 'label-default'; // Pending - Gray
            case 'DR':
                return 'label-default'; // Draft - Gray
            case 'FE':
                return 'label-warning'; // For Evaluation - Orange
            case 'FA':
                return 'label-info'; // For Approval - Blue
            case 'FR':
                return 'label-primary'; // For Receiving - Dark Blue
            case 'X':
                return 'label-success'; // Received - Green
            default:
                return 'label-default';
        }
    };
    
    // Get Accountability status display text
    $scope.getAccStatusText = function(status, drStatus) {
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
    
    // Initialize: Load all approval types and let the data determine what tabs to show
    // Load master training plans for all users - API will filter by approver
    $scope.loadMasterTrainingPlans();
    // Load training plan divisions for department heads
    $scope.loadTrainingPlans();
    // Load enrollments count (when implemented)
    // $scope.loadEnrollments();
    // Load training requests
    $scope.loadTrainingRequests();
    // Load accountabilities
    $scope.loadAccountabilities();
}]);
