app.controller('adminController', function($scope, adminFactory, $interval, $compile) {
	$scope.logs = [];
	$scope.from = moment().format("YYYY-MM-DD");
	$scope.to = moment().format("YYYY-MM-DD");
	$scope.company = "";
	$scope.otBLocked = [];
	$scope.fdate = "";
	$scope.tdate = "";
	$scope.emp_name = "";

	init();

	function init() {
		adminFactory.getAttendanceLogToday().then(function(result) {
			$scope.logs = result.data;
		})
	}

	var timeInt = 0;
	var timer = $interval(function() {
		adminFactory.getAttendanceLogToday().then(function(result) {
			$scope.logs = result.data;
		})
		timeInt++;
		if (timeInt === 1000) {

			timeInt = 0;
		}
	}, 1000);


	$scope.getBlockedOT = function(fdate, tdate, emp_name) {
		console.log(fdate, tdate, emp_name);
		adminFactory.getBlockedOT(fdate, tdate, emp_name).then(function(result) {
			$scope.otBLocked = result.data;
			console.log($scope.otBLocked);
		})
	}

	$scope.proceedSubmission = function(otApps, approver, names) {

		console.log(otApps);

		$scope.otFiles = [];
		listLenght = $scope.listSelection.length;
		appsLenght = otApps.length;
		x = 0;

		if (listLenght <= -1) {
			bootbox.alert("No markings");
		} else {
			while (listLenght > x) {
				y = 0;
				while (appsLenght >= y) {
					if ($scope.listSelection[x] == otApps[y]['ot_id']) {

						$scope.otFiles.push({
							'ot_id': otApps[y]['ot_id'],
							'ot_emp_name': otApps[y]['ot_emp_name'],
							'ot_act_fdate': otApps[y]['ot_act_fdate'],
							'ot_act_ftime': otApps[y]['ot_act_ftime'],
							'ot_act_tdate': otApps[y]['ot_act_tdate'],
							'ot_act_ttime': otApps[y]['ot_act_ttime'],
							'ot_hours': otApps[y]['ot_hours'],
							'ot_remarks2': otApps[y]['ot_remarks2'],
							'ot_div_head': otApps[y]['ot_div_head']
						});
						y = appsLenght;
					}
					y++;
				}
				x++;
			}
		}
		console.log($scope.otFiles);

		adminFactory.getEmpName(approver).then(function(result1) {
			approverName = result1.data.replace(/[^a-zA-Z ]/g, "");
			adminFactory.OTSubmitPayroll($scope.otFiles, 'S').then(function(result) {
				console.log(result);
				/*adminFactory.emailUnblockedOT(approver, approverName, names).then(function(result2){
					console.log(result2);
					bootbox.alert("HRIS+ Actual OT that had been previously blocked has been submitted!");
				})*/

			})
		})


	}
	$scope.unblockAndSubmit = function(ot) {
		$scope.divHeads = [];
		console.log(ot)

		$scope.ots = ot;
		$scope.names = "";
		$scope.currOTs = [];
		x = 0;
		console.log($scope.ots);
		currDiv = $scope.ots[0].ot_div_head;
		while ($scope.listSelection.length > x) {
			$scope.names = "OT Applicant: <strong>" + $scope.ots[x].ot_emp_name + "</strong><br/>OT Date: <strong>" + $scope.ots[x].ot_act_fdate + "</strong><br/>OT Time: <strong>" + $scope.ots[x].ot_act_ftime + "-" + $scope.ots[x].ot_act_ttime + "</strong><br/><br/>" + $scope.names;
			$scope.currOTs = $scope.ots[x];
			if (currDiv != $scope.ots[x].ot_div_head) {
				//send email here
				$scope.proceedSubmission($scope.currOTs, currDiv, $scope.names);
				$scope.names = "";
				$scope.currOTs = [];
				currDiv = $scope.ots[x].ot_div_head;
			} else if (($scope.listSelection.length - 1) == x) {
				$scope.proceedSubmission($scope.currOTs, currDiv, $scope.names);
				$scope.names = "";
				$scope.currOTs = [];
				currDiv = $scope.ots[x];
			}

			x++;
		}

		/*$scope.ots = ot;
		$scope.names = "";
		e = 0;
		while($scope.listSelection.length > e){
          $scope.names = "OT Applicant: <strong>" + ot[e].ot_emp_name + "</strong><br/>OT Date: <strong>" + ot[e].ot_act_fdate + "</strong><br/>OT Time: <strong>" + ot[e].ot_act_ftime + "-" + ot[e].ot_act_ttime + "</strong><br/><br/>" + $scope.names;
          e++;
        }
        $scope.approvers = [];
        adminFactory.getApprovers().then(function(res){
	    	$scope.approvers = res.data;
	    	var tplCrop = '<fieldset><h4><strong>Send Email Notification to Division Head</strong></h4><div class="col-md-12">' +
	              '<select class="form-control input-sm" ng-model="emailApprover"><option ng-repeat="app in approvers" value="{{ $index }}">{{ app.emp_name }}</option></select>' + 
	              '<br/> <button ng-click="proceedSubmission(ots, emailApprover)" class="btn btn-primary">OK</button></div></fieldset>';
		  	var template = angular.element(tplCrop);
		  	var linkFn = $compile(template);
		  	var html= linkFn($scope);

			  bootbox.dialog({
			      message: html
			  });

	      })*/
	}

	$scope.otSelection = [];
	$scope.listSelection = [];

	$scope.toggleSelection2 = function toggleSelection2(selectionName, listSelection) {

		idx = listSelection.indexOf(selectionName);

		if (idx > -1) {
			listSelection.splice(idx, 1);
		} else {
			listSelection.push(selectionName);
		}
		$scope.otSelection = listSelection;
		$scope.listSelection = listSelection;
		console.log(listSelection);

	};

})


app.controller("attendanceController", function($scope, adminFactory, $compile) {
	$scope.attendance = [];
	$scope.from = moment().format("YYYY-MM-DD");
	$scope.to = moment().format("YYYY-MM-DD");
	$scope.company = "";

	$scope.retrieve = function(from, to, company) {
		console.log(from + ' ' + to + ' ' + company);
		adminFactory.getAllAttendanceLogs(from, to, company).then(function(result) {
			$scope.attendance = result.data;
		})
	}

	$scope.printAttendance = function(datas) {
		x = datas.length;
		y = 0;
		tmp = "";
		while (x > y) {
			tmp = tmp + "<tr><td>" + datas[y].dtr_id + "</td><td>" + datas[y].dtr_name + "</td><td>" + datas[y].dtr_date + "</td><td>" + datas[y].dtr_time + "</td><td>" + datas[y].dtr_mode + "</td></tr>";
			y++;
		}
		tplCrop = "<div><table><tr>" +
			"<td><strong>EMPLOYEE ID</strong></td><td><strong>NAME</strong></td><td><strong>DATE</strong></td><td><strong>TIME</strong></td><td><strong>MODE</strong></td></tr>" +
			tmp +
			"</table>" +
			"</div>";
		newWin = window.open("");
		newWin.document.write("<html><head><style>table { border-collapse: collapse;width: 100%; font-size: 12px;}th, td {padding: 5px;text-align: left;border-bottom: 1px solid #ddd; }</style></head>" + tplCrop + "</html>");
		newWin.print();
		newWin.close();
	}

	$scope.exportExcel = function(datas) {
		x = datas.length;
		y = 0;
		tmp = "";
		while (x > y) {
			tmp = tmp + "<tr><td>" + datas[y].dtr_id + "</td><td>" + datas[y].dtr_name + "</td><td>" + datas[y].dtr_date + "</td><td>" + datas[y].dtr_time + "</td><td>" + datas[y].dtr_mode + "</td></tr>";
			y++;
		}
		tplCrop = "<div><table border='1'><tr>" +
			"<td><strong>EMPLOYEE ID</strong></td><td><strong>NAME</strong></td><td><strong>DATE</strong></td><td><strong>TIME</strong></td><td><strong>MODE</strong></td></tr>" +
			tmp +
			"</table>" +
			"</div>";

		var template = angular.element(tplCrop);
		var linkFn = $compile(template);
		var html = linkFn($scope);

		var link = document.createElement("a");
		link.download = "Attendance Logs.xls";
		link.href = 'data:application/vnd.ms-excel,' + encodeURIComponent($(html).html());
		link.click();
	}


})