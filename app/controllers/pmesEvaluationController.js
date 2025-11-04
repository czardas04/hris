app.controller('pmesEvaluationController', function($scope, $rootScope, $state, $location, adminFactory, authService, $compile, $stateParams, $timeout) {
	$scope.pageTitle = ""; 
	$scope.currentStep = 1;
	$today = moment().format("YYYY-MM-DD");
	$scope.evaluationList = [];


	$scope.positionLevel = "";
	$scope.evaluation_status = "";
	$scope.evaluation = {
		appraiser_id: authService.authentication.userAccount,
		appraiser_name: authService.authentication.userFName + " " + authService.authentication.userLName,
		position: [],
		review_type: "",
		others: "",
		purpose: "",
		period_from: new Date($today),
		period_to: new Date($today),
		overAllRating: 0,
		ratingDescription: ""
	};
	$scope.evaluation_id = 0;
	$scope.s3 = {
		notable: "",
		strength: "",
		opportunity: "",
		overallComments: ""
	};
	$scope.employees = [];
	$scope.positionProfiles = [];
	$scope.competencies = [];
	//$scope.ratingDescription = "";
	$scope.ratingColor = "";
	$scope.enableEditing = true;
	//$scope.overAllRating = 0;

	// New: view mode toggle and activity-first projection
	$scope.rateBy = 'activity'; // 'activity' | 'competency'
	$scope.activitiesMap = {}; // key -> { id, work_activity, enabling_output, terminal_output, roles: {}, links: [] }
	$scope.activitiesList = []; // array of activities for rendering
	$scope.activityAverages = {}; // key -> average score
	$scope.roleAverages = {}; // { [activityId]: { individual: num, team: num, supervisory: num } }

	// Helper to (re)build Activity -> Competencies projection from existing competency-first data
	function rebuildActivitiesView() {
		try {
			$scope.activitiesMap = {};
			$scope.activitiesList = [];
			$scope.activityAverages = {};
			$scope.roleAverages = {};
			if (!$scope.competencies || !$scope.competencies.length) return;
			for (var cIdx = 0; cIdx < $scope.competencies.length; cIdx++) {
				var comp = $scope.competencies[cIdx];
				if (!comp || !comp.work_activities) continue;
				var groups = [
					{ key: 'individualRoles', role: 'individual' },
					{ key: 'teamRoles', role: 'team' },
					{ key: 'supervisoryRoles', role: 'supervisory' }
				];
				for (var g = 0; g < groups.length; g++) {
					var grp = groups[g];
					var list = (comp.work_activities && comp.work_activities[grp.key]) || [];
					for (var i = 0; i < list.length; i++) {
						var act = list[i] || {};
						// Prefer stable id if present
						var key = act.transaction_no || act.id || (act.work_activity + '|' + (act.enabling_output || '') + '|' + (act.terminal_output || ''));
						if (!$scope.activitiesMap[key]) {
							$scope.activitiesMap[key] = {
								id: key,
								work_activity: act.work_activity || '',
								enabling_output: act.enabling_output || '',
								terminal_output: act.terminal_output || '',
								roles: {},
								links: []
							};
							$scope.activitiesList.push($scope.activitiesMap[key]);
						}
						$scope.activitiesMap[key].roles[grp.role] = true;
						var linkObj = {
							compIndex: cIdx,
							compId: comp.competency_id,
							compTitle: comp.title,
							compRemarks: (comp.remarks || comp.remarks2 || ''), // competency description for dialog
							weight: comp.weight,
							roleType: grp.role,
							activityId: key,
							act: act // keep reference; updating here updates original structure
						};
						$scope.activitiesMap[key].links.push(linkObj);
						// set global index within links array for dialog binding
						linkObj.globalIndex = $scope.activitiesMap[key].links.length - 1;

						// For average calculation per activity
						if (!$scope.activityAverages[key]) $scope.activityAverages[key] = { sum: 0, count: 0 };
						var v = parseFloat(act.rating2);
						if (!isNaN(v)) {
							$scope.activityAverages[key].sum += v;
							$scope.activityAverages[key].count++;
						}
					}
				}
			}
			// Finalize averages
			Object.keys($scope.activityAverages).forEach(function(key){
				var obj = $scope.activityAverages[key];
				obj.avg = obj.count ? (obj.sum / obj.count).toFixed(2) : '0.00';
			});
			// Compute role averages for each activity
			Object.keys($scope.activitiesMap).forEach(function(key){
				computeRoleAverages(key);
			});
		} catch (e) {
			console.error('rebuildActivitiesView error', e);
		}
	}
	// Compute and update average per role for a specific activity
	function computeRoleAverages(activityId) {
		try {
			var act = $scope.activitiesMap[activityId];
			if (!act) return;
			var sums = { individual: 0, team: 0, supervisory: 0 };
			var counts = { individual: 0, team: 0, supervisory: 0 };
			(act.links || []).forEach(function(link){
				var v = parseFloat(link.act.rating2);
				if (!isNaN(v)) { sums[link.roleType] += v; counts[link.roleType]++; }
			});
			$scope.roleAverages[activityId] = {
				individual: counts.individual ? (sums.individual / counts.individual) : 0,
				team: counts.team ? (sums.team / counts.team) : 0,
				supervisory: counts.supervisory ? (sums.supervisory / counts.supervisory) : 0
			};
		} catch (e) {
			console.error('computeRoleAverages error', e);
		}
	}

	// Keep activities view in sync whenever competencies/work_activities change
	$scope.$watch('competencies', function() { rebuildActivitiesView(); }, true);

	$scope.switchRateView = function(mode) {
		$scope.rateBy = mode === 'competency' ? 'competency' : 'activity';
	};

	// Helper to check if any activity applies to a given role
	$scope.hasActivitiesForRole = function(role) {
		if (!$scope.activitiesList || !$scope.activitiesList.length) return false;
		for (var i = 0; i < $scope.activitiesList.length; i++) {
			var a = $scope.activitiesList[i];
			if (a && a.roles && a.roles[role]) return true;
		}
		return false;
	};

	// Show dialog for activity details (all competencies/roles for that activity)
	$scope.showActivityDialog = function(activity) {
		if (!activity) return;
		// initialize role averages for this activity
		computeRoleAverages(activity.id);
		// Normalize multi-line texts so new lines render properly in HTML
		var enablingText = (activity.enabling_output || '').replace(/\r\n|\r|\n/g, '\n');
		var terminalText = (activity.terminal_output || '').replace(/\r\n|\r|\n/g, '\n');
		var tpl = '<fieldset>' +
			'<div style="max-height: 70%; overflow-y: auto;">';
		var roles = { individual: [], team: [], supervisory: [] };
		activity.links.forEach(function(link){
			roles[link.roleType] = roles[link.roleType] || [];
			roles[link.roleType].push(link);
		});
		Object.keys(roles).forEach(function(role){
			if (roles[role] && roles[role].length) {
				// Sticky header with role title and role average (numeric + stars)
				tpl += '<div style="position: sticky; top: 0; background: #fff; z-index: 2; border-bottom: 1px solid #eee; padding: 8px 10px;">' +
					'<div style="display:flex; align-items:center; justify-content: space-between; gap: 12px;">' +
						'<div><h3 style="margin: 0;"><strong>' + role.charAt(0).toUpperCase() + role.slice(1) + ' Contributor Role</strong></h3></div>' +
						'<div style="display:flex; align-items:center; gap: 10px;">' +
							'<span style="font-weight:bold;">Avg:</span>' +
							'<span>{{ roleAverages[\'' + activity.id + '\'][\'' + role + '\'] | number: 2 }}</span>' +
							'<ng-rate-it ng-model="roleAverages[\'' + activity.id + '\'][\'' + role + '\']" read-only="true" resetable="false" min="0" max="5" step="0.1" star-width="16" star-height="16"></ng-rate-it>' +
						'</div>' +
					'</div>' +
					// Activity info inside sticky header
					'<table class="table" style="font-size: 12px; margin: 8px 0 0 0; table-layout: fixed;">' +
						'<thead><tr>' +
							'<th width="33%">Work Activity</th>' +
							'<th width="33%">Enabling Output</th>' +
							'<th width="34%">Terminal Output</th>' +
						'</tr></thead>' +
						'<tbody><tr>' +
							'<td><strong>' + (activity.work_activity || '') + '</strong></td>' +
							'<td><div style="white-space: pre-line; word-break: break-word; line-height: 1.3;">' + enablingText + '</div></td>' +
							'<td><div style="white-space: pre-line; word-break: break-word; line-height: 1.3;">' + terminalText + '</div></td>' +
						'</tr></tbody>' +
					'</table>' +
				'</div>';

				// Details table
				tpl += '<table class="table" style="font-size: 12px; table-layout: fixed;"><thead><tr>' +
					'<th width="25%">Competency</th>' +
					'<th width="35%">Description</th>' +
					'<th width="20%">Rating</th>' +
					'<th width="20%">Remarks</th>' +
				'</tr></thead><tbody>';
				roles[role].forEach(function(link){
					var gIdx = (typeof link.globalIndex === 'number') ? link.globalIndex : activity.links.indexOf(link);
					tpl += '<tr>' +
						'<td>' + link.compTitle + '</td>' +
						'<td><div style="white-space: pre-line; word-break: break-word; line-height: 1.3;">' + ((link.compRemarks || '').replace(/\r\n|\r|\n/g, '\n')) + '</div></td>' +
						'<td>' +
							'<div class="col-md-6">' +
								'<input type="number" class="form-control" ng-model="activitiesMap[\'' + activity.id + '\'].links[' + gIdx + '].act.rating2" min="0" max="5" step="0.01" ng-change="updateRatingByActivity(activitiesMap[\'' + activity.id + '\'].links[' + gIdx + '])" ng-disabled="!enableEditing">' +
							'</div>' +
							'<div class="col-md-6">' +
								'<ng-rate-it ng-model="activitiesMap[\'' + activity.id + '\'].links[' + gIdx + '].act.rating" rated="weightChangeByActivity(activitiesMap[\'' + activity.id + '\'].links[' + gIdx + '])" resetable="false" min="0" max="5" step="0.2" read-only="!enableEditing"></ng-rate-it>' +
							'</div>' +
						'</td>' +
						'<td>' +
							'<textarea rows="2" class="form-control" ng-model="activitiesMap[\'' + activity.id + '\'].links[' + gIdx + '].act.remarks" ng-disabled="!enableEditing"></textarea>' +
						'</td>' +
					'</tr>';
				});
				tpl += '</tbody></table>';
			}
		});
		tpl += '</div>';
		tpl += '<div class="col-md-12" style="padding: 0;"><hr/>' +
			'<button class="btn btn-danger" ng-click="closeModal()">Close</button>' +
			'<button class="btn btn-primary" ng-click="concatRemarksByActivity(activity.id)" ng-show="false">Insert Notes as Remarks..</button>' +
		'</div></fieldset>';
		var template = angular.element(tpl);
		var linkFn = $compile(template);
		var html = linkFn($scope);
		bootbox.dialog({ className: "dialogWide", message: html, onEscape: true });
	};

	$scope.concatRemarksByActivity = function(activityId) {
		var activity = $scope.activitiesMap[activityId];
		if (!activity) return;
		activity.links.forEach(function(link){
			if (link.act.remarks) {
				if (!link.act.remarksSummary) link.act.remarksSummary = '';
				link.act.remarksSummary += link.act.remarks + '\n';
			}
		});
	};

	// Compute a competency's average and update chart/overall
	function computeCompetencyAverage(compIndex) {
		try {
			var comp = $scope.competencies[compIndex];
			if (!comp || !comp.work_activities) return;
			var rawScores = 0, count = 0;
			['individualRoles','teamRoles','supervisoryRoles'].forEach(function(group){
				var arr = (comp.work_activities && comp.work_activities[group]) || [];
				for (var i = 0; i < arr.length; i++) {
					var v = parseFloat(arr[i].rating2);
					if (!isNaN(v)) { rawScores += v; count++; }
				}
			});
			var averageRawScore = count ? (rawScores / count) : 0;
			comp.rating2 = parseFloat(averageRawScore).toFixed(2);
			comp.rating = parseFloat(averageRawScore).toFixed(2);
			if (window.myBar && window.myBar.config && window.myBar.config.data && window.myBar.config.data.datasets && window.myBar.config.data.datasets[0]) {
				var weightedScore = parseFloat(averageRawScore).toFixed(2) * parseFloat(comp.weight || 0).toFixed(2);
				window.myBar.config.data.datasets[0].data[compIndex] = parseFloat(weightedScore).toFixed(2);
				window.myBar.update();
			}
			updateOverAllRating();
		} catch (e) {
			console.error('computeCompetencyAverage error', e);
		}
	}

	// Compute and update average for a specific activity across all its competency links
	function computeActivityAverage(activityId) {
		try {
			var act = $scope.activitiesMap[activityId];
			if (!act) return;
			var sum = 0, count = 0;
			(act.links || []).forEach(function(link){
				var v = parseFloat(link.act.rating2);
				if (!isNaN(v)) { sum += v; count++; }
			});
			$scope.activityAverages[activityId] = $scope.activityAverages[activityId] || { sum: 0, count: 0, avg: '0.00' };
			$scope.activityAverages[activityId].sum = sum;
			$scope.activityAverages[activityId].count = count;
			$scope.activityAverages[activityId].avg = count ? (sum / count).toFixed(2) : '0.00';
		} catch (e) {
			console.error('computeActivityAverage error', e);
		}
	}

	// Update handlers for activity-first inputs
	$scope.updateRatingByActivity = function(link) {
		if (!link || !link.act) return;
		var v = parseFloat(link.act.rating2);
		if (!isNaN(v)) link.act.rating = parseFloat(v).toFixed(2);
		computeCompetencyAverage(link.compIndex);
		if (link.activityId) computeActivityAverage(link.activityId);
		if (link.activityId) computeRoleAverages(link.activityId);
	};
	$scope.weightChangeByActivity = function(link) {
		if (!link || !link.act) return;
		var v = parseFloat(link.act.rating);
		if (!isNaN(v)) link.act.rating2 = parseFloat(v).toFixed(2);
		computeCompetencyAverage(link.compIndex);
		if (link.activityId) computeActivityAverage(link.activityId);
		if (link.activityId) computeRoleAverages(link.activityId);
	};
	init();

	function init() {
		console.log($scope.evaluation.period_from);
		$scope.positionLevel = authService.authentication.position;
		$scope.rateChart = false;
		if ($location.url() == '/pmes/pmes-new-evaluation' || $location.url() == '/pmes/pmes-performance-evaluation') {
			if ($stateParams.id) {
				adminFactory.getEvaluationDetails($stateParams.id).then(function(result) {
					$scope.steps = [{
						id: 0,
						stepName: 'Appraisee and Position Profile'
					}, {
						id: 1,
						stepName: 'Competencies'
					}, {
						id: 2,
						stepName: 'Remarks'
					}, ];
					console.log(result);
					$scope.evaluation = result.data[0].evaluation[0];
					$scope.evaluation_status = result.data[0].evaluation[0].status;
					console.log($scope.evaluation_status);
					$scope.competencies = result.data[0].competencies;
					console.log($scope.competencies);
					$scope.s3 = result.data[0].section3[0];
					$scope.evaluation.period_from = new Date($scope.evaluation.period_from);
					$scope.evaluation.period_to = new Date($scope.evaluation.period_to);
					$scope.evaluation_id = parseInt($scope.evaluation.evaluation_id);
					console.log($scope.evaluation);
					console.log($scope.competencies);
					console.log($scope.s3);
					$scope.currentStepName = $scope.steps[0].stepName;
					$scope.currentStepID = 0;

					adminFactory.getMyEmployees(authService.authentication.userAccount).then(function(result) {
						console.log(result.data);
						$scope.employees = result.data;
					})
					adminFactory.getDeptPosProfile(authService.authentication.userAccount, 'X').then(function(result) {
						$scope.positionProfiles = result.data;
						console.log($scope.positionProfiles);
					})

					if ($scope.evaluation_status == 'FA') {
						if ($scope.positionLevel == 'dh' || $scope.positionLevel == 'ch') {
							$scope.enableEditing = true;
						} else {
							$scope.enableEditing = false;
						}
						$scope.pageTitle = "Evaluation - For Approval";
					} else {
						$scope.pageTitle = "Performance Evaluation";
						if ($scope.evaluation_status == 'FD' || $scope.evaluation_status == 'X' || $scope.evaluation_status == 'F') {
							$scope.enableEditing = false;
						}
					}

				})

			} else {
				console.log($stateParams);
				if ($stateParams.review_type == 1) {
					$scope.evaluation.review_type = 1;
					$scope.evaluation.period_from = new Date(moment($stateParams.period_from).format());
					$scope.evaluation.period_to = new Date(moment($stateParams.period_to).format());
					$scope.evaluation.purpose = "ANNUAL PERFORMANCE EVALUATION";
				}
				if ($scope.positionLevel == 'dh' || $scope.positionLevel == 'dvh' || $scope.positionLevel == 'ch') {
					$scope.pageTitle = "New Evaluation";
					$scope.steps = [{
						id: 0,
						stepName: 'Select Appraisee and Position Profile'
					}, {
						id: 1,
						stepName: 'Rate Competencies'
					}, {
						id: 2,
						stepName: 'Input Remarks'
					}, ];
					$scope.evaluation_status = "A";
					$scope.currentStepName = $scope.steps[0].stepName;
					$scope.currentStepID = 0;
					adminFactory.getMyEmployees(authService.authentication.userAccount).then(function(result) {
						console.log(result.data);
						$scope.employees = result.data;
					})
					adminFactory.getDeptPosProfile(authService.authentication.userAccount, 'X').then(function(result) {
						$scope.positionProfiles = result.data;
						console.log($scope.positionProfiles);
					})
				} else {
					$state.go('pmes-evaluation');
				}
			}

		} else {
			/*$scope.status = [
				{ status_type: 'A', status_desc: 'DRAFT'},
				{ status_type: 'FA', status_desc: 'SUBMITTED'},
				{ status_type: 'X', status_desc: 'APPROVED'},
			];

			$scope.status_type = $scope.status[0].status_type;
			adminFactory.getEvaluationList(authService.authentication.userAccount, 'A').then(function(result){
				$scope.evaluationList = result.data;
			})
			*/

			if ($scope.positionLevel == 'ch' || $scope.positionLevel == 'dh' || $scope.positionLevel == 'dvh') {
				$scope.status = [{
					status_type: 'A',
					status_desc: 'DRAFT'
				}, {
					status_type: 'FA',
					status_desc: 'SUBMITTED'
				}, {
					status_type: 'FMA',
					status_desc: 'FOR MY APPROVAL'
				}, {
					status_type: 'FD',
					status_desc: 'APPROVED - FOR DISCUSSION'
				}, {
					status_type: 'X',
					status_desc: 'DISCUSSED'
				}, {
					status_type: 'FMC',
					status_desc: 'FOR MY CERTIFICATION'
				}, {
					status_type: 'F',
					status_desc: 'FINALIZED'
				}];
				if ($scope.positionLevel == 'dh' || $scope.positionLevel == 'ch') {
					$scope.status_type = 'FMA';
					adminFactory.getPMESMyApprovalEvaluation(authService.authentication.rtable, authService.authentication.rno, authService.authentication.userAccount, 'FA').then(function(result) {
						$scope.evaluationList = result.data;
						console.log($scope.evaluationList);
					})
				} else {
					$scope.status_type = $stateParams.status;
					adminFactory.getEvaluationList(authService.authentication.userAccount, $scope.status_type).then(function(result) {
						console.log(result.data);
						$scope.evaluationList = result.data;
					})
				}
			}
			/*else if($scope.positionLevel == 'sh'){
							$scope.status = [
								{ status_type: 'FMC', status_desc: 'FOR MY CERTIFICATION'},
								{ status_type: 'F', status_desc: 'FINALIZED'}
							];
							$scope.status_type = 'FMC';
						}*/
			else {
				$scope.status = [
				// {
				// 	status_type: 'FD',
				// 	status_desc: 'APPROVED - FOR DISCUSSION'
				// }, 
				{
					status_type: 'FMC',
					status_desc: 'FOR MY CERTIFICATION'
				}, {
					status_type: 'F',
					status_desc: 'FINALIZED'
				}];
				$scope.status_type = 'FMC';
				adminFactory.getEvaluationDiscussion(authService.authentication.userAccount).then(function(result) {
					$scope.evaluationList = result.data;
				})
			}
		}
	}

	$scope.getEvaluationList = function(status) {
		$scope.evaluationList = [];

		if (status == 'FMA') {
			adminFactory.getPMESMyApprovalEvaluation(authService.authentication.rtable, authService.authentication.rno, authService.authentication.userAccount, 'FA').then(function(result) {
				$scope.evaluationList = result.data;
			})
		} else if (status == 'X') {
			adminFactory.getApprovedEvaluation(authService.authentication.userAccount, status, $scope.positionLevel).then(function(result) {
				$scope.evaluationList = result.data;
			})
		} else if (status == 'FMC') {
			adminFactory.getEvaluationConcur(authService.authentication.userAccount).then(function(result) {
				$scope.evaluationList = result.data;
			})
		} else {
			if ($scope.positionLevel == 'dh' || $scope.positionLevel == 'dvh' || $scope.positionLevel == 'ch') {
				adminFactory.getEvaluationList(authService.authentication.userAccount, status).then(function(result) {
					console.log(result.data);
					$scope.evaluationList = result.data;
				})
			} else {
				adminFactory.getMyApprovedEvaluation(authService.authentication.userAccount, status).then(function(result) {
					$scope.evaluationList = result.data;
				})
			}

		}
	}
	/*
		$scope.complete= function(){
		    $( "#employees" ).autocomplete({
		      source: $scope.employees
		    });
		    console.log($( "#employees" ));
		}
	*/
	$scope.getPositionDetails = function(positionData) {
		$scope.evaluation.department = positionData.dept_name;
		$scope.evaluation.department_id = positionData.dept_id;
		console.log(positionData);
	}

	$scope.nextStep = function(currentStep) {
		if (currentStep == 0) {
			if ($scope.evaluation_id) {
				$scope.currentStepName = $scope.steps[currentStep + 1].stepName;
				$scope.currentStepID = $scope.steps[currentStep + 1].id;
				competencyWeights();
				updateOverAllRating();
			} else if ($scope.evaluation.employee && $scope.evaluation.position && $scope.evaluation.review_type && $scope.evaluation.period_from && $scope.evaluation.period_to) {
				$scope.currentStepName = $scope.steps[currentStep + 1].stepName;
				$scope.currentStepID = $scope.steps[currentStep + 1].id;
				if ($scope.competencies.length == 0) {
					getCompetencies($scope.evaluation.position.app_level, $scope.evaluation.position.id);
				}
			} else {
				bootbox.alert("Please complete the details");
			}
		} else if (currentStep == 1) {
			$scope.currentStepName = $scope.steps[currentStep + 1].stepName;
			$scope.currentStepID = $scope.steps[currentStep + 1].id;
		}
		/*$scope.currentStepName = $scope.steps[currentStep + 1].stepName;
		$scope.currentStepID = $scope.steps[currentStep + 1].id;
		console.log($scope.evaluation.position.id);
		getCompetencies($scope.evaluation.position.app_level, $scope.evaluation.position.id);*/

	}

	$scope.previousStep = function(currentStep) {
		$scope.currentStepName = $scope.steps[currentStep - 1].stepName;
		$scope.currentStepID = $scope.steps[currentStep - 1].id;
	}

	$scope.compSelection = function(index) {
		$scope.selectedComp = index;
	}

	function getCompetencies(app_level, id) {
		level = "RNF"
		if (app_level == 1) {
			level = "HD";
		}

		adminFactory.getPMESCompetencies(level, id).then(function(result) {
			x = 0;
			console.log(result);
			while (result.data.length > x) {
				if (parseFloat(result.data[x].weight) > parseFloat(0)) {
					//applicables
					$scope.competencies.push({
						title: result.data[x].title,
						remarks: result.data[x].remarks2,
						weight: result.data[x].weight,
						profile_id: result.data[x].profile_id,
						competency_id: result.data[x].competency_id,
						comment: "",
						work_activities: {
							hasData: true,
							individualRoles: [],
							teamRoles: [],
							supervisoryRoles: []
						}
					});
				}
				x++;
			}
			competencyWeights();
			x = 0;
			$scope.individualRoles = [];
			$scope.teamRoles = [];
			$scope.supervisoryRoles = [];
			while ($scope.competencies.length > x) {
				getWorkActivities($scope.evaluation.position.transaction_no, $scope.competencies[x].competency_id, level, x);
				x++;
			}
		})


	}

	function getWorkActivities(transaction_no, competency_id, level, index) {
		console.log(transaction_no, competency_id);
		adminFactory.getProfileWorkActivities(transaction_no, competency_id).then(function(result2) {
			$scope.individualRoles = [];
			$scope.teamRoles = [];
			$scope.supervisoryRoles = [];
			console.log(result2);
			adminFactory.getPMESRoles(level).then(function(result3) {
				console.log(result3);
				z = 0;
				while (result3.data.length > z) {
					y = 0;
					while (result2.data.length > y) {
						if (z == 0 && result2.data[y].role_id == result3.data[z].id) {
							$scope.competencies[index].work_activities.individualRoles.push({
								id: result2.data[y].id,
								role_id: result2.data[y].role_id,
								work_activity: result2.data[y].work_activity,
								enabling_output: result2.data[y].enabling_output,
								terminal_output: result2.data[y].terminal_output,
								rating: 0,
								rating2: 0,
								remarks: ""
							});
						} else if (z == 1 && result2.data[y].role_id == result3.data[z].id) {
							$scope.competencies[index].work_activities.teamRoles.push({
								id: result2.data[y].id,
								role_id: result2.data[y].role_id,
								work_activity: result2.data[y].work_activity,
								enabling_output: result2.data[y].enabling_output,
								terminal_output: result2.data[y].terminal_output,
								rating: 0,
								rating2: 0,
								remarks: ""
							});
						} else if (z == 2 && result2.data[y].role_id == result3.data[z].id) {
							$scope.competencies[index].work_activities.supervisoryRoles.push({
								id: result2.data[y].id,
								role_id: result2.data[y].role_id,
								work_activity: result2.data[y].work_activity,
								enabling_output: result2.data[y].enabling_output,
								terminal_output: result2.data[y].terminal_output,
								rating: 0,
								rating2: 0,
								remarks: ""
							});
						}
						y++;
					}
					z++;
				}
				$scope.competencies[index].work_activities.hasData = true;

			})

		});
	}

	function competencyWeights() {
		if ($scope.rateChart == false) {
			$scope.rateChart = true;
			$scope.competenciesList = $scope.competencies;
			console.log($scope.competenciesList)
			x = 0;
			labels = [];
			values = [];

			if ($scope.evaluation_id) {
				while ($scope.competenciesList.length > x) {
					labels.push($scope.competenciesList[x].title);
					j = parseFloat($scope.competenciesList[x].rating) * parseFloat($scope.competenciesList[x].weight);
					values.push(parseFloat(j).toFixed(2));
					x++;
				}
			} else {
				while ($scope.competenciesList.length > x) {
					labels.push($scope.competenciesList[x].title);
					values.push(0);
					x++;
				}
			}
			console.log(labels);
			presets = window.chartColors;
			utils = Samples.utils;
			var ctx = document.getElementById('rateChart').getContext('2d');
			Chart.defaults.scale.ticks.beginAtZero = true;
			window.myBar = new Chart(ctx, {
				type: 'horizontalBar',
				data: {
					labels: labels,
					datasets: [{
						label: 'Weighted Score',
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
						text: "Competency Ratings (Raw Score x Weight)"
					}
				}
			});
		} else {
			/*$scope.competenciesList = $scope.competencies;
			console.log($scope.competenciesList)
			x = 0;
			while($scope.competenciesList.length > x){
				console.log(uniqueIDs.includes(parseInt($scope.competenciesList[x].competency_id)) + " " + $scope.competenciesList[x].title);
				$scope.competenciesList[x].selected = uniqueIDs.includes(parseInt($scope.competenciesList[x].competency_id));
				x++;
			}*/
		}
	};

	$scope.weightChange = function($index, rawScore, weight, roleType) {
		console.log($index, rawScore, weight);
		/*window.myBar.config.data.datasets[0].data[$index] = parseFloat(rawScore).toFixed(2) * parseFloat(weight).toFixed(2);
		window.myBar.update();
		$scope.competencies[$index].rating2 = parseFloat(rawScore).toFixed(2);
		updateOverAllRating();*/
		if (roleType == 'individual') {
			$scope.competencies[$scope.activitySelected].work_activities.individualRoles[$index].rating2 = parseFloat(rawScore).toFixed(2);
		} else if (roleType == 'team') {
			$scope.competencies[$scope.activitySelected].work_activities.teamRoles[$index].rating2 = parseFloat(rawScore).toFixed(2);
		} else if (roleType == 'supervisory') {
			$scope.competencies[$scope.activitySelected].work_activities.supervisoryRoles[$index].rating2 = parseFloat(rawScore).toFixed(2);
		}
		getAverageRawScore();
	}

	function updateOverAllRating() {
		console.log("updating...");
		//$scope.overAllRating = 0;
		$scope.evaluation.overAllRating = 0;
		x = 0;
		while (window.myBar.config.data.datasets[0].data.length > x) {
			console.log($scope.evaluation.overAllRating);
			j = parseFloat($scope.evaluation.overAllRating) + parseFloat(window.myBar.config.data.datasets[0].data[x]);
			$scope.evaluation.overAllRating = parseFloat(j).toFixed(2);
			x++;
		}
		if (parseFloat($scope.evaluation.overAllRating) >= 4.71) {
			$scope.evaluation.ratingDescription = "OUTSTANDING";
			$scope.ratingColor = "green";
		} else if (parseFloat($scope.evaluation.overAllRating) >= 3.71) {
			$scope.evaluation.ratingDescription = "VERY SATISFACTORY";
			$scope.ratingColor = "green";
		} else if (parseFloat($scope.evaluation.overAllRating) >= 3.00) {
			$scope.evaluation.ratingDescription = "SATISFACTORY";
			$scope.ratingColor = "green";
		} else if (parseFloat($scope.evaluation.overAllRating) >= 2.00) {
			$scope.evaluation.ratingDescription = "UNSATISFACTORY";
			$scope.ratingColor = "red";
		} else {
			$scope.evaluation.ratingDescription = "POOR";
			$scope.ratingColor = "red";
		}
	}
	$scope.updateRating = function($index, rawScore, weight, roleType) {
		/*console.log($index, rawScore, weight);
		window.myBar.config.data.datasets[0].data[$index] = parseFloat(rawScore).toFixed(2) * parseFloat(weight).toFixed(2);
		window.myBar.update();
		$scope.competencies[$index].rating = parseFloat(rawScore).toFixed(2);
		updateOverAllRating();*/

		console.log($index, rawScore, weight);
		//window.myBar.config.data.datasets[0].data[$index] = parseFloat(rawScore).toFixed(2) * parseFloat(weight).toFixed(2);
		//window.myBar.update();
		//$scope.competencies[$scope.activitySelected].[$index].rating = parseFloat(rawScore).toFixed(2);
		//updateOverAllRating();

		if (roleType == 'individual') {
			$scope.competencies[$scope.activitySelected].work_activities.individualRoles[$index].rating = parseFloat(rawScore).toFixed(2);
		} else if (roleType == 'team') {
			$scope.competencies[$scope.activitySelected].work_activities.teamRoles[$index].rating = parseFloat(rawScore).toFixed(2);
		} else if (roleType == 'supervisory') {
			$scope.competencies[$scope.activitySelected].work_activities.supervisoryRoles[$index].rating = parseFloat(rawScore).toFixed(2);
		}

		getAverageRawScore();
	}

	function getAverageRawScore() {
		console.log("here o");
		rawScores = 0;
		count = 0;
		x = 0;
		while ($scope.competencies[$scope.activitySelected].work_activities.individualRoles.length > x) {
			//rawScores = (parseFloat(rawScores) + parseFloat($scope.competencies[$scope.activitySelected].work_activities.individualRoles[x].rating2).toFixed(2));
			rawScores = parseFloat($scope.competencies[$scope.activitySelected].work_activities.individualRoles[x].rating2) + rawScores;
			count++;
			x++;
		}
		x = 0;
		while ($scope.competencies[$scope.activitySelected].work_activities.teamRoles.length > x) {
			rawScores = parseFloat($scope.competencies[$scope.activitySelected].work_activities.teamRoles[x].rating2) + rawScores;
			count++;
			x++;
		}
		x = 0;
		while ($scope.competencies[$scope.activitySelected].work_activities.supervisoryRoles.length > x) {
			rawScores = parseFloat($scope.competencies[$scope.activitySelected].work_activities.supervisoryRoles[x].rating2) + rawScores;
			count++;
			x++;
		}

		averageRawScore = parseFloat(rawScores).toFixed(2) / count;

		$scope.competencies[$scope.activitySelected].rating2 = parseFloat(averageRawScore).toFixed(2);
		$scope.competencies[$scope.activitySelected].rating = parseFloat(averageRawScore).toFixed(2);

		weightedScore = parseFloat(averageRawScore).toFixed(2) * parseFloat($scope.weightSelected).toFixed(2);
		window.myBar.config.data.datasets[0].data[$scope.activitySelected] = parseFloat(weightedScore).toFixed(2);
		window.myBar.update();

		updateOverAllRating();
	}

	$scope.vieWorkActivites = function(competencyID, index, weight) {

		console.log("test this ",competencyID, index, weight );
		$scope.activitySelected = index;
		$scope.weightSelected = parseFloat(weight);
		$scope.individualRoles = [];
		$scope.teamRoles = [];
		$scope.supervisoryRoles = [];

		console.log($scope.competencies[index]);

		var tplCrop = `
		<fieldset>
			<div align="center"><h3><strong>{{ competencies[activitySelected].title }}</strong></h3></div>
			<div align="center"><h6>{{ competencies[activitySelected].remarks }}</h6></div>
			<div style="max-height: 70%; overflow-y: auto;">
				<div ng-if="competencies[activitySelected].work_activities.individualRoles.length != 0">
					<h3><strong>Individual Contributor Roles</strong></h3>
					<table class="table" style="font-size: 12px;"
						<thead style="align: center;">
							<th width="20%">Work Activity</th>
							<th width="20%">Enabling Output</th>
							<th width="20%">Terminal Output</th>
							<th width="25%">Rating</th>
							<th width="15%">Notes</th>
						</thead>
						<tr ng-repeat="individual in competencies[activitySelected].work_activities.individualRoles">
							<td>{{ individual.work_activity }}</td>
							<td>{{ individual.enabling_output }}</td>
							<td>{{ individual.terminal_output }}</td>
							<td>
								<div class="col-md-6">
									<input type="number" class="form-control" ng-model="individual.rating2" min="0" max="5" step="0.01" ng-change="updateRating($index, individual.rating2, weightSelected, 'individual')" ng-disabled="!enableEditing">
								</div>
								<div class="col-md-6">
									<ng-rate-it ng-model="individual.rating" rated="weightChange($index, individual.rating, weightSelected, 'individual')" resetable="false" min="0" max="5" step="0.2" read-only="!enableEditing"></ng-rate-it>
								</div>
							</td>
							<td>
								<textarea rows="2" class="form-control" ng-model="individual.remarks" ng-disabled="!enableEditing"></textarea><br/>
							</td>
						</tr>
					</table>
				</div>
				<div ng-if="competencies[activitySelected].work_activities.teamRoles.length != 0">
					<h3><strong>Team Contributor Roles</strong></h3>
					<table class="table" style="font-size: 12px;"
						<thead style="align: center;">
							<th width="20%">Work Activity</th>
							<th width="20%">Enabling Output</th>
							<th width="20%">Terminal Output</th>
							<th width="25%">Rating</th>
							<th width="15%">Notes</th>
						</thead>
						<tr ng-repeat="team in competencies[activitySelected].work_activities.teamRoles">
							<td>{{ team.work_activity }}</td>
							<td>{{ team.enabling_output }}</td>
							<td>{{ team.terminal_output }}</td>
							<td>
								<div class="col-md-6">
									<input type="number" class="form-control" ng-model="team.rating2" min="0" max="5" step="0.01" ng-change="updateRating($index, team.rating2, weightSelected, 'team')" ng-disabled="!enableEditing">
								</div>
								<div class="col-md-6">
									<ng-rate-it ng-model="team.rating" rated="weightChange($index, team.rating, weightSelected, 'team')" resetable="false" min="0" max="5" step="0.2" read-only="!enableEditing"></ng-rate-it>
								</div>
							</td>
							<td>
								<textarea rows="2" class="form-control" ng-model="team.remarks" ng-disabled="!enableEditing"></textarea><br/>
							</td>
						</tr>
					</table>
				</div>
				<div ng-if="competencies[activitySelected].work_activities.supervisoryRoles.length != 0">
					<h3><strong>Supervisory Contributor Roles</strong></h3>
					<table class="table" style="font-size: 12px;"
						<thead style="align: center;">
							<th width="20%">Work Activity</th>
							<th width="20%">Enabling Output</th>
							<th width="20%">Terminal Output</th>
							<th width="25%">Rating</th>
							<th width="15%">Notes</th>
						</thead>
						<tr ng-repeat="supervisory in competencies[activitySelected].work_activities.supervisoryRoles">
							<td>{{ supervisory.work_activity }}</td>
							<td>{{ supervisory.enabling_output }}</td>
							<td>{{ supervisory.terminal_output }}</td>
							<td>
								<div class="col-md-6">
									<input type="number" class="form-control" ng-model="supervisory.rating2" min="0" max="5" step="0.01" ng-change="updateRating($index, supervisory.rating2, weightSelected, 'supervisory')" ng-disabled="!enableEditing">
								</div>
								<div class="col-md-6">
									<ng-rate-it ng-model="supervisory.rating" rated="weightChange($index, supervisory.rating, weightSelected, 'supervisory')"  resetable="false" min="0" max="5" step="0.2" read-only="!enableEditing"></ng-rate-it>
								</div>
							</td>
							<td>
								<textarea rows="2" class="form-control" ng-model="supervisory.remarks" ng-disabled="!enableEditing"></textarea><br/>
							</td>
						</tr>
					</table>
				</div>
			</div>
			<div class="col-md-12" style="padding: 0;">
				<hr/>
				<button class="btn btn-danger" ng-click="closeModal()">Close</button>
				<button class="btn btn-primary" ng-click="concatRemarks(activitySelected)" ng-show="enableEditing">Insert Notes as Remarks</button>
			</div>
		</fieldset>	
		`;
		var template = angular.element(tplCrop);
		var linkFn = $compile(template);
		var html = linkFn($scope);

		bootbox.dialog({
			className: "dialogWide",
			message: html,
			onEscape: true
		});


	}

	// Helper function to get rating descriptions based on app_level
	function getRatingDescriptions(app_level) {
		// app_level == 1 is HD, app_level == 0 is RNF
		if (app_level == "1" || app_level == 1) {
			// HD Descriptions
			return {
				outstanding: "Demonstrates contributions that consistently deliver significant positive impact and value to the organization in meeting its goals and objectives.",
				verySatisfactory: "Exhibits a high level of performance and actively works towards the overall objectives of the department, division, section, and/or organization. Recognized as a role model in their position, they often go beyond what is required.",
				satisfactory: "Consistently meets job requirements, reflective of a fully qualified and experienced individual in the position.",
				unsatisfactory: "Inconsistenly achieving department goals and objectives.",
				poor: "The quality of performance is inadequate and shows little or no improvement. Knowledge, skills, and abilities have not been demonstrated at appropriate levels."
			};
		} else {
			// RNF Descriptions
			return {
				outstanding: "Performance far exceeds job requirements. Consistently delivers exceptional results with high initiative, minimal supervision, and often sets a standard for others. Demonstrates leadership qualities even without a formal leadership role.",
				verySatisfactory: "Performance goes beyond what is required. Work is completed ahead of time and above quality standards. Frequently takes initiative and contributes positively to team goals.",
				satisfactory: "Performance consistently meets job requirements. Reliable, dependable, and competent. Completes tasks on time and at expected quality levels. Demonstrates solid and steady performance.",
				unsatisfactory: "Performance occasionally falls short of expectations. Work may require frequent checking or guidance. There is room for development in skills, reliability or attitude.",
				poor: "Performance consistently fails expectations. Fails to meet job requirements despite guidance and support."
			};
		}
	}

	$scope.viewRatingDetails = function() {
		$scope.rateStar = [6, 5.7, 4.7, 3.99, 2.99];
		
		// Get the appropriate rating descriptions based on app_level
		var descriptions = getRatingDescriptions($scope.evaluation.position.app_level);
		
		var tplCrop = `
			<fieldset>
				<div class="col-md-4" align="center">
					<h3><strong>Outstanding</strong></h3>
					<p style="font-size: 16px; float: center">4.71 - 5.00</p>
					<ng-rate-it ng-model="rateStar[0]" min="1" max="6" read-only="true" resetable="false" star-width="32" star-height="32" class="bigstar" step="0.02" style="padding-bottom: -10;"></ng-rate-it>
				</div>
				<div class="col-md-8" align="center">
					<h6><br/>
						` + descriptions.outstanding + `
					</h6>
				</div>
				<div class="col-md-12" style="padding: 0;"></div>
				
				<div class="col-md-4" align="center">
					<h3><strong>Very Satisfactory</strong></h3>
					<p style="font-size: 16px; float: center">3.71 - 4.70</p>
					<ng-rate-it ng-model="rateStar[1]" min="1" max="6" read-only="true" resetable="false" star-width="32" star-height="32" class="bigstar" step="0.02" style="padding-bottom: -10;"></ng-rate-it>
				</div>
				<div class="col-md-8" align="center">
					<h6><br/>
						` + descriptions.verySatisfactory + `
					</h6>
				</div>
				<div class="col-md-12" style="padding: 0;"></div>

				<div class="col-md-4" align="center">
					<h3><strong>Satisfactory</strong></h3>
					<p style="font-size: 16px; float: center">3.00 - 3.70</p>
					<ng-rate-it ng-model="rateStar[2]" min="1" max="6" read-only="true" resetable="false" star-width="32" star-height="32" class="bigstar" step="0.02" style="padding-bottom: -10;"></ng-rate-it>
				</div>
				<div class="col-md-8" align="center">
					<h6><br/>
						` + descriptions.satisfactory + `
					</h6>
				</div>
				<div class="col-md-12" style="padding: 0;"></div>

				<div class="col-md-4" align="center">
					<h3><strong>Unsatisfactory</strong></h3>
					<p style="font-size: 16px; float: center">2.00 - 2.99</p>
					<ng-rate-it ng-model="rateStar[3]" min="1" max="6" read-only="true" resetable="false" star-width="32" star-height="32" class="bigstar" step="0.02" style="padding-bottom: -10;"></ng-rate-it>
				</div>
				<div class="col-md-8" align="center">
					<h6><br/>
						` + descriptions.unsatisfactory + `
					</h6>
				</div>
				<div class="col-md-12" style="padding: 0;"></div>

				<div class="col-md-4" align="center">
					<h3><strong>Poor</strong></h3>
					<p style="font-size: 16px; float: center">1.00 - 1.99</p>
					<ng-rate-it ng-model="rateStar[4]" min="1" max="6" read-only="true" resetable="false" star-width="32" star-height="32" class="bigstar" step="0.02" style="padding-bottom: -10;"></ng-rate-it>
				</div>
				<div class="col-md-8" align="center">
					<h6><br/>
						` + descriptions.poor + `
					</h6>
				</div>
				<div class="col-md-12" style="padding: 0;"></div>
			</fieldset>
		`;
		var template = angular.element(tplCrop);
		var linkFn = $compile(template);
		var html = linkFn($scope);

		bootbox.dialog({
			message: html
		});
	}

	$scope.concatRemarks = function(activitySelected) {

		//reseting remarks
		remarks = "";
		x = 0;
		while ($scope.competencies[activitySelected].work_activities.individualRoles.length > x) {
			if ($scope.competencies[activitySelected].work_activities.individualRoles[x].remarks != "") {
				remarks = remarks + $scope.competencies[activitySelected].work_activities.individualRoles[x].remarks + " \r";
			}
			x++;
		}
		x = 0;
		while ($scope.competencies[activitySelected].work_activities.teamRoles.length > x) {
			if ($scope.competencies[activitySelected].work_activities.teamRoles[x].remarks != "") {
				remarks = remarks + $scope.competencies[activitySelected].work_activities.teamRoles[x].remarks + " \r";
			}
			x++;
		}
		x = 0;
		while ($scope.competencies[activitySelected].work_activities.supervisoryRoles.length > x) {
			if ($scope.competencies[activitySelected].work_activities.supervisoryRoles[x].remarks != "") {
				remarks = remarks + $scope.competencies[activitySelected].work_activities.supervisoryRoles[x].remarks + " \r";
			}
			x++;
		}
		$scope.competencies[activitySelected].comment = remarks;
		console.log(remarks);
		console.log($scope.competencies[activitySelected]);
	}

	$scope.closeModal = function() {
		bootbox.hideAll();
	}

	$scope.saveEvaluation = function() {
		passed = true;
		message = "";
		console.log($scope.evaluation);
		console.log($scope.competencies);
		x = 0;
		while ($scope.competencies.length > x) {
			if ($scope.competencies[x].rating2 > 0) {
				if ($scope.competencies[x].rating2 > 3.70 || $scope.competencies[x].rating2 < 3.00) {
					if (!$scope.competencies[x].comment || $scope.competencies[x].comment == '') {
						passed = false;
						message = message + "<li>" + $scope.competencies[x].title + "</li>";
					}
				}
			}
			x++;
		}
		if (passed) {
			if ($scope.evaluation_id == 0) {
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
							console.log($scope.evaluation);
							console.log($scope.competencies);
							console.log($scope.s3);

							adminFactory.saveEvaluation($scope.evaluation, $scope.competencies, $scope.s3).then(function(result) {
								console.log(result);
								if (result.data[0].message == "success") {
									$scope.evaluation_id = parseInt(result.data[0].evaluation_id);
									bootbox.alert("Successfully saved as draft");
								}
							})
						}
					}
				})
			} else {
				//updateEvaluation
				console.log($scope.evaluation, $scope.competencies, $scope.s3, $scope.evaluation_id);
				adminFactory.updateEvaluation($scope.evaluation, $scope.competencies, $scope.s3, $scope.evaluation_id).then(function(result) {
					console.log(result);
					if (result.data[0].message == "success") {
						//$scope.evaluation_id = parseInt(result.data[0].evaluation_id);
						bootbox.alert("Successfully saved");
					}
				})
			}
		} else {
			bootbox.alert("<h6>Please ensure that there are remarks for the following competencies: </h6><ul>" + message + "</ul>");
		}

	}

	$scope.submitEvaluation = function() {
		console.log($scope.evaluation_id);
		passed = true;
		message = "";
		rmessage = "";
		console.log($scope.evaluation);
		console.log($scope.competencies);
		x = 0;
		while ($scope.competencies.length > x) {
			if ($scope.competencies[x].rating2 > 0) {
				if ($scope.competencies[x].rating2 > 3.70 || $scope.competencies[x].rating2 < 3.00) {
					if (!$scope.competencies[x].comment || $scope.competencies[x].comment == '') {
						passed = false;
						message = message + "<li>" + $scope.competencies[x].title + "</li>";
					}
				}
			}
			x++;
		}

		//complete ratings

		x = 0;
		while ($scope.competencies.length > x) {
			console.log($scope.competencies[x].title);
			ratings = true;
			if ($scope.competencies[x].rating2 > 0) {
				y = 0;
				while ($scope.competencies[x].work_activities.individualRoles.length > y) {
					if ($scope.competencies[x].work_activities.individualRoles[y].rating2 == 0) {
						ratings = false;
						//rmessage = rmessage + "<li>" + $scope.competencies[x].title + "</li>";
						y = $scope.competencies[x].work_activities.individualRoles.length;
					}
					y++;
				}
				y = 0;
				while ($scope.competencies[x].work_activities.teamRoles.length > y) {
					if ($scope.competencies[x].work_activities.teamRoles[y].rating2 == 0) {
						ratings = false;
						//rmessage = rmessage + "<li>" + $scope.competencies[x].title + "</li>";
						y = $scope.competencies[x].work_activities.teamRoles.length;
					}
					y++;
				}
				y = 0;
				while ($scope.competencies[x].work_activities.supervisoryRoles.length > y) {
					if ($scope.competencies[x].work_activities.supervisoryRoles[y].rating2 == 0) {
						ratings = false;
						//rmessage = rmessage + "<li>" + $scope.competencies[x].title + "</li>";
						y = $scope.competencies[x].work_activities.supervisoryRoles.length;
					}
					y++;
				}
				console.log("rating here " + ratings);
				if (!ratings) {
					rmessage = rmessage + "<li>" + $scope.competencies[x].title + "</li>";
				}
			} else {
				ratings = false;
				rmessage = rmessage + "<li>" + $scope.competencies[x].title + "</li>";
			}
			x++;
		}

		if (passed == true && ratings == true) {
			getReporting();
			var tplCrop = `<h6>Are you sure that you have fully reviewed the following?</h6>
							<ul>
								<li>Review Period</li>
								<li>Type of Review</li>
								<li>Competency Ratings</li>
								<li>Remarks</li>
							</ul>
							<h6>Once submitted, you will no longer be able to edit this Performance Evaluation.</h6>
							<h6>Submit to: <select class="form-control" ng-model="evaluation.approver" ng-options="c.rid as c.rName for c in approvers"></select></h6>`;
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
						$scope.closeModal();
						/*console.log($scope.evaluation);
						console.log($scope.evaluation.approver);
						console.log($scope.evaluation_id, authService.authentication.userAccount, authService.authentication.userFName + " " + authService.authentication.userLName, '', 'FA', $scope.evaluation.approver);
						adminFactory.changeEvaluationStatus($scope.evaluation_id, authService.authentication.userAccount, authService.authentication.userFName + " " + authService.authentication.userLName, '', 'FA', $scope.evaluation.approver).then(function(result){
							console.log(result.data[0].message);
							if(result.data[0].message){
								$scope.evaluation_status = "FA";
								$scope.enableEditing = false;
								bootbox.alert("Successfully submitted for approval");
							}else{
								bootbox.alert("Failed to submit for approval");
							}
						})*/

						if ($scope.evaluation_id == 0) {
							console.log($scope.evaluation, $scope.competencies, $scope.s3);
							adminFactory.saveEvaluation($scope.evaluation, $scope.competencies, $scope.s3).then(function(result) {
								console.log(result);
								if (result.data[0].message == "success") {
									$scope.evaluation_id = parseInt(result.data[0].evaluation_id);
									adminFactory.changeEvaluationStatus($scope.evaluation_id, authService.authentication.userAccount, authService.authentication.userFName + " " + authService.authentication.userLName, '', 'FA', $scope.evaluation.approver).then(function(result) {
										console.log(result.data[0].message);
										if (result.data[0].message) {
											$scope.evaluation_status = "FA";
											$scope.enableEditing = false;
											bootbox.alert("Successfully submitted for approval");
										} else {
											bootbox.alert("Failed to submit for approval");
										}
									})
								} else {
									bootbox.alert("Failed to save Position Profile");
								}
							})
						} else {
							//updateEvaluation
							console.log($scope.evaluation, $scope.competencies, $scope.s3, $scope.evaluation_id);
							adminFactory.updateEvaluation($scope.evaluation, $scope.competencies, $scope.s3, $scope.evaluation_id).then(function(result) {
								console.log(result);
								if (result.data[0].message == "success") {
									//$scope.evaluation_id = parseInt(result.data[0].evaluation_id);
									adminFactory.changeEvaluationStatus($scope.evaluation_id, authService.authentication.userAccount, authService.authentication.userFName + " " + authService.authentication.userLName, '', 'FA', $scope.evaluation.approver).then(function(result) {
										console.log(result.data[0].message);
										if (result.data[0].message) {
											$scope.evaluation_status = "FA";
											$scope.enableEditing = false;
											bootbox.alert("Successfully submitted for approval");
										} else {
											bootbox.alert("Failed to submit for approval");
										}
									})
								} else {
									bootbox.alert("Failed to save Position Profile");
								}
							})
						}
					}
				}
			})
		} else if (passed == false) {
			bootbox.alert("<h6>Please ensure that there are remarks for the following competencies: </h6><ul>" + message + "</ul>");
		} else if (ratings == false) {
			bootbox.alert("<h6>Please ensure that ratings and necessary remarks are filled in for the following competencies: </h6><ul>" + rmessage + "</ul>");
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
	$scope.checkRatings = function() {

	}

	$scope.viewEvaluation = function(evaluation_id) {
		console.log(evaluation_id);
		adminFactory.getEvaluationDetails(evaluation_id).then(function(result) {
			console.log(result);
		})
	}

	$scope.approveEvaluation = function() {
		console.log($scope.evaluation_id);
		bootbox.confirm({
			message: `<h6>You are about to approve this Performance Evaluation. Are you sure that you have fully reviewed the following?</h6>
						<ul>
							<li>All the competency ratings</li>
							<li>Comments on the competencies</li>
							<li>Notable Accomplishments, Strengths, Opportunities for Improvement</li>
							<li>Overall Comments</li>
							<li>Overall Rating</li>
						</ul>
					  <h6>Once approved, this Performance Evaluation will be forwarded to the Appraisee for conforme.</h6>`,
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
					if (result) {
						$scope.closeModal();
						adminFactory.updateEvaluation($scope.evaluation, $scope.competencies, $scope.s3, $scope.evaluation_id).then(function(result2) {
							console.log(result);
							if (result2.data[0].message == "success") {
								adminFactory.changeEvaluationStatus($scope.evaluation_id, authService.authentication.userAccount, authService.authentication.userFName + " " + authService.authentication.userLName, '', 'FD', '').then(function(result) {
									console.log(result.data[0].message);
									if (result.data[0].message) {
										$scope.enableEditing = false;
										$scope.evaluation_status = "FD";
										message = toTitleCase($scope.evaluation.employee.emp_name) + `'s ` + identifyReviewType($scope.evaluation.review_type, $scope.evaluation.others) + ` evaluation for ` + moment($scope.evaluation.period_from).format("YYYY-MM-DD") + ` to ` + moment($scope.evaluation.period_to).format("YYYY-MM-DD") + ` needs to be discussed with the Appraisee`;
										type = "PMES-DISCUSS";
										adminFactory.insertNotification(message, type, $scope.evaluation.employee.emp_code, $scope.evaluation.appraiser_id, $scope.evaluation_id).then(function(result) {
											console.log(result);
										})
										bootbox.alert("Successfully Approved the Performance Evaluation");
									} else {
										bootbox.alert("Failed to Approved the Performance Evaluation");
									}
								})
							} else {
								bootbox.alert("Failed to save any changes in Performance Evaluation");
							}
						})

					}
				}
				return true;
			}
		})
	}

	function toTitleCase(str) {
		return str.replace(/\w\S*/g, function(txt) {
			return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
		});
	}


	$scope.disapproveEvaluation = function() {
		$scope.disapproveRemarks = "";
		var tplCrop = `<h6>You are about to disapprove this Performance Evaluation. Please state the reasons why and any instructions for correction.</h6>
						<textarea class='form-control' row='3' ng-model='disapproveRemarks' required></textarea>{{ disapproveRemarks }}`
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
					if ($scope.disapproveRemarks != "") {
						$scope.closeModal();
						adminFactory.updateEvaluation($scope.evaluation, $scope.competencies, $scope.s3, $scope.evaluation_id).then(function(result2) {
							console.log(result);
							if (result2.data[0].message == "success") {
								adminFactory.changeEvaluationStatus($scope.evaluation_id, authService.authentication.userAccount, authService.authentication.userFName + " " + authService.authentication.userLName, $scope.disapproveRemarks, 'D', '').then(function(result) {
									console.log(result.data[0].message);
									if (result.data[0].message) {
										$scope.enableEditing = false;
										$scope.evaluation_status = "D";
										bootbox.alert("Successfully Disapproved the Performance Evaluation");
									} else {
										bootbox.alert("Failed to Disapproved the Performance Evaluation");
									}
								})
							} else {
								bootbox.alert("Failed to save any changes in Performance Evaluation");
							}
						})
					} else {
						alert("Please input remarks");
						return false;
					}
				}
			}
		})
	}

	function identifyReviewType(type, others) {
		reviewType = "";
		if (type == 1) {
			reviewType = "Annual";
		} else if (type == 0) {
			reviewType = "Semi-annual";
		} else {
			reviewType = "Others - " + toTitleCase(others);
		}

		return reviewType;
	}

	$scope.updateEvaluationStatus = function() {
		console.log($scope.evaluation, $scope.evaluation.employee, authService.authentication.userAccount);
		bootbox.confirm("Are you sure that you have discussed this evaluation with the employee? Proceed only if you have already done so.", function(ans) {
			if (ans) {
				adminFactory.changeEvaluationStatus($scope.evaluation_id, authService.authentication.userAccount, authService.authentication.userFName + " " + authService.authentication.userLName, '', 'X', '').then(function(result) {
					console.log(result.data[0].message);
					if (result.data[0].message) {
						$scope.enableEditing = false;
						$scope.evaluation_status = "X";
						adminFactory.updatePMESNotif($scope.evaluation_id, "PMES-DISCUSS").then(function(result) {
							console.log(result);
						})
						message = `Your ` + identifyReviewType($scope.evaluation.review_type, $scope.evaluation.others) + ` evaluation for ` + moment($scope.evaluation.period_from).format("YYYY-MM-DD") + ` to ` + moment($scope.evaluation.period_to).format("YYYY-MM-DD") + ` needs to be Certified`;
						type = "PMES-CERTIFY";
						adminFactory.insertNotification(message, type, $scope.evaluation.employee.emp_code, $scope.evaluation.employee.emp_code, $scope.evaluation_id).then(function(result) {
							console.log(result);
						})
						bootbox.alert("Successfully submitted for certification of employee");
					} else {
						bootbox.alert("Failed to submit for certification");
					}
				})
			}
		})

	}
	$scope.concurEvaluation = function() {
		$scope.concurRemarks = "";
		var tplCrop = `<h6>You are about to give your certification to this Performance Evaluation. By certifying, you hereby confirm that this evaluation has been discussed with you; however, by your confirmation, you do not imply that you agree or disagree.</h6>
						<textarea class='form-control' row='3' ng-model='concurRemarks' placeholder='Input any comments here' required></textarea>{{ disapproveRemarks }}`
		var template = angular.element(tplCrop);
		var linkFn = $compile(template);
		var html = linkFn($scope);

		bootbox.confirm({
			message: html,
			buttons: {
				confirm: {
					label: 'Certify',
					className: 'btn-primary'
				},
				cancel: {
					label: 'Review Performance Evaluation',
					className: 'btn-danger'
				}
			},
			callback: function(result) {
				if (result) {
					var a = confirm("Continue?");
					if (a) {
						console.log($scope.concurRemarks);
						if ($scope.concurRemarks != "") {
							$scope.closeModal();
							adminFactory.changeEvaluationStatus($scope.evaluation_id, authService.authentication.userAccount, authService.authentication.userFName + " " + authService.authentication.userLName, $scope.concurRemarks, 'F', '').then(function(result) {
								console.log(result.data[0].message);
								if (result.data[0].message) {
									$scope.evaluation_status = "F";
									adminFactory.updatePMESNotif($scope.evaluation_id, "PMES-CERTIFY").then(function(result) {
										console.log(result);
									})
									bootbox.alert("Successfully Certified the Performance Evaluation");
								} else {
									bootbox.alert("Failed to Certified the Performance Evaluation");
								}
							})
						} else {

							alert("Please input remarks");
							return false;
						}
					} else {
						return false;
					}
				}
			}
		})
	}

	function upperCase(text) {
		if (text) {
			return text.toUpperCase();
		} else {
			return '';
		}
	}

	function nullString(text) {
		if (text) {
			return text;
		} else {
			return "";
		}
	}
	$scope.printReportForm = function(evaluation_id) {
		var tplCrop = "";
		console.log(evaluation_id);
		bootbox.dialog({
			closeButton: false,
			message: "Fetching performance evaluation data, please wait..."
		});
		adminFactory.getEvaluationDetails(evaluation_id).then(function(result) {
			console.log(result);
			$scope.evaluation = result.data[0].evaluation[0];
			$scope.evaluation_status = result.data[0].evaluation[0].status;
			console.log($scope.evaluation_status);
			$scope.competencies = result.data[0].competencies;
			console.log($scope.competencies);
			$scope.s3 = result.data[0].section3[0];
			$scope.evaluation.period_from = new Date($scope.evaluation.period_from);
			$scope.evaluation.period_to = new Date($scope.evaluation.period_to);
			$scope.evaluation_id = parseInt($scope.evaluation.evaluation_id);
			console.log($scope.evaluation);
			console.log($scope.competencies);
			console.log($scope.s3);

			x = 0;
			var comps = "";
			while ($scope.competencies.length > x) {
				comps = comps + `<p style="font-size: 14px;">
							` + $scope.competencies[x].title.toUpperCase() + ` - ` + $scope.competencies[x].remarks2 + `<br/><br/>
							REMARKS: ` + $scope.competencies[x].comment + `<br/><br/>
							RATING: ` + $scope.competencies[x].rating + `<br/><br/>
						</p>
						<div class="line"></div>`;
				x++;
			}
			rt = "";
			console.log($scope.evaluation.review_type);
			if ($scope.evaluation.review_type == 0) {
				rt = `<td width="30%" style="border-top: 1px solid black; height: 30px; border-bottom: 1px solid black;">
						Annual<input type="checkbox"/> &nbsp; &nbsp; &nbsp; &nbsp;
						Semi-annual<input type="checkbox" checked="true"/> &nbsp;
					</td>
					<td width="20%" style="border-top: 1px solid black; height: 30px; border-bottom: 1px solid black;">Others<input type="checkbox"/> &nbsp;</td>`;
			} else if ($scope.evaluation.review_type == 1) {
				rt = `<td width="30%" style="border-top: 1px solid black; height: 30px; border-bottom: 1px solid black;">
						Annual<input type="checkbox" checked="true"/> &nbsp; &nbsp; &nbsp; &nbsp;
						Semi-annual<input type="checkbox"/> &nbsp;
					</td>
					<td width="20%" style="border-top: 1px solid black; height: 30px; border-bottom: 1px solid black;">Others<input type="checkbox"/> &nbsp;</td>`;
			} else {
				rt = `<td width="30%" style="border-top: 1px solid black; height: 30px; border-bottom: 1px solid black;">
						Annual<input type="checkbox"/> &nbsp; &nbsp; &nbsp; &nbsp;
						Semi-annual<input type="checkbox"/> &nbsp;
					</td>
					<td width="20%" colspan='2' style="border-top: 1px solid black; height: 30px; border-bottom: 1px solid black;">Others<input type="checkbox" checked="true"/> &nbsp; ` + upperCase($scope.evaluation.others) + `</td>`;
			}
			level = "";
			if ($scope.evaluation.app_level == "0") {
				level = "GENERAL STAFF";
			} else {
				level = "SUPERVISOR/MANAGER";
			}

			adminFactory.getCompetencyData(evaluation_id).then(function(result) {
				console.log(result.data);
				x = 0;
				hdr = "";
				data = "";
				while (result.data.length > x) {
					//hdr = hdr + `<td style="border: 1px solid black; height: 100px; width: 5%;"><strong>` + result.data[x].title + `</strong></td>`;
					//data = data + `<td style="border: 1px solid black; height: 75px;">` + result.data[x].rating + `</td>`;
					data = data + `<tr align="center">
										<td style="border: 1px solid black; height: 25px;"><strong>` + result.data[x].title + `</strong></td>
										<td style="border: 1px solid black; height: 25px;">` + result.data[x].rating + `</td>
									</tr>`
					x++;
				}


				adminFactory.getEvalHdr(evaluation_id).then(function(result2) {

					console.log(result2.data);
					$company = "";

					$comp = result2.data[0].appraisee_id.substr(0, 1);

					if ($comp == 'S') {
						$company = "superhawk";
					} else if ($comp == 'K') {
						$company = "alkhemy";
					} else if ($comp == 'A') {
						$company = "aspac";
					} else {
						$company = "aspac";
					}

					adminFactory.getPMESDoc($company.toUpperCase(), $scope.evaluation.app_level).then(function(result3) {

						console.log(result3.data[0].dcrf_desc);

						console.log($scope.evaluation.position.app_level,"tommy");

						// Get the appropriate rating descriptions based on app_level
						var descriptions = getRatingDescriptions($scope.evaluation.position.app_level);

						tplCrop = `<style>
										.line{
											width: 100%;
											border-bottom: 1px solid black;
										}
										div.half {
											box-sizing: border-box;
											display: inline-block;
											width: 50%;
										}
										@media print {
										  footer {page-break-after: always;}
										}
									</style>
									<div>
										<div align="center">
											<img src="contents/images/companies/` + $company + `.png" width="10%;"/>
										</div>
										<div align="center">
											<h4><strong>CALIBRATED PERFORMANCE MANAGEMENT AND EVALUATION SYSTEM <br/>` + level + `</strong></h4>
										</div>
										<br/>
										<table width="100%" style="font-size: 12px;">
											<tr>
												<td width="18%">EMPLOYEE NAME:</td>
												<td width="38%">` + result2.data[0].appraisee_name + `</td>
												<td width="20%">EMPLOYEE ID: </td>
												<td width="25%">` + result2.data[0].appraisee_id + `</td>
											</tr>
											<tr>
												<td width="18%">POSITION:</td>
												<td width="38%">` + result2.data[0].position_name + `</td>
												<td width="20%">RATING PERIOD:</td>
												<td width="25%">` + moment(result2.data[0].period_from).format("YYYY-MM-DD") + ` - ` + moment(result2.data[0].period_to).format("YYYY-MM-DD") + `</td>
											</tr>
											<tr>
												<td width="18%">APPRAISER'S NAME:</td>
												<td width="38%">` + result2.data[0].appraiser_name + `</td>
												<td width="20%">DEPARTMENT:</td>
												<td width="25%">` + result2.data[0].dept_name + `</td>
											</tr>
										</table>
										<br/><br/>
										<div align="center">
											<table width="50%" style="border-collapse: collapse; border: 1px solid black; font-size: 12px;">
												` + data + `
											</table>
										</div>
										<br/>
										<div align="center" style="font-size: 14px;">
											<strong>OVERALL RATING: <u>&nbsp;&nbsp;&nbsp;` + result2.data[0].weighted_score + `&nbsp;&nbsp;&nbsp;</u></strong>
										</div>
										<div align="center" style="font-size: 14px;">
											<strong>ADJECTIVAL EQUIVALENT: <u>&nbsp;&nbsp;&nbsp;` + result2.data[0].adjectival + `&nbsp;&nbsp;&nbsp;</u></strong>
										</div>
										<br/><br/>
										<div>
											I certify that the score per competency had been discussed with me by my immediate superior; however, by my signature it does not imply that I agree or disagree.
										</div>
										<br/>
										<div class="half" align="center" style="width:40%;">
											<div class="line" style="height: 40px;"></div>
											<div class="half" style="width: 80%; height: 20px;">
												Employee's Signature <br/>
											</div><div class="half" style="width: 20%;">
												Date
											</div>
											<div class="line" style="height: 40px;"></div>
											<div class="half" style="width: 80%; height: 20px;">
												Appraiser's Signature <br/>
											</div><div class="half" style="width: 20%;">
												Date
											</div>
											<div class="line" style="height: 40px;"></div>
											<div class="half" style="width: 80%; height: 20px;">
												Validated By <br/>
											</div><div class="half" style="width: 20%;">
												Date
											</div>
										</div><div class="half" style="width:60%;" align="right">
											<table style="width: 70%; font-size: 10px;">
												<tr>
													<td><strong>RATING</strong></td>
													<td><strong>ADJECTIVAL EQUIVALENT</strong></td>
												</tr>
												<tr>
													<td>4.71 - 5.00</td>
													<td>OUTSTANDING</td>
												</tr>
												<tr>
													<td>3.71 - 4.70</td>
													<td>VERY SATISFACTORY</td>
												</tr>
												<tr>
													<td>3.00 - 3.70</td>
													<td>SATISFACTORY</td>
												</tr>
												<tr>
													<td>2.00 - 2.99</td>
													<td>UNSATISFACTORY</td>
												</tr>
												<tr>
													<td>1.00 - 1.99</td>
													<td>POOR</td>
												</tr>
											</table>
										</div>
									<div>
									<footer>
										<div align="right" style="font-size: 10px;">
											<br/><br/>
											` + result3.data[0].dcrf_desc + `
										</div>
									</footer>
									<div align="center">
										<div align="center">
											<img src="contents/images/companies/` + $company + `.png" width="10%;"/>
										</div>
										<div>
											<p style="font-size: 15px;">PERFORMANCE MANAGEMENT AND EVALUATION SYSTEM RESULTS - ` + level + `</p>
										</div>
										
									</div>
									<div>
										<table width="100%" style="border-collapse: collapse; border-top: 2px solid black;">
											<tr>
												<td width="20%" style="height: 30px;">Employee Name:</td>
												<td width="30%" style="height: 30px;">` + $scope.evaluation.employee.emp_name + `</td>
												<td width="20%" style="height: 30px;">Employee Number:</td>
												<td width="30%" style="height: 30px;">` + $scope.evaluation.employee.emp_code + `</td>
											</tr>
											<tr>
												<td width="20%" style="border-top: 1px solid black; height: 30px;">Title:</td>
												<td width="30%" style="border-top: 1px solid black; height: 30px;">` + $scope.evaluation.position.position_name + `</td>
												<td width="20%" style="border-top: 1px solid black; height: 30px;">Review Period:</td>
												<td width="30%" style="border-top: 1px solid black; height: 30px;">` + moment($scope.evaluation.period_from).format("YYYY-MM-DD") + " - " + moment($scope.evaluation.period_to).format("YYYY-MM-DD") + `</td>
											</tr>
											<tr>
												<td width="20%" style="border-top: 1px solid black; height: 30px;">Department:</td>
												<td width="30%" style="border-top: 1px solid black; height: 30px;">` + $scope.evaluation.position.dept_name + `</td>
												<td width="20%" style="border-top: 1px solid black; height: 30px;">Supervisor:</td>
												<td width="30%" style="border-top: 1px solid black; height: 30px;">` + $scope.evaluation.appraiser_name + `</td>
											</tr>
											<tr>
												<td width="20%" style="border-top: 1px solid black; height: 30px; border-bottom: 1px solid black;">Type Review:</td>
												` + rt + `
												<td width="30%" style="border-top: 1px solid black; height: 30px; border-bottom: 1px solid black;"></td>
											</tr>
											<tr>
												<td width="20%" style="border-top: 1px solid black; height: 30px; border-bottom: 1px solid black;">Purpose: </td>
												<td width="30%" colspan='3' style="border-top: 1px solid black; height: 30px; border-bottom: 1px solid black;">` + upperCase($scope.evaluation.purpose) + `</td>
												
											</tr>
										</table>
									</div>
									<div>
										<p style="font-size: 15px;" align="center">Section I</p>
										<p style="font-size: 15px;" align="center">
											PROCEDURE FOR RATING EMPLOYEE PERFORMANCE VIS-A-VIS ORGANIZATIONAL COMPETENCIES
											<div class="line"></div>
										</p>
										<p style="font-size: 14px;">
											This PMES Results Summary is the synopsis of the ratings of competencies that have to do with terminal outputs in the employee's job description (JD).
										</p>
										<p style="font-size: 14px;">
											There are a total of thirteen (13) competencies for all staff and an additional three (3) for supervisors and managers. These competencies are the underlying qualities that are considered necessary for employees to perform their tasks and duties to a level that makes them vital assets to the company.
										</p>
										<p style="font-size: 14px;">
											Each terminal output on an employee's JD is matched to relevant competencies that contribute to a level of performance for that output. <strong>Scores</strong> are assigned per terminal output under a relevant competency. Scores are either written as whole numbers or with decimals. EG. 1,2,3,4,5 or 1.99, 2.99, 3.70 etc.
										</p>
										<p style="font-size: 14px;">
											Remarks are given for each competency by performance appraisers in order to support the ratings given.
										</p>
										<p style="font-size: 14px;">
											All scores per competency are then added and averaged to get the <strong>Average Raw Score</strong> which is the <strong>Rating</strong> for each competency. Competencies that are not relevant to the JD of the employee are not scored nor factored into the final rating.
										</p>
										<p style="font-size: 14px;">
											To get the <strong>Overall Rating</strong> of the employee, assigned <strong>Weights</strong> for each competency are set according to job position and leveling. <strong>Weighted Raw Scores</strong> for each competency are taken by multiplying the average raw scores by the assigned weights. All the weighted scores are finally added up.
										</p>
										<p style="font-size: 14px;">
											Although not rated, a section for comments on employee accomplishments, strengths and areas for improvements are considered important for an overall understanding of the employee's evaluation for the previous year and any necessary actions for the upcoming one.
										</p>
										<table width="100%">
											<tr>
												<td colspan="3" align="center" style="border-top: 1px solid black; border-bottom: 1px solid black;"><p style="font-size: 17px;">RATINGS, ADJECTIVAL DESCRIPTIONS AND PERFORMANCE DESCRIPTIONS</p></td>
											</tr>
											<tr>
												<td width="25%" align="center">4.71 - 5.00</td>
												<td width="25%" align="center">OUTSTANDING</td>
												<td width="50%">` + descriptions.outstanding + `</td>
											</tr>
											<tr>
												<td width="25%" align="center">3.71 - 4.70</td>
												<td width="25%" align="center">VERY SATISFACTORY</td>
												<td width="50%">` + descriptions.verySatisfactory + `</td>
											</tr>
											<tr>
												<td width="25%" align="center">3.00 - 3.70</td>
												<td width="25%" align="center">SATISFACTORY</td>
												<td width="50%">` + descriptions.satisfactory + `</td>
											</tr>
											<tr>
												<td width="25%" align="center">2.00 - 2.99</td>
												<td width="25%" align="center">UNSATISFACTORY</td>
												<td width="50%">` + descriptions.unsatisfactory + `</td>
											</tr>
											<tr>
												<td width="25%" align="center">1.00 - 1.99</td>
												<td width="25%" align="center">POOR</td>
												<td width="50%">` + descriptions.poor + `</td>
											</tr>
											<tr>
												<td colspan="2" align="center" style="border-bottom: 1px solid black;">N/A or NOT APPLICABLE</td>
												<td width="50%" style="border-bottom: 1px solid black;"></td>
											</tr>
										</table>
									</div>
									<div>
										<p style="font-size: 15px;" align="center">Section II</p>
										<p style="font-size: 15px;" align="center">
											COMPETENCY RATINGS<div class="line"></div>
										<div>
											` + comps + `
										</div>
										<div class="line"></div>
										<p style="font-size: 15px;" align="center">Section III</p>
										<table width="100%">
											<tr>
												<td style="border-top: 1px solid black;">NOTABLE ACCOMPLISHMENTS DURING PAST YEAR</td>
											</tr>
											<tr>
												<td>REMARKS:<br/>  &nbsp; &nbsp; ` + nullString($scope.s3.notable) + `<br/></td>
											</tr>
											<tr>
												<td style="border-top: 1px solid black;">STRENGTHS </td>
											</tr>
											<tr>
												<td>REMARKS:<br/> &nbsp; &nbsp; ` + nullString($scope.s3.strength) + `<br/></td>
											</tr>
											<tr>
												<td style="border-top: 1px solid black;">OPPORTUNITIES FOR IMPROVEMENT </td>
											</tr>
											<tr>
												<td>REMARKS:<br/>  &nbsp; &nbsp; ` + nullString($scope.s3.opportunity) + `<br/></td>
											</tr>
											<tr>
												<td style="border-top: 1px solid black;">OVERALL COMMENTS: <br/>&nbsp; &nbsp; ` + nullString($scope.s3.overallComments) + `<br/></td>
											</tr>
											<tr>
												<td style="border-top: 1px solid black;">EMPLOYEE COMMENTS: <br/>&nbsp; &nbsp; ` + nullString($scope.s3.concur) + `<br/></td>
											</tr>
										</table>
										<div class="line"></div>
									</div>
									<div>
										<p style="font-size: 15px;" align="center">Section IV</p>
										<table width="100%">
											<tr>
												<td style="border-top: 1px solid black; border-bottom: 1px solid black;">OVERALL RATING: <p align="center">` + $scope.s3.weighted_score + ` - ` + $scope.s3.adjectival + `</p><br/></td>
											</tr>
											<tr>
												<td style="border-bottom: 1px solid black;">This evaluation has been discussed with me; however, by my signature it does not imply that I agree or disagree. <br/>Place the original in the Personnel File and a copy shall be given to the employee</td>
											</tr>
										</table>
										<table width="50%">
											<tr>
												<td>Employee Signature: </td>
												<td><strong>______________________</strong></td>
											</tr>
											<tr>
												<td>Date: </td>
												<td><strong>______________________</strong></td>
											</tr>
											<tr>
												<td>Appraiser's Signature: </td>
												<td><strong>______________________</strong></td>
											</tr>
											<tr>
												<td>Date: </td>
												<td><strong>______________________</strong></td>
											</tr>
											<tr>
												<td>Department Head Signature: </td>
												<td><strong>______________________</strong></td>
											</tr>
											<tr>
												<td>Date: </td>
												<td><strong>______________________</strong></td>
											</tr>
										</table>
									</div>
									<div align="right" style="font-size: 10px;">
										<br/><br/>
										` + result3.data[0].dcrf_desc + `
									</div>
								</div>`;
					})
				})

			})
		})
		$timeout(function() {
			$scope.closeModal();
			newWin = window.open("");
			newWin.document.write(tplCrop);
			newWin.print();
			newWin.close();
		}, 3000);
	}

	$scope.printEvaluationForm = function(evaluation_id) {
		alert("asdasd");
		console.log($scope.evaluation);
		x = 0;
		var comps = "";
		while ($scope.competencies.length > x) {
			comps = comps + `<p style="font-size: 16px;">
						` + $scope.competencies[x].title.toUpperCase() + ` - ` + $scope.competencies[x].remarks2 + `<br/><br/>
						REMARKS: ` + $scope.competencies[x].comment + `<br/><br/>
						RATING: ` + $scope.competencies[x].rating + `<br/><br/>
					</p>
					<div class="line"></div>`;
			x++;
		}
		rt = "";
		console.log($scope.evaluation.review_type);
		if ($scope.evaluation.review_type == 0) {
			rt = `<td width="30%" style="border-top: 1px solid black; height: 30px; border-bottom: 1px solid black;">
					Semi-annual<input type="checkbox" checked="true"/> &nbsp;
					Annual<input type="checkbox"/> &nbsp;
					Others<input type="checkbox"/> &nbsp;
				</td>
				<td width="20%" style="border-top: 1px solid black; height: 30px; border-bottom: 1px solid black;"></td>`;
		} else if ($scope.evaluation.review_type == 1) {
			rt = `<td width="30%" style="border-top: 1px solid black; height: 30px; border-bottom: 1px solid black;">
					Semi-annual<input type="checkbox"/> &nbsp;
					Annual<input type="checkbox" checked="true"/> &nbsp;
					Others<input type="checkbox"/> &nbsp;
				</td>
				<td width="20%" style="border-top: 1px solid black; height: 30px; border-bottom: 1px solid black;"></td>`;
		} else {
			rt = `<td width="30%" style="border-top: 1px solid black; height: 30px; border-bottom: 1px solid black;">
					Semi-annual<input type="checkbox"/> &nbsp;
					Annual<input type="checkbox"/> &nbsp;
					Others<input type="checkbox" checked="true"/> &nbsp;
				</td>
				<td width="20%" style="border-top: 1px solid black; height: 30px; border-bottom: 1px solid black;"></td>`;
		}
		level = "";
		if ($scope.evaluation.app_level == "0") {
			level = "GENERAL STAFF";
		} else {
			level = "SUPERVISOR/MANAGER";
		}
		var tplCrop = `<html><style>
								.line{
									width: 100%;
									height: 0px;
									border-bottom: 1px solid black;
								}
								div.half {
									box-sizing: border-box;
									display: inline-block;
									width: 50%;
								}
							</style>
							<div>
								<div align="center">
									<div class="half" style="width: 10%">
										<img src="contents/images/companies/aspac.png" width="100%"/>
									</div><div class="half" style="width: 90%">
										<p style="font-size: 17px;">PERFORMANCE MANAGEMENT AND EVALUATION SYSTEM RESULTS - ` + level + `</p>
									</div>
									
								</div>
								<div>
									<table width="100%" style="border-collapse: collapse; border-top: 2px solid black;">
										<tr>
											<td width="20%" style="height: 30px;">Employee Name:</td>
											<td width="30%" style="height: 30px;">` + $scope.evaluation.employee.emp_name + `</td>
											<td width="20%" style="height: 30px;">Employee Number:</td>
											<td width="30%" style="height: 30px;">` + $scope.evaluation.employee.emp_code + `</td>
										</tr>
										<tr>
											<td width="20%" style="border-top: 1px solid black; height: 30px;">Title:</td>
											<td width="30%" style="border-top: 1px solid black; height: 30px;">` + $scope.evaluation.position.position_name + `</td>
											<td width="20%" style="border-top: 1px solid black; height: 30px;">Review Period:</td>
											<td width="30%" style="border-top: 1px solid black; height: 30px;">` + moment($scope.evaluation.period_from).format("YYYY-MM-DD") + " - " + moment($scope.evaluation.period_to).format("YYYY-MM-DD") + `</td>
										</tr>
										<tr>
											<td width="20%" style="border-top: 1px solid black; height: 30px;">Department:</td>
											<td width="30%" style="border-top: 1px solid black; height: 30px;">` + $scope.evaluation.position.dept_name + `</td>
											<td width="20%" style="border-top: 1px solid black; height: 30px;">Supervisor:</td>
											<td width="30%" style="border-top: 1px solid black; height: 30px;">` + $scope.evaluation.appraiser_name + `</td>
										</tr>
										<tr>
											<td width="20%" style="border-top: 1px solid black; height: 30px; border-bottom: 1px solid black;">Type Review:</td>
											` + rt + `
											<td width="30%" style="border-top: 1px solid black; height: 30px; border-bottom: 1px solid black;"></td>
										</tr>
									</table>
								</div>
								<div>
									<p style="font-size: 17px;" align="center">Section I</p>
									<p style="font-size: 17px;" align="center">
										PROCEDURE FOR RATING EMPLOYEE PERFORMANCE VIS-A-VIS ORGANIZATIONAL COMPETENCIES
										<div class="line"></div>
									</p>
									<p style="font-size: 16px;">
										This PMES Results Summary is the synopsis of the ratings of competencies that have to do with terminal outputs in the employee's job description (JD).
									</p>
									<p style="font-size: 16px;">
										There are a total of thirteen (13) competencies for all staff and an additional three (3) for supervisors and managers. These competencies are the underlying qualities that are considered necessary for employees to perform their tasks and duties to a level that makes them vital assets to the company.
									</p>
									<p style="font-size: 16px;">
										Each terminal output on an employee's JD is matched to relevant competencies that contribute to a level of performance for that output. Scores are assigned per terminal output under a relevant competency. Scores are either written as whole numbers or with decimals. EG. 1,2,3,4,5 or 1.99, 2.99, 3.70 etc.
									</p>
									<p style="font-size: 16px;">
										Remarks are given for each competency by performance appraisers in order to support the ratings given.
									</p>
									<p style="font-size: 16px;">
										All scores per competency are then added and averaged to get the Average Raw Score which is the Rating for each competency. Competencies that are not relevant to the JD of the employee are not scored nor factored into the final rating.
									</p>
									<p style="font-size: 16px;">
										To get the <strong>Overall Rating</strong> of the employee <strong>Weights</strong> for each competency are assigned according to job position and leveling. <strong>Weighted Raw Scores</strong> for each competency are taken by multiplying the average raw scores and the assigned weights. All the weighted scores are finally added up.
									</p>
									<p style="font-size: 16px;">
										Although not rated, a section for comments on employee accomplishments, strengths and areas for improvements are considered important for an overall understanding of the employee's evaluation for the previous year and any necessary actions for the upcoming one.
									</p>
									<table width="100%">
										<tr>
											<td colspan="3" align="center" style="border-top: 1px solid black; border-bottom: 1px solid black;"><p style="font-size: 17px;">RATINGS, ADJECTIVAL DESCRIPTIONS AND PERFORMANCE DESCRIPTIONS</p></td>
										</tr>
										<tr>
											<td width="25%" align="center">4.71 - 5.00</td>
											<td width="25%" align="center">OUTSTANDING</td>
											<td width="50%">Demontrates contributions that have tremendous and consistent positive impact and value to the department and or the organization.</td>
										</tr>
										<tr>
											<td width="25%" align="center">3.71 - 4.70</td>
											<td width="25%" align="center">VERY SATISFACTORY</td>
											<td width="50%">Consistently demonstrates high level of performance. Consistently works toward overall objectives of the department and or organization. Viewed as a role model in position.</td>
										</tr>
										<tr>
											<td width="25%" align="center">3.00 - 3.70</td>
											<td width="25%" align="center">SATISFACTORY</td>
											<td width="50%">Consistently demonstrates effective performance. Performance is reflective of a fully qualified and experienced individual in this position.</td>
										</tr>
										<tr>
											<td width="25%" align="center">2.00 - 2.99</td>
											<td width="25%" align="center">UNSATISFACTORY</td>
											<td width="50%">Inconsistently demonstrates satisfactory performance. Achieves some but not all goals and is acquiring necessary knowledge and skills.</td>
										</tr>
										<tr>
											<td width="25%" align="center">1.00 - 1.99</td>
											<td width="25%" align="center">POOR</td>
											<td width="50%">The quality of performance is inadequate and shows little or no improvement. Knowledge, skills, and abilities have not been demonstrated at appropriate levels.</td>
										</tr>
										<tr>
											<td colspan="2" align="center" style="border-bottom: 1px solid black;">N/A or NOT APPLICABLE</td>
											<td width="50%" style="border-bottom: 1px solid black;"></td>
										</tr>
									</table>
								</div>
								<div>
									<p style="font-size: 17px;" align="center">Section II</p>
									<p style="font-size: 17px;" align="center">
										COMPETENCY RATINGS<div class="line"></div>
									<div>
										` + comps + `
									</div>
									<div class="line"></div>
									<p style="font-size: 17px;" align="center">Section III</p>
									<table width="100%">
										<tr>
											<td style="border-top: 1px solid black;">NOTABLE ACCOMPLISHMENTS DURING PAST YEAR</td>
										</tr>
										<tr>
											<td>REMARKS:<br/>  &nbsp; &nbsp; ` + $scope.s3.notable + `<br/></td>
										</tr>
										<tr>
											<td style="border-top: 1px solid black;">STRENGTHS </td>
										</tr>
										<tr>
											<td>REMARKS:<br/> &nbsp; &nbsp; ` + $scope.s3.strength + `<br/></td>
										</tr>
										<tr>
											<td style="border-top: 1px solid black;">OPPORTUNITIES FOR IMPROVEMENT </td>
										</tr>
										<tr>
											<td>REMARKS:<br/>  &nbsp; &nbsp; ` + $scope.s3.opportunity + `<br/></td>
										</tr>
										<tr>
											<td style="border-top: 1px solid black;">OVERALL COMMENTS: <br/>&nbsp; &nbsp; ` + $scope.s3.overallComments + `<br/></td>
										</tr>
										<tr>
											<td style="border-top: 1px solid black;">EMPLOYEE COMMENTS: <br/>&nbsp; &nbsp; ` + $scope.s3.concur + `<br/></td>
										</tr>
									</table>
									<div class="line"></div>
								</div>
								<div>
									<p style="font-size: 17px;" align="center">Section IV</p>
									<table width="100%">
										<tr>
											<td style="border-top: 1px solid black; border-bottom: 1px solid black;">OVERALL RATING: <p align="center">` + $scope.s3.weighted_score + ` - ` + $scope.s3.adjectival + `</p><br/></td>
										</tr>
										<tr>
											<td style="border-bottom: 1px solid black;">
												<p style="font-size: 16px;">This evaluation has been discussed with me; however, by my signature it does not imply that I agree or disagree. Place the original in the Personnel File and a copy shall be given to the employee.</p>
											</td>
										</tr>
									</table>
									<br/><br/>
									<table width="50%">
										<tr>
											<td width="50%">Employee signature: </td>
											<td width="50%" style="border-bottom: 1px solid black;"></td>
										</tr>
										<tr>
											<td width="50%">Date: </td>
											<td width="50%" style="border-bottom: 1px solid black;"></td>
										</tr>
										<tr>
											<td width="50%">Appraiser's signature: </td>
											<td width="50%" style="border-bottom: 1px solid black;"></td>
										</tr>
										<tr>
											<td width="50%">Date: </td>
											<td width="50%" style="border-bottom: 1px solid black;"></td>
										</tr>
										<tr>
											<td width="50%">Department Head signature: </td>
											<td width="50%" style="border-bottom: 1px solid black;"></td>
										</tr>
										<tr>
											<td width="50%">Date: </td>
											<td width="50%" style="border-bottom: 1px solid black;"></td>
										</tr>
									</table>
								</div>
							</div></html>`;

		newWin = window.open("");
		newWin.document.write(tplCrop);
		newWin.print();
		newWin.close();
	}

	$scope.deleteEvaluation = function(id) {
		console.log(id);
		bootbox.confirm("Are you sure that you want to permanently delete this draft performance evaluation?", function(ans) {
			if (ans) {
				adminFactory.deleteEvaluation(id).then(function(result) {
					console.log(result);
					if (result.data[0].message == 'success') {
						$scope.status_type = 'A';
						adminFactory.getEvaluationList(authService.authentication.userAccount, $scope.status_type).then(function(result) {
							$scope.evaluationList = result.data;
						})
					} else {
						bootbox.alert("Failed to delete performance evaluation");
					}

				})
			}
		})
	}

	$scope.viewRemarks = function(remarks) {
		bootbox.alert("<strong>APPROVER'S COMMENT</strong>: <br/>" + remarks);
	}
})