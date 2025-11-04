app.controller('pmesController', function($window, $scope, $http, adminFactory, authService, $state, $stateParams, $location, $compile, $timeout) {
	$scope.rtable = authService.authentication.rtable;
	$scope.rno = authService.authentication.rno;
	$scope.screenH = $window.window.innerHeight;
	$scope.screenW = $window.window.innerWidth;
	$scope.edit = false;
	$scope.dvhEdit = false;
	$scope.positionLevel = "";
	$scope.steps = [{
		id: 0,
		stepName: 'Select Position Title'
	}, {
		id: 1,
		stepName: 'Define Work Activities'
	}, {
		id: 2,
		stepName: 'Input Competency Weights'
	}, ];
	$scope.currentStepName = $scope.steps[0].stepName;
	$scope.currentStepID = $scope.steps[0].id;

	$scope.status = [];
	$scope.checkCompetencies = [];

	$scope.status_type = $scope.status[0];
	$scope.pageTitle = "";
	$scope.profileID = 0;
	$scope.currentTransactionNo = "";
	$scope.profileStatus = "A";

	$scope.tempRoles = [];
	$scope.formHeight = [{
		height: ($window.window.innerHeight * .85) + "px"
	}, {
		height: ($window.window.innerHeight * 1) + "px"
	}, {
		height: ($window.window.innerHeight * 1.5) + "px"
	}];

	$scope.aspacPos = [];
	$scope.sliPos = [];
	$scope.alkPos = [];
	$scope.awliPos = [];

	$scope.pmesList = [];
	init();

	function init() {
		$scope.positionLevel = authService.authentication.position;
		if ($location.url() == '/pmes/position-new-profile' || $location.url() == '/pmes/pmes-position-profile') {
			console.log($stateParams.id,"stateparams.id");
			if ($stateParams.id) {
				if ($stateParams.id.substring(0, 1) == 'C') {
					$clone_positionID = parseInt($stateParams.cloneID);
					$cloneLevel = parseInt($stateParams.cloneLevel);
					console.log($clone_positionID,$cloneLevel, "sent data");
					$scope.pageTitle = "Clone Position Profile";
					adminFactory.getPMESPositionProfile($stateParams.id.substr(1)).then(function(result) {
						$scope.profileStatus = "";
						adminFactory.getDepartmentList($scope.rtable, $scope.rno, 0).then(function(result) {
					$scope.departmentList = result.data;
					$scope.currentDepartment = "0";

					id = $scope.departmentList[0].id;
					adminFactory.getDivisionList(id, 0).then(function(result2) {
						$scope.divisionList = result2.data;
						$scope.currentDivision = "0";

						console.log(id,$scope.divisionList[0].id, 0,"test")

						adminFactory.getPositionList2(id, $scope.divisionList[0].id, 1).then(function(result3) {

						// Filter positions by cloneLevel
						const filteredPositions = result3.data.filter(function(pos) {
							return parseInt(pos.level) === $cloneLevel;

							
						});

						// Store filtered list in $scope
						$scope.positionList = filteredPositions;

						if (filteredPositions.length > 0) {
							$scope.profile[0].dept_id = $scope.departmentList[0].id;
							$scope.profile[0].dept_name = $scope.departmentList[0].dept_name;
							$scope.profile[0].div_id = $scope.divisionList[0].id;
							$scope.profile[0].div_name = $scope.divisionList[0].div_name;
							$scope.profile[0].pos_id = filteredPositions[0].id;
							$scope.profile[0].pos_title = filteredPositions[0].pos_title;
							$scope.profile[0].level = filteredPositions[0].level;
						} else {
							console.warn("No position matched cloneLevel:", $cloneLevel);
						}
						});


						})
					})

						$scope.profile = [{
							position_summary: result.data[0].position_summary,
							created_by_id: result.data[0].created_by_id,
							created_by_name: result.data[0].created_by_name,
							level: result.data[0].app_level,
							transaction_no: result.data[0].transaction_no,
							dcrf: result.data[0].dcrf
						}];
						$scope.currentTransactionNo = result.data[0].transaction_no;
						$scope.profileID = 0;
						
						$scope.profileStatus = "A";
						//initRoles(result.data[0].transaction_no);
					})

				} else {
					console.log("here " + 1);
					$scope.profileID = $stateParams.id;
					//$scope.pageTitle = "Edit Position Profile";
					if ($location.url() == '/pmes/position-new-profile') {
						$scope.pageTitle = "Edit Position Profile";
					} else {
						$scope.pageTitle = "For Approval Position Profile";

					}
					adminFactory.getPMESPositionProfile($stateParams.id).then(function(result) {
						console.log(result);
						$scope.profileStatus = result.data[0].status;
						console.log($scope.profile);
						if ($scope.positionLevel == 'dvh' && $scope.profileStatus == 'FA' && result.data[0].created_by_id != authService.authentication.userAccount) {
							adminFactory.getProfileAssignee($stateParams.id).then(function(res) {
								console.log("assignee is " + res.data[0].assignee);
								if (res.data[0].assignee == authService.authentication.userAccount) {
									$scope.edit = true;
									$scope.dvhEdit = true;
								}
							})
						}
						console.log($scope.profileStatus);
						adminFactory.getDepartmentList($scope.rtable, $scope.rno, result.data[0].dept_id).then(function(result2) {
							$scope.departmentList = result2.data;
							x = 0;
							while ($scope.departmentList.length > x) {
								if ($scope.departmentList[x].selected == true) {
									$scope.currentDepartment = x;
									$scope.profile[0].dept_id = $scope.departmentList[x].id;
									$scope.profile[0].dept_name = $scope.departmentList[x].dept_name;
								}
								x++;
							}
						})
						adminFactory.getDivisionList(result.data[0].dept_id, result.data[0].div_id).then(function(result3) {
							$scope.divisionList = result3.data;
							x = 0;
							while ($scope.divisionList.length > x) {
								if ($scope.divisionList[x].selected == true) {
									$scope.currentDivision = x;
									$scope.profile[0].div_id = $scope.divisionList[x].id;
									$scope.profile[0].div_name = $scope.divisionList[x].div_name;
								}
								x++;
							}
						})
						//test
						adminFactory.getPositionList(result.data[0].dept_id, result.data[0].position_id).then(function(result4) {
							$scope.positionList = result4.data;
							console.log(result4.data);
							x = 0;
							while ($scope.positionList.length > x) {
								if ($scope.positionList[x].selected == true) {
									$scope.currentPosition = "" + x;
									$scope.position = "" + x;
									$scope.profile[0].pos_id = $scope.positionList[x].id;
									$scope.profile[0].pos_title = $scope.positionList[x].pos_title;
								}
								x++;
							}
							console.log($scope.currentPosition)
						})
						

						$scope.profile = [{
							position_summary: result.data[0].position_summary,
							created_by_id: result.data[0].created_by_id,
							created_by_name: result.data[0].created_by_name,
							level: result.data[0].app_level,
							transaction_no: result.data[0].transaction_no,
							dcrf: result.data[0].dcrf,
							div_name: result.data[0].div_name,
							dept_id: result.data[0].dept_id,
							dept_name: result.data[0].dept_name
						}];

						$scope.currentTransactionNo = result.data[0].transaction_no;

						//initRoles(result.data[0].transaction_no);
					})
				}

				$scope.competencies = [];
				$scope.roles = [];
				$scope.app_level = "";
				//$scope.currentPosition = "";
				$scope.selectedRole = 0;
				$scope.selectedCompetency = 0;
				$scope.competencyChart = false;
				$scope.competenciesList = [];
				$scope.departmentList = [];
				$scope.divisionList = [];
				$scope.validatedRoles = [];
				$scope.pmesList = [];
				$scope.totalCompetency = 0;
				$scope.weightStat = "black";
			} else {
				$scope.profileID = 0;
				$scope.pageTitle = "New Position Profile";
				$scope.positionList = [];
				$scope.profile = [{
					position_summary: "",
					created_by_id: authService.authentication.userAccount,
					created_by_name: authService.authentication.userFName + " " + authService.authentication.userLName,
					transaction_no: "",
					dcrf: ""
				}];
				$scope.competencies = [];
				$scope.roles = [];
				$scope.app_level = "";
				$scope.currentPosition = "";
				$scope.position = "";
				$scope.selectedRole = 0;
				$scope.selectedCompetency = 0;
				$scope.competencyChart = false;
				$scope.competenciesList = [];
				$scope.departmentList = [];
				$scope.divisionList = [];
				$scope.validatedRoles = [];
				$scope.pmesList = [];
				$scope.totalCompetency = 0;
				$scope.weightStat = "black";

				adminFactory.getDepartmentList($scope.rtable, $scope.rno, 0).then(function(result) {
					$scope.departmentList = result.data;
					$scope.currentDepartment = "0";

					id = $scope.departmentList[0].id;
					adminFactory.getDivisionList(id, 0).then(function(result2) {
						$scope.divisionList = result2.data;
						$scope.currentDivision = "0";

						console.log(id,$scope.divisionList[0].id, 0,"test")

						adminFactory.getPositionList2(id,$scope.divisionList[0].id, 0).then(function(result3) {
							$scope.positionList = result3.data;
							$scope.currentPosition = "0";

							$scope.profile[0].dept_id = $scope.departmentList[0].id;
							$scope.profile[0].dept_name = $scope.departmentList[0].dept_name;
							$scope.profile[0].div_id = $scope.divisionList[0].id;
							$scope.profile[0].div_name = $scope.divisionList[0].div_name;
							$scope.profile[0].pos_id = $scope.positionList[0].id;
							$scope.profile[0].pos_title = $scope.positionList[0].pos_title;
							$scope.profile[0].level = $scope.positionList[0].level;
						})

						/*adminFactory.getPositionTitles().then(function(result){

					      x = 0;
					      while(result.data.length > x){
					        if(result.data[x].comp_prefix == 'ASPAC'){
					          $scope.aspacPos.push({id: result.data[x].position_id, position_name: result.data[x].position_name });
					        }else if(result.data[x].comp_prefix == 'SUPERHAWK'){
					          $scope.sliPos.push({id: result.data[x].position_id, position_name: result.data[x].position_name });
					        }else if(result.data[x].comp_prefix == 'ALKHEMY'){
					          $scope.alkPos.push({id: result.data[x].position_id, position_name: result.data[x].position_name });
					        }else if(result.data[x].comp_prefix == 'AWLI'){
					          $scope.awliPos.push({id: result.data[x].position_id, position_name: result.data[x].position_name });
					        }
					        x++;
					      }
					      $scope.currentPosition = "0";
							$scope.profile[0].dept_id = $scope.departmentList[0].id;
							$scope.profile[0].dept_name = $scope.departmentList[0].dept_name;
							$scope.profile[0].div_id = $scope.divisionList[0].id;
							$scope.profile[0].div_name = $scope.divisionList[0].div_name;
					    })*/
					})
				})

			}
		} else if ($location.url() == '/pmes/position-profile') {
			console.log("here " + 1);
			if ($scope.positionLevel == 'ch' || $scope.positionLevel == 'dh' || $scope.positionLevel == 'dvh') {
				console.log("here " + 2);
				$scope.status = [{
					status_type: 'A',
					status_desc: 'DRAFT'
				}, {
					status_type: 'FMA',
					status_desc: 'FOR MY APPROVAL'
				}, {
					status_type: 'FA',
					status_desc: 'SUBMITTED'
				}, {
					status_type: 'X',
					status_desc: 'APPROVED'
				}];
				if ($scope.positionLevel == 'ch' || $scope.positionLevel == 'dh' || $scope.positionLevel == 'dvh') {
					console.log("here " + 3);
					$scope.status_type = $stateParams.status;
					console.log($stateParams.status);
					if ($stateParams.status == 'FMA') {
						console.log("here " + 4);
						adminFactory.getPMESMyApproval(authService.authentication.rtable, authService.authentication.rno, authService.authentication.userAccount, 'FA').then(function(result) {
							$scope.pmesList = result.data;
						})
					} else {
						console.log("here " + 5);
						adminFactory.getPMESList(authService.authentication.userAccount, $scope.status_type).then(function(result) {
							$scope.pmesList = result.data;
						})
					}
					console.log($scope.pmesList);
				} else {
					console.log("here " + 6);
					$scope.status_type = $stateParams.status;
				}
			} else {
				console.log("here " + 7);
				$scope.status = [{
					status_type: 'A',
					status_desc: 'DRAFT'
				}, {
					status_type: 'FA',
					status_desc: 'SUBMITTED'
				}, {
					status_type: 'X',
					status_desc: 'APPROVED'
				}];
				$scope.status_type = $stateParams.status;
				adminFactory.getPMESList(authService.authentication.userAccount, $scope.status_type).then(function(result) {
					$scope.pmesList = result.data;
				})
			}

			/*if($stateParams.status){
				$scope.status_type = $stateParams.status;
			}*/
			/*adminFactory.getPMESList(authService.authentication.userAccount, $scope.status_type).then(function(result){
				$scope.pmesList = result.data;
			})*/
		}
	}

	$scope.selectedDepartment = function(index) {
		id = $scope.departmentList[index].id;

		console.log("current index",index);
        console.log($stateParams.cloneLevel, "select department")
		
		adminFactory.getDivisionList(id, 0).then(function(result) {
			$scope.divisionList = result.data;
			$scope.currentDivision = "0";

			if($stateParams.cloneLevel ){
				adminFactory.getPositionList2(id, $scope.divisionList[0].id, 1).then(function(result3) {
							
					// Filter positions by cloneLevel
					const filteredPositions = result3.data.filter(function(pos) {
						return parseInt(pos.level) === $cloneLevel;
					});

					// Store filtered list in $scope
					$scope.positionList = filteredPositions;

					if (filteredPositions.length > 0) {
						$scope.currentPosition = "0";
						$scope.profile[0].dept_id = $scope.departmentList[index].id;
						$scope.profile[0].dept_name = $scope.departmentList[index].dept_name;
						$scope.profile[0].div_id = $scope.divisionList[0].id;
						$scope.profile[0].div_name = $scope.divisionList[0].div_name;
						$scope.profile[0].pos_id = filteredPositions[0].id;
						$scope.profile[0].pos_title = filteredPositions[0].pos_title;
						$scope.profile[0].level = filteredPositions[0].level;
					} else {
						console.warn("No position matched cloneLevel:", $cloneLevel);
					}
					});
					}else{
						adminFactory.getPositionList2(id,$scope.divisionList[0].id, 1).then(function(result3) {
							$scope.positionList = result3.data;
							$scope.currentPosition = "0";

							$scope.profile[0].dept_id = $scope.departmentList[index].id;
							$scope.profile[0].dept_name = $scope.departmentList[index].dept_name;
							$scope.profile[0].div_id = $scope.divisionList[0].id;
							$scope.profile[0].div_name = $scope.divisionList[0].div_name;
							$scope.profile[0].pos_id = $scope.positionList[0].id;
							$scope.profile[0].pos_title = $scope.positionList[0].pos_title;
							$scope.profile[0].level = $scope.positionList[0].level;
						})

					}
				}
			)
	}

	$scope.selectedDivision = function(divIndex) {
		divId = $scope.divisionList[divIndex].id;
		deptId = $scope.departmentList[$scope.currentDepartment].id;
		if($stateParams.cloneLevel ){
			adminFactory.getPositionList2(deptId,divId, 0).then(function(result3) {
						
			// Filter positions by cloneLevel
			const filteredPositions = result3.data.filter(function(pos) {
				return parseInt(pos.level) === $cloneLevel;
			});

			// Store filtered list in $scope
			$scope.positionList = filteredPositions;

			if (filteredPositions.length > 0) {
				$scope.currentPosition = "0";
				$scope.profile[0].dept_id = $scope.departmentList[$scope.currentDepartment].id;
				$scope.profile[0].dept_name = $scope.departmentList[$scope.currentDepartment].dept_name;
				$scope.profile[0].div_id = $scope.divisionList[divIndex].id;
				$scope.profile[0].div_name = $scope.divisionList[divIndex].div_name;
				$scope.profile[0].pos_id = filteredPositions[0].id;
				$scope.profile[0].pos_title = filteredPositions[0].pos_title;
				$scope.profile[0].level = filteredPositions[0].level;
			} else {
				console.warn("No position matched cloneLevel:", $cloneLevel);
			}
			});
			}else{
				adminFactory.getPositionList2(deptId,divId, 0).then(function(result3) {
					$scope.positionList = result3.data;
					$scope.currentPosition = "0";

					$scope.profile[0].dept_id = $scope.departmentList[$scope.currentDepartment].id;
					$scope.profile[0].dept_name = $scope.departmentList[$scope.currentDepartment].dept_name;
					$scope.profile[0].div_id = $scope.divisionList[divIndex].id;
					$scope.profile[0].div_name = $scope.divisionList[divIndex].div_name;
					$scope.profile[0].pos_id = $scope.positionList[0].id;
					$scope.profile[0].pos_title = $scope.positionList[0].pos_title;
					$scope.profile[0].level = $scope.positionList[0].level;
				})
			}
		}

	function validateStep1() {
		console.log($scope.profile);
		if ($scope.profile[0].position_summary == "") {
			return false;
		} else {
			return true;
		}
	}

	$scope.nextStep = function(currentStep) {
		console.log($scope.currentPosition,$scope.currentPosition, "tommy test");
		$scope.tempRoles = $scope.roles;
		console.log($scope.roles.length , );
		validateStep1();
		
			if (currentStep == 0) {
				if ($scope.currentPosition == "") {
					bootbox.alert("Please select position title");
				} else if ($stateParams.id) {
					// alert($scope.position + ' - ' + $scope.currentPosition);
						if ($scope.roles.length == 0) {
							initRoles($scope.currentTransactionNo);
						}
						$scope.currentStepName = $scope.steps[currentStep + 1].stepName;
						$scope.currentStepID = $scope.steps[currentStep + 1].id;

				} else if ($scope.position == "") {
					if (!validateStep1()) {
						bootbox.alert("Please fill in the required fields");
					} else {
						$scope.position = $scope.currentPosition;
						initRoles(0);
						$scope.currentStepName = $scope.steps[currentStep + 1].stepName;
						$scope.currentStepID = $scope.steps[currentStep + 1].id;
						console.log("here 1");
					}
				} else if ($scope.position == $scope.currentPosition) {
					if (!validateStep1()) {
						bootbox.alert("Please fill in the required fields");
					} else {
						$scope.currentStepName = $scope.steps[currentStep + 1].stepName;
						$scope.currentStepID = $scope.steps[currentStep + 1].id;
						console.log("here 2");
					}
				} else {
					bootbox.confirm("Work Activities and Competency Weights will reset if you change the selected position title, proceed?", function(answer) {
						if (answer) {
							$scope.position = $scope.currentPosition;
							$scope.roles = [];
							$scope.competencyChart = false;
							$scope.competenciesList = [];
							initRoles(0);
							$scope.currentStepName = $scope.steps[currentStep + 1].stepName;
							$scope.currentStepID = $scope.steps[currentStep + 1].id;
						}
					})
				}
			} else if (currentStep == 1) {
				//$scope.competenciesList = $scope.competencies;
			
				console.log($scope.competenciesList,"tommy");
				validateWorkActivities();
				competencyWeights();
				computeTotalWeight();
				$scope.currentStepName = $scope.steps[currentStep + 1].stepName;
				$scope.currentStepID = $scope.steps[currentStep + 1].id;
			}

		
	}


	$scope.previousStep = function(currentStep) {
		if (currentStep == 2) {
			$scope.roles = $scope.tempRoles;
			console.log($scope.tempRoles);
		}
		$scope.currentStepName = $scope.steps[currentStep - 1].stepName;
		$scope.currentStepID = $scope.steps[currentStep - 1].id;
	}

	$scope.selectedPosition = function(deptIndex, divIndex, posIndex) {
		console.log(deptIndex, divIndex, posIndex);
		$scope.profile[0].dept_id = $scope.departmentList[deptIndex].id;
		$scope.profile[0].dept_name = $scope.departmentList[deptIndex].dept_name;
		$scope.profile[0].div_id = $scope.divisionList[divIndex].id;
		$scope.profile[0].div_name = $scope.divisionList[divIndex].div_name;
		$scope.profile[0].pos_id = $scope.positionList[posIndex].id;
		$scope.profile[0].pos_title = $scope.positionList[posIndex].pos_title;
		$scope.profile[0].level = $scope.positionList[posIndex].level;

		console.log($scope.positionList[posIndex].pos_title, $scope.positionList[posIndex].id, $scope.positionList[posIndex].level);
	}

	$scope.activitySelection = function(index) {
		$scope.selectedCompetency = index;
	}

	function getCompetencies(app_level) {
		if ($stateParams.id) {
			adminFactory.getPMESProfileWeight($stateParams.id).then(function(result) {
				$scope.competencies = result.data;
				console.log($scope.competencies);
			})
		} else {
			adminFactory.getPMESCompetencies(app_level, 0).then(function(result) {
				$scope.competencies = result.data;
				console.log($scope.competencies);
			})
		}
	}

	/*function initRoles(){
		if($scope.profile[0].level == 0){
			$scope.app_level = "RNF";
			adminFactory.getPMESCompetencies($scope.app_level).then(function(result){
				$scope.competencies = result.data;
				adminFactory.getPMESRoles($scope.app_level).then(function(result2){
					x = 0;
					while(result2.data.length > x){
						console.log(x);
						$scope.roles.push({
							id: result2.data[x].id,
							title: result2.data[x].title,
							activities: []
						});
						x++;
					}
					$scope.roles[0].activities.push({
						workActivity: '', enablingOutput: '', terminalOutput: '', competencies: $scope.competencies
					});
				})
			})
		}else{
			$scope.app_level = "HD";
			adminFactory.getPMESCompetencies($scope.app_level).then(function(result){
				$scope.competencies = result.data;
				adminFactory.getPMESRoles($scope.app_level).then(function(result2){
					console.log(result2.data);
					console.log(result2.data.length);
					console.log(result2.data[0].title);
					x = 0;
					while(result2.data.length > x){
						console.log(x);
						$scope.roles.push({
							id: result2.data[x].id,
							title: result2.data[x].title,
							activities: []
						});
						x++;
					}
					$scope.roles[0].activities.push({
						workActivity: '', enablingOutput: '', terminalOutput: '', competencies: $scope.competencies
					});
				})
			})
		}
	}*/

	function initRoles(id) {
		if ($scope.profile[0].level == 0) {
			$scope.app_level = "RNF";
			adminFactory.getPMESCompetencies($scope.app_level, $scope.profileID).then(function(result) {
				console.log(result.data);
				$scope.competencies = result.data;
				adminFactory.getPMESRoles($scope.app_level).then(function(result2) {
					x = 0;
					if (id == 0) {
						while (result2.data.length > x) {
							$scope.roles.push({
								id: result2.data[x].id,
								title: result2.data[x].title,
								activities: []
							});
							x++;
						}
						/*$scope.roles[0].activities.push({
							id: 0, workActivity: '', enablingOutput: '', terminalOutput: '', competencies: $scope.competencies
						});*/
					} else {
						while (result2.data.length > x) {
							$scope.roles.push({
								id: result2.data[x].id,
								title: result2.data[x].title,
								activities: []
							});
							adminFactory.getPMESProfileWorkActivity(result2.data[x].id, id).then(function(result3) {
								y = 0;
								z = $scope.roles.findIndex(x => x.id === result3.data[0].role_id);
								while (result3.data.length > y) {
									console.log(z);
									$scope.roles[z].activities.push({
										id: result3.data[y].id,
										workActivity: result3.data[y].work_activity,
										enablingOutput: result3.data[y].enabling_output,
										terminalOutput: result3.data[y].terminal_output,
										competencies: result3.data[y].competencies
									});
									y++;
								}
							})
							x++;
						}
					}
				})
			})
		} else {
			$scope.app_level = "HD";
			adminFactory.getPMESCompetencies($scope.app_level, $scope.profileID).then(function(result) {
				console.log($scope.app_level, $scope.profileID);
				console.log(result);
				$scope.competencies = result.data;
				adminFactory.getPMESRoles($scope.app_level).then(function(result2) {
					console.log(result2.data);
					console.log(result2.data.length);
					console.log(result2.data[0].title);
					x = 0;
					if (id == 0) {
						while (result2.data.length > x) {
							$scope.roles.push({
								id: result2.data[x].id,
								title: result2.data[x].title,
								activities: []
							});
							x++;
						}
						/*$scope.roles[0].activities.push({
							id: 0, workActivity: '', enablingOutput: '', terminalOutput: '', competencies: $scope.competencies
						});*/
					} else {
						while (result2.data.length > x) {
							$scope.roles.push({
								id: result2.data[x].id,
								title: result2.data[x].title,
								activities: []
							});
							adminFactory.getPMESProfileWorkActivity(result2.data[x].id, id).then(function(result3) {
								y = 0;
								z = $scope.roles.findIndex(x => x.id === result3.data[0].role_id);
								while (result3.data.length > y) {
									console.log(z);
									$scope.roles[z].activities.push({
										id: result3.data[y].id,
										workActivity: result3.data[y].work_activity,
										enablingOutput: result3.data[y].enabling_output,
										terminalOutput: result3.data[y].terminal_output,
										competencies: result3.data[y].competencies
									});
									y++;
								}
							})
							x++;
						}
					}
				})
			})
		}
		if ($stateParams.id) {
			if ($stateParams.id.substring(0, 1) == 'C') {
				adminFactory.getPMESCompetencies($scope.app_level, $stateParams.id.substr(1)).then(function(result) {
					$scope.ff = result.data;
					console.log($scope.ff);
				})
			} else {
				adminFactory.getPMESCompetencies($scope.app_level, $scope.profileID).then(function(result) {
					$scope.ff = result.data;
					console.log($scope.ff);
				})
			}
		} else {
			adminFactory.getPMESCompetencies($scope.app_level, $scope.profileID).then(function(result) {
				$scope.ff = result.data;
				console.log($scope.ff);
			})
		}

	}

	$scope.addActivity = function(roleIndex) {
		adminFactory.getPMESCompetencies($scope.app_level, 0).then(function(result) {
			$scope.competencies = result.data;
			$scope.roles[roleIndex].activities.push({
				id: 0,
				workActivity: '',
				enablingOutput: '',
				terminalOutput: '',
				competencies: $scope.competencies
			});
		})
	}

	$scope.initActivity = function(index) {
		$scope.selectedRole = index;
		console.log($scope.selectedRole);
		/*if($scope.roles[index].activities.length == 0){
			adminFactory.getPMESCompetencies($scope.app_level, 0).then(function(result){
				$scope.competencies = result.data;
				$scope.roles[index].activities.push({
					workActivity: '', enablingOutput: '', terminalOutput: '', competencies: $scope.competencies
				});
			})
		}*/
	}

	$scope.removeCompetency = function($index) {
		console.log($scope.selectedRole, $index);
		console.log($scope.currentTransactionNo, parseInt($scope.roles[$scope.selectedRole].id));
		console.log($scope.roles[$scope.selectedRole].activities[$index]);
		bootbox.confirm("Are you sure you want to delete the selected work activity?", function(result) {
			if (result) {
				if (parseInt($scope.roles[$scope.selectedRole].activities[$index].id) != 0) {
					adminFactory.deleteWorkActivity(parseInt($scope.roles[$scope.selectedRole].activities[$index].id)).then(function(result) {
						console.log(result);
						$scope.roles[$scope.selectedRole].activities.splice($index, 1);
					})
				} else {
					$scope.roles[$scope.selectedRole].activities.splice($index, 1);
				}
			}
		})
	}

	function validateWorkActivities() {
		console.log($scope.roles);
		$scope.validatedRoles = [];
		$scope.checkCompetencies = [];
		x = 0;
		while ($scope.roles.length > x) {
			roles = $scope.roles[x];
			$scope.validatedRoles.push({
				id: roles.id,
				title: roles.title,
				remarks: true,
				validatedActivities: []
			});
			y = 0;
			while (roles.activities.length > y) {
				activities = roles.activities[y];
				$scope.validatedRoles[x].validatedActivities.push({
					workActivity: false,
					enablingOutput: false,
					terminalOutput: false,
					competencies: false
				});
				if (activities.workActivity != "") {
					$scope.validatedRoles[x].validatedActivities[y].workActivity = true;
				} else {
					$scope.validatedRoles[x].remarks = false;
					y = roles.activities.length;
				}
				if (activities.enablingOutput != "") {
					$scope.validatedRoles[x].validatedActivities[y].enablingOutput = true;
				} else {
					$scope.validatedRoles[x].remarks = false;
					y = roles.activities.length;
				}
				if (activities.terminalOutput != "") {
					$scope.validatedRoles[x].validatedActivities[y].terminalOutput = true;
				} else {
					$scope.validatedRoles[x].remarks = false;
					y = roles.activities.length;
				}
				z = 0;
				q = 0;
				while (activities.competencies.length > z) {
					competencies = activities.competencies[z];
					console.log(competencies);
					if (competencies.selected == true) {
						q = 1;
						$scope.checkCompetencies.push(parseInt(competencies.competency_id));
					}
					z++;
				}
				if (q == 1) {
					$scope.validatedRoles[x].validatedActivities[y].competencies = true;
				}

				try {
					if (!$scope.validatedRoles[x].validatedActivities[y].competencies) {
						$scope.validatedRoles[x].remarks = false;
						y = roles.activities.length;
					}
				} catch ($e) {
					$scope.validatedRoles[x].remarks = false;
					y = roles.activities.length;
				}
				y++;

			}
			x++;
		}
		console.log($scope.roles);
		/*
				console.log($scope.validatedRoles);
				console.log($scope.checkCompetencies);*/
	}


	function competencyWeights() {
		uniqueIDs = Array.from(new Set($scope.checkCompetencies));
		//console.log($scope.checkCompetencies);
		//uniqueIDs = [15, 16];
		console.log(uniqueIDs);
		if ($scope.competencyChart == false) {
			$scope.competencyChart = true;
			$scope.competenciesList = $scope.ff;
			console.log($scope.competenciesList);
			x = 0;
			labels = [];
			values = [];
			while ($scope.competenciesList.length > x) {
				$scope.competenciesList[x].selected = uniqueIDs.includes(parseInt($scope.competenciesList[x].competency_id));
				labels.push($scope.competenciesList[x].title);
				values.push($scope.competenciesList[x].weight);
				x++;
			}
			console.log(labels);
			presets = window.chartColors;
			utils = Samples.utils;
			var ctx = document.getElementById('attendanceChart').getContext('2d');
			Chart.defaults.scale.ticks.beginAtZero = true;
			window.myBar = new Chart(ctx, {
				type: 'horizontalBar',
				data: {
					labels: labels,
					datasets: [{
						label: 'Weights',
						backgroundColor: presets.blue,
						borderColor: presets.blue,
						data: values
					}]
				},
				options: {
					responsive: true,
					legend: {
						position: 'bottom',
					},
					title: {
						display: true,
						text: "Competency Weights"
					}
				}
			});
		} else {
			$scope.competenciesList = $scope.ff;
			x = 0;
			while ($scope.competenciesList.length > x) {
				console.log(uniqueIDs.includes(parseInt($scope.competenciesList[x].competency_id)) + " " + $scope.competenciesList[x].title);
				$scope.competenciesList[x].selected = uniqueIDs.includes(parseInt($scope.competenciesList[x].competency_id));
				x++;
			}
		}
	};

	$scope.weighChange = function($index, value) {
		window.myBar.config.data.datasets[0].data[$index] = value;
		window.myBar.update();
		computeTotalWeight();
	}

	function computeTotalWeight() {
		x = 0;
		$scope.totalCompetency = 0;
		while ($scope.competenciesList.length > x) {
			$scope.totalCompetency = parseFloat($scope.totalCompetency) + parseFloat($scope.competenciesList[x].weight);
			x++;
		}

		if ($scope.totalCompetency.toFixed(2) > 1.00) {
			$scope.weightStat = "red"
		} else {
			$scope.weightStat = "black";
		}
		console.log($scope.totalCompetency.toFixed(2) + " statement = " + ($scope.totalCompetency.toFixed(2) > 1.00));
	}

	$scope.changeStep = function($index) {
		/*if($scope.roles.length != 0 && $scope.position == $scope.currentPosition){
			if($index == 2){
				validateWorkActivities();
				competencyWeights();
			}
			$scope.currentStepName = $scope.steps[$index].stepName;
			$scope.currentStepID = $scope.steps[$index].id;
		}*/
	}

	$scope.saveDraftProfile = function() {
		/*Not Require to complete the fields*/
		if ($scope.profileID == 0) {
			bootbox.confirm({
				message: `<h6>Are you sure that you want to save this draft? You can come back later and edit it.</h6>`,
				buttons: {
					confirm: {
						label: 'Save Draft',
						className: 'btn-primary'
					},
					cancel: {
						label: 'Cancel',
						className: 'btn-danger'
					}
				},
				callback: function(result) {
					if (result) {
						adminFactory.saveProfile($scope.profile, $scope.roles, $scope.competenciesList).then(function(result) {
							console.log(result.data[0].message);
							console.log(result.data[0].profileID);

							$scope.profileID = parseInt(result.data[0].profileID);
							$scope.profile[0].transaction_no = result.data[0].trxNo;
							console.log("profile id is " + $scope.profileID);
							$scope.closeModal();
							if (result.data[0].message == "success") {
								//adminFactory.PMESProfileChangeStatus(parseInt(result.data[0].profileID), 'A', $scope.profile[0].created_by_id, $scope.profile[0].created_by_name, '', 'position-profile', '').then(function(result){
								adminFactory.PMESProfileChangeStatus(parseInt(result.data[0].profileID), 'A', authService.authentication.userAccount, authService.authentication.userFName + " " + authService.authentication.userLName, '', 'position-profile', '').then(function(result) {
									console.log(result);
									if (result.data[0].message == "success") {
										$scope.profileStatus = "A";
										bootbox.alert("Successfully saved as draft");
									} else {
										bootbox.alert("Failed to saved as draft");
									}
								})
							} else {
								bootbox.alert("Failed to saved as draft");
							}
						})
					}
				}
			})
		} else {
			adminFactory.saveCurrentProfile($scope.profileID, $scope.profile, $scope.roles, $scope.competenciesList).then(function(result) {
				console.log(result);
			})
		}

	}

	$scope.saveProfile = function() {
		console.log($scope.profile);
		adminFactory.saveCurrentProfile($scope.profileID, $scope.profile, $scope.roles, $scope.competenciesList).then(function(result) {
			console.log(result);
		})
		/*console.log($scope.profileID);
		console.log($scope.profile);
		console.log($scope.roles);
		console.log($scope.competenciesList);*/

	}

	$scope.submitDraftProfile = function() {
		console.log($scope.profileID, $scope.profile, $scope.roles, $scope.competenciesList)
		/*Require to complete the fields*/
		message = "";
		passed = true;
		x = 0;

		while ($scope.validatedRoles.length > x) {
			if ($scope.validatedRoles[x].remarks == false) {
				message = "Please complete the details in " + $scope.validatedRoles[x].title;
				passed = false;
				console.log(passed);
				x = $scope.validatedRoles.length;
			}
			x++;
		}
		console.log($scope.totalCompetency);
		if ($scope.totalCompetency.toFixed(2) != 1) {
			passed = false;
			message = "Total Competency Weight must be equal to 1";
		} else {
			passed = true;
			y = 0;
			while ($scope.competenciesList.length > y) {
				if ($scope.competenciesList[y].selected == true && $scope.competenciesList[y].weight <= 0) {
					passed = false;
					message = "Please complete the weight of applicable competencies";
				}
				y++;
			}
		}
		adminFactory.saveCurrentProfile($scope.profileID, $scope.profile, $scope.roles, $scope.competenciesList).then(function(result) {
			console.log(result);
		})

		if (passed) {
			getReporting();
			var tplCrop = `<h6>Are you sure that you have fully accomplished the following?</h6>
							<ul>
								<li>Completed the Position information</li>
								<li>Accomplished all the Work Activities</li>
								<li>Assigned the applicable competencies</li>
								<li>Allocated the correct weights</li>
							</ul>
							<h6>Once submitted, you will no longer be able to edit this Position Profile.</h6>
							<h6>Submit to: <select class="form-control" ng-model="profile[0].approver" ng-options="c.rid as c.rName for c in approvers"></select></h6>`;
			var template = angular.element(tplCrop);
			var linkFn = $compile(template);
			var html = linkFn($scope);
			bootbox.confirm({
				message: html,
				buttons: {
					confirm: {
						label: 'Submit for Approval',
						className: 'btn-primary'
					},
					cancel: {
						label: 'Cancel',
						className: 'btn-danger'
					}
				},
				callback: function(result) {
					if (result) {
						console.log($scope.profileID);
						$scope.closeModal();
						adminFactory.getmyHead(authService.authentication.userAccount).then(function(result) {
							if ($scope.profileID == 0) {
								console.log($scope.profile, $scope.roles, $scope.competenciesList);
								adminFactory.saveProfile($scope.profile, $scope.roles, $scope.competenciesList).then(function(result) {
									console.log(result.data);
									if (result.data[0].message == "success") {
										$scope.profileID = parseInt(result.data[0].profileID);
										//adminFactory.PMESProfileChangeStatus($scope.profileID, 'FA', $scope.profile[0].created_by_id, $scope.profile[0].created_by_name, '', 'position-profile', $scope.profile[0].approver).then(function(result){
										adminFactory.PMESProfileChangeStatus($scope.profileID, 'FA', authService.authentication.userAccount, authService.authentication.userFName + " " + authService.authentication.userLName, '', 'position-profile', $scope.profile[0].approver).then(function(result) {
											console.log(result);
											$scope.closeModal();
											if (result.data[0].message == "success") {
												$scope.profileStatus = "FA";
												$scope.edit = false;
												$scope.dvhEdit = false;
												bootbox.alert("Successfully submitted for approval");
											} else {
												bootbox.alert("Failed to submit for approval");
											}
										})
									} else {
										bootbox.alert("Failed to submit for approval");
									}
								})
							} else {
								adminFactory.saveCurrentProfile($scope.profileID, $scope.profile, $scope.roles, $scope.competenciesList).then(function(result) {
									//adminFactory.PMESProfileChangeStatus($scope.profileID, 'FA', $scope.profile[0].created_by_id, $scope.profile[0].created_by_name, '', 'position-profile', $scope.profile[0].approver).then(function(result2){
									adminFactory.PMESProfileChangeStatus($scope.profileID, 'FA', authService.authentication.userAccount, authService.authentication.userFName + " " + authService.authentication.userLName, '', 'position-profile', $scope.profile[0].approver).then(function(result2) {
										if (result2.data[0].message == "success") {
											$scope.profileStatus = "FA";
											$scope.edit = false;
											$scope.dvhEdit = false;
											bootbox.alert("Successfully submitted for approval");
										} else {
											bootbox.alert("Failed to submit for approval");
										}
									})
								})

							}
						})
					}
				}
			})

		} else {
			bootbox.alert(message);
		}

	}

	function getReporting() {
		$scope.approvers = [];
		adminFactory.getReporting(authService.authentication.userAccount).then(function(results) {
			console.log(results.data[0]);
			$scope.approvers = results.data[0];
			$scope.evaluation.approver = $scope.approvers[5].rid;

		})
	}

	$scope.submitProfile = function() {
		adminFactory.getmyHead(authService.authentication.userAccount).then(function(result) {
			if ($scope.profileID == 0) {
				console.log($scope.profile, $scope.roles, $scope.competenciesList);
				adminFactory.saveProfile($scope.profile, $scope.roles, $scope.competenciesList).then(function(result) {
					if (result.data[0].message == "success") {
						$scope.profileID = parseInt(result.data[0].profileID);
						//adminFactory.PMESProfileChangeStatus($scope.profileID, 'FA', $scope.profile[0].created_by_id, $scope.profile[0].created_by_name, '', 'position-profile', '').then(function(result){
						adminFactory.PMESProfileChangeStatus($scope.profileID, 'FA', authService.authentication.userAccount, authService.authentication.userFName + " " + authService.authentication.userLName, '', 'position-profile', '').then(function(result) {
							console.log(result);
							$scope.closeModal();
							if (result.data[0].message == "success") {
								$scope.profileStatus = "FA";
								bootbox.alert("Successfully submitted for approval");
							} else {
								bootbox.alert("Failed to submit for approval");
							}
						})
					} else {
						bootbox.alert("Failed to submit for approval");
					}
				})
			} else {
				//adminFactory.PMESProfileChangeStatus($scope.profileID, 'FA', $scope.profile[0].created_by_id, $scope.profile[0].created_by_name, '', 'position-profile', '').then(function(result){
				adminFactory.PMESProfileChangeStatus($scope.profileID, 'FA', authService.authentication.userAccount, authService.authentication.userFName + " " + authService.authentication.userLName, '', 'position-profile', '').then(function(result) {
					if (result.data[0].message == "success") {
						$scope.profileStatus = "FA";
						bootbox.alert("Successfully submitted for approval");
					} else {
						bootbox.alert("Failed to submit for approval");
					}
				})
			}
		})
	}

	$scope.closeModal = function() {
		bootbox.hideAll();
	}
	$scope.getPMESList = function(status) {
		console.log(authService.authentication.userAccount, status);
		if (status == 'FMA') {
			adminFactory.getPMESMyApproval(authService.authentication.rtable, authService.authentication.rno, authService.authentication.userAccount, 'FA').then(function(result) {
				console.log(result);
				$scope.pmesList = result.data;
			})
		} else if (status == 'X') {
			adminFactory.getApprovedPositionProfiles(authService.authentication.userAccount, 'X').then(function(result) {
				console.log(result);
				$scope.pmesList = result.data;
			})
		} else {
			adminFactory.getPMESList(authService.authentication.userAccount, status).then(function(result) {
				$scope.pmesList = result.data;
				console.log(result);
			})
		}

	}

	$scope.disapproveProfile = function() {
		passed = false;
		//toPrecision

		if ($scope.totalCompetency.toFixed(2) != 1) {
			passed = false;
			message = "Total Competency Weight must be equal to 1";
		} else {
			passed = true;
			y = 0;
			while ($scope.competenciesList.length > y) {
				if ($scope.competenciesList[y].selected == true && $scope.competenciesList[y].weight <= 0) {
					passed = false;
					message = "Please complete the weight of applicable competencies";
				}
				y++;
			}
		}

		if (passed) {
			$scope.disapproveRemarks = "";
			var tplCrop = `<h6>You are about to disapprove this Position Profile. Please state the reasons why and any instructions for correction.</h6>
							<textarea class='form-control' row='3' ng-model='disapproveRemarks' required></textarea>`;
			var template = angular.element(tplCrop);
			var linkFn = $compile(template);
			var html = linkFn($scope);

			bootbox.confirm({
				message: html,
				buttons: {
					confirm: {
						label: 'Disapprove',
						className: 'btn-primary'
					},
					cancel: {
						label: 'Cancel',
						className: 'btn-danger'
					}
				},
				callback: function(result) {
					if (result) {

						if ($scope.disapproveRemarks == "") {
							alert("Please input remarks");
							return false;
						} else {
							$scope.closeModal();
							adminFactory.PMESProfileChangeStatus($scope.profileID, 'D', authService.authentication.userAccount, authService.authentication.userFName + " " + authService.authentication.userLName, $scope.disapproveRemarks, 'position-profile', '').then(function(result) {
								if (result.data[0].message == "success") {
									adminFactory.saveCurrentProfile($scope.profileID, $scope.profile, $scope.roles, $scope.competenciesList).then(function(result) {
										console.log(result);
										$scope.profileStatus = "D";
										$scope.edit = false;
										bootbox.alert("Successfully Disapproved the Position Profile");
									})
								} else {
									bootbox.alert("Failed to Disapproved the Position Profile");
								}
							})
						}

					}
				}
			})
		} else {
			bootbox.alert(message);
		}



	}

	$scope.approveProfile = function() {
		passed = false;
		//toPrecision

		if ($scope.totalCompetency.toFixed(2) != 1) {
			passed = false;
			message = "Total Competency Weight must be equal to 1";
		} else {
			passed = true;
			y = 0;
			while ($scope.competenciesList.length > y) {
				if ($scope.competenciesList[y].selected == true && $scope.competenciesList[y].weight <= 0) {
					passed = false;
					message = "Please complete the weight of applicable competencies";
				}
				y++;
			}
		}
		if (passed) {
			bootbox.confirm({
				message: `<h6>You are about to approve this Position Profile. Are you sure that you have fully reviewed the following?</h6>
							<ul>
								<li>Position information</li>
								<li>All the Work Activities</li>
								<li>All the applicable competencies</li>
								<li>Correctly allocated weights</li>
							</ul>
						  <h6>Once approved, this Position Profile will be finalized for performance evaluation.</h6>`,
				buttons: {
					confirm: {
						label: 'Approve',
						className: 'btn-primary'
					},
					cancel: {
						label: 'Cancel',
						className: 'btn-danger'
					}
				},
				callback: function(result) {
					if (result) {
						$scope.closeModal();
						adminFactory.PMESProfileChangeStatus($scope.profileID, 'X', authService.authentication.userAccount, authService.authentication.userFName + " " + authService.authentication.userLName, '', 'position-profile', '').then(function(result) {
							if (result.data[0].message == "success") {
								adminFactory.saveCurrentProfile($scope.profileID, $scope.profile, $scope.roles, $scope.competenciesList).then(function(result) {
									console.log(result);
									$scope.profileStatus = "X";
									$scope.edit = false;
									bootbox.alert("Successfully Approved the Position Profile");
								})
							} else {
								bootbox.alert("Failed to Approved the Position Profile");
							}
						})
					}
					return true;
				}
			})
		} else {
			bootbox.alert(message);
		}

	}


	$scope.enableEdit = function() {
		$scope.edit = true;
	}

	$scope.cloneProfile = function(profileID, positionName, dept_id, app_level) {
		$scope.positionList = [];
		$scope.appLevel = app_level;
		$scope.cloneData = {
			profileID: profileID,
			positionName: positionName,
			dept_id: dept_id,
			app_level: app_level
		};
		console.log(app_level,"tobe sent")

		adminFactory.getPositionList(dept_id, 0).then(function(result4) {
			x = 0;
			while (result4.data.length > x) {
				if (parseInt(result4.data[x].level) == parseInt(app_level)) {
					$scope.positionList.push({
						id: result4.data[x].id,
						pos_title: result4.data[x].pos_title,
						dept_id: result4.data[x].dept_id,
						div_id: result4.data[x].div_id
					});
				}
				x++;
			}
			$scope.clone_positionID = "";
			var tplCrop = `<h6>You are about to clone this Position Profile. This will create a copy of the current profile which you can save or edit as a separate Position Profile.</h6>
							<fieldset><div class="col-md-6" style="padding: 0;">
								<h6><strong>Position Profile:</strong></h6>
								{{ cloneData.positionName }}
							</div>
							</fieldset>`;
			var template = angular.element(tplCrop);
			var linkFn = $compile(template);
			var html = linkFn($scope);

			bootbox.confirm({
				message: html,
				buttons: {
					confirm: {
						label: 'Clone this Profile',
						className: 'btn-primary'
					},
					cancel: {
						label: 'Cancel',
						className: 'btn-danger'
					}
				},
				callback: function(result) {
					if (result) {
						console.log("clone go to position profiling");
						$state.go('pmes-new-profile', {
							id: 'C' + profileID,
							cloneID: $scope.clone_positionID,
							cloneLevel: $scope.appLevel
						});
					}
				}
			})
		})
	}

	$scope.deleteProfile = function(id) {
		console.log(id);
		bootbox.confirm("Are you sure that you want to permanently delete this draft position profile?", function(ans) {
			if (ans) {
				adminFactory.deletePositionProfile(id).then(function(result) {
					console.log(result);
					if (result.data[0].message == 'success') {
						$scope.status_type = 'A';
						adminFactory.getPMESList(authService.authentication.userAccount, $scope.status_type).then(function(result2) {
							$scope.pmesList = result2.data;
						})
					} else {
						bootbox.alert("Failed to delete position profile");
					}

				})
			}
		})
	}

	$scope.viewRemarks = function(remarks) {
		bootbox.alert("<strong>APPROVER'S COMMENT</strong>: <br/>" + remarks);
	}

	$scope.viewDescription = function(title, desc) {
		bootbox.alert("<strong>" + title + "</strong>: <br/>" + desc);
	}

})


app.directive('input', [function() {
	return {
		restrict: 'E',
		require: '?ngModel',
		link: function(scope, element, attrs, ngModel) {
			if (
				'undefined' !== typeof attrs.type &&
				'number' === attrs.type &&
				ngModel
			) {
				ngModel.$formatters.push(function(modelValue) {
					return Number(modelValue);
				});

				ngModel.$parsers.push(function(viewValue) {
					return Number(viewValue);
				});
			}
		}
	}
}]);