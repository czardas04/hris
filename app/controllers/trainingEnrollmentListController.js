/**
 * Training Enrollment List Controller
 * CREATED: December 18, 2025
 * Displays all training enrollment divisions created by the user
 */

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
    
    // Add new training enrollment - You can customize this to navigate to your enrollment form
    $scope.addNewEnrollment = function() {
        console.log('Adding new training enrollment');
        // TODO: Navigate to your training enrollment form
        // Example: $state.go('training-enrollment-form', { enrollmentId: null });
        bootbox.alert({
            message: '<i class="fa fa-info-circle"></i><br><br><strong>Feature Coming Soon</strong><br><br>The enrollment form will be available soon.',
            className: 'training-bootbox'
        });
    };
    
    // View training enrollment details
    $scope.viewEnrollment = function(enrollment) {
        console.log('Viewing training enrollment:', enrollment.id);
        // TODO: Navigate to your enrollment view page
        // Example: $state.go('training-enrollment-view', { enrollmentId: enrollment.id });
        bootbox.alert({
            message: '<i class="fa fa-info-circle"></i><br><br><strong>Feature Coming Soon</strong><br><br>Enrollment details view will be available soon.',
            className: 'training-bootbox'
        });
    };
    
    // Edit training enrollment
    $scope.editEnrollment = function(enrollment) {
        console.log('Editing training enrollment:', enrollment.id);
        // TODO: Navigate to your enrollment edit page
        // Example: $state.go('training-enrollment-edit', { enrollmentId: enrollment.id });
        bootbox.alert({
            message: '<i class="fa fa-info-circle"></i><br><br><strong>Feature Coming Soon</strong><br><br>Enrollment editing will be available soon.',
            className: 'training-bootbox'
        });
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
