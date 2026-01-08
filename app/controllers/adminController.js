	app.controller('adminController', function($scope, adminFactory, $interval, $compile, $location, authService, $rootScope) {
	$scope.logs = [];
	$scope.from = moment().format("YYYY-MM-DD");
	$scope.to = moment().format("YYYY-MM-DD");


	$scope.dateToday = moment().format("DD MMMM YYYY, dddd");

	init();


 
	function init() {

	$scope.company = "";
	$scope.fdate = "";
	$scope.tdate = "";
	$scope.emp_name = "";
	$scope.attendanceLogs = [];
	$scope.user_code = authService.authentication.userAccount;
	$emp_nname = "";
	$emp_email = "";
	$emp_age = "";
	$emp_bloodtype = "";
	$emp_bday = "";
	$emp_dplace = "";
	$emp_marital_status = "";
	$emp_gender = "";
	$emp_religion = "";
	$emp_nationality = "";
	$emp_height = "";
	$emp_weight = "";
	$emp_cell = "";
	$emp_telno = "";
	$e_con_name = "";
	$e_con_num = "";
	$emp_notes = "";
	$e_con_name2 = "";
	$e_con_num2 = "";
	$emp_notes2 = "";
	$emp_city_house_no = "";
	$emp_city_bldng_name = "";
	$emp_city_street = "";
	$emp_city_subd = "";
	$emp_city_brngy = "";
	$emp_city_city = "";
	$emp_city_prov = "";
	$emp_city_zip = "";
	$emp_perm_house_no = "";
	$emp_perm_bldng_name = "";
	$emp_perm_street = "";
	$emp_perm_subd = "";
	$emp_perm_brngy = "";
	$emp_perm_city = "";
	$emp_perm_prov = "";
	$emp_perm_zip = "";
	
	$emp_comp_mail = "";
	$emp_comp_num = "";
	$emp_philno = "";
	$phil_ded = "";

	$emp_fname = "";
	$emp_mid = "";
	$emp_lname = "";
	$emp_suffix = "";
	$level_code = "";
	$post_desc = "";
	$emp_type = "";
	$emp_status = "";
	$proj_assigned = "";
	$proj_name = "";
	$emp_probi = "";
	$emp_hdate = "";
	$emp_regularization = "";
	$emp_anniv = "";
	$emp_rdate = "";
	$emp_acctno = "";
	$emp_acc_status = "";
	$emp_taxcode = "";
	$emp_rtype = "";
	$emp_sssno = "";
	$sss_ded = "";
	$emp_pagno = "";
	$pag_ded = "";
	$emp_tinno = "";
	$tax_ded = "";
	$prev_vl = "";
	$prev_sl = "";
	$if_specialEmp = "";
	$tenure_year = "";
	$schedule_cod = "";
	
	$app_languages_a = "";
	$app_languages_b = "";
	$app_languages_c = "";
	$app_hobbies_a = "";
	$app_hobbies_b = "";
	$app_hobbies_c = "";
	$app_strength_a = "";
	$app_strength_b = "";
	$app_strength_c = "";
	$app_weakness_a = "";
	$app_weakness_b = "";
	$app_weakness_c = "";
	$app_comp_sep = "";
	$app_comp_sep_dtl = "";
	$app_drive_year = "";
	$app_drive_accident = "";
	$app_drive_accident_dtl = "";
	$applicant_id = "";
		$rootScope.currentRoute = $location.url();
		adminFactory.getAttendanceLogToday().then(function(result) {
			$scope.logs = result.data;
		})


		authService.fillAuthData;
		console.log(authService.authentication);
	}

	if ($location.url() == '/dtr' || $location.url() == '/dtr-ccu' || $location.url() == '/dtr-cebu') {
		var timeInt = 0;
		var timer = $interval(function() {
			if ($location.url() == '/dtr') {
				adminFactory.getAttendanceLogToday().then(function(result) {
					$scope.logs = result.data;
				})
			} else if ($location.url() == '/dtr-ccu') {
				adminFactory.getAttendanceLogTodayCCU().then(function(result) {
					$scope.logsccu = result.data;
				})
			} else if ($location.url() == '/dtr-cebu') {
				adminFactory.getAttendanceLogTodayCebu().then(function(result) {
					$scope.logscebu = result.data;
				})
			}
			timeInt++;
			if (timeInt === 1000) {

				timeInt = 0;
			}
		}, 1000);
	}


	$scope.getEmpAttendancePayroll = function(date) {
		adminFactory.getEmpAttendancePayroll(moment(date).format("YYYY-MM-DD")).then(function(result) {
			console.log(result.data);
			$scope.attendanceLogs = result.data;
		})
	}
	$scope.fixAttendance = function(dtr_date, emp_code, actual_in, actual_out) {
		console.log(dtr_date, emp_code, actual_in, actual_out);
		adminFactory.updateAttendance(dtr_date, emp_code, actual_in, actual_out).then(function(result) {
			console.log(result);
		})
	}


})

// app.controller("calendarController", function($rootScope, $scope, adminFactory, $compile) {
// 	$scope.nid= 0,
// 	$scope.nholiday_date= new Date(moment().format("YYYY-MM-DD")),
// 	$scope.nholiday_name= "",
// 	$scope.nholiday_type= "",
// 	$scope.nlocal= "",
// 	$scope.nbranch= "",
// 	$scope.nrecurring= ""
	
// 	init();
// 	function init() {
// 		adminFactory.getBranch().then(function(result) {
// 			$scope.branch_list = result.data;
// 		})

// 		adminFactory.getCalendar().then(function(result) {
// 			$scope.holidays = result.data;
// 		})
// 		//getHolidayDetails 
// 		$scope.getHolidayDetails = function(id){
// 			adminFactory.getHolidayDetails(id).then(function(result){
				
// 				$scope.id = result.data.id;
// 				$scope.holiday_date = result.data.holiday_date;
// 				$scope.holiday_name = result.data.holiday_name;
// 				$scope.holiday_type = result.data.holiday_type;
// 				$scope.local = result.data.local;
// 				$scope.branch = result.data.branch;
// 				$scope.recurring = result.data.recurring;
// 				console.log($scope.holiday_date);

// 				$scope.holiday_date= new Date(moment($scope.holiday_date).format('YYYY-MM-DD'));
// 			})
// 		}	

				
// 	}

// 	$scope.removeRow = function(category, index) {
// 		console.log(category, index);
// 		bootbox.confirm("Are you sure you want to remove this data?", function(result) {
// 			if (result) {
// 				if (category == 'calendar') {
// 					adminFactory.deleteCalendar($scope.holidays[index].id, category).then(function(result) {
// 						if (result.data.message == "success") {
// 							$scope.holidays.splice(index, 1);
// 							Notification.show("Relative Updated Successfully.");
// 						} else {
// 							bootbox.alert("Something went wrong: " + result.data.message);
// 						}
// 					})
// 				}
// 			}
// 		})
// 	}

// 	$scope.updCalendar = function(id, holiday_date, holiday_name, holiday_type, local, branch, recurring) {
// 		console.log(id, holiday_date, holiday_name, holiday_type, local, branch, recurring);
// 		bootbox.dialog({
// 		animate: true,
// 		backdrop: true,
// 		message:  "Are you sure you want to Update this Holiday?",
// 		title: " ",
// 		buttons: {
// 		 cancel: {
// 		     label: 'No', 
// 		     callback: function(){
// 		         return true;
// 		     }
// 		 },                  
// 		 save: {
// 		     label: "Yes", 
// 		     className: "btn btn-primary",
// 		     callback: function(){
// 		         adminFactory.updCalendar(id, holiday_date, holiday_name, holiday_type, local, branch, recurring).then(function(result) {
// 		             console.log(result);
// 		             // body...
// 		             if (result.data.message == 'success') {
// 		                 Notification.show("Successfully Added/Updated.");
// 		             }
// 		             adminFactory.getCalendar().then(function(result) {
// 		                 $scope.holidays = result.data;
// 		             })
// 		         })

// 		         return true;
// 		     }
		    
// 		 }
// 		}
// 		})
// 		return true;
// 	}

// 	$scope.insertCalendar = function(nid, nholiday_date, nholiday_name, nholiday_type, nlocal, nbranch, nrecurring) {
// 		console.log(nid, nholiday_date, nholiday_name, nholiday_type, nlocal, nbranch, nrecurring);
// 		bootbox.dialog({
// 		animate: true,
// 		backdrop: true,
// 		message:  "Are you sure you want to Add New Holiday?",
// 		title: " ",
// 		buttons: {
// 		 cancel: {
// 		     label: 'No', 
// 		     callback: function(){
// 		         return true;
// 		     }
// 		 },                  
// 		 save: {
// 		     label: "Yes", 
// 		     className: "btn btn-primary",
// 		     callback: function(){
// 		         adminFactory.insertCalendar(nid, nholiday_date, nholiday_name, nholiday_type, nlocal, nbranch, nrecurring).then(function(result) {
// 					console.log(result);
// 					// body...
// 					if (result.data.message == 'success') {
// 					 Notification.show("Successfully Added/Updated.");
// 					}


// 					$scope.nid= 0,
// 					$scope.nholiday_date= new Date(moment().format("YYYY-MM-DD")),
// 					$scope.nholiday_name= "",
// 					$scope.nholiday_type= "",
// 					$scope.nlocal= "",
// 					$scope.nbranch= "",
// 					$scope.nrecurring= ""

// 					adminFactory.getCalendar().then(function(result) {
// 					 $scope.holidays = result.data;
// 					})
// 		         })

// 		         return true;
// 		     }
		    
// 		 }
// 		}
// 		})
// 		return true;
// 	}


// })
app.controller("calendarController", function($rootScope, $scope, adminFactory, $compile) {
	$scope.nid= 0,
	$scope.nholiday_date= new Date(moment().format("YYYY-MM-DD")),
	$scope.nholiday_name= "",
	$scope.nholiday_type= "REGULAR",
	$scope.nlocal= "NATIONAL",
	$scope.nbranch= "--",
	$scope.nrecurring = "NO",
	
	init();
	function init() {
		adminFactory.getBranch().then(function(result) {
			$scope.branch_list = result.data;
		})

		adminFactory.getCalendar().then(function(result) {
			$scope.holidays = result.data;
		})
		//getHolidayDetails 
		$scope.getHolidayDetails = function(id){
			adminFactory.getHolidayDetails(id).then(function(result){
				
				$scope.id = result.data.id;
				$scope.holiday_date = result.data.holiday_date;
				$scope.holiday_name = result.data.holiday_name;
				$scope.holiday_type = result.data.holiday_type;
				$scope.local = result.data.local;
				$scope.branch = result.data.branch;
				$scope.recurring = result.data.recurring;
				console.log($scope.holiday_date);

				$scope.holiday_date= new Date(moment($scope.holiday_date).format('YYYY-MM-DD'));
			})
		}	

				
	}

	$scope.changeLocal = function(){
		if($scope.nlocal=='NATIONAL'){
			$scope.nbranch= "--";
		}else{
			$scope.nbranch= "";
		}

		if($scope.local=='NATIONAL'){
			$scope.branch= "--";
		}else{
			$scope.branch= "";
		}
		
	}

	$scope.removeRow = function(category, index) {
		console.log(category, index);
		bootbox.confirm("Are you sure you want to remove this data?", function(result) {
			if (result) {
				if (category == 'calendar') {
					adminFactory.deleteCalendar($scope.holidays[index].id, category).then(function(result) {
						if (result.data.message == "success") {
							$scope.holidays.splice(index, 1);
							Notification.show("Relative Updated Successfully.");
						} else {
							bootbox.alert("Something went wrong: " + result.data.message);
						}
					})
				}
			}
		})
	}

	$scope.updCalendar = function(id, holiday_date, holiday_name, holiday_type, local, branch, recurring) {
		console.log(id, holiday_date, holiday_name, holiday_type, local, branch, recurring);

		$scope.holError = "";
		if (holiday_name == '') {
			$scope.holError = "Holiday Name must not be empty!";
			alert($scope.holError); // Alert for empty holiday name
		} else if (holiday_type == '') {
			$scope.holError = "Holiday Type must not be empty!";
			alert($scope.holError); // Alert for empty holiday type
		} else if (local == '') {
			$scope.holError = "Local/National must not be empty!";
			alert($scope.holError); // Alert for empty local/national
		} else if (branch == '') {
			$scope.holError = "Branch must not be empty!";
			alert($scope.holError); // Alert for empty branch
		} else if (recurring == '') {
			$scope.holError = "Recurring must not be empty!";
			alert($scope.holError); // Alert for empty recurring
		} else if (local == 'LOCAL' && branch == '--') {
			$scope.holError = "Select branch for local holidays!";
			alert($scope.holError); // Alert for empty recurring
		} else if (local == 'NATIONAL' && branch != '--') {
			$scope.holError = "Select '--' as branch for National holidays!";
			alert($scope.holError); // Alert for empty recurring
		}else {
			bootbox.dialog({
				animate: true,
				backdrop: true,
				message:  "Are you sure you want to Update this Holiday?",
				title: " ",
				buttons: {
				 cancel: {
					 label: 'No', 
					 callback: function(){
						 return true;
					 }
				 },                  
				 save: {
					 label: "Yes", 
					 className: "btn btn-primary",
					 callback: function(){
						 adminFactory.updCalendar(id, holiday_date, holiday_name, holiday_type, local, branch, recurring).then(function(result) {
							 console.log(result);
							 // body...
							 if (result.data.message == 'success') {
								 Notification.show("Successfully Added/Updated.");
							 }
							 adminFactory.getCalendar().then(function(result) {
								 $scope.holidays = result.data;
							 })
						 })
		
						 return true;
					 }
					
				 }
				}
				})
				return true;
		}


	
	}

	$scope.insertCalendar = function(nid, nholiday_date, nholiday_name, nholiday_type, nlocal, nbranch, nrecurring) {
		console.log(nid, nholiday_date, nholiday_name, nholiday_type, nlocal, nbranch, nrecurring);
		$scope.holError = "";
		if (nholiday_name == '') {
			$scope.holError = "Holiday Name must not be empty!";
			alert($scope.holError); // Alert for empty holiday name
		} else if (nholiday_type == '') {
			$scope.holError = "Holiday Type must not be empty!";
			alert($scope.holError); // Alert for empty holiday type
		} else if (nlocal == '') {
			$scope.holError = "Local/National must not be empty!";
			alert($scope.holError); // Alert for empty local/national
		} else if (nbranch == '') {
			$scope.holError = "Branch must not be empty!";
			alert($scope.holError); // Alert for empty branch
		} else if (nrecurring == '') {
			$scope.holError = "Recurring must not be empty!";
			alert($scope.holError); // Alert for empty recurring
		} else if (nlocal == 'LOCAL' && nbranch == '--') {
			$scope.holError = "Select branch for local holidays!";
			alert($scope.holError); // Alert for empty recurring
		} else if (nlocal == 'NATIONAL' && nbranch != '--') {
			$scope.holError = "Select '--' as branch for National holidays!";
			alert($scope.holError); // Alert for empty recurring
		}
		else {
			bootbox.dialog({
			animate: true,
			backdrop: true,
			message:  "Are you sure you want to Add New Holiday?",
			title: " ",
			buttons: {
			cancel: {
				label: 'No', 
				callback: function(){
					return true;
				}
			},                  
			save: {
				label: "Yes", 
				className: "btn btn-primary",
				callback: function(){
					adminFactory.insertCalendar(nid, nholiday_date, nholiday_name, nholiday_type, nlocal, nbranch, nrecurring).then(function(result) {
						console.log(result);
						// body...
						if (result.data.message == 'success') {
						Notification.show("Successfully Added/Updated.");
						}


						$scope.nid= 0,
						$scope.nholiday_date= new Date(moment().format("YYYY-MM-DD")),
						$scope.nholiday_name= "",
						$scope.nholiday_type= "REGULAR",
						$scope.nlocal= "NATIONAL",
						$scope.nbranch= "--",
						$scope.nrecurring = "NO",

						adminFactory.getCalendar().then(function(result) {
						$scope.holidays = result.data;
						})
					})

					return true;
				}
				
			}
			}
			})
			return true;
		}
		


	}


})
app.controller("attendanceController", function($scope, adminFactory, $compile) {
	$scope.attendance = [];
	$scope.from = moment().format("YYYY-MM-DD");
	$scope.to = moment().format("YYYY-MM-DD");
	$scope.company = "";
	$scope.managers = [];

	$scope.dateToday = moment().format("DD MMMM YYYY, dddd");
	init();

	function init() {
		adminFactory.getManagers().then(function(result) {
			$scope.managers = result.data;
			console.log($scope.managers);
		})
	}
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

	$scope.dispDTR = function(emp) {

		adminFactory.getAttendanceLogDay2(emp.emp_code, moment().format("YYYY-MM-DD")).then(function(result) {
			$scope.empDTR = [];
			$scope.empDTR = result.data;
			adminFactory.getRemarks(emp.emp_code, moment().format("YYYY-MM-DD")).then(function(result2) {
				//console.log(result2);
				$scope.remarksDTR = result2.data;
				console.log($scope.remarksDTR);
				var tplCrop = '<fieldset><div class="col-md-12">' +
					'<h4>' + emp.emp_lname + ', ' + emp.emp_fname + ' ' + emp.emp_mi.substring(0, 1) + '. <br/>' + emp.comp_name + '<br/>ID ' + emp.emp_code + '</h4>' +
					'<table class="table" style="font-size: 12px;"><thead><th>EMPLOYEE ID</th><th>NAME</th><th>DATE</th><th>TIME</th><th>MODE</th><th>DTR SOURCE</th><th>COMPANY</th></thead>' +
					'<tr ng-repeat="dtr in empDTR"><td>{{ dtr.dtr_id }}</td><td>{{ dtr.dtr_name }}</td><td>{{ dtr.dtr_date }}</td><td>{{ dtr.dtr_time | limitTo : 8 }}</td><td>{{ dtr.dtr_mode }}</td><td>{{ dtr.dtr_source || "Biometric / ID Card" }}</td><td>' + emp.company + '</td></tr>' +
					'<tr ng-if="empDTR.length == 0"><td colspan="6">NO RECORD FOUND</td></tr></table>' +
					'<br/><br/><table class="table" ng-if="remarksDTR.length != 0" style="font-size: 12px;"><tr><td width="20%"><strong>TYPE</strong></td><td width="80%"><strong>REMARKS</strong></td></tr>' +
					'<tr ng-repeat="rem in remarksDTR"><td>{{ rem.type }}</td><td>{{ rem.remarks }}</td></tr>' +
					'</table></div></fieldset>';
				var template = angular.element(tplCrop);
				var linkFn = $compile(template);
				var html = linkFn($scope);

				bootbox.dialog({
					message: html
				});
			})

		})

	}

	$scope.changeMode = function(dtr_code, dtr_date, dtr_time, dtr_mode, dtr_company) {

		if (dtr_mode == "OUT") {
			bootbox.confirm("DTR of " + dtr_code + " - " + dtr_date + " " + dtr_time + " Change DTR Mode to IN?", function(result) {
				if (result) {
					adminFactory.dtrChangeMode(dtr_code, dtr_date, dtr_time, 'IN', dtr_company).then(function(result) {
						bootbox.alert(result.data);
					})
				}
			})
		} else {
			bootbox.confirm("DTR of " + dtr_code + " - " + dtr_date + " " + dtr_time + " Change DTR Mode to OUT?", function(result) { 
				if (result) {
					adminFactory.dtrChangeMode(dtr_code, dtr_date, dtr_time, 'OUT', dtr_company).then(function(result) {
						bootbox.alert(result.data);
					})
				}
			})
		}
	}


})

app.controller('userController', function($scope, $rootScope, authService, adminFactory, $http, $compile) {  
	$scope.time = moment().format();
	$scope.users = [];
	$scope.datasources = [];
	$scope.employment_stat = [];
	$scope.employee_record = [];
	$scope.personal_record = [];
	$scope.position_list = [];
	$scope.company_list = [];
	$scope.branch_list = [];
	$scope.department_list = [];
	$scope.division_list = [];
	$scope.section_list = [];
	$scope.civil_status = [];

	$scope.family_members = [];
	$scope.education_attain = [];
	$scope.certificate_attain = [];
	$scope.empHistory = [];
	$scope.approvers = [];
	$scope.emp_schedule = [];
	$userLName = authService.authentication.userLName;
	$userFName = authService.authentication.userFName;
	$scope.user_code = authService.authentication.userAccount;
	$scope.disableID = true;

	$scope.currentView = 1;

	/* new code 250115 */
	$scope.trainingCourseList = [];
	/* end */

	init();

	function init() {

		/* new code 250115 */
		getTrainingCourse();
		/* end */

		$scope.employee_record.emp_photo = "face";
		adminFactory.getAllUsers().then(function(result) {
			$scope.users = result.data;
			console.log($scope.users);
		})
		adminFactory.getEmploymentStatus().then(function(result) {
			$scope.employment_stat = result.data;
		})
		adminFactory.getAllPositions().then(function(result) {
			$scope.position_list = result.data;
		})
		adminFactory.getAllPositionsLvl().then(function(result) {
			$scope.position_level = result.data;
			console.log($scope.position_level);
		})
		adminFactory.getCompanies().then(function(result) {
			$scope.company_list = result.data;
		})
		adminFactory.getBranch().then(function(result) {
			$scope.branch_list = result.data;
			console.log($scope.branch_list);
		})
		adminFactory.getAllDepartments().then(function(result) {
			$scope.department_list = result.data;
		})
		adminFactory.getAllDivisions().then(function(result) {
			$scope.division_list = result.data;
		})
		adminFactory.getAllSections().then(function(result) {
			$scope.section_list = result.data;
		})
		adminFactory.getAllApprovers().then(function(result) {
			$scope.approvers = result.data;
		})
		adminFactory.getBldupDatasource().then(function(result) {
			$scope.datasources = result.data;
			console.log(result);
		})
		adminFactory.getApplicationBuildUps().then(function(result) {
			$scope.civil_status = result.data.civil_status;
		})
		adminFactory.getSchedDetails().then(function(result) {
			$scope.sched_hdr = result.data;
			console.log(result);
		})
	}

	/* new code 250115 */
	function getTrainingCourse(){
		adminFactory.getTrainingCourseList().then(function(result){
		  	$scope.trainingCourseList = result.data;
		  	console.log($scope.trainingCourseList,"list");
		})
	  }
	/* end */

	 // validateLeaves
	$scope.validateLeaves = function() {
		adminFactory.validateLeaves().then(function(result){
		console.log(result);

		})
	}
  
	$scope.viewContent = function(val) {
		$scope.currentView = val;
	}

	$scope.printEmpInfo = function() {
		$FrName = "";
		$FrAdd = "";
		$FrOcc = "";
		$FrPhone = "";

		$MrName = "";
		$MrAdd = "";
		$MrOcc = "";
		$MrPhone = "";

		$SrName = "";
		$SrAdd = "";
		$SrOcc = "";
		$SrPhone = "";

		$comp201 = $scope.employee_record.comp201;
		$personal = $scope.employee_record.personal_record;

		$awards = $scope.employee_record.award;
		$educ = $scope.employee_record.educational_background;
		$exam = $scope.employee_record.licenses;

		$fam = $scope.employee_record.dependents;
		$other = [];
		$personal = $scope.employee_record.personal_record;

		$ref = null;
		$trainings = $scope.employee_record.training;
		$work = $scope.employee_record.work_experience;

		$a = $fam.length - 1;
		$x = 0;
		$family = "";
		while ($a >= $x) {
			$family = $family + "<tr><td>" + $fam[$x].rel_dep + "</td><td>" + $fam[$x].name_dep + "</td><td>" + $fam[$x].add_dep + "</td><td>" + $fam[$x].occ_dep + "</td><td>" + $fam[$x].num_dep + "</td><tr>" +
			$x++;
		}
		$b = $awards.length - 1;
		$x = 0;
		$scholar = "";
		while ($b >= $x) {

			$scholar = $scholar + "<tr><td>" + $awards[$x].title + "</td><td>" + $awards[$x].date_given + "</td></tr>";

			$x++;
		}

		$b = $exam.length - 1;
		$x = 0;
		$license = "";
		while ($b >= $x) {

			$license = $license + "<tr><td>" + $exam[$x].license_name + "</td><td>" + $exam[$x].license_no + "</td><td>" + $exam[$x].expiration_date + "</td><td></td></tr>";

			$x++;
		}



		$c = $work.length - 1;
		$x = 0;
		$workingexp = "";
		while ($c >= $x) {

			$workingexp = $workingexp + "<tr><td>" + $work[$x].company_name + "</td><td>" + $work[$x].position + "</td><td>" + $work[$x].date_start + " - " + $work[$x].date_end + "</td><td></td><td></td></tr>";

			$x++;
		}


		$d = $trainings.length - 1;
		$x = 0;
		$training = "";
		while ($d >= $x) {

			$training = $training + "<tr><td>" + $trainings[$x].training + "</td><td></td><td>" + $trainings[$x].training_date + "</td><td></td></tr>";

			$x++;
		}

		$personalRef = "";
		/*
		$e = $ref.length - 1;
		$x = 0;
		while ($e >= $x) {

			$personalRef = $personalRef + "<tr><td>" + $ref[$x].app_ref_name + "</td><td>" + $ref[$x].app_ref_add + "/" + $ref[$x].app_ref_contact + "</td><td>" + $ref[$x].app_designation + "</td></tr>";

			$x++;
		}
		*/
		$f = $educ.length - 1;
		$x = 0;

		$education = "";
		while ($f >= $x) {

			$education = $education + "<tr><td width='15%'><p2>" + $educ[$x].level + "</td><td width='15%'>" + $educ[$x].school + "</td><td width='15%'>" + $educ[$x].year + "</td><td width='30%'>" + $educ[$x].dgree_course + "</td></tr>";
			$x++;
		}

		newWin = window.open("");
		newWin.document.write("<html>" +
        "<body><head><style> p { font-size: 23px;} p2 { font-size: 11px;} table, td, tr { border-bottom: 1px solid #000; padding: 0px 7px; font-size: 13px;}</style></head><div style='width:300px; float:left;'><img src='contents/images/companies/aspac.png' width='20%'/><br/><p>Application for Employment</p></div><div align='right' style='width:100px; float:right;'><img src='contents/images/applicants/A1700386.png' width='100px' height='100px'/>A1700386<br/></div>" +
        "<div><table width='100%'><tr style='background-color:#d9d9d9;'><td colspan='5'>Personal Data</td></tr>" +
        "<tr><td width='20%'><p2>Surname: </p2><br/>" + $comp201.emp_lname + "</td><td width='20%'><p2>Name:</p2><br/>" + $comp201.emp_fname + "</td><td width='20%'><p2>Middle Name:</p2><br/>" + $comp201.emp_miD + "</td><td width='20%'><p2>Suffix:</p2><br/>" + $comp201.emp_suffix + "</td><td width='20%'><p2>Nickame:</p2><br/></td><td width='20%'></td></tr>" +
        /*
        "<tr><td width='20%' colspan='3'><p2>Residential Address: </p2><br/>" + $personal[0].app_res_add_a + "</td><td width='20%' colspan='2'><p2>Phone:</p2><br/>" + $personal[0].app_res_tel + "</td></tr>" +
        "<tr><td width='20%' colspan='3'><p2>Provincial Address: </p2><br/>" + $personal[0].app_prov_add_a + "</td><td width='20%' colspan='2'><p2>Phone:</p2><br/>" + $personal[0].app_prov_tell_no + "</td></tr>" +
        
        "<tr><td width='20%'><p2>Mobilephone: </p2><br/>" + $personal[0].app_handphone + "</td><td width='20%'><p2>E-mail Address:</p2><br/>" + $personal[0].app_email + "</td><td width='20%'><p2>Date of Birth:</p2><br/>" + $personal[0].app_bday + "</td><td width='20%'><p2>Place of Birth:</p2><br/>" + $personal[0].app_bday_place + "</td><td width='20%'><p2>Religion: </p2><br/>" + $personal[0].app_religion + "</td></tr>" +
        "<tr><td width='20%'><p2>Nationality:</p2><br/>" + $personal[0].app_nationality + "</td><td width='20%'><p2>Status:</p2><br/>" + $personal[0].app_m_status + "</td><td width='20%'><p2>Gender:</p2><br/>" + $personal[0].app_gender + "</td></tr>" +
        "<tr><td width='20%'><p2>Driver's License No: </p2><br/>" + $personal[0].app_driver_no + "</td><td width='20%'><p2>SSS No:</p2><br/>" + $personal[0].app_sss + "</td><td width='20%'><p2>TIN No:</p2><br/>" + $personal[0].app_tin + "</td><td width='20%'><p2>HDMF No:</p2><br/>" + $personal[0].app_pagibig + "</td><td width='20%'><p2>HDMF No:</p2><br/>" + $personal[0].app_philhealth + "</td></tr></table>" +
        
        "<table width='100%'><tr style='background-color:#d9d9d9;'><td colspan='3'>Contact In Case of Emergency</td></tr>" +
        "<tr><td width='20%'><p2>Contact Name:</p2><br/>" + $personal[0].app_e_name + "</td><td width='20%'><p2>Contact Number:</p2><br/>" + $personal[0].app_e_number + "</td><td width='20%'><p2>Relationship:</p2><br/>" + $personal[0].app_e_notes + "</td></tr>"+
        "<tr><td width='20%'><p2>Contact Name:</p2><br/>" + $personal[0].app_e_name2 + "</td><td width='20%'><p2>Contact Number:</p2><br/>" + $personal[0].app_e_number2 + "</td><td width='20%'><p2>Relationship:</p2><br/>" + $personal[0].app_e_notes2 + "</td></tr>"+"</table>" +
        */

        "<table width='100%'><tr style='background-color:#d9d9d9;'><td colspan='5'>Family Members</td></tr>" +
        "<tr><td></td><td>Age</td><td>Address</td><td>Occupation</td><td>Phone No</td><tr>" +
        $family + "</table>" +
        
        "<table width='100%'><tr style='background-color:#d9d9d9;'><td colspan='6'>Educational Background</td></tr>" +
        "<tr><td width='15%'>Level</td><td width='45%'><p2>Name of School / University</td><td width='10%'><p2>Year Started</td><td width='10%'><p2>Year Ended</td><td width='10%'><p2>Year Graduated</td><td width='30%'><p2>Course</td></tr>" +
        $education + "</table>" +
        
        "<table width='100%'><tr style='background-color:#d9d9d9;'><td colspan='2'>Scholarships / Awards</td></tr>" +
        "<tr><td><p2>Name of Scholarship / Awards</td><td><p2>Year Received</td></tr>" +
        $scholar + "</table>" +
        "<table width='100%'><tr style='background-color:#d9d9d9;'><td colspan='4'>Licensing Examination/s Taken</td></tr>" +
        "<tr><td><p2>Name of Examination</td><td><p2>Rating</td><td><p2>Date</td><td><p2>Place</td></tr>" +
        $license + "</table>" +

        "<table width='100%'><tr style='background-color:#d9d9d9;'><td colspan='5'>Working Experience</td></tr>" +
        "<tr><td><p2>Employer's Name</p2></td><td><p2>Last Position Held</p2></td><td><p2>Date Employed</p2></td><td><p2>Last Salary held</p2></td><td><p2>Responsibilitie</p2>s</td></tr>" +
        $workingexp + "</table>" +
        "<table width='100%'><tr style='background-color:#d9d9d9;'><td colspan='5'>Trainings Attended</td></tr>" +
        "<tr><td><p2>Title</p2></td><td><p2>Conducted By</p2></td><td><p2>Date</p2></td><td><p2>Where Held</p2></td></tr>" +
        $training + "</table>" +
        "<table width='100%'><tr style='background-color:#d9d9d9;'><td colspan='5'>Personal References</td></tr>" +
        "<tr><td><p2>Name</p2></td><td><p2>Address / Phone No.</p2></td><td><p2>Designation</p2></td></tr>" +
        $personalRef + "</table>" +
        "</div><div align='right'><div style='width: 50%;' align='center'><br/><br/><u> &nbsp &nbsp &nbsp &nbsp" + $personal[0].app_fname + " " + $personal[0].app_mi + " " + $personal[0].app_lname + " &nbsp &nbsp &nbsp &nbsp</u> <br/> Applicant's Signature</div></div>" +
        "</body></html>");
      newWin.print();
      newWin.close();


	}

	$scope.changeEmpSched = function(user){ 
		$scope.employee_record.emp_code;
		$rootScope.addActivity($scope.user_code, "Change Schedule", "Change Schedule for " + $scope.employee_record.emp_code);
		adminFactory.changeEmpSched(user).then(function(result){

			// $scope.employee_record.employee_schedule = result.data;
			console.log(result.data);
			console.log($scope.employee_record.employee_schedule);
			$result_schedule = result.data;
			$scope.employee_record.group_code = result.data[0].group_code;
			const arr = ['Option 5','Option 6','Option 15','Option 16'];
				x = 0;
				// while ($scope.employee_record.employee_schedule.length > x && $scope.employee_record.group_code =='Option 1' || $scope.employee_record.group_code =='Option 2' || $scope.employee_record.group_code =='Option 3' || $scope.employee_record.group_code =='Option 4' || $scope.employee_record.group_code =='Option 7' || $scope.employee_record.group_code =='Option 8') {
				while ($result_schedule.length > x && !arr.includes($scope.employee_record.group_code)) {
					$scope.employee_record.employee_schedule[x].schedule_code = $scope.employee_record.group_code;
					$scope.employee_record.employee_schedule[x].day_type = $result_schedule[x].day_type;
					$scope.employee_record.employee_schedule[x].dayIn = new Date(moment().format('YYYY-MM-DD') + 'T' + $result_schedule[x].day_in);
					$scope.employee_record.employee_schedule[x].dayOut = new Date(moment().format('YYYY-MM-DD') + 'T' + $result_schedule[x].day_out);
					$scope.employee_record.employee_schedule[x].breakIn = new Date(moment().format('YYYY-MM-DD') + 'T' + $result_schedule[x].break_in);
					$scope.employee_record.employee_schedule[x].breakOut = new Date(moment().format('YYYY-MM-DD') + 'T' + $result_schedule[x].break_out);
					$scope.employee_record.employee_schedule[x].work_hrday = $result_schedule[x].work_hrday;
					$scope.employee_record.employee_schedule[x].work_hrweek = $result_schedule[x].work_hrweek;

					$scope.employee_record.employee_schedule[x].crossover = $result_schedule[x].crossover;
					
					$scope.dayIn = $result_schedule[x].day_in;
					$scope.dayInHrs = parseInt($scope.dayIn);

					$scope.dayOut = $result_schedule[x].day_out;
					$scope.dayOutHrs = parseInt($scope.dayOut);

					$scope.breakIn = $result_schedule[x].break_in;
					$scope.brkInHrs = parseInt($scope.breakIn);

					$scope.breakOut = $result_schedule[x].break_out;
					$scope.brkOutHrs = parseInt($scope.breakOut);

					$scope.totalBrkHrs = parseInt($scope.breakOut) - parseInt($scope.breakIn);
					// console.log($scope.totalBrkHrs);
					$scope.employee_record.employee_schedule[x].dayHrs = $result_schedule[x].work_hrday;
					//$scope.employee_record.employee_schedule[x].work_hrweek = $result_schedule[x].work_hrweek;
					// $scope.employee_record.employee_schedule[x].dayHrs =  (parseInt($scope.dayOutHrs) - parseInt($scope.dayInHrs)) - $scope.totalBrkHrs;
					// console.log($scope.employee_record.employee_schedule[x].dayHrs);
					x++;
				}
			
				x = 0;
				// while ($scope.employee_record.employee_schedule.length > x && ($scope.employee_record.group_code =='Option 5' || $scope.employee_record.group_code =='Option 6' || )) {
				while ($result_schedule.length > x && arr.includes($scope.employee_record.group_code)) {
					$scope.employee_record.employee_schedule[x].schedule_code = $scope.employee_record.group_code;
					$scope.employee_record.employee_schedule[x].day_type = $result_schedule[x].day_type;
					$scope.employee_record.employee_schedule[x].dayIn = new Date(moment().format('YYYY-MM-DD') + 'T' + $result_schedule[x].day_in);					
					$scope.employee_record.employee_schedule[x].dayOut = new Date(moment().format('YYYY-MM-DD') + 'T' + $result_schedule[x].day_out);
					$scope.employee_record.employee_schedule[x].breakIn = new Date(moment().format('YYYY-MM-DD') + 'T' + $result_schedule[x].break_in);
					$scope.employee_record.employee_schedule[x].breakOut = new Date(moment().format('YYYY-MM-DD') + 'T' + $result_schedule[x].break_out);
					$scope.employee_record.employee_schedule[x].work_hrday = $result_schedule[x].work_hrday;
					$scope.employee_record.employee_schedule[x].work_hrweek = $result_schedule[x].work_hrweek;


					$scope.employee_record.employee_schedule[x].crossover = $result_schedule[x].crossover;

					$scope.dayIn = $result_schedule[x].day_in;
					if(parseInt($scope.dayIn) == 0){
						$scope.dayInHrs = 0 - parseInt($scope.dayIn);

						$scope.dayOut = $scope.employee_record.employee_schedule[x].day_out;
						$scope.dayOutHrs = parseInt($scope.dayOut);

						$scope.breakIn = $scope.employee_record.employee_schedule[x].break_in;
						$scope.brkInHrs = parseInt($scope.breakIn);

						$scope.breakOut = $scope.employee_record.employee_schedule[x].break_out;
						$scope.brkOutHrs = parseInt($scope.breakOut);

						$scope.totalBrkHrs = parseInt($scope.breakOut) - parseInt($scope.breakIn);
						// console.log($scope.totalBrkHrs);

						//$scope.employee_record.employee_schedule[x].dayHrs =  (parseInt($scope.dayOutHrs) + parseInt($scope.dayInHrs)) - $scope.totalBrkHrs;
						//console.log($scope.employee_record.employee_schedule[x].dayHrs);
					}
					else{
						$scope.dayInHrs = 24 - parseInt($scope.dayIn);

						$scope.dayOut = $scope.employee_record.employee_schedule[x].day_out;
						$scope.dayOutHrs = parseInt($scope.dayOut);

						$scope.breakIn = $scope.employee_record.employee_schedule[x].break_in;
						$scope.brkInHrs = parseInt($scope.breakIn);

						$scope.breakOut = $scope.employee_record.employee_schedule[x].break_out;
						$scope.brkOutHrs = parseInt($scope.breakOut);

						$scope.totalBrkHrs = parseInt($scope.breakOut) - parseInt($scope.breakIn);
						// console.log($scope.totalBrkHrs);

						//$scope.employee_record.employee_schedule[x].dayHrs =  (parseInt($scope.dayOutHrs) + parseInt($scope.dayInHrs)) - $scope.totalBrkHrs;
						//console.log($scope.employee_record.employee_schedule[x].dayHrs);
					}
					$scope.employee_record.employee_schedule[x].dayHrs = $result_schedule[x].work_hrday;
					//$scope.employee_record.employee_schedule[x].work_hrweek = $result_schedule[x].work_hrweek;

					x++;					
				}

			console.log($scope.employee_record.employee_schedule);
				
		})
	}
	$scope.changePos = function(employee_record){
		// $scope.employee_record.emp_code;
		$rootScope.addActivity($scope.user_code, "Change Schedule", "Change Position Title " + $scope.employee_record.emp_code);
		adminFactory.changePos(employee_record).then(function(result){
			console.log(result.data);
			$scope.employee_record.comp201.post_desc = result.data[0].level_des;
			// $scope.employee_record.group_code = result.data[0].group_code;
		})
	}

	$scope.changeDatasource = function(payroll_db) {
		adminFactory.getEmpDetailsFromPayroll($scope.employee_record.emp_code, payroll_db).then(function(result2) {
			$scope.employee_record.comp201 = result2.data.comp201;
			console.log($scope.employee_record);
			if ($scope.employee_record.comp201) {
				$scope.employee_record.personal_record = result2.data.emp201;
				$scope.employee_record.personal_record.emp_bday = new Date(moment($scope.employee_record.personal_record.emp_bday).format('YYYY-MM-DD'));
				$scope.employee_record.dependents = result2.data.dependents;
				$scope.employee_record.educational_background = result2.data.educational_background;
				$scope.employee_record.licenses = result2.data.licenses;
				$scope.employee_record.work_experience = result2.data.work_experience;
				$scope.employee_record.pma = result2.data.pma;
				// Convert PMA move_date strings to Date objects for date inputs
				var pmaIdx = 0;
				while (pmaIdx < $scope.employee_record.pma.length) {
					if ($scope.employee_record.pma[pmaIdx].move_date) {
						$scope.employee_record.pma[pmaIdx].move_date = new Date($scope.employee_record.pma[pmaIdx].move_date);
					}
					pmaIdx++;
				}
				$scope.employee_record.pmes = result2.data.pmes;
				$scope.employee_record.training = result2.data.training;
				$scope.employee_record.da = result2.data.da;
				$scope.employee_record.employee_schedule = result2.data.work_schedule;
				$scope.employee_record.award = result2.data.award;
				$scope.employee_record.salary = result2.data.salary;
				$scope.employee_record.vl = result2.data.vl;
				$scope.employee_record.sl = result2.data.sl;
				
				console.log($scope.employee_record.sl);
				
				$scope.emp_vl = parseInt($scope.employee_record.comp201.prevl) - $scope.employee_record.sl;
				console.log($scope.emp_vl);

				x = 0;
				while ($scope.employee_record.employee_schedule.length > x ) {
					$scope.employee_record.employee_schedule[x].dayIn = new Date(moment().format('YYYY-MM-DD') + 'T' + $scope.employee_record.employee_schedule[x].day_in);
					$scope.employee_record.employee_schedule[x].dayOut = new Date(moment().format('YYYY-MM-DD') + 'T' + $scope.employee_record.employee_schedule[x].day_out);
					$scope.employee_record.employee_schedule[x].breakIn = new Date(moment().format('YYYY-MM-DD') + 'T' + $scope.employee_record.employee_schedule[x].break_in);
					$scope.employee_record.employee_schedule[x].breakOut = new Date(moment().format('YYYY-MM-DD') + 'T' + $scope.employee_record.employee_schedule[x].break_out);
					
					$scope.dayIn = $scope.employee_record.employee_schedule[x].day_in;
					if(parseInt($scope.dayIn) >= 20){
						$scope.dayInHrs = 24 - parseInt($scope.dayIn);

						$scope.dayOut = $scope.employee_record.employee_schedule[x].day_out;
						$scope.dayOutHrs = parseInt($scope.dayOut);

						$scope.breakIn = $scope.employee_record.employee_schedule[x].break_in;
						$scope.brkInHrs = parseInt($scope.breakIn);

						$scope.breakOut = $scope.employee_record.employee_schedule[x].break_out;
						$scope.brkOutHrs = parseInt($scope.breakOut);

						$scope.totalBrkHrs = parseInt($scope.breakOut) - parseInt($scope.breakIn);
						// console.log($scope.totalBrkHrs);

						$scope.employee_record.employee_schedule[x].dayHrs =  (parseInt($scope.dayOutHrs) + parseInt($scope.dayInHrs)) - $scope.totalBrkHrs;
						console.log($scope.employee_record.employee_schedule[x].dayHrs);
						x++;
					}
					
					else{
						$scope.dayInHrs = parseInt($scope.dayIn);

						$scope.dayOut = $scope.employee_record.employee_schedule[x].day_out;
						$scope.dayOutHrs = parseInt($scope.dayOut);

						$scope.breakIn = $scope.employee_record.employee_schedule[x].break_in;
						$scope.brkInHrs = parseInt($scope.breakIn);

						$scope.breakOut = $scope.employee_record.employee_schedule[x].break_out;
						$scope.brkOutHrs = parseInt($scope.breakOut);

						$scope.totalBrkHrs = parseInt($scope.breakOut) - parseInt($scope.breakIn);
						// console.log($scope.totalBrkHrs);

						$scope.employee_record.employee_schedule[x].dayHrs =  (parseInt($scope.dayOutHrs) - parseInt($scope.dayInHrs)) - $scope.totalBrkHrs;
						console.log($scope.employee_record.employee_schedule[x].dayHrs);
						x++;
					}
					
				}	
				x = 0;
				while ($scope.employee_record.dependents.length > x) {
					$scope.employee_record.dependents[x].bdate_dep = new Date(moment($scope.employee_record.dependents[x].bdate_dep).format('YYYY-MM-DD'));
					x++;
				}
				x = 0;
				while ($scope.employee_record.training.length > x) {
					$scope.employee_record.training[x].train_date = new Date(moment($scope.employee_record.training[x].train_date).format('YYYY-MM-DD'));
					x++;
				}
				x = 0;
				while ($scope.employee_record.da.length > x) {
					$scope.employee_record.da[x].date_offense = new Date(moment($scope.employee_record.da[x].date_offense).format('YYYY-MM-DD'));
					x++;
				}
				x = 0;
				while ($scope.employee_record.salary.length > x) {
					$scope.employee_record.salary[x].date_effect = new Date(moment($scope.employee_record.salary[x].date_effect).format('YYYY-MM-DD'));
					x++;
				}
				x = 0;
				while ($scope.employee_record.award.length > x) {
					$scope.employee_record.award[x].date_reward = new Date(moment($scope.employee_record.award[x].date_reward).format('YYYY-MM-DD'));
					x++;
				}
				x = 0;
				while ($scope.employee_record.pma.length > x) {
					$scope.employee_record.pma[x].move_date = new Date(moment($scope.employee_record.pma[x].move_date).format('YYYY-MM-DD'));
					x++;
				}
				x = 0;
				while ($scope.employee_record.pmes.length > x) {
					$scope.employee_record.pmes[x].move_date = new Date(moment($scope.employee_record.pmes[x].move_date).format('YYYY-MM-DD'));
					x++;
				}
			}
		})

	}

	// $scope.leaveAlloc = function(prevl){
	// 	console.log(prevl);
    	
 //    }

	$scope.selectPhoto = function(emp_code) {
		var tplCrop = `<fieldset>
							<h3>Upload Profile Photo</h3>
							<h6>Recommended: Maximum file size of 1.5 MB and resolution of 300x300 pixels</h6>
							<div class="file-upload col-sm-9 nopadding">
	                            <input type="file" file-model="myFile" accept="image/jpeg"/>
	                        </div>
	                        <div class="col-sm-3 nopadding">
	                        	<button class="btn btn-primary" ng-click="uploadFile(employee_record.emp_code)">Upload</button>
	                        	<br/>
	                        </div>
					   </fieldset>`;
		var template = angular.element(tplCrop);
		var linkFn = $compile(template);
		var html = linkFn($scope);
		bootbox.dialog({
			message: html,
			className: "uploadBox"
		});
	}
	$scope.uploadFile = function(emp_code) {
		var file = $scope.myFile;

		adminFactory.uploadFile(file, emp_code).then(function(result) {
			bootbox.hideAll();
			$scope.time = moment().format();
			console.log(result.data.message);
			if (result.data.message == "success") {
				bootbox.alert("Successfully uploaded");
			} else {
				bootbox.alert("Failed to uploaded");
			}
		})
	};

	$scope.mimic = function(emp_code, u_type) {
		bootbox.confirm("Do you want to simulate this account as ADMIN?", function(result) {
			if (result) {
				adminFactory.mimicAccount(emp_code, u_type).then(function(result) {
					if (result.data.message == 'success') {
						Notification.show("Account Successfully Copied in ADMIN Account");
					}
				})
			}
		})
	}


	$scope.empDetails = function(emp_code) {
		$scope.time = moment().format();
		$scope.disableID = true;
		adminFactory.getEmpRecord(emp_code).then(function(result) {
			console.log(result);
			$scope.employee_record = result.data[0];
			$scope.employee_record.emp_photo = $scope.employee_record.emp_code;
			
			// Store original approvers for comparison later
			$scope.originalApprovers = {
				otAuthorizer: $scope.employee_record.re_id_2,      // indicator 1
				loaApprover: $scope.employee_record.re_id,          // indicator 4
				obApprover: $scope.employee_record.re_id_3,         // indicator 5
				cwsApprover: $scope.employee_record.cws_redirect_id, // indicator 8
				pmesApprover: $scope.employee_record.pmes_approver_id // indicator 11
			};
			
			if ($scope.employee_record.ot_redirect == 'Y') {
				$scope.employee_record.ot_redirect = true;
			}
			if ($scope.employee_record.actual_ot_redirect == 'Y') {
				$scope.employee_record.actual_ot_redirect = true;
			}
			if ($scope.employee_record.cws_redirect == 'Y') {
				$scope.employee_record.cws_redirect = true;
			}
			if ($scope.employee_record.loa_redirect == 'Y') {
				$scope.employee_record.loa_redirect = true;
			}
			if ($scope.employee_record.ob_redirect == 'Y') {
				$scope.employee_record.ob_redirect = true;
			}

			$scope.dbName = 'payroll_aspac';
		
						
			if($scope.employee_record.company_code == '9'){
				$scope.dbName = 'payroll_aspac'
			}else if($scope.employee_record.company_code =='10'){
				$scope.dbName = 'payroll_superhawk'
			}else if($scope.employee_record.company_code =='11'){
				$scope.dbName = 'payroll_alchemy'
			}else{
				$scope.dbName = 'payroll_aspac';
			}


			

			dateToday = moment().format("YYYY-MM-DD"); 
			adminFactory.getLeaveCredits(emp_code, dateToday,$scope.dbName ).then(function(result4){
				$scope.payrollLeavesList = result4.data;
			})

	

			adminFactory.getEmpDetailsFromPayroll($scope.employee_record.emp_code, $scope.employee_record.payroll_db).then(function(result2) {
				console.log(result2);
				$scope.employee_record.comp201 = result2.data.comp201;
				if ($scope.employee_record.comp201) {
					$scope.employee_record.personal_record = result2.data.emp201;
					$scope.employee_record.personal_record.emp_bday = new Date(moment($scope.employee_record.personal_record.emp_bday).format('YYYY-MM-DD'));
					if ($scope.employee_record.personal_record.emp_marital_status == 'S') {
						$scope.employee_record.personal_record.emp_marital_status = 'SINGLE';
					} else if ($scope.employee_record.personal_record.emp_marital_status == 'M') {
						$scope.employee_record.personal_record.emp_marital_status = 'MARRIED';
					} else if ($scope.employee_record.personal_record.emp_marital_status == 'W') {
						$scope.employee_record.personal_record.emp_marital_status = 'WIDOW';
					}
					$scope.employee_record.dependents = result2.data.dependents;
					$scope.employee_record.educational_background = result2.data.educational_background;
					$scope.employee_record.licenses = result2.data.licenses;

					// Convert licenses move_date strings to Date objects for date inputs
					console.log("licenses", $scope.employee_record.licenses.length);
					var licIdx = 0;
					while (licIdx < $scope.employee_record.licenses.length) {
						if ($scope.employee_record.licenses[licIdx].expiration_date) {
							$scope.employee_record.licenses[licIdx].expiration_date = new Date($scope.employee_record.licenses[licIdx].expiration_date);
						}
						licIdx++;
					}
					
					$scope.employee_record.work_experience = result2.data.work_experience;
					$scope.employee_record.pma = result2.data.pma;
					// Convert PMA move_date strings to Date objects for date inputs
					var pmaIdx = 0;
					while (pmaIdx < $scope.employee_record.pma.length) {
						if ($scope.employee_record.pma[pmaIdx].move_date) {
							$scope.employee_record.pma[pmaIdx].move_date = new Date($scope.employee_record.pma[pmaIdx].move_date);
						}
						pmaIdx++;
					}
					
					$scope.employee_record.pmes = result2.data.pmes;

					// Convert pmes move_date strings to Date objects for date inputs
					console.log("licenses", $scope.employee_record.licenses.length);
					var pmesIdx = 0;
					while (pmesIdx < $scope.employee_record.pmes.length) {
						if ($scope.employee_record.pmes[pmesIdx].move_date) {
							$scope.employee_record.pmes[pmesIdx].move_date = new Date($scope.employee_record.pmes[pmesIdx].move_date);
						}
						pmesIdx++;
					}
					$scope.employee_record.training = result2.data.training;
					$scope.employee_record.da = result2.data.da;
					$scope.employee_record.employee_schedule = result2.data.work_schedule;
					$scope.employee_record.award = result2.data.award;	
					
					var awrdIdx = 0;
					while (awrdIdx < $scope.employee_record.award.length) {
						if ($scope.employee_record.award[awrdIdx].date_reward) {
							$scope.employee_record.award[awrdIdx].date_reward = new Date($scope.employee_record.award[awrdIdx].date_reward);
						}
						awrdIdx++;
					}

					$scope.employee_record.salary = result2.data.salary;
					$scope.employee_record.comp201.level_code = result2.data.comp201.position_lvl;
					$scope.empCode = result2.data.comp201.position_lvl;
					$scope.prev_vl = result2.data.comp201.prev_vl;
					$scope.prev_sl = result2.data.comp201.prev_sl;
					// $scope.employee_record.preTraining = result2.data.preTraining;
					// $scope.employee_record.preAward = result2.data.preAward;

					console.log("new details",$scope.employee_record.preTraining,$scope.employee_record.preAward);

					date = $scope.employee_record.personal_record.emp_bday
				    date = moment(date).format("YYYY-MM-DD");
				    console.log(date);
				    // console.log(moment().diff(date, 'years'));
				    $scope.employee_record.personal_record.emp_age = moment().diff(date, 'years');
				    // console.log($scope.employee_record.personal_record.emp_age);
					// $scope.emp_vl = parseInt($scope.employee_record.comp201.prev_vl) -parseInt($scope.empvl);
		
					// $scope.emp_sl = parseInt($scope.employee_record.comp201.prev_sl) -parseInt($scope.empsl);


					x = 0;
					while ($scope.employee_record.employee_schedule.length > x ) {
						$scope.employee_record.employee_schedule[x].dayIn = new Date(moment().format('YYYY-MM-DD') + 'T' + $scope.employee_record.employee_schedule[x].day_in);
						$scope.employee_record.employee_schedule[x].dayOut = new Date(moment().format('YYYY-MM-DD') + 'T' + $scope.employee_record.employee_schedule[x].day_out);
						$scope.employee_record.employee_schedule[x].breakIn = new Date(moment().format('YYYY-MM-DD') + 'T' + $scope.employee_record.employee_schedule[x].break_in);
						$scope.employee_record.employee_schedule[x].breakOut = new Date(moment().format('YYYY-MM-DD') + 'T' + $scope.employee_record.employee_schedule[x].break_out);
						
						$scope.dayIn = $scope.employee_record.employee_schedule[x].day_in;
						if(parseInt($scope.dayIn) >= 20){
							$scope.dayInHrs = 24 - parseInt($scope.dayIn);

							$scope.dayOut = $scope.employee_record.employee_schedule[x].day_out;
							$scope.dayOutHrs = parseInt($scope.dayOut);

							$scope.breakIn = $scope.employee_record.employee_schedule[x].break_in;
							$scope.brkInHrs = parseInt($scope.breakIn);

							$scope.breakOut = $scope.employee_record.employee_schedule[x].break_out;
							$scope.brkOutHrs = parseInt($scope.breakOut);

							$scope.totalBrkHrs = parseInt($scope.breakOut) - parseInt($scope.breakIn);
							// console.log($scope.totalBrkHrs);

							/*
							$scope.employee_record.employee_schedule[x].dayHrs =  (parseInt($scope.dayOutHrs) + parseInt($scope.dayInHrs)) - $scope.totalBrkHrs;
							console.log($scope.employee_record.employee_schedule[x].dayHrs);
							*/
							$scope.employee_record.employee_schedule[x].dayHrs =  $scope.employee_record.employee_schedule[x].work_hrday;
							console.log($scope.employee_record.employee_schedule[x].dayHrs);							
							
							x++;
						}
						
						else{
							$scope.dayInHrs = parseInt($scope.dayIn);

							$scope.dayOut = $scope.employee_record.employee_schedule[x].day_out;
							$scope.dayOutHrs = parseInt($scope.dayOut);

							$scope.breakIn = $scope.employee_record.employee_schedule[x].break_in;
							$scope.brkInHrs = parseInt($scope.breakIn);

							$scope.breakOut = $scope.employee_record.employee_schedule[x].break_out;
							$scope.brkOutHrs = parseInt($scope.breakOut);

							$scope.totalBrkHrs = parseInt($scope.breakOut) - parseInt($scope.breakIn);
							// console.log($scope.totalBrkHrs);

							$scope.employee_record.employee_schedule[x].dayHrs =  $scope.employee_record.employee_schedule[x].work_hrday;
							// $scope.employee_record.employee_schedule[x].dayHrs =  (parseInt($scope.dayOutHrs) - parseInt($scope.dayInHrs)) - $scope.totalBrkHrs;
							console.log($scope.employee_record.employee_schedule[x].dayHrs);

							x++;
						}
					}	
	
					x = 0;
					while ($scope.employee_record.dependents.length > x) {
						$scope.employee_record.dependents[x].bdate_dep = new Date(moment($scope.employee_record.dependents[x].bdate_dep).format('YYYY-MM-DD'));
						x++;
					}
					x = 0;
					while ($scope.employee_record.training.length > x) {
						$scope.employee_record.training[x].train_date = new Date(moment($scope.employee_record.training[x].train_date).format('YYYY-MM-DD'));
						x++;
					}
					x = 0;
					while ($scope.employee_record.da.length > x) {
						$scope.employee_record.da[x].date_offense = new Date(moment($scope.employee_record.da[x].date_offense).format('YYYY-MM-DD'));
						x++;
					}
					x = 0;
					while ($scope.employee_record.salary.length > x) {
						$scope.employee_record.salary[x].date_effect = new Date(moment($scope.employee_record.salary[x].date_effect).format('YYYY-MM-DD'));
						x++;
					}						
					x = 0;
					while ($scope.employee_record.award.length > x) {
						$scope.employee_record.award[x].date_reward = new Date(moment($scope.employee_record.award[x].date_reward).format('YYYY-MM-DD'));
						x++;
					}
					x = 0;
					while ($scope.employee_record.pma.length > x) {
						$scope.employee_record.pma[x].move_date = new Date(moment($scope.employee_record.pma[x].move_date).format('YYYY-MM-DD'));
						x++;
					}
					x = 0;
					while ($scope.employee_record.pmes.length > x) {
						$scope.employee_record.pmes[x].move_date = new Date(moment($scope.employee_record.pmes[x].move_date).format('YYYY-MM-DD'));
						x++;
					}
					x = 0;
				
					while ($scope.employee_record.licenses.length > x) {
						$scope.employee_record.licenses[x].expiration_date = new Date(moment($scope.employee_record.licenses[x].expiration_date).format('YYYY-MM-DD'));
					}
				
				
					adminFactory.getSalaryAccess().then(function(result3) {
						$scope.salary_access = result3.data;

						$scope.sal_empCode = result3.data;
						console.log(result3.data);
						
						x = 0;
						while ($scope.sal_empCode.length > x) {
							$scope.Salemp_code = $scope.sal_empCode[x].emp_code;
							$scope.Saljob_lvl = $scope.sal_empCode[x].job_level;
							// console.log($scope.Salemp_code,$scope.Saljob_lvl);
							x++;

							if($scope.empCode === $scope.Saljob_lvl){
								console.log($scope.Salemp_code);
								$scope.showRnf = $scope.Salemp_code;
							}
						}
					})

					
					adminFactory.getEmpAppliedLeaves($scope.employee_record.emp_code).then(function(result5) {
						console.log(result5.data);
						$scope.totalEL = result5.data.totalEL;
						$scope.totalMAT = result5.data.totalMAT;
						$scope.totalPAT = result5.data.totalPAT;
						$scope.totalSL = result5.data.totalSL;
						$scope.totalVL = result5.data.totalVL;
						
						$scope.total_vl = parseFloat($scope.totalEL) + parseFloat($scope.totalVL);
						$scope.total_sl = parseFloat($scope.totalSL);	
						console.log($scope.total_vl);
						console.log($scope.total_sl);
						$scope.emp_vl = parseFloat($scope.prev_vl) - $scope.total_vl;
						$scope.emp_sl = parseFloat($scope.prev_sl) - $scope.total_sl;
					})

					adminFactory.getVLCredits($scope.employee_record.emp_code).then(function(result4){
						console.log(result4.data);


					})


					$scope.computeAge = function(date) {
					    console.log(date);
					    date = moment(date).format("YYYY-MM-DD");
					    console.log(date);
					    console.log(moment().diff(date, 'years'));
					    // $scope.family[index].age = moment().diff(date, 'years');
					    $scope.employee_record.personal_record.emp_age = moment().diff(date, 'years');
					    console.log($scope.employee_record.personal_record.emp_age);
					  }
					
				}
				
			})
		})



		/*adminFactory.getPersonalInfo(emp_code).then(function(result){
			$scope.personal_record = result.data[0];
			if($scope.personal_record.b_day){
				$scope.personal_record.b_day = new Date(moment($scope.personal_record.b_day).format("YYYY-MM-DD"));
			}
		})
		adminFactory.getFamilyMembers(emp_code).then(function(result){
			$scope.family_members = result.data;
			x = 0;
			while($scope.family_members.length > x){
				$scope.family_members[x].mem_bday = new Date(moment($scope.family_members[x].mem_bday).format("YYYY-MM-DD"));
				x++;
			}
		})
		adminFactory.getEducationalAttainment(emp_code).then(function(result){
			$scope.education_attain = result.data;
		})
		adminFactory.getCertAttainment(emp_code).then(function(result){
			$scope.certificate_attain = result.data;
			x = 0;
			while($scope.certificate_attain.length > x){
				$scope.certificate_attain[x].effectivity_date = new Date(moment($scope.certificate_attain[x].effectivity_date).format("YYYY-MM-DD"));
				$scope.certificate_attain[x].expiration_date = new Date(moment($scope.certificate_attain[x].expiration_date).format("YYYY-MM-DD"));
				x++;
			}
		})
		adminFactory.getEmpHistory(emp_code).then(function(result){
			$scope.empHistory = result.data;
		})*/
	}

	$scope.empStatusChange = function(emp_code, emp_status) {
		index = $scope.users.findIndex(x => x.emp_code === emp_code);
		if (emp_status == false) {
			bootbox.confirm('Deactivate user ' + $scope.users[index].given_name + ' ' + $scope.users[index].sur_name + ', proceed?', function(result) {
				if (result) {
					$scope.users[index].emp_status = false;
					console.log($scope.users[index].emp_status);
					$rootScope.addActivity($scope.user_code, "Deactivate User", "Change Status " + $scope.employee_record.emp_code);
					adminFactory.updateUserData('emp_status', emp_code, 'DACT').then(function(result) {
						console.log(result.data);
					})
				} else {
					$scope.users[index].emp_status = true;
				}
			})
		} else {
			$rootScope.addActivity($scope.user_code, "Activate User", "Change Status " + $scope.employee_record.emp_code);
			adminFactory.updateUserData('emp_status', emp_code, 'ACT').then(function(result) {
				console.log(result.data);
				
			})
		}

	}

	$scope.relStatusChange = function(id, is_dep) {
		index = $scope.employee_record.dependents.findIndex(x => x.id === id);
		console.log(id, is_dep, index);
		if (is_dep === 'YES') {
			bootbox.confirm('Disable Dependent?', function(result) {
				if (result) {
					$scope.employee_record.dependents[index].is_dep = false;
					adminFactory.updateRelData('is_dep', id, 'NO').then(function(result) {
						console.log(result.data);

					})
				
				} else {
					$scope.employee_record.dependents[index].is_dep  = true;
				} 
			})
		} else {
			adminFactory.updateRelData('is_dep', id, 'YES').then(function(result) {
				console.log(result.data);
				
			})
		}
		
	}

	/*
	$scope.crossoverStatus = function(id, crossover) {
		index = $scope.employee_record.employee_schedule.findIndex(x => x.id === id);
		console.log(id, crossover, index);
		if (crossover == 'YES') {
			bootbox.confirm('Proceed?', function(result) {
				if (result) {
					$scope.employee_record.employee_schedule[index].crossover = true;
					adminFactory.updCrossoverStatus('crossover', id, 'NO').then(function(result) {
						console.log(result.data);

					})
				
				} else {
					// $scope.employee_record.employee_schedule[index].crossover  = false;
				}
			})
		} else {
			//$scope.employee_record.dependents[index].crossover = false;
			$scope.employee_record.employee_schedule[index].crossover = false;
			adminFactory.updCrossoverStatus('crossover', id, 'YES').then(function(result) {
				console.log(result.data);
			})
		}
	}
	*/

	$scope.crossoverStatus = function(id, crossover) {
		index = $scope.employee_record.employee_schedule.findIndex(x => x.id === id);
		console.log(id, crossover, index);	
		$scope.employee_record.employee_schedule[index].crossover = ( crossover == 'YES' ? 'NO' : 'YES');

		/*
		if (crossover == 'YES') {
			bootbox.confirm('Proceed?', function(result) {
				if (result) {
					$scope.employee_record.employee_schedule[index].crossover = true;
					adminFactory.updCrossoverStatus('crossover', id, 'NO').then(function(result) {
						console.log(result.data);

					})
				
				} else {
					// $scope.employee_record.employee_schedule[index].crossover  = false;
				}
			})
		} else {
			//$scope.employee_record.dependents[index].crossover = false;
			$scope.employee_record.employee_schedule[index].crossover = false;
			adminFactory.updCrossoverStatus('crossover', id, 'YES').then(function(result) {
				console.log(result.data);
			})
		}
		*/
	}

	$scope.addRow = function(category) {
		if (category == 'family') {
			$scope.employee_record.dependents.push({
				id: 0,
				name_dep: "",
				rel_dep: new Date(moment().format("YYYY-MM-DD")),
				bdate_dep: "",
				rel_dep: "",
				rel_dep: "",
				rel_dep: "",
				mem_dependent: false
			});
		} else if (category == 'education') {
			$scope.employee_record.educational_background.push({
				id: 0,
				level: "",
				school: "",
				dgree_course: "",
				year_graduated: ""
			});
		} else if (category == 'certificate') {
			$scope.employee_record.licenses.push({
				id: 0,
				cert_type: "",
				cert_no: "",
				effectivity_date: new Date(moment().format("YYYY-MM-DD")),
				expiration_date: new Date(moment().format("YYYY-MM-DD")),
				title: ""
			});
		} else if (category == 'employment_history') {
			$scope.employee_record.work_experience.push({
				id: 0,
				date_start: new Date(moment().format("YYYY-MM-DD")),
				date_end: new Date(moment().format("YYYY-MM-DD")),
				company_name: "",
				position: "",
			});
		} else if (category == 'pma') {
			$scope.employee_record.pma.push({
				id: 0,
				move_date: new Date(moment().format("YYYY-MM-DD")),
				pma_type: "",
				remarks: ""
			});
		} else if (category == 'pmes') {
			$scope.employee_record.pmes.push({
				id: 0,
				move_date: new Date(moment().format("YYYY-MM-DD")),
				remarks: ""
			});
		} else if (category == 'training') {
			$scope.employee_record.training.push({
				id: 0,
				train_date: new Date(moment().format("YYYY-MM-DD")),
				training: ""
			});
		} else if (category == 'discip_action') {
			$scope.employee_record.da.push({
				id: 0,
				date_offense: new Date(moment().format("YYYY-MM-DD")),
				nat_offense: "",
				penalty: ""
			});
		} else if (category == 'res_reward') {
			$scope.employee_record.award.push({
				id: 0,
				date_reward: new Date(moment().format("YYYY-MM-DD")),
				rew_achieve: "",
				reward: ""
			});
		} else if (category == 'salary') {
			$scope.employee_record.salary.push({
				id: 0,
				date_effect: new Date(moment().format("YYYY-MM-DD")),
				basic_pay: "",
				rpd: "",
				rph: "",
				remarks: "",
				updated_by: $userFName + " " + $userLName,
				updated_dt: ""
			});
		}
	}
	$scope.removeRow = function(category, index) {
		console.log(category, index);
		bootbox.confirm("Are you sure you want to remove this data?", function(result) {
			if (result) {
				if (category == 'family') {
					adminFactory.deleteUserData($scope.employee_record.dependents[index].id, category).then(function(result) {
						if (result.data.message == "success") {
							$scope.employee_record.dependents.splice(index, 1);
							Notification.show("Relative Updated Successfully.");
						} else {
							bootbox.alert("Something went wrong: " + result.data.message);
						}
					})
				} else if (category == 'education') {
					adminFactory.deleteUserData($scope.employee_record.educational_background[index].id, category).then(function(result) {
						if (result.data.message == "success") {
							$scope.employee_record.educational_background.splice(index, 1);
							Notification.show("Educational Background Updated Successfully.");
						} else {
							bootbox.alert("Something went wrong: " + result.data.message);
						}
					})
				} else if (category == 'certificate') {
					adminFactory.deleteUserData($scope.employee_record.licenses[index].id, category).then(function(result) {
						if (result.data.message == "success") {
							$scope.employee_record.licenses.splice(index, 1);
							Notification.show("Licenses and Certificate Updated Successfully.");
						} else {
							bootbox.alert("Something went wrong: " + result.data.message);
						}
					})
				} else if (category == 'employment_history') {
					adminFactory.deleteUserData($scope.employee_record.work_experience[index].id, category).then(function(result) {
						if (result.data.message == "success") {
							$scope.employee_record.work_experience.splice(index, 1);
							Notification.show("Work History Updated Successfully.");
						} else {
							bootbox.alert("Something went wrong: " + result.data.message);
						}
					})
				} else if (category == 'pma') {
					$rootScope.addActivity($scope.user_code, "Remove Data", "PMA " + $scope.employee_record.emp_code);
					adminFactory.deleteUserData($scope.employee_record.pma[index].id, category).then(function(result) {
						if (result.data.message == "success") {
							$scope.employee_record.pma.splice(index, 1);
							Notification.show("PMA Updated Successfully.");
						} else {
							bootbox.alert("Something went wrong: " + result.data.message);
						}
					})
				} else if (category == 'pmes') {
					$rootScope.addActivity($scope.user_code, "Remove Data", "PMES " + $scope.employee_record.emp_code);
					adminFactory.deleteUserData($scope.employee_record.pmes[index].id, category).then(function(result) {
						if (result.data.message == "success") {
							$scope.employee_record.pmes.splice(index, 1);
							Notification.show("PMES Updated Successfully.");
						} else {
							bootbox.alert("Something went wrong: " + result.data.message);
						}
					})
				} else if (category == 'training') {
					$rootScope.addActivity($scope.user_code, "Remove Data", "TRAINING " + $scope.employee_record.emp_code);
					adminFactory.deleteUserData($scope.employee_record.training[index].id, category).then(function(result) {
						if (result.data.message == "success") {
							$scope.employee_record.training.splice(index, 1);
							Notification.show("Trainings Updated Successfully.");
						} else {
							bootbox.alert("Something went wrong: " + result.data.message);
						}
					})
				} else if (category == 'da') {
					$rootScope.addActivity($scope.user_code, "Remove Data", "Disciplinary Action " + $scope.employee_record.emp_code);
					adminFactory.deleteUserData($scope.employee_record.da[index].id, category).then(function(result) {
						if (result.data.message == "success") {
							$scope.employee_record.da.splice(index, 1);
							Notification.show("Disciplinary Actions Updated Successfully.");
						} else {
							bootbox.alert("Something went wrong: " + result.data.message);
						}
					})
				} else if (category == 'res_reward') {
					$rootScope.addActivity($scope.user_code, "Remove Data", "Reward " + $scope.employee_record.emp_code);
					adminFactory.deleteUserData($scope.employee_record.award[index].id, category).then(function(result) {
						if (result.data.message == "success") {
							$scope.employee_record.award.splice(index, 1);
							Notification.show("Awards & Commendation Updated Successfully.");
						} else {
							bootbox.alert("Something went wrong: " + result.data.message);
						}
					})
				} else if (category == 'salary') {
					$rootScope.addActivity($scope.user_code, "Remove Data", "Salary " + $scope.employee_record.emp_code);
					adminFactory.deleteUserData($scope.employee_record.salary[index].id, category).then(function(result) {
						if (result.data.message == "success") {
							$scope.employee_record.salary.splice(index, 1);
							Notification.show("Salary History Updated Successfully.");
						} else {
							bootbox.alert("Something went wrong: " + result.data.message);
						}
					})
				}
			}
		})
	}

	function deleteRow(category, id) {
		console.log(category, id);

	}
	$scope.changePositionTitle = function(id) {
		console.log(id);
		adminFactory.getPositionData(id).then(function(result) {
			console.log(result);
			$scope.employee_record.company_code = result.data[0].comp_id;
			$scope.employee_record.dept_code = result.data[0].dept_id;
			$scope.employee_record.div_code = result.data[0].div_id;
			$scope.employee_record.sect_code = result.data[0].sect_id;

			if (result.data.company_head.length > 0) {
				$scope.employee_record.c_head = result.data.company_head[0].emp_name;
			} else {
				$scope.employee_record.c_head = "NONE";
			}
			if (result.data.department_head.length > 0) {
				$scope.employee_record.dp_head = result.data.department_head[0].emp_name;
			} else {
				$scope.employee_record.dp_head = "NONE";
			}
			if (result.data.division_head.length > 0) {
				$scope.employee_record.dv_head = result.data.division_head[0].emp_name;
			} else {
				$scope.employee_record.dv_head = "NONE";
			}
			if (result.data.section_head.length > 0) {
				$scope.employee_record.se_head = result.data.section_head[0].emp_name;
			} else {
				$scope.employee_record.se_head = "NONE";
			}
		})
	}
	
	$scope.redirectApprovals = function() {
		if ($scope.employee_record.isRedirect) {
			$scope.employee_record.ot_redirect = true;
			$scope.employee_record.actual_ot_redirect = true;
			$scope.employee_record.cws_redirect = true;
			$scope.employee_record.loa_redirect = true;
			$scope.employee_record.ob_redirect = true;
		} else {
			$scope.employee_record.ot_redirect = false;
			$scope.employee_record.actual_ot_redirect = false;
			$scope.employee_record.cws_redirect = false;
			$scope.employee_record.loa_redirect = false;
			$scope.employee_record.ob_redirect = false;
		}
	}
	$scope.resetPassword = function(emp_code) {
		bootbox.confirm("Are you sure you want to reset the password of " + $scope.employee_record.emp_name + "?", function(ans) {
			if (ans) {
				adminFactory.resetPassword(emp_code).then(function(result) {
					console.log(result);
					if (result.data.message == "success") {
						//bootbox.alert("Password of " + $scope.employee_record.emp_name + " was successfully reset to default password <strong><u>" + emp_code + "</u></strong>");
						Notification.show("Password of " + $scope.employee_record.emp_name + " was successfully reset to default password <strong><u>" + emp_code + "</u></strong>");
					} else {
						Notification.show("Failed to reset password, Error: " + result.data.message);
						//bootbox.alert("Failed to reset password, Error: " + result.data.message);
					}
				})
			}
		})
	}
	$scope.newRecord = function() {
		$scope.employee_record = {
			emp_photo: 'face',
			ot_redirect: false,
			actual_ot_redirect: false,
			cws_redirect: false,
			loa_redirect: false,
			ob_redirect: false,
			ot_redirect_id: '',
			ot_redirect_name: '',
			actual_ot_redirect_id: '',
			actual_ot_redirect_name: '',
			cws_redirect_id: '',
			cws_redirect_name: '',
			loa_redirect_id: '',
			loa_redirect_name: '',
			ob_redirect_id: '',
			ob_redirect_name: '',
			re_id: '',
			re_direct: '',
			re_id_1: '',
			re_direct_1: '',
			re_id_2: '',
			re_direct_2: '',
			re_id_3: '',
			re_direct_3: '',
			approver_actual_ot_id: '',
			approver_actual_ot_name: ''
		};
		$scope.personal_record = {};
		$scope.family_members = [{
			id: 0,
			mem_name: "",
			mem_bday: new Date(moment().format("YYYY-MM-DD")),
			mem_occupation: "",
			mem_contact: "",
			mem_relation: "",
			mem_address: "",
			mem_dependent: false
		}];
		$scope.education_attain = [{
			id: 0,
			education_level: "",
			course_grade: "",
			year_started: "",
			year_ended: "",
			college_school: ""
		}];
		$scope.certificate_attain = [{
			id: 0,
			cert_type: "",
			cert_no: "",
			effectivity_date: new Date(moment().format("YYYY-MM-DD")),
			expiration_date: new Date(moment().format("YYYY-MM-DD")),
			title: ""
		}];
		$scope.empHistory = [{
			id: 0,
			date_start: "",
			date_end: "",
			company_name: "",
			position: ""
		}];

		$scope.newID = true;

		/*$scope.emp_schedule = [
			{ day_code: 'MONDAY', time_in: new Date(moment().format('YYYY-MM-DD') + 'T08:00'), time_out: new Date(moment().format('YYYY-MM-DD') + 'T18:00'), sched_type: 'RE'},
			{ day_code: 'TUESDAY', time_in: new Date(moment().format('YYYY-MM-DD') + 'T08:00'), time_out: new Date(moment().format('YYYY-MM-DD') + 'T18:00'), sched_type: 'RE'},
			{ day_code: 'WEDNESDAY', time_in: new Date(moment().format('YYYY-MM-DD') + 'T08:00'), time_out: new Date(moment().format('YYYY-MM-DD') + 'T18:00'), sched_type: 'RE'},
			{ day_code: 'THURSDAY', time_in: new Date(moment().format('YYYY-MM-DD') + 'T08:00'), time_out: new Date(moment().format('YYYY-MM-DD') + 'T18:00'), sched_type: 'RE'},
			{ day_code: 'FRIDAY', time_in: new Date(moment().format('YYYY-MM-DD') + 'T08:00'), time_out: new Date(moment().format('YYYY-MM-DD') + 'T18:00'), sched_type: 'RE'},
			{ day_code: 'SATURDAY', time_in: new Date(moment().format('YYYY-MM-DD') + 'T08:00'), time_out: new Date(moment().format('YYYY-MM-DD') + 'T12:00'), sched_type: 'RE'},
			{ day_code: 'SUNDAY', time_in: new Date(moment().format('YYYY-MM-DD') + 'T08:00'), time_out: new Date(moment().format('YYYY-MM-DD') + 'T18:00'), sched_type: 'RD'},
		];*/
		$scope.employee_record.u_type = "user";
		$scope.employee_record.payroll_db = "payroll_new";
		$scope.disableID = false;
		console.log('new employee');
	}
	$scope.copyCodeToUserCode = function(code) {
		$scope.employee_record.u_code = code;
		$scope.changeDatasource($scope.employee_record.payroll_db);
	}

	$scope.getApprovers = function(indicator) {
		console.log(indicator);
		$scope.approverIndicator = indicator;
		$scope.selectedApproverCode = null;
		$scope.selectedApproverName = null;
		
		var tplCrop = `<h6>Select Approver</h6>
						<input class="form-control input-sm" type="text" ng-model="approverFilter"/>
						<br/>
						<div style="height:50%; width:auto; overflow-x:auto ; overflow-y: scroll; padding-bottom:10px;">
							<table class="table table-hover" style="font-size: 12px;">
								<tr>
									<td><strong>ID</strong></td>
									<td><strong>Name</strong></td>
								</tr>
								<tr ng-repeat="approver in approvers| filter: approverFilter" style="cursor: pointer;" ng-click="highlightApprover(approver.emp_code, approver.emp_name)" ng-style="selectedApproverCode == approver.emp_code && {'background-color': '#337ab7', 'color': 'white'}">
									<td>{{ approver.emp_code }}</td>
									<td>{{ approver.emp_name }}</td>
								</tr>
							</table>
						</div>
						`;
		var template = angular.element(tplCrop);
		var linkFn = $compile(template);
		var html = linkFn($scope);
		bootbox.dialog({
			message: html,
			title: "Select Approver",
			buttons: {
				cancel: {
					label: 'Cancel',
					className: 'btn-default',
					callback: function(){
						return true;
					}
				},
				ok: {
					label: 'SET',
					className: 'btn-primary',
					callback: function(){
						if($scope.selectedApproverCode){
							$scope.confirmApproverSelection($scope.approverIndicator, $scope.selectedApproverCode, $scope.selectedApproverName);
						}
						return false;
					}
				}
			}
		});
	}
	
	$scope.highlightApprover = function(emp_code, emp_name){
		$scope.selectedApproverCode = emp_code;
		$scope.selectedApproverName = emp_name;
	}
	
	$scope.confirmApproverSelection = function(indicator, emp_code, emp_name){
		// Map indicator to approver type and config
		var approverConfig = {
			1: { key: 'otAuthorizer', type: 'ot', name: 'OT Authorizer', label: 'OT approval' },
			2: { key: null, type: null, name: 'Actual OT Approver', label: null, notify: true }, // No transfer, just notify
			4: { key: 'loaApprover', type: 'leave', name: 'LOA Approver', label: 'Leave approval' },
			5: { key: 'obApprover', type: 'ob', name: 'OB Approver', label: 'OB approval' },
			8: { key: 'cwsApprover', type: 'cws', name: 'CWS Approver', label: 'CWS approval' },
			11: { key: 'pmesApprover', type: 'pmes', name: 'PMES Approver', label: 'PMES approval' }
		};
		
		var config = approverConfig[indicator];
		
		// For Actual OT Approver (indicator 2), just show notification
		if(config && config.notify){
			bootbox.alert({
				message: "This will be set as the new " + config.name + ". The system will always use the current Actual OT Approver data.",
				callback: function(){
					$scope.selectApprover(indicator, emp_code, emp_name);
					bootbox.hideAll();
				}
			});
			return;
		}
		
		// For approvers with pending transfers
		if(config && config.key && $scope.originalApprovers[config.key] && $scope.originalApprovers[config.key] != emp_code){
			// Get count of pending approvals
			adminFactory.getPendingApprovalCount($scope.employee_record.emp_code, $scope.originalApprovers[config.key], config.type).then(function(result){
				var pendingCount = result.data.count;
				
				if(pendingCount > 0){
					// Show confirmation with count
					bootbox.confirm({
						message: "There are " + pendingCount + " pending " + config.label + "(s) for this employee with the previous " + config.name.toLowerCase() + ". Do you want to transfer these pending approvals to the new " + config.name.toLowerCase() + "?",
						buttons: {
							confirm: {
								label: 'Yes, Transfer',
								className: 'btn-primary'
							},
							cancel: {
								label: 'No, Keep Old',
								className: 'btn-default'
							}
						},
						callback: function(result){
							if(result){
								// User wants to transfer - we'll do it when save is clicked
								if(!$scope.pendingTransfers){
									$scope.pendingTransfers = {};
								}
								$scope.pendingTransfers[config.type] = {
									transfer: true,
									oldApprover: $scope.originalApprovers[config.key],
									newApprover: emp_code,
									approvalType: config.type
								};
							}
							// Set the approver regardless
							$scope.selectApprover(indicator, emp_code, emp_name);
							bootbox.hideAll();
						}
					});
				}else{
					// No pending approvals, but still notify about the change
					bootbox.confirm({
						message: "You are changing the " + config.name.toLowerCase() + " for this employee. All future " + config.label.toLowerCase() + " applications will be routed to the new " + config.name.toLowerCase() + ". Continue?",
						buttons: {
							confirm: {
								label: 'Yes, Continue',
								className: 'btn-primary'
							},
							cancel: {
								label: 'Cancel',
								className: 'btn-default'
							}
						},
						callback: function(result){
							if(result){
								// Set the approver
								$scope.selectApprover(indicator, emp_code, emp_name);
								bootbox.hideAll();
							}
						}
					});
				}
			});
		}else{
			// No config or no change, just set the approver
			$scope.selectApprover(indicator, emp_code, emp_name);
			bootbox.hideAll();
		}
	}
	
	$scope.selectApprover = function(indicator, emp_code, emp_name) {
		if (indicator == 1) {
			$scope.employee_record.re_id_2 = emp_code;
			$scope.employee_record.re_direct_2 = emp_name;
			adminFactory.getImmHead(emp_code).then(function(result) {
				console.log(result.data);
				$scope.employee_record.approver_actual_ot_id = result.data.emp_code;
				$scope.employee_record.approver_actual_ot_name = result.data.emp_name;
			})
		} else if (indicator == 2) {
			$scope.employee_record.approver_actual_ot_id = emp_code;
			$scope.employee_record.approver_actual_ot_name = emp_name;
		} else if (indicator == 3) {
			$scope.employee_record.re_id_1 = emp_code;
			$scope.employee_record.re_direct_1 = emp_name;
		} else if (indicator == 4) {
			$scope.employee_record.re_id = emp_code;
			$scope.employee_record.re_direct = emp_name;
		} else if (indicator == 5) {
			$scope.employee_record.re_id_3 = emp_code;
			$scope.employee_record.re_direct_3 = emp_name;
		} else if (indicator == 6) {
			$scope.employee_record.ot_redirect_id = emp_code;
			$scope.employee_record.ot_redirect_name = emp_name;
		} else if (indicator == 7) {
			$scope.employee_record.actual_ot_redirect_id = emp_code;
			$scope.employee_record.actual_ot_redirect_name = emp_name;
		} else if (indicator == 8) {
			$scope.employee_record.cws_redirect_id = emp_code;
			$scope.employee_record.cws_redirect_name = emp_name;
		} else if (indicator == 9) {
			$scope.employee_record.loa_redirect_id = emp_code;
			$scope.employee_record.loa_redirect_name = emp_name;
		} else if (indicator == 10) {
			$scope.employee_record.ob_redirect_id = emp_code;
			$scope.employee_record.ob_redirect_name = emp_name;
		} else if (indicator == 11) {
			$scope.employee_record.pmes_approver_id = emp_code;
			$scope.employee_record.pmes_approver_name = emp_name;
		} else if (indicator == 12) {
			$scope.employee_record.pmes_redirect_id = emp_code;
			$scope.employee_record.pmes_redirect_name = emp_name;
		}
		bootbox.hideAll();
	}
	$emp_code = "";
	$emp_comp_mail = "";
	$emp_enum = "";
	$emp_fname = "";
	$emp_mid = "";
	$emp_lname = "";
	$emp_suffix = "";
	$level_code = "";
	$post_desc = "";
	$emp_type = "";
	$emp_status = "";
	$proj_assigned = "";
	$proj_name = "";
	$emp_probi = "";
	$emp_hdate = "";
	$emp_regularization = "";
	$emp_anniv = "";
	$emp_rdate = "";
	$emp_acctno = "";
	$emp_acc_status = "";
	$emp_taxcode = "";
	$emp_rtype = "";
	$emp_sssno = "";
	$sss_ded = "";
	$emp_pagno = "";
	$pag_ded = "";
	$emp_philno = "";
	$phil_ded = "";
	$emp_tinno = "";
	$tax_ded = "";
	$emp_vlcred = "";
	$emp_vlbal = "";
	$emp_slcred = "";
	$emp_slbal = "";

	$scope.updateEmpInfo = function(employee_record){
		bootbox.dialog({
			animate: true,
			backdrop: true,
			message:  "Are you sure you want to Update Employee Information?",
			title: " ",
			buttons: {
				cancel: {
					label: 'No', 
					callback: function(){
						return true;
					}
				},					
				save: {
					label: "Yes", 
					className: "btn btn-primary",
					callback: function(){
						$scope.saveEmployeeData(employee_record);
						return true;
					}
				}
			}
		});
	}
	
	$scope.saveEmployeeData = function(employee_record){
		// Check if there are any pending transfers to execute
		if($scope.pendingTransfers && Object.keys($scope.pendingTransfers).length > 0){
			var transferPromises = [];
			var transferMessages = [];
			
			// Process each pending transfer
			for(var type in $scope.pendingTransfers){
				var transfer = $scope.pendingTransfers[type];
				if(transfer.transfer){
					var promise = adminFactory.updatePendingApprovers(
						employee_record.emp_code,
						transfer.oldApprover,
						transfer.newApprover,
						transfer.approvalType
					).then(function(result){
						if(result.data.message == 'success'){
							var approvalLabel = '';
							switch(result.config.data.approvalType){
								case 'ot': approvalLabel = 'OT'; break;
								case 'leave': approvalLabel = 'Leave'; break;
								case 'ob': approvalLabel = 'OB'; break;
							}
							return result.data.updated + " pending " + approvalLabel + " approval(s) transferred";
						}
						return null;
					});
					transferPromises.push(promise);
				}
			}
			
			// Wait for all transfers to complete
			Promise.all(transferPromises).then(function(results){
				results.forEach(function(msg){
					if(msg) Notification.show(msg);
				});
				
				// Update original approvers
				for(var type in $scope.pendingTransfers){
					var transfer = $scope.pendingTransfers[type];
					if(transfer.transfer){
						// Update original approver based on type
						switch(type){
							case 'ot':
								$scope.originalApprovers.otAuthorizer = transfer.newApprover;
								break;
							case 'leave':
								$scope.originalApprovers.loaApprover = transfer.newApprover;
								break;
							case 'ob':
								$scope.originalApprovers.obApprover = transfer.newApprover;
								break;
						case 'cws':
							$scope.originalApprovers.cwsApprover = transfer.newApprover;
							break;
						case 'pmes':
							$scope.originalApprovers.pmesApprover = transfer.newApprover;
							break;
						}
					}
				}
				
				// Clear pending transfers
				$scope.pendingTransfers = {};
				
				// Save the employee record
				saveEmployeeRecordData(employee_record);
			});
		} else {
			// No pending transfers, just save
			saveEmployeeRecordData(employee_record);
		}
	}
	
	function saveEmployeeRecordData(employee_record){
		$rootScope.addActivity($scope.user_code, "UPDATE Employee Info", "UPDATE Record for Employee " + $scope.employee_record.emp_code);
		
		// Chain the API calls and show notification only once at the end
		adminFactory.employee_record(employee_record).then(function(result){
			console.log(result);
			if (result.data.message == 'success') {
				return adminFactory.saveEmployeeRecord($scope.employee_record);
			}
		}).then(function(result) {
			if (result && result.data.message == 'success') {
				console.log(result);
				// Update all original approvers to current values
				$scope.originalApprovers = {
					otAuthorizer: $scope.employee_record.re_id_2,
					loaApprover: $scope.employee_record.re_id,
					obApprover: $scope.employee_record.re_id_3,
					cwsApprover: $scope.employee_record.cws_redirect_id,
					pmesApprover: $scope.employee_record.pmes_approver_id
				};
				adminFactory.getAllUsers().then(function(result) {
					$scope.users = result.data;
					console.log($scope.users);
				});
				// Show notification only once after all updates complete
				Notification.show("Employee Information Successfully Updated!");
			}
		});
	}




	$scope.updatePersonalInfo = function(employee_record){
		bootbox.dialog({
			animate: true,
			backdrop: true,
			message:  "Are you sure you want to Update Personal Information?",
			title: " ",
			buttons: {
				cancel: {
					label: 'No', 
					callback: function(){
						return true;
					}
				},					
				save: {
					label: "Yes", 
					className: "btn btn-primary",
					callback: function(){
						$rootScope.addActivity($scope.user_code, "UPDATE Employee Info", "UPDATE Personal Info for Employee " + $scope.employee_record.emp_code);
						adminFactory.employee_record(employee_record).then(function(result){
							console.log(result);
							if (result.data.message == 'success') {
								Notification.show("Personal Information Successfully Updated");
							}

						})

						return true;
					}
				
				}
			}
		})
		return true;
	}
	
	$scope.updDepts = function(employee_record, emp_code){
		console.log(employee_record.dependents, employee_record.comp201.emp_code);
		bootbox.dialog({
			animate: true,
			backdrop: true,
			message:  "Are you sure you want to Add New Relative?",
			title: " ",
			buttons: {
				cancel: {
					label: 'No', 
					callback: function(){
						return true;
					}
				},					
				save: {
					label: "Yes", 
					className: "btn btn-primary",
					callback: function(){

						employee_record.dependents.forEach(function(obj){
							for(key in obj) {
								if(obj[key] == null) 
									obj[key] = '';
							}
						});
						console.log(employee_record.dependents);
						adminFactory.updDepts(employee_record.dependents, employee_record.comp201.emp_code).then(function(result){ 
							console.log(result);
							if (result.data.message == 'success') {
								Notification.show("Successfully Added/Updated.");
							}
							adminFactory.getEmpDetailsFromPayroll($scope.employee_record.emp_code, $scope.employee_record.payroll_db).then(function(result2) {

								$scope.employee_record.comp201 = result2.data.comp201;
								if ($scope.employee_record.comp201) {
									$scope.employee_record.personal_record = result2.data.emp201;
									$scope.employee_record.personal_record.emp_bday = new Date(moment($scope.employee_record.personal_record.emp_bday).format('YYYY-MM-DD'));
									if ($scope.employee_record.personal_record.emp_marital_status == 'S') {
										$scope.employee_record.personal_record.emp_marital_status = 'SINGLE';
									} else if ($scope.employee_record.personal_record.emp_marital_status == 'M') {
										$scope.employee_record.personal_record.emp_marital_status = 'MARRIED';
									} else if ($scope.employee_record.personal_record.emp_marital_status == 'W') {
										$scope.employee_record.personal_record.emp_marital_status = 'WIDOW';
									}
									$scope.employee_record.dependents = result2.data.dependents;
									$scope.employee_record.educational_background = result2.data.educational_background;
									$scope.employee_record.licenses = result2.data.licenses;
									$scope.employee_record.work_experience = result2.data.work_experience;
									$scope.employee_record.pma = result2.data.pma;
									$scope.employee_record.pmes = result2.data.pmes;
									$scope.employee_record.training = result2.data.training;
									$scope.employee_record.da = result2.data.da;
									$scope.employee_record.employee_schedule = result2.data.work_schedule;
									$scope.employee_record.award = result2.data.award;	
									$scope.employee_record.salary = result2.data.salary;
									$scope.employee_record.comp201.level_code = result2.data.comp201.position_lvl;

									x = 0;
									while ($scope.employee_record.employee_schedule.length > x ) {
										$scope.employee_record.employee_schedule[x].dayIn = new Date(moment().format('YYYY-MM-DD') + 'T' + $scope.employee_record.employee_schedule[x].day_in);
										$scope.employee_record.employee_schedule[x].dayOut = new Date(moment().format('YYYY-MM-DD') + 'T' + $scope.employee_record.employee_schedule[x].day_out);
										$scope.employee_record.employee_schedule[x].breakIn = new Date(moment().format('YYYY-MM-DD') + 'T' + $scope.employee_record.employee_schedule[x].break_in);
										$scope.employee_record.employee_schedule[x].breakOut = new Date(moment().format('YYYY-MM-DD') + 'T' + $scope.employee_record.employee_schedule[x].break_out);
										
										$scope.dayIn = $scope.employee_record.employee_schedule[x].day_in;
										if(parseInt($scope.dayIn) >= 20){
											$scope.dayInHrs = 24 - parseInt($scope.dayIn);

											$scope.dayOut = $scope.employee_record.employee_schedule[x].day_out;
											$scope.dayOutHrs = parseInt($scope.dayOut);

											$scope.breakIn = $scope.employee_record.employee_schedule[x].break_in;
											$scope.brkInHrs = parseInt($scope.breakIn);

											$scope.breakOut = $scope.employee_record.employee_schedule[x].break_out;
											$scope.brkOutHrs = parseInt($scope.breakOut);

											$scope.totalBrkHrs = parseInt($scope.breakOut) - parseInt($scope.breakIn);
											// console.log($scope.totalBrkHrs);

											$scope.employee_record.employee_schedule[x].dayHrs =  (parseInt($scope.dayOutHrs) + parseInt($scope.dayInHrs)) - $scope.totalBrkHrs;
											console.log($scope.employee_record.employee_schedule[x].dayHrs);
											
											
											x++;
										}
										
										else{
											$scope.dayInHrs = parseInt($scope.dayIn);

											$scope.dayOut = $scope.employee_record.employee_schedule[x].day_out;
											$scope.dayOutHrs = parseInt($scope.dayOut);

											$scope.breakIn = $scope.employee_record.employee_schedule[x].break_in;
											$scope.brkInHrs = parseInt($scope.breakIn);

											$scope.breakOut = $scope.employee_record.employee_schedule[x].break_out;
											$scope.brkOutHrs = parseInt($scope.breakOut);

											$scope.totalBrkHrs = parseInt($scope.breakOut) - parseInt($scope.breakIn);
											// console.log($scope.totalBrkHrs);

											$scope.employee_record.employee_schedule[x].dayHrs =  (parseInt($scope.dayOutHrs) - parseInt($scope.dayInHrs)) - $scope.totalBrkHrs;
											console.log($scope.employee_record.employee_schedule[x].dayHrs);

											x++;
										}
										
										
									}	
					
									x = 0;


									
									while ($scope.employee_record.dependents.length > x) {
										$scope.employee_record.dependents[x].bdate_dep = new Date(moment($scope.employee_record.dependents[x].bdate_dep).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.training.length > x) {
										$scope.employee_record.training[x].train_date = new Date(moment($scope.employee_record.training[x].train_date).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.da.length > x) {
										$scope.employee_record.da[x].date_offense = new Date(moment($scope.employee_record.da[x].date_offense).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.salary.length > x) {
										$scope.employee_record.salary[x].date_effect = new Date(moment($scope.employee_record.salary[x].date_effect).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.award.length > x) {
										$scope.employee_record.award[x].date_reward = new Date(moment($scope.employee_record.award[x].date_reward).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.pma.length > x) {
										$scope.employee_record.pma[x].move_date = new Date(moment($scope.employee_record.pma[x].move_date).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.pmes.length > x) {
										$scope.employee_record.pmes[x].move_date = new Date(moment($scope.employee_record.pmes[x].move_date).format('YYYY-MM-DD'));
										x++;
									}

									
									x = 0;
									while ($scope.employee_record.licenses.length > x) {
										$scope.employee_record.licenses[x].expiration_date = new Date(moment($scope.employee_record.licenses[x].expiration_date).format('YYYY-MM-DD'));
										x++;
									}

								}
								console.log(result2);
							})

						})

						return true;
					}
				
				}
			}
		})
		return true;
	}

	$scope.updEduc = function(employee_record, emp_code){
		console.log(employee_record.educational_background, employee_record.comp201.emp_code);
		bootbox.dialog({
			animate: true,
			backdrop: true,
			message:  "Are you sure you want to Add New Educational Background?",
			title: " ",
			buttons: {
				cancel: {
					label: 'No', 
					callback: function(){
						return true;
					}
				},					
				save: {
					label: "Yes", 
					className: "btn btn-primary",
					callback: function(){
						adminFactory.updEduc(employee_record.educational_background, employee_record.comp201.emp_code).then(function(result){
							console.log(result);
							if (result.data.message == 'success') {
								Notification.show("Successfully Added/Updated.");
							}
							adminFactory.getEmpDetailsFromPayroll($scope.employee_record.emp_code, $scope.employee_record.payroll_db).then(function(result2) {

								$scope.employee_record.comp201 = result2.data.comp201;
								if ($scope.employee_record.comp201) {
									$scope.employee_record.personal_record = result2.data.emp201;
									$scope.employee_record.personal_record.emp_bday = new Date(moment($scope.employee_record.personal_record.emp_bday).format('YYYY-MM-DD'));
									if ($scope.employee_record.personal_record.emp_marital_status == 'S') {
										$scope.employee_record.personal_record.emp_marital_status = 'SINGLE';
									} else if ($scope.employee_record.personal_record.emp_marital_status == 'M') {
										$scope.employee_record.personal_record.emp_marital_status = 'MARRIED';
									} else if ($scope.employee_record.personal_record.emp_marital_status == 'W') {
										$scope.employee_record.personal_record.emp_marital_status = 'WIDOW';
									}
									$scope.employee_record.dependents = result2.data.dependents;
									$scope.employee_record.educational_background = result2.data.educational_background;
									$scope.employee_record.licenses = result2.data.licenses;
									$scope.employee_record.work_experience = result2.data.work_experience;
									$scope.employee_record.pma = result2.data.pma;
									$scope.employee_record.pmes = result2.data.pmes;
									$scope.employee_record.training = result2.data.training;
									$scope.employee_record.da = result2.data.da;
									$scope.employee_record.employee_schedule = result2.data.work_schedule;
									$scope.employee_record.award = result2.data.award;	
									$scope.employee_record.salary = result2.data.salary;
									$scope.employee_record.comp201.level_code = result2.data.comp201.position_lvl;

									x = 0;
									while ($scope.employee_record.licenses.length > x) {
										$scope.employee_record.licenses[x].expiration_date = new Date(moment($scope.employee_record.licenses[x].expiration_date).format('YYYY-MM-DD'));
										x++;
									}

									x = 0;
									while ($scope.employee_record.employee_schedule.length > x ) {
										$scope.employee_record.employee_schedule[x].dayIn = new Date(moment().format('YYYY-MM-DD') + 'T' + $scope.employee_record.employee_schedule[x].day_in);
										$scope.employee_record.employee_schedule[x].dayOut = new Date(moment().format('YYYY-MM-DD') + 'T' + $scope.employee_record.employee_schedule[x].day_out);
										$scope.employee_record.employee_schedule[x].breakIn = new Date(moment().format('YYYY-MM-DD') + 'T' + $scope.employee_record.employee_schedule[x].break_in);
										$scope.employee_record.employee_schedule[x].breakOut = new Date(moment().format('YYYY-MM-DD') + 'T' + $scope.employee_record.employee_schedule[x].break_out);
										
										$scope.dayIn = $scope.employee_record.employee_schedule[x].day_in;
										if(parseInt($scope.dayIn) >= 20){
											$scope.dayInHrs = 24 - parseInt($scope.dayIn);

											$scope.dayOut = $scope.employee_record.employee_schedule[x].day_out;
											$scope.dayOutHrs = parseInt($scope.dayOut);

											$scope.breakIn = $scope.employee_record.employee_schedule[x].break_in;
											$scope.brkInHrs = parseInt($scope.breakIn);

											$scope.breakOut = $scope.employee_record.employee_schedule[x].break_out;
											$scope.brkOutHrs = parseInt($scope.breakOut);

											$scope.totalBrkHrs = parseInt($scope.breakOut) - parseInt($scope.breakIn);
											// console.log($scope.totalBrkHrs);

											$scope.employee_record.employee_schedule[x].dayHrs =  (parseInt($scope.dayOutHrs) + parseInt($scope.dayInHrs)) - $scope.totalBrkHrs;
											console.log($scope.employee_record.employee_schedule[x].dayHrs);
											
											
											x++;
										}
										
										else{
											$scope.dayInHrs = parseInt($scope.dayIn);

											$scope.dayOut = $scope.employee_record.employee_schedule[x].day_out;
											$scope.dayOutHrs = parseInt($scope.dayOut);

											$scope.breakIn = $scope.employee_record.employee_schedule[x].break_in;
											$scope.brkInHrs = parseInt($scope.breakIn);

											$scope.breakOut = $scope.employee_record.employee_schedule[x].break_out;
											$scope.brkOutHrs = parseInt($scope.breakOut);

											$scope.totalBrkHrs = parseInt($scope.breakOut) - parseInt($scope.breakIn);
											// console.log($scope.totalBrkHrs);

											$scope.employee_record.employee_schedule[x].dayHrs =  (parseInt($scope.dayOutHrs) - parseInt($scope.dayInHrs)) - $scope.totalBrkHrs;
											console.log($scope.employee_record.employee_schedule[x].dayHrs);

											x++;
										}
										
										
									}	
					
									x = 0;


									
									while ($scope.employee_record.dependents.length > x) {
										$scope.employee_record.dependents[x].bdate_dep = new Date(moment($scope.employee_record.dependents[x].bdate_dep).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.training.length > x) {
										$scope.employee_record.training[x].train_date = new Date(moment($scope.employee_record.training[x].train_date).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.da.length > x) {
										$scope.employee_record.da[x].date_offense = new Date(moment($scope.employee_record.da[x].date_offense).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.salary.length > x) {
										$scope.employee_record.salary[x].date_effect = new Date(moment($scope.employee_record.salary[x].date_effect).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.award.length > x) {
										$scope.employee_record.award[x].date_reward = new Date(moment($scope.employee_record.award[x].date_reward).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.pma.length > x) {
										$scope.employee_record.pma[x].move_date = new Date(moment($scope.employee_record.pma[x].move_date).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.pmes.length > x) {
										$scope.employee_record.pmes[x].move_date = new Date(moment($scope.employee_record.pmes[x].move_date).format('YYYY-MM-DD'));
										x++;
									}
								}
								console.log(result2);
							})

						})

						return true;
					}
				
				}
			}
		})
		return true;
	}

	$scope.updLicense = function(employee_record, emp_code){ 
		console.log(employee_record.licenses, employee_record.comp201.emp_code);
		bootbox.dialog({
			animate: true,
			backdrop: true,
			message:  "Are you sure you want to Add New Licenses or Certificate?",
			title: " ",
			buttons: {
				cancel: {
					label: 'No', 
					callback: function(){
						return true;
					}
				},					
				save: {
					label: "Yes", 
					className: "btn btn-primary",
					callback: function(){
						adminFactory.updLicense(employee_record.licenses, employee_record.comp201.emp_code).then(function(result){
							console.log(result);
							if (result.data.message == 'success') {
								Notification.show("Successfully Added/Updated.");
							}
							adminFactory.getEmpDetailsFromPayroll($scope.employee_record.emp_code, $scope.employee_record.payroll_db).then(function(result2) {

								$scope.employee_record.comp201 = result2.data.comp201;
								if ($scope.employee_record.comp201) {
									$scope.employee_record.personal_record = result2.data.emp201;
									$scope.employee_record.personal_record.emp_bday = new Date(moment($scope.employee_record.personal_record.emp_bday).format('YYYY-MM-DD'));
									if ($scope.employee_record.personal_record.emp_marital_status == 'S') {
										$scope.employee_record.personal_record.emp_marital_status = 'SINGLE';
									} else if ($scope.employee_record.personal_record.emp_marital_status == 'M') {
										$scope.employee_record.personal_record.emp_marital_status = 'MARRIED';
									} else if ($scope.employee_record.personal_record.emp_marital_status == 'W') {
										$scope.employee_record.personal_record.emp_marital_status = 'WIDOW';
									}
									$scope.employee_record.dependents = result2.data.dependents;
									$scope.employee_record.educational_background = result2.data.educational_background;
									$scope.employee_record.licenses = result2.data.licenses;
									x = 0;
									while ($scope.employee_record.licenses.length > x ) {
										$scope.employee_record.licenses[x].expiration_date = new Date(moment($scope.employee_record.licenses[x].expiration_date).format('YYYY-MM-DD'));
										x++;
									}

									$scope.employee_record.work_experience = result2.data.work_experience;
									$scope.employee_record.pma = result2.data.pma;
									$scope.employee_record.pmes = result2.data.pmes;
									$scope.employee_record.training = result2.data.training;
									$scope.employee_record.da = result2.data.da;
									$scope.employee_record.employee_schedule = result2.data.work_schedule;
									$scope.employee_record.award = result2.data.award;	
									$scope.employee_record.salary = result2.data.salary;
									$scope.employee_record.comp201.level_code = result2.data.comp201.position_lvl;

									x = 0;
									while ($scope.employee_record.employee_schedule.length > x ) {
										$scope.employee_record.employee_schedule[x].dayIn = new Date(moment().format('YYYY-MM-DD') + 'T' + $scope.employee_record.employee_schedule[x].day_in);
										$scope.employee_record.employee_schedule[x].dayOut = new Date(moment().format('YYYY-MM-DD') + 'T' + $scope.employee_record.employee_schedule[x].day_out);
										$scope.employee_record.employee_schedule[x].breakIn = new Date(moment().format('YYYY-MM-DD') + 'T' + $scope.employee_record.employee_schedule[x].break_in);
										$scope.employee_record.employee_schedule[x].breakOut = new Date(moment().format('YYYY-MM-DD') + 'T' + $scope.employee_record.employee_schedule[x].break_out);
										
										$scope.dayIn = $scope.employee_record.employee_schedule[x].day_in;
										if(parseInt($scope.dayIn) >= 20){
											$scope.dayInHrs = 24 - parseInt($scope.dayIn);

											$scope.dayOut = $scope.employee_record.employee_schedule[x].day_out;
											$scope.dayOutHrs = parseInt($scope.dayOut);

											$scope.breakIn = $scope.employee_record.employee_schedule[x].break_in;
											$scope.brkInHrs = parseInt($scope.breakIn);

											$scope.breakOut = $scope.employee_record.employee_schedule[x].break_out;
											$scope.brkOutHrs = parseInt($scope.breakOut);

											$scope.totalBrkHrs = parseInt($scope.breakOut) - parseInt($scope.breakIn);
											// console.log($scope.totalBrkHrs);

											$scope.employee_record.employee_schedule[x].dayHrs =  (parseInt($scope.dayOutHrs) + parseInt($scope.dayInHrs)) - $scope.totalBrkHrs;
											console.log($scope.employee_record.employee_schedule[x].dayHrs);
											
											
											x++;
										}
										
										else{
											$scope.dayInHrs = parseInt($scope.dayIn);

											$scope.dayOut = $scope.employee_record.employee_schedule[x].day_out;
											$scope.dayOutHrs = parseInt($scope.dayOut);

											$scope.breakIn = $scope.employee_record.employee_schedule[x].break_in;
											$scope.brkInHrs = parseInt($scope.breakIn);

											$scope.breakOut = $scope.employee_record.employee_schedule[x].break_out;
											$scope.brkOutHrs = parseInt($scope.breakOut);

											$scope.totalBrkHrs = parseInt($scope.breakOut) - parseInt($scope.breakIn);
											// console.log($scope.totalBrkHrs);

											$scope.employee_record.employee_schedule[x].dayHrs =  (parseInt($scope.dayOutHrs) - parseInt($scope.dayInHrs)) - $scope.totalBrkHrs;
											console.log($scope.employee_record.employee_schedule[x].dayHrs);

											x++;
										}
										
										
									}	
					
									x = 0;


									
									while ($scope.employee_record.dependents.length > x) {
										$scope.employee_record.dependents[x].bdate_dep = new Date(moment($scope.employee_record.dependents[x].bdate_dep).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.training.length > x) {
										$scope.employee_record.training[x].train_date = new Date(moment($scope.employee_record.training[x].train_date).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.da.length > x) {
										$scope.employee_record.da[x].date_offense = new Date(moment($scope.employee_record.da[x].date_offense).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.salary.length > x) {
										$scope.employee_record.salary[x].date_effect = new Date(moment($scope.employee_record.salary[x].date_effect).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.award.length > x) {
										$scope.employee_record.award[x].date_reward = new Date(moment($scope.employee_record.award[x].date_reward).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.pma.length > x) {
										$scope.employee_record.pma[x].move_date = new Date(moment($scope.employee_record.pma[x].move_date).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.pmes.length > x) {
										$scope.employee_record.pmes[x].move_date = new Date(moment($scope.employee_record.pmes[x].move_date).format('YYYY-MM-DD'));
										x++;
									}
								}
								console.log(result2);
							})

						})

						return true;
					}
				
				}
			}
		})
		return true;
	}

	$scope.updEmpHistory = function(employee_record, emp_code){
		console.log(employee_record.work_experience, employee_record.comp201.emp_code);
		bootbox.dialog({
			animate: true,
			backdrop: true,
			message:  "Are you sure you want to Add New Work Experience?",
			title: " ",
			buttons: {
				cancel: {
					label: 'No', 
					callback: function(){
						return true;
					}
				},					
				save: {
					label: "Yes", 
					className: "btn btn-primary",
					callback: function(){
						$rootScope.addActivity($scope.user_code, "UPDATE Employee Info", "UPDATE Employment History " + $scope.employee_record.emp_code);
						adminFactory.updEmpHistory(employee_record.work_experience, employee_record.comp201.emp_code).then(function(result){
							console.log(result);
							if (result.data.message == 'success') {
								Notification.show("Successfully Added/Updated.");
							}

						})

						return true;
					}
				
				}
			}
		})
		return true;
	}

	//$scope.updWorkSched = function(group_code, emp_code){
	$scope.updWorkSched = function(group_code, emp_code, emp_schedule){
		console.log(group_code, emp_code, emp_schedule);
		bootbox.dialog({
			animate: true,
			backdrop: true,
			message:  "Are you sure you want to Add Update Employee Schedule?",
			title: " ",
			buttons: {
				cancel: {
					label: 'No', 
					callback: function(){
						return true;
					}
				},					
				save: {
					label: "Yes", 
					className: "btn btn-primary",
					callback: function(){
						$rootScope.addActivity($scope.user_code, "UPDATE Employee Info", "UPDATE Employee Schedule " + $scope.employee_record.emp_code);
						//adminFactory.updWorkSched(group_code, emp_code).then(function(result){
						x = 0;
						while (emp_schedule.length > x ) {
							emp_schedule[x].dayIn = moment(emp_schedule[x].dayIn).format('HH:mm');
							emp_schedule[x].dayOut = moment(emp_schedule[x].dayOut).format('HH:mm');
							emp_schedule[x].breakIn = moment(emp_schedule[x].breakIn).format('HH:mm');
							emp_schedule[x].breakOut = moment(emp_schedule[x].breakOut).format('HH:mm');
							x++;
						}
						adminFactory.updWorkSched(group_code, emp_code, emp_schedule).then(function(result){
							console.log(result);
							if (result.data.message == 'success') {
								Notification.show("Successfully Added/Updated.");
							}
							adminFactory.getEmpDetailsFromPayroll($scope.employee_record.emp_code, $scope.employee_record.payroll_db).then(function(result2) {

								$scope.employee_record.comp201 = result2.data.comp201;
								if ($scope.employee_record.comp201) {
									$scope.employee_record.personal_record = result2.data.emp201;
									$scope.employee_record.personal_record.emp_bday = new Date(moment($scope.employee_record.personal_record.emp_bday).format('YYYY-MM-DD'));
									if ($scope.employee_record.personal_record.emp_marital_status == 'S') {
										$scope.employee_record.personal_record.emp_marital_status = 'SINGLE';
									} else if ($scope.employee_record.personal_record.emp_marital_status == 'M') {
										$scope.employee_record.personal_record.emp_marital_status = 'MARRIED';
									} else if ($scope.employee_record.personal_record.emp_marital_status == 'W') {
										$scope.employee_record.personal_record.emp_marital_status = 'WIDOW';
									}
									$scope.employee_record.dependents = result2.data.dependents;
									$scope.employee_record.educational_background = result2.data.educational_background;
									$scope.employee_record.licenses = result2.data.licenses;
									$scope.employee_record.work_experience = result2.data.work_experience;
									$scope.employee_record.pma = result2.data.pma;
									$scope.employee_record.pmes = result2.data.pmes;
									$scope.employee_record.training = result2.data.training;
									$scope.employee_record.da = result2.data.da;
									$scope.employee_record.employee_schedule = result2.data.work_schedule;
									$scope.employee_record.award = result2.data.award;	
									$scope.employee_record.salary = result2.data.salary;
									$scope.employee_record.comp201.level_code = result2.data.comp201.position_lvl;

									x = 0;
									while ($scope.employee_record.employee_schedule.length > x ) {
										$scope.employee_record.employee_schedule[x].dayIn = new Date(moment().format('YYYY-MM-DD') + 'T' + $scope.employee_record.employee_schedule[x].day_in);
										$scope.employee_record.employee_schedule[x].dayOut = new Date(moment().format('YYYY-MM-DD') + 'T' + $scope.employee_record.employee_schedule[x].day_out);
										$scope.employee_record.employee_schedule[x].breakIn = new Date(moment().format('YYYY-MM-DD') + 'T' + $scope.employee_record.employee_schedule[x].break_in);
										$scope.employee_record.employee_schedule[x].breakOut = new Date(moment().format('YYYY-MM-DD') + 'T' + $scope.employee_record.employee_schedule[x].break_out);
										
										$scope.dayIn = $scope.employee_record.employee_schedule[x].day_in;
										if(parseInt($scope.dayIn) >= 20){
											$scope.dayInHrs = 24 - parseInt($scope.dayIn);

											$scope.dayOut = $scope.employee_record.employee_schedule[x].day_out;
											$scope.dayOutHrs = parseInt($scope.dayOut);

											$scope.breakIn = $scope.employee_record.employee_schedule[x].break_in;
											$scope.brkInHrs = parseInt($scope.breakIn);

											$scope.breakOut = $scope.employee_record.employee_schedule[x].break_out;
											$scope.brkOutHrs = parseInt($scope.breakOut);

											$scope.totalBrkHrs = parseInt($scope.breakOut) - parseInt($scope.breakIn);
											// console.log($scope.totalBrkHrs);

											//$scope.employee_record.employee_schedule[x].dayHrs =  (parseInt($scope.dayOutHrs) + parseInt($scope.dayInHrs)) - $scope.totalBrkHrs;
											$scope.employee_record.employee_schedule[x].dayHrs =  $scope.employee_record.employee_schedule[x].work_hrday;
											console.log($scope.employee_record.employee_schedule[x].dayHrs);
											
											
											x++;
										}
										
										else{
											$scope.dayInHrs = parseInt($scope.dayIn);

											$scope.dayOut = $scope.employee_record.employee_schedule[x].day_out;
											$scope.dayOutHrs = parseInt($scope.dayOut);

											$scope.breakIn = $scope.employee_record.employee_schedule[x].break_in;
											$scope.brkInHrs = parseInt($scope.breakIn);

											$scope.breakOut = $scope.employee_record.employee_schedule[x].break_out;
											$scope.brkOutHrs = parseInt($scope.breakOut);

											$scope.totalBrkHrs = parseInt($scope.breakOut) - parseInt($scope.breakIn);
											// console.log($scope.totalBrkHrs);

											//$scope.employee_record.employee_schedule[x].dayHrs =  (parseInt($scope.dayOutHrs) - parseInt($scope.dayInHrs)) - $scope.totalBrkHrs;
											$scope.employee_record.employee_schedule[x].dayHrs =  $scope.employee_record.employee_schedule[x].work_hrday;
											console.log($scope.employee_record.employee_schedule[x].dayHrs);

											x++;
										}
										
										
									}	
					
									x = 0;


									
									while ($scope.employee_record.dependents.length > x) {
										$scope.employee_record.dependents[x].bdate_dep = new Date(moment($scope.employee_record.dependents[x].bdate_dep).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.training.length > x) {
										$scope.employee_record.training[x].train_date = new Date(moment($scope.employee_record.training[x].train_date).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.da.length > x) {
										$scope.employee_record.da[x].date_offense = new Date(moment($scope.employee_record.da[x].date_offense).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.salary.length > x) {
										$scope.employee_record.salary[x].date_effect = new Date(moment($scope.employee_record.salary[x].date_effect).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.award.length > x) {
										$scope.employee_record.award[x].date_reward = new Date(moment($scope.employee_record.award[x].date_reward).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.pma.length > x) {
										$scope.employee_record.pma[x].move_date = new Date(moment($scope.employee_record.pma[x].move_date).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.pmes.length > x) {
										$scope.employee_record.pmes[x].move_date = new Date(moment($scope.employee_record.pmes[x].move_date).format('YYYY-MM-DD'));
										x++;
									}
								}
								console.log(result2);
							})

						})

						return true;
					}
				
				}
			}
		})
		return true;
	}

	$scope.updRwrdComm = function(employee_record, emp_code){
		console.log(employee_record.award, employee_record.comp201.emp_code);
		bootbox.dialog({
			animate: true,
			backdrop: true,
			message:  "Are you sure you want to Add New Recommendation?",
			title: " ",
			buttons: {
				cancel: {
					label: 'No', 
					callback: function(){
						return true;
					}
				},					
				save: {
					label: "Yes", 
					className: "btn btn-primary",
					callback: function(){
						adminFactory.updRwrdComm(employee_record.award, employee_record.comp201.emp_code).then(function(result){
							console.log(result);
							if (result.data.message == 'success') {
								Notification.show("Successfully Added/Updated.");
							}
							adminFactory.getEmpDetailsFromPayroll($scope.employee_record.emp_code, $scope.employee_record.payroll_db).then(function(result2) {

								$scope.employee_record.comp201 = result2.data.comp201;
								if ($scope.employee_record.comp201) {
									$scope.employee_record.personal_record = result2.data.emp201;
									$scope.employee_record.personal_record.emp_bday = new Date(moment($scope.employee_record.personal_record.emp_bday).format('YYYY-MM-DD'));
									if ($scope.employee_record.personal_record.emp_marital_status == 'S') {
										$scope.employee_record.personal_record.emp_marital_status = 'SINGLE';
									} else if ($scope.employee_record.personal_record.emp_marital_status == 'M') {
										$scope.employee_record.personal_record.emp_marital_status = 'MARRIED';
									} else if ($scope.employee_record.personal_record.emp_marital_status == 'W') {
										$scope.employee_record.personal_record.emp_marital_status = 'WIDOW';
									}
									$scope.employee_record.dependents = result2.data.dependents;
									$scope.employee_record.educational_background = result2.data.educational_background;
									$scope.employee_record.licenses = result2.data.licenses;
									$scope.employee_record.work_experience = result2.data.work_experience;
									$scope.employee_record.pma = result2.data.pma;
									$scope.employee_record.pmes = result2.data.pmes;
									$scope.employee_record.training = result2.data.training;
									$scope.employee_record.da = result2.data.da;
									$scope.employee_record.employee_schedule = result2.data.work_schedule;
									$scope.employee_record.award = result2.data.award;	
									var awrdIdx = 0;
									while (awrdIdx < $scope.employee_record.award.length) {
										if ($scope.employee_record.award[awrdIdx].date_reward) {
											$scope.employee_record.award[awrdIdx].date_reward = new Date($scope.employee_record.award[awrdIdx].date_reward);
										}
										awrdIdx++;
									}
									$scope.employee_record.salary = result2.data.salary;
									$scope.employee_record.comp201.level_code = result2.data.comp201.position_lvl;

									x = 0;
									while ($scope.employee_record.employee_schedule.length > x ) {
										$scope.employee_record.employee_schedule[x].dayIn = new Date(moment().format('YYYY-MM-DD') + 'T' + $scope.employee_record.employee_schedule[x].day_in);
										$scope.employee_record.employee_schedule[x].dayOut = new Date(moment().format('YYYY-MM-DD') + 'T' + $scope.employee_record.employee_schedule[x].day_out);
										$scope.employee_record.employee_schedule[x].breakIn = new Date(moment().format('YYYY-MM-DD') + 'T' + $scope.employee_record.employee_schedule[x].break_in);
										$scope.employee_record.employee_schedule[x].breakOut = new Date(moment().format('YYYY-MM-DD') + 'T' + $scope.employee_record.employee_schedule[x].break_out);
										
										$scope.dayIn = $scope.employee_record.employee_schedule[x].day_in;
										if(parseInt($scope.dayIn) >= 20){
											$scope.dayInHrs = 24 - parseInt($scope.dayIn);

											$scope.dayOut = $scope.employee_record.employee_schedule[x].day_out;
											$scope.dayOutHrs = parseInt($scope.dayOut);

											$scope.breakIn = $scope.employee_record.employee_schedule[x].break_in;
											$scope.brkInHrs = parseInt($scope.breakIn);

											$scope.breakOut = $scope.employee_record.employee_schedule[x].break_out;
											$scope.brkOutHrs = parseInt($scope.breakOut);

											$scope.totalBrkHrs = parseInt($scope.breakOut) - parseInt($scope.breakIn);
											// console.log($scope.totalBrkHrs);

											$scope.employee_record.employee_schedule[x].dayHrs =  (parseInt($scope.dayOutHrs) + parseInt($scope.dayInHrs)) - $scope.totalBrkHrs;
											console.log($scope.employee_record.employee_schedule[x].dayHrs);
											
											
											x++;
										}
										
										else{
											$scope.dayInHrs = parseInt($scope.dayIn);

											$scope.dayOut = $scope.employee_record.employee_schedule[x].day_out;
											$scope.dayOutHrs = parseInt($scope.dayOut);

											$scope.breakIn = $scope.employee_record.employee_schedule[x].break_in;
											$scope.brkInHrs = parseInt($scope.breakIn);

											$scope.breakOut = $scope.employee_record.employee_schedule[x].break_out;
											$scope.brkOutHrs = parseInt($scope.breakOut);

											$scope.totalBrkHrs = parseInt($scope.breakOut) - parseInt($scope.breakIn);
											// console.log($scope.totalBrkHrs);

											$scope.employee_record.employee_schedule[x].dayHrs =  (parseInt($scope.dayOutHrs) - parseInt($scope.dayInHrs)) - $scope.totalBrkHrs;
											console.log($scope.employee_record.employee_schedule[x].dayHrs);

											x++;
										}
										
										
									}	
					
									x = 0;


									
									while ($scope.employee_record.dependents.length > x) {
										$scope.employee_record.dependents[x].bdate_dep = new Date(moment($scope.employee_record.dependents[x].bdate_dep).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.training.length > x) {
										$scope.employee_record.training[x].train_date = new Date(moment($scope.employee_record.training[x].train_date).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.da.length > x) {
										$scope.employee_record.da[x].date_offense = new Date(moment($scope.employee_record.da[x].date_offense).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.salary.length > x) {
										$scope.employee_record.salary[x].date_effect = new Date(moment($scope.employee_record.salary[x].date_effect).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.award.length > x) {
										$scope.employee_record.award[x].date_reward = new Date(moment($scope.employee_record.award[x].date_reward).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.pma.length > x) {
										$scope.employee_record.pma[x].move_date = new Date(moment($scope.employee_record.pma[x].move_date).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.pmes.length > x) {
										$scope.employee_record.pmes[x].move_date = new Date(moment($scope.employee_record.pmes[x].move_date).format('YYYY-MM-DD'));
										x++;
									}
								}
								console.log(result2);
							})

						})

						return true;
					}
				
				}
			}
		})
		return true;
	}

	$scope.updPMA = function(employee_record, emp_code){
		console.log(employee_record.pma, employee_record.comp201.emp_code);
		bootbox.dialog({
			animate: true,
			backdrop: true,
			message:  "Are you sure you want to Add New PMA Record?",
			title: " ",
			buttons: {
				cancel: {
					label: 'No', 
					callback: function(){
						return true;
					}
				},					
				save: {
					label: "Yes", 
					className: "btn btn-primary",
					callback: function(){
						$rootScope.addActivity($scope.user_code, "UPDATE Employee Info", "UPDATE Employee PMA " + $scope.employee_record.emp_code);
						adminFactory.updPMA(employee_record.pma, employee_record.comp201.emp_code).then(function(result){
							console.log(result);
							if (result.data.message == 'success') {
								Notification.show("Successfully Added/Updated.");
							}
							adminFactory.getEmpDetailsFromPayroll($scope.employee_record.emp_code, $scope.employee_record.payroll_db).then(function(result2) {

								$scope.employee_record.comp201 = result2.data.comp201;
								if ($scope.employee_record.comp201) {
									$scope.employee_record.personal_record = result2.data.emp201;
									$scope.employee_record.personal_record.emp_bday = new Date(moment($scope.employee_record.personal_record.emp_bday).format('YYYY-MM-DD'));
									if ($scope.employee_record.personal_record.emp_marital_status == 'S') {
										$scope.employee_record.personal_record.emp_marital_status = 'SINGLE';
									} else if ($scope.employee_record.personal_record.emp_marital_status == 'M') {
										$scope.employee_record.personal_record.emp_marital_status = 'MARRIED';
									} else if ($scope.employee_record.personal_record.emp_marital_status == 'W') {
										$scope.employee_record.personal_record.emp_marital_status = 'WIDOW';
									}
									$scope.employee_record.dependents = result2.data.dependents;
									$scope.employee_record.educational_background = result2.data.educational_background;
									$scope.employee_record.licenses = result2.data.licenses;
									$scope.employee_record.work_experience = result2.data.work_experience;
									$scope.employee_record.pma = result2.data.pma;
									$scope.employee_record.pmes = result2.data.pmes;
									$scope.employee_record.training = result2.data.training;
									$scope.employee_record.da = result2.data.da;
									$scope.employee_record.employee_schedule = result2.data.work_schedule;
									$scope.employee_record.award = result2.data.award;	
									$scope.employee_record.salary = result2.data.salary;
									$scope.employee_record.comp201.level_code = result2.data.comp201.position_lvl;

									x = 0;
									while ($scope.employee_record.employee_schedule.length > x ) {
										$scope.employee_record.employee_schedule[x].dayIn = new Date(moment().format('YYYY-MM-DD') + 'T' + $scope.employee_record.employee_schedule[x].day_in);
										$scope.employee_record.employee_schedule[x].dayOut = new Date(moment().format('YYYY-MM-DD') + 'T' + $scope.employee_record.employee_schedule[x].day_out);
										$scope.employee_record.employee_schedule[x].breakIn = new Date(moment().format('YYYY-MM-DD') + 'T' + $scope.employee_record.employee_schedule[x].break_in);
										$scope.employee_record.employee_schedule[x].breakOut = new Date(moment().format('YYYY-MM-DD') + 'T' + $scope.employee_record.employee_schedule[x].break_out);
										
										$scope.dayIn = $scope.employee_record.employee_schedule[x].day_in;
										if(parseInt($scope.dayIn) >= 20){
											$scope.dayInHrs = 24 - parseInt($scope.dayIn);

											$scope.dayOut = $scope.employee_record.employee_schedule[x].day_out;
											$scope.dayOutHrs = parseInt($scope.dayOut);

											$scope.breakIn = $scope.employee_record.employee_schedule[x].break_in;
											$scope.brkInHrs = parseInt($scope.breakIn);

											$scope.breakOut = $scope.employee_record.employee_schedule[x].break_out;
											$scope.brkOutHrs = parseInt($scope.breakOut);

											$scope.totalBrkHrs = parseInt($scope.breakOut) - parseInt($scope.breakIn);
											// console.log($scope.totalBrkHrs);

											$scope.employee_record.employee_schedule[x].dayHrs =  (parseInt($scope.dayOutHrs) + parseInt($scope.dayInHrs)) - $scope.totalBrkHrs;
											console.log($scope.employee_record.employee_schedule[x].dayHrs);
											
											
											x++;
										}
										
										else{
											$scope.dayInHrs = parseInt($scope.dayIn);

											$scope.dayOut = $scope.employee_record.employee_schedule[x].day_out;
											$scope.dayOutHrs = parseInt($scope.dayOut);

											$scope.breakIn = $scope.employee_record.employee_schedule[x].break_in;
											$scope.brkInHrs = parseInt($scope.breakIn);

											$scope.breakOut = $scope.employee_record.employee_schedule[x].break_out;
											$scope.brkOutHrs = parseInt($scope.breakOut);

											$scope.totalBrkHrs = parseInt($scope.breakOut) - parseInt($scope.breakIn);
											// console.log($scope.totalBrkHrs);

											$scope.employee_record.employee_schedule[x].dayHrs =  (parseInt($scope.dayOutHrs) - parseInt($scope.dayInHrs)) - $scope.totalBrkHrs;
											console.log($scope.employee_record.employee_schedule[x].dayHrs);

											x++;
										}
										
										
									}	
					
									x = 0;


									
									while ($scope.employee_record.dependents.length > x) {
										$scope.employee_record.dependents[x].bdate_dep = new Date(moment($scope.employee_record.dependents[x].bdate_dep).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.training.length > x) {
										$scope.employee_record.training[x].train_date = new Date(moment($scope.employee_record.training[x].train_date).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.da.length > x) {
										$scope.employee_record.da[x].date_offense = new Date(moment($scope.employee_record.da[x].date_offense).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.salary.length > x) {
										$scope.employee_record.salary[x].date_effect = new Date(moment($scope.employee_record.salary[x].date_effect).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.award.length > x) {
										$scope.employee_record.award[x].date_reward = new Date(moment($scope.employee_record.award[x].date_reward).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.pma.length > x) {
										$scope.employee_record.pma[x].move_date = new Date(moment($scope.employee_record.pma[x].move_date).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.pmes.length > x) {
										$scope.employee_record.pmes[x].move_date = new Date(moment($scope.employee_record.pmes[x].move_date).format('YYYY-MM-DD'));
										x++;
									}
								}
								console.log(result2);
							})

						})

						return true;
					}
				
				}
			}
		})
		return true;
	}

	$scope.updPMES = function(employee_record, emp_code){
		console.log(employee_record.pmes, employee_record.comp201.emp_code);
		bootbox.dialog({
			animate: true,
			backdrop: true,
			message:  "Are you sure you want to Add New PMES Record?",
			title: " ",
			buttons: {
				cancel: {
					label: 'No', 
					callback: function(){
						return true;
					}
				},					
				save: {
					label: "Yes", 
					className: "btn btn-primary",
					callback: function(){
						$rootScope.addActivity($scope.user_code, "UPDATE Employee Info", "Add Employee PMES " + $scope.employee_record.emp_code);
						adminFactory.updPMES(employee_record.pmes, employee_record.comp201.emp_code).then(function(result){
							console.log(result);
							if (result.data.message == 'success') {
								Notification.show("Successfully Added/Updated.");
							}
							adminFactory.getEmpDetailsFromPayroll($scope.employee_record.emp_code, $scope.employee_record.payroll_db).then(function(result2) {

								$scope.employee_record.comp201 = result2.data.comp201;
								if ($scope.employee_record.comp201) {
									$scope.employee_record.personal_record = result2.data.emp201;
									$scope.employee_record.personal_record.emp_bday = new Date(moment($scope.employee_record.personal_record.emp_bday).format('YYYY-MM-DD'));
									if ($scope.employee_record.personal_record.emp_marital_status == 'S') {
										$scope.employee_record.personal_record.emp_marital_status = 'SINGLE';
									} else if ($scope.employee_record.personal_record.emp_marital_status == 'M') {
										$scope.employee_record.personal_record.emp_marital_status = 'MARRIED';
									} else if ($scope.employee_record.personal_record.emp_marital_status == 'W') {
										$scope.employee_record.personal_record.emp_marital_status = 'WIDOW';
									}
									$scope.employee_record.dependents = result2.data.dependents;
									$scope.employee_record.educational_background = result2.data.educational_background;
									$scope.employee_record.licenses = result2.data.licenses;
									$scope.employee_record.work_experience = result2.data.work_experience;
									$scope.employee_record.pma = result2.data.pma;
									$scope.employee_record.pmes = result2.data.pmes;
									$scope.employee_record.training = result2.data.training;
									$scope.employee_record.da = result2.data.da;
									$scope.employee_record.employee_schedule = result2.data.work_schedule;
									$scope.employee_record.award = result2.data.award;	
									$scope.employee_record.salary = result2.data.salary;
									$scope.employee_record.comp201.level_code = result2.data.comp201.position_lvl;

									x = 0;
									while ($scope.employee_record.employee_schedule.length > x ) {
										$scope.employee_record.employee_schedule[x].dayIn = new Date(moment().format('YYYY-MM-DD') + 'T' + $scope.employee_record.employee_schedule[x].day_in);
										$scope.employee_record.employee_schedule[x].dayOut = new Date(moment().format('YYYY-MM-DD') + 'T' + $scope.employee_record.employee_schedule[x].day_out);
										$scope.employee_record.employee_schedule[x].breakIn = new Date(moment().format('YYYY-MM-DD') + 'T' + $scope.employee_record.employee_schedule[x].break_in);
										$scope.employee_record.employee_schedule[x].breakOut = new Date(moment().format('YYYY-MM-DD') + 'T' + $scope.employee_record.employee_schedule[x].break_out);
										
										$scope.dayIn = $scope.employee_record.employee_schedule[x].day_in;
										if(parseInt($scope.dayIn) >= 20){
											$scope.dayInHrs = 24 - parseInt($scope.dayIn);

											$scope.dayOut = $scope.employee_record.employee_schedule[x].day_out;
											$scope.dayOutHrs = parseInt($scope.dayOut);

											$scope.breakIn = $scope.employee_record.employee_schedule[x].break_in;
											$scope.brkInHrs = parseInt($scope.breakIn);

											$scope.breakOut = $scope.employee_record.employee_schedule[x].break_out;
											$scope.brkOutHrs = parseInt($scope.breakOut);

											$scope.totalBrkHrs = parseInt($scope.breakOut) - parseInt($scope.breakIn);
											// console.log($scope.totalBrkHrs);

											$scope.employee_record.employee_schedule[x].dayHrs =  (parseInt($scope.dayOutHrs) + parseInt($scope.dayInHrs)) - $scope.totalBrkHrs;
											console.log($scope.employee_record.employee_schedule[x].dayHrs);
											
											
											x++;
										}
										
										else{
											$scope.dayInHrs = parseInt($scope.dayIn);

											$scope.dayOut = $scope.employee_record.employee_schedule[x].day_out;
											$scope.dayOutHrs = parseInt($scope.dayOut);

											$scope.breakIn = $scope.employee_record.employee_schedule[x].break_in;
											$scope.brkInHrs = parseInt($scope.breakIn);

											$scope.breakOut = $scope.employee_record.employee_schedule[x].break_out;
											$scope.brkOutHrs = parseInt($scope.breakOut);

											$scope.totalBrkHrs = parseInt($scope.breakOut) - parseInt($scope.breakIn);
											// console.log($scope.totalBrkHrs);

											$scope.employee_record.employee_schedule[x].dayHrs =  (parseInt($scope.dayOutHrs) - parseInt($scope.dayInHrs)) - $scope.totalBrkHrs;
											console.log($scope.employee_record.employee_schedule[x].dayHrs);

											x++;
										}
										
										
									}	
					
									x = 0;


									
									while ($scope.employee_record.dependents.length > x) {
										$scope.employee_record.dependents[x].bdate_dep = new Date(moment($scope.employee_record.dependents[x].bdate_dep).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.training.length > x) {
										$scope.employee_record.training[x].train_date = new Date(moment($scope.employee_record.training[x].train_date).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.da.length > x) {
										$scope.employee_record.da[x].date_offense = new Date(moment($scope.employee_record.da[x].date_offense).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.salary.length > x) {
										$scope.employee_record.salary[x].date_effect = new Date(moment($scope.employee_record.salary[x].date_effect).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.award.length > x) {
										$scope.employee_record.award[x].date_reward = new Date(moment($scope.employee_record.award[x].date_reward).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.pma.length > x) {
										$scope.employee_record.pma[x].move_date = new Date(moment($scope.employee_record.pma[x].move_date).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.pmes.length > x) {
										$scope.employee_record.pmes[x].move_date = new Date(moment($scope.employee_record.pmes[x].move_date).format('YYYY-MM-DD'));
										x++;
									}
								}
								console.log(result2);
							})

						})

						return true;
					}
				
				}
			}
		})
		return true;
	}

	$scope.updTraining = function(employee_record, emp_code){
		console.log(employee_record.training, employee_record.comp201.emp_code);
		bootbox.dialog({
			animate: true,
			backdrop: true,
			message:  "Are you sure you want to Add New Training/s?",
			title: " ",
			buttons: {
				cancel: {
					label: 'No', 
					callback: function(){
						return true;
					}
				},					
				save: {
					label: "Yes", 
					className: "btn btn-primary",
					callback: function(){
						$rootScope.addActivity($scope.user_code, "UPDATE Employee Info", "Add New Training " + $scope.employee_record.emp_code);
						adminFactory.updTraining(employee_record.training, employee_record.comp201.emp_code).then(function(result){
							console.log(result);
							if (result.data.message == 'success') {
								Notification.show("Successfully Added/Updated.");
							}
							adminFactory.getEmpDetailsFromPayroll($scope.employee_record.emp_code, $scope.employee_record.payroll_db).then(function(result2) {

								$scope.employee_record.comp201 = result2.data.comp201;
								if ($scope.employee_record.comp201) {
									$scope.employee_record.personal_record = result2.data.emp201;
									$scope.employee_record.personal_record.emp_bday = new Date(moment($scope.employee_record.personal_record.emp_bday).format('YYYY-MM-DD'));
									if ($scope.employee_record.personal_record.emp_marital_status == 'S') {
										$scope.employee_record.personal_record.emp_marital_status = 'SINGLE';
									} else if ($scope.employee_record.personal_record.emp_marital_status == 'M') {
										$scope.employee_record.personal_record.emp_marital_status = 'MARRIED';
									} else if ($scope.employee_record.personal_record.emp_marital_status == 'W') {
										$scope.employee_record.personal_record.emp_marital_status = 'WIDOW';
									}
									$scope.employee_record.dependents = result2.data.dependents;
									$scope.employee_record.educational_background = result2.data.educational_background;
									$scope.employee_record.licenses = result2.data.licenses;
									$scope.employee_record.work_experience = result2.data.work_experience;
									$scope.employee_record.pma = result2.data.pma;
									$scope.employee_record.pmes = result2.data.pmes;
									$scope.employee_record.training = result2.data.training;
									$scope.employee_record.da = result2.data.da;
									$scope.employee_record.employee_schedule = result2.data.work_schedule;
									$scope.employee_record.award = result2.data.award;	
									$scope.employee_record.salary = result2.data.salary;
									$scope.employee_record.comp201.level_code = result2.data.comp201.position_lvl;

									x = 0;
									while ($scope.employee_record.employee_schedule.length > x ) {
										$scope.employee_record.employee_schedule[x].dayIn = new Date(moment().format('YYYY-MM-DD') + 'T' + $scope.employee_record.employee_schedule[x].day_in);
										$scope.employee_record.employee_schedule[x].dayOut = new Date(moment().format('YYYY-MM-DD') + 'T' + $scope.employee_record.employee_schedule[x].day_out);
										$scope.employee_record.employee_schedule[x].breakIn = new Date(moment().format('YYYY-MM-DD') + 'T' + $scope.employee_record.employee_schedule[x].break_in);
										$scope.employee_record.employee_schedule[x].breakOut = new Date(moment().format('YYYY-MM-DD') + 'T' + $scope.employee_record.employee_schedule[x].break_out);
										
										$scope.dayIn = $scope.employee_record.employee_schedule[x].day_in;
										if(parseInt($scope.dayIn) >= 20){
											$scope.dayInHrs = 24 - parseInt($scope.dayIn);

											$scope.dayOut = $scope.employee_record.employee_schedule[x].day_out;
											$scope.dayOutHrs = parseInt($scope.dayOut);

											$scope.breakIn = $scope.employee_record.employee_schedule[x].break_in;
											$scope.brkInHrs = parseInt($scope.breakIn);

											$scope.breakOut = $scope.employee_record.employee_schedule[x].break_out;
											$scope.brkOutHrs = parseInt($scope.breakOut);

											$scope.totalBrkHrs = parseInt($scope.breakOut) - parseInt($scope.breakIn);
											// console.log($scope.totalBrkHrs);

											$scope.employee_record.employee_schedule[x].dayHrs =  (parseInt($scope.dayOutHrs) + parseInt($scope.dayInHrs)) - $scope.totalBrkHrs;
											console.log($scope.employee_record.employee_schedule[x].dayHrs);
											
											
											x++;
										}
										
										else{
											$scope.dayInHrs = parseInt($scope.dayIn);

											$scope.dayOut = $scope.employee_record.employee_schedule[x].day_out;
											$scope.dayOutHrs = parseInt($scope.dayOut);

											$scope.breakIn = $scope.employee_record.employee_schedule[x].break_in;
											$scope.brkInHrs = parseInt($scope.breakIn);

											$scope.breakOut = $scope.employee_record.employee_schedule[x].break_out;
											$scope.brkOutHrs = parseInt($scope.breakOut);

											$scope.totalBrkHrs = parseInt($scope.breakOut) - parseInt($scope.breakIn);
											// console.log($scope.totalBrkHrs);

											$scope.employee_record.employee_schedule[x].dayHrs =  (parseInt($scope.dayOutHrs) - parseInt($scope.dayInHrs)) - $scope.totalBrkHrs;
											console.log($scope.employee_record.employee_schedule[x].dayHrs);

											x++;
										}
										
										
									}	
					
									x = 0;


									
									while ($scope.employee_record.dependents.length > x) {
										$scope.employee_record.dependents[x].bdate_dep = new Date(moment($scope.employee_record.dependents[x].bdate_dep).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.training.length > x) {
										$scope.employee_record.training[x].train_date = new Date(moment($scope.employee_record.training[x].train_date).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.da.length > x) {
										$scope.employee_record.da[x].date_offense = new Date(moment($scope.employee_record.da[x].date_offense).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.salary.length > x) {
										$scope.employee_record.salary[x].date_effect = new Date(moment($scope.employee_record.salary[x].date_effect).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.award.length > x) {
										$scope.employee_record.award[x].date_reward = new Date(moment($scope.employee_record.award[x].date_reward).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.pma.length > x) {
										$scope.employee_record.pma[x].move_date = new Date(moment($scope.employee_record.pma[x].move_date).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.pmes.length > x) {
										$scope.employee_record.pmes[x].move_date = new Date(moment($scope.employee_record.pmes[x].move_date).format('YYYY-MM-DD'));
										x++;
									}
								}
								console.log(result2);
							})

						})

						return true;
					}
				
				}
			}
		})
		return true;
	}
	
	$scope.updDiscipAct = function(employee_record, emp_code){
		console.log(employee_record.da, employee_record.comp201.emp_code);
		bootbox.dialog({
			animate: true,
			backdrop: true,
			message:  "Are you sure you want to Add New Disciplinary Record?",
			title: " ",
			buttons: {
				cancel: {
					label: 'No', 
					callback: function(){
						return true;
					}
				},					
				save: {
					label: "Yes", 
					className: "btn btn-primary",
					callback: function(){
						$rootScope.addActivity($scope.user_code, "Employee Info", "Add New Disciplinary Record " + $scope.employee_record.emp_code);
						adminFactory.updDiscipAct(employee_record.da, employee_record.comp201.emp_code).then(function(result){
							console.log(result);
							if (result.data.message == 'success') {
								Notification.show("Successfully Added/Updated.");
							}
							adminFactory.getEmpDetailsFromPayroll($scope.employee_record.emp_code, $scope.employee_record.payroll_db).then(function(result2) {

								$scope.employee_record.comp201 = result2.data.comp201;
								if ($scope.employee_record.comp201) {
									$scope.employee_record.personal_record = result2.data.emp201;
									$scope.employee_record.personal_record.emp_bday = new Date(moment($scope.employee_record.personal_record.emp_bday).format('YYYY-MM-DD'));
									if ($scope.employee_record.personal_record.emp_marital_status == 'S') {
										$scope.employee_record.personal_record.emp_marital_status = 'SINGLE';
									} else if ($scope.employee_record.personal_record.emp_marital_status == 'M') {
										$scope.employee_record.personal_record.emp_marital_status = 'MARRIED';
									} else if ($scope.employee_record.personal_record.emp_marital_status == 'W') {
										$scope.employee_record.personal_record.emp_marital_status = 'WIDOW';
									}
									/* 
									$scope.employee_record.personal_record.full_city_address = '';

									emp_city_house_no,
									emp_city_bldng_name,
									emp_city_street,
									emp_city_subd,
									emp_city_brngy,
									emp_city_city,
									emp_city_prov,


									*/

									$scope.employee_record.dependents = result2.data.dependents;
									$scope.employee_record.educational_background = result2.data.educational_background;
									$scope.employee_record.licenses = result2.data.licenses;
									$scope.employee_record.work_experience = result2.data.work_experience;
									$scope.employee_record.pma = result2.data.pma;
									$scope.employee_record.pmes = result2.data.pmes;
									$scope.employee_record.training = result2.data.training;
									$scope.employee_record.da = result2.data.da;
									$scope.employee_record.employee_schedule = result2.data.work_schedule;
									$scope.employee_record.award = result2.data.award;	
									$scope.employee_record.salary = result2.data.salary;
									$scope.employee_record.comp201.level_code = result2.data.comp201.position_lvl;

									x = 0;
									while ($scope.employee_record.employee_schedule.length > x ) {
										$scope.employee_record.employee_schedule[x].dayIn = new Date(moment().format('YYYY-MM-DD') + 'T' + $scope.employee_record.employee_schedule[x].day_in);
										$scope.employee_record.employee_schedule[x].dayOut = new Date(moment().format('YYYY-MM-DD') + 'T' + $scope.employee_record.employee_schedule[x].day_out);
										$scope.employee_record.employee_schedule[x].breakIn = new Date(moment().format('YYYY-MM-DD') + 'T' + $scope.employee_record.employee_schedule[x].break_in);
										$scope.employee_record.employee_schedule[x].breakOut = new Date(moment().format('YYYY-MM-DD') + 'T' + $scope.employee_record.employee_schedule[x].break_out);
										
										$scope.dayIn = $scope.employee_record.employee_schedule[x].day_in;
										if(parseInt($scope.dayIn) >= 20){
											$scope.dayInHrs = 24 - parseInt($scope.dayIn);

											$scope.dayOut = $scope.employee_record.employee_schedule[x].day_out;
											$scope.dayOutHrs = parseInt($scope.dayOut);

											$scope.breakIn = $scope.employee_record.employee_schedule[x].break_in;
											$scope.brkInHrs = parseInt($scope.breakIn);

											$scope.breakOut = $scope.employee_record.employee_schedule[x].break_out;
											$scope.brkOutHrs = parseInt($scope.breakOut);

											$scope.totalBrkHrs = parseInt($scope.breakOut) - parseInt($scope.breakIn);
											// console.log($scope.totalBrkHrs);

											$scope.employee_record.employee_schedule[x].dayHrs =  (parseInt($scope.dayOutHrs) + parseInt($scope.dayInHrs)) - $scope.totalBrkHrs;
											console.log($scope.employee_record.employee_schedule[x].dayHrs);
											
											
											x++;
										}
										
										else{
											$scope.dayInHrs = parseInt($scope.dayIn);

											$scope.dayOut = $scope.employee_record.employee_schedule[x].day_out;
											$scope.dayOutHrs = parseInt($scope.dayOut);

											$scope.breakIn = $scope.employee_record.employee_schedule[x].break_in;
											$scope.brkInHrs = parseInt($scope.breakIn);

											$scope.breakOut = $scope.employee_record.employee_schedule[x].break_out;
											$scope.brkOutHrs = parseInt($scope.breakOut);

											$scope.totalBrkHrs = parseInt($scope.breakOut) - parseInt($scope.breakIn);
											// console.log($scope.totalBrkHrs);

											$scope.employee_record.employee_schedule[x].dayHrs =  (parseInt($scope.dayOutHrs) - parseInt($scope.dayInHrs)) - $scope.totalBrkHrs;
											console.log($scope.employee_record.employee_schedule[x].dayHrs);

											x++;
										}
										
										
									}	
					
									x = 0;


									
									while ($scope.employee_record.dependents.length > x) {
										$scope.employee_record.dependents[x].bdate_dep = new Date(moment($scope.employee_record.dependents[x].bdate_dep).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.training.length > x) {
										$scope.employee_record.training[x].train_date = new Date(moment($scope.employee_record.training[x].train_date).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.da.length > x) {
										$scope.employee_record.da[x].date_offense = new Date(moment($scope.employee_record.da[x].date_offense).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.salary.length > x) {
										$scope.employee_record.salary[x].date_effect = new Date(moment($scope.employee_record.salary[x].date_effect).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.award.length > x) {
										$scope.employee_record.award[x].date_reward = new Date(moment($scope.employee_record.award[x].date_reward).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.pma.length > x) {
										$scope.employee_record.pma[x].move_date = new Date(moment($scope.employee_record.pma[x].move_date).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.pmes.length > x) {
										$scope.employee_record.pmes[x].move_date = new Date(moment($scope.employee_record.pmes[x].move_date).format('YYYY-MM-DD'));
										x++;
									}
								}
								console.log(result2);
							})

						})

						return true;
					}
				
				}
			}
		})
		return true;
	}
	
	$scope.updSalaryHis = function(employee_record, emp_code){
		console.log(employee_record.salary, employee_record.comp201.emp_code);
		bootbox.dialog({
			animate: true,
			backdrop: true,
			message:  "Are you sure you want to Add New Employee Salary?",
			title: " ",
			buttons: {
				cancel: {
					label: 'No', 
					callback: function(){
						return true;
					}
				},					
				save: {
					label: "Yes", 
					className: "btn btn-primary",
					callback: function(){
						$rootScope.addActivity($scope.user_code, "Employee Info", "Add New Employee Salary " + $scope.employee_record.emp_code);
						adminFactory.updSalaryHis(employee_record.salary, employee_record.comp201.emp_code).then(function(result){


							console.log(result);
							if (result.data.message == 'success') {
								Notification.show("Successfully Added/Updated.");
							}

							adminFactory.getEmpDetailsFromPayroll($scope.employee_record.emp_code, $scope.employee_record.payroll_db).then(function(result2) {

								$scope.employee_record.comp201 = result2.data.comp201;
								if ($scope.employee_record.comp201) {
									$scope.employee_record.personal_record = result2.data.emp201;
									$scope.employee_record.personal_record.emp_bday = new Date(moment($scope.employee_record.personal_record.emp_bday).format('YYYY-MM-DD'));
									if ($scope.employee_record.personal_record.emp_marital_status == 'S') {
										$scope.employee_record.personal_record.emp_marital_status = 'SINGLE';
									} else if ($scope.employee_record.personal_record.emp_marital_status == 'M') {
										$scope.employee_record.personal_record.emp_marital_status = 'MARRIED';
									} else if ($scope.employee_record.personal_record.emp_marital_status == 'W') {
										$scope.employee_record.personal_record.emp_marital_status = 'WIDOW';
									}
									$scope.employee_record.dependents = result2.data.dependents;
									$scope.employee_record.educational_background = result2.data.educational_background;
									$scope.employee_record.licenses = result2.data.licenses;
									$scope.employee_record.work_experience = result2.data.work_experience;
									$scope.employee_record.pma = result2.data.pma;
									$scope.employee_record.pmes = result2.data.pmes;
									$scope.employee_record.training = result2.data.training;
									$scope.employee_record.da = result2.data.da;
									$scope.employee_record.employee_schedule = result2.data.work_schedule;
									$scope.employee_record.award = result2.data.award;	
									$scope.employee_record.salary = result2.data.salary;
									$scope.employee_record.comp201.level_code = result2.data.comp201.position_lvl;

									x = 0;
									while ($scope.employee_record.employee_schedule.length > x ) {
										$scope.employee_record.employee_schedule[x].dayIn = new Date(moment().format('YYYY-MM-DD') + 'T' + $scope.employee_record.employee_schedule[x].day_in);
										$scope.employee_record.employee_schedule[x].dayOut = new Date(moment().format('YYYY-MM-DD') + 'T' + $scope.employee_record.employee_schedule[x].day_out);
										$scope.employee_record.employee_schedule[x].breakIn = new Date(moment().format('YYYY-MM-DD') + 'T' + $scope.employee_record.employee_schedule[x].break_in);
										$scope.employee_record.employee_schedule[x].breakOut = new Date(moment().format('YYYY-MM-DD') + 'T' + $scope.employee_record.employee_schedule[x].break_out);
										
										$scope.dayIn = $scope.employee_record.employee_schedule[x].day_in;
										if(parseInt($scope.dayIn) >= 20){
											$scope.dayInHrs = 24 - parseInt($scope.dayIn);

											$scope.dayOut = $scope.employee_record.employee_schedule[x].day_out;
											$scope.dayOutHrs = parseInt($scope.dayOut);

											$scope.breakIn = $scope.employee_record.employee_schedule[x].break_in;
											$scope.brkInHrs = parseInt($scope.breakIn);

											$scope.breakOut = $scope.employee_record.employee_schedule[x].break_out;
											$scope.brkOutHrs = parseInt($scope.breakOut);

											$scope.totalBrkHrs = parseInt($scope.breakOut) - parseInt($scope.breakIn);
											// console.log($scope.totalBrkHrs);

											$scope.employee_record.employee_schedule[x].dayHrs =  (parseInt($scope.dayOutHrs) + parseInt($scope.dayInHrs)) - $scope.totalBrkHrs;
											console.log($scope.employee_record.employee_schedule[x].dayHrs);
											
											
											x++;
										}
										
										else{
											$scope.dayInHrs = parseInt($scope.dayIn);

											$scope.dayOut = $scope.employee_record.employee_schedule[x].day_out;
											$scope.dayOutHrs = parseInt($scope.dayOut);

											$scope.breakIn = $scope.employee_record.employee_schedule[x].break_in;
											$scope.brkInHrs = parseInt($scope.breakIn);

											$scope.breakOut = $scope.employee_record.employee_schedule[x].break_out;
											$scope.brkOutHrs = parseInt($scope.breakOut);

											$scope.totalBrkHrs = parseInt($scope.breakOut) - parseInt($scope.breakIn);
											// console.log($scope.totalBrkHrs);

											$scope.employee_record.employee_schedule[x].dayHrs =  (parseInt($scope.dayOutHrs) - parseInt($scope.dayInHrs)) - $scope.totalBrkHrs;
											console.log($scope.employee_record.employee_schedule[x].dayHrs);

											x++;
										}
										
										
									}	
					
									x = 0;


									
									while ($scope.employee_record.dependents.length > x) {
										$scope.employee_record.dependents[x].bdate_dep = new Date(moment($scope.employee_record.dependents[x].bdate_dep).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.training.length > x) {
										$scope.employee_record.training[x].train_date = new Date(moment($scope.employee_record.training[x].train_date).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.da.length > x) {
										$scope.employee_record.da[x].date_offense = new Date(moment($scope.employee_record.da[x].date_offense).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.salary.length > x) {
										$scope.employee_record.salary[x].date_effect = new Date(moment($scope.employee_record.salary[x].date_effect).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.award.length > x) {
										$scope.employee_record.award[x].date_reward = new Date(moment($scope.employee_record.award[x].date_reward).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.pma.length > x) {
										$scope.employee_record.pma[x].move_date = new Date(moment($scope.employee_record.pma[x].move_date).format('YYYY-MM-DD'));
										x++;
									}
									x = 0;
									while ($scope.employee_record.pmes.length > x) {
										$scope.employee_record.pmes[x].move_date = new Date(moment($scope.employee_record.pmes[x].move_date).format('YYYY-MM-DD'));
										x++;
									}
								}
								console.log(result2);
							})
						})

						return true;
					}
				
				}
			}
		})
		return true;
	}
})

app.controller('announcementController', function($scope, $rootScope, adminFactory, $http, authService) {
	$scope.announcementDetails = {
		id: 0,
		title: "",
		description: "",
		event_date: new Date(moment().format("YYYY-MM-DD")),
		start_date: new Date(moment().format("YYYY-MM-DD")),
		expiry_date: new Date(moment().format("YYYY-MM-DD")),
		emp_code: authService.authentication.userAccount,
		requested_by: "",
		approved_by: ""
	};
	$scope.announceList = [];

	init();

	function init() {
		adminFactory.getAllAnnouncements().then(function(result) {
			$scope.announceList = result.data;
		})
	}
	$scope.displayDetails = function(id) {
		//get index
		index = $scope.announceList.findIndex(x => x.id === id);
		console.log(index);
		// Create a copy to avoid modifying the list item directly
		$scope.announcementDetails = angular.copy($scope.announceList[index]);
		$scope.announcementDetails.event_date = new Date(moment($scope.announceList[index].event_date).format("YYYY-MM-DD"));
		$scope.announcementDetails.start_date = new Date(moment($scope.announceList[index].start_date).format("YYYY-MM-DD"));
		$scope.announcementDetails.expiry_date = new Date(moment($scope.announceList[index].expiry_date).format("YYYY-MM-DD"));
	}

	$scope.saveAnnouncement = function() {
		var file = $scope.myFile;
		// Convert dates to string format for saving
		var eventDate = moment($scope.announcementDetails.event_date).format("YYYY-MM-DD");
		var startDate = moment($scope.announcementDetails.start_date).format("YYYY-MM-DD");
		var expiryDate = moment($scope.announcementDetails.expiry_date).format("YYYY-MM-DD");

		// Create a copy of the object with formatted dates
		var dataToSave = angular.copy($scope.announcementDetails);
		dataToSave.event_date = eventDate;
		dataToSave.start_date = startDate;
		dataToSave.expiry_date = expiryDate;

		adminFactory.saveAnnouncement(file, dataToSave).then(function(result) {
			console.log(result);
			Notification.show("Successfully Saved");
			// Refresh the list
			adminFactory.getAllAnnouncements().then(function(result2) {
				$scope.announceList = result2.data;
				// Reset the form
				$scope.newRecord();
			})
		})
	}

	$scope.deleteAnnouncement = function(id) {
		index = $scope.announceList.findIndex(x => x.id === id);
		bootbox.confirm("Are you sure you want to delete this record?", function(result) {
			if (result) {
				adminFactory.deleteAnnouncement(id).then(function(result2) {
					console.log(result2);
					$scope.announceList.splice(index, 1);
					Notification.show("Successfully deleted!");
					$scope.newRecord();
				})
			}
		})
	}
	$scope.newRecord = function() {
		$scope.announcementDetails = {
			id: 0,
			title: "",
			description: "",
			event_date: new Date(moment().format("YYYY-MM-DD")),
			start_date: new Date(moment().format("YYYY-MM-DD")),
			expiry_date: new Date(moment().format("YYYY-MM-DD")),
			emp_code: authService.authentication.userAccount,
			requested_by: "",
			approved_by: ""
		};
	}

})

app.controller('applicantController', function($scope, $rootScope, adminFactory, $http) {
	$scope.selectedCompany = "aspac";
	$scope.appList = [];
	$scope.applicant = {
		family: [],
		educational_background: [],
		work_experience: [],
		scholarship: [],
		license_exam: [],
		training: [],
		additional_info: []
	};
	$scope.civil_status = [];
	$scope.gender = [{
		gender: 'MALE'
	}, {
		gender: 'FEMALE'
	}];
	$scope.currentView = 1;

	init();

	function init() {
		adminFactory.getApplicantList().then(function(result) {
			$scope.appList = result.data;
		})
		adminFactory.getApplicationBuildUps().then(function(result) {
			$scope.civil_status = result.data.civil_status;
		})
	}
	$scope.getApplicantDetails = function(id) {
		adminFactory.getApplicantDetails(id).then(function(result) {
			$scope.applicant = result.data[0];
			$scope.applicant.app_bday = new Date(moment($scope.applicant.app_bday).format("YYYY-MM-DD"));
			$scope.applicant.family = result.data.family;
			$scope.applicant.educational_background = result.data.educational_background;
			$scope.applicant.work_experience = result.data.work_experience;
			$scope.applicant.scholarship = result.data.scholarship;
			$scope.applicant.license_exam = result.data.license_exam;
			$scope.applicant.training = result.data.training;
			$scope.applicant.additional_info = result.data.additional_info[0];

			console.log($scope.applicant.additional_info);
		})
	}
	$scope.changeCompany = function(comp) {
		if (comp == "aspac") {
			$scope.selectedCompany = "superhawk";
		} else if (comp == "superhawk") {
			$scope.selectedCompany = "awli";
		} else if (comp == "awli") {
			$scope.selectedCompany = "alkhemy";
		} else if (comp == "alkhemy") {
			$scope.selectedCompany = "aspac";
		}
	}

	$scope.removeItem = function(index, type) {
		bootbox.confirm('Are you sure you want to remove this record?', function(ans) {
			if (ans) {
				if (type == 'familyfamily') {
					adminFactory.applicantRemoveRecord($scope.applicant.familyfamily[index].id, 'familyfamily').then(function() {
						$scope.applicant.familyfamily.splice(index, 1);
					})
				} else if (type == 'educational_background') {
					adminFactory.applicantRemoveRecord($scope.applicant.educational_background[index].id, 'educational_background').then(function() {
						$scope.applicant.educational_background.splice(index, 1);
					})
				} else if (type == 'work_experience') {
					adminFactory.applicantRemoveRecord($scope.applicant.work_experience[index].id, 'work_experience').then(function() {
						$scope.applicant.work_experience.splice(index, 1);
					})
				} else if (type == 'scholarship') {
					adminFactory.applicantRemoveRecord($scope.applicant.scholarship[index].id, 'scholarship').then(function() {
						$scope.applicant.scholarship.splice(index, 1);
					})
				} else if (type == 'license_exam') {
					adminFactory.applicantRemoveRecord($scope.applicant.license_exam[index].id, 'license_exam').then(function() {
						$scope.applicant.license_exam.splice(index, 1);
					})
				} else if (type == 'training') {
					adminFactory.applicantRemoveRecord($scope.applicant.training[index].id, 'training').then(function() {
						$scope.applicant.training.splice(index, 1);
					})
				}
			}

		})

	}
	$scope.addRow = function(type) {
		if (type == 'family') {
			$scope.applicant.family.push({
				id: 0,
				app_fam_name: '',
				app_fam_age: 0,
				app_fam_add: '',
				app_fam_occupation: '',
				app_contact_no: '',
				app_relation_to: '',
				applicant_id: $scope.applicant.applicant_id
			});
		} else if (type == 'educational_background') {
			$scope.applicant.educational_background.push({
				id: 0,
				app_edu_level: '',
				app_edu_name: '',
				app_course: '',
				app_grad_year: '',
				applicant_id: $scope.applicant.applicant_id
			});
		} else if (type == 'work_experience') {
			$scope.applicant.work_experience.push({
				id: 0,
				app_emp_name: '',
				app_last_post: '',
				app_employ_f: '',
				app_employ_t: '',
				app_salary: '',
				app_responsibility: '',
				applicant_id: $scope.applicant.applicant_id
			})
		} else if (type == 'scholarship') {
			$scope.applicant.scholarship.push({
				id: 0,
				app_awards_des: '',
				app_year: '',
				applicant_id: $scope.applicant.applicant_id
			});
		} else if (type == 'license_exam') {
			$scope.applicant.license_exam.push({
				id: 0,
				app_exam_des: '',
				app_rating: '',
				app_exam_date: '',
				app_exam_place: '',
				applicant_id: $scope.applicant.applicant_id
			});
		} else if (type == 'training') {
			$scope.applicant.training.push({
				id: 0,
				app_title: '',
				app_conducted_by: '',
				app_date: '',
				app_where: '',
				applicant_id: $scope.applicant.applicant_id
			});
		}
		 else if (category == 'res_reward') {
			$scope.employee_record.award.push({
				id: 0,
				date_reward: new Date(moment().format("YYYY-MM-DD")),
				rew_achieve: "",
				reward: ""
			});
		}
	}

	$scope.saveApplicantRecord = function() {
		console.log($scope.applicant);
		appID = $scope.applicant.applicant_id;
		adminFactory.saveApplicantRecord($scope.applicant).then(function(result) {
			console.log(result.data);
			if (result.data.message == 'success') {
				Notification.show("Successfully saved!");
				$scope.applicant = [];
				$scope.getApplicantDetails(appID);
			} else {
				Notification.show("Something went wrong");
			}
		})
	}

	$scope.printApplication = function(id) {
		$FrName = "";
		$FrAdd = "";
		$FrOcc = "";
		$FrPhone = "";

		$MrName = "";
		$MrAdd = "";
		$MrOcc = "";
		$MrPhone = "";

		$SrName = "";
		$SrAdd = "";
		$SrOcc = "";
		$SrPhone = "";

		adminFactory.printApplication(id).then(function(results) {
			console.log(results.data);

			$awards = results.data.awards;
			$educ = results.data.educ;
			$exam = results.data.exam;

			$fam = results.data.fam;
			$other = results.data.other;
			$personal = results.data.personal;

			$ref = results.data.ref;
			$trainings = results.data.training;
			$work = results.data.work;

			$a = $fam.length - 1;
			$x = 0;
			$family = "";
			while ($a >= $x) {
				if ($fam[$x].app_relation_to == 'Children') {
					$family = $family + "<tr><td>" + $fam[$x].app_fam_name + "</td><td>" + $fam[$x].app_fam_age + "</td></tr>";
				} else {
					if ($fam[$x].app_relation_to == 'Father') {
						$FrName = $fam[$x].app_fam_name;
						$FrAdd = $fam[$x].app_fam_add;
						$FrOcc = $fam[$x].app_fam_occupation;
						$FrPhone = $fam[$x].app_contact_no;
					} else if ($fam[$x].app_relation_to == 'Mother') {
						$MrName = $fam[$x].app_fam_name;
						$MrAdd = $fam[$x].app_fam_add;
						$MrOcc = $fam[$x].app_fam_occupation;
						$MrPhone = $fam[$x].app_contact_no;
					} else {
						$SrName = $fam[$x].app_fam_name;
						$SrAdd = $fam[$x].app_fam_add;
						$SrOcc = $fam[$x].app_fam_occupation;
						$SrPhone = $fam[$x].app_contact_no;
					}
				}
				$x++;
			}
			$b = $awards.length - 1;
			$x = 0;
			$scholar = "";
			while ($b >= $x) {

				$scholar = $scholar + "<tr><td>" + $awards[$x].app_awards_des + "</td><td>" + $awards[$x].app_year + "</td></tr>";

				$x++;
			}

			$b = $exam.length - 1;
			$x = 0;
			$license = "";
			while ($b >= $x) {

				$license = $license + "<tr><td>" + $exam[$x].app_exam_des + "</td><td>" + $exam[$x].app_rating + "</td><td>" + $exam[$x].app_exam_date + "</td><td>" + $exam[$x].app_exam_place + "</td></tr>";

				$x++;
			}



			$c = $work.length - 1;
			$x = 0;
			$workingexp = "";
			while ($c >= $x) {

				$workingexp = $workingexp + "<tr><td>" + $work[$x].app_emp_name + "</td><td>" + $work[$x].app_last_post + "</td><td>" + $work[$x].app_employ_f + " - " + $work[$x].app_employ_t + "</td><td>" + $work[$x].app_salary + "</td><td>" + $work[$x].app_responsibility + "</td></tr>";

				$x++;
			}


			$d = $trainings.length - 1;
			$x = 0;
			$training = "";
			while ($d >= $x) {

				$training = $training + "<tr><td>" + $trainings[$x].app_title + "</td><td>" + $trainings[$x].app_conducted_by + "</td><td>" + $trainings[$x].app_date + "</td><td>" + $trainings[$x].app_where + "</td></tr>";

				$x++;
			}

			$e = $ref.length - 1;
			$x = 0;
			$personalRef = "";
			while ($e >= $x) {

				$personalRef = $personalRef + "<tr><td>" + $ref[$x].app_ref_name + "</td><td>" + $ref[$x].app_ref_add + "/" + $ref[$x].app_ref_contact + "</td><td>" + $ref[$x].app_designation + "</td></tr>";

				$x++;
			}

			$f = $educ.length - 1;
			$x = 0;

			$education = "";
			while ($f >= $x) {

				$education = $education + "<tr><td width='15%'><p2>" + $educ[$x].app_edu_level + "</td><td width='15%'>" + $educ[$x].app_edu_name + "</td><td width='15%'>" + $educ[$x].app_grad_year + "</td><td width='30%'>" + $educ[$x].app_course + "</td></tr>";
				$x++;
			}

			newWin = window.open("");
			newWin.document.write("<html>" +
        "<body><head><style> p { font-size: 23px;} p2 { font-size: 11px;} table, td, tr { border-bottom: 1px solid #000; padding: 0px 7px; font-size: 13px;}</style></head><div style='width:300px; float:left;'><img src='contents/images/companies/aspac.png' width='20%'/><br/><p>Application for Employment</p></div><div align='right' style='width:100px; float:right;'><img src='contents/images/applicants/A1700386.png' width='100px' height='100px'/>A1700386<br/></div>" +
        "<div><table width='100%'><tr style='background-color:#d9d9d9;'><td colspan='5'>Personal Data</td></tr>" +
        "<tr><td width='20%'><p2>Surname: </p2><br/>" + $personal[0].app_lname + "</td><td width='20%'><p2>Name:</p2><br/>" + $personal[0].app_fname + "</td><td width='20%'><p2>Middle Name:</p2><br/>" + $personal[0].app_mi + "</td><td width='20%'><p2>Suffix:</p2><br/>" + $personal[0].app_suffix + "</td><td width='20%'><p2>Nickame:</p2><br/>" + $personal[0].app_nname + "</td><td width='20%'></td></tr>" +
        
        "<tr><td width='20%' colspan='3'><p2>Residential Address: </p2><br/>" + $personal[0].app_res_add_a + "</td><td width='20%' colspan='2'><p2>Phone:</p2><br/>" + $personal[0].app_res_tel + "</td></tr>" +
        "<tr><td width='20%' colspan='3'><p2>Provincial Address: </p2><br/>" + $personal[0].app_prov_add_a + "</td><td width='20%' colspan='2'><p2>Phone:</p2><br/>" + $personal[0].app_prov_tell_no + "</td></tr>" +
        
        "<tr><td width='20%'><p2>Mobilephone: </p2><br/>" + $personal[0].app_handphone + "</td><td width='20%'><p2>E-mail Address:</p2><br/>" + $personal[0].app_email + "</td><td width='20%'><p2>Date of Birth:</p2><br/>" + $personal[0].app_bday + "</td><td width='20%'><p2>Place of Birth:</p2><br/>" + $personal[0].app_bday_place + "</td><td width='20%'><p2>Religion: </p2><br/>" + $personal[0].app_religion + "</td></tr>" +
        "<tr><td width='20%'><p2>Nationality:</p2><br/>" + $personal[0].app_nationality + "</td><td width='20%'><p2>Status:</p2><br/>" + $personal[0].app_m_status + "</td><td width='20%'><p2>Gender:</p2><br/>" + $personal[0].app_gender + "</td></tr>" +
        "<tr><td width='20%'><p2>Driver's License No: </p2><br/>" + $personal[0].app_driver_no + "</td><td width='20%'><p2>SSS No:</p2><br/>" + $personal[0].app_sss + "</td><td width='20%'><p2>TIN No:</p2><br/>" + $personal[0].app_tin + "</td><td width='20%'><p2>HDMF No:</p2><br/>" + $personal[0].app_pagibig + "</td><td width='20%'><p2>HDMF No:</p2><br/>" + $personal[0].app_philhealth + "</td></tr></table>" +
        
        "<table width='100%'><tr style='background-color:#d9d9d9;'><td colspan='3'>Contact In Case of Emergency</td></tr>" +
        "<tr><td width='20%'><p2>Contact Name:</p2><br/>" + $personal[0].app_e_name + "</td><td width='20%'><p2>Contact Number:</p2><br/>" + $personal[0].app_e_number + "</td><td width='20%'><p2>Relationship:</p2><br/>" + $personal[0].app_e_notes + "</td></tr>"+
        "<tr><td width='20%'><p2>Contact Name:</p2><br/>" + $personal[0].app_e_name2 + "</td><td width='20%'><p2>Contact Number:</p2><br/>" + $personal[0].app_e_number2 + "</td><td width='20%'><p2>Relationship:</p2><br/>" + $personal[0].app_e_notes2 + "</td></tr>"+"</table>" +

        "<table width='100%'><tr style='background-color:#d9d9d9;'><td colspan='5'>Family Members</td></tr>" +
        "<tr><td></td><td>Age</td><td>Address</td><td>Occupation</td><td>Phone No</td><tr>" +
        "<tr><td>Father: </td><td>" + $FrName + "</td><td>" + $FrAdd + "</td><td>" + $FrOcc + "</td><td>" + $FrPhone + "</td><tr>" +
        "<tr><td>Mother: </td><td>" + $MrName + "</td><td>" + $MrAdd + "</td><td>" + $MrOcc + "</td><td>" + $MrPhone + "</td><tr>" +
        "<tr><td>Spouse: </td><td>" + $SrName + "</td><td>" + $SrAdd + "</td><td>" + $SrOcc + "</td><td>" + $SrPhone + "</td><tr></table>" +
        
        "<table width='100%'><tr style='background-color:#d9d9d9;'><td colspan='2'>Children</td></tr>" +
        "<tr><td>Children</td><td>Age</td></tr>" +
        $family + "</table>" +
        
        "<table width='100%'><tr style='background-color:#d9d9d9;'><td colspan='6'>Educational Background</td></tr>" +
        "<tr><td width='15%'>Level</td><td width='45%'><p2>Name of School / University</td><td width='10%'><p2>Year Started</td><td width='10%'><p2>Year Ended</td><td width='10%'><p2>Year Graduated</td><td width='30%'><p2>Course</td></tr>" +
        $education + "</table>" +
        
        "<table width='100%'><tr style='background-color:#d9d9d9;'><td colspan='2'>Scholarships / Awards</td></tr>" +
        "<tr><td><p2>Name of Scholarship / Awards</td><td><p2>Year Received</td></tr>" +
        $scholar + "</table>" +
        "<table width='100%'><tr style='background-color:#d9d9d9;'><td colspan='4'>Licensing Examination/s Taken</td></tr>" +
        "<tr><td><p2>Name of Examination</td><td><p2>Rating</td><td><p2>Date</td><td><p2>Place</td></tr>" +
        $license + "</table>" +
        //$scope.other = {Ycomp:"", dialect:"", hobbies:"", strength:"", weakness:"", yVAcc:"", yrDriving:"0", comp: "No", vAcc: "No"};
        "<table width='100%'><tr style='background-color:#d9d9d9;'><td>Languages/Dialects Spoken</td></tr>" +
        
        "<tr style='background-color:#d9d9d9;'><td>Hobbies and other interest</td></tr>" +
        "<tr><td>" + $other[0].app_hobbies_a + "<br/></td></tr>" +
        "<tr style='background-color:#d9d9d9;'><td>Personality Traits</td></tr>" +
        "<tr><td><p2>Strength </p2><br/>" + $other[0].app_strength_a + " <br/><p2>Weaknesses </p2><br/>" + $other[0].app_weakness_a + "<br/></td></tr>" +
        "<tr style='background-color:#d9d9d9;'><td>Additional Information</td></tr>" +
        "<tr><td><p2>Separated with a company with a cause </p2>" + $other[0].app_comp_sep + "</br/> " + $other[0].app_comp_sep_dtl + " </td></tr>" +
        "<tr style='background-color:#d9d9d9;'><td>Driving Information</td></tr>" +
        "<tr><td><p2>Years of driving experience </p2>" + $other[0].app_drive_year + "</br/> Involved in vehicular accident " + $other[0].app_drive_accident + " <br/>" + $other[0].app_drive_accident_dtl + " </td></tr></table>" +
        "<table width='100%'><tr style='background-color:#d9d9d9;'><td colspan='5'>Working Experience</td></tr>" +
        "<tr><td><p2>Employer's Name</p2></td><td><p2>Last Position Held</p2></td><td><p2>Date Employed</p2></td><td><p2>Last Salary held</p2></td><td><p2>Responsibilitie</p2>s</td></tr>" +
        $workingexp + "</table>" +
        "<table width='100%'><tr style='background-color:#d9d9d9;'><td colspan='5'>Trainings Attended</td></tr>" +
        "<tr><td><p2>Title</p2></td><td><p2>Conducted By</p2></td><td><p2>Date</p2></td><td><p2>Where Held</p2></td></tr>" +
        $training + "</table>" +
        "<table width='100%'><tr style='background-color:#d9d9d9;'><td colspan='5'>Personal References</td></tr>" +
        "<tr><td><p2>Name</p2></td><td><p2>Address / Phone No.</p2></td><td><p2>Designation</p2></td></tr>" +
        $personalRef + "</table>" +
        "</div><div align='right'><div style='width: 50%;' align='center'><br/><br/><u> &nbsp &nbsp &nbsp &nbsp" + $personal[0].app_fname + " " + $personal[0].app_mi + " " + $personal[0].app_lname + " &nbsp &nbsp &nbsp &nbsp</u> <br/> Applicant's Signature</div></div>" +
        "</body></html>");
      newWin.print();
      newWin.close();
		})

	}
	$scope.viewContent = function(id) {
		$scope.currentView = id;
	}
})

// app.controller('toController', function($scope, $rootScope, adminFactory, $http, $compile, $timeout, authService) {
// 	//var chart_config = {};
// 	$scope.companies = [];
// 	$scope.departments = [];
// 	$scope.divisions = [];
// 	$scope.sections = [];
// 	$scope.posLvl = "";
// 	$scope.nodeStructure = [];
// 	$scope.levelSelected = "";

// 	$scope.init = function() {

// 		adminFactory.getCompanies().then(function(result) {
// 			$scope.companies = result.data;
// 			$scope.getDepartments($scope.companies[0].id, 0);
// 			$timeout(function() {
// 				accordionScript();
// 			}, 2000);

// 		})
// 	}
// 	$scope.init();
// 	$scope.compSelected = 0;
// 	$scope.deptSelected = 0;
// 	$scope.divSelected = 0;
// 	$scope.sectSelected = 0;
// 	$scope.getDepartments = function(id, index) {
// 		$scope.deptSelected = 0;
// 		$scope.divSelected = 0;
// 		$scope.sectSelected = 0;
// 		$scope.compSelected = id;
// 		$scope.divisions = [];
// 		$scope.sections = [];
// 		adminFactory.getDepartments(id).then(function(result) {
// 			$scope.departments = result.data;
// 		})
// 		$scope.posLvl = "company";
// 		$scope.getPositions2($scope.posLvl, id);
// 		adminFactory.getHeads($scope.compSelected).then(function(result2) {
// 			$scope.heads = result2.data;
// 		})
// 		$scope.levelSelected = "COMPANY: " + $scope.companies[index].comp_name;
// 		$scope.posSelected = 0;
// 	}
// 	$scope.getDivisions = function(id, index) {
// 		$scope.deptSelected = id;
// 		$scope.divSelected = 0;
// 		$scope.sections = [];
// 		adminFactory.getDivisions(id).then(function(result) {
// 			$scope.divisions = result.data;
// 		})
// 		$scope.posLvl = "departments";
// 		$scope.getPositions2($scope.posLvl, id);
// 		$scope.levelSelected = "DEPARTMENT: " + $scope.departments[index].d_name;
// 		$scope.posSelected = 0;
// 	}
// 	$scope.getSections = function(id, index) {
// 		$scope.sectSelected = 0;
// 		$scope.divSelected = id;
// 		adminFactory.getSections(id).then(function(result) {
// 			$scope.sections = result.data;
// 		})
// 		$scope.posLvl = "divisions";
// 		$scope.getPositions2($scope.posLvl, id);
// 		$scope.levelSelected = "DIVISION: " + $scope.divisions[index].di_name;
// 		$scope.posSelected = 0;
// 	}
// 	$scope.getRnf = function(id, index) {
// 		$scope.sectSelected = id;
// 		/*adminFactory.getSections(id).then(function(result){
// 			$scope.sections = result.data;
// 		})*/
// 		$scope.posLvl = "sections";
// 		$scope.getPositions2($scope.posLvl, id);
// 		$scope.levelSelected = "SECTION: " + $scope.sections[index].sect_name;
// 	}
// 	$scope.selectPos = function(id, index) {
// 		$scope.posSelected = id;
// 		$scope.posIndex = index;
// 	}
// 	$scope.reloadTO = function(comp_id, dept_id) {
// 		adminFactory.buildTO(comp_id, dept_id).then(function(result) {
// 			var chart_config = {
// 				chart: {
// 					container: "#table-organization",
// 					rootOrientation: 'NORTH', // NORTH || EAST || WEST || SOUTH
// 					nodeAlign: "BOTTOM",
// 					connectors: {
// 						type: 'step'
// 					},
// 					node: {
// 						HTMLclass: 'nodeExample1',
// 						collapsable: true
// 					},
// 					animation: {
// 						nodeAnimation: "easeOutBounce",
// 						nodeSpeed: 700
// 					},
// 					connectors: {
// 						type: "step",
// 						style: {
// 							//"stroke-width": 2,
// 							"arrow-end": "classic-wide-long"
// 						}
// 					},
// 					callback: {
// 						onTreeLoaded: function(tree) {
// 							const chartContainer = tree.nodeDOM.parentElement;
// 							chartContainer.scrollTop = 450;
// 						}
// 					}
// 				},
// 				nodeStructure: result.data[0]
// 			};
// 			new Treant(chart_config);

// 			//$scope.nodeStructure = result.data;
// 		})
// 	}

// 	$scope.displayTO = function(comp_id, dept_id) {
// 		console.log(comp_id, dept_id);
// 		index = $scope.companies.findIndex(x => x.id === comp_id);
// 		company = $scope.companies[index].comp_name;
// 		index = $scope.departments.findIndex(x => x.id === dept_id);
// 		department = $scope.departments[index].d_name;
// 		adminFactory.buildTO(comp_id, dept_id).then(function(result) {
// 			console.log(result);
// 			var tplCrop = `<fieldset>
// 							<div class="col-sm-9"><h3><strong>` + company + ` - ` + department + ` DEPARTMENT</strong></h3></div>
// 							<div class="col-sm-3" align="right"><button class="btn btn-primary" ng-click="reloadTO(compSelected, deptSelected)"><i class="fa fa-refresh"></i>&nbsp; Reload Chart</button></div>
// 	            			<div class="col-sm-12">
// 	            				<div class="chart" id="table-organization">Loading Chart</div>
// 	            			</div>
// 						</fieldset>`;
// 			var template = angular.element(tplCrop);
// 			var linkFn = $compile(template);
// 			var html = linkFn($scope);
// 			bootbox.dialog({
// 				message: html,
// 				className: "dialogWide"
// 			});
// 			var chart_config = {
// 				chart: {
// 					container: "#table-organization",
// 					rootOrientation: 'NORTH', // NORTH || EAST || WEST || SOUTH
// 					nodeAlign: "BOTTOM",
// 					connectors: {
// 						type: 'step'
// 					},
// 					node: {
// 						HTMLclass: 'nodeExample1',
// 						collapsable: true
// 					},
// 					animation: {
// 						nodeAnimation: "easeOutBounce",
// 						nodeSpeed: 700
// 					},
// 					connectors: {
// 						type: "step",
// 						style: {
// 							//"stroke-width": 2,
// 							"arrow-end": "classic-wide-long"
// 						}
// 					},
// 					callback: {
// 						onTreeLoaded: function(tree) {
// 							const chartContainer = tree.nodeDOM.parentElement;
// 							chartContainer.scrollTop = 450;
// 						}
// 					}
// 				},
// 				nodeStructure: result.data[0]
// 			};

// 			$timeout(function() {
// 				new Treant(chart_config);
// 			}, 3000);

// 			//$scope.nodeStructure = result.data;
// 		})
// 	}

// 	$scope.getPositions2 = function(lvl, id) {
// 		adminFactory.getPositions2(lvl, id).then(function(result) {
// 			console.log(result);
// 			$scope.positions = result.data;
// 		})
// 	}

// 	$scope.displayPositions = function(lvl, id) {
// 		adminFactory.getPositions2(lvl, id).then(function(result) {
// 			console.log(result);
// 			$scope.positions = result.data;
// 			$scope.posLvl = lvl;
// 			console.log($scope.compSelected);
// 			adminFactory.getHeads($scope.compSelected).then(function(result2) {
// 				$scope.heads = result2.data;
// 				console.log($scope.heads);
// 				var tplCrop = `<fieldset>
// 								<h3>Positions</h3>
// 								<div align="right"><button class="btn btn-primary btn-sm" ng-click="addPosition(posLvl)">Add</button></div>
// 								<table class="table table-hover table-stripped">
// 									<tr>
// 										<td><strong>Position</strong></td>
// 										<td><strong>Head</strong></td>
// 										<td><strong>Head by</strong></td>
// 										<td></td>
// 									</tr>
// 									<tr ng-repeat="pos in positions">
// 										<td><input type="text" ng-model="pos.Post_title" class="form-control input-sm"/></td>
// 										<td>
// 											<label class="switch">
// 		                                      <input type="checkbox" ng-model="pos.head">
// 		                                      <span class="slider"></span>
// 		                                    </label>
// 										</td>
// 										<td>
// 											<select class="form-control input-sm" ng-model="pos.head_by">
// 												<option ng-repeat="head in heads" value="{{head.id}}" ng-selected="pos.head_by == head.id">{{ head.Post_title }}</option>
// 											</select>
// 										</td>
// 										<td><button ng-click="removePosition($index)" class="btn btn-danger btn-sm">Remove</button></td>
// 									</tr>
// 								</table>
// 								<br/>
// 								<div align="right"><button class="btn btn-primary" ng-click="savePosition(posLvl, positions)">Save</button></div>
// 							</fieldset>`;
// 				var template = angular.element(tplCrop);
// 				var linkFn = $compile(template);
// 				var html = linkFn($scope);

// 				bootbox.dialog({
// 					message: html
// 				});
// 			})
// 		})
// 	}
// 	$scope.changeHeadBy = function($index, val) {
// 		$scope.positions[$index].head_by = val;
// 	}
// 	$scope.savePosition = function(positions) {
// 		console.log(positions);
// 		x = 0;
// 		posTitles = [];
// 		while (positions.length > x) {
// 			posTitles.push(positions[x].Post_title);
// 			x++;
// 		}
// 		dups = hasDuplicates(posTitles);
// 		if (!dups) {
// 			adminFactory.savePosition($scope.posLvl, positions).then(function(result) {
// 				console.log(result);
// 				Notification.show("Successfully saved!");
// 			})
// 		} else {
// 			bootbox.alert("Oops, duplicate position title has been detected '" + dups + "', please remove it to continue saving.");
// 		}

// 	}

// 	function hasDuplicates(array) {
// 		var valuesSoFar = Object.create(null);
// 		for (var i = 0; i < array.length; ++i) {
// 			var value = array[i];
// 			if (value in valuesSoFar) {
// 				return value;
// 			}
// 			valuesSoFar[value] = true;
// 		}
// 		return false;
// 	}

// 	$scope.addPosition = function(lvl) {
// 		console.log(lvl);
// 		if (lvl == 'company') {
// 			$scope.positions.push({
// 				id: 0,
// 				Post_title: "",
// 				head: false,
// 				comp_id: $scope.compSelected,
// 				qty: 0,
// 				drop_level: 0
// 			});
// 		} else if (lvl == 'departments') {
// 			$scope.positions.push({
// 				id: 0,
// 				Post_title: "",
// 				head: false,
// 				comp_id: $scope.compSelected,
// 				dept_id: $scope.deptSelected,
// 				qty: 0,
// 				drop_level: 0
// 			});
// 		} else if (lvl == 'divisions') {
// 			$scope.positions.push({
// 				id: 0,
// 				Post_title: "",
// 				head: false,
// 				comp_id: $scope.compSelected,
// 				dept_id: $scope.deptSelected,
// 				div_id: $scope.divSelected,
// 				qty: 0,
// 				drop_level: 0
// 			});
// 		} else if (lvl == 'sections') {
// 			$scope.positions.push({
// 				id: 0,
// 				Post_title: "",
// 				head: false,
// 				comp_id: $scope.compSelected,
// 				dept_id: $scope.deptSelected,
// 				div_id: $scope.divSelected,
// 				sect_id: $scope.sectSelected,
// 				qty: 0,
// 				drop_level: 0
// 			});
// 		}
// 	}
// 	$scope.removePosition = function(index) {
// 		if ($scope.positions[index].id != 0) {
// 			adminFactory.removePosition($scope.positions[index].id).then(function(result) {
// 				console.log(result);
// 			})
// 		}
// 		$scope.positions.splice(index, 1);
// 	}

// 	$scope.editRow = function(lvl, id) {
// 		$scope.lvl = lvl;
// 		index = $scope.companies.findIndex(x => x.id === $scope.compSelected);
// 		$scope.compEdit = [];
// 		$scope.compEdit.push({
// 			id: id,
// 			comp_name: $scope.companies[index].comp_name,
// 			comp_address: $scope.companies[index].comp_address
// 		});
// 		tplCrop = `<fieldset>
// 						<h5><strong>New Company Name</strong></h5>
// 						<form ng-submit="saveRow(lvl, compEdit)">
// 							<input type="text" class="form-control input-sm" ng-model="compEdit[0].comp_name" oninput="this.value = this.value.toUpperCase()" required/>
// 							<h5><strong>Company Address</strong></h5>
// 							<input type="text" class="form-control input-sm" ng-model="compEdit[0].comp_address" oninput="this.value = this.value.toUpperCase()" required/>
// 							<div align="right">
// 								<br/>
// 								<input type="submit" class="btn btn-primary" value="Save" />
// 							</div>
// 						</form>
// 					</fieldset>`;
// 		var template = angular.element(tplCrop);
// 		var linkFn = $compile(template);
// 		var html = linkFn($scope);

// 		bootbox.dialog({
// 			message: html
// 		});

// 	}

// 	$scope.addRow = function(lvl) {
// 		$scope.lvl = lvl;
// 		$scope.newRow = [];
// 		var tplCrop = "";
// 		if (lvl == 'company') {
// 			$scope.newRow.push({
// 				id: 0,
// 				comp_name: '',
// 				comp_address: ''
// 			});
// 			tplCrop = `<fieldset>
// 							<h5><strong>New Company Name</strong></h5>
// 							<form ng-submit="saveRow(lvl, newRow)">
// 								<input type="text" class="form-control input-sm" ng-model="newRow[0].comp_name" oninput="this.value = this.value.toUpperCase()" required/>
// 								<h5><strong>Company Address</strong></h5>
// 								<input type="text" class="form-control input-sm" ng-model="newRow[0].comp_address" oninput="this.value = this.value.toUpperCase()" required/>
// 								<div align="right">
// 									<br/>
// 									<input type="submit" class="btn btn-primary" value="Save" />
// 								</div>
// 							</form>
// 						</fieldset>`;
// 		} else if (lvl == 'departments') {
// 			index = $scope.companies.findIndex(x => x.id === $scope.compSelected);
// 			$scope.newRow.push({
// 				id: 0,
// 				d_name: '',
// 				comp_id: $scope.compSelected
// 			});
// 			tplCrop = `<fieldset>
// 							<h4><strong>` + $scope.companies[index].comp_name + `</strong></h4>
// 							<h5><strong>New Department Name</strong></h5>
// 							<form ng-submit="saveRow(lvl, newRow)">
// 								<input type="text" class="form-control input-sm" ng-model="newRow[0].d_name" oninput="this.value = this.value.toUpperCase()" required/>
// 								<div align="right">
// 									<br/>
// 									<input type="submit" class="btn btn-primary" value="Save" />
// 								</div>
// 							</form>
// 						</fieldset>`;
// 		} else if (lvl == 'divisions') {
// 			index = $scope.departments.findIndex(x => x.id === $scope.deptSelected);
// 			$scope.newRow.push({
// 				id: 0,
// 				di_name: '',
// 				comp_id: $scope.compSelected,
// 				dept_id: $scope.deptSelected
// 			});
// 			tplCrop = `<fieldset>
// 							<h4><strong>` + $scope.departments[index].d_name + ` DEPARTMENT</strong></h4>
// 							<h5><strong>New Division Name</strong></h5>
// 							<form ng-submit="saveRow(lvl, newRow)">
// 								<input type="text" class="form-control input-sm" ng-model="newRow[0].di_name" oninput="this.value = this.value.toUpperCase()" required/>
// 								<div align="right">
// 									<br/>
// 									<input type="submit" class="btn btn-primary" value="Save" />
// 								</div>
// 							</form>
// 						</fieldset>`;
// 		} else if (lvl == 'sections') {
// 			index = $scope.divisions.findIndex(x => x.id === $scope.divSelected);
// 			$scope.newRow.push({
// 				id: 0,
// 				sect_name: '',
// 				comp_id: $scope.compSelected,
// 				dept_id: $scope.deptSelected,
// 				div_id: $scope.divSelected
// 			});
// 			tplCrop = `<fieldset>
// 							<h4><strong>` + $scope.divisions[index].di_name + ` DIVISION</strong></h4>
// 							<h5><strong>New Section Name</strong></h5>
// 							<form ng-submit="saveRow(lvl, newRow)">
// 								<input type="text" class="form-control input-sm" ng-model="newRow[0].sect_name" oninput="this.value = this.value.toUpperCase()" required/>
// 								<div align="right">
// 									<br/>
// 									<input type="submit" class="btn btn-primary" value="Save" />
// 								</div>
// 							</form>
// 						</fieldset>`;
// 		}

// 		var template = angular.element(tplCrop);
// 		var linkFn = $compile(template);
// 		var html = linkFn($scope);

// 		bootbox.dialog({
// 			message: html
// 		});
// 	}

// 	$scope.saveRow = function(lvl, newRow) {
// 		console.log(newRow);
// 		newRow = newRow[0];
// 		console.log(lvl, newRow);
// 		adminFactory.saveRowLevelTO(lvl, newRow).then(function(result) {
// 			console.log(result);
// 			if (result.data.message == 'success') {
// 				bootbox.hideAll();
// 				Notification.show("Successfully Saved!");
// 				if (lvl == 'company') {
// 					$scope.company = [];
// 					$scope.init();
// 					/*adminFactory.getCompanies().then(function(result){
// 						$scope.companies = result.data;
// 						$timeout(function() { 
// 							accordionScript();
// 						}, 2000);
						
// 					})*/
// 				} else if (lvl == 'departments') {
// 					$scope.departments = [];
// 					$scope.getDepartments(newRow['comp_id'], 0);
// 				} else if (lvl == 'divisions') {
// 					$scope.divisions = [];
// 					$scope.getDepartments(newRow['dept_id'], 0);
// 				} else {
// 					$scope.sections = [];
// 					$scope.getDepartments(newRow['dept_id'], 0);
// 				}
// 			} else {
// 				Notification.show("Something went wrong");
// 			}
// 		})
// 	}

// 	/*$scope.delete = function(lvl, id){
// 		bootbox.confirm("Are you sure you want to delete?", function(ans){
// 			if(ans){
// 				adminFactory.deleteLevel(lvl, id).then(function(result){
// 					console.log(result);
// 					Notification.show("Successfully deleted!");
// 				})
// 			}else{

// 			}
// 		})
// 	}*/
// 	$scope.deletePos = function(index) {
// 		$scope.positions.splice(index, 1);
// 	}
// 	$scope.deleteRow = function(lvl, id) {
// 		console.log(lvl, id);
// 		adminFactory.getEmpInPosition(id).then(function(result) {
// 			x = 0;
// 			names = "";
// 			while (result.data.length > x) {
// 				names = result.data[x].emp_name + ' <br/>' + names;
// 				x++;
// 			}
// 			if (result.data.length > 0) {
// 				var tplCrop = `Are you sure you want to delete this row? <br/><br/>
// 						  ` + names + `<br/> Employee(s) above will be affected, kindly change the Position Title of Employees in Admin->User Management.`;
// 			} else {
// 				var tplCrop = "Are you sure you want to delete this row? <br/> No assigned employees in this Position Title, safe to delete.";
// 			}

// 			bootbox.confirm(tplCrop, function(result) {
// 				if (result) {
// 					console.log(lvl, id);
// 					if (lvl == 'company') {
// 						index = $scope.companies.findIndex(x => x.id === id);
// 						console.log(index);
// 						$scope.companies.splice(index, 1);
// 					} else if (lvl == 'departments') {
// 						index = $scope.departments.findIndex(x => x.id === id);
// 						console.log(index);
// 						$scope.departments.splice(index, 1);
// 					} else if (lvl == 'divisions') {
// 						index = $scope.divisions.findIndex(x => x.id === id);
// 						console.log(index);
// 						$scope.divisions.splice(index, 1);
// 					} else if (lvl == 'sections') {
// 						index = $scope.sections.findIndex(x => x.id === id);
// 						console.log(index);
// 						$scope.sections.splice(index, 1);
// 					} else if (lvl == 'positions') {
// 						index = $scope.positions.findIndex(x => x.id === id);
// 						console.log(index);
// 						$scope.positions.splice(index, 1);
// 					}
// 					adminFactory.deleteLevel(lvl, id).then(function(result) {
// 						console.log(result);
// 						Notification.show("Successfully deleted!");
// 					})
// 				}
// 			})
// 		})

// 	}

// 	$scope.saveTable = function() {
// 		adminFactory.saveTO($scope.companies, $scope.departments, $scope.divisions, $scope.sections).then(function(result) {
// 			console.log(result);
// 			if (result.data.message == 'success') {
// 				Notification.show("Successfully saved!");
// 			} else {
// 				Notification.show("Something went wrong");
// 			}
// 		})
// 	}

// 	function accordionScript() {
// 		var acc = document.getElementsByClassName("accordion");
// 		var i;

// 		// Open the first accordion
// 		var firstAccordion = acc[0];
// 		var firstPanel = firstAccordion.nextElementSibling;
// 		firstAccordion.classList.add("active");
// 		firstPanel.style.maxHeight = firstPanel.scrollHeight + "px";

// 		// Add onclick listener to every accordion element
// 		for (i = 0; i < acc.length; i++) {
// 			acc[i].onclick = function() {
// 				// For toggling purposes detect if the clicked section is already "active"
// 				var isActive = this.classList.contains("active");

// 				// Close all accordions
// 				var allAccordions = document.getElementsByClassName("accordion");
// 				for (j = 0; j < allAccordions.length; j++) {
// 					// Remove active class from section header
// 					allAccordions[j].classList.remove("active");

// 					// Remove the max-height class from the panel to close it
// 					var panel = allAccordions[j].nextElementSibling;
// 					var maxHeightValue = getStyle(panel, "maxHeight");

// 					if (maxHeightValue !== "0px") {
// 						panel.style.maxHeight = null;
// 					}
// 				}

// 				// Toggle the clicked section using a ternary operator
// 				isActive ? this.classList.remove("active") : this.classList.add("active");

// 				// Toggle the panel element
// 				var panel = this.nextElementSibling;
// 				var maxHeightValue = getStyle(panel, "maxHeight");

// 				if (maxHeightValue !== "0px") {
// 					panel.style.maxHeight = null;
// 				} else {
// 					panel.style.maxHeight = panel.scrollHeight + "px";
// 				}
// 			};
// 		}

// 		// Cross-browser way to get the computed height of a certain element. Credit to @CMS on StackOverflow (http://stackoverflow.com/a/2531934/7926565)
// 		function getStyle(el, styleProp) {
// 			var value, defaultView = (el.ownerDocument || document).defaultView;
// 			// W3C standard way:
// 			if (defaultView && defaultView.getComputedStyle) {
// 				// sanitize property name to css notation
// 				// (hypen separated words eg. font-Size)
// 				styleProp = styleProp.replace(/([A-Z])/g, "-$1").toLowerCase();
// 				return defaultView.getComputedStyle(el, null).getPropertyValue(styleProp);
// 			} else if (el.currentStyle) { // IE
// 				// sanitize property name to camelCase
// 				styleProp = styleProp.replace(/\-(\w)/g, function(str, letter) {
// 					return letter.toUpperCase();
// 				});
// 				value = el.currentStyle[styleProp];
// 				// convert other units to pixels on IE
// 				if (/^\d+(em|pt|%|ex)?$/i.test(value)) {
// 					return (function(value) {
// 						var oldLeft = el.style.left,
// 							oldRsLeft = el.runtimeStyle.left;
// 						el.runtimeStyle.left = el.currentStyle.left;
// 						el.style.left = value || 0;
// 						value = el.style.pixelLeft + "px";
// 						el.style.left = oldLeft;
// 						el.runtimeStyle.left = oldRsLeft;
// 						return value;
// 					})(value);
// 				}
// 				return value;
// 			}
// 		}
// 	}

// })






app.controller('toController', function($scope, $rootScope, adminFactory, $http, $compile, $timeout, authService) {
	//var chart_config = {};
	$scope.companies = [];
	$scope.departments = [];
	$scope.divisions = [];
	$scope.sections = [];
	$scope.posLvl = "";
	$scope.nodeStructure = [];
	$scope.levelSelected = "";
	$scope.users = [];
	$scope.usersPr =[];
	$scope.isActive = false;
	$scope.headSelected ="";
	$scope.companyHead = "";
	$scope.deptId = "";
	$scope.divId = "";
	$scope.sectId = "";
	$scope.companyId="";
	$scope.lvlHead = "";
	$scope.lvlHeadIdAlt = "";
	$scope.lvlHeadAlt = "";
	$scope.lvlHeadId = "";
	$scope.editId="";
	$scope.bothApprover = "0";
	$scope.withLvlHead = false;
	$scope.showTable = false;
	$scope.showTableAlt = false;
	$scope.andOr = 'OR';


	$scope.init = function() {

		adminFactory.getAllUsers().then(function(result) {
			$scope.users = result.data.filter(user => user.emp_status == true);
			

		})

		
		adminFactory.getCompanies().then(function(result) {
			$scope.companies = result.data;
			$scope.companyHead = $scope.companies[0].comp_name;
			$scope.companyId = $scope.companies[0].id;
			$scope.getDepartments($scope.companies[0].id, 0);
			$timeout(function() {
				accordionScript();
			}, 2000);

		})

		
	}
	$scope.init();
	$scope.compSelected = 0;
	$scope.deptSelected = 0;
	$scope.divSelected = 0;
	$scope.sectSelected = 0;

	//new code -------


	// $scope.getDepartments = function(id, index) {
	// 	$scope.deptSelected = 0;
	// 	$scope.divSelected = 0;
	// 	$scope.sectSelected = 0;
	// 	$scope.compSelected = id;
	// 	$scope.divisions = [];
	// 	$scope.sections = [];
	// 	adminFactory.getDepartments(id).then(function(result) {
	// 		$scope.departments = result.data;
	// 	})
	// 	$scope.posLvl = "company";
	// 	$scope.getPositions2($scope.posLvl, id);
	// 	adminFactory.getHeads($scope.compSelected).then(function(result2) {
	// 		$scope.heads = result2.data;
	// 	})
	// 	$scope.levelSelected = "COMPANY: " + $scope.companies[index].comp_name;
	// 	$scope.headSelected ="COMPANY HEAD";
	// 	$scope.posSelected = 0;
	// }

	//----------------

	$scope.getDepartments = function(id, index) {

		$scope.deptSelected = 0;
		$scope.divSelected = 0;
		$scope.sectSelected = 0;
		$scope.compSelected = id;
		$scope.divisions = [];
		$scope.sections = [];
		adminFactory.getDepartments(id).then(function(result) {
			$scope.departments = result.data;
		})
		$scope.posLvl = "company";
		$scope.getPositions2($scope.posLvl, id);
		adminFactory.getHeads($scope.compSelected,$scope.posLvl,"","","" ).then(function(result2) {
			// $scope.heads = result2.data;
			$scope.heads = result2.data.filter(comp => comp.comp_id == id);	
			console.log($scope.heads,"this is heads",id)
			
		})
		$scope.levelSelected = "COMPANY: " + $scope.companies[index].comp_name;
		$scope.companyHead = $scope.companies[index].comp_name;
		// $scope.deptHead = $scope.departments[index].d_name;
		$scope.companyId=$scope.companies[index].id;
	
		
		$scope.headSelected ="COMPANY HEAD";
		$scope.posSelected = 0;

		adminFactory.getCompanyHead($scope.companies[index].id).then(function(result) {
			$scope.companyHeadDetails = result.data;
			console.log("company details", $scope.companyHeadDetails[0]?.comp_head_name);
		
			$scope.lvlHead = $scope.companyHeadDetails[0]?.comp_head_name || "";
			$scope.lvlHeadId = $scope.companyHeadDetails[0]?.comp_head_id || "";
			$scope.lvlHeadAlt = $scope.companyHeadDetails[0]?.comp_head_name_alt || "";
			$scope.lvlHeadIdAlt = $scope.companyHeadDetails[0]?.comp_head_id_alt || "";
			$scope.bothApprover = $scope.companyHeadDetails[0]?.both_approver || "0";
			$scope.editId=$scope.companyHeadDetails[0]?.id || "";

			if($scope.bothApprover==1){
				$scope.andOr = 'OR'
			}else{
				$scope.andOr = 'AND'
			}
		});
	}


	$scope.getDivisions = function(id, index) {
		$scope.deptSelected = id;
		$scope.divSelected = 0;
		$scope.sections = [];
		adminFactory.getDivisions(id).then(function(result) {
			$scope.divisions = result.data;
		})
		$scope.posLvl = "departments";

		adminFactory.getHeads(id,$scope.posLvl,$scope.compSelected,"","").then(function(result2) {
			// $scope.heads = result2.data;
			$scope.heads = result2.data
			console.log($scope.heads,"this is heads",id,"TEST",$scope.deptSelected)
		})
		$scope.getPositions2($scope.posLvl, id);
		$scope.levelSelected = "DEPARTMENT: " + $scope.departments[index].d_name;
		$scope.companyHead = $scope.departments[index].d_name;
		$scope.deptId=$scope.departments[index].id;
		$scope.headSelected ="DEPARTMENT HEAD";
		$scope.posSelected = 0;

		
		
		adminFactory.getDepartmentHead($scope.departments[index].id).then(function(result) {
			$scope.departmentHeadDetails = result.data;
			console.log("company details",$scope.departmentHeadDetails[0]?.dept_head_name)
			$scope.lvlHead = $scope.departmentHeadDetails[0]?.dept_head_name || "";
			$scope.lvlHeadId = $scope.departmentHeadDetails[0]?.dept_head_id || "";
			$scope.lvlHeadAlt = $scope.departmentHeadDetails[0]?.dept_head_name_alt || "";
			$scope.lvlHeadIdAlt = $scope.departmentHeadDetails[0]?.dept_head_id_alt || "";
			$scope.bothApprover = $scope.departmentHeadDetails[0]?.both_approver || "0";
			$scope.editId=$scope.departmentHeadDetails[0]?.id || "";

			if($scope.bothApprover==1){
				$scope.andOr = 'OR'
			}else{
				$scope.andOr = 'AND'
			}
			
			}
		);

	}

	$scope.getSections = function(id, index) {
		$scope.sectSelected = 0;
		$scope.divSelected = id;
		
		adminFactory.getSections(id).then(function(result) {
			$scope.sections = result.data;
		})
		$scope.posLvl = "divisions";
		$scope.getPositions2($scope.posLvl, id);
		adminFactory.getHeads(id,$scope.posLvl,$scope.compSelected,$scope.deptSelected,"").then(function(result2) {
			// $scope.heads = result2.data;
			$scope.heads = result2.data
			console.log($scope.heads,"this is heads",id,"TEST",$scope.deptSelected)
		})
		

		$scope.levelSelected = "DIVISION: " + $scope.divisions[index].di_name;
		$scope.headSelected ="DIVISION HEAD";
		$scope.posSelected = 0;

		$scope.companyHead = $scope.divisions[index].di_name;
		
		$scope.divId=$scope.divisions[index].id;

		adminFactory.getDivisionHead($scope.divisions[index].id).then(function(result) {
			$scope.divHeadDetails = result.data;
			console.log("company details",$scope.divHeadDetails[0]?.div_head_name)
			$scope.lvlHead = $scope.divHeadDetails[0]?.div_head_name || "";
			$scope.lvlHeadId = $scope.divHeadDetails[0]?.div_head_id || "";
			$scope.lvlHeadAlt = $scope.divHeadDetails[0]?.div_head_name_alt || "";
			$scope.lvlHeadIdAlt = $scope.divHeadDetails[0]?.div_head_id_alt || "";
			$scope.bothApprover = $scope.divHeadDetails[0]?.both_approver || "0";
			$scope.editId= $scope.divHeadDetails[0]?.id || "";

			if($scope.bothApprover==1){
				$scope.andOr = 'OR'
			}else{
				$scope.andOr = 'AND'
			}
			}
		);
	}
	$scope.getRnf = function(id, index) {
		$scope.sectSelected = id;
		/*adminFactory.getSections(id).then(function(result){
			$scope.sections = result.data;
		})*/
		$scope.posLvl = "sections";
		$scope.getPositions2($scope.posLvl, id);
		$scope.levelSelected = "SECTION: " + $scope.sections[index].sect_name;
		$scope.headSelected ="SECTION HEAD";

		adminFactory.getHeads(id,$scope.posLvl,$scope.compSelected,$scope.deptSelected,$scope.divSelected).then(function(result2) {
			// $scope.heads = result2.data;
			$scope.heads = result2.data
			console.log($scope.heads,"this is heads",id,"TEST",$scope.divSelected)
		})

		$scope.companyHead = $scope.sections[index].sect_name;
		
		$scope.sectId=$scope.sections[index].id;

		adminFactory.getSectionHead($scope.sections[index].id).then(function(result) {
			$scope.secHeadDetails = result.data;
			console.log("company details",$scope.secHeadDetails[0]?.sec_head_name)
			$scope.lvlHead = $scope.secHeadDetails[0]?.sec_head_name || "";
			$scope.lvlHeadId = $scope.secHeadDetails[0]?.sec_head_id || "";
			$scope.lvlHeadAlt = $scope.secHeadDetails[0]?.sec_head_name_alt || "";
			$scope.lvlHeadIdAlt = $scope.secHeadDetails[0]?.sec_head_id_alt || "";
			$scope.bothApprover = $scope.secHeadDetails[0]?.both_approver || "0";
			$scope.editId = $scope.secHeadDetails[0]?.id || "";
			
			if($scope.bothApprover==1){
				$scope.andOr = 'OR'
			}else{
				$scope.andOr = 'AND'
			}

			}
		);



	}
	$scope.selectPos = function(id, index) {
		$scope.posSelected = id;
		$scope.posIndex = index;
	}
	$scope.reloadTO = function(comp_id, dept_id) {
		adminFactory.buildTO(comp_id, dept_id).then(function(result) {
			var chart_config = {
				chart: {
					container: "#table-organization",
					rootOrientation: 'NORTH', // NORTH || EAST || WEST || SOUTH
					nodeAlign: "BOTTOM",
					connectors: {
						type: 'step'
					},
					node: {
						HTMLclass: 'nodeExample1',
						collapsable: true
					},
					animation: {
						nodeAnimation: "easeOutBounce",
						nodeSpeed: 700
					},
					connectors: {
						type: "step",
						style: {
							//"stroke-width": 2,
							"arrow-end": "classic-wide-long"
						}
					},
					callback: {
						onTreeLoaded: function(tree) {
							const chartContainer = tree.nodeDOM.parentElement;
							chartContainer.scrollTop = 450;
						}
					}
				},
				nodeStructure: result.data[0]
			};
			new Treant(chart_config);

			//$scope.nodeStructure = result.data;
		})
	}

	$scope.displayTO = function(comp_id, dept_id) {
		console.log(comp_id, dept_id);
		index = $scope.companies.findIndex(x => x.id === comp_id);
		company = $scope.companies[index].comp_name;
		index = $scope.departments.findIndex(x => x.id === dept_id);
		department = $scope.departments[index].d_name;

		adminFactory.buildTO(comp_id, dept_id).then(function(result) {
			console.log(result);
			var tplCrop = `<fieldset>
							<div class="col-sm-9"><h3><strong>` + company + ` - ` + department + ` DEPARTMENT</strong></h3></div>
							<div class="col-sm-3" align="right"><button class="btn btn-primary" ng-click="reloadTO(compSelected, deptSelected)"><i class="fa fa-refresh"></i>&nbsp; Reload Chart</button></div>
	            			<div class="col-sm-12">
	            				<div class="chart" id="table-organization">Loading Chart</div>
	            			</div>
						</fieldset>`;
			var template = angular.element(tplCrop);
			var linkFn = $compile(template);
			var html = linkFn($scope);
			bootbox.dialog({
				message: html,
				className: "dialogWide"
			});
			var chart_config = {
				chart: {
					container: "#table-organization",
					rootOrientation: 'NORTH', // NORTH || EAST || WEST || SOUTH
					nodeAlign: "BOTTOM",
					connectors: {
						type: 'step'
					},
					node: {
						HTMLclass: 'nodeExample1',
						collapsable: true
					},
					animation: {
						nodeAnimation: "easeOutBounce",
						nodeSpeed: 700
					},
					connectors: {
						type: "step",
						style: {
							//"stroke-width": 2,
							"arrow-end": "classic-wide-long"
						}
					},
					callback: {
						onTreeLoaded: function(tree) {
							const chartContainer = tree.nodeDOM.parentElement;
							chartContainer.scrollTop = 450;
						}
					}
				},
				nodeStructure: result.data[0]
			};

			$timeout(function() {
				new Treant(chart_config);
			}, 3000);

			//$scope.nodeStructure = result.data;
		})
	}

	$scope.getPositions2 = function(lvl, id) {
		adminFactory.getPositions2(lvl, id).then(function(result) {
			console.log(result);
			$scope.positions = result.data;
		})
	}

	$scope.displayPositions = function(lvl, id) {
		adminFactory.getPositions2(lvl, id).then(function(result) {
			console.log(result);
			$scope.positions = result.data;
			$scope.posLvl = lvl;
			console.log($scope.compSelected);
			adminFactory.getHeads($scope.compSelected).then(function(result2) {
				$scope.heads = result2.data;
				console.log($scope.heads);
				var tplCrop = `<fieldset>
								<h3>Positions</h3>
								<div align="right"><button class="btn btn-primary btn-sm" ng-click="addPosition(posLvl)">Add</button></div>
								<table class="table table-hover table-stripped">
									<tr>
										<td><strong>Position</strong></td>
										<td><strong>Head</strong></td>
										<td><strong>Head by</strong></td>
										<td></td>
									</tr>
									<tr ng-repeat="pos in positions">
										<td><input type="text" ng-model="pos.Post_title" class="form-control input-sm"/></td>
										<td>
											<label class="switch">
		                                      <input type="checkbox" ng-model="pos.head">
		                                      <span class="slider"></span>
		                                    </label>
										</td>
										<td>
											<select class="form-control input-sm" ng-model="pos.head_by">
												<option ng-repeat="head in heads" value="{{head.id}}" ng-selected="pos.head_by == head.id">{{ head.Post_title }}</option>
											</select>
										</td>
										<td><button ng-click="removePosition($index)" class="btn btn-danger btn-sm">Remove</button></td>
									</tr>
								</table>
								<br/>
								<div align="right"><button class="btn btn-primary" ng-click="savePosition(posLvl, positions)">Save</button></div>
							</fieldset>`;
				var template = angular.element(tplCrop);
				var linkFn = $compile(template);
				var html = linkFn($scope);

				bootbox.dialog({
					message: html
				});
			})
		})
	}
	$scope.changeHeadBy = function($index, val) {
		$scope.positions[$index].head_by = val;
	}
	$scope.savePosition = function(positions) {
		console.log(positions);
		x = 0;
		posTitles = [];
		while (positions.length > x) {
			posTitles.push(positions[x].Post_title);
			x++;
		}
		dups = hasDuplicates(posTitles);
		// if (!dups) {
			adminFactory.savePosition($scope.posLvl, positions).then(function(result) {
				console.log(result);
				Notification.show("Successfully saved!");
			})
		// } else {
		// 	bootbox.alert("Oops, duplicate position title has been detected '" + dups + "', please remove it to continue saving.");
		// }

	}

	function hasDuplicates(array) {
		var valuesSoFar = Object.create(null);
		for (var i = 0; i < array.length; ++i) {
			var value = array[i];
			if (value in valuesSoFar) {
				return value;
			}
			valuesSoFar[value] = true;
		}
		return false;
	}

	$scope.addPosition = function(lvl) {
		console.log(lvl);
		if (lvl == 'company') {
			$scope.positions.push({
				id: 0,
				Post_title: "",
				head: false,
				comp_id: $scope.compSelected,
				qty: 0,
				drop_level: 0
			});
		} else if (lvl == 'departments') {
			$scope.positions.push({
				id: 0,
				Post_title: "",
				head: false,
				comp_id: $scope.compSelected,
				dept_id: $scope.deptSelected,
				qty: 0,
				drop_level: 0
			});
		} else if (lvl == 'divisions') {
			$scope.positions.push({
				id: 0,
				Post_title: "",
				head: false,
				comp_id: $scope.compSelected,
				dept_id: $scope.deptSelected,
				div_id: $scope.divSelected,
				qty: 0,
				drop_level: 0
			});
		} else if (lvl == 'sections') {
			$scope.positions.push({
				id: 0,
				Post_title: "",
				head: false,
				comp_id: $scope.compSelected,
				dept_id: $scope.deptSelected,
				div_id: $scope.divSelected,
				sect_id: $scope.sectSelected,
				qty: 0,
				drop_level: 0
			});
		}
	}
	$scope.removePosition = function(index) {
		if ($scope.positions[index].id != 0) {
			adminFactory.removePosition($scope.positions[index].id).then(function(result) {
				console.log(result);
			})
		}
		$scope.positions.splice(index, 1);
	}

	$scope.editRow = function(lvl, id) {
		$scope.lvl = lvl;
		index = $scope.companies.findIndex(x => x.id === $scope.compSelected);
		$scope.compEdit = [];
		$scope.compEdit.push({
			id: id,
			comp_name: $scope.companies[index].comp_name,
			comp_address: $scope.companies[index].comp_address
		});
		tplCrop = `<fieldset>
						<h5><strong>New Company Name</strong></h5>
						<form ng-submit="saveRow(lvl, compEdit)">
							<input type="text" class="form-control input-sm" ng-model="compEdit[0].comp_name" oninput="this.value = this.value.toUpperCase()" required/>
							<h5><strong>Company Address</strong></h5>
							<input type="text" class="form-control input-sm" ng-model="compEdit[0].comp_address" oninput="this.value = this.value.toUpperCase()" required/>
							<div align="right">
								<br/>
								<input type="submit" class="btn btn-primary" value="Save" />
							</div>
						</form>
					</fieldset>`;
		var template = angular.element(tplCrop);
		var linkFn = $compile(template);
		var html = linkFn($scope);

		bootbox.dialog({
			message: html
		});

	}

	//new code


	$scope.deleteToHeads = function(lvl, id) {
		
			console.log(id);
			var tplCrop = `Are you sure you want to delete this?`;
			

			bootbox.confirm(tplCrop, function(result) {
				if (result) {

					adminFactory.deleteToHeads(lvl, id).then(function(result) {
						console.log(result);
						Notification.show("Successfully deleted!");
						$scope.init();
					})
				}
			})
		

	}

	$scope.selectHead = function(user,lvl,alt) {
		if(alt==0){
			if(lvl=='company'){
				$scope.newRow[0].comp_head = user.emp_fname + ' ' + user.emp_mid + ' ' + user.emp_lname;
				$scope.newRow[0].comp_head_id = user.emp_code;
				$scope.withLvlHead = true;
			}else if(lvl=='departments'){
				$scope.newRow[0].dept_head = user.emp_fname + ' ' + user.emp_mid + ' ' + user.emp_lname;
				$scope.newRow[0].dept_head_id = user.emp_code;
				$scope.withLvlHead = true;
			}else if(lvl=='divisions'){
				$scope.newRow[0].div_head = user.emp_fname + ' ' + user.emp_mid + ' ' + user.emp_lname;
				$scope.newRow[0].div_head_id = user.emp_code;
				$scope.withLvlHead = true;
			}
			else if(lvl=='sections'){
				$scope.newRow[0].sec_head = user.emp_fname + ' ' + user.emp_mid + ' ' + user.emp_lname;
				$scope.newRow[0].sec_head_id = user.emp_code;
				$scope.withLvlHead = true;
			}
			$scope.showTable = false;
		}else{
			if(lvl=='company'){
				$scope.newRow[0].comp_head_alt = user.emp_fname + ' ' + user.emp_mid + ' ' + user.emp_lname;
				$scope.newRow[0].comp_head_id_alt = user.emp_code;
				$scope.withLvlHead = true;
			}else if(lvl=='departments'){
				$scope.newRow[0].dept_head_alt = user.emp_fname + ' ' + user.emp_mid + ' ' + user.emp_lname;
				$scope.newRow[0].dept_head_id_alt = user.emp_code;
				$scope.withLvlHead = true;
			}else if(lvl=='divisions'){
				$scope.newRow[0].div_head_alt = user.emp_fname + ' ' + user.emp_mid + ' ' + user.emp_lname;
				$scope.newRow[0].div_head_id_alt = user.emp_code;
				$scope.withLvlHead = true;
			}
			else if(lvl=='sections'){
				$scope.newRow[0].sec_head_alt = user.emp_fname + ' ' + user.emp_mid + ' ' + user.emp_lname;
				$scope.newRow[0].sec_head_id_alt = user.emp_code;
				$scope.withLvlHead = true;
			}
			$scope.showTableAlt = false;
		}
	

		

	};

	
	$scope.removeHead = function(alt) {
		
		if(alt==0){
			$scope.newRow[0].comp_head= '';
			$scope.newRow[0].dept_head= '';
			$scope.newRow[0].div_head= '';
			$scope.newRow[0].sec_head= '';
			$scope.newRow[0].comp_head_id= '';
			$scope.newRow[0].dept_head_id= '';
			$scope.newRow[0].div_head_id= '';
			$scope.newRow[0].sec_head_id= '';
			this.showTable = true;
		
		}else{
			$scope.newRow[0].comp_head_alt= '';
			$scope.newRow[0].dept_head_alt= '';
			$scope.newRow[0].div_head_alt= '';
			$scope.newRow[0].sec_head_alt= '';
			$scope.newRow[0].comp_head_id_alt= '';
			$scope.newRow[0].dept_head_id_alt= '';
			$scope.newRow[0].div_head_id_alt= '';
			$scope.newRow[0].sec_head_id_alt= '';
			this.showTableAlt = true;
			$scope.newRow[0].both_approver = 1;
		}
	
	};



	$scope.hideTable = function(alt) {
		if(alt==0){
			$timeout(function() {
				if ($scope.newRow[0].comp_head=='') {
					$scope.showTable = false;
				}	
			}, 300);
			
		}else{
			$timeout(function() {
				if ($scope.newRow[0].comp_head=='') {
					$scope.showTableAlt = false;
				}	
			}, 300);
		}
    
    };

	$scope.updateApproverStatus = function(status) {
		if (status==0) {
			$scope.newRow[0].both_approver = 1; // Set to 1 if checked
			console.log($scope.newRow[0].both_approver)
		} else {
			$scope.newRow[0].both_approver = 0; // Set to 0 if unchecked
			console.log($scope.newRow[0].both_approver)
		}
	};
	

	$scope.addLvlHead = function(lvl,edit) {

		$scope.showTable = false;
		$scope.showTableAlt = false;
		$scope.lvl = lvl;
		$isCompany =false;

	
		

		$scope.newRow = [];
		var tplCrop = "";
		if (lvl == 'company') {
			adminFactory.getAllUsersPr().then(function(result) {
				$scope.usersPr = result.data.filter(user => user.position_lvl > 12);
				
			})
			
			if(edit == 0){
				$scope.newRow.push({
					id:0,
					comp_name: $scope.companyHead,
					comp_head_id: '',
					comp_head:'',
					comp_head_id_alt: '',
					comp_head_alt:'',
					comp_id:$scope.companyId,
					both_approver: 1,
				});
				
			}else{
				$scope.newRow.push({
					id:$scope.editId,
					comp_head_id: $scope.lvlHeadId,
					comp_head: $scope.lvlHead,
					comp_head_id_alt: $scope.lvlHeadIdAlt,
					comp_head_alt: $scope.lvlHeadAlt,
					both_approver: $scope.bothApprover,		
				});
			}

		
			
			tplCrop = `<fieldset style=width:500px;>
							<h4 style="margin-bottom:30px;"><strong>{{ companyHead }}</strong></h4>
							<form ng-submit="saveToHeadsLvl(lvl, newRow)">
								<div align="" style="margin-bottom:20px;">
									<div class="form-inline">
										<div class="form-group" style="margin-bottom:10px; position: relative;">
											<!-- Search icon positioned to the right of the input field -->
										

											<!-- Remove icon positioned to the right of the input field when isCompany is true -->
											<i class="glyphicon glyphicon-remove"
											style="position: absolute; right: 10px; top: 75%; transform: translateY(-50%); cursor: pointer; z-index: 9999;"
											ng-click="removeHead(0)"></i>
											
											<!-- Label for the input field -->
											<label for="">SELECT {{headSelected}} :</label><br/>
											
											<!-- Input field -->
											<input type="text" ng-model="newRow[0].comp_head" class="form-control input-sm" style="width: 550px; padding-right: 40px;" ng-focus="showTable = true" >
										</div>
									</div>
								</div>
								<div style="width:auto; padding-bottom:10px;width:550px;max-height:200px;overflow-y:scroll; margin-bottom:30px;" ng-show="showTable">
									<table class="table table-hover" style="font-size: 12px;width:550px;">
										<tr>
											<td><strong>ID</strong></td>
											<td><strong>Name</strong></td>
										</tr>
										<tr ng-repeat="user in usersPr | filter: newRow[0].comp_head "  
											style="cursor: pointer;" 
											ng-click="selectHead(user,lvl,0)">
											<td>{{ user.emp_code }}</td>
											<td>{{ user.emp_fname + ' ' + user.emp_mid + ' ' + user.emp_lname }}</td>
										</tr>
									</table>
								</div>
								<div class="form-group">
									<label style ="margin-right:20px;">
										<input 
											
											type="radio" 
											name="approverOption" 
											ng-model="newRow[0].both_approver" 
											ng-change="updateApproverStatus(1)" 
											value="0">
										AND
									</label>
									<label>
										<input 
											type="radio" 
											name="approverOption" 
											ng-model="newRow[0].both_approver" 
											ng-change="updateApproverStatus(0)" 
											value="1">
										OR
									</label>
								</div>
								<div align="" style="margin-bottom:20px;">
									<div class="form-inline">
										<div class="form-group" style="margin-bottom:10px; position: relative;">
											<!-- Search icon positioned to the right of the input field -->
										

											<!-- Remove icon positioned to the right of the input field when isCompany is true -->
											<i class="glyphicon glyphicon-remove"
											style="position: absolute; right: 10px; top: 75%; transform: translateY(-50%); cursor: pointer; z-index: 9999;"
											ng-click="removeHead(1)"></i>
											
											<!-- Label for the input field -->
											<label for="">SELECT ALTERNATE {{headSelected}} :</label><br/>
											
											<!-- Input field -->
											<input type="text" ng-model="newRow[0].comp_head_alt" class="form-control input-sm" style="width: 550px; padding-right: 40px;" ng-focus="showTableAlt = true" >
										</div>
									</div>
								</div>
								<div style="width:auto; padding-bottom:10px;width:550px;height:200px;overflow-y:scroll; margin-bottom:30px;" ng-show="showTableAlt">
									<table class="table table-hover" style="font-size: 12px;width:550px;">
										<tr>
											<td><strong>ID</strong></td>
											<td><strong>Name</strong></td>
										</tr>
										<tr ng-repeat="user in usersPr | filter: newRow[0].comp_head_alt "  
											style="cursor: pointer;" 
											ng-click="selectHead(user,lvl,1)">
											<td>{{ user.emp_code }}</td>
											<td>{{ user.emp_fname + ' ' + user.emp_mid + ' ' + user.emp_lname }}</td>
										</tr>
									</table>
								</div>
                        
								<div align="right"  style=width:550px;>
									<br/>
									<input ng-disabled="newRow[0].comp_head == ''" type="submit" class="btn btn-primary" value="Save" />
								</div>
							</form>
						</fieldset>
						`;

		} else if (lvl == 'departments') {
			index = $scope.companies.findIndex(x => x.id === $scope.compSelected);
			adminFactory.getAllUsersPr().then(function(result) {
				$scope.usersPr = result.data.filter(user => user.position_lvl > 8);
				
			})
			
			if(edit == 0){
				$scope.newRow.push({
					id:0,
					dept_name: $scope.companyHead,
					dept_head_id: '',
					dept_head:'',
					dept_head_id_alt: '',
					dept_head_alt:'',
					dept_id:$scope.deptId ,
					comp_id:$scope.companyId,
					both_approver: 1,		
	
				});
			}else{
				$scope.newRow.push({
					
					id:$scope.editId,
					dept_head_id: $scope.lvlHeadId,
					dept_head: $scope.lvlHead,
					dept_head_id_alt: $scope.lvlHeadIdAlt,
					dept_head_alt: $scope.lvlHeadAlt,
					both_approver: $scope.bothApprover,		
	
				});
			}

		
			
			tplCrop = `<fieldset style=width:500px;>
							<h4 style="margin-bottom:30px;"><strong>{{ companyHead }}</strong></h4>
							<form ng-submit="saveToHeadsLvl(lvl, newRow)">
								<div align="" style="margin-bottom:20px;">
									<div class="form-inline">
										<div class="form-group" style="margin-bottom:10px; position: relative;">
											<!-- Search icon positioned to the right of the input field -->
										

											<!-- Remove icon positioned to the right of the input field when isCompany is true -->
											<i class="glyphicon glyphicon-remove"
											style="position: absolute; right: 10px; top: 75%; transform: translateY(-50%); cursor: pointer; z-index: 9999;"
											ng-click="removeHead(0)"></i>
											
											<!-- Label for the input field -->
											<label for="">SELECT {{headSelected}} :</label><br/>
											
											<!-- Input field -->
											<input type="text" ng-model="newRow[0].dept_head" class="form-control input-sm" style="width: 550px; padding-right: 40px;" ng-focus="showTable = true" >
										</div>
									</div>
								</div>
								<div style="width:auto; padding-bottom:10px;width:550px;height:200px;overflow-y:scroll; margin-bottom:30px;" ng-show="showTable">
									<table class="table table-hover" style="font-size: 12px;width:550px;">
										<tr>
											<td><strong>ID</strong></td>
											<td><strong>Name</strong></td>
										</tr>
										<tr ng-repeat="user in usersPr | filter: newRow[0].dept_head "  
											style="cursor: pointer;" 
											ng-click="selectHead(user,lvl,0)">
											<td>{{ user.emp_code }}</td>
											<td>{{ user.emp_fname + ' ' + user.emp_mid + ' ' + user.emp_lname }}</td>
										</tr>
									</table>
								</div>
								<div class="form-group">
									<label style ="margin-right:20px;">
										<input 
											
											type="radio" 
											name="approverOption" 
											ng-model="newRow[0].both_approver" 
											ng-change="updateApproverStatus(1)" 
											value="0">
										AND
									</label>
									<label>
										<input 
											type="radio" 
											name="approverOption" 
											ng-model="newRow[0].both_approver" 
											ng-change="updateApproverStatus(0)" 
											value="1">
										OR
									</label>
								</div>
								<div align="" style="margin-bottom:20px;">
									<div class="form-inline">
										<div class="form-group" style="margin-bottom:10px; position: relative;">
											<!-- Search icon positioned to the right of the input field -->
										

											<!-- Remove icon positioned to the right of the input field when isCompany is true -->
											<i class="glyphicon glyphicon-remove"
											style="position: absolute; right: 10px; top: 75%; transform: translateY(-50%); cursor: pointer; z-index: 9999;"
											ng-click="removeHead(1)"></i>
											
											<!-- Label for the input field -->
											<label for="">SELECT ALTERNATE {{headSelected}} :</label><br/>
											
											<!-- Input field -->
											<input type="text" ng-model="newRow[0].dept_head_alt" class="form-control input-sm" style="width: 550px; padding-right: 40px;" ng-focus="showTableAlt = true" >
										</div>
									</div>
								</div>
								<div style="width:auto; padding-bottom:10px;width:550px;height:200px;overflow-y:scroll; margin-bottom:30px;" ng-show="showTableAlt">
									<table class="table table-hover" style="font-size: 12px;width:550px;">
										<tr>
											<td><strong>ID</strong></td>
											<td><strong>Name</strong></td>
										</tr>
										<tr ng-repeat="user in usersPr | filter: newRow[0].dept_head_alt "  
											style="cursor: pointer;" 
											ng-click="selectHead(user,lvl,1)">
											<td>{{ user.emp_code }}</td>
											<td>{{ user.emp_fname + ' ' + user.emp_mid + ' ' + user.emp_lname }}</td>
										</tr>
									</table>
								</div>
						
								<div align="right"  style=width:550px;>
									<br/>
									<input ng-disabled="newRow[0].dept_head == ''" type="submit" class="btn btn-primary" value="Save" />
								</div>
							</form>
						</fieldset>
		`;
		} else if (lvl == 'divisions') {
			index = $scope.departments.findIndex(x => x.id === $scope.deptSelected);
			adminFactory.getAllUsersPr().then(function(result) {
				$scope.usersPr = result.data.filter(user => user.position_lvl > 8);
				
			})
			
			if(edit == 0){
				$scope.newRow.push({
					id:0,
					div_name: $scope.companyHead,
					div_head_id: '',
					div_head:'',
					div_head_id_alt: '',
					div_head_alt:'',
					div_id:$scope.divId ,
					dept_id:$scope.deptId,
					both_approver: 1,	
					comp_id:$scope.companyId,	
	
				});
			}else{
				$scope.newRow.push({
					
					id:$scope.editId,
					div_head_id: $scope.lvlHeadId,
					div_head: $scope.lvlHead,
					div_head_id_alt: $scope.lvlHeadIdAlt,
					div_head_alt: $scope.lvlHeadAlt,
					both_approver: $scope.bothApprover,		
	
				});
			}
		
		
			
			tplCrop = `<fieldset style=width:500px;>
							<h4 style="margin-bottom:30px;"><strong>{{ companyHead }}</strong></h4>
							<form ng-submit="saveToHeadsLvl(lvl, newRow)">
								<div align="" style="margin-bottom:20px;">
									<div class="form-inline">
										<div class="form-group" style="margin-bottom:10px; position: relative;">
											<!-- Search icon positioned to the right of the input field -->
										

											<!-- Remove icon positioned to the right of the input field when isCompany is true -->
											<i class="glyphicon glyphicon-remove"
											style="position: absolute; right: 10px; top: 75%; transform: translateY(-50%); cursor: pointer; z-index: 9999;"
											ng-click="removeHead(0)"></i>
											
											<!-- Label for the input field -->
											<label for="">SELECT {{headSelected}} :</label><br/>
											
											<!-- Input field -->
											<input type="text" ng-model="newRow[0].div_head" class="form-control input-sm" style="width: 550px; padding-right: 40px;" ng-focus="showTable = true" >
										</div>
									</div>
								</div>
								<div style="width:auto; padding-bottom:10px;width:550px;height:200px;overflow-y:scroll; margin-bottom:30px;" ng-show="showTable">
									<table class="table table-hover" style="font-size: 12px;width:550px;">
										<tr>
											<td><strong>ID</strong></td>
											<td><strong>Name</strong></td>
										</tr>
										<tr ng-repeat="user in usersPr | filter: newRow[0].div_head "  
											style="cursor: pointer;" 
											ng-click="selectHead(user,lvl,0)">
											<td>{{ user.emp_code }}</td>
											<td>{{ user.emp_fname + ' ' + user.emp_mid + ' ' + user.emp_lname }}</td>
										</tr>
									</table>
								</div>

								<div class="form-group">
									<label style ="margin-right:20px;">
										<input 
											
											type="radio" 
											name="approverOption" 
											ng-model="newRow[0].both_approver" 
											ng-change="updateApproverStatus(1)" 
											value="0">
										AND
									</label>
									<label>
										<input 
											type="radio" 
											name="approverOption" 
											ng-model="newRow[0].both_approver" 
											ng-change="updateApproverStatus(0)" 
											value="1">
										OR
									</label>
								</div>
								<div align="" style="margin-bottom:20px;">
									<div class="form-inline">
										<div class="form-group" style="margin-bottom:10px; position: relative;">
											<!-- Search icon positioned to the right of the input field -->
										

											<!-- Remove icon positioned to the right of the input field when isCompany is true -->
											<i class="glyphicon glyphicon-remove"
											style="position: absolute; right: 10px; top: 75%; transform: translateY(-50%); cursor: pointer; z-index: 9999;"
											ng-click="removeHead(1)"></i>
											
											<!-- Label for the input field -->
											<label for="">SELECT ALTERNATE {{headSelected}} :</label><br/>
											
											<!-- Input field -->
											<input type="text" ng-model="newRow[0].div_head_alt" class="form-control input-sm" style="width: 550px; padding-right: 40px;" ng-focus="showTableAlt = true" >
										</div>
									</div>
								</div>
								<div style="width:auto; padding-bottom:10px;width:550px;height:200px;overflow-y:scroll; margin-bottom:30px;" ng-show="showTableAlt">
									<table class="table table-hover" style="font-size: 12px;width:550px;">
										<tr>
											<td><strong>ID</strong></td>
											<td><strong>Name</strong></td>
										</tr>
										<tr ng-repeat="user in usersPr | filter: newRow[0].div_head_alt "  
											style="cursor: pointer;" 
											ng-click="selectHead(user,lvl,1)">
											<td>{{ user.emp_code }}</td>
											<td>{{ user.emp_fname + ' ' + user.emp_mid + ' ' + user.emp_lname }}</td>
										</tr>
									</table>
								</div>
						
							
									
								<div align="right"  style=width:550px;>
									<br/>
									<input ng-disabled="newRow[0].div_head == ''" type="submit" class="btn btn-primary" value="Save" />
								</div>
							</form>
						</fieldset>
						`;
		} else if (lvl == 'sections') {
			index = $scope.divisions.findIndex(x => x.id === $scope.divSelected);
			adminFactory.getAllUsersPr().then(function(result) {
				$scope.usersPr = result.data.filter(user => user.position_lvl > 6);
				
			})
			
			if(edit == 0){
				$scope.newRow.push({
					id:0,
					sec_name: $scope.companyHead,
					sec_head_id: '',
					sec_head:'',
					sec_head_id_alt: '',
					sec_head_alt:'',
					sec_id:$scope.sectId ,
					div_id:$scope.divSelected,
					both_approver: 1,
					dept_id:$scope.deptId ,
					comp_id:$scope.companyId,		
	
				});
			}else{
				$scope.newRow.push({
					
					id:$scope.editId,
					sec_head_id: $scope.lvlHeadId,
					sec_head: $scope.lvlHead,
					sec_head_id_alt: $scope.lvlHeadIdAlt,
					sec_head_alt: $scope.lvlHeadAlt,
					both_approver: $scope.bothApprover,		
	
				});
			}
			
		
			
			// tplCrop = `<fieldset style=width:500px;>
			// 				<h4 style="margin-bottom:30px;"><strong>{{ companyHead }}</strong></h4>
			// 				<form ng-submit="saveToHeadsLvl(lvl, newRow)">
			// 					<div align="" style="margin-bottom:20px;">
			// 						<div class="form-inline">
			// 							<div class="form-group" style="margin-bottom:10px; position: relative;">
			// 								<!-- Search icon positioned to the right of the input field -->
										

			// 								<!-- Remove icon positioned to the right of the input field when isCompany is true -->
			// 								<i class="glyphicon glyphicon-remove"
			// 								style="position: absolute; right: 10px; top: 75%; transform: translateY(-50%); cursor: pointer; z-index: 9999;"
			// 								ng-click="removeHead(0)"></i>
											
			// 								<!-- Label for the input field -->
			// 								<label for="">SELECT {{headSelected}} :</label><br/>
											
			// 								<!-- Input field -->
			// 								<input type="text" ng-model="newRow[0].sec_head" class="form-control input-sm" style="width: 550px; padding-right: 40px;" ng-focus="showTable = true" >
			// 							</div>
			// 						</div>
			// 					</div>
			// 					<div style="width:auto; padding-bottom:10px;width:550px;height:200px;overflow-y:scroll; margin-bottom:30px;" ng-show="showTable">
			// 						<table class="table table-hover" style="font-size: 12px;width:550px;">
			// 							<tr>
			// 								<td><strong>ID</strong></td>
			// 								<td><strong>Name</strong></td>
			// 							</tr>
			// 							<tr ng-repeat="user in usersPr | filter: newRow[0].sec_head "  
			// 								style="cursor: pointer;" 
			// 								ng-click="selectHead(user,lvl,0)">
			// 								<td>{{ user.emp_code }}</td>
			// 								<td>{{ user.emp_fname + ' ' + user.emp_mid + ' ' + user.emp_lname }}</td>
			// 							</tr>
			// 						</table>
			// 					</div>
			// 					<div align="" style="margin-bottom:20px;">
			// 						<div class="form-inline">
			// 							<div class="form-group" style="margin-bottom:10px; position: relative;">
			// 								<!-- Search icon positioned to the right of the input field -->
										

			// 								<!-- Remove icon positioned to the right of the input field when isCompany is true -->
			// 								<i class="glyphicon glyphicon-remove"
			// 								style="position: absolute; right: 10px; top: 75%; transform: translateY(-50%); cursor: pointer; z-index: 9999;"
			// 								ng-click="removeHead(1)"></i>
											
			// 								<!-- Label for the input field -->
			// 								<label for="">SELECT ALTERNATE {{headSelected}} :</label><br/>
											
			// 								<!-- Input field -->
			// 								<input type="text" ng-model="newRow[0].sec_head_alt" class="form-control input-sm" style="width: 550px; padding-right: 40px;" ng-focus="showTableAlt = true" >
			// 							</div>
			// 						</div>
			// 					</div>
			// 					<div style="width:auto; padding-bottom:10px;width:550px;height:200px;overflow-y:scroll; margin-bottom:30px;" ng-show="showTableAlt">
			// 						<table class="table table-hover" style="font-size: 12px;width:550px;">
			// 							<tr>
			// 								<td><strong>ID</strong></td>
			// 								<td><strong>Name</strong></td>
			// 							</tr>
			// 							<tr ng-repeat="user in usersPr | filter: newRow[0].sec_head_alt "  
			// 								style="cursor: pointer;" 
			// 								ng-click="selectHead(user,lvl,1)">
			// 								<td>{{ user.emp_code }}</td>
			// 								<td>{{ user.emp_fname + ' ' + user.emp_mid + ' ' + user.emp_lname }}</td>
			// 							</tr>
			// 						</table>
			// 					</div>
						
			// 					<div class="form-group">
			// 						<label>
			// 							<input ng-disabled="newRow[0].sec_head_alt == ''" type="checkbox" ng-model="newRow[0].both_approver_checkbox" ng-change="updateApproverStatus()">
			// 							Head and Alternate Required for Approval
			// 						</label>
			// 					</div>
									
			// 					<div align="right"  style=width:550px;>
			// 						<br/>
			// 						<input ng-disabled="newRow[0].sec_head == ''" type="submit" class="btn btn-primary" value="Save" />
			// 					</div>
			// 				</form>
			// 			</fieldset>
			// 			`;


						tplCrop = `<fieldset style=width:500px;>
						<h4 style="margin-bottom:30px;"><strong>{{ companyHead }}</strong></h4>
						<form ng-submit="saveToHeadsLvl(lvl, newRow)">
							<div align="" style="margin-bottom:20px;">
								<div class="form-inline">
									<div class="form-group" style="margin-bottom:10px; position: relative;">
										<!-- Search icon positioned to the right of the input field -->
									

										<!-- Remove icon positioned to the right of the input field when isCompany is true -->
										<i class="glyphicon glyphicon-remove"
										style="position: absolute; right: 10px; top: 75%; transform: translateY(-50%); cursor: pointer; z-index: 9999;"
										ng-click="removeHead(0)"></i>
										
										<!-- Label for the input field -->
										<label for="">SELECT {{headSelected}} :</label><br/>
										
										<!-- Input field -->
										<input type="text" ng-model="newRow[0].sec_head" class="form-control input-sm" style="width: 550px; padding-right: 40px;" ng-focus="showTable = true" >
									</div>
								</div>
							</div>
							<div style="width:auto; padding-bottom:10px;width:550px;height:200px;overflow-y:scroll; margin-bottom:30px;" ng-show="showTable">
								<table class="table table-hover" style="font-size: 12px;width:550px;">
									<tr>
										<td><strong>ID</strong></td>
										<td><strong>Name</strong></td>
									</tr>
									<tr ng-repeat="user in usersPr | filter: newRow[0].sec_head "  
										style="cursor: pointer;" 
										ng-click="selectHead(user,lvl,0)">
										<td>{{ user.emp_code }}</td>
										<td>{{ user.emp_fname + ' ' + user.emp_mid + ' ' + user.emp_lname }}</td>
									</tr>
								</table>
							</div>

							<div class="form-group">
								<label style ="margin-right:20px;">
									<input 
										
										type="radio" 
										name="approverOption" 
										ng-model="newRow[0].both_approver" 
										ng-change="updateApproverStatus(1)" 
										value="0">
									AND
								</label>
								<label>
									<input 
										type="radio" 
										name="approverOption" 
										ng-model="newRow[0].both_approver" 
										ng-change="updateApproverStatus(0)" 
										value="1">
									OR
								</label>
							</div>
							<div align="" style="margin-bottom:20px;">
								<div class="form-inline">
									<div class="form-group" style="margin-bottom:10px; position: relative;">
										<!-- Search icon positioned to the right of the input field -->
									

										<!-- Remove icon positioned to the right of the input field when isCompany is true -->
										<i class="glyphicon glyphicon-remove"
										style="position: absolute; right: 10px; top: 75%; transform: translateY(-50%); cursor: pointer; z-index: 9999;"
										ng-click="removeHead(1)"></i>
										
										<!-- Label for the input field -->
										<label for="">SELECT ALTERNATE {{headSelected}} :</label><br/>
										
										<!-- Input field -->
										<input type="text" ng-model="newRow[0].sec_head_alt" class="form-control input-sm" style="width: 550px; padding-right: 40px;" ng-focus="showTableAlt = true" >
									</div>
								</div>
							</div>
							<div style="width:auto; padding-bottom:10px;width:550px;height:200px;overflow-y:scroll; margin-bottom:30px;" ng-show="showTableAlt">
								<table class="table table-hover" style="font-size: 12px;width:550px;">
									<tr>
										<td><strong>ID</strong></td>
										<td><strong>Name</strong></td>
									</tr>
									<tr ng-repeat="user in usersPr | filter: newRow[0].sec_head_alt "  
										style="cursor: pointer;" 
										ng-click="selectHead(user,lvl,1)">
										<td>{{ user.emp_code }}</td>
										<td>{{ user.emp_fname + ' ' + user.emp_mid + ' ' + user.emp_lname }}</td>
									</tr>
								</table>
							</div>
					
						
								
							<div align="right"  style=width:550px;>
								<br/>
								<input ng-disabled="newRow[0].sec_head == ''" type="submit" class="btn btn-primary" value="Save" />
							</div>
						</form>
					</fieldset>
					`;
		}

		var template = angular.element(tplCrop);
		var linkFn = $compile(template);
		var html = linkFn($scope);

		bootbox.dialog({
			message: html,
			className: 'small-bootbox' 
		});
	}

	$scope.saveToHeadsLvl = function(lvl, newRow) {

		
		adminFactory.saveToHeads(lvl, newRow[0]).then(function(result) {
			console.log(result);
			if (result.data.message == 'success') {
				bootbox.hideAll();
				Notification.show("Successfully Saved!");
				$scope.init();
			} else {
				Notification.show("Something went wrong");
			}
		})
	}




	//end code

	$scope.addRow = function(lvl) {
		$scope.lvl = lvl;
		$scope.newRow = [];
		var tplCrop = "";
		if (lvl == 'company') {
			$scope.newRow.push({
				id: 0,
				comp_name: '',
				comp_address: ''
			});
			tplCrop = `<fieldset>
							<h5><strong>New Company Name</strong></h5>
							<form ng-submit="saveRow(lvl, newRow)">
								<input type="text" class="form-control input-sm" ng-model="newRow[0].comp_name" oninput="this.value = this.value.toUpperCase()" required/>
								<h5><strong>Company Address</strong></h5>
								<input type="text" class="form-control input-sm" ng-model="newRow[0].comp_address" oninput="this.value = this.value.toUpperCase()" required/>
								<div align="right">
									<br/>
									<input type="submit" class="btn btn-primary" value="Save" />
								</div>
							</form>
						</fieldset>`;
		} else if (lvl == 'departments') {
			index = $scope.companies.findIndex(x => x.id === $scope.compSelected);
			$scope.newRow.push({
				id: 0,
				d_name: '',
				comp_id: $scope.compSelected
			});
			tplCrop = `<fieldset>
							<h4><strong>` + $scope.companies[index].comp_name + `</strong></h4>
							<h5><strong>New Department Name</strong></h5>
							<form ng-submit="saveRow(lvl, newRow)">
								<input type="text" class="form-control input-sm" ng-model="newRow[0].d_name" oninput="this.value = this.value.toUpperCase()" required/>
								<div align="right">
									<br/>
									<input type="submit" class="btn btn-primary" value="Save" />
								</div>
							</form>
						</fieldset>`;
		} else if (lvl == 'divisions') {
			index = $scope.departments.findIndex(x => x.id === $scope.deptSelected);
			$scope.newRow.push({
				id: 0,
				di_name: '',
				comp_id: $scope.compSelected,
				dept_id: $scope.deptSelected
			});
			tplCrop = `<fieldset>
							<h4><strong>` + $scope.departments[index].d_name + ` DEPARTMENT</strong></h4>
							<h5><strong>New Division Name</strong></h5>
							<form ng-submit="saveRow(lvl, newRow)">
								<input type="text" class="form-control input-sm" ng-model="newRow[0].di_name" oninput="this.value = this.value.toUpperCase()" required/>
								<div align="right">
									<br/>
									<input type="submit" class="btn btn-primary" value="Save" />
								</div>
							</form>
						</fieldset>`;
		} else if (lvl == 'sections') {
			index = $scope.divisions.findIndex(x => x.id === $scope.divSelected);
			$scope.newRow.push({
				id: 0,
				sect_name: '',
				comp_id: $scope.compSelected,
				dept_id: $scope.deptSelected,
				div_id: $scope.divSelected
			});
			tplCrop = `<fieldset>
							<h4><strong>` + $scope.divisions[index].di_name + ` DIVISION</strong></h4>
							<h5><strong>New Section Name</strong></h5>
							<form ng-submit="saveRow(lvl, newRow)">
								<input type="text" class="form-control input-sm" ng-model="newRow[0].sect_name" oninput="this.value = this.value.toUpperCase()" required/>
								<div align="right">
									<br/>
									<input type="submit" class="btn btn-primary" value="Save" />
								</div>
							</form>
						</fieldset>`;
		}

		var template = angular.element(tplCrop);
		var linkFn = $compile(template);
		var html = linkFn($scope);

		bootbox.dialog({
			message: html
		});
	}

	$scope.saveRow = function(lvl, newRow) {
		console.log(newRow);
		newRow = newRow[0];
		console.log(lvl, newRow);
		adminFactory.saveRowLevelTO(lvl, newRow).then(function(result) {
			console.log(result);
			if (result.data.message == 'success') {
				bootbox.hideAll();
				Notification.show("Successfully Saved!");
				if (lvl == 'company') {
					$scope.company = [];
					$scope.init();
					/*adminFactory.getCompanies().then(function(result){
						$scope.companies = result.data;
						$timeout(function() { 
							accordionScript();
						}, 2000);
						
					})*/
				} else if (lvl == 'departments') {
					$scope.departments = [];
					$scope.getDepartments(newRow['comp_id'], 0);
				} else if (lvl == 'divisions') {
					$scope.divisions = [];
					$scope.getDepartments(newRow['dept_id'], 0);
				} else {
					$scope.sections = [];
					$scope.getDepartments(newRow['dept_id'], 0);
				}
			} else {
				Notification.show("Something went wrong");
			}
		})
	}

	/*$scope.delete = function(lvl, id){
		bootbox.confirm("Are you sure you want to delete?", function(ans){
			if(ans){
				adminFactory.deleteLevel(lvl, id).then(function(result){
					console.log(result);
					Notification.show("Successfully deleted!");
				})
			}else{

			}
		})
	}*/
	$scope.deletePos = function(index) {
		$scope.positions.splice(index, 1);
	}
	$scope.deleteRow = function(lvl, id) {
		console.log(lvl, id);
		adminFactory.getEmpInPosition(id).then(function(result) {
			x = 0;
			names = "";
			while (result.data.length > x) {
				names = result.data[x].emp_name + ' <br/>' + names;
				x++;
			}
			if (result.data.length > 0) {
				var tplCrop = `Are you sure you want to delete this row? <br/><br/>
						  ` + names + `<br/> Employee(s) above will be affected, kindly change the Position Title of Employees in Admin->User Management.`;
			} else {
				var tplCrop = "Are you sure you want to delete this row? <br/> No assigned employees in this Position Title, safe to delete.";
			}

			bootbox.confirm(tplCrop, function(result) {
				if (result) {
					console.log(lvl, id);
					if (lvl == 'company') {
						index = $scope.companies.findIndex(x => x.id === id);
						console.log(index);
						$scope.companies.splice(index, 1);
					} else if (lvl == 'departments') {
						index = $scope.departments.findIndex(x => x.id === id);
						console.log(index);
						$scope.departments.splice(index, 1);
					} else if (lvl == 'divisions') {
						index = $scope.divisions.findIndex(x => x.id === id);
						console.log(index);
						$scope.divisions.splice(index, 1);
					} else if (lvl == 'sections') {
						index = $scope.sections.findIndex(x => x.id === id);
						console.log(index);
						$scope.sections.splice(index, 1);
					} else if (lvl == 'positions') {
						index = $scope.positions.findIndex(x => x.id === id);
						console.log(index);
						$scope.positions.splice(index, 1);
					}
					adminFactory.deleteLevel(lvl, id).then(function(result) {
						console.log(result);
						Notification.show("Successfully deleted!");
					})
				}
			})
		})

	}

	$scope.saveTable = function() {
		adminFactory.saveTO($scope.companies, $scope.departments, $scope.divisions, $scope.sections).then(function(result) {
			console.log(result);
			if (result.data.message == 'success') {
				Notification.show("Successfully saved!");
			} else {
				Notification.show("Something went wrong");
			}
		})
	}

	function accordionScript() {
		var acc = document.getElementsByClassName("accordion");
		var i;

		// Open the first accordion
		var firstAccordion = acc[0];
		var firstPanel = firstAccordion.nextElementSibling;
		firstAccordion.classList.add("active");
		firstPanel.style.maxHeight = firstPanel.scrollHeight + "px";

		// Add onclick listener to every accordion element
		for (i = 0; i < acc.length; i++) {
			acc[i].onclick = function() {
				// For toggling purposes detect if the clicked section is already "active"
				var isActive = this.classList.contains("active");

				// Close all accordions
				var allAccordions = document.getElementsByClassName("accordion");
				for (j = 0; j < allAccordions.length; j++) {
					// Remove active class from section header
					allAccordions[j].classList.remove("active");

					// Remove the max-height class from the panel to close it
					var panel = allAccordions[j].nextElementSibling;
					var maxHeightValue = getStyle(panel, "maxHeight");

					if (maxHeightValue !== "0px") {
						panel.style.maxHeight = null;
					}
				}

				// Toggle the clicked section using a ternary operator
				isActive ? this.classList.remove("active") : this.classList.add("active");

				// Toggle the panel element
				var panel = this.nextElementSibling;
				var maxHeightValue = getStyle(panel, "maxHeight");

				if (maxHeightValue !== "0px") {
					panel.style.maxHeight = null;
				} else {
					panel.style.maxHeight = panel.scrollHeight + "px";
				}
			};
		}

		// Cross-browser way to get the computed height of a certain element. Credit to @CMS on StackOverflow (http://stackoverflow.com/a/2531934/7926565)
		function getStyle(el, styleProp) {
			var value, defaultView = (el.ownerDocument || document).defaultView;
			// W3C standard way:
			if (defaultView && defaultView.getComputedStyle) {
				// sanitize property name to css notation
				// (hypen separated words eg. font-Size)
				styleProp = styleProp.replace(/([A-Z])/g, "-$1").toLowerCase();
				return defaultView.getComputedStyle(el, null).getPropertyValue(styleProp);
			} else if (el.currentStyle) { // IE
				// sanitize property name to camelCase
				styleProp = styleProp.replace(/\-(\w)/g, function(str, letter) {
					return letter.toUpperCase();
				});
				value = el.currentStyle[styleProp];
				// convert other units to pixels on IE
				if (/^\d+(em|pt|%|ex)?$/i.test(value)) {
					return (function(value) {
						var oldLeft = el.style.left,
							oldRsLeft = el.runtimeStyle.left;
						el.runtimeStyle.left = el.currentStyle.left;
						el.style.left = value || 0;
						value = el.style.pixelLeft + "px";
						el.style.left = oldLeft;
						el.runtimeStyle.left = oldRsLeft;
						return value;
					})(value);
				}
				return value;
			}
		}
	}

})

app.controller('unblockController', function($scope, $compile, adminFactory, authService, $rootScope) {
	$scope.aotBlocked = [];
	$scope.cwsBlocked = [];
	$scope.loaBlocked = [];
	$scope.otBlocked = [];
	$scope.obBlocked = [];

	$scope.appSelection = [];
	$scope.listSelection = [];
	$scope.appType = "CWS";
	$scope.emp_name = "";

	$scope.dept = "";
	$scope.searchData = {
		fdate: new Date(moment().format("YYYY-MM-DD")),
		tdate: new Date(moment().format("YYYY-MM-DD")),
		isBlocked: "Y",
		appType: "CWS",
		emp_name: ""
	}

	init();

	function init() {
		/*adminFactory.getDepartment(authService.authentication.rtable, authService.authentication.rno).then(function(result) {
			var myDeprt = result.data;
			$scope.dept = myDeprt.replace('"', '');
			console.log($scope.dept);
		})*/
	}

	$scope.toggleSelection2 = function toggleSelection2(selectionName, listSelection) {

		idx = listSelection.indexOf(selectionName);

		if (idx > -1) {
			listSelection.splice(idx, 1);
		} else {
			listSelection.push(selectionName);
		}
		$scope.appSelection = listSelection;
		$scope.listSelection = listSelection;
		console.log(listSelection);

	};

	$scope.getBlocked = function(searchData) {
		$scope.listSelection = [];
		console.log(searchData);

		x = 0;
        appType = searchData.appType;
		if (appType == 'AOT') {
			$scope.aotBlocked = [];
			adminFactory.getApplications(searchData).then(function(result) {
				console.log(result.data);
				$scope.aotBlocked = result.data;
				console.log($scope.aotBlocked);
				console.log(x);
				while ($scope.aotBlocked.length > x) {
					$scope.aotBlocked[x].ot_act_ftime = new Date($scope.aotBlocked[x].ot_act_fdate + 'T' + $scope.aotBlocked[x].ot_act_ftime);
					$scope.aotBlocked[x].ot_act_ttime = new Date($scope.aotBlocked[x].ot_act_tdate + 'T' + $scope.aotBlocked[x].ot_act_ttime);
					$scope.aotBlocked[x].ot_act_fdate = new Date(moment($scope.aotBlocked[x].ot_act_fdate).format("YYYY-MM-DD"));
					$scope.aotBlocked[x].ot_act_tdate = new Date(moment($scope.aotBlocked[x].ot_act_tdate).format("YYYY-MM-DD"));
					x++;
				}
				console.log($scope.aotBlocked);
			})
		} else if (appType == 'CWS') {
			adminFactory.getApplications(searchData).then(function(result) {
				console.log(result);
				$scope.cwsBlocked = result.data;
				while ($scope.cwsBlocked.length > x) {
					$scope.cwsBlocked[x].cws_eff_from = new Date(moment($scope.cwsBlocked[x].cws_eff_from).format("YYYY-MM-DD"));
					$scope.cwsBlocked[x].cws_eff_to = new Date(moment($scope.cwsBlocked[x].cws_eff_to).format("YYYY-MM-DD"));
					x++;
				}
			})
		} else if (appType == 'LOA') {
			adminFactory.getApplications(searchData).then(function(result) {
				console.log(result);
				$scope.loaBlocked = result.data;
				while ($scope.loaBlocked.length > x) {
					$scope.loaBlocked[x].lv_fdate = new Date(moment($scope.loaBlocked[x].lv_fdate).format("YYYY-MM-DD"));
					$scope.loaBlocked[x].lv_tdate = new Date(moment($scope.loaBlocked[x].lv_tdate).format("YYYY-MM-DD"));
					x++;
				}
			})
		} else if (appType == 'OT') {
			adminFactory.getApplications(searchData).then(function(result) {
				console.log(result);
				$scope.otBlocked = result.data;
				while ($scope.otBlocked.length > x) {
					$scope.otBlocked[x].ot_ftime = new Date($scope.otBlocked[x].ot_fdate + 'T' + $scope.otBlocked[x].ot_ftime);
					$scope.otBlocked[x].ot_ttime = new Date($scope.otBlocked[x].ot_tdate + 'T' + $scope.otBlocked[x].ot_ttime);
					$scope.otBlocked[x].ot_fdate = new Date(moment($scope.otBlocked[x].ot_fdate).format("YYYY-MM-DD"));
					$scope.otBlocked[x].ot_tdate = new Date(moment($scope.otBlocked[x].ot_tdate).format("YYYY-MM-DD"));
					x++;
				}
			})
		} else if (appType == 'OB') {
			adminFactory.getApplications(searchData).then(function(result) {
				console.log(result);
				$scope.obBlocked = result.data;
				while ($scope.obBlocked.length > x) {
					$scope.obBlocked[x].ob_from_time = new Date($scope.obBlocked[x].ob_from_date + 'T' + $scope.obBlocked[x].ob_from_time);
					$scope.obBlocked[x].ob_to_time = new Date($scope.obBlocked[x].ob_to_date + 'T' + $scope.obBlocked[x].ob_to_time);
					$scope.obBlocked[x].ob_from_date = new Date(moment($scope.obBlocked[x].ob_from_date).format("YYYY-MM-DD"));
					$scope.obBlocked[x].ob_to_date = new Date(moment($scope.obBlocked[x].ob_to_date).format("YYYY-MM-DD"));
					x++;
				}
			})
		}

	}

	$scope.proceedSubmission = function(otApps, approver, names) {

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
						console.log(otApps[y]);
						$scope.otFiles.push({
							'ot_id': otApps[y]['ot_id'],
							'ot_emp_name': otApps[y]['ot_emp_name'],
							'ot_act_fdate': moment(otApps[y]['ot_act_fdate']).format("YYYY-MM-DD"),
							'ot_act_ftime': moment(otApps[y]['ot_act_ftime']).format("HH:mm"),
							'ot_act_tdate': moment(otApps[y]['ot_act_tdate']).format("YYYY-MM-DD"),
							'ot_act_ttime': moment(otApps[y]['ot_act_ttime']).format("HH:mm"),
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
				$scope.listSelection = [];
				$scope.otFiles = [];
				$scope.aotBlocked = [];
			})
		})


	}

	$scope.unblockAndSubmit = function(datas) {
		//console.log(datas, $scope.searchData.appType, $scope.listSelection);
		if ($scope.searchData.appType == 'AOT') {
			y = 0;
			apps = [];
			while($scope.listSelection.length > y){
				index = $scope.aotBlocked.findIndex(x => x.ot_id === $scope.listSelection[y]);
				if(index >= 0){
					$scope.aotBlocked[index].ot_status = "S";
					apps.push($scope.aotBlocked[index]);
				}
				y++;
			}
			console.log(apps, "S");
			adminFactory.OTSubmitPayroll(apps, "S").then(function(result1){
	          console.log(result1);
	          $scope.listSelection = [];
	          $scope.getBlocked($scope.searchData);
	          bootbox.alert("Successfully unblocked!");
			})
		} else if ($scope.searchData.appType == 'OT') {
			y = 0;
			apps = [];
			while($scope.listSelection.length > y){
				index = $scope.otBlocked.findIndex(x => x.ot_id === $scope.listSelection[y]);
				if(index >= 0){
					$scope.otBlocked[index].ot_status = "X";
					apps.push($scope.otBlocked[index]);
				}
				y++;
			}
			adminFactory.actionOT(apps, [], authService.authentication.userAccount, 'ADMINISTRATOR', $scope.dept).then(function(result) {
				bootbox.alert("Successfully unblocked!");
				$scope.listSelection = [];
				$scope.getBlocked($scope.searchData);
			})
		} else if ($scope.searchData.appType == 'OB') {
			y = 0;
			apps = [];
			while($scope.listSelection.length > y){
				index = $scope.obBlocked.findIndex(x => x.ob_id === $scope.listSelection[y]);
				console.log(index);
				if(index >= 0){
					$scope.obBlocked[index].ob_status = "X";
					apps.push($scope.obBlocked[index]);
				}
				y++;
			}
			console.log(apps);
			adminFactory.actionOB(apps, [], authService.authentication.userAccount, 'ADMINISTRATOR', $scope.dept).then(function(result) {
				console.log(result);
				bootbox.alert("Successfully unblocked!");
				$scope.listSelection = [];
				$scope.getBlocked($scope.searchData);
			})
		} else if ($scope.searchData.appType == 'CWS') {
			y = 0;
			while($scope.listSelection.length > y){
				index = $scope.cwsBlocked.findIndex(x => x.id === $scope.listSelection[y]);
				remarks = $scope.cwsBlocked[index].cws_remarks;
				console.log($scope.listSelection[y], "X", remarks, authService.authentication.userAccount, 'ADMINISTRATOR', $scope.dept);

				adminFactory.actionCWS($scope.listSelection[y], "X", remarks, authService.authentication.userAccount, 'ADMINISTRATOR', $scope.dept).then(function(results) {
			        console.log(results);
			        bootbox.alert("Successfully unblocked!");
			        $scope.listSelection = [];
			        $scope.getBlocked($scope.searchData);
			    })
			    y++;
			}
		}else if($scope.searchData.appType == 'LOA'){
			y = 0;
			while($scope.listSelection.length > y){
				index = $scope.loaBlocked.findIndex(x => x.lv_id === $scope.listSelection[y]);
				remarks = $scope.loaBlocked[index].lv_remarks;
				lv_days = $scope.loaBlocked[index].lv_days;
				lv_type = $scope.loaBlocked[index].lv_type;
				lv_emp_code = $scope.loaBlocked[index].lv_emp_code;
				lv_reason = $scope.loaBlocked[index].lv_reason;
				lv_status = $scope.loaBlocked[index].lv_status;
				id = $scope.listSelection[y];
				adminFactory.getLeaveDetails($scope.listSelection[y]).then(function(result){
					det = [];
					x = 0;
					while(result.data.length > x){
						det.push({pay: result.data[x].lv_pay, status:  'X'});
						x++;
					}
					console.log(id, lv_days, lv_type, lv_status, remarks, authService.authentication.userAccount, 'ADMINISTRATOR', $scope.dept, lv_emp_code, det, lv_reason);
					adminFactory.approveApplication(id, lv_days, lv_type, lv_status, remarks, authService.authentication.userAccount, 'ADMINISTRATOR', $scope.dept, lv_emp_code, det, lv_reason).then(function(results) {
		             	console.log(results);
		             	// bootbox.alert("Successfully unblocked!");
		             	bootbox.alert(results.data);
		             	$scope.listSelection = [];
		              	$scope.getBlocked($scope.searchData);
		            });

				})
				y++;
			}
			
		}

	}
		

})

app.controller('pmesAnnouncementController', function($scope, $rootScope, adminFactory, $http, authService) {

	$scope.announceList = [];

	init();

	function init() {
		adminFactory.getPMESAnnouncements("ALL").then(function(result) {
			$scope.announceList = result.data;
		})
		$scope.announcementDetails = {
			id: 0,
			title: "",
			description: "",
			eval_period_from: new Date(moment().format("YYYY-MM-DD")),
			eval_period_to: new Date(moment().format("YYYY-MM-DD")),
			post_date_from: new Date(moment().format("YYYY-MM-DD")),
			post_date_to: new Date(moment().format("YYYY-MM-DD")),
			encoded_by: authService.authentication.userAccount,
			requested_by: "",
			approved_by: ""
		};
	}

	$scope.displayDetails = function(id) {
		adminFactory.getPMESAnnouncementDetails(id).then(function(result) {
			$scope.announcementDetails = result.data[0];
			$scope.announcementDetails.eval_period_from = convertDate($scope.announcementDetails.eval_period_from);
			$scope.announcementDetails.eval_period_to = convertDate($scope.announcementDetails.eval_period_to);
			$scope.announcementDetails.post_date_from = convertDate($scope.announcementDetails.post_date_from);
			$scope.announcementDetails.post_date_to = convertDate($scope.announcementDetails.post_date_to);
			console.log(result.data);
		})
	}

	function convertDate(date) {
		date = new Date(moment(date).format("YYYY-MM-DD"));
		return date;
	}

	$scope.addAnnouncement = function() {
		$scope.announcementDetails = {
			id: 0,
			title: "",
			description: "",
			eval_period_from: new Date(moment().format("YYYY-MM-DD")),
			eval_period_to: new Date(moment().format("YYYY-MM-DD")),
			post_date_from: new Date(moment().format("YYYY-MM-DD")),
			post_date_to: new Date(moment().format("YYYY-MM-DD")),
			encoded_by: authService.authentication.userAccount,
			requested_by: "",
			approved_by: ""
		};
	}

	$scope.saveAnnouncement = function() {
		console.log($scope.announcementDetails);
		adminFactory.savePMESAnnouncement($scope.announcementDetails).then(function(result) {
			console.log(result);
			if (result.data.message == "success") {
				bootbox.alert("Successfully saved!");
			} else {
				bootbox.alert("Something went wrong. " + result.data.message);
			}
			adminFactory.getPMESAnnouncements("ALL").then(function(result2) {
				$scope.announceList = result2.data;
			})
		})
	}
})


app.controller('manualDTRUploadController', function($scope, $rootScope, adminFactory, $http, authService, $location){
	$scope.dtrLogs = [];
	init();

	function init(){

	}

	$scope.isActive = function(viewLocation) {
	    return viewLocation == $location.path();
	};

	$scope.SelectFile = function (file) {
        $scope.SelectedFile = file;
    };
    
    $scope.Upload = function () {

        var regex = /^([a-zA-Z0-9\s_\\.\()-:])+(.xls|.xlsx)$/;
        if (regex.test($scope.SelectedFile.name.toLowerCase())) {
            if (typeof (FileReader) != "undefined") {
                var reader = new FileReader();
                //For Browsers other than IE.
                if (reader.readAsBinaryString) {
                    reader.onload = function (e) {
                        $scope.ProcessExcel(e.target.result);
                    };
                    reader.readAsBinaryString($scope.SelectedFile);
                } else {
                    //For IE Browser.
                    reader.onload = function (e) {
                        var data = "";
                        var bytes = new Uint8Array(e.target.result);
                        for (var i = 0; i < bytes.byteLength; i++) {
                            data += String.fromCharCode(bytes[i]);
                        }
                        $scope.ProcessExcel(data);
                    };
                    reader.readAsArrayBuffer($scope.SelectedFile);
                }
            } else {
                $window.alert("This browser does not support HTML5.");
            }
        } else {
            $window.alert("Please upload a valid Excel file.");
        }
    };

    $scope.ProcessExcel = function (data) {
        //Read the Excel File data.
        var workbook = XLSX.read(data, {
            type: 'binary'
        });
        
        //Fetch the name of First Sheet.
        var firstSheet = workbook.SheetNames[0];

        //Read all rows from First Sheet into an JSON array.
        var excelRows = XLSX.utils.sheet_to_row_object_array(workbook.Sheets[firstSheet]);

        for (var i = excelRows.length - 1; i >= 0; i--) {
        	excelRows[i].emp_name = excelRows[i].emp_name.toUpperCase();
        	date = excelRows[i].date;
        	time = excelRows[i].time;
        	excelRows[i].date = new Date(moment(date).format("YYYY-MM-DD"));
        	excelRows[i].time = new Date(moment(date + ' ' + time).format("YYYY-MM-DD HH:mm:ss"));

        	// console.log(excelRows[i]);
        }
        $scope.logs =  excelRows.length;
        // console.log($scope.logs);

        // console.log(excelRow);
        //Display the data from Excel file in Table.
        $scope.$apply(function () {
            // $scope.dtrLogs = excelRows;
            //$scope.dtrLogs = excelRows;
            

            // var Logs = $scope.dtrLogs;
			
			var Logs = excelRows;
			Logs.splice(0, 1);
			$scope.dtrLogs = Logs;
            $scope.IsVisible = true;
			// console.log($scope.dtrLogs);
        });
    };



    //uploadDTR
	$scope.uploadDTR = function(){
		$isValid = true;

		for (var i = $scope.dtrLogs.length - 1; i >= 0; i--) {
			// console.log($scope.dtrLogs[i]);
			if(!$scope.dtrLogs[i].emp_code || !$scope.dtrLogs[i].emp_name || !$scope.dtrLogs[i].date || !$scope.dtrLogs[i].time || !$scope.dtrLogs[i].time || !$scope.dtrLogs[i].identifierCodeForDB){
				// console.log(false);
				$isValid = false;
			}
		}
		if($isValid){
			bootbox.confirm("Are you sure you want to Upload the DTR? Action cannot be undone.", function(answer){
				if(answer){
					adminFactory.uploadDTR($scope.dtrLogs).then(function(result){
						// console.log(result);
						bootbox.alert(result.data.message);
					})
				}
			})
		}else{
			bootbox.alert("Invalid data, please complete the details");
		}
		

	}	
})

app.controller('manualCWSuploadController', function($scope, $rootScope, adminFactory, $http, authService, $location){
	$scope.cwsLogs = [];
	init();

	function init(){

	}

	$scope.isActive = function(viewLocation) {
	    return viewLocation == $location.path();
	};

	$scope.SelectFile = function (file) {
        $scope.SelectedFile = file;
    };
    
    $scope.UploadCWS = function () {

        var regex = /^([a-zA-Z0-9\s_\\.\()-:])+(.xls|.xlsx)$/;
        if (regex.test($scope.SelectedFile.name.toLowerCase())) {
            if (typeof (FileReader) != "undefined") {
                var reader = new FileReader();
                //For Browsers other than IE.
                if (reader.readAsBinaryString) {
                    reader.onload = function (e) {
                        $scope.ProcessExcel(e.target.result);
                    };
                    reader.readAsBinaryString($scope.SelectedFile);
                } else {
                    //For IE Browser.
                    reader.onload = function (e) {
                        var data = "";
                        var bytes = new Uint8Array(e.target.result);
                        for (var i = 0; i < bytes.byteLength; i++) {
                            data += String.fromCharCode(bytes[i]);
                        }
                        $scope.ProcessExcel(data);
                    };
                    reader.readAsArrayBuffer($scope.SelectedFile);
                }
            } else {
                $window.alert("This browser does not support HTML5.");
            }
        } else {
            $window.alert("Please upload a valid Excel file.");
        }
    };

    $scope.ProcessExcel = function (data) {
        //Read the Excel File data.
        var workbook = XLSX.read(data, {
            type: 'binary'
        });
        
        //Fetch the name of First Sheet.
        var firstSheet = workbook.SheetNames[0];

        //Read all rows from First Sheet into an JSON array.
        var excelRows = XLSX.utils.sheet_to_row_object_array(workbook.Sheets[firstSheet]);

        for (var i = excelRows.length - 1; i >= 0; i--) {
        	excelRows[i].emp_name = excelRows[i].emp_name.toUpperCase();
        	date_in = excelRows[i].date_in;
        	time_in = excelRows[i].time_in;
        	excelRows[i].date_in = new Date(moment(date_in).format("YYYY-MM-DD"));
        	excelRows[i].time_in = new Date(moment(date_in + ' ' + time_in).format("YYYY-MM-DD HH:mm:ss"));

        	date_out = excelRows[i].date_out;
        	time_out = excelRows[i].time_out;
        	excelRows[i].date_out = new Date(moment(date_out).format("YYYY-MM-DD"));
        	excelRows[i].time_out = new Date(moment(date_out + ' ' + time_out).format("YYYY-MM-DD HH:mm:ss"));

        }
        $scope.logs =  excelRows.length;
             
        //Display the data from Excel file in Table.
        $scope.$apply(function () {
           	var Logs = excelRows;
			Logs.splice(0, 1);
			$scope.cwsLogs = Logs;
            $scope.IsVisible = true;
		
        });

    };

    //uploadCWS
	$scope.uploadCWS = function(){
		$isValid = true;

		for (var i = $scope.cwsLogs.length - 1; i >= 0; i--) {
			// console.log($scope.dtrLogs[i]);
			if(!$scope.cwsLogs[i].emp_code || !$scope.cwsLogs[i].date_in || !$scope.cwsLogs[i].time_in || !$scope.cwsLogs[i].date_out || !$scope.cwsLogs[i].time_out || !$scope.cwsLogs[i].day || !$scope.cwsLogs[i].day_type){
				// console.log(false);
				$isValid = false;
			}
		}
		if($isValid){
			bootbox.confirm("Are you sure you want to Upload the CWS? Action cannot be undone.", function(answer){
				if(answer){
					adminFactory.uploadCWS($scope.cwsLogs).then(function(result){
						// console.log(result);
						bootbox.alert(result.data.message);
					})
				}
			})
		}else{
			bootbox.alert("Invalid data, please complete the details");
		}
	}	
})

app.controller('cancellationController', function($scope, $rootScope, adminFactory, $http, authService, $location){
	$scope.cancellationResult = [];
	$scope.searchData = {
		emp_name : "",
		app_type : "",
		date_from : new Date(moment().format()),
		date_to : new Date(moment().format())
	};
	init();

	function init(){

	}

	//getAppCancellation
	$scope.getAppCancellation = function(searchData){
		$scope.cancellationResult = [];
		adminFactory.getAppCancellation(searchData).then(function(result){
			console.log(result.data);
			$scope.cancellationResult = result.data;
		})
	}


	//updateCancllationStatus
	$scope.updateCancllationStatus = function(cancellationResult){
		
		bootbox.confirm("Are you sure you want to Cancel this Application? Action cannot be undone. \nREMINDER: REMEMBER TO ADVISE PAYROLL OF THIS CHANGE.", function(answer){
			if(answer){
				adminFactory.updateCancllationStatus(cancellationResult).then(function(result){
					console.log(result);
					bootbox.alert("Updated Successfully!", function(){ 
						//getAllCancellation
						adminFactory.getAppCancellation($scope.searchData).then(function(result1){
						 	$scope.cancellationResult = result1.data;
						})		
					});
				})	
			}
		})

	}

	
})

app.controller('manualOTuploadController', function($scope, $rootScope, adminFactory, $http, authService, $location){
	$scope.employees = [];
	
	init();

	function init(){
	}

	
	$scope.removeEmployee = function(index) {
		$scope.employees.splice(index, 1);
		$scope.empLength = $scope.employees.length;
	}

	$scope.insert = function() {
	    $scope.employees.push({
	      name: "",
	      code: "",
	      fdate: "",
	      ftime: "",
	      tdate: "",
	      ttime: "",
	      purpose: "",
	      approver: "",
	      approver_name: "",
	      dept_des: "",
	      dept_code: "",
	      div_code: ""

	    });
	    $scope.empLength = $scope.employees.length;
 	}

 	$scope.getEmpDetails = function(code, index){
		
		adminFactory.getEmpDetails(code).then(function(result){
			console.log(result.data[0]);
			$scope.employees[index].name = result.data[0].emp_name;
			$scope.employees[index].approver = result.data[0].re_id_2;
			$scope.employees[index].approver_name = result.data[0].re_direct_2;
		})		
	}

	$scope.saveOT = function(employees){
		// console.log(employees);
		$isValid = true;

		for (var i = $scope.employees.length - 1; i >= 0; i--) {
			// console.log($scope.dtrLogs[i]);
			if(!$scope.employees[i].code || !$scope.employees[i].name || !$scope.employees[i].fdate || !$scope.employees[i].ftime || !$scope.employees[i].tdate || !$scope.employees[i].ttime || !$scope.employees[i].purpose || !$scope.employees[i].approver_name){
				// console.log(false);
				$isValid = false;
			}
		}
		if($isValid){
			bootbox.confirm("Are you sure you want to Upload the OT? Action cannot be undone.", function(answer){
				if(answer){
					adminFactory.saveOT($scope.employees).then(function(result){
						console.log(result.data);
						bootbox.alert(result.data.message);
						$scope.employees = [];
					})
				}
			})
		}else{
			bootbox.alert("Invalid data, please complete the details");
		}
	}

})

app.controller('manualOBuploadController', function($scope, $rootScope, adminFactory, $http, authService, $location){
	$scope.employees = [];
	
	init();

	function init(){
	}


	$scope.removeEmployee = function(index) {
		$scope.employees.splice(index, 1);
		$scope.empLength = $scope.employees.length;
	}

	$scope.insert = function() {
	    $scope.employees.push({
	      name: "",
	      code: "",
	      fdate: "",
	      ftime: "",
	      tdate: "",
	      ttime: "",
	      destination: "",
	      purpose: "",
	      approver: "",
	      approver_name: "",
	      dept_des: "",
	      dept_code: "",
	      div_code: ""

	    });
	    $scope.empLength = $scope.employees.length;
 	}

	$scope.getEmpDetails = function(code, index){
		
		adminFactory.getEmpDetails(code).then(function(result){
			console.log(result.data[0].dept_des, result.data[0].dept_code);
			$scope.employees[index].name = result.data[0].emp_name;
			$scope.employees[index].approver = result.data[0].re_id_3;
			$scope.employees[index].approver_name = result.data[0].re_direct_3;

			$scope.employees[index].dept_des = result.data[0].dept_des;
			$scope.employees[index].dept_code = result.data[0].dept_code;
			$scope.employees[index].div_code = result.data[0].div_code;
		})	
	}

	$scope.saveOB = function(){
		
		$isValid = true;

		for (var i = $scope.employees.length - 1; i >= 0; i--) {
			// console.log($scope.dtrLogs[i]);
			if(!$scope.employees[i].code || !$scope.employees[i].name || !$scope.employees[i].fdate || !$scope.employees[i].ftime || !$scope.employees[i].tdate || !$scope.employees[i].ttime || !$scope.employees[i].destination || !$scope.employees[i].purpose || !$scope.employees[i].approver_name){
				// console.log(false);
				$isValid = false;
			}
		}
		if($isValid){
			bootbox.confirm("Are you sure you want to Upload the OB? Action cannot be undone.", function(answer){
				if(answer){
					adminFactory.saveOB($scope.employees).then(function(result){
						console.log(result.data);
						bootbox.alert(result.data.message);
						$scope.employees = [];
					})
				}
			})
		}else{
			bootbox.alert("Invalid data, please complete the details");
		}
		
	}



})
app.controller('manualLeaveuploadController', function($scope, $rootScope, adminFactory, $http, authService, $location){
	init();
	$scope.leave_types = [];
	$scope.btnShow = 0;
	$scope.show = false;
	$scope.noDays = 0;
	$today = moment().format("YYYY-MM-DD");
	$scope.from = new Date($today);
  	$scope.to = new Date($today);
  	$scope.brkDays = [];
  	$scope.workSched;
  	$scope.holidays = [];
  	$scope.strt = $scope.brkDays.length;
	function init(){
	}
	displayLeaveType();
	$scope.type = "SL";

	function displayLeaveType() {
		adminFactory.getLeaveType()
      		.then(function(results) {
        	$scope.leave_types = results.data;
     	 })
  	}
	function countDiffDays(start, end){
		console.log(start, end);
		start = moment(start);
		end = moment(end);
		val = start.diff(end, 'days');

		return val;
	}

  	$scope.daysBrkdown = function(start, end, ltype) {
	    userID2 = $scope.userID;
	    if($scope.applyOther){
	      userID2 = $scope.myEmps[$scope.leaveEmp].emp_code;;
	    }
	    $start = moment(start);
	    $end = moment(end);
	    $scope.noDays = $end.diff($start, 'days') + 1;

	    $today = moment();
	    $daysBtwnTodayAndStrt = $start.diff($today, 'days') + 1;

	    a = moment(start).format('YYYY-MM-DD');
	    b = moment().format('YYYY-MM-DD');
	    console.log("difference is " + $daysBtwnTodayAndStrt);
	    console.log("strt " + a);
	    console.log("today " + b);
	    ////////////////////////////////////
	    if (start != null || end != null || ltype != null) {
	      adminFactory.getLeaveBalance(userID2).then(function(bal) {

	        if (ltype == "SL") {
	          colmn = bal.data[0].s_leave;
	        } else if (ltype == "VL") {
	          colmn = bal.data[0].v_leave;
	        } else if (ltype == "EL") {
	          colmn = bal.data[0].e_leave;
	        } else if (ltype == "MOB") {
	          colmn = bal.data[0].med_leave;
	        } else if (ltype == "MOB") {
	          colmn = bal.data[0].ob_gyne_leave;
	        } else if (ltype == "VOV") {
	          colmn = bal.data[0].vov_leave;
	        } else if (ltype == "MAT") {
	          colmn = bal.data[0].mat_leave;
	        } else if (ltype == "PAT") {
	          colmn = bal.data[0].pat_leave;
	        }

	        if (ltype == 'VL' && $scope.vlCategory == 'Y') {
	          console.log("DAys between " + $daysBtwnTodayAndStrt + " Number of Days: " + $scope.noDays);
	          console.log($daysBtwnTodayAndStrt + " X >= " + $scope.noDays + " && " + a + " != " + b + " && " + a + " > " + b);
	          //        if(($daysBtwnTodayAndStrt  >= $scope.noDays && a != b && a >= b) || authService.authentication.isAdmin == true){
	          if (($daysBtwnTodayAndStrt >= $scope.noDays) || authService.authentication.isAdmin == true) {
	            $crr = $scope.noDays;
	            $crrDay = $start;
	            if ($crr >= 1) {
	              adminFactory.getWorkSched(userID2).then(function(results) {
	                schedLenght = results.data.length - 1;
	                startDAy = "";
	                while ($crrDay.format('dddd') != results.data[schedLenght].day_code) {
	                  schedLenght--;
	                  startDAy = results.data[schedLenght].day_code;
	                }
	                x = 0;
	                $scope.previousBal = colmn;
	                r = colmn;
	                while (x != $scope.noDays) {
	                  isHoliday = $scope.holidays.findIndex(x => x === $crrDay.format('YYYY-MM-DD'));
	                  console.log(isHoliday);
	                  if (results.data[schedLenght].sched_type == 'RD' || isHoliday >= 0) {
	                    dtype = 0;
	                  } else {
	                    dtype = 1;
	                  }
	                  if (x < colmn) {
	                    if (dtype == 1) {
	                      if (r != 0) {
	                        p = "Y";
	                        r--;
	                      }
	                    } else {
	                      p = "N";
	                    }

	                  } else {
	                    p = "N";
	                  }
	                  $scope.brkDays.push({
	                    dateHuman: $crrDay.format('MMMM DD, YYYY'),
	                    thisDate: $crrDay.format('YYYY-MM-DD'),
	                    thisDay: $crrDay.format('dddd'),
	                    dayType: dtype,
	                    pay: p
	                  });
	                  if (schedLenght == 6) {
	                    schedLenght = -1;
	                  }

	                  $crrDay = moment($crrDay).add('days', 1);
	                  x++;
	                  schedLenght++;
	                }

	                totalCOunt($scope.brkDays, $scope.brkDays.length);
	              })
	              $scope.btnShow = 1;
	              $scope.isBrkdown = true;
	            } else {
	              $scope.noDays = 0;
	              msg = "Invalid Input Date. Ending date must be after the Starting date";
	              CallBootBox(msg);
	            }
	          } else {

	            msg = "Vacation Leave must be applied " + $scope.noDays + " days prior to the intended leave dates";
	            CallBootBox(msg);
	            $scope.noDays = 0;

	          }
	        } else if (ltype == 'UL') {
	          console.log('UL');

	          $crr = $scope.noDays;
	          $crrDay = $start;
	          if ($crr >= 1) {
	            adminFactory.getWorkSched(userID2).then(function(results) {
	              console.log(results);
	              schedLenght = results.data.length - 1;
	              startDAy = "";
	              while ($crrDay.format('dddd') != results.data[schedLenght].day_code) {
	                schedLenght--;
	                startDAy = results.data[schedLenght].day_code;
	              }
	              console.log(schedLenght);
	              x = 0;
	              while (x != $scope.noDays) {
	                isHoliday = $scope.holidays.findIndex(x => x === $crrDay.format('YYYY-MM-DD'));
	                console.log(isHoliday);
	                if (results.data[schedLenght].sched_type == 'RD' || isHoliday >= 0) {
	                  dtype = 0;
	                } else {
	                  dtype = 1;
	                }

	                $scope.brkDays.push({
	                  dayType: "1",
	                  dateHuman: $crrDay.format('MMMM DD, YYYY'),
	                  thisDate: $crrDay.format('YYYY-MM-DD'),
	                  thisDay: $crrDay.format('dddd'),
	                  dayType: dtype,
	                  pay: 'N'
	                });
	                if (schedLenght == 6) {
	                  schedLenght = -1;
	                }

	                $crrDay = moment($crrDay).add('days', 1);
	                x++;
	                schedLenght++;
	              }

	              console.log("break " + $scope.brkDays.length);
	              totalCOunt($scope.brkDays, $scope.brkDays.length);
	            })

	            $scope.btnShow = 1;
	            $scope.isBrkdown = true;
	          } else {
	            $scope.noDays = 0;
	            msg = "Invalid Input Date. Ending date must be after the Starting date";
	            CallBootBox(msg);
	          }
	        } else if(ltype == 'VL' && $scope.vlCategory == 'N'){
	          diffDays = countDiffDays(moment().format("YYYY-MM-DD"), moment(end).format("YYYY-MM-DD"));
	          if(diffDays <= 1){
	            $crr = $scope.noDays;
	            $crrDay = $start;
	            console.log($crrDay);
	            if ($crr >= 1) {
	              //adminFactory.getWorkSched($scope.workSched).then(function(results){
	              adminFactory.getWorkSched(userID2).then(function(results) {
	                console.log(results);
	                schedLenght = results.data.length - 1;
	                //console.log(schedLenght);
	                startDAy = "";
	                while ($crrDay.format('dddd') != results.data[schedLenght].day_code) {
	                  schedLenght--;
	                  startDAy = results.data[schedLenght].day_code;
	                }
	                console.log(schedLenght);
	                x = 0;
	                $scope.previousBal = colmn;
	                r = colmn;
	                while (x != $scope.noDays) {
	                  isHoliday = $scope.holidays.findIndex(x => x === $crrDay.format('YYYY-MM-DD'));
	                  console.log(isHoliday);
	                  if (results.data[schedLenght].sched_type == 'RD' || isHoliday >= 0) {
	                    dtype = 0;
	                  } else {
	                    dtype = 1;
	                  }
	                  if (x < colmn) {
	                    if (dtype == 1) {

	                      if (r != 0) {
	                        p = "Y";
	                        r--;
	                      }

	                    } else {
	                      p = "N";
	                    }

	                  } else {
	                    p = "N";
	                  }
	                  $scope.brkDays.push({
	                    dayType: "1",
	                    dateHuman: $crrDay.format('MMMM DD, YYYY'),
	                    thisDate: $crrDay.format('YYYY-MM-DD'),
	                    thisDay: $crrDay.format('dddd'),
	                    dayType: dtype,
	                    pay: p
	                  });
	                  if (schedLenght == 6) {
	                    schedLenght = -1;
	                  }

	                  $crrDay = moment($crrDay).add('days', 1);
	                  x++;
	                  schedLenght++;
	                }

	                console.log("break " + $scope.brkDays.length);
	                totalCOunt($scope.brkDays, $scope.brkDays.length);
	              })

	              $scope.btnShow = 1;
	              $scope.isBrkdown = true;
	            } else {
	              $scope.noDays = 0;
	              msg = "Invalid Input Date. Ending date must be after the Starting date";
	              CallBootBox(msg);
	            }
	          }else{
	            bootbox.alert("Unplanned vacation leaves should be filed not more than 1 day from the last day of the unplanned vacation leave.");
	            $scope.noDays = 0;
	          }
	        } else if(ltype == 'PAT'){
	          diffDays = countDiffDays(moment(start).format("YYYY-MM-DD"), moment().format("YYYY-MM-DD"));
	          console.log(diffDays);
	          if(diffDays > -2){
	            $crr = $scope.noDays;
	            $crrDay = $start;
	            if ($crr >= 1) {
	              //adminFactory.getWorkSched($scope.workSched).then(function(results){
	              adminFactory.getWorkSched(userID2).then(function(results) {
	                console.log(results);
	                schedLenght = results.data.length - 1;
	                //console.log(schedLenght);
	                startDAy = "";
	                while ($crrDay.format('dddd') != results.data[schedLenght].day_code) {
	                  schedLenght--;
	                  startDAy = results.data[schedLenght].day_code;
	                }
	                console.log(schedLenght);
	                x = 0;
	                $scope.previousBal = colmn;
	                r = colmn;
	                while (x != $scope.noDays) {
	                  isHoliday = $scope.holidays.findIndex(x => x === $crrDay.format('YYYY-MM-DD'));
	                  console.log(isHoliday);
	                  if (results.data[schedLenght].sched_type == 'RD' || isHoliday >= 0) {
	                    dtype = 0;
	                  } else {
	                    dtype = 1;
	                  }
	                  if (x < colmn) {
	                    if (dtype == 1) {

	                      if (r != 0) {
	                        p = "Y";
	                        r--;
	                      }

	                    } else {
	                      p = "N";
	                    }

	                  } else {
	                    p = "N";
	                  }
	                  $scope.brkDays.push({
	                    dayType: "1",
	                    dateHuman: $crrDay.format('MMMM DD, YYYY'),
	                    thisDate: $crrDay.format('YYYY-MM-DD'),
	                    thisDay: $crrDay.format('dddd'),
	                    dayType: dtype,
	                    pay: p
	                  });
	                  if (schedLenght == 6) {
	                    schedLenght = -1;
	                  }

	                  $crrDay = moment($crrDay).add('days', 1);
	                  x++;
	                  schedLenght++;
	                }

	                console.log("break " + $scope.brkDays.length);
	                totalCOunt($scope.brkDays, $scope.brkDays.length);
	              })

	              $scope.btnShow = 1;
	              $scope.isBrkdown = true;
	            } else {
	              $scope.noDays = 0;
	              msg = "Invalid Input Date. Ending date must be after the Starting date";
	              CallBootBox(msg);
	            }
	          }else{
	            bootbox.alert("Paternity leave should file on or before the second day of paternity leave.");
	            $scope.noDays = 0;
	          }
	        }else {
	          $crr = $scope.noDays;
	          $crrDay = $start;
	          if ($crr >= 1) {
	            //adminFactory.getWorkSched($scope.workSched).then(function(results){
	            adminFactory.getWorkSched(userID2).then(function(results) {
	              console.log(results);
	              schedLenght = results.data.length - 1;
	              //console.log(schedLenght);
	              startDAy = "";
	              while ($crrDay.format('dddd') != results.data[schedLenght].day_code) {
	                schedLenght--;
	                startDAy = results.data[schedLenght].day_code;
	              }
	              console.log(schedLenght);
	              x = 0;
	              $scope.previousBal = colmn;
	              r = colmn;
	              while (x != $scope.noDays) {
	                isHoliday = $scope.holidays.findIndex(x => x === $crrDay.format('YYYY-MM-DD'));
	                console.log(isHoliday);
	                if (results.data[schedLenght].sched_type == 'RD' || isHoliday >= 0) {
	                  dtype = 0;
	                } else {
	                  dtype = 1;
	                }
	                if (x < colmn) {
	                  if (dtype == 1) {

	                    if (r != 0) {
	                      p = "Y";
	                      r--;
	                    }

	                  } else {
	                    p = "N";
	                  }

	                } else {
	                  p = "N";
	                }
	                $scope.brkDays.push({
	                  dayType: "1",
	                  dateHuman: $crrDay.format('MMMM DD, YYYY'),
	                  thisDate: $crrDay.format('YYYY-MM-DD'),
	                  thisDay: $crrDay.format('dddd'),
	                  dayType: dtype,
	                  pay: p
	                });
	                if (schedLenght == 6) {
	                  schedLenght = -1;
	                }

	                $crrDay = moment($crrDay).add('days', 1);
	                x++;
	                schedLenght++;
	              }

	              console.log("break " + $scope.brkDays.length);
	              totalCOunt($scope.brkDays, $scope.brkDays.length);
	            })

	            $scope.btnShow = 1;
	            $scope.isBrkdown = true;
	          } else {
	            $scope.noDays = 0;
	            msg = "Invalid Input Date. Ending date must be after the Starting date";
	            CallBootBox(msg);
	          }
	        }


	      })

	    } else {
	      $scope.noDays = 0;
	      msg = "Fill up the required fields!";
	      CallBootBox(msg);
	    }
	}
	$tday = moment().format('YYYY-MM-DD');
  	console.log($tday);
	$scope.testMom = function() {
		console.log($scope.brkDays);
	}
	$scope.removeBrkDown = function() {
		$scope.isBrkdown = false;
		x = $scope.brkDays.length - 1;
		while (x >= 0) {
		  $scope.brkDays.splice(x, 1);
		  x--;
		}
		$scope.btnShow = 0;
		$scope.noDays = 0;
	}

	$scope.getCval = function(cval) {
		$scope.cval = cval;
		console.log($scope.cval);
	}
	$scope.changeIndex = "";

	$scope.selectedDayType = function() {
		oldbal = $scope.remainingBal;
		aa = 0;
		x = $scope.brkDays.length - 1;
		while (x >= 0) {
		  aa += Number($scope.brkDays[x].dayType);
		  x--;
		}

		$scope.noDays = aa;
		$scope.remainingBal = $scope.previousBal - $scope.noDays;

		y = $scope.brkDays.length - 1;
		console.log($scope.cval);
		while (y >= 0) {

		  if ($scope.brkDays[y].dayType != $scope.cval) {

		    if ($scope.brkDays[y].dayType == 1) {
		      //back .5 to noDays
		      if ($scope.remainingBal < 0) {
		        $scope.brkDays[$scope.changeIndex].pay = "N";
		        console.log("dapt no");
		      }
		    } else if ($scope.brkDays[y].dayType == .5) {
		      //minus .5 to noDAys
		      $scope.changeIndex = y;
		      console.log("readed " + oldbal);
		      if (oldbal == -0.5 || ($scope.previousBal - $scope.wp) == 0.5) {
		        $scope.brkDays[y].pay = "Y";
		      }
		    }
		  }
		  y--;
		}
		totalCOunt($scope.brkDays, $scope.brkDays.length);
		console.log($scope.wp);
	}

	function totalCOunt(bb, cc) {
		$scope.wp = 0;
		$scope.wop = 0;
		aa = 0;
		x = cc - 1;
		while (x >= 0) {
			aa += Number(bb[x].dayType);
			if (bb[x].pay == 'Y') {
		    $scope.wp = Number($scope.wp) + Number(bb[x].dayType);
			}
		  x--;
		}

		$scope.noDays = aa;
		$scope.remainingBal = $scope.previousBal - $scope.noDays;
		$scope.wop = 0;
		if ($scope.remainingBal < 0) {
			$scope.wop = -1 * ($scope.remainingBal);
		}

		console.log("AVailable r is: " + $scope.previousBal + " - " + $scope.noDays + " = " + $scope.remainingBal);
		console.log("num days " + x);
	}

	$scope.sort = function(keyname) {
		$scope.sortKey = keyname;
		$scope.reverse = !$scope.reverse;
	}

	$scope.getEmpCode = function(emp_code){
		
		adminFactory.getEmpCode(emp_code).then(function(result){
			console.log(result.data);
			$scope.emp_name = result.data[0].emp_name;
			$scope.approver = result.data[0].re_direct;
			$scope.approver_id = result.data[0].re_id;
			$scope.dept_des = result.data[0].dept_des;
			$scope.dept_code = result.data[0].dept_code;
			$scope.div_code = result.data[0].div_code;
			
			$scope.show = true;
		})		
	}


	$scope.saveLeave = function(emp_code, emp_name, type, noDays, vlCategory, from, to, reason, brkDays, approver, approver_id, dept_des, dept_code, div_code){
		// console.log(emp_code, emp_name, type, noDays, vlCategory, from, to, reason, approver, approver_id, dept_des, dept_code, div_code);
		// console.log(brkDays);

		bootbox.confirm("Are you sure you want to Upload the Leave? Action cannot be undone.", function(answer){
			if(answer){
				adminFactory.saveLeave(emp_code, emp_name, type, noDays, vlCategory, from, to, reason, brkDays, approver, approver_id, dept_des, dept_code, div_code).then(function(result){
					console.log(result.data);
					bootbox.alert(result.data.message);
					$scope.brkDays = [];
					$scope.emp_code = "";
					$scope.emp_name = "";
					$scope.noDays = 0;
					$scope.vlCategory = "";
					$scope.from = new Date($today);
				  	$scope.to = new Date($today);
					$scope.reason = "";
					$scope.approver = "";
					$scope.approver_id = "";
					$scope.dept_des = "";
					$scope.dept_code = "";
					$scope.div_code = "";
					$scope.type = "SL";
					$scope.leave_types = [];
                    $scope.btnShow = 0;
                    $scope.noDays = 0;
   
				
				})
			}
			else{
				bootbox.alert("Invalid data, please complete the details");
			}
		})
	}


})

app.controller('manualCWSIndivuploadController', function($scope, $filter, authService, adminFactory, $state, cfpLoadingBar){
    init();
    function init(){
    }
    $scope.btnShow = 0;
    $scope.noDays = 0;
   
    $scope.brkDays = [];
    $today = moment().format("YYYY-MM-DD");
    $scope.from = $scope.today;
    $scope.to = $scope.today;
  
    $scope.daysBrkdown = function(start, end) {
        console.log(start, end);
        $start = moment(start);
        $end = moment(end);
        $dateToday = $scope.today;
        $invalidStart = ($start.diff($dateToday, 'days') + 1) <= 0;

        $scope.noDays = $end.diff($start, 'days') + 1;
        $today = moment();
        $daysBtwnTodayAndStrt = $start.diff($today, 'days') + 1;
        console.log("difference is " + $daysBtwnTodayAndStrt);

        $crr = $scope.noDays;
        $crrDay = $start;
        console.log($scope.noDays);
        if (($scope.noDays <= 0 || $invalidStart) && authService.authentication.isAdmin == false) {
            msg = "Invalid input date!";
            CallBootBox(msg);
        } else {
            //adminFactory.getWorkSched($scope.workSched).then(function(results){
            adminFactory.getWorkSched($scope.userID).then(function(results) {
                console.log(results);
                schedLenght = results.data.length - 1;
                startDAy = "";
                while ($crrDay.format('dddd') != results.data[schedLenght].day_code) {

                    schedLenght--;
                    startDAy = results.data[schedLenght].day_code;
                }
                console.log(schedLenght);
                while ($crr != 0) {
                    $scope.brkDays.push({
                        dateHuman: $crrDay.format('MMMM DD, YYYY'),
                        thisDate: $crrDay.format('YYYY-MM-DD'),
                        thisDay: $crrDay.format('dddd'),
                        offTimeIn: results.data[schedLenght].time_in,
                        offTimeOut: results.data[schedLenght].time_out,
                        chTimeIn: results.data[schedLenght].time_in,
                        chTimeOut: results.data[schedLenght].time_out,
                        remarks: results.data[schedLenght].sched_type,
                        id: $crr
                    });
                    if (schedLenght == 6) {
                        schedLenght = -1;
                    }

                    $crrDay = moment($crrDay).add('days', 1);
                    $crr--;
                    schedLenght++;

                }
            })
            console.log($scope.brkDays);
            $scope.btnShow = 1;
        }
    }

    $scope.removeBrkDown = function() {
        x = $scope.brkDays.length - 1;
        while (x >= 0) {
            $scope.brkDays.splice(x, 1);
            x--;
        }
        $scope.btnShow = 0;
    }

    getDate();
    function getDate() {
        adminFactory.getDateToday().then(function(result) {
            date = result.data.replace('"', '');
            $scope.today = new Date(moment(date).format("YYYY-MM-DD"));
            $scope.from = $scope.today;
            $scope.to = $scope.today;
            console.log($scope.from);
            if (authService.authentication.isAdmin == true) {
                $scope.except = new Date('2019-01-01');
            } else {
                $scope.except = $scope.today;
            }
        })
    }

    $scope.getEmpCode = function(emp_code){
        
        adminFactory.getEmpCode(emp_code).then(function(result){
            console.log(result.data);
            $scope.emp_name = result.data[0].emp_name;
            $scope.approver = result.data[0].re_direct_1;
            $scope.approver_id = result.data[0].re_id_1;
            $scope.dept_des = result.data[0].dept_des;
            $scope.dept_code = result.data[0].dept_code;
            $scope.div_code = result.data[0].div_code;
            
            $scope.show = true;
        })      
    }

    $scope.saveCWSIndiv = function(emp_code, emp_name, from, to, reason, brkDays, dept_code, div_code, approver_id){
        // console.log(emp_code, emp_name, from, to, reason, dept_code, div_code, approver_id);
        // console.log(brkDays);

        bootbox.confirm("Are you sure you want to Upload the Change of Work Schedule? Action cannot be undone.", function(answer){
            if(answer){
                adminFactory.saveCWSIndiv(emp_code, emp_name, from, to, reason, brkDays, dept_code, div_code, approver_id).then(function(result){
                    console.log(result.data);
                    bootbox.alert(result.data.message);

                    $scope.brkDays = [];
                    $scope.emp_code = "";
                    $scope.emp_name = "";
                
                    $scope.from = new Date($today);
                    $scope.to = new Date($today);
                    $scope.reason = "";
                    $scope.approver = "";
                    $scope.approver_id = "";
                    $scope.dept_des = "";
                    $scope.dept_code = "";
                    $scope.div_code = "";
                    $scope.btnShow = 0;
                    $scope.noDays = 0;
                
                })
            }
            else{
                bootbox.alert("Invalid data, please complete the details");
            }
        })
    }




})

