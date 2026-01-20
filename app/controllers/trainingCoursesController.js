// Training Courses Controller - 251014
app.controller('trainingCoursesController', function($scope, $rootScope, adminFactory, authService) {
    
    // Initialize variables
    $scope.trainingCourses = [];
    $scope.positionLevels = [];
    $scope.classifications = [];
    $scope.providers = [];
    $scope.types = [];
    $scope.currentCourse = {};
    $scope.selectedLevels = {};
    $scope.modalTitle = '';
    $scope.isEditMode = false;
    
    // Filter variables
    $scope.filterType = '';
    $scope.filterClassification = '';
    
    // For classification modal
    $scope.currentClassification = {};
    $scope.isEditModeClassification = false;
    
    // For provider modal
    $scope.currentProvider = {};
    $scope.isEditModeProvider = false;

    // Custom filter function to handle "No Type" filtering
    $scope.filterCourse = function(course) {
        var typeMatch = true;
        var classificationMatch = true;
        
        // Handle type filtering including "No Type"
        if ($scope.filterType) {
            if ($scope.filterType === 'No Type') {
                // Filter for courses with null type_id
                typeMatch = !course.type_id || course.type_id === null || course.type_id === '';
            } else {
                typeMatch = course.display_type === $scope.filterType;
            }
        }
        
        // Handle classification filtering
        if ($scope.filterClassification) {
            classificationMatch = course.classification === $scope.filterClassification;
        }
        
        return typeMatch && classificationMatch;
    };

    init();

    function init() {
        loadTrainingCourses();
        loadPositionLevels();
        loadClassifications();
        loadProviders();
        loadTrainingTypes();
    }

    function loadTrainingCourses() {
        adminFactory.getTrainingCourses().then(function(result) {
            $scope.trainingCourses = result.data;
            
            // Add display_type for grouping - 251126
            $scope.trainingCourses.forEach(function(course) {
                if (!course.type_id || course.type_id === null) {
                    course.display_type = course.type || '-';
                } else {
                    course.display_type = course.type || '-';
                }
            });
            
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

    function loadTrainingTypes() {
        adminFactory.getTrainingTypes().then(function(result) {
            $scope.types = result.data;
        }, function(error) {
            console.error('Error loading training types:', error);
        });
    }

    // Get level name by level code - Updated 251126 to include level number
    $scope.getLevelName = function(levelCode) {
        var level = $scope.positionLevels.find(function(l) {
            return l.level_code == levelCode;
        });
        return level ? 'Level ' + level.level_code + ' - ' + level.level_des : levelCode;
    };

    // Preview course code when classification or type is selected - Updated 251126
    // Logic: 
    // - If type is selected, use type code (e.g., BAS-001)
    // - If type is NOT selected but classification is:
    //   - If classification is "In-house", use IHS-001
    //   - If classification is "Outsource", use OTS-001
    $scope.onClassificationOrTypeChange = function() {
        if ($scope.isEditMode) {
            return; // Don't change code in edit mode
        }

        var classificationId = $scope.currentCourse.classification_id;
        var typeId = $scope.currentCourse.type_id;

        // If type is selected, use type-based code
        if (typeId) {
            adminFactory.getNextCourseCode(typeId).then(function(result) {
                if (result.data.status === 'success') {
                    $scope.currentCourse.code = result.data.code;
                }
            }, function(error) {
                console.error('Error getting next course code:', error);
            });
        } 
        // If type is NOT selected but classification is selected
        else if (classificationId) {
            // Find the classification name
            var classification = $scope.classifications.find(function(c) {
                return c.id == classificationId;
            });
            
            if (classification) {
                var classificationName = classification.classification.toLowerCase();
                var codePrefix = '';
                
                // Determine code prefix based on classification name
                if (classificationName.indexOf('in-house') !== -1 || classificationName.indexOf('inhouse') !== -1) {
                    codePrefix = 'IHS';
                } else if (classificationName.indexOf('outsourced') !== -1 || classificationName.indexOf('out-source') !== -1) {
                    codePrefix = 'OTS';
                } else {
                    // Default fallback - use first 3 letters of classification
                    codePrefix = classification.classification.substring(0, 3).toUpperCase();
                }
                
                // Get next code for this classification-based prefix
                adminFactory.getNextCourseCodeByPrefix(codePrefix).then(function(result) {
                    if (result.data.status === 'success') {
                        $scope.currentCourse.code = result.data.code;
                    }
                }, function(error) {
                    console.error('Error getting next course code by prefix:', error);
                    // Fallback to manual code
                    $scope.currentCourse.code = codePrefix + '-001';
                });
            }
        } else {
            // Clear code if neither is selected
            $scope.currentCourse.code = '';
        }
    };

    // Open Add Modal
    $scope.openAddModal = function() {
        $scope.modalTitle = 'Add New Training Course';
        $scope.isEditMode = false;
        $scope.currentCourse = {
            classification_id: null,
            type_id: null,
            code: '',
            title: '',
            description: '',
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
        
        // Check if course is used in training plans and show warning - 251126
        if (course.is_used_in_plans == 1) {
            bootbox.dialog({
                message: '<div style="text-align: center;"><i class="fa fa-warning" style="color: orange; font-size: 48px;"></i></div><br>' +
                         '<strong>Warning:</strong> This course is currently being used in one or more training plans.<br><br>' +
                         '<strong style="color: #d9534f;">Any changes you make will affect ALL training plans that use this course.</strong><br><br>' +
                         'Do you want to continue editing?',
                title: '<i class="fa fa-exclamation-triangle"></i> Course In Use',
                buttons: {
                    cancel: {
                        label: '<i class="fa fa-times"></i> Cancel',
                        className: 'btn-default',
                        callback: function() {
                            return true;
                        }
                    },
                    confirm: {
                        label: '<i class="fa fa-edit"></i> Continue Editing',
                        className: 'btn-warning',
                        callback: function() {
                            proceedToEditModal(course);
                        }
                    }
                }
            });
        } else {
            proceedToEditModal(course);
        }
    };

    // Proceed to edit modal after warning (or directly if not in use) - 251126
    function proceedToEditModal(course) {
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
    }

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
        
        // Update selectAllLevels checkbox state
        checkSelectAllState();
    };

    // Toggle all levels selection
    $scope.toggleAllLevels = function() {
        if ($scope.selectAllLevels) {
            // Select all levels
            $scope.positionLevels.forEach(function(level) {
                $scope.selectedLevels[level.level_code] = true;
            });
        } else {
            // Deselect all levels
            $scope.positionLevels.forEach(function(level) {
                $scope.selectedLevels[level.level_code] = false;
            });
        }
        $scope.updateRequiredLevels();
    };

    // Check if all levels are selected
    function checkSelectAllState() {
        if (!$scope.positionLevels || $scope.positionLevels.length === 0) {
            $scope.selectAllLevels = false;
            return;
        }
        
        var allSelected = true;
        for (var i = 0; i < $scope.positionLevels.length; i++) {
            if (!$scope.selectedLevels[$scope.positionLevels[i].level_code]) {
                allSelected = false;
                break;
            }
        }
        $scope.selectAllLevels = allSelected;
    }

    // Calculate cost per pax automatically - 251014
    $scope.calculateCostPerPax = function() {
        if ($scope.currentCourse.cost_per_hour && $scope.currentCourse.class_hours) {
            $scope.currentCourse.cost_per_pax = parseFloat($scope.currentCourse.cost_per_hour) * parseFloat($scope.currentCourse.class_hours);
        }
    };

    // Save course (Add or Update)
    $scope.saveCourse = function() {
        // Validate classification_id is required - 251126
        if (!$scope.currentCourse.classification_id) {
            bootbox.alert('Please select a classification.');
            return;
        }
        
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
        if (!$scope.currentClassification.classification) {
            bootbox.alert('Please enter a classification name.');
            return;
        }

        // Show confirmation for updates - 251126
        if ($scope.isEditModeClassification) {
            bootbox.confirm({
                message: '<i class="fa fa-warning" style="color: orange; font-size: 24px;"></i><br><br>' +
                         '<strong>Are you sure you want to update this classification?</strong><br><br>' +
                         'This change may affect training courses using this classification.',
                buttons: {
                    cancel: {
                        label: '<i class="fa fa-times"></i> Cancel',
                        className: 'btn-default'
                    },
                    confirm: {
                        label: '<i class="fa fa-save"></i> Update',
                        className: 'btn-primary'
                    }
                },
                callback: function(result) {
                    if (result) {
                        saveClassificationAction();
                    }
                }
            });
        } else {
            saveClassificationAction();
        }
    };

    function saveClassificationAction() {
        var apiMethod = $scope.isEditModeClassification ? 
            adminFactory.updateTrainingClassification : 
            adminFactory.insertTrainingClassification;

        apiMethod($scope.currentClassification).then(function(result) {
            if (result.data.status === 'success') {
                Notification.show(result.data.message);
                $scope.currentClassification = { id: 0, classification: '' };
                $scope.isEditModeClassification = false;
                loadClassifications();
            } else {
                bootbox.alert('Error: ' + result.data.message);
            }
        }, function(error) {
            console.error('Error saving classification:', error);
            bootbox.alert('Error saving classification. Please try again.');
        });
    }

    $scope.deleteClassification = function(item) {
        bootbox.confirm({
            message: '<i class="fa fa-trash" style="color: #d9534f; font-size: 24px;"></i><br><br>' +
                    '<strong>Are you sure you want to delete "' + item.classification + '"?</strong><br><br>' +
                    'This action cannot be undone.',
            buttons: {
                cancel: {
                    label: '<i class="fa fa-times"></i> Cancel',
                    className: 'btn-default'
                },
                confirm: {
                    label: '<i class="fa fa-trash"></i> Delete',
                    className: 'btn-danger'
                }
            },
            callback: function(result) {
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
        if (!$scope.currentProvider.provider) {
            bootbox.alert('Please enter a provider name.');
            return;
        }

        // Show confirmation for updates - 251126
        if ($scope.isEditModeProvider) {
            bootbox.confirm({
                message: '<i class="fa fa-warning" style="color: orange; font-size: 24px;"></i><br><br>' +
                         '<strong>Are you sure you want to update this provider?</strong><br><br>' +
                         'This change may affect training courses using this provider.',
                buttons: {
                    cancel: {
                        label: '<i class="fa fa-times"></i> Cancel',
                        className: 'btn-default'
                    },
                    confirm: {
                        label: '<i class="fa fa-save"></i> Update',
                        className: 'btn-primary'
                    }
                },
                callback: function(result) {
                    if (result) {
                        saveProviderAction();
                    }
                }
            });
        } else {
            saveProviderAction();
        }
    };

    function saveProviderAction() {
        var apiMethod = $scope.isEditModeProvider ? 
            adminFactory.updateTrainingProvider : 
            adminFactory.insertTrainingProvider;

        apiMethod($scope.currentProvider).then(function(result) {
            if (result.data.status === 'success') {
                Notification.show(result.data.message);
                $scope.currentProvider = { id: 0, provider: '' };
                $scope.isEditModeProvider = false;
                loadProviders();
            } else {
                bootbox.alert('Error: ' + result.data.message);
            }
        }, function(error) {
            console.error('Error saving provider:', error);
            bootbox.alert('Error saving provider. Please try again.');
        });
    }

    $scope.deleteProvider = function(item) {
        bootbox.confirm({
            message: '<i class="fa fa-trash" style="color: #d9534f; font-size: 24px;"></i><br><br>' +
                    '<strong>Are you sure you want to delete "' + item.provider + '"?</strong><br><br>' +
                    'This action cannot be undone.',
            buttons: {
                cancel: {
                    label: '<i class="fa fa-times"></i> Cancel',
                    className: 'btn-default'
                },
                confirm: {
                    label: '<i class="fa fa-trash"></i> Delete',
                    className: 'btn-danger'
                }
            },
            callback: function(result) {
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
            }
        });
    };

    // ========== TYPE MANAGEMENT - 251125 ==========
    $scope.openTypeModal = function() {
        $scope.currentType = { id: 0, type: '', code: '' };
        $scope.isEditModeType = false;
        loadTrainingTypes();
        $('#typeModal').modal('show');
    };

    $scope.editType = function(item) {
        $scope.currentType = angular.copy(item);
        $scope.isEditModeType = true;
        $('#typeModal').modal('show');
    };

    $scope.saveType = function() {
        if (!$scope.currentType.type || !$scope.currentType.code) {
            bootbox.alert('Please fill in both code and type fields.');
            return;
        }

        // Show confirmation for updates - 251126
        if ($scope.isEditModeType) {
            bootbox.confirm({
                message: '<i class="fa fa-warning" style="color: orange; font-size: 24px;"></i><br><br>' +
                         '<strong>Are you sure you want to update this training type?</strong><br><br>' +
                         'This change may affect training courses using this type.',
                buttons: {
                    cancel: {
                        label: '<i class="fa fa-times"></i> Cancel',
                        className: 'btn-default'
                    },
                    confirm: {
                        label: '<i class="fa fa-save"></i> Update',
                        className: 'btn-primary'
                    }
                },
                callback: function(result) {
                    if (result) {
                        saveTypeAction();
                    }
                }
            });
        } else {
            saveTypeAction();
        }
    };

    function saveTypeAction() {
        var apiMethod = $scope.isEditModeType ? 
            adminFactory.updateTrainingType : 
            adminFactory.insertTrainingType;

        apiMethod($scope.currentType).then(function(result) {
            if (result.data.status === 'success') {
                Notification.show(result.data.message);
                $scope.currentType = { id: 0, type: '', code: '' };
                $scope.isEditModeType = false;
                loadTrainingTypes();
            } else {
                bootbox.alert('Error: ' + result.data.message);
            }
        }, function(error) {
            console.error('Error saving type:', error);
            bootbox.alert('Error saving type. Please try again.');
        });
    }

    $scope.deleteType = function(item) {
        bootbox.confirm({
            message: '<i class="fa fa-trash" style="color: #d9534f; font-size: 24px;"></i><br><br>' +
                    '<strong>Are you sure you want to delete "' + item.type + '"?</strong><br><br>' +
                    'This action cannot be undone.',
            buttons: {
                cancel: {
                    label: '<i class="fa fa-times"></i> Cancel',
                    className: 'btn-default'
                },
                confirm: {
                    label: '<i class="fa fa-trash"></i> Delete',
                    className: 'btn-danger'
                }
            },
            callback: function(result) {
                if (result) {
                    adminFactory.deleteTrainingType(item.id).then(function(response) {
                        if (response.data.status === 'success') {
                            Notification.show('Type deleted successfully!');
                            loadTrainingTypes();
                        } else {
                            bootbox.alert('Error: ' + response.data.message);
                        }
                    }, function(error) {
                        console.error('Error deleting type:', error);
                        bootbox.alert('Error deleting type. Please try again.');
                    });
                }
            }
        });
    };

    function loadTrainingTypes() {
        adminFactory.getTrainingTypes().then(function(result) {
            $scope.types = result.data;
            $scope.trainingTypes = result.data; // For type management modal
            console.log('Training types loaded:', $scope.types);
        }, function(error) {
            console.error('Error loading training types:', error);
        });
    }

    // Toggle course status - 251126
    $scope.toggleCourseStatus = function(course) {
        // Determine current and new status
        var currentStatus = course.status || 'A'; // Default to Active if null
        var newStatus = (currentStatus === 'A' || currentStatus === null) ? 'I' : 'A';
        var statusText = newStatus === 'I' ? 'inactive' : 'active';
        
        bootbox.confirm('Do you want to set this training course ' + statusText + '? Do you want to continue?', function(result) {
            if (result) {
                adminFactory.updateCourseStatus(course.id, newStatus).then(function(response) {
                    if (response.data.status === 'success') {
                        Notification.show('Course status updated successfully!');
                        loadTrainingCourses();
                    } else {
                        bootbox.alert('Error: ' + response.data.message);
                    }
                }, function(error) {
                    console.error('Error updating course status:', error);
                    bootbox.alert('Error updating course status. Please try again.');
                });
            }
        });
    };

    // ========== FOOTER MANAGEMENT ==========
    $scope.formFooters = [];
    $scope.currentFooter = {};
    $scope.isEditModeFooter = false;
    
    function loadFormFooters() {
        adminFactory.getTrainingFormFooters().then(function(result) {
            $scope.formFooters = result.data;
        }, function(error) {
            console.error('Error loading form footers:', error);
            bootbox.alert('Error loading form footers. Please try again.');
        });
    }
    
    $scope.openFooterModal = function() {
        $scope.currentFooter = {};
        $scope.isEditModeFooter = false;
        loadFormFooters();
        $('#footerModal').modal('show');
    };
    
    $scope.editFooter = function(footer) {
        $scope.currentFooter = angular.copy(footer);
        $scope.isEditModeFooter = true;
    };
    
    $scope.saveFooter = function() {
        if (!$scope.currentFooter.description) {
            bootbox.alert('Please enter a description.');
            return;
        }
        
        adminFactory.updateTrainingFormFooter($scope.currentFooter).then(function(response) {
            if (response.data.status === 'success') {
                Notification.show('Footer updated successfully!');
                $scope.currentFooter = {};
                $scope.isEditModeFooter = false;
                loadFormFooters();
            } else {
                bootbox.alert('Error: ' + response.data.message);
            }
        }, function(error) {
            console.error('Error updating footer:', error);
            bootbox.alert('Error updating footer. Please try again.');
        });
    }; // Close saveFooter function
    
    $scope.getCompanyName = function(compId) {
        var companies = {
            9: 'ASPAC INTERNATIONAL INC.',
            10: 'SUPERHAWK LOGISTICS INC.',
            11: 'ALKHEMY PROPERTIES INC.',
            12: 'ASPAC WORLDWIDE LOGISTICS INC.'
        };
        return companies[compId] || 'Unknown';
    };

});