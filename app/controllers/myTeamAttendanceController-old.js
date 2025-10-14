app.controller("myTeamAttendanceController", function($scope, $rootScope, adminFactory, authService){
	$scope.rtable = authService.authentication.rtable;
	$scope.rno = authService.authentication.rno;
	$scope.position = authService.authentication.position;
	$scope.userID = authService.authentication.userAccount;
	$scope.userName = authService.authentication.userFName + " " + authService.authentication.userLName;
	$scope.myEmps = [];
	$scope.search = {
		fdate: new Date(moment().format("YYYY-MM-DD")),
		tdate: new Date(moment().format("YYYY-MM-DD")),
		emp_code: "ALL",
		logs: "ALL"
	};
	$scope.isFilter = false;
	$scope.logs = [];
	$scope.filteredLogs = [];

	init();

	function init(){
		if($scope.position != "rnkNfile"){
	      employeeList($scope.rtable, $scope.rno, $scope.userID);
	    }
	}

	function employeeList(table, rno, userID) {
		adminFactory.getMyEmployeeList(table, rno, userID).success(function(apps) {
			$scope.myEmps = apps;
		})
	};

	$scope.searchAttendance = function(search){
		$rootScope.addActivity($scope.userID, "MY TEAM'S ATTENDANCE", $scope.userName + " PERFORMS ATTENDANCE SEARCH");
		$scope.logs = [];
		console.log(search, $scope.myEmps);
		adminFactory.myTeamAttendance(search, $scope.myEmps).then(function(result){
			console.log(result);
			$scope.logs = result.data.dtr;
			$scope.leaveRemarks = result.data.remarks.leave;
			$scope.holidayRemarks = result.data.remarks.holiday;
			$scope.obRemarks = result.data.remarks.ob;
			/*x = 0;
			while($scope.myEmps.lenght > x){

				x++;
			}*/
			for (var i = $scope.holidayRemarks.length - 1; i >= 0; i--) {
				console.log($scope.holidayRemarks[i].holiday_date);
				holIndex = $scope.logs.map(x=>x.dtr_date === $scope.holidayRemarks[i].holiday_date && x.dtr_code === $scope.holidayRemarks[i].emp_code);
				console.log(holIndex);
				x = 0;
				while(holIndex.length > x){
					if(holIndex[x]){
						//true
						$scope.logs[x].remarks = holidayType($scope.holidayRemarks[i].holiday_type) + ": " + $scope.holidayRemarks[i].holiday_name + " ";
					}
					x++;
				}
			}

			for (var i = $scope.leaveRemarks.length - 1; i >= 0; i--) {
				console.log($scope.leaveRemarks[i].emp_code, $scope.leaveRemarks[i].leave_date);
				lvindex = $scope.logs.map(x=>x.dtr_code === $scope.leaveRemarks[i].emp_code && x.dtr_date === $scope.leaveRemarks[i].leave_date);
				/*if(lvindex >= 0){
					$scope.logs[lvindex].remarks = $scope.logs[lvindex].remarks + leaveType($scope.leaveRemarks[i].leave_type) + ": " + $scope.leaveRemarks[i].leave_remarks + " ";
				}*/
				x = 0;
				while(lvindex.length > x){
					if(lvindex[x]){
						$scope.logs[x].remarks = $scope.logs[x].remarks + leaveType($scope.leaveRemarks[i].leave_type) + ": " + $scope.leaveRemarks[i].leave_remarks + " ";
					}
					x++;
				}
			}

			for (var i = $scope.obRemarks.length - 1; i >= 0; i--) {
				console.log($scope.obRemarks[i].ob_date);
				obIndex = $scope.logs.map(x=>x.dtr_code === $scope.obRemarks[i].emp_code && x.dtr_date === $scope.obRemarks[i].ob_date);
				/*if(obIndex >= 0){
					$scope.logs[obIndex].remarks = $scope.logs[obIndex].remarks + $scope.obRemarks[i].remarks + " ";
				}*/
				x = 0;
				while(obIndex.length > x){
					if(obIndex[x]){
						$scope.logs[x].remarks = $scope.logs[x].remarks + $scope.obRemarks[i].remarks + " ";
					}
					x++;
				}
			}

			$scope.filteredLogs = [];
			if($scope.search.logs == "ALL"){
				$scope.filteredLogs = $scope.logs;
			}else{
				x = 0;
				while($scope.logs.length > x){
					if($scope.logs[x].with_logs == $scope.search.logs){
						$scope.filteredLogs.push($scope.logs[x]);
					}
					x++;
				}
			}
		})
	}

	function leaveType($leaveType){
		if($leaveType == 'S' || $leaveType == 'L'){
			return "SICK LEAVE";
		}else if($leaveType == 'V' || $leaveType == 'O' || $leaveType == 'H'){
			return "VACATION LEAVE";
		}else if($leaveType == 'E'){
			return "EMERGENCY LEAVE";
		}else if($leaveType == 'B'){
			return "ABSENT";
		}else if($leaveType == 'A'){
			return "SUSPENDED";
		}else if($leaveType == 'M'){
			return "MATERNITY LEAVE";
		}else if($leaveType == 'P'){
			return "PATERNITY LEAVE";
		}else{
			return "LEAVE";
		}
	}

	function holidayType($holType){
		if($holType == "S"){
			return "SPECIAL NON-WORKING HOLIDAY";
		}else if($holType == "L"){
			return "LEGAL HOLIDAY";
		}else{
			return "HOLIDAY";
		}
	}

	$scope.filterLogs = function(val){
		$scope.filteredLogs = [];
		if(val == "ALL"){
			$scope.filteredLogs = $scope.logs;
		}else{
			x = 0;
			while($scope.logs.length > x){
				if($scope.logs[x].with_logs == val){
					$scope.filteredLogs.push($scope.logs[x]);
				}
				x++;
			}
		}
	}

	$scope.exportToExcel = function(tableID, filename){
	    TableToExcel.convert(document.getElementById(tableID), {
            name: filename + ".xlsx",
            sheet: {
            name: "Sheet1"
            }
        });
	}

})