// Training Courses Controller - 251014
app.controller('trainingCoursesController', function($scope, $rootScope, adminFactory, authService) {
    
    // Initialize variables
    $scope.trainingCourses = [];
    $scope.positionLevels = [];
    $scope.classifications = [];
    $scope.providers = [];
    $scope.currentCourse = {};
    $scope.selectedLevels = {};
    $scope.modalTitle = '';
    $scope.isEditMode = false;
    
    // For classification modal
    $scope.currentClassification = {};
    $scope.isEditModeClassification = false;
    
    // For provider modal
    $scope.currentProvider = {};
    $scope.isEditModeProvider = false;

    init();

    function init() {
        loadTrainingCourses();
        loadPositionLevels();
        loadClassifications();
        loadProviders();
    }

    function loadTrainingCourses() {
        adminFactory.getTrainingCourses().then(function(result) {
            $scope.trainingCourses = result.data;
            console.log('Training courses loaded:', $scope.trainingCourses);
        }, function(error) {
            console.error('Error loading training courses:', error);
            bootbox.alert('Error loading training courses. Please try again.');
        });
    }

    function loadPositionLevels() {
        console.log('Calling getPositionLevels API...');
        adminFactory.getPositionLevels().then(function(result) {
            console.log('Position levels API response:', result);
            console.log('Position levels data:', result.data);
            
            // Sort by level_code ascending
            $scope.positionLevels = result.data.sort(function(a, b) {
                return parseInt(a.level_code) - parseInt(b.level_code);
            });
            
            console.log('$scope.positionLevels assigned and sorted:', $scope.positionLevels);
        }, function(error) {
            console.error('Error loading position levels:', error);
            bootbox.alert('Error loading position levels. Please try again.');
        });
    }

    function loadClassifications() {
        adminFactory.getTrainingClassifications().then(function(result) {
            $scope.classifications = result.data;
        }, function(error) {
            console.error('Error loading classifications:', error);
        });
    }

    function loadProviders() {
        adminFactory.getTrainingProviders().then(function(result) {
            $scope.providers = result.data;
        }, function(error) {
            console.error('Error loading providers:', error);
        });
    }

    // Get level name by level code
    $scope.getLevelName = function(levelCode) {
        var level = $scope.positionLevels.find(function(l) {
            return l.level_code == levelCode;
        });
        return level ? level.level_des : levelCode;
    };

    // Open Add Modal
    $scope.openAddModal = function() {
        $scope.modalTitle = 'Add New Training Course';
        $scope.isEditMode = false;
        $scope.currentCourse = {
            code: '',
            title: '',
            description: '',
            classification_id: null,
            class_hours: '',
            cost_per_hour: '',
            cost_per_pax: '',
            provider_id: null,
            required_levels: []
        };
        $scope.selectedLevels = {};
        
        // Reset form validation state after modal opens
        $('#courseModal').modal('show');
        setTimeout(function() {
            if ($scope.courseForm) {
                $scope.courseForm.$setPristine();
                $scope.courseForm.$setUntouched();
                $scope.$apply();
            }
        }, 100);
    };

    // Open Edit Modal
    $scope.openEditModal = function(course) {
        $scope.modalTitle = 'Edit Training Course';
        $scope.isEditMode = true;
        $scope.currentCourse = angular.copy(course);
        
        // Initialize selected levels from required_levels_array
        $scope.selectedLevels = {};
        if (course.required_levels_array && course.required_levels_array.length > 0) {
            course.required_levels_array.forEach(function(level) {
                $scope.selectedLevels[level] = true;
            });
            // Also set the required_levels array (not just the string)
            $scope.currentCourse.required_levels = course.required_levels_array.map(function(l) {
                return parseInt(l);
            });
        } else {
            $scope.currentCourse.required_levels = [];
        }
        
        $('#courseModal').modal('show');
    };

    // Update required levels array based on checkboxes
    $scope.updateRequiredLevels = function() {
        $scope.currentCourse.required_levels = [];
        for (var key in $scope.selectedLevels) {
            if ($scope.selectedLevels[key] === true) {
                $scope.currentCourse.required_levels.push(parseInt(key));
            }
        }
        // Sort the array by level code ascending
        $scope.currentCourse.required_levels.sort(function(a, b) {
            return a - b;
        });
        console.log('Required levels updated:', $scope.currentCourse.required_levels);
    };

    // Calculate cost per pax automatically - 251014
    $scope.calculateCostPerPax = function() {
        if ($scope.currentCourse.cost_per_hour && $scope.currentCourse.class_hours) {
            $scope.currentCourse.cost_per_pax = parseFloat($scope.currentCourse.cost_per_hour) * parseFloat($scope.currentCourse.class_hours);
        }
    };

    // Save course (Add or Update)
    $scope.saveCourse = function() {
        // Validate required levels
        if (!$scope.currentCourse.required_levels || $scope.currentCourse.required_levels.length === 0) {
            bootbox.alert('Please select at least one position level.');
            return;
        }

        var apiMethod = $scope.isEditMode ? adminFactory.updateTrainingCourse : adminFactory.insertTrainingCourse;

        apiMethod($scope.currentCourse).then(function(result) {
            if (result.data.status === 'success') {
                Notification.show($scope.isEditMode ? "Training course updated successfully!" : "Training course added successfully!");
                $('#courseModal').modal('hide');
                loadTrainingCourses();
            } else {
                bootbox.alert('Error: ' + result.data.message);
            }
        }, function(error) {
            console.error('Error saving course:', error);
            bootbox.alert('Error saving course. Please try again.');
        });
    };

    // Delete course
    $scope.deleteCourse = function(course) {
        bootbox.confirm('Are you sure you want to delete "' + course.title + '"?', function(result) {
            if (result) {
                adminFactory.deleteTrainingCourse(course.id).then(function(response) {
                    if (response.data.status === 'success') {
                        Notification.show('Training course deleted successfully!');
                        loadTrainingCourses();
                    } else {
                        bootbox.alert('Error: ' + response.data.message);
                    }
                }, function(error) {
                    console.error('Error deleting course:', error);
                    bootbox.alert('Error deleting course. Please try again.');
                });
            }
        });
    };

    // ========== CLASSIFICATION MANAGEMENT - 251014 ==========
    $scope.openClassificationModal = function() {
        $scope.currentClassification = { id: 0, classification: '' };
        $scope.isEditModeClassification = false;
        $('#classificationModal').modal('show');
    };

    $scope.editClassification = function(item) {
        $scope.currentClassification = angular.copy(item);
        $scope.isEditModeClassification = true;
        $('#classificationModal').modal('show');
    };

    $scope.saveClassification = function() {
        var apiMethod = $scope.isEditModeClassification ? 
            adminFactory.updateTrainingClassification : 
            adminFactory.insertTrainingClassification;

        apiMethod($scope.currentClassification).then(function(result) {
            if (result.data.status === 'success') {
                Notification.show(result.data.message);
                $('#classificationModal').modal('hide');
                loadClassifications();
            } else {
                bootbox.alert('Error: ' + result.data.message);
            }
        }, function(error) {
            console.error('Error saving classification:', error);
            bootbox.alert('Error saving classification. Please try again.');
        });
    };

    $scope.deleteClassification = function(item) {
        bootbox.confirm('Are you sure you want to delete "' + item.classification + '"?', function(result) {
            if (result) {
                adminFactory.deleteTrainingClassification(item.id).then(function(response) {
                    if (response.data.status === 'success') {
                        Notification.show('Classification deleted successfully!');
                        loadClassifications();
                    } else {
                        bootbox.alert('Error: ' + response.data.message);
                    }
                }, function(error) {
                    console.error('Error deleting classification:', error);
                    bootbox.alert('Error deleting classification. Please try again.');
                });
            }
        });
    };

    // ========== PROVIDER MANAGEMENT - 251014 ==========
    $scope.openProviderModal = function() {
        $scope.currentProvider = { id: 0, provider: '' };
        $scope.isEditModeProvider = false;
        $('#providerModal').modal('show');
    };

    $scope.editProvider = function(item) {
        $scope.currentProvider = angular.copy(item);
        $scope.isEditModeProvider = true;
        $('#providerModal').modal('show');
    };

    $scope.saveProvider = function() {
        var apiMethod = $scope.isEditModeProvider ? 
            adminFactory.updateTrainingProvider : 
            adminFactory.insertTrainingProvider;

        apiMethod($scope.currentProvider).then(function(result) {
            if (result.data.status === 'success') {
                Notification.show(result.data.message);
                $('#providerModal').modal('hide');
                loadProviders();
            } else {
                bootbox.alert('Error: ' + result.data.message);
            }
        }, function(error) {
            console.error('Error saving provider:', error);
            bootbox.alert('Error saving provider. Please try again.');
        });
    };

    $scope.deleteProvider = function(item) {
        bootbox.confirm('Are you sure you want to delete "' + item.provider + '"?', function(result) {
            if (result) {
                adminFactory.deleteTrainingProvider(item.id).then(function(response) {
                    if (response.data.status === 'success') {
                        Notification.show('Provider deleted successfully!');
                        loadProviders();
                    } else {
                        bootbox.alert('Error: ' + response.data.message);
                    }
                }, function(error) {
                    console.error('Error deleting provider:', error);
                    bootbox.alert('Error deleting provider. Please try again.');
                });
            }
        });
    };

});
