/**
 * Training Enrollment List Controller
 * Displays user's training_plan_div entries with role-based filtering
 * Created: December 18, 2025
 */
app.controller('trainingEnrollmentListController', ['$scope', '$state', 'adminFactory', 'authService', '$timeout',
    function($scope, $state, adminFactory, authService, $timeout) {
    
    // Initialize scope variables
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
    
    // Status options for dropdown filter
    $scope.statusOptions = [
        { code: 'D', label: 'Draft' },
        { code: 'S', label: 'Submitted' },
        { code: 'A', label: 'Approved' }
    ];
    
    // Get status label CSS class
    $scope.getStatusClass = function(status) {
        switch(status) {
            case 'D':
            case 'Draft':
                return 'label-default';
            case 'S':
            case 'Submitted':
                return 'label-info';
            case 'A':
            case 'Approved':
                return 'label-success';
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
            default:
                return status;
        }
    };
    
    // Check if current user can edit a plan (must be creator and status must be Draft)
    $scope.canEditPlan = function(planDiv) {
        var isCreator = planDiv.created_by === $scope.authentication.userAccount;
        var isDraft = planDiv.status === 'D' || planDiv.status === 'Draft';
        return isCreator && isDraft;
    };
    
    // Initialize controller
    $scope.init = function() {
        console.log('Training Enrollment List Controller initialized');
        console.log('Current user:', $scope.authentication.userAccount);
        console.log('Is Head:', $scope.authentication.isHead);
        console.log('Dept Code:', $scope.authentication.deptcode);
        
        $scope.loadMyTrainingPlanDivisions();
    };
    
    // Load user's training plan divisions with role-based filtering
    // Role-based filtering is applied on the backend using separate getTrainingEnrollmentList API
    $scope.loadMyTrainingPlanDivisions = function() {
        console.log('Loading training enrollments with role-based filtering...');
        
        // Prepare parameters for role-based filtering
        var params = {
            username: $scope.authentication.userAccount,
            role: $scope.authentication.isHead ? 'department_head' : 'user',
            dept_id: $scope.authentication.deptcode || ''
        };
        
        console.log('Filter parameters:', params);
        
        // Call dedicated Training Enrollment API with role-based parameters
        adminFactory.getTrainingEnrollmentList(params)
            .then(function(response) {
                if (response.data && !response.data.error) {
                    $scope.myTrainingPlanDivisions = response.data;
                    console.log('Training enrollments loaded:', $scope.myTrainingPlanDivisions.length, 'records');
                } else {
                    $scope.myTrainingPlanDivisions = [];
                    console.error('Error loading training enrollments:', response.data ? response.data.error : 'Unknown error');
                }
            }, function(error) {
                console.error('Error loading training enrollments:', error);
                $scope.myTrainingPlanDivisions = [];
            });
    };
    
    // Add new training plan - Navigate to create page
    $scope.addNewTrainingPlan = function() {
        console.log('Navigating to training enrollment create page');
        $state.go('training-enrollment-create');
    };
    
    // View training plan division - Navigate to view page
    $scope.viewTrainingPlanDiv = function(planDiv) {
        console.log('Viewing training plan division:', planDiv.id);
        $state.go('training-enrollment-view', { id: planDiv.id });
    };
    
    // Edit training plan division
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
                    label: 'Cancel',
                    className: 'btn-default'
                }
            },
            callback: function(result) {
                if (result) {
                    console.log('Deleting training plan division:', planDiv.id);
                    
                    adminFactory.deleteTrainingPlanDivision({ id: planDiv.id })
                        .then(function(response) {
                            if (response.data && response.data.success) {
                                bootbox.alert({
                                    message: '<i class="fa fa-check-circle" style="color: green; font-size: 24px;"></i><br><br><strong>Success</strong><br><br>Training plan deleted successfully.',
                                    className: 'training-bootbox',
                                    callback: function() {
                                        $scope.loadMyTrainingPlanDivisions();
                                    }
                                });
                            } else {
                                bootbox.alert({
                                    message: '<i class="fa fa-times-circle" style="color: red; font-size: 24px;"></i><br><br><strong>Error</strong><br><br>' + 
                                            (response.data ? response.data.message : 'Failed to delete training plan.'),
                                    className: 'training-bootbox'
                                });
                            }
                        }, function(error) {
                            console.error('Error deleting training plan:', error);
                            bootbox.alert({
                                message: '<i class="fa fa-times-circle" style="color: red; font-size: 24px;"></i><br><br><strong>Error</strong><br><br>An error occurred while deleting the training plan.',
                                className: 'training-bootbox'
                            });
                        });
                }
            }
        });
    };
    
    // Cancel submitted training plan
    $scope.cancelTrainingPlanDiv = function(planDiv) {
        bootbox.confirm({
            message: '<i class="fa fa-undo"></i><br><br><strong>Confirm Cancellation</strong><br><br>Are you sure you want to cancel this submission?<br><br>The status will be changed back to Draft.',
            className: 'training-bootbox',
            buttons: {
                confirm: {
                    label: '<i class="fa fa-undo"></i> Cancel Submission',
                    className: 'btn-warning'
                },
                cancel: {
                    label: 'Close',
                    className: 'btn-default'
                }
            },
            callback: function(result) {
                if (result) {
                    console.log('Cancelling training plan submission:', planDiv.id);
                    
                    adminFactory.cancelTrainingPlanDivSubmission({ id: planDiv.id })
                        .then(function(response) {
                            if (response.data && response.data.success) {
                                bootbox.alert({
                                    message: '<i class="fa fa-check-circle" style="color: green; font-size: 24px;"></i><br><br><strong>Success</strong><br><br>Submission cancelled. Status changed to Draft.',
                                    className: 'training-bootbox',
                                    callback: function() {
                                        $scope.loadMyTrainingPlanDivisions();
                                    }
                                });
                            } else {
                                bootbox.alert({
                                    message: '<i class="fa fa-times-circle" style="color: red; font-size: 24px;"></i><br><br><strong>Error</strong><br><br>' + 
                                            (response.data ? response.data.message : 'Failed to cancel submission.'),
                                    className: 'training-bootbox'
                                });
                            }
                        }, function(error) {
                            console.error('Error cancelling submission:', error);
                            bootbox.alert({
                                message: '<i class="fa fa-times-circle" style="color: red; font-size: 24px;"></i><br><br><strong>Error</strong><br><br>An error occurred while cancelling the submission.',
                                className: 'training-bootbox'
                            });
                        });
                }
            }
        });
    };
    
    // Initialize on load
    $scope.init();
    
}]);
