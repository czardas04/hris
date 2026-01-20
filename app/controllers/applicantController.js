app.controller('applicantController', function($scope, $rootScope, adminFactory, $http, $compile, $location, authService) {   
	$scope.selectedCompany = "aspac";
	$scope.companyDesc = "ASPAC INTERNATIONAL INC.";
	$scope.userID = authService.authentication.userAccount;
	$scope.userName = authService.authentication.userFName + " " + authService.authentication.userLName;
	$scope.appList = [];
	/*$scope.applicant = {
		family_members: [],
		educational_background: [],
		work_experience: [],
		scholarship: [],
		license_exam: [],
		training: [],
		additional_info: []
	};*/
	$scope.employees = [];
	$scope.civil_status = [];
	$scope.gender = [{
		gender: 'MALE'
	}, {
		gender: 'FEMALE'
	}];
	$scope.prs = [];
	$scope.currentView = 1;
	$scope.datasources = [];

	init();

	function init() {
		adminFactory.getSchedDetails().then(function(result) {
			$scope.sched_hdr = result.data;
			console.log(result);
		})
		
		$scope.educationlvls = ["ELEMENTARY", "HIGH SCHOOL", "SENIOR HIGH SCHOOL", "VOCATIONAL", "COLLEGE", "MASTER'S", "DOCTORATE (PHD)"];
		$scope.changePoslvl = function(poslvl){
			adminFactory.changePoslvl(poslvl).then(function(result){
				console.log(result.data);
				$scope.poslvldesc = result.data[0].level_des;
				console.log(result.data);
			})
		}
		$scope.screenSize = screen;
		adminFactory.getApplicantList().then(function(result) {
			console.log(result);
			$scope.appList = result.data;
		})
		adminFactory.getAllPositionsLvl().then(function(result) {
			$scope.position_level = result.data;
			console.log($scope.position_level);
		})
		adminFactory.getApplicationBuildUps().then(function(result) {
			$scope.civil_status = result.data.civil_status;
		})
		adminFactory.getPendingPR().then(function(result) {
			$scope.prs = result.data;
		})
		adminFactory.getBldupDatasource().then(function(result) {
			$scope.datasources = result.data;
			console.log(result);
		})
		adminFactory.getAllEmployees().then(function(result) {
			$scope.employees = result.data;
		})
		$scope.user = authService.authentication;
		newApp();
		console.log($scope.user);

		//new code 250206
		adminFactory.getBranch().then(function(result) {
			$scope.branch_list = result.data;
			console.log($scope.branch_list);
		})
	}

	$scope.getApplicantDetails = function(id) {
		console.log(id);
		adminFactory.getApplicantDetails(id).then(function(result) {
			console.log(result);
			$scope.applicant = result.data[0];
			$scope.applicant.app_bday = new Date(moment($scope.applicant.app_bday).format("YYYY-MM-DD"));
			$scope.applicant.family = result.data.family;
			$scope.applicant.educational_background = result.data.educational_background;
			$scope.applicant.work_experience = result.data.work_experience;
			$scope.applicant.scholarship = result.data.scholarship;
			$scope.applicant.license_exam = result.data.license_exam;
			$scope.applicant.training = result.data.training;
			$scope.applicant.additional_info = result.data.additional_info[0];
			if (!$scope.applicant.additional_info) {
				$scope.applicant.additional_info={
				id:0,
				app_languages_a: '',
				app_hobbies_a: '',
				app_strength_a: '',
				app_comp_sep: '',
				app_comp_sep_dtl: '',
				app_drive_year: 0,
				app_drive_accident_dtl: ''
				};
			}
			x = 0;
			while ($scope.applicant.family.length > x) {
				$scope.applicant.family[x].app_fam_bday = new Date(moment($scope.applicant.family[x].app_fam_bday).format("YYYY-MM-DD"));
				if ($scope.applicant.family[x].app_dependent == "Y") {
					$scope.applicant.family[x].app_dependent = true;
				} else {
					$scope.applicant.family[x].app_dependent = false;
				}
				x++;
			}
			x = 0;
			while ($scope.applicant.work_experience.length > x) {
				$scope.applicant.work_experience[x].app_employ_f = new Date(moment($scope.applicant.work_experience[x].app_employ_f).format("YYYY-MM-DD"));
				$scope.applicant.work_experience[x].app_employ_t = new Date(moment($scope.applicant.work_experience[x].app_employ_t).format("YYYY-MM-DD"));
				x++;
			}
			x = 0;
			while ($scope.applicant.license_exam.length > x) {
				$scope.applicant.license_exam[x].app_exam_date = new Date(moment($scope.applicant.license_exam[x].app_exam_date).format("YYYY-MM-DD"));
				x++;
			}
			x = 0;
			while ($scope.applicant.training.length > x) {
				$scope.applicant.training[x].app_date = new Date(moment($scope.applicant.training[x].app_date).format("YYYY-MM-DD"));
				x++;
			}

			x = 0;
			while ($scope.applicant.work_experience.length > x) {
				$scope.applicant.work_experience[x].app_employ_f = new Date(moment($scope.applicant.work_experience[x].app_employ_f).format("YYYY-MM-DD"));
				$scope.applicant.work_experience[x].app_employ_t = new Date(moment($scope.applicant.work_experience[x].app_employ_t).format("YYYY-MM-DD"));
				x++;
			}
			console.log($scope.applicant);

		})
	}
	
	// Image fallback handler - try network if local fails
	// Initialize imageTimestamp once
	if (!$scope.imageTimestamp) {
		$scope.imageTimestamp = new Date().getTime();
	}
	
	// Build image URL with timestamp for cache-busting
	$scope.getApplicantImageUrl = function(applicantId) {
		if (!applicantId || applicantId == 0) {
			return 'contents/images/face.jpg';
		}
		
		// If there's a captured/uploaded photo (base64), show it immediately
		if ($scope.applicant && $scope.applicant.app_photo) {
			return $scope.applicant.app_photo;
		}
		
		return 'contents/images/applicants/' + applicantId + '.png?t=' + $scope.imageTimestamp;
	};
	
	// Handle image error with cascading fallback: local -> network -> default
	$scope.handleApplicantImageError = function(imgElement) {
		var currentSrc = imgElement.src;
		
		// If currently showing local path, try network
		if (currentSrc.indexOf('192.168.1.51') === -1 && currentSrc.indexOf('face.jpg') === -1) {
			var filename = currentSrc.split('/').pop();
			imgElement.src = 'http://192.168.1.51/HRIS-plus-Version-2.0/contents/images/applicants/' + filename;
		}
		// If network also failed, show default face
		else if (currentSrc.indexOf('face.jpg') === -1) {
			imgElement.src = 'contents/images/face.jpg';
		}
	};
	
	$scope.changeCompany = function(comp) {
		console.log(comp);
		if (comp == "aspac") {
			$scope.selectedCompany = "superhawk";
			$scope.companyDesc = "SUPERHAWK LOGISTICS INC.";
		} else if (comp == "superhawk") {
			$scope.selectedCompany = "awli";
			$scope.companyDesc = "ASPAC WORLDWIDE LOGISTICS INC.";
		} else if (comp == "awli") {
			$scope.selectedCompany = "alkhemy";
			$scope.companyDesc = "ALKHEMY PROPERTIES INC.";
		} else if (comp == "alkhemy") {
			$scope.selectedCompany = "aspac";
			$scope.companyDesc = "ASPAC INTERNATIONAL INC.";
		}
	}

	$scope.removeItem = function(index, type) {
		bootbox.confirm('Are you sure you want to remove this record?', function(ans) {
			if (ans) {
				if (type == 'family') {
					adminFactory.applicantRemoveRecord($scope.applicant.family[index].id, 'family').then(function() {
						$scope.applicant.family.splice(index, 1);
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
				app_dependent: false,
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
		} else if (type == 'hire_family_members') {
			$scope.hireApp.family.push({
				id: 0,
				app_fam_name: '',
				app_fam_age: 0,
				app_fam_add: '',
				app_fam_occupation: '',
				app_contact_no: '',
				app_relation_to: '',
				applicant_id: $scope.applicant.applicant_id
			});
		} else if (type == 'hire_educational_background') {
			$scope.hireApp.educational_background.push({
				id: 0,
				app_edu_level: '',
				app_edu_name: '',
				app_course: '',
				app_grad_year: '',
				applicant_id: $scope.applicant.applicant_id
			});
		} else if (type == 'hire_work_experience') {
			$scope.hireApp.work_experience.push({
				id: 0,
				app_emp_name: '',
				app_last_post: '',
				app_employ_f: '',
				app_employ_t: '',
				app_salary: '',
				app_responsibility: '',
				applicant_id: $scope.applicant.applicant_id
			})
		} else if (type == 'hire_scholarship') {
			$scope.hireApp.scholarship.push({
				id: 0,
				app_awards_des: '',
				app_year: '',
				applicant_id: $scope.applicant.applicant_id
			});
		} else if (type == 'hire_license_exam') {
			$scope.hireApp.license_exam.push({
				id: 0,
				app_exam_des: '',
				app_rating: '',
				app_exam_date: '',
				app_exam_place: '',
				applicant_id: $scope.applicant.applicant_id
			});
		} else if (type == 'hire_training') {
			$scope.hireApp.training.push({
				id: 0,
				app_title: '',
				app_conducted_by: '',
				app_date: '',
				app_where: '',
				applicant_id: $scope.applicant.applicant_id
			});
		}
	}

	$scope.saveApplicantRecord = function() {
		console.log("Saving data - here xxxx");
		console.log($scope.applicant.additional_info);
		console.log("Photo data being saved:", $scope.applicant.app_photo ? $scope.applicant.app_photo.substring(0, 50) : 'NO PHOTO');
		console.log("Photo type:", $scope.applicant.app_photo_type);
		if ($scope.applicant.applicant_id != "") {
			appID = $scope.applicant.applicant_id;
			adminFactory.saveApplicantRecord($scope.applicant).then(function(result) {
				console.log(result.data);
				if (result.data.message == 'success') {
					Notification.show("Successfully saved!");
					// Refresh image by updating timestamp to bust cache
					$scope.imageTimestamp = new Date().getTime();
					// Clear the base64 photo data so it loads from disk
					if ($scope.applicant.app_photo) {
						delete $scope.applicant.app_photo;
						delete $scope.applicant.app_photo_type;
					}
					$scope.applicant = [];
					$scope.getApplicantDetails(appID);
				} else {
					Notification.show("Something went wrong");
				}
			})
		} else {
			//CREATE NEW APPLICANT
			bootbox.confirm("Are you sure you want to save new applicant details?", function(ans) {
				if (ans) {
					adminFactory.createNewApplicant($scope.applicant).then(function(result) {
						console.log(result);
						bootbox.alert(result.data.message);
						adminFactory.getApplicantList().then(function(result) {
							$scope.appList = result.data;
						})
					})
				}
			})
		}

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
			console.log(results);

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
				$dep = "NO";
				if ($fam[$x].app_dependent == 'Y') {
					$dep = "YES";
				}
				$family = $family + `<tr>
		       			<td>` + $fam[$x].app_fam_name + `</td>
		       			<td>` + moment($fam[$x].app_fam_bday).format('YYYY-MM-DD') + `</td>
		       			<td>` + $fam[$x].app_fam_age + `</td>
		       			<td>` + $fam[$x].app_fam_add + `</td>
		       			<td>` + $fam[$x].app_relation_to + `</td>
		       			<td>` + $fam[$x].app_fam_occupation + `</td>
		       			<td>` + $fam[$x].app_contact_no + `</td>
		       			<td>` + $fam[$x].app_fam_add + `</td>
		       			<td>` + $dep + `</td>
		       		</tr>`;
				$x++;
			}

			$scholar = "<tr><td colspan='2'>NO RECORD FOUND</td></tr>";
			if ($awards.length > 0) {
				$scholar = "";
				$x = 0;
				while ($awards.length > $x) {
					$scholar = $scholar + "<tr><td>" + $awards[$x].app_awards_des + "</td><td>" + $awards[$x].app_year + "</td></tr>";
					$x++;
				}
			}

			$scholar = "<tr><td colspan='2'>NO RECORD FOUND</td></tr>";
			if ($awards.length > 0) {
				$scholar = "";
				$x = 0;
				while ($awards.length > $x) {
					$scholar = $scholar + "<tr><td>" + $awards[$x].app_awards_des + "</td><td>" + $awards[$x].app_year + "</td></tr>";
					$x++;
				}
			}
			$license = "<tr><td colspan='4'>NO RECORD FOUND</td></tr>";
			if ($exam.length > 0) {
				$license = "";
				$x = 0;
				while ($exam.length > $x) {
					$license = $license + "<tr><td>" + $exam[$x].app_exam_des + "</td><td>" + $exam[$x].app_rating + "</td><td>" + moment($exam[$x].app_exam_date).format('YYYY-MM-DD') + "</td><td>" + $exam[$x].app_exam_place + "</td></tr>";
					$x++;
				}
			}
			$workingexp = "<tr><td colspan='5'>NO RECORD FOUND</td></tr>";
			if ($work.length > 0) {
				$workingexp = "";
				$x = 0;
				while ($work.length > $x) {
					$workingexp = $workingexp + "<tr><td>" + $work[$x].app_emp_name + "</td><td>" + $work[$x].app_last_post + "</td><td>" + moment($work[$x].app_employ_f).format('YYYY-MM-DD') + " - " + moment($work[$x].app_employ_t).format('YYYY-MM-DD') + "</td><td>" + $work[$x].app_salary + "</td><td>" + $work[$x].app_responsibility + "</td></tr>";
					$x++;
				}
			}

			$training = "<tr><td colspan='4'>NO RECORD FOUND</td></tr>";
			if ($trainings.length > 0) {
				$training = "";
				$x = 0;
				while ($trainings.length > $x) {
					$training = $training + "<tr><td>" + $trainings[$x].app_title + "</td><td>" + $trainings[$x].app_conducted_by + "</td><td>" + moment($trainings[$x].app_date).format('YYYY-MM-DD') + "</td><td>" + $trainings[$x].app_where + "</td></tr>";
					$x++;
				}
			}

			$personalRef = "<tr><td colspan='3'>NO RECORD FOUND</td></tr>";
			if ($ref.length > 0) {
				$personalRef = "";
				$x = 0;
				while ($ref.length > $x) {
					$personalRef = $personalRef + "<tr><td>" + $ref[$x].app_ref_name + "</td><td>" + $ref[$x].app_ref_add + "/" + $ref[$x].app_ref_contact + "</td><td>" + $ref[$x].app_designation + "</td></tr>";
					$x++;
				}
			}

			$education = "<tr><td colspan='4'>NO RECORD FOUND</td></tr>";
			if ($educ.length > 0) {
				$education = "";
				$x = 0;
				while ($educ.length > $x) {
					$education = $education + "<tr><td width='15%'><p2>" + $educ[$x].app_edu_level + "</td><td width='15%'>" + $educ[$x].app_edu_name + "</td><td width='15%'>" + $educ[$x].app_grad_year + "</td><td width='30%'>" + $educ[$x].app_course + "</td></tr>";
					$x++;
				}
			}


			var tplCrop = `<html lang="en">
                    <head>
                      <meta http-equiv="content-type" content="text/html; charset=utf-8" />
                      <style>
                        .line{
                          width: 100%;
                          border-bottom: 1px solid black;
                        }
                        div.half {
                          box-sizing: border-box;
                          display: inline-block;
                          width: 50%;
                        }
                        body{
                          font-family: 'Material-Design-Iconic-Font';
                        }
                        td { border-bottom: 1px solid #ddd; padding: 0px; }
                        @media print {
                          footer {page-break-after: always;}
                        }
                        
                      </style>
                    </head>
                    <body>
                      <div align="center">
                        <img src="contents/images/companies/` + $scope.selectedCompany + `.png" height="10%"/><br/>
                        <p> 
                          ` + $scope.companyDesc + ` <br/> 
                          Organization Development Department
                        </p>
                      </div>
                      <div align="center" style="width: 150px;position: absolute;top: 0px;right: 0px;">
                        <img src="contents/images/applicants/` + id + `.png" width="150px;"/><br/>
                        <p>` + id + `</p>
                      </div>
                      <br/>
                      <div>
                        <table style="font-size: 12px; width: 100%;">
                          <tr style="background-color: #d9d9d9;">
                            <td colspan="4" style="padding: 2px;"><strong>PERSONAL INFORMATION</strong></td>
                          <tr>

                          <tr>
                            <td style="padding: 2px;">
                              <strong>Last Name:</strong> ` + $personal[0].app_lname + `
                            </td>
                            <td style="padding: 2px;" colspan="2">
                              <strong>First Name:</strong> ` + $personal[0].app_fname + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>Middle Name:</strong> ` + $personal[0].app_mi + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>Suffix:</strong> ` + $personal[0].app_suffix + `
                            </td>
                          </tr>

                          <tr>
                            <td style="padding: 2px;">
                              <strong>Nickame:</strong> ` + $personal[0].app_nname + `
                            </td>
                            <td style="padding: 2px;" colspan="2">
                              <strong>Date of Birth:</strong> ` + moment($personal[0].app_bday).format('LL').toUpperCase() + `
                            </td>
                            <td style="padding: 2px;" colspan="2">
                              <strong>Place of Birth:</strong> ` + $personal[0].app_suffix + `
                            </td>
                          </tr>

                          <tr>
                            <td style="padding: 2px;" >
                              <strong>Religion:</strong> ` + $personal[0].app_religion + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>Nationality:</strong> ` + $personal[0].app_nationality + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>Civil Status:</strong> ` + $personal[0].app_m_status + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>Sex:</strong> ` + $personal[0].app_gender + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>Bloodtype:</strong> ` + $personal[0].app_bloodtype + `
                            </td>
                          </tr>

                          <tr>
                            <td style="padding: 2px;">
                              <strong>Mobile Phone:</strong> ` + $personal[0].app_handphone + `
                            </td>
                            <td style="padding: 2px;" colspan="2">
                              <strong>Email Address:</strong> ` + $personal[0].app_email + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>Weight:</strong> ` + $personal[0].app_weight + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>Height:</strong> ` + $personal[0].app_height + `
                            </td>
                          </tr>

                          <tr>
                            <td style="padding: 2px;">
                              <strong>SSS No.:</strong> ` + $personal[0].app_sss + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>TIN No.:</strong> ` + $personal[0].app_tin + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>HDMF No.:</strong> ` + $personal[0].app_pagibig + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>Philhealth.:</strong> ` + $personal[0].app_philhealth + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>Driver's License No.:</strong> ` + $personal[0].app_driver_no + `
                            </td>
                          </tr>
                        </table>

                        <table style="font-size: 12px; width: 100%;">
                          <tr style="background-color: #d9d9d9;">
                            <td colspan="3" style="padding: 2px;"><strong>CONTACT NUMBER IN CASE OF EMERGENCY</strong></td>
                          </tr>
                          <tr>
                            <td style="padding: 2px;">
                              <strong>Name:</strong> ` + $personal[0].app_e_name + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>Contact No.:</strong> ` + $personal[0].app_e_number + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>Relationship:</strong> ` + $personal[0].app_e_notes + `
                            </td>
                          <tr>
                          <tr>
                            <td style="padding: 2px;">
                              <strong>Name:</strong> ` + $personal[0].app_e_name2 + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>Contact No.:</strong> ` + $personal[0].app_e_number2 + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>Relationship:</strong> ` + $personal[0].app_e_notes2 + `
                            </td>
                          <tr>
                        </table>

                        <table style="font-size: 12px; width: 100%;">
                          <tr style="background-color: #d9d9d9;">
                            <td colspan="4" style="padding: 2px;"><strong>CITY ADDRESS</strong></td>
                          </tr>

                          <tr>
                            <td style="padding: 2px;">
                              <strong>House No/Block & Lot No:</strong> ` + $personal[0].app_city_house_no + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>Building Name:</strong> ` + $personal[0].app_city_bldng_name + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>Street:</strong> ` + $personal[0].app_city_street + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>Subdivision/ Village:</strong> ` + $personal[0].app_city_subd + `
                            </td>
                          <tr>

                          <tr>
                            <td style="padding: 2px;">
                              <strong>Barangay:</strong> ` + $personal[0].app_city_brngy + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>City:</strong> ` + $personal[0].app_city_city + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>Province:</strong> ` + $personal[0].app_city_prov + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>Zipcode:</strong> ` + $personal[0].app_city_zip + `
                            </td>
                          <tr>
                        </table>

                        <table style="font-size: 12px; width: 100%;">
                          <tr style="background-color: #d9d9d9;">
                            <td colspan="4" style="padding: 2px;"><strong>PERMANENT ADDRESS</strong></td>
                          </tr>

                          <tr>
                            <td style="padding: 2px;">
                              <strong>House No/Block & Lot No:</strong> ` + $personal[0].app_perm_house_no + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>Building Name:</strong> ` + $personal[0].app_perm_bldng_name + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>Street:</strong> ` + $personal[0].app_perm_street + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>Subdivision/ Village:</strong> ` + $personal[0].app_perm_subd + `
                            </td>
                          <tr>

                          <tr>
                            <td style="padding: 2px;">
                              <strong>Barangay:</strong> ` + $personal[0].app_perm_brngy + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>City:</strong> ` + $personal[0].app_perm_city + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>Province:</strong> ` + $personal[0].app_perm_prov + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>Zipcode:</strong> ` + $personal[0].app_perm_zip + `
                            </td>
                          <tr>
                        </table>
















                        
                        <table style="font-size: 12px; width: 100%;">
                          <tr style="background-color: #d9d9d9;">
                            <td colspan="9" style="padding: 2px;"><strong>FAMILY MEMBERS</strong></td>
                          </tr>
                          <tr>
                            <td style="padding: 2px;"><strong>Name</strong></td>
                            <td style="padding: 2px;"><strong>Birthday</strong></td>
                            <td style="padding: 2px;"><strong>Age</strong></td>
                            <td style="padding: 2px;"><strong>Address</strong></td>
                            <td style="padding: 2px;"><strong>Relationship</strong></td>
                            <td style="padding: 2px;"><strong>Occupation</strong></td>
                            <td style="padding: 2px;"><strong>Phone No.</strong></td>
                            <td style="padding: 2px;"><strong>Address</strong></td>
                            <td style="padding: 2px;"><strong>Dependent</strong></td>
                          </tr>
                          ` + $family + `
                        </table>
                        <table style="font-size: 12px; width: 100%;">
                          <tr style="background-color: #d9d9d9;">
                            <td colspan="4" style="padding: 2px;"><strong>EDUCATIONAL BACKGROUND</strong></td>
                          </tr>
                          <tr>
                            <td style="padding: 2px;"><strong></strong></td>
                            <td style="padding: 2px;"><strong>Name of School / University</strong></td>
                            <td style="padding: 2px;"><strong>Year Graduated</strong></td>
                            <td style="padding: 2px;"><strong>Course</strong></td>
                          </tr>
                          ` + $education + `
                        </table>
                        <table style="font-size: 12px; width: 100%;">
                          <tr style="background-color: #d9d9d9;">
                            <td colspan="2" style="padding: 2px;"><strong>SCHOLARSHIPS / AWARDS</strong></td>
                          </tr>
                          <tr>
                            <td style="padding: 2px;"><strong>Name of Scholarship / Awards</strong></td>
                            <td style="padding: 2px;"><strong>Year Received</strong></td>
                          </tr>
                          ` + $scholar + `
                        </table>
                        <table style="font-size: 12px; width: 100%;">
                          <tr style="background-color: #d9d9d9;">
                            <td colspan="4" style="padding: 2px;"><strong>LICENSING EXAMINATION</strong></td>
                          </tr>
                          <tr>
                            <td style="padding: 2px;"><strong>Name of Exam</strong></td>
                            <td style="padding: 2px;"><strong>Rating</strong></td>
                            <td style="padding: 2px;"><strong>Date</strong></td>
                            <td style="padding: 2px;"><strong>Place</strong></td>
                          </tr>
                          ` + $license + `
                        </table>
                        <table style="font-size: 12px; width: 100%;">
                          <tr style="background-color: #d9d9d9;">
                            <td style="padding: 2px;"><strong>LANGUAGES / DIALECTS SPOKEN</strong></td>
                          </tr>
                          <tr>
                            <td style="padding: 2px;">` + $other[0]?.app_languages_a + `</td>
                          </tr>
                        </table>
                        <table style="font-size: 12px; width: 100%;">
                          <tr style="background-color: #d9d9d9;">
                            <td style="padding: 2px;"><strong>HOBBIES AND OTHER INTEREST</strong></td>
                          </tr>
                          <tr>
                            <td style="padding: 2px;">` + $other[0]?.app_hobbies_a + `</td>
                          </tr>
                        </table>
                        <table style="font-size: 12px; width: 100%;">
                          <tr style="background-color: #d9d9d9;">
                            <td style="padding: 2px;"><strong>PERSONALITY TRAITS</strong></td>
                          </tr>
                          <tr>
                            <td style="padding: 2px;">
                              Strength: <br/>` + $other[0]?.app_strength_a + ` <br/>
                              Weaknesses: <br/>` + $other[0]?.app_weakness_a + `
                            </td>
                          </tr>
                        </table>
                        <table style="font-size: 12px; width: 100%;">
                          <tr style="background-color: #d9d9d9;">
                            <td style="padding: 2px;"><strong>ADDITIONAL INFORMATION</strong></td>
                          </tr>
                          <tr>
                            <td style="padding: 2px;">
                              Separated with a company with a cause: ` + $other[0]?.app_comp_sep + ` <br/>
                              ` + $other[0]?.app_comp_sep_dtl + `
                            </td>
                          </tr>
                        </table>
                        <table style="font-size: 12px; width: 100%;">
                          <tr style="background-color: #d9d9d9;">
                            <td style="padding: 2px;"><strong>DRIVING INFORMATION</strong></td>
                          </tr>
                          <tr>
                            <td style="padding: 2px;">
                              Years of driving experience: ` + $other[0]?.app_drive_year + ` <br/>
                              Involved in vehicular acciden: ` + $other[0]?.app_drive_accident + ` <br/>
                              ` + $other[0]?.app_drive_accident_dtl + `
                            </td>
                          </tr>
                        </table>
                        <table style="font-size: 12px; width: 100%;">
                          <tr style="background-color: #d9d9d9;">
                            <td colspan="5" style="padding: 2px;"><strong>WORKING EXPERIENCE</strong></td>
                          </tr>
                          <tr>
                            <td style="padding: 2px;"><strong>Employer's Name</strong></td>
                            <td style="padding: 2px;"><strong>Last Position Held</strong></td>
                            <td style="padding: 2px;"><strong>Date Employed</strong></td>
                            <td style="padding: 2px;"><strong>Last Salary Held</strong></td>
                            <td style="padding: 2px;"><strong>Responsibilities</strong></td>
                          </tr>
                          ` + $workingexp + `
                        </table>
                        <table style="font-size: 12px; width: 100%;">
                          <tr style="background-color: #d9d9d9;">
                            <td colspan="4" style="padding: 2px;"><strong>TRAININGS ATTENDED</strong></td>
                          </tr>
                          <tr>
                            <td style="padding: 2px;"><strong>Title</strong></td>
                            <td style="padding: 2px;"><strong>Conducted by</strong></td>
                            <td style="padding: 2px;"><strong>Date</strong></td>
                            <td style="padding: 2px;"><strong>Where Held</strong></td>
                          </tr>
                          ` + $training + `
                        </table>
                        <table style="font-size: 12px; width: 100%;">
                          <tr style="background-color: #d9d9d9;">
                            <td colspan="3" style="padding: 2px;"><strong>PERSONAL REFERENCE</strong></td>
                          </tr>
                          <tr>
                            <td style="padding: 2px;"><strong>Name</strong></td>
                            <td style="padding: 2px;"><strong>Address / Phone No.</strong></td>
                            <td style="padding: 2px;"><strong>Designation</strong></td>
                          </tr>
                          ` + $personalRef + `
                        </table>
                        <br/>
                        <hr>
                        <div style="font-size: 11px;" align="center">
                          <p >DATA PRIVACY NOTICE AND CONSENT</p>
                          <p align="left"><i>
                            Any and all processing of personal information related to this job application shall be conducted in accordance with applicable laws taking into consideration appropriate security measures to ensure the confidentiality and/or integrity of the personal data.<br/><br/>
                            I hereby confirm that I am voluntarily giving my consent to the processing of my personal data and the use of my photo as I seek employment with ` + $scope.companyDesc + `<br/><br/>
                            I hereby attest to the veracity of the above information. Any materially false and or misleading information which I provide shall be a ground for my non-acceptance for employment.<br/><br/>
                            I also allow the company to verify the details in processing my application. If found during the course of my employment with the company, this shall be sufficient cause for my dismissal after the requisite due process. <br/><br/>
                            </i>
                          </p>
                        </div>
                        <hr>
                        <div style="font-size: 12px;" align='right'>
                          <div style='width: 50%;' align='center'>
                          <br/><br/>
                          <u> &nbsp &nbsp &nbsp &nbsp` + $personal[0].app_fname + " " + $personal[0].app_mi + " " + $personal[0].app_lname + ` &nbsp &nbsp &nbsp &nbsp</u> <br/> Applicant's Signature
                          </div>
                        </div>
                      </div>
                    </body>
                    </html>`;
			newWin = window.open("");
			newWin.document.write(tplCrop);
			newWin.print();
			newWin.close();
		})

	}
	$scope.viewContent = function(id) {
		$scope.currentView = id;
	}

	$scope.next = function(num, type) {
		$scope.current = num;
		if (num == 3 && type != "tab") {
			$scope.reviewTag = true;
		}
	}
	$scope.selectPR = function(id, desc, company) {
		console.log(id);
		$scope.selectedPosition = id;
		$scope.selectedPosition_desc = company + " - " + desc;
	}

	function reformatDate(string) {
		return new Date(moment(string).format("YYYY-MM-DD"));
	}

	//new code 250207
	// $scope.hireApplicant = function(id) {
	// 	$scope.dateHire = new Date(moment().format("YYYY-MM-DD"));
	// 	$scope.datasource = "";
	// 	$scope.poslvl = "";
	// 	$scope.poslvldesc = "";
	// 	$scope.reviewTag = false;
	// 	$scope.finish = false;
	// 	$scope.current = 1;
	// 	$scope.selectedPosition = "";
	// 	$scope.selectedPosition_desc = "PLEASE SELECT POSITION TITLE";
	// 	adminFactory.getApplicantDetails(id).then(function(result) {
	// 		$scope.hireApp = result.data[0];
	// 		//$scope.hireApp.app_bday = new Date(moment($scope.applicant.app_bday).format("YYYY-MM-DD"));
	// 		$scope.hireApp.app_bday = reformatDate($scope.applicant.app_bday);
	// 		$scope.hireApp.family = result.data.family;
	// 		$scope.hireApp.educational_background = result.data.educational_background;
	// 		$scope.hireApp.work_experience = result.data.work_experience;
	// 		x = 0;
	// 		while ($scope.hireApp.work_experience.length > x) {
	// 			$scope.hireApp.work_experience[x].app_employ_f = reformatDate($scope.hireApp.work_experience[x].app_employ_f);
	// 			$scope.hireApp.work_experience[x].app_employ_t = reformatDate($scope.hireApp.work_experience[x].app_employ_t);
	// 			x++;
	// 		}
	// 		$scope.hireApp.scholarship = result.data.scholarship;
	// 		$scope.hireApp.license_exam = result.data.license_exam;
	// 		x = 0;
	// 		while ($scope.hireApp.license_exam.length > x) {
	// 			$scope.hireApp.license_exam[x].app_exam_date = reformatDate($scope.hireApp.license_exam[x].app_exam_date);
	// 			x++;
	// 		}
	// 		$scope.hireApp.training = result.data.training;
	// 		x = 0;
	// 		while ($scope.hireApp.training.length > x) {
	// 			$scope.hireApp.training[x].app_date = reformatDate($scope.hireApp.training[x].app_date);
	// 			x++;
	// 		}
	// 		$scope.hireApp.family = result.data.family;
	// 		x = 0;
	// 		while ($scope.hireApp.family.length > x) {
	// 			$scope.hireApp.family[x].app_fam_bday = reformatDate($scope.hireApp.family[x].app_fam_bday);
	// 			if ($scope.hireApp.family[x].app_dependent == 'Y') {
	// 				$scope.hireApp.family[x].app_dependent = true;
	// 			} else {
	// 				$scope.hireApp.family[x].app_dependent = false;
	// 			}
	// 			x++;
	// 		}

	// 		$scope.hireApp.additional_info = result.data.additional_info[0];
	// 		if ($scope.hireApp.app_m_status.toUpperCase() == "SINGLE") {
	// 			$scope.hireApp.app_m_status = "S";
	// 		} else if ($scope.hireApp.app_m_status.toUpperCase() == "MARRIED") {
	// 			$scope.hireApp.app_m_status = "M";
	// 		} else if ($scope.hireApp.app_m_status.toUpperCase() == "SEPARATED") {
	// 			$scope.hireApp.app_m_status = "P";
	// 		} else if ($scope.hireApp.app_m_status.toUpperCase() == "WIDOWED") {
	// 			$scope.hireApp.app_m_status = "W";
	// 		}
	// 		$scope.hireApp.hired_by = $scope.user.userAccount;
	// 		console.log($scope.hireApp);

	// 		tplCrop = `
	// 				<div ng-hide="finish">
	// 				<h4 ng-show="selectedPosition != ''">
	// 					<strong>{{ selectedPosition_desc }}</strong>
	// 				</h4>
	// 				<div class="row">
	// 					<div class="col-md-12">
	// 						<ul class="nav nav-tabs">
	// 							<li ng-class="{ active : current == 1 }"><a ng-click="next(1, 'tab')" style="cursor: pointer;">Personnel Requisition</a></li>
	// 							<li ng-class="{ active : current == 2 }"><a ng-click="next(2, 'tab')" style="cursor: pointer;">Applicant Details</a></li>
	// 							<li ng-class="{ active : current == 3 }"><a ng-click="next(3, 'tab')" style="cursor: pointer;">Summary</a></li>
	// 						</ul>
	// 					</div>
	// 				</div>
	// 				<div class="row w3-animate-opacity" ng-show="current==1">
	// 					<div class="col-md-12">
	// 						<h4><strong>Select Position title from Personnel Requisition</strong></h4>
	// 					</div>
	// 					<div class="col-md-12" align="right">
	// 						<input type="text" class="form-control input-sm" ng-model="searchPR" style="width: 20%;"/>
	// 					</div>
	// 					<div class="col-md-12">
	// 						<table class="table table-hover" style="font-size: 12px;">
	// 							<thead>
	// 								<th>#</th>
	// 								<th>Company</th>
	// 								<th>Date Requested</th>
	// 								<th>Position Title</th>
	// 								<th>Department</th>
	// 								<th>Hiring Status</th>
	// 								<th>Requested by</th>
	// 							</thead>
	// 							<tr dir-paginate="pr in prs|filter: searchPR|itemsPerPage:10" style="cursor: pointer;" ng-class="{ success : selectedPosition == pr.id}" ng-click="selectPR(pr.id, pr.pr_position_des, pr.comp_prefix)">
	// 								<td>{{ pr.id }}</td>
	// 								<td><img src="contents/images/companies/{{pr.comp_prefix}}.png" height="20px"/></td>
	// 								<td>{{ pr.pr_date_created }}</td>
	// 								<td>{{ pr.pr_position_des }}</td>
	// 								<td>{{ pr.pr_dept_des }}</td>
	// 								<td>{{ pr.pr_qty_hired }} / {{ pr.pr_num_rqrd }}</td>
	// 								<td>{{ pr.pr_req_by }}</td>
	// 							</tr>
	// 						</table>
	// 						<dir-pagination-controls max-size="10" direction-links="true" boundary-links="true" >
	// 						</dir-pagination-controls>
	// 					</div>
	// 					<div class="col-md-12" align="right">
	// 						<button class="btn btn-primary" ng-click="next(2, 'button')">Next >></button>
	// 					</div>
	// 				</div>
	// 				<div class="row w3-animate-opacity" ng-show="current==2" style="overflow-x:hidden;overflow-y:auto; height: 80%;">
	// 					<div class="col-xs-12">
	// 						<h4><strong>Review and complete the fields</strong></h4>
	// 					</div>
	// 					<div class="col-xs-10">
	// 					<form>	
	// 						<h5><strong>Personal Data</strong></h5>
	// 						<div class="col-xs-4">
	// 							First Name *
	// 							<input type="text" class="form-control input-sm" ng-model="hireApp.app_fname" oninput="this.value = this.value.toUpperCase()" required/>
	// 						</div>
	// 						<div class="col-xs-4">
	// 							Middle Name *
	// 							<input type="text" class="form-control input-sm" ng-model="hireApp.app_mi" oninput="this.value = this.value.toUpperCase()">
	// 						</div>
	// 						<div class="col-xs-4">
	// 							Last Name *
	// 							<input type="text" class="form-control input-sm" ng-model="hireApp.app_lname" oninput="this.value = this.value.toUpperCase()">
	// 						</div>
	// 						<div class="col-xs-4">
	// 							Suffix *
	// 							<input type="text" class="form-control input-sm" ng-model="hireApp.app_suffix" oninput="this.value = this.value.toUpperCase()">
	// 						</div>
	// 						<div class="col-xs-4">
	// 							Nickname *
	// 							<input type="text" class="form-control input-sm" ng-model="hireApp.app_nname" oninput="this.value = this.value.toUpperCase()">
	// 						</div>
	// 						<div class="col-xs-4">
	// 							Age *
	// 							<input type="number" class="form-control input-sm" ng-model="hireApp.app_age" oninput="this.value = this.value.toUpperCase()">
	// 						</div>
	// 						<div class="col-xs-4">
	// 							Email Address *
	// 							<input type="text" class="form-control input-sm" ng-model="hireApp.app_email" oninput="this.value = this.value.toUpperCase()">
	// 						</div>
	// 						<div class="col-xs-4">
	// 							Birthday *
	// 							<input type="date" class="form-control input-sm" ng-model="hireApp.app_bday" oninput="this.value = this.value.toUpperCase()">
	// 						</div>
	// 						<div class="col-xs-4">
	// 							Place of Birth *
	// 							<input type="text" class="form-control input-sm" ng-model="hireApp.app_bday_place" oninput="this.value = this.value.toUpperCase()">
	// 						</div>
	// 						<div class="col-xs-4">
	// 							Religion *
	// 							<input type="text" class="form-control input-sm" ng-model="hireApp.app_religion" oninput="this.value = this.value.toUpperCase()">
	// 						</div>
	// 						<div class="col-xs-4">
	// 							Nationality *
	// 							<input type="text" class="form-control input-sm" ng-model="hireApp.app_nationality" oninput="this.value = this.value.toUpperCase()">
	// 						</div>
	// 						<div class="col-xs-4">
	// 							Marital Status *
	// 							<select class="form-control input-sm" ng-model="hireApp.app_m_status">
	// 								<option value="">-- SELECT --</option>
	// 								<option value="S">SINGLE</option>
	// 								<option value="M">MARRIED</option>
	// 								<option value="P">SEPARATED</option>
	// 								<option value="W">WIDOWED</option>
	// 							</select>
	// 						</div>
	// 						<div class="col-xs-4">
	// 							Gender *
	// 							<input type="text" class="form-control input-sm" ng-model="hireApp.app_gender" oninput="this.value = this.value.toUpperCase()">
	// 						</div>
	// 						<div class="col-xs-4">
	// 							Height *
	// 							<input type="text" class="form-control input-sm" ng-model="hireApp.app_height" oninput="this.value = this.value.toUpperCase()">
	// 						</div>
	// 						<div class="col-xs-4">
	// 							Weight *
	// 							<input type="text" class="form-control input-sm" ng-model="hireApp.app_weight" oninput="this.value = this.value.toUpperCase()">
	// 						</div>
	// 						<div class="col-xs-4">
	// 							Driver's License Number
	// 							<input type="text" class="form-control input-sm" ng-model="hireApp.app_driver_no" oninput="this.value = this.value.toUpperCase()">
	// 						</div>
	// 						<div class="col-xs-4">
	// 							SSS Number
	// 							<input type="text" class="form-control input-sm" ng-model="hireApp.app_sss" oninput="this.value = this.value.toUpperCase()">
	// 						</div>
	// 						<div class="col-xs-4">
	// 							TIN Number
	// 							<input type="text" class="form-control input-sm" ng-model="hireApp.app_tin" oninput="this.value = this.value.toUpperCase()">
	// 						</div>
	// 						<div class="col-xs-4">
	// 							HDMF Number
	// 							<input type="text" class="form-control input-sm" ng-model="hireApp.app_pagibig" oninput="this.value = this.value.toUpperCase()">
	// 						</div>
	// 						<div class="col-xs-4">
	// 							PhilHealth Number
	// 							<input type="text" class="form-control input-sm" ng-model="hireApp.app_philhealth" oninput="this.value = this.value.toUpperCase()">
	// 						</div>
	// 					</div>
	// 					<div class="col-xs-2" align="center">
	// 						<img src="contents/images/applicants/{{hireApp.applicant_id}}.png" on-error-src="contents/images/face.jpg" width="150px" height="150px" />
	// 					</div>
	// 					<div class="col-xs-10">
	// 						<div class="col-xs-12 col-sm-12 col-md-12">
	// 						<br/>
	// 						<h5><strong>City Address</strong></h5>
	// 						</div>
	// 						<div class="col-xs-12 col-sm-12 col-md-3">
	// 							House No
	// 							<input class="form-control input-sm" ng-model="hireApp.app_city_house_no" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
	// 						</div>
	// 						<div class="col-xs-12 col-sm-12 col-md-3">
	// 							Building Name
	// 							<input class="form-control input-sm" ng-model="hireApp.app_city_bldng_name" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
	// 						</div>
	// 						<div class="col-xs-12 col-sm-12 col-md-3">
	// 							Street
	// 							<input class="form-control input-sm" ng-model="hireApp.app_city_street" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
	// 						</div>
	// 						<div class="col-xs-12 col-sm-12 col-md-3">
	// 							Subdivision/ Village
	// 							<input class="form-control input-sm" ng-model="hireApp.app_city_subd" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
	// 						</div>
	// 						<div class="col-xs-12 col-sm-12 col-md-3">
	// 							Barangay
	// 							<input class="form-control input-sm" ng-model="hireApp.app_city_brngy" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
	// 						</div>
	// 						<div class="col-xs-12 col-sm-12 col-md-3">
	// 							City
	// 							<input class="form-control input-sm" ng-model="hireApp.app_city_city" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
	// 						</div>
	// 						<div class="col-xs-12 col-sm-12 col-md-3">
	// 							Province
	// 							<input class="form-control input-sm" ng-model="hireApp.app_city_prov" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
	// 						</div>
	// 						<div class="col-xs-12 col-sm-12 col-md-3">
	// 							Zipcode
	// 							<input class="form-control input-sm" ng-model="hireApp.app_city_zip" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
	// 						</div>
	// 					</div>
	// 					<div class="col-xs-10">
	// 						<div class="col-xs-12 col-sm-12 col-md-12">
	// 						<br/>
	// 						<h5><strong>Permanent Address</strong></h5>
	// 						</div>
	// 						<div class="col-xs-12 col-sm-12 col-md-3">
	// 							House No
	// 							<input class="form-control input-sm" ng-model="hireApp.app_perm_house_no" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
	// 						</div>
	// 						<div class="col-xs-12 col-sm-12 col-md-3">
	// 							Building Name
	// 							<input class="form-control input-sm" ng-model="hireApp.app_perm_bldng_name" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
	// 						</div>
	// 						<div class="col-xs-12 col-sm-12 col-md-3">
	// 							Street
	// 							<input class="form-control input-sm" ng-model="hireApp.app_perm_street" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
	// 						</div>
	// 						<div class="col-xs-12 col-sm-12 col-md-3">
	// 							Subdivision/ Village
	// 							<input class="form-control input-sm" ng-model="hireApp.app_perm_subd" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
	// 						</div>
	// 						<div class="col-xs-12 col-sm-12 col-md-3">
	// 							Barangay
	// 							<input class="form-control input-sm" ng-model="hireApp.app_perm_brngy" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
	// 						</div>
	// 						<div class="col-xs-12 col-sm-12 col-md-3">
	// 							City
	// 							<input class="form-control input-sm" ng-model="hireApp.app_perm_city" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
	// 						</div>
	// 						<div class="col-xs-12 col-sm-12 col-md-3">
	// 							Province
	// 							<input class="form-control input-sm" ng-model="hireApp.app_perm_prov" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
	// 						</div>
	// 						<div class="col-xs-12 col-sm-12 col-md-3">
	// 							Zipcode
	// 							<input class="form-control input-sm" ng-model="hireApp.app_perm_zip" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
	// 						</div>
	// 					</div>
	// 					<div class="col-xs-12">
	// 						<h5><strong>Employee Official Work Schedule</strong></h5>
	// 						<div class="col-xs-4">
	// 							Select Schedule:
	// 							<select style="width: 100%;" ng-model="hireApp.group_code" class="form-control input-sm">
    //               <option ng-repeat="user in sched_hdr" ng-model="hireApp.group_code" value="{{user.group_code}}">
    //                  {{user.group_code}} - {{user.group_description}}
    //               </option>
    //             </select>
	// 						</div>
	// 						<div>
	// 							<button class="btn btn-primary" ng-click="viewSchedule"><i class="fa fa-user"></i>&nbsp; View Schedules</button>
	// 						</div>
	// 					</div>
						

	// 					<div class="col-xs-12">
	// 						<h5><strong>Contact Person in case of Emergency</strong></h5>
	// 						<div class="col-xs-4">
	// 							Name
	// 							<input type="text" class="form-control input-sm" ng-model="hireApp.app_e_name" oninput="this.value = this.value.toUpperCase()"/>
	// 						</div>
	// 						<div class="col-xs-4">
	// 							Contact No.
	// 							<input type="text" class="form-control input-sm" ng-model="hireApp.app_e_number" oninput="this.value = this.value.toUpperCase()"/>
	// 						</div>
	// 						<div class="col-xs-4">
	// 							Relationship
	// 							<input type="text" class="form-control input-sm" ng-model="hireApp.app_e_notes" oninput="this.value = this.value.toUpperCase()"/>
	// 						</div>

	// 						<div class="col-xs-4">
	// 							Name
	// 							<input type="text" class="form-control input-sm" ng-model="hireApp.app_e_name2" oninput="this.value = this.value.toUpperCase()"/>
	// 						</div>
	// 						<div class="col-xs-4">
	// 							Contact No.
	// 							<input type="text" class="form-control input-sm" ng-model="hireApp.app_e_number2" oninput="this.value = this.value.toUpperCase()"/>
	// 						</div>
	// 						<div class="col-xs-4">
	// 							Relationship
	// 							<input type="text" class="form-control input-sm" ng-model="hireApp.app_e_notes2" oninput="this.value = this.value.toUpperCase()"/>
	// 						</div>
	// 					</div>
	// 					<div class="col-xs-12">
	// 						<h5><strong>Family Members</strong></h5>
	// 						<table class="table table-hover" style="font-size: 12px;">
	// 							<tr>
	// 								<td>Name</td>
	// 								<td>Birthday</td>
	// 								<td>Age</td>
	// 								<td>Address</td>
	// 								<td>Occupation</td>
	// 								<td>Phone Number</td>
	// 								<td>Relationship</td>
	// 								<td>Dependent</td>
	// 								<td></td>
	// 							</tr>
	// 							<tr ng-repeat="fam in hireApp.family">
	// 								<td><input type="text" class="form-control input-sm" ng-model="fam.app_fam_name" oninput="this.value = this.value.toUpperCase()"></td>
	// 								<td><input type="date" class="form-control input-sm" ng-model="fam.app_fam_bday"></td>
	// 								<td><input type="number" class="form-control input-sm" ng-model="fam.app_fam_age"></td>
	// 								<td><input type="text" class="form-control input-sm" ng-model="fam.app_fam_add" oninput="this.value = this.value.toUpperCase()"></td>
	// 								<td><input type="text" class="form-control input-sm" ng-model="fam.app_fam_occupation" oninput="this.value = this.value.toUpperCase()"></td>
	// 								<td><input type="text" class="form-control input-sm" ng-model="fam.app_contact_no" oninput="this.value = this.value.toUpperCase()"></td>
	// 								<td><input type="text" class="form-control input-sm" ng-model="fam.app_relation_to" oninput="this.value = this.value.toUpperCase()"></td>
	// 								<td align="center"><input type="checkbox" ng-model="fam.app_dependent"></td>
	// 								<td><i class="fa fa-minus" ng-click="removeItemHiring($index, 'family')" title="Remove" style="cursor: pointer;"></i></td>
	// 							</tr>
	// 							<tr ng-if="hireApp.family.length == 0">
	// 								<td colspan="7">No Records Found</td>
	// 							</tr>
	// 						</table>
	// 						<button class="btn btn-primary" ng-click="addRow('hire_family_members')">Add</button>
	// 					</div>
						
	// 					<div class="col-xs-12">
	// 						<h5><strong>Educational Background</strong></h5>
	// 						<div class="col-xs-12">
	// 							<table class="table table-hover" style="font-size: 12px;">
	// 								<tr>
	// 									<td>Education Level</td>
	// 									<td>Name of School/University</td>
	// 									<td>Year Started</td>
	// 									<td>Year Ended</td>
	// 									<td>Year Graduated</td>
	// 									<td>Course</td>
	// 									<td></td>
	// 								</tr>
	// 								<tr ng-repeat="educ in hireApp.educational_background">
	// 									<td>
	// 										<select style="background-color:#FFF; width:125px;" ng-model="educ.app_edu_level" class="form-control input-sm" oninput="this.value = this.value.toUpperCase()">
    //                       <option value="ELEMENTARY" ng-selected="educ.app_edu_level == 'ELEMENTARY'">ELEMENTARY</option>
    //                       <option value="HIGH SCHOOL" ng-selected="educ.app_edu_level == 'HIGH SCHOOL'">HIGH SCHOOL</option>
    //                       <option value="SENIOR HIGH SCHOOL" ng-selected="educ.app_edu_level == 'SENIOR HIGH SCHOOL'">SENIOR HIGH SCHOOL</option>
    //                       <option value="VOCATIONAL" ng-selected="educ.app_edu_level == 'VOCATIONAL'">VOCATIONAL</option>
    //                       <option value="COLLEGE" ng-selected="educ.app_edu_level == 'COLLEGE'">COLLEGE</option>
    //                       <option value="MASTER'S" ng-selected="educ.app_edu_level == 'MASTER'S'">MASTER'S</option>
    //                       <option value="DOCTORATE (PHD)" ng-selected="educ.app_edu_level == 'DOCTORATE (PHD)'">DOCTORATE (PHD)</option>
    //                   </select>
											
	// 									</td>
	// 									<td><input type="text" class="form-control input-sm" ng-model="educ.app_edu_name" oninput="this.value = this.value.toUpperCase()"></td>
	// 									<td><input type="text" class="form-control input-sm" ng-model="educ.app_year_started" oninput="this.value = this.value.toUpperCase()"></td>
	// 									<td><input type="text" class="form-control input-sm" ng-model="educ.app_year_ended" oninput="this.value = this.value.toUpperCase()"></td>
	// 									<td><input type="text" class="form-control input-sm" ng-model="educ.app_course" oninput="this.value = this.value.toUpperCase()"></td>
	// 									<td><input type="text" class="form-control input-sm" ng-model="educ.app_grad_year" oninput="this.value = this.value.toUpperCase()"></td>
	// 									<td><i class="fa fa-minus" ng-click="removeItemHiring($index, 'educational_background')" title="Remove" style="cursor: pointer;"></i></td>
	// 								</tr>
	// 								<tr ng-if="hireApp.educational_background.length == 0">
	// 									<td colspan="5">No Records Found</td>
	// 								</tr>
	// 							</table>
	// 							<button class="btn btn-primary" ng-click="addRow('hire_educational_background')">Add</button>
	// 						</div>
	// 					</div>
	// 					<div class="col-xs-12">
	// 						<h5><strong>Work Experience</strong></h5>
	// 						<div class="col-xs-12">
	// 							<table class="table table-hover" style="font-size: 12px;">
	// 								<tr>
	// 									<td>Employer's Name</td>
	// 									<td>Last Position Held</td>
	// 									<td>Employed From</td>
	// 									<td>Employed To</td>
	// 									<td>Last Salary Held</td>
	// 									<td>Responsibilities</td>
	// 									<td></td>
	// 								</tr>
	// 								<tr ng-repeat="work in hireApp.work_experience">
	// 									<td><input type="text" class="form-control input-sm" ng-model="work.app_emp_name" oninput="this.value = this.value.toUpperCase()"></td>
	// 									<td><input type="text" class="form-control input-sm" ng-model="work.app_last_post" oninput="this.value = this.value.toUpperCase()"></td>
	// 									<td><input type="date" class="form-control input-sm" ng-model="work.app_employ_f" oninput="this.value = this.value.toUpperCase()"></td>
	// 									<td><input type="date" class="form-control input-sm" ng-model="work.app_employ_t" oninput="this.value = this.value.toUpperCase()"></td>
	// 									<td><input type="text" class="form-control input-sm" ng-model="work.app_salary" oninput="this.value = this.value.toUpperCase()"></td>
	// 									<td><input type="text" class="form-control input-sm" ng-model="work.app_responsibility" oninput="this.value = this.value.toUpperCase()"></td>
	// 									<td><i class="fa fa-minus" ng-click="removeItemHiring($index, 'work_experience')" title="Remove" style="cursor: pointer;"></i></td>
	// 								</tr>
	// 								<tr ng-if="hireApp.work_experience.length == 0">
	// 									<td colspan="7">No Records Found</td>
	// 								</tr>
	// 							</table>
	// 							<button class="btn btn-primary" ng-click="addRow('hire_work_experience')">Add</button>
	// 						</div>
	// 					</div>
	// 					<div class="col-xs-12">
	// 						<h5><strong>Training's Attended</strong></h5>
	// 						<table class="table table-hover" style="font-size: 12px;">
	// 							<tr>
	// 								<td>Title</td>
	// 								<td>Conducted by</td>
	// 								<td>Date</td>
	// 								<td>Place</td>
	// 								<td></td>
	// 							</tr>
	// 							<tr ng-repeat="training in hireApp.training">
	// 								<td><input type="text" class="form-control input-sm" ng-model="training.app_title" oninput="this.value = this.value.toUpperCase()"></td>
	// 								<td><input type="text" class="form-control input-sm" ng-model="training.app_conducted_by" oninput="this.value = this.value.toUpperCase()"></td>
	// 								<td><input type="date" class="form-control input-sm" ng-model="training.app_date" oninput="this.value = this.value.toUpperCase()"></td>
	// 								<td><input type="text" class="form-control input-sm" ng-model="training.app_where" oninput="this.value = this.value.toUpperCase()"></td>
	// 								<td><i class="fa fa-minus" ng-click="removeItemHiring($index, 'training')" title="Remove" style="cursor: pointer;"></i></td>
	// 							</tr>
	// 							<tr ng-if="hireApp.training.length == 0">
	// 								<td colspan="4">No Records Found</td>
	// 							</tr>
	// 						</table>
	// 						<button class="btn btn-primary" ng-click="addRow('hire_training')">Add</button>
	// 					</div>
	// 					<div class="col-md-12" align="right">
						
	// 						<button class="btn btn-primary" ng-click="next(3, 'button')">Review and accept </button>
	// 					</div>
	// 				</div>
	// 				</form>
	// 				<div class="row w3-animate-opacity" ng-show="current==3">
	// 					<div class="col-md-12">
	// 						<h4><strong>Summary</strong></h4>
	// 					</div>
	// 					<div class="col-md-12">
	// 						<table class="table" style="font-size: 12px;">
	// 							<thead>
	// 								<th width="10%">#</th>
	// 								<th width="20%">Status</th>
	// 								<th width="70%" colspan="2">Remarks</th>
	// 							</thead>
	// 							<tbody>
	// 								<tr>
	// 									<td>1</td>
	// 									<td>
	// 										<i class="fa fa-check" style="color: green;" ng-if="selectedPosition != ''"></i>
	// 										<i class="fa fa-times" style="color: red;" ng-if="selectedPosition == ''"></i>
	// 									</td>
	// 									<td colspan="2">{{ selectedPosition_desc }}</td>
	// 								</tr>
	// 								<tr>
	// 									<td>2</td>
	// 									<td>
	// 										<i class="fa fa-check" style="color: green;" ng-if="reviewTag"></i>
	// 										<i class="fa fa-times" style="color: red;" ng-if="!reviewTag"></i>
	// 									</td>
	// 									<td colspan="2">
	// 										<p ng-if="reviewTag">
	// 											APPLICANT DETAILS HAS BEEN REVIEWED BY {{ user.userFName + " " + user.userLName }}
	// 										</p>
	// 										<p ng-if="!reviewTag">
	// 											PLEASE REVIEW APPLICANT DETAILS
	// 										</p>
	// 									</td>
	// 								</tr>
	// 								<tr>
	// 									<td>3</td>
	// 									<td>
	// 										<i class="fa fa-check" style="color: green;" ng-if="datasource != ''"></i>
	// 										<i class="fa fa-times" style="color: red;" ng-if="datasource == ''"></i>
	// 									</td>
	// 									<td colspan="2">
	// 										<div class="col-md-6 nopadding">
	// 											SELECT PAYROLL DATABASE 
	// 										</div>
	// 										<div class="col-md-6 nopadding">
	// 											<select class="form-control input-sm" ng-model="datasource">
	// 												<option ng-repeat="dt in datasources" value="{{dt.datasource_name}}">{{ dt.datasource_desc }}</option>
	// 											</select>
	// 										</div>
											
											
	// 									</td>
	// 								</tr>
	// 								<tr>
	// 									<td>3</td>
	// 									<td>
	// 										<i class="fa fa-check" style="color: green;" ng-if="poslvl != ''"></i>
	// 										<i class="fa fa-times" style="color: red;" ng-if="poslvl == ''"></i>
	// 									</td>
	// 									<td>
	// 										<div class="col-md-6 nopadding">
	// 											SELECT POSITION LEVEL 
	// 										</div>
											
	// 										<div class="col-md-6 nopadding">
	// 											<select class="form-control input-sm" ng-model="poslvl" ng-blur="changePoslvl(poslvl)">
	// 												<option ng-repeat="dt in position_level" value="{{dt.level_code}}"> {{dt.level_code}}  </option>
	// 											</select>
	// 										</div>
	// 									</td>
	// 									<td>
	// 										<div class="col-md-6 nopadding">
	// 											POSITION LEVEL DESCRIPTION
	// 										</div>
											
	// 										<div class="col-md-6 nopadding">
	// 											<input type="text" class="form-control input-sm" ng-model="poslvldesc" disabled/>
	// 										</div>
	// 									</td>
	// 								</tr>
	// 								<tr>
	// 								<td></td>
	// 								<td colspan="2">
	// 										<div class="col-md-6 nopadding">
	// 											<br/>
	// 											HIRING DATE
	// 										</div>
	// 										<div class="col-md-6 nopadding">
	// 											<br/>
	// 											<input type="date" class="form-control input-sm" ng-model="dateHire" />
	// 										</div>
	// 									</td>
	// 								</tr>
	// 							</tbody>
	// 						</table>
	// 					</div>
	// 					<div class="col-md-12" align="right">
	// 						<button class="btn btn-primary" ng-show="selectedPosition != '' && reviewTag && poslvl != ''" ng-click="proceedApproval(hireApp)">Finish</button-->
	// 						<!--button class="btn btn-primary" ng-show="selectedPosition != '' && reviewTag && poslvl != ''" ng-click="proceedHiringQA(hireApp)">Finish</button-->
	// 					</div>
	// 				</div>
	// 			</div>
	// 			<div align="center" ng-show="finish">
	// 				<p><i class="fa fa-circle-o-notch w3-spin" style="font-size:50px"></i></p>
	// 				<h4>Processing, please wait</h4>
	// 			</div>
	// 			`;

	// 		var template = angular.element(tplCrop);
	// 		var linkFn = $compile(template);
	// 		var html = linkFn($scope);

	// 		bootbox.dialog({
	// 			size: "large",
	// 			message: html,
	// 			onEscape: true
	// 		});
	// 	})
	// }

	$scope.hireApplicant = function(id,checkIfValid) {

	if(checkIfValid){
		$scope.searchPR="";
		$scope.dateHire = new Date(moment().format("YYYY-MM-DD"));
		$scope.datasource = "";
		$scope.poslvl = "";
		$scope.poslvldesc = "";
		$scope.reviewTag = false;
		$scope.finish = false;
		$scope.current = 1;
		$scope.selectedPosition = "";
		$scope.selectedPosition_desc = "PLEASE SELECT POSITION TITLE";
		adminFactory.getApplicantDetails(id).then(function(result) {
			$scope.hireApp = result.data[0];
			//$scope.hireApp.app_bday = new Date(moment($scope.applicant.app_bday).format("YYYY-MM-DD"));
			$scope.hireApp.app_bday = reformatDate($scope.applicant.app_bday);
			$scope.hireApp.family = result.data.family;
			$scope.hireApp.educational_background = result.data.educational_background;
			$scope.hireApp.work_experience = result.data.work_experience;
			x = 0;
			while ($scope.hireApp.work_experience.length > x) {
				$scope.hireApp.work_experience[x].app_employ_f = reformatDate($scope.hireApp.work_experience[x].app_employ_f);
				$scope.hireApp.work_experience[x].app_employ_t = reformatDate($scope.hireApp.work_experience[x].app_employ_t);
				x++;
			}
			$scope.hireApp.scholarship = result.data.scholarship;
			$scope.hireApp.license_exam = result.data.license_exam;
			x = 0;
			while ($scope.hireApp.license_exam.length > x) {
				$scope.hireApp.license_exam[x].app_exam_date = reformatDate($scope.hireApp.license_exam[x].app_exam_date);
				x++;
			}
			$scope.hireApp.training = result.data.training;
			x = 0;
			while ($scope.hireApp.training.length > x) {
				$scope.hireApp.training[x].app_date = reformatDate($scope.hireApp.training[x].app_date);
				x++;
			}
			$scope.hireApp.family = result.data.family;
			x = 0;
			while ($scope.hireApp.family.length > x) {
				$scope.hireApp.family[x].app_fam_bday = reformatDate($scope.hireApp.family[x].app_fam_bday);
				if ($scope.hireApp.family[x].app_dependent == 'Y') {
					$scope.hireApp.family[x].app_dependent = true;
				} else {
					$scope.hireApp.family[x].app_dependent = false;
				}
				x++;
			}

			$scope.hireApp.additional_info = result.data.additional_info[0];
			if ($scope.hireApp.app_m_status.toUpperCase() == "SINGLE") {
				$scope.hireApp.app_m_status = "S";
			} else if ($scope.hireApp.app_m_status.toUpperCase() == "MARRIED") {
				$scope.hireApp.app_m_status = "M";
			} else if ($scope.hireApp.app_m_status.toUpperCase() == "SEPARATED") {
				$scope.hireApp.app_m_status = "P";
			} else if ($scope.hireApp.app_m_status.toUpperCase() == "WIDOWED") {
				$scope.hireApp.app_m_status = "W";
			}
			$scope.hireApp.hired_by = $scope.user.userAccount;
			console.log($scope.hireApp);
			
		

			tplCrop = `
					<div ng-hide="finish">
					<h4 ng-show="selectedPosition != ''">
						<strong>{{ selectedPosition_desc }}</strong>
					</h4>
					<div class="row">
						<div class="col-md-12">
							<ul class="nav nav-tabs">
								<li ng-class="{ active : current == 1 }"><a ng-click="next(1, 'tab')" style="cursor: pointer;">Personnel Requisition</a></li>
								<li ng-class="{ active : current == 2 }"><a ng-click="next(2, 'tab')" style="cursor: pointer;">Applicant Details</a></li>
								<li ng-class="{ active : current == 3 }"><a ng-click="next(3, 'tab')" style="cursor: pointer;">Summary</a></li>
							</ul>
						</div>
					</div>
					<div class="row w3-animate-opacity" ng-show="current==1">
						<div class="col-md-12">
							<h4><strong>Select Position title from Personnel Requisition</strong></h4>
						</div>
						<div class="col-md-12" align="right">
							<input type="text" class="form-control input-sm" ng-model="searchPR" style="width: 20%;"/>
						</div>
						<div class="col-md-12">
							<table class="table table-hover" style="font-size: 12px;">
								<thead>
									<th>#</th>
									<th>Company</th>
									<th>Date Requested</th>
									<th>Position Title</th>
									<th>Department</th>
									<th>Division</th>
									<th>Section</th>
									<th>Location</th>
									<th>Hiring Status</th>
									<th>Requested by</th>
								</thead>
								<tr dir-paginate="pr in prs|filter: searchPR|itemsPerPage:10" style="cursor: pointer;" ng-class="{ success : selectedPosition == pr.id}" ng-click="selectPR(pr.id, pr.pr_position_des, pr.comp_prefix,pr.branch_id, pr.branch_name)">
									<td>{{ pr.id }}</td>
									<td><img src="contents/images/companies/{{pr.comp_prefix}}.png" height="20px"/></td>
									<td>{{ pr.pr_date_created }}</td>
									<td>{{ pr.pr_position_des }}</td>
									<td>{{ pr.pr_dept_des }}</td>
									<td>{{ pr.pr_div_des }}</td>
									<td>{{ pr.sect_name }}</td>
									<td>{{ pr.branch_id }}{{pr.branch_name}}</td>
									<td>{{ pr.pr_qty_hired }} / {{ pr.pr_num_rqrd }}</td>
									<td>{{ pr.pr_req_by }}</td>
								</tr>
							</table>
							<dir-pagination-controls max-size="10" direction-links="true" boundary-links="true" >
							</dir-pagination-controls>
						</div>
						<div class="col-md-12" align="right">
							<button class="btn btn-primary" ng-click="next(2, 'button')">Next >></button>
						</div>
					</div>
					<div class="row w3-animate-opacity" ng-show="current==2" style="overflow-x:hidden;overflow-y:auto; height: 80%;">
						<div class="col-xs-12">
							<h4><strong>Review and complete the fields</strong></h4>
						</div>
						<div class="col-xs-10">
						<form>	
							<h5><strong>Personal Data</strong></h5>
							<div class="col-xs-4">
								First Name *
								<input type="text" class="form-control input-sm" ng-model="hireApp.app_fname" oninput="this.value = this.value.toUpperCase()" required/>
							</div>
							<div class="col-xs-4">
								Middle Name *
								<input type="text" class="form-control input-sm" ng-model="hireApp.app_mi" oninput="this.value = this.value.toUpperCase()">
							</div>
							<div class="col-xs-4">
								Last Name *
								<input type="text" class="form-control input-sm" ng-model="hireApp.app_lname" oninput="this.value = this.value.toUpperCase()">
							</div>
							<div class="col-xs-4">
								Suffix *
								<input type="text" class="form-control input-sm" ng-model="hireApp.app_suffix" oninput="this.value = this.value.toUpperCase()">
							</div>
							<div class="col-xs-4">
								Nickname *
								<input type="text" class="form-control input-sm" ng-model="hireApp.app_nname" oninput="this.value = this.value.toUpperCase()">
							</div>
							<div class="col-xs-4">
								Age *
								<input type="number" class="form-control input-sm" ng-model="hireApp.app_age" oninput="this.value = this.value.toUpperCase()">
							</div>
							<div class="col-xs-4">
								Email Address *
								<input type="text" class="form-control input-sm" ng-model="hireApp.app_email" oninput="this.value = this.value.toUpperCase()">
							</div>
							<div class="col-xs-4">
								Birthday *
								<input type="date" class="form-control input-sm" ng-model="hireApp.app_bday" oninput="this.value = this.value.toUpperCase()">
							</div>
							<div class="col-xs-4">
								Place of Birth *
								<input type="text" class="form-control input-sm" ng-model="hireApp.app_bday_place" oninput="this.value = this.value.toUpperCase()">
							</div>
							<div class="col-xs-4">
								Religion *
								<input type="text" class="form-control input-sm" ng-model="hireApp.app_religion" oninput="this.value = this.value.toUpperCase()">
							</div>
							<div class="col-xs-4">
								Nationality *
								<input type="text" class="form-control input-sm" ng-model="hireApp.app_nationality" oninput="this.value = this.value.toUpperCase()">
							</div>
							<div class="col-xs-4">
								Marital Status *
								<select class="form-control input-sm" ng-model="hireApp.app_m_status">
									<option value="">-- SELECT --</option>
									<option value="S">SINGLE</option>
									<option value="M">MARRIED</option>
									<option value="P">SEPARATED</option>
									<option value="W">WIDOWED</option>
								</select>
							</div>
							<div class="col-xs-4">
								Gender *
								<input type="text" class="form-control input-sm" ng-model="hireApp.app_gender" oninput="this.value = this.value.toUpperCase()">
							</div>
							<div class="col-xs-4">
								Height *
								<input type="text" class="form-control input-sm" ng-model="hireApp.app_height" oninput="this.value = this.value.toUpperCase()">
							</div>
							<div class="col-xs-4">
								Weight *
								<input type="text" class="form-control input-sm" ng-model="hireApp.app_weight" oninput="this.value = this.value.toUpperCase()">
							</div>
							<div class="col-xs-4">
								Driver's License Number
								<input type="text" class="form-control input-sm" ng-model="hireApp.app_driver_no" oninput="this.value = this.value.toUpperCase()">
							</div>
							<div class="col-xs-4">
								SSS Number
								<input type="text" class="form-control input-sm" ng-model="hireApp.app_sss" oninput="this.value = this.value.toUpperCase()">
							</div>
							<div class="col-xs-4">
								TIN Number
								<input type="text" class="form-control input-sm" ng-model="hireApp.app_tin" oninput="this.value = this.value.toUpperCase()">
							</div>
							<div class="col-xs-4">
								HDMF Number
								<input type="text" class="form-control input-sm" ng-model="hireApp.app_pagibig" oninput="this.value = this.value.toUpperCase()">
							</div>
							<div class="col-xs-4">
								PhilHealth Number
								<input type="text" class="form-control input-sm" ng-model="hireApp.app_philhealth" oninput="this.value = this.value.toUpperCase()">
							</div>
						</div>
						<div class="col-xs-2" align="center">
							<img src="contents/images/applicants/{{hireApp.applicant_id}}.png" on-error-src="contents/images/face.jpg" width="150px" height="150px" />
						</div>
						<div class="col-xs-10">
							<div class="col-xs-12 col-sm-12 col-md-12">
							<br/>
							<h5><strong>City Address</strong></h5>
							</div>
							<div class="col-xs-12 col-sm-12 col-md-3">
								House No
								<input class="form-control input-sm" ng-model="hireApp.app_city_house_no" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
							</div>
							<div class="col-xs-12 col-sm-12 col-md-3">
								Building Name
								<input class="form-control input-sm" ng-model="hireApp.app_city_bldng_name" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
							</div>
							<div class="col-xs-12 col-sm-12 col-md-3">
								Street
								<input class="form-control input-sm" ng-model="hireApp.app_city_street" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
							</div>
							<div class="col-xs-12 col-sm-12 col-md-3">
								Subdivision/ Village
								<input class="form-control input-sm" ng-model="hireApp.app_city_subd" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
							</div>
							<div class="col-xs-12 col-sm-12 col-md-3">
								Barangay
								<input class="form-control input-sm" ng-model="hireApp.app_city_brngy" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
							</div>
							<div class="col-xs-12 col-sm-12 col-md-3">
								City
								<input class="form-control input-sm" ng-model="hireApp.app_city_city" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
							</div>
							<div class="col-xs-12 col-sm-12 col-md-3">
								Province
								<input class="form-control input-sm" ng-model="hireApp.app_city_prov" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
							</div>
							<div class="col-xs-12 col-sm-12 col-md-3">
								Zipcode
								<input class="form-control input-sm" ng-model="hireApp.app_city_zip" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
							</div>
						</div>
						<div class="col-xs-10">
							<div class="col-xs-12 col-sm-12 col-md-12">
							<br/>
							<h5><strong>Permanent Address</strong></h5>
							</div>
							<div class="col-xs-12 col-sm-12 col-md-3">
								House No
								<input class="form-control input-sm" ng-model="hireApp.app_perm_house_no" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
							</div>
							<div class="col-xs-12 col-sm-12 col-md-3">
								Building Name
								<input class="form-control input-sm" ng-model="hireApp.app_perm_bldng_name" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
							</div>
							<div class="col-xs-12 col-sm-12 col-md-3">
								Street
								<input class="form-control input-sm" ng-model="hireApp.app_perm_street" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
							</div>
							<div class="col-xs-12 col-sm-12 col-md-3">
								Subdivision/ Village
								<input class="form-control input-sm" ng-model="hireApp.app_perm_subd" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
							</div>
							<div class="col-xs-12 col-sm-12 col-md-3">
								Barangay
								<input class="form-control input-sm" ng-model="hireApp.app_perm_brngy" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
							</div>
							<div class="col-xs-12 col-sm-12 col-md-3">
								City
								<input class="form-control input-sm" ng-model="hireApp.app_perm_city" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
							</div>
							<div class="col-xs-12 col-sm-12 col-md-3">
								Province
								<input class="form-control input-sm" ng-model="hireApp.app_perm_prov" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
							</div>
							<div class="col-xs-12 col-sm-12 col-md-3">
								Zipcode
								<input class="form-control input-sm" ng-model="hireApp.app_perm_zip" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
							</div>
						</div>
						<div class="col-xs-12">
							<h5><strong>Employee Official Work Schedule</strong></h5>
							<div class="col-xs-4">
								Select Schedule:
								<select style="width: 100%;" ng-model="hireApp.group_code" class="form-control input-sm">
                  <option ng-repeat="user in sched_hdr" ng-model="hireApp.group_code" value="{{user.group_code}}">
                     {{user.group_code}} - {{user.group_description}}
                  </option>
                </select>
							</div>
							<div>
								<button class="btn btn-primary" ng-click="viewSchedule"><i class="fa fa-user"></i>&nbsp; View Schedules</button>
							</div>
						</div>
						

						<div class="col-xs-12">
							<h5><strong>Contact Person in case of Emergency</strong></h5>
							<div class="col-xs-4">
								Name
								<input type="text" class="form-control input-sm" ng-model="hireApp.app_e_name" oninput="this.value = this.value.toUpperCase()"/>
							</div>
							<div class="col-xs-4">
								Contact No.
								<input type="text" class="form-control input-sm" ng-model="hireApp.app_e_number" oninput="this.value = this.value.toUpperCase()"/>
							</div>
							<div class="col-xs-4">
								Relationship
								<input type="text" class="form-control input-sm" ng-model="hireApp.app_e_notes" oninput="this.value = this.value.toUpperCase()"/>
							</div>

							<div class="col-xs-4">
								Name
								<input type="text" class="form-control input-sm" ng-model="hireApp.app_e_name2" oninput="this.value = this.value.toUpperCase()"/>
							</div>
							<div class="col-xs-4">
								Contact No.
								<input type="text" class="form-control input-sm" ng-model="hireApp.app_e_number2" oninput="this.value = this.value.toUpperCase()"/>
							</div>
							<div class="col-xs-4">
								Relationship
								<input type="text" class="form-control input-sm" ng-model="hireApp.app_e_notes2" oninput="this.value = this.value.toUpperCase()"/>
							</div>
						</div>
						<div class="col-xs-12">
							<h5><strong>Family Members</strong></h5>
							<table class="table table-hover" style="font-size: 12px;">
								<tr>
									<td>Name</td>
									<td>Birthday</td>
									<td>Age</td>
									<td>Address</td>
									<td>Occupation</td>
									<td>Phone Number</td>
									<td>Relationship</td>
									<td>Dependent</td>
									
								</tr>
								<tr ng-repeat="fam in hireApp.family">
									<td><input type="text" class="form-control input-sm" ng-model="fam.app_fam_name" oninput="this.value = this.value.toUpperCase()"></td>
									<td><input type="date" class="form-control input-sm" ng-model="fam.app_fam_bday"></td>
									<td><input type="number" class="form-control input-sm" ng-model="fam.app_fam_age"></td>
									<td><input type="text" class="form-control input-sm" ng-model="fam.app_fam_add" oninput="this.value = this.value.toUpperCase()"></td>
									<td><input type="text" class="form-control input-sm" ng-model="fam.app_fam_occupation" oninput="this.value = this.value.toUpperCase()"></td>
									<td><input type="text" class="form-control input-sm" ng-model="fam.app_contact_no" oninput="this.value = this.value.toUpperCase()"></td>
									<td><input type="text" class="form-control input-sm" ng-model="fam.app_relation_to" oninput="this.value = this.value.toUpperCase()"></td>
									<td align="center"><input type="checkbox" ng-model="fam.app_dependent"></td>
									
								</tr>
								<tr ng-if="hireApp.family.length == 0">
									<td colspan="7">No Records Found</td>
								</tr>
							</table>
							
						</div>
						
						<div class="col-xs-12">
							<h5><strong>Educational Background</strong></h5>
							<div class="col-xs-12">
								<table class="table table-hover" style="font-size: 12px;">
								<tr>
									<td>Education Level</td>
									<td>Name of School/University</td>
									<td>Year Started</td>
									<td>Year Ended</td>
									<td>Year Graduated</td>
									<td>Course</td>
									
								</tr>
								<tr ng-repeat="educ in hireApp.educational_background">
									<td><select class="form-control input-sm" 
												ng-model="educ.app_edu_level" 
												ng-change="educ.app_edu_level = educ.app_edu_level.toUpperCase()">
											<option ng-repeat="educlvl in educationlvls" 
													ng-value="educlvl">{{ educlvl }}</option>
										</select>
									</td>
									<td><input type="text" class="form-control input-sm" ng-model="educ.app_edu_name" oninput="this.value = this.value.toUpperCase()"></td>
									<td><input type="text" class="form-control input-sm" ng-model="educ.app_year_started" oninput="this.value = this.value.toUpperCase()"></td>
									<td><input type="text" class="form-control input-sm" ng-model="educ.app_year_ended" oninput="this.value = this.value.toUpperCase()"></td>
									<td><input type="text" class="form-control input-sm" ng-model="educ.app_course" oninput="this.value = this.value.toUpperCase()"></td>
									<td><input type="text" class="form-control input-sm" ng-model="educ.app_grad_year" oninput="this.value = this.value.toUpperCase()"></td>
									
								</tr>
								<tr ng-if="hireApp.educational_background.length == 0">
									<td colspan="5">No Records Found</td>
								</tr>
								</table>
								
							</div>
						</div>
						<div class="col-xs-12">
							<h5><strong>Work Experience</strong></h5>
							<div class="col-xs-12">
								<table class="table table-hover" style="font-size: 12px;">
									<tr>
										<td>Employer's Name</td>
										<td>Last Position Held</td>
										<td>Employed From</td>
										<td>Employed To</td>
										<td>Last Salary Held</td>
										<td>Responsibilities</td>
									
									</tr>
									<tr ng-repeat="work in hireApp.work_experience">
										<td><input type="text" class="form-control input-sm" ng-model="work.app_emp_name" oninput="this.value = this.value.toUpperCase()"></td>
										<td><input type="text" class="form-control input-sm" ng-model="work.app_last_post" oninput="this.value = this.value.toUpperCase()"></td>
										<td><input type="date" class="form-control input-sm" ng-model="work.app_employ_f" oninput="this.value = this.value.toUpperCase()"></td>
										<td><input type="date" class="form-control input-sm" ng-model="work.app_employ_t" oninput="this.value = this.value.toUpperCase()"></td>
										<td><input type="text" class="form-control input-sm" ng-model="work.app_salary" oninput="this.value = this.value.toUpperCase()"></td>
										<td><input type="text" class="form-control input-sm" ng-model="work.app_responsibility" oninput="this.value = this.value.toUpperCase()"></td>
										
									</tr>
									<tr ng-if="hireApp.work_experience.length == 0">
										<td colspan="7">No Records Found</td>
									</tr>
								</table>
							</div>
						</div>
						<div class="col-xs-12">
							<h5><strong>Training's Attended</strong></h5>
							<table class="table table-hover" style="font-size: 12px;">
								<tr>
									<td>Title</td>
									<td>Conducted by</td>
									<td>Date</td>
									<td>Place</td>
								
								</tr>
								<tr ng-repeat="training in hireApp.training">
									<td><input type="text" class="form-control input-sm" ng-model="training.app_title" oninput="this.value = this.value.toUpperCase()"></td>
									<td><input type="text" class="form-control input-sm" ng-model="training.app_conducted_by" oninput="this.value = this.value.toUpperCase()"></td>
									<td><input type="date" class="form-control input-sm" ng-model="training.app_date" oninput="this.value = this.value.toUpperCase()"></td>
									<td><input type="text" class="form-control input-sm" ng-model="training.app_where" oninput="this.value = this.value.toUpperCase()"></td>
									
								<tr ng-if="hireApp.training.length == 0">
									<td colspan="4">No Records Found</td>
								</tr>
							</table>
							
						</div>
					
						<div class="col-md-12" align="right">
						
							<button class="btn btn-primary" ng-click="next(3, 'button')">Review and accept </button>
						</div>
					</div>
					</form>
					<div class="row w3-animate-opacity" ng-show="current==3">
						<div class="col-md-12">
							<h4><strong>Summary</strong></h4>
						</div>
						<div class="col-md-12">
							<table class="table" style="font-size: 12px;">
								<thead>
									<th width="10%">#</th>
									<th width="20%">Status</th>
									<th width="70%" colspan="2">Remarks</th>
								</thead>
								<tbody>
									<tr>
										<td>1</td>
										<td>
											<i class="fa fa-check" style="color: green;" ng-if="selectedPosition != ''"></i>
											<i class="fa fa-times" style="color: red;" ng-if="selectedPosition == ''"></i>
										</td>
										<td colspan="2">{{ selectedPosition_desc }}</td>
									</tr>
									<tr>
										<td>2</td>
										<td>
											<i class="fa fa-check" style="color: green;" ng-if="reviewTag"></i>
											<i class="fa fa-times" style="color: red;" ng-if="!reviewTag"></i>
										</td>
										<td colspan="2">
											<p ng-if="reviewTag">
												APPLICANT DETAILS HAS BEEN REVIEWED BY {{ user.userFName + " " + user.userLName }}
											</p>
											<p ng-if="!reviewTag">
												PLEASE REVIEW APPLICANT DETAILS
											</p>
										</td>
									</tr>
									<tr>
										<td>3</td>
										<td>
											<i class="fa fa-check" style="color: green;" ng-if="datasource != ''"></i>
											<i class="fa fa-times" style="color: red;" ng-if="datasource == ''"></i>
										</td>
										<td colspan="2">
											<div class="col-md-6 nopadding">
												SELECT PAYROLL DATABASE 
											</div>
											<div class="col-md-6 nopadding">
												<select class="form-control input-sm" ng-model="datasource">
													<option ng-repeat="dt in datasources" value="{{dt.datasource_name}}">{{ dt.datasource_desc }}</option>
												</select>
											</div>
											
											
										</td>
									</tr>
									<tr>
										<td>3</td>
										<td>
											<i class="fa fa-check" style="color: green;" ng-if="poslvl != ''"></i>
											<i class="fa fa-times" style="color: red;" ng-if="poslvl == ''"></i>
										</td>
										<td>
											<div class="col-md-6 nopadding">
												SELECT POSITION LEVEL 
											</div>
											
											<div class="col-md-6 nopadding">
												<select class="form-control input-sm" ng-model="poslvl" ng-blur="changePoslvl(poslvl)">
													<option ng-repeat="dt in position_level" value="{{dt.level_code}}"> {{dt.level_code}}  </option>
												</select>
											</div>
										</td>
										<td>
											<div class="col-md-6 nopadding">
												POSITION LEVEL DESCRIPTION
											</div>
											
											<div class="col-md-6 nopadding">
												<input type="text" class="form-control input-sm" ng-model="poslvldesc" disabled/>
											</div>
										</td>
									</tr>
									<tr>
									<td></td>
									<td colspan="2">
											<div class="col-md-6 nopadding">
												<br/>
												HIRING DATE
											</div>
											<div class="col-md-6 nopadding">
												<br/>
												<input type="date" class="form-control input-sm" ng-model="dateHire" />
											</div>
										</td>
									</tr>
								</tbody>
							</table>
						</div>
						<div class="col-md-12" align="right">
							<button class="btn btn-primary" ng-show="selectedPosition != '' && reviewTag && poslvl != ''" ng-click="proceedApproval(hireApp)">Finish</button-->
							<!--button class="btn btn-primary" ng-show="selectedPosition != '' && reviewTag && poslvl != ''" ng-click="proceedHiringQA(hireApp)">Finish</button-->
						</div>
					</div>
				</div>
				<div align="center" ng-show="finish">
					<p><i class="fa fa-circle-o-notch w3-spin" style="font-size:50px"></i></p>
					<h4>Processing, please wait</h4>
				</div>
				`;

			var template = angular.element(tplCrop);
			var linkFn = $compile(template);
			var html = linkFn($scope);

			bootbox.dialog({
				size: "large",
				message: html,
				onEscape: true
			});
		})	
		}else{
			var alertTemplate = angular.element(`
				<div style="padding: 20px; ">
				<h3 style="color: #d9534f; font-weight: bold; border-bottom: 2px solid #d9534f; padding-bottom: 8px;">
					🚫 Incomplete Applicant Details
				</h3>
				
				<p style="font-size: 16px; color: #333; margin-top: 16px;">
					Unable to proceed with hiring. Please complete the required applicant details marked with 
					<span style="color: red; font-weight: bold;">*</span> and ensure all information is correct.
				</p>
				<div align="right" style="margin-top: 20px;">
					<button class="btn btn-danger" style="padding: 8px 20px;" ng-click="closeDialog()">
					OK
					</button>
				</div>
				</div>

			`);
		
			var linkFn = $compile(alertTemplate);
			var compiledContent = linkFn($scope);
		
			bootbox.dialog({
				size: "medium",
				message: compiledContent,
				onEscape: true
			});
		
			// Close dialog function
			$scope.closeDialog = function () {
				bootbox.hideAll();
			};
		
		}
		
	}





	// $scope.approveApplicant = function(id) {
	// 	$scope.dateHire = new Date(moment().format("YYYY-MM-DD"));
	// 	$scope.dateNow = new Date(moment().format("YYYY-MM-DD"));
	// 	$scope.reviewTag = true;
	// 	$scope.finish = false;
	// 	$scope.current = 4;
	// 	$scope.basicPay = "";
	// 	console.log('salary applicant');
	// 	// $scope.selectedPosition_desc = "PLEASE SELECT POSITION TITLE";
	// 	adminFactory.getApplicantDetails(id).then(function(result) {
	// 		console.log(result.data);
	// 		$scope.selectedPosition = result.data[0].pr_position_des;
	// 		console.log($scope.selectedPosition);
	// 		$scope.hireApp = result.data[0];
	// 		//$scope.hireApp.app_bday = new Date(moment($scope.applicant.app_bday).format("YYYY-MM-DD"));
	// 		$scope.hireApp.app_bday = reformatDate($scope.applicant.app_bday);
	// 		$scope.hireApp.family = result.data.family;
	// 		$scope.hireApp.educational_background = result.data.educational_background;
	// 		$scope.hireApp.work_experience = result.data.work_experience;
	// 		x = 0;
	// 		while ($scope.hireApp.work_experience.length > x) {
	// 			$scope.hireApp.work_experience[x].app_employ_f = reformatDate($scope.hireApp.work_experience[x].app_employ_f);
	// 			$scope.hireApp.work_experience[x].app_employ_t = reformatDate($scope.hireApp.work_experience[x].app_employ_t);
	// 			x++;
	// 		}
	// 		$scope.hireApp.scholarship = result.data.scholarship;
	// 		$scope.hireApp.license_exam = result.data.license_exam;
	// 		x = 0;
	// 		while ($scope.hireApp.license_exam.length > x) {
	// 			$scope.hireApp.license_exam[x].app_exam_date = reformatDate($scope.hireApp.license_exam[x].app_exam_date);
	// 			x++;
	// 		}
	// 		$scope.hireApp.training = result.data.training;
	// 		x = 0;
	// 		while ($scope.hireApp.training.length > x) {
	// 			$scope.hireApp.training[x].app_date = reformatDate($scope.hireApp.training[x].app_date);
	// 			x++;
	// 		}
	// 		$scope.hireApp.family = result.data.family;
	// 		x = 0;
	// 		while ($scope.hireApp.family.length > x) {
	// 			$scope.hireApp.family[x].app_fam_bday = reformatDate($scope.hireApp.family[x].app_fam_bday);
	// 			if ($scope.hireApp.family[x].app_dependent == 'Y') {
	// 				$scope.hireApp.family[x].app_dependent = true;
	// 			} else {
	// 				$scope.hireApp.family[x].app_dependent = false;
	// 			}
	// 			x++;
	// 		}

	// 		$scope.hireApp.additional_info = result.data.additional_info[0];
	// 		if ($scope.hireApp.app_m_status.toUpperCase() == "SINGLE") {
	// 			$scope.hireApp.app_m_status = "S";
	// 		} else if ($scope.hireApp.app_m_status.toUpperCase() == "MARRIED") {
	// 			$scope.hireApp.app_m_status = "M";
	// 		} else if ($scope.hireApp.app_m_status.toUpperCase() == "SEPARATED") {
	// 			$scope.hireApp.app_m_status = "P";
	// 		} else if ($scope.hireApp.app_m_status.toUpperCase() == "WIDOWED") {
	// 			$scope.hireApp.app_m_status = "W";
	// 		}
	// 		$scope.hireApp.hired_by = $scope.user.userAccount;
	// 		console.log($scope.hireApp);

	// 		tplCrop = `
	// 				<div ng-hide="finish">
	// 				<h4 ng-show="selectedPosition != ''">
	// 					<strong>{{ selectedPosition_desc }}</strong>
	// 				</h4>
	// 				<div class="row">
	// 					<div class="col-md-12">
	// 						<ul class="nav nav-tabs">
	// 							<li ng-class="{ active : current == 1 }"><a ng-click="next(1, 'tab')" style="cursor: pointer;">Personnel Requisition</a></li>
	// 							<li ng-class="{ active : current == 2 }"><a ng-click="next(2, 'tab')" style="cursor: pointer;">Applicant Details</a></li>
	// 							<li ng-class="{ active : current == 3 }"><a ng-click="next(3, 'tab')" style="cursor: pointer;">Summary</a></li>
	// 							<li ng-class="{ active : current == 4 }"><a ng-click="next(4, 'tab')" style="cursor: pointer;">Salary</a></li>
	// 						</ul>
	// 					</div>
	// 				</div>
	// 				<div class="row w3-animate-opacity" ng-show="current==1">
	// 					<div class="col-md-12">
	// 						<h4><strong>Select Position title from Personnel Requisition</strong></h4>
	// 					</div>
	// 					<div class="col-md-12" align="right">
	// 						<input type="text" class="form-control input-sm" ng-model="searchPR" style="width: 20%;"/>
	// 					</div>
	// 					<div class="col-md-12">
	// 						<table class="table table-hover" style="font-size: 12px;">
	// 							<thead>
	// 								<th>#</th>
	// 								<th>Company</th>
	// 								<th>Date Requested</th>
	// 								<th>Position Title</th>
	// 								<th>Department</th>
	// 								<th>Hiring Status</th>
	// 								<th>Requested by</th>
	// 							</thead>
	// 							<tr dir-paginate="pr in prs|filter: searchPR|itemsPerPage:10" style="cursor: pointer;" ng-selected="pr.pr_position_des == selectedPosition" >
	// 								<td>{{ pr.id }}</td>
	// 								<td><img src="contents/images/companies/{{pr.comp_prefix}}.png" height="20px"/></td>
	// 								<td>{{ pr.pr_date_created }}</td>
	// 								<td>{{ pr.pr_position_des }}</td>
	// 								<td>{{ pr.pr_dept_des }}</td>
	// 								<td>{{ pr.pr_qty_hired }} / {{ pr.pr_num_rqrd }}</td>
	// 								<td>{{ pr.pr_req_by }}</td>
	// 							</tr>
	// 						</table>
	// 						<dir-pagination-controls max-size="10" direction-links="true" boundary-links="true" >
	// 						</dir-pagination-controls>
	// 					</div>
	// 					<div class="col-md-12" align="right">
	// 						<button class="btn btn-primary" ng-click="next(2, 'button')">Next >></button>
	// 					</div>
	// 				</div>
	// 				<div class="row w3-animate-opacity" ng-show="current==2" style="overflow-x:hidden;overflow-y:auto; height: 80%;">
	// 					<div class="col-xs-12">
	// 						<h4><strong>Review and complete the fields</strong></h4>
	// 					</div>
	// 					<div class="col-xs-10">
							
	// 						<h5><strong>Personal Data</strong></h5>
	// 						<div class="col-xs-4">
	// 							First Name *
	// 							<input type="text" class="form-control input-sm" ng-model="hireApp.app_fname" oninput="this.value = this.value.toUpperCase()">
	// 						</div>
	// 						<div class="col-xs-4">
	// 							Middle Name *
	// 							<input type="text" class="form-control input-sm" ng-model="hireApp.app_mi" oninput="this.value = this.value.toUpperCase()">
	// 						</div>
	// 						<div class="col-xs-4">
	// 							Last Name *
	// 							<input type="text" class="form-control input-sm" ng-model="hireApp.app_lname" oninput="this.value = this.value.toUpperCase()">
	// 						</div>
	// 						<div class="col-xs-4">
	// 							Suffix *
	// 							<input type="text" class="form-control input-sm" ng-model="hireApp.app_suffix" oninput="this.value = this.value.toUpperCase()">
	// 						</div>
	// 						<div class="col-xs-4">
	// 							Nickname *
	// 							<input type="text" class="form-control input-sm" ng-model="hireApp.app_nname" oninput="this.value = this.value.toUpperCase()">
	// 						</div>
	// 						<div class="col-xs-4">
	// 							Age *
	// 							<input type="number" class="form-control input-sm" ng-model="hireApp.app_age" oninput="this.value = this.value.toUpperCase()">
	// 						</div>
	// 						<div class="col-xs-4">
	// 							Email Address *
	// 							<input type="text" class="form-control input-sm" ng-model="hireApp.app_email" oninput="this.value = this.value.toUpperCase()">
	// 						</div>
	// 						<div class="col-xs-4">
	// 							Birthday *
	// 							<input type="date" class="form-control input-sm" ng-model="hireApp.app_bday" oninput="this.value = this.value.toUpperCase()">
	// 						</div>
	// 						<div class="col-xs-4">
	// 							Place of Birth *
	// 							<input type="text" class="form-control input-sm" ng-model="hireApp.app_bday_place" oninput="this.value = this.value.toUpperCase()">
	// 						</div>
	// 						<div class="col-xs-4">
	// 							Religion *
	// 							<input type="text" class="form-control input-sm" ng-model="hireApp.app_religion" oninput="this.value = this.value.toUpperCase()">
	// 						</div>
	// 						<div class="col-xs-4">
	// 							Nationality *
	// 							<input type="text" class="form-control input-sm" ng-model="hireApp.app_nationality" oninput="this.value = this.value.toUpperCase()">
	// 						</div>
	// 						<div class="col-xs-4">
	// 							Marital Status *
	// 							<select class="form-control input-sm" ng-model="hireApp.app_m_status">
	// 								<option value="">-- SELECT --</option>
	// 								<option value="S">SINGLE</option>
	// 								<option value="M">MARRIED</option>
	// 								<option value="P">SEPARATED</option>
	// 								<option value="W">WIDOWED</option>
	// 							</select>
	// 						</div>
	// 						<div class="col-xs-4">
	// 							Gender *
	// 							<input type="text" class="form-control input-sm" ng-model="hireApp.app_gender" oninput="this.value = this.value.toUpperCase()">
	// 						</div>
	// 						<div class="col-xs-4">
	// 							Height *
	// 							<input type="text" class="form-control input-sm" ng-model="hireApp.app_height" oninput="this.value = this.value.toUpperCase()">
	// 						</div>
	// 						<div class="col-xs-4">
	// 							Weight *
	// 							<input type="text" class="form-control input-sm" ng-model="hireApp.app_weight" oninput="this.value = this.value.toUpperCase()">
	// 						</div>
	// 						<div class="col-xs-4">
	// 							Driver's License Number
	// 							<input type="text" class="form-control input-sm" ng-model="hireApp.app_driver_no" oninput="this.value = this.value.toUpperCase()">
	// 						</div>
	// 						<div class="col-xs-4">
	// 							SSS Number
	// 							<input type="text" class="form-control input-sm" ng-model="hireApp.app_sss" oninput="this.value = this.value.toUpperCase()">
	// 						</div>
	// 						<div class="col-xs-4">
	// 							TIN Number
	// 							<input type="text" class="form-control input-sm" ng-model="hireApp.app_tin" oninput="this.value = this.value.toUpperCase()">
	// 						</div>
	// 						<div class="col-xs-4">
	// 							HDMF Number
	// 							<input type="text" class="form-control input-sm" ng-model="hireApp.app_pagibig" oninput="this.value = this.value.toUpperCase()">
	// 						</div>
	// 						<div class="col-xs-4">
	// 							PhilHealth Number
	// 							<input type="text" class="form-control input-sm" ng-model="hireApp.app_philhealth" oninput="this.value = this.value.toUpperCase()">
	// 						</div>
	// 					</div>
	// 					<div class="col-xs-2" align="center">
	// 						<img src="contents/images/applicants/{{hireApp.applicant_id}}.png" on-error-src="contents/images/face.jpg" width="150px" height="150px" />
	// 					</div>
	// 					<div class="col-xs-10">
	// 						<div class="col-xs-12 col-sm-12 col-md-12">
	// 						<br/>
	// 						<h5><strong>City Address</strong></h5>
	// 						</div>
	// 						<div class="col-xs-12 col-sm-12 col-md-3">
	// 							House No
	// 							<input class="form-control input-sm" ng-model="hireApp.app_city_house_no" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
	// 						</div>
	// 						<div class="col-xs-12 col-sm-12 col-md-3">
	// 							Building Name
	// 							<input class="form-control input-sm" ng-model="hireApp.app_city_bldng_name" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
	// 						</div>
	// 						<div class="col-xs-12 col-sm-12 col-md-3">
	// 							Street
	// 							<input class="form-control input-sm" ng-model="hireApp.app_city_street" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
	// 						</div>
	// 						<div class="col-xs-12 col-sm-12 col-md-3">
	// 							Subdivision/ Village
	// 							<input class="form-control input-sm" ng-model="hireApp.app_city_subd" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
	// 						</div>
	// 						<div class="col-xs-12 col-sm-12 col-md-3">
	// 							Barangay
	// 							<input class="form-control input-sm" ng-model="hireApp.app_city_brngy" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
	// 						</div>
	// 						<div class="col-xs-12 col-sm-12 col-md-3">
	// 							City
	// 							<input class="form-control input-sm" ng-model="hireApp.app_city_city" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
	// 						</div>
	// 						<div class="col-xs-12 col-sm-12 col-md-3">
	// 							Province
	// 							<input class="form-control input-sm" ng-model="hireApp.app_city_prov" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
	// 						</div>
	// 						<div class="col-xs-12 col-sm-12 col-md-3">
	// 							Zipcode
	// 							<input class="form-control input-sm" ng-model="hireApp.app_city_zip" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
	// 						</div>
	// 					</div>
	// 					<div class="col-xs-10">
	// 						<div class="col-xs-12 col-sm-12 col-md-12">
	// 						<br/>
	// 						<h5><strong>Permanent Address</strong></h5>
	// 						</div>
	// 						<div class="col-xs-12 col-sm-12 col-md-3">
	// 							House No
	// 							<input class="form-control input-sm" ng-model="hireApp.app_perm_house_no" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
	// 						</div>
	// 						<div class="col-xs-12 col-sm-12 col-md-3">
	// 							Building Name
	// 							<input class="form-control input-sm" ng-model="hireApp.app_perm_bldng_name" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
	// 						</div>
	// 						<div class="col-xs-12 col-sm-12 col-md-3">
	// 							Street
	// 							<input class="form-control input-sm" ng-model="hireApp.app_perm_street" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
	// 						</div>
	// 						<div class="col-xs-12 col-sm-12 col-md-3">
	// 							Subdivision/ Village
	// 							<input class="form-control input-sm" ng-model="hireApp.app_perm_subd" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
	// 						</div>
	// 						<div class="col-xs-12 col-sm-12 col-md-3">
	// 							Barangay
	// 							<input class="form-control input-sm" ng-model="hireApp.app_perm_brngy" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
	// 						</div>
	// 						<div class="col-xs-12 col-sm-12 col-md-3">
	// 							City
	// 							<input class="form-control input-sm" ng-model="hireApp.app_perm_city" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
	// 						</div>
	// 						<div class="col-xs-12 col-sm-12 col-md-3">
	// 							Province
	// 							<input class="form-control input-sm" ng-model="hireApp.app_perm_prov" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
	// 						</div>
	// 						<div class="col-xs-12 col-sm-12 col-md-3">
	// 							Zipcode
	// 							<input class="form-control input-sm" ng-model="hireApp.app_perm_zip" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
	// 						</div>
	// 					</div>
	// 					<div class="col-xs-12">
	// 						<h5><strong>Employee Official Work Schedule</strong></h5>
	// 						<div class="col-xs-4">
	// 							Select Schedule:
	// 							<select style="width: 100%;" ng-model="hireApp.group_code" class="form-control input-sm">
    //               <option ng-repeat="user in sched_hdr" ng-model="hireApp.group_code" value="{{user.group_code}}">
    //                  {{user.group_code}} - {{user.group_description}}
    //               </option>
    //             </select>
	// 						</div>
	// 						<div>
	// 							<button class="btn btn-primary" ng-click="viewSchedule"><i class="fa fa-user"></i>&nbsp; View Schedules</button>
	// 						</div>
	// 					</div>
						

	// 					<div class="col-xs-12">
	// 						<h5><strong>Contact Person in case of Emergency</strong></h5>
	// 						<div class="col-xs-4">
	// 							Name
	// 							<input type="text" class="form-control input-sm" ng-model="hireApp.app_e_name" oninput="this.value = this.value.toUpperCase()"/>
	// 						</div>
	// 						<div class="col-xs-4">
	// 							Contact No.
	// 							<input type="text" class="form-control input-sm" ng-model="hireApp.app_e_number" oninput="this.value = this.value.toUpperCase()"/>
	// 						</div>
	// 						<div class="col-xs-4">
	// 							Relationship
	// 							<input type="text" class="form-control input-sm" ng-model="hireApp.app_e_notes" oninput="this.value = this.value.toUpperCase()"/>
	// 						</div>

	// 						<div class="col-xs-4">
	// 							Name
	// 							<input type="text" class="form-control input-sm" ng-model="hireApp.app_e_name2" oninput="this.value = this.value.toUpperCase()"/>
	// 						</div>
	// 						<div class="col-xs-4">
	// 							Contact No.
	// 							<input type="text" class="form-control input-sm" ng-model="hireApp.app_e_number2" oninput="this.value = this.value.toUpperCase()"/>
	// 						</div>
	// 						<div class="col-xs-4">
	// 							Relationship
	// 							<input type="text" class="form-control input-sm" ng-model="hireApp.app_e_notes2" oninput="this.value = this.value.toUpperCase()"/>
	// 						</div>
	// 					</div>
	// 					<div class="col-xs-12">
	// 						<h5><strong>Family Members</strong></h5>
	// 						<table class="table table-hover" style="font-size: 12px;">
	// 							<tr>
	// 								<td>Name</td>
	// 								<td>Birthday</td>
	// 								<td>Age</td>
	// 								<td>Address</td>
	// 								<td>Occupation</td>
	// 								<td>Phone Number</td>
	// 								<td>Relationship</td>
	// 								<td>Dependent</td>
	// 								<td></td>
	// 							</tr>
	// 							<tr ng-repeat="fam in hireApp.family">
	// 								<td><input type="text" class="form-control input-sm" ng-model="fam.app_fam_name" oninput="this.value = this.value.toUpperCase()"></td>
	// 								<td><input type="date" class="form-control input-sm" ng-model="fam.app_fam_bday"></td>
	// 								<td><input type="number" class="form-control input-sm" ng-model="fam.app_fam_age"></td>
	// 								<td><input type="text" class="form-control input-sm" ng-model="fam.app_fam_add" oninput="this.value = this.value.toUpperCase()"></td>
	// 								<td><input type="text" class="form-control input-sm" ng-model="fam.app_fam_occupation" oninput="this.value = this.value.toUpperCase()"></td>
	// 								<td><input type="text" class="form-control input-sm" ng-model="fam.app_contact_no" oninput="this.value = this.value.toUpperCase()"></td>
	// 								<td><input type="text" class="form-control input-sm" ng-model="fam.app_relation_to" oninput="this.value = this.value.toUpperCase()"></td>
	// 								<td align="center"><input type="checkbox" ng-model="fam.app_dependent"></td>
	// 								<td><i class="fa fa-minus" ng-click="removeItemHiring($index, 'family')" title="Remove" style="cursor: pointer;"></i></td>
	// 							</tr>
	// 							<tr ng-if="hireApp.family.length == 0">
	// 								<td colspan="7">No Records Found</td>
	// 							</tr>
	// 						</table>
	// 						<button class="btn btn-primary" ng-click="addRow('hire_family_members')">Add</button>
	// 					</div>
						
	// 					<div class="col-xs-12">
	// 						<h5><strong>Educational Background</strong></h5>
	// 						<div class="col-xs-12">
	// 							<table class="table table-hover" style="font-size: 12px;">
	// 								<tr>
	// 									<td>Education Level</td>
	// 									<td>Name of School/University</td>
	// 									<td>Year Started</td>
	// 									<td>Year Ended</td>
	// 									<td>Year Graduated</td>
	// 									<td>Course</td>
	// 									<td></td>
	// 								</tr>
	// 								<tr ng-repeat="educ in hireApp.educational_background">
	// 									<td>
	// 										<select class="form-control input-sm" 
	// 												ng-model="educ.app_edu_level" 
	// 												ng-change="educ.app_edu_level = educ.app_edu_level.toUpperCase()">
	// 											<option ng-repeat="educlvl in educationlvls" 
	// 													ng-value="educlvl">{{ educlvl }}</option>
	// 										</select>
	// 									</td>
	// 									<td><input type="text" class="form-control input-sm" ng-model="educ.app_edu_name" oninput="this.value = this.value.toUpperCase()"></td>
	// 									<td><input type="text" class="form-control input-sm" ng-model="educ.app_year_started" oninput="this.value = this.value.toUpperCase()"></td>
	// 									<td><input type="text" class="form-control input-sm" ng-model="educ.app_year_ended" oninput="this.value = this.value.toUpperCase()"></td>
	// 									<td><input type="text" class="form-control input-sm" ng-model="educ.app_course" oninput="this.value = this.value.toUpperCase()"></td>
	// 									<td><input type="text" class="form-control input-sm" ng-model="educ.app_grad_year" oninput="this.value = this.value.toUpperCase()"></td>
	// 									<td><i class="fa fa-minus" ng-click="removeItemHiring($index, 'educational_background')" title="Remove" style="cursor: pointer;"></i></td>
	// 								</tr>
	// 								<tr ng-if="hireApp.educational_background.length == 0">
	// 									<td colspan="5">No Records Found</td>
	// 								</tr>
	// 							</table>
	// 							<button class="btn btn-primary" ng-click="addRow('hire_educational_background')">Add</button>
	// 						</div>
	// 					</div>
	// 					<div class="col-xs-12">
	// 						<h5><strong>Work Experience</strong></h5>
	// 						<div class="col-xs-12">
	// 							<table class="table table-hover" style="font-size: 12px;">
	// 								<tr>
	// 									<td>Employer's Name</td>
	// 									<td>Last Position Held</td>
	// 									<td>Employed From</td>
	// 									<td>Employed To</td>
	// 									<td>Last Salary Held</td>
	// 									<td>Responsibilities</td>
	// 									<td></td>
	// 								</tr>
	// 								<tr ng-repeat="work in hireApp.work_experience">
	// 									<td><input type="text" class="form-control input-sm" ng-model="work.app_emp_name" oninput="this.value = this.value.toUpperCase()"></td>
	// 									<td><input type="text" class="form-control input-sm" ng-model="work.app_last_post" oninput="this.value = this.value.toUpperCase()"></td>
	// 									<td><input type="date" class="form-control input-sm" ng-model="work.app_employ_f" oninput="this.value = this.value.toUpperCase()"></td>
	// 									<td><input type="date" class="form-control input-sm" ng-model="work.app_employ_t" oninput="this.value = this.value.toUpperCase()"></td>
	// 									<td><input type="text" class="form-control input-sm" ng-model="work.app_salary" oninput="this.value = this.value.toUpperCase()"></td>
	// 									<td><input type="text" class="form-control input-sm" ng-model="work.app_responsibility" oninput="this.value = this.value.toUpperCase()"></td>
	// 									<td><i class="fa fa-minus" ng-click="removeItemHiring($index, 'work_experience')" title="Remove" style="cursor: pointer;"></i></td>
	// 								</tr>
	// 								<tr ng-if="hireApp.work_experience.length == 0">
	// 									<td colspan="7">No Records Found</td>
	// 								</tr>
	// 							</table>
	// 							<button class="btn btn-primary" ng-click="addRow('hire_work_experience')">Add</button>
	// 						</div>
	// 					</div>
	// 					<div class="col-xs-12">
	// 						<h5><strong>Training's Attended</strong></h5>
	// 						<table class="table table-hover" style="font-size: 12px;">
	// 							<tr>
	// 								<td>Title</td>
	// 								<td>Conducted by</td>
	// 								<td>Date</td>
	// 								<td>Place</td>
	// 								<td></td>
	// 							</tr>
	// 							<tr ng-repeat="training in hireApp.training">
	// 								<td><input type="text" class="form-control input-sm" ng-model="training.app_title" oninput="this.value = this.value.toUpperCase()"></td>
	// 								<td><input type="text" class="form-control input-sm" ng-model="training.app_conducted_by" oninput="this.value = this.value.toUpperCase()"></td>
	// 								<td><input type="date" class="form-control input-sm" ng-model="training.app_date" oninput="this.value = this.value.toUpperCase()"></td>
	// 								<td><input type="text" class="form-control input-sm" ng-model="training.app_where" oninput="this.value = this.value.toUpperCase()"></td>
	// 								<td><i class="fa fa-minus" ng-click="removeItemHiring($index, 'training')" title="Remove" style="cursor: pointer;"></i></td>
	// 							</tr>
	// 							<tr ng-if="hireApp.training.length == 0">
	// 								<td colspan="4">No Records Found</td>
	// 							</tr>
	// 						</table>
	// 						<button class="btn btn-primary" ng-click="addRow('hire_training')">Add</button>
	// 					</div>
	// 					<div class="col-md-12" align="right">
	// 						<!--input type="submit" class="btn btn-primary" value="Review and accept"/-->
	// 						<button class="btn btn-primary" ng-click="next(3, 'button')">Review and accept </button>
	// 					</div>
	// 					<!--/form-->
	// 				</div>
	// 				<div class="row w3-animate-opacity" ng-show="current==3">
	// 					<div class="col-md-12">
	// 						<h4><strong>Summary</strong></h4>
	// 					</div>
	// 					<div class="col-md-12">
	// 						<table class="table" style="font-size: 12px;">
	// 							<thead>
	// 								<th width="10%">#</th>
	// 								<th width="20%">Status</th>
	// 								<th width="70%" colspan="2">Remarks</th>
	// 							</thead>
	// 							<tbody>
	// 								<tr>
	// 									<td>1</td>
	// 									<td>
	// 										<i class="fa fa-check" style="color: green;" ng-if="selectedPosition != ''"></i>
	// 										<i class="fa fa-times" style="color: red;" ng-if="selectedPosition == ''"></i>
	// 									</td>
	// 									<td colspan="2">{{ selectedPosition }}</td>
	// 								</tr>
	// 								<tr>
	// 									<td>2</td>
	// 									<td>
	// 										<i class="fa fa-check" style="color: green;" ng-if="reviewTag"></i>
	// 										<i class="fa fa-times" style="color: red;" ng-if="!reviewTag"></i>
	// 									</td>
	// 									<td colspan="2">
	// 										<p ng-if="reviewTag">
	// 											APPLICANT DETAILS HAS BEEN REVIEWED BY {{ user.userFName + " " + user.userLName }}
	// 										</p>
	// 										<p ng-if="!reviewTag">
	// 											PLEASE REVIEW APPLICANT DETAILS
	// 										</p>
	// 									</td>
	// 								</tr>
	// 								<tr>
	// 									<td>3</td>
	// 									<td>
	// 										<i class="fa fa-check" style="color: green;" ng-if="datasource != ''"></i>
	// 										<i class="fa fa-times" style="color: red;" ng-if="datasource == ''"></i>
	// 									</td>
	// 									<td colspan="2">
	// 										<div class="col-md-6 nopadding">
	// 											SELECTED DATASOURCE 
	// 										</div>
	// 										<div class="col-md-6 nopadding">
	// 											<select class="form-control input-sm" ng-model="hireApp.datasource" readonly>
	// 												<option ng-repeat="dt in datasources" value="{{dt.datasource_name}}">{{ dt.datasource_desc }}</option>
	// 											</select>
	// 										</div>
											
											
	// 									</td>
	// 								</tr>
	// 								<tr>
	// 									<td>3</td>
	// 									<td>
	// 										<i class="fa fa-check" style="color: green;" ng-if="poslvl != ''"></i>
	// 										<i class="fa fa-times" style="color: red;" ng-if="poslvl == ''"></i>
	// 									</td>
										
	// 									<td>
	// 										<div class="col-md-6 nopadding">
	// 											POSITION LEVEL DESCRIPTION
	// 										</div>
											
	// 										<div class="col-md-6 nopadding">
	// 											<input type="text" class="form-control input-sm" ng-model="hireApp.pos_lvl" disabled/>
	// 										</div>
	// 									</td>
	// 								</tr>
	// 								<tr>
	// 								<td></td>
	// 								<td colspan="2">
	// 										<div class="col-md-6 nopadding">
	// 											<br/>
	// 											HIRING DATE
	// 										</div>
	// 										<div class="col-md-6 nopadding">
	// 											<br/>
	// 											<input type="date" class="form-control input-sm" ng-model="dateHire" />
	// 										</div>
	// 									</td>
	// 								</tr>
	// 							</tbody>
	// 						</table>
	// 					</div>
						
	// 				</div>

	// 				<div class="row w3-animate-opacity" ng-show="current==4">
	// 					<div class="col-xs-12">
	// 						<h4><strong>Input Applicant's Initial Salary</strong></h4>
	// 					</div>
	// 					<div class="col-xs-12">
	// 						<table class="table" style="font-size: 12px;">
	// 							<thead>
	// 								<th width="10%">Status</th>
	// 								<th width="90%" colspan="5">Remarks</th>
	// 							</thead>
	// 							<tbody>
	// 								<tr>
	// 									<td>
	// 										<i class="fa fa-check" style="color: green;" ng-if="basicPay != ''"></i>
	// 										<i class="fa fa-times" style="color: red;" ng-if="basicPay == ''"></i>
	// 									</td>
										
	// 									<td>
	// 										<div class="col-xs-2">
	// 											Date Effective *
	// 											<input type="date" class="form-control input-sm" ng-model="dateHire" oninput="this.value = this.value.toUpperCase()">
	// 										</div>
	// 										<div class="col-xs-2">
	// 											Basic Pay *
	// 											<input type="text" class="form-control input-sm" ng-model="basicPay" oninput="this.value = this.value.toUpperCase()">
	// 										</div>

	// 										<div class="col-xs-3">
	// 											Remarks *
	// 											<input type="text" class="form-control input-sm" ng-model="remarks" oninput="this.value = this.value.toUpperCase()">
	// 										</div>
	// 										<div class="col-xs-3">
	// 											Inserted By: *
	// 											<input type="text" class="form-control input-sm" ng-model="userName" oninput="this.value = this.value.toUpperCase()">
	// 										</div>
	// 										<div class="col-xs-2">
	// 											Date Effective *
	// 											<input type="date" class="form-control input-sm" ng-model="dateNow" oninput="this.value = this.value.toUpperCase()">
	// 										</div>
	// 									</td>


	// 								</tr>
									
	// 							</tbody>
	// 						</table>
	// 					</div>
	// 					<div class="col-md-12" align="right">
	// 						<button class="btn btn-primary" ng-show="selectedPosition != '' && reviewTag && poslvl != '' && reviewTag && basicPay != ''" ng-click="proceedHiring(hireApp)">Finish</button>
	// 					</div>
	// 			</div>
	// 			<div align="center" ng-show="finish">
	// 				<p><i class="fa fa-circle-o-notch w3-spin" style="font-size:50px"></i></p>
	// 				<h4>Processing, please wait</h4>
	// 			</div>
	// 			`;

	// 		var template = angular.element(tplCrop);
	// 		var linkFn = $compile(template);
	// 		var html = linkFn($scope);

	// 		bootbox.dialog({
	// 			size: "large",
	// 			message: html,
	// 			onEscape: true
	// 		});
	// 	})
	// }



	// $scope.proceedApproval = function(applicantDetails){
	// 	$scope.finish = true;
	// 	console.log(applicantDetails);
	// 	console.log($scope.poslvldesc);
	// 	adminFactory.saveApplicantApproval(applicantDetails, $scope.selectedPosition, $scope.datasource, $scope.dateHire, $scope.poslvl, $scope.poslvldesc).then(function(result) {
	// 		console.log(result);

	// 		if (result.data.message == "success") {
	// 			bootbox.hideAll();
	// 			bootbox.alert(`Application Status has been updated for Approval.`);
	// 			$scope.appList = [];
	// 			adminFactory.getApplicantList().then(function(result) {
	// 				$scope.appList = result.data;
	// 			})
	// 		} else {
	// 			bootbox.alert("Something went wrong.");
	// 		}

	// 	})

	// }

	//newcode 250207
	$scope.proceedApproval = function(applicantDetails){
		$scope.finish = true;

		applicantDetails.poslvldesc = $scope.poslvldesc;
		applicantDetails.poslvl = $scope.poslvl;
		applicantDetails.pr_no = $scope.selectedPosition;
		console.log("test",applicantDetails, $scope.selectedPosition, $scope.datasource, $scope.dateHire, $scope.poslvl, $scope.poslvldesc);
		console.log($scope.poslvldesc);
			
		
		adminFactory.saveApplicantApproval(applicantDetails, $scope.selectedPosition, $scope.datasource, $scope.dateHire, $scope.poslvl, $scope.poslvldesc).then(function(result) {
			console.log(result);

			if (result.data.message == "success") {
				bootbox.hideAll();
				bootbox.alert(`Application Status has been updated for Approval.`);
				$scope.appList = [];
				adminFactory.getApplicantList().then(function(result) {
					$scope.appList = result.data;
				})
				
			} else {
				bootbox.alert("Something went wrong.");
			}

		})

	}


	// $scope.proceedHiring = function(applicantDetails) {
	// 	$scope.finish = true;
	// 	console.log(applicantDetails);

	// 	adminFactory.saveApplicantToEmployeeRecord(applicantDetails, $scope.selectedPosition, $scope.dateHire, $scope.poslvldesc, 
	// 	$scope.dateHire, $scope.basicPay, $scope.remarks, $scope.userName, $scope.dateNow).then(function(result) {

	// 		console.log(result);
	// 		if (result.data.message == "success") {
	// 			bootbox.hideAll();
	// 			bootbox.alert(`<div align='center'> 
	// 								New employee ` + result.data.emp_code + ` has been successfuly encoded HRIS. <br/>
	// 								<div style="border-style: double; padding: 10px 20px 20px 20px; width: 70%;">
	// 								` + result.data.pr_status + `
	// 								</div>
	// 							</div>`);
	// 			$scope.appList = [];
	// 			adminFactory.getApplicantList().then(function(result) {
	// 				$scope.appList = result.data;
	// 			})
	// 		} else {
	// 			bootbox.alert("Something went wrong.");
	// 		}

	// 	})
	// }

	$scope.proceedHiring = function(applicantDetails) {
		$scope.finish = true;
	   console.log(applicantDetails,"test");
	
		   console.log($scope.dateNow,"effectivity");
	
		adminFactory.saveApplicantToEmployeeRecord(applicantDetails, $scope.selectedPosition, $scope.poslvldesc, $scope.dateHire, $scope.basicPay, $scope.remarks, $scope.userName, $scope.dateNow).then(function(result) {
	
		  console.log(result);
		  if (result.data.message == "success") {
			bootbox.hideAll();
			bootbox.alert(`<div align='center'> 
					  New employee ` + result.data.emp_code + ` has been successfuly encoded HRIS. <br/>
					  <div style="border-style: double; padding: 10px 20px 20px 20px; width: 70%;">
					  ` + result.data.pr_status + `
					  </div>
					</div>`);
			$scope.appList = [];
			

          
			  
			adminFactory.getEmpDetailsFromPayroll(result.data.emp_code, "payroll_new").success(function(apps) {
				
			  
				const selectedRank = $scope.position_level.find(posLvl => posLvl.level_code === apps.comp201.position_lvl);
				if (selectedRank) {
				  $scope.rank =  selectedRank.rank.toUpperCase();
				}    
				
				  
				$scope.empDetails = {
				  emp_code: apps.comp201.emp_code, // For ng-model="empDetails.emp_code"
				  emp_company: apps.comp201.emp_company, // For ng-model="empDetails.emp_company"
				  emp_fname: apps.comp201.emp_fname, // For ng-model="empDetails.emp_fname"
				  emp_mid: apps.comp201.emp_mid, // For ng-model="empDetails.emp_mid"
				  emp_lname: apps.comp201.emp_lname, // For ng-model="empDetails.emp_lname"
				  emp_suffix: apps.comp201.emp_suffix, // For ng-model="empDetails.emp_lname"
				  emp_position: apps.branch.post_id, // For ng-model="empDetails.emp_position"
				  post_desc: apps.branch.post_des , // For ng-model="empDetails.post_desc"
				  rank: $scope.rank,
				  position_lvl: apps.comp201.position_lvl, // For ng-model="empDetails.position_lvl"
				  branch_name: apps.comp201.emp_branch, // For ng-model="empDetails.branch_name"
				  proj_assigned: apps.comp201.proj_assigned || 'NO', // For ng-model="empDetails.proj_assigned"
				  emp_probi: 'NO', // For ng-model="empDetails.emp_probi"
				  proj_name: apps.comp201.proj_name , // For ng-model="empDetails.proj_name"
				  emp_status: apps.comp201.emp_status, // For ng-model="empDetails.emp_status"
				  emp_hdate:new Date( apps.comp201.emp_hdate), // For ng-model="empDetails.emp_hdate"
				  dept_des: apps.branch.dept_des,
				  div_des: apps.branch.div_des,
				  sect_des: apps.branch.sect_des,
				  dept_des_id: apps.branch.dept_des_id,
				  div_des_id: apps.branch.div_des_id,
				  sect_des_id: apps.branch.sect_des_id,
				  
				  // Adding _to for only the duplicate fields
				  emp_position_to: apps.branch.post_id, // Duplicate with emp_position
				  post_desc_to: apps.branch.post_des , // For ng-model="empDetails.post_desc"
				  rank_to: $scope.rank,
				  
				  position_lvl_to: apps.comp201.position_lvl, // Duplicate with position_lvl
				  branch_name_to: apps.comp201.emp_branch, // Duplicate with branch_name
				  proj_assigned_to: apps.comp201.proj_assigned , // Duplicate with proj_assigned
				  proj_name_to: apps.comp201.proj_name, // Duplicate with proj_name
				  emp_status_to: apps.comp201.emp_status, // Duplicate with emp_status
				  dept_des_to: apps.branch.dept_des,
				  div_des_to: apps.branch.div_des,
				  sect_des_to: apps.branch.sect_des,
				  dept_des_id_to: apps.branch.dept_des_id,
				  div_des_id_to: apps.branch.div_des_id,
				  sect_des_id_to: apps.branch.sect_des_id,
				  emp_probi_to:'YES',
			
				  // Emptying specific fields
				  effectivity_date: $scope.dateNow, // Empty this field
				  pmes: '', // Empty this field
				  cost_center_from:  $scope.pr_details.pr_div_des, // Empty this field
				  cost_center_to: '', // Empty this field
				  salary_from: $scope.basicPay, // Empty this field
				  salary_to: '', // Empty this field
			  
			
				  // Approver
			
				  dept_head_approved_by:apps.branch.recommender,
				  hr_reviewed_by:apps.branch.noter,
				  vp_finance_approved_by:apps.branch.approver,
				  type:'NEW HIRE',
				  requested_by:apps.branch.div_head,
				  status:'5',
				  remarks:$scope.remarks,
				  employment_type:apps.comp201.emp_type,
				  is_temp:'0',
				};
				  console.log("emp details to be sent",$scope.empDetails);
				  
				  var date = new Date( $scope.empDetails.emp_hdate);
			  
				  $scope.formattedDate = date.toLocaleString('en-US', {
				  year: 'numeric',
				  month: 'long',
				  day: '2-digit', // Ensures leading zero for single-digit dates
				  });
			  
				  console.log($scope.formattedDate);
				  adminFactory.getPmaFormNum($scope.empDetails.emp_company).success(function(result) {
					// Format form number with leading zeros
					$scope.nextFormNum = result.data;
					$scope.empDetails.form_num =result.data;
					$scope.nextFormNum= String($scope.nextFormNum).padStart(3, '0');
			
					// Get YY-MM format
					const date = new Date();
					const yyMm = date.getFullYear().toString().slice(-2) + '-' + String(date.getMonth() + 1).padStart(2, '0');
			
					// Define company prefixes
					const companyPrefixes = {
						'ASPAC INTERNATIONAL INC.': 'AII',
						'SUPERHAWK LOGISTICS INC.': 'SLI'
					};
			
					// Get prefix or default to 'API'
					const prefix = companyPrefixes[$scope.empDetails.emp_company] || 'API';
			
					// Generate form reference
					$scope.empDetails.form_ref = `${prefix} PMA-${yyMm}-${$scope.nextFormNum}`;
					console.log($scope.empDetails);
					
					adminFactory.insertPmaForm($scope.empDetails).then(function(result) {
					  var date = new Date( $scope.empDetails.emp_hdate);
				  
					  // Manually format the date
					  var options = { year: 'numeric', month: 'long', day: '2-digit' };
					  $scope.formattedDate = date.toLocaleDateString('en-US', options).toUpperCase();
				  
						adminFactory.insertPma($scope.empDetails.type,$scope.empDetails.emp_hdate,'PROBATIONARY AS' + ' '+ $scope.empDetails.post_desc_to + ' ' + $scope.formattedDate ,$scope.empDetails.emp_code).then(function(result){
				
							adminFactory.getApplicantList().then(function(result) {
								$scope.appList = result.data;
							})
			
				  
						});
				  
					  });
				
				});
			  
				  
			  });
			
		  } else {
			bootbox.alert("Something went wrong.");
		  }
	
		})
	  }

	$scope.proceedHiringQA = function(applicantDetails) {
		$scope.finish = true;
		console.log(applicantDetails);
		console.log($scope.remarks);
		console.log($scope.userName);
		//applicant_details, prID, poslvl, dateHire, basicPay, remarks, userName, dateNow
		adminFactory.saveApplicantToEmployeeRecord(applicantDetails, $scope.selectedPosition, $scope.poslvldesc, $scope.dateHire,
			$scope.basicPay, $scope.remarks, $scope.userName, $scope.dateNow).then(function(result) {

			console.log(result);
			if (result.data.message == "success") {
				bootbox.hideAll();
				bootbox.alert(`<div align='center'> 
									New employee ` + result.data.emp_code + ` has been successfuly encoded HRIS. <br/>
									<div style="border-style: double; padding: 10px 20px 20px 20px; width: 70%;">
									` + result.data.pr_status + `
									</div>
								</div>`);
				$scope.appList = [];
				adminFactory.getApplicantList().then(function(result) {
					$scope.appList = result.data;
				})
			} else {
				bootbox.alert("Something went wrong.");
			}

		})
	}

	// $scope.createPR = function() {
		
	// 	$scope.pr = {
	// 		divID: 0,
	// 		deptID: 0,
	// 		posID: 0,
	// 		division: "",
	// 		department: "",
	// 		position: "",
	// 		status: "R",
	// 		eType:"REGULAR",
	// 		assignedToProj:"NO",
	// 		projName:"",
	// 		underProbi:"NO",
	// 		statusOthers: "",
	// 		dateNeeded: new Date(moment().format("YYYY-MM-DD")),
	// 		noRequired: 0,
	// 		ageRange: "",
	// 		sex: "",
	// 		reason: "",
	// 		reasonRemarks: "",
	// 		educ1: "",
	// 		educ2: "",
	// 		educ3: "",
	// 		exp1: "",
	// 		exp2: "",
	// 		exp3: "",
	// 		license1: "",
	// 		license2: "",
	// 		license3: "",
	// 		skill1: "",
	// 		skill2: "",
	// 		skill3: "",
	// 		char1: "",
	// 		char2: "",
	// 		char3: "",
	// 		requestedBy: "",
	// 		requestedByID: "",
	// 		requestedByDate: new Date(moment().format("YYYY-MM-DD")),
	// 		recommendedBy: "",
	// 		recommendedByID: "",
	// 		recommendedByDate: new Date(moment().format("YYYY-MM-DD")),
	// 		receivedBy: "",
	// 		receivedByID: "",
	// 		receivedByDate: new Date(moment().format("YYYY-MM-DD")),
	// 		approvedBy: "",
	// 		approvedByID: "",
	// 		approvedByDate: new Date(moment().format("YYYY-MM-DD")),
	// 		emp_code: $scope.user.userAccount
	// 	};
	// 	$scope.positions = [];
	// 	adminFactory.getAllPositions2().then(function(result) {
	// 		$scope.positions = result.data;
	// 	})
	// 	tplCrop = `
	// 		<div class="container-fluid">
	// 			<h4><strong>Personnel Requisition</strong></h4>
	// 			<div style="max-height: 70%; overflow-y: auto;">
	// 				<div class="col-md-6">
	// 					Requisitioning Division
	// 					<input type="text" class="form-control input-sm" ng-model="pr.division" readonly/>
	// 				</div>
	// 				<div class="col-md-6">
	// 					Requisitioning Department
	// 					<input type="text" class="form-control input-sm" ng-model="pr.department" readonly/>
	// 				</div>
	// 				<div class="row">
	// 				<div class="col-md-12">
	// 					<div class="col-md-6">
	// 						Position Title <a ng-click="viewPositions()" style="cursor: pointer;">...</a>
	// 						<input type="text" class="form-control input-sm" ng-model="pr.position" readonly/>
	// 					</div>
	// 				</div>
					
	// 				</div>
					
					
						
	// 				<div class="row">
	// 					<div class="col-md-12">
	// 						<div class="col-md-6">
	// 						Status
	// 						<select class="form-control input-sm" ng-model="pr.status">
	// 							<!-- <option value="PB">Probationary</option> -->
	// 							<option value="R">Regular/Contractual</option>
	// 							<option value="A">Agency</option>
	// 							<!-- <option value="PR">Project</option> -->
	// 							<!-- <option value="PT">Part-Time</option> -->
	// 							<option value="O">OJT</option>
	// 							<option value="C">Casual</option>
	// 							<!-- <option value="OTH">Others</option> -->
	// 						</select>
	// 						</div>
	// 					</div>
	// 				</div>

					
	// 				<div class="col-md-3">
	// 					Employement Type
	// 					<select class="form-control input-sm" ng-model="pr.eType" ng-disabled="pr.status != 'R'">
	// 						<option ng-if="pr.status != 'R'" value=""></option>
	// 						<option ng-if="pr.status == 'R'" value="REGULAR">Regular</option>
	// 						<option ng-if="pr.status == 'R'" value="CONTRACTUAL">Contractual</option>
	// 					</select> 
	// 				</div>
	// 				<div class="col-md-3">
	// 					Under Probation
	// 					<select class="form-control input-sm" ng-model= "pr.underProbi" ng-disabled="pr.status != 'R'">
	// 						<option value="YES">Yes</option>
	// 						<option value="NO">No</option>
	// 					</select>
	// 				</div>
	// 				<div class="col-md-3">
	// 					Assigned To Project
	// 					<select class="form-control input-sm" ng-model= "pr.assignedToProj" ng-disabled="pr.status != 'R'"  >
	// 						<option value="YES">Yes</option>
	// 						<option value="NO">No</option>
	// 					</select>
	// 				</div>
	// 				<div class="col-md-3">
	// 					Project Name
    //        				<input type="text" class="form-control input-sm" ng-model="pr.projName" ng-disabled="pr.status != 'R'">
	// 				</div>
	// 					<div class="col-md-3">
	// 					Date Needed
	// 					<input type="date" class="form-control input-sm" ng-model="pr.dateNeeded" oninput="this.value = this.value.toUpperCase()"/>
	// 				</div>
	// 				<div class="col-md-3">
	// 					Number Required
	// 					<input type="number" class="form-control input-sm" ng-model="pr.noRequired"/>
	// 				</div>
	// 				<div class="col-md-3">
	// 					Age Range
	// 					<input type="text" class="form-control input-sm" ng-model="pr.ageRange"/>
	// 				</div>
	// 				<div class="col-md-3">
	// 					Sex
	// 					<select class="form-control input-sm" ng-model="pr.sex">
	// 	            		<option value="Male">Male</option>
	// 	            		<option value="Female">Female</option>
	// 	            		<option value="Either">Either</option>
	// 	            	</select>
	// 				</div>
	// 				<div class="col-md-12">
	// 					Reason for request
	// 					<select class="form-control input-sm" ng-model="pr.reason">
	// 						<option value="For New Position">For New Position</option>
	// 		                <option value="Replacement for Resigned Employee">Replacement for Resigned Employee</option>
	// 		                <option value="For Project Hiring">For Project Hiring</option>
	// 		                <option value="Reliever of Employee on leave">Reliever of Employee on leave</option>
	// 		                <option value="Replacement for Transferred Employee">Replacement for Transferred Employee</option>
	// 						<option value="Replacement for End of Contract Employee">Replacement for End of Contract Employee</option>
	// 		                <option value="Additional Requirement">Additional Requirement</option>
	// 	            	</select><br/>
	// 	            	<input type="text" class="form-control input-sm" ng-model="pr.reasonRemarks" oninput="this.value = this.value.toUpperCase()"/>
	// 				</div>
	// 				<h4><strong>Job Description</strong></h4>
	// 				<div class="col-md-2">
	// 					EDUCATION
	// 				</div>
	// 				<div class="col-md-10">
	// 					<input type="text" class="form-control input-sm" ng-model="pr.educ1" oninput="this.value = this.value.toUpperCase()" /><br/>
	// 					<input type="text" class="form-control input-sm" ng-model="pr.educ2" oninput="this.value = this.value.toUpperCase()" /><br/>
	// 					<input type="text" class="form-control input-sm" ng-model="pr.educ3" oninput="this.value = this.value.toUpperCase()" /><br/>
	// 				</div>
	// 				<div class="col-md-2">
	// 					WORK EXPERIENCE
	// 				</div>
	// 				<div class="col-md-10">
	// 					<input type="text" class="form-control input-sm" ng-model="pr.exp1" oninput="this.value = this.value.toUpperCase()" /><br/>
	// 					<input type="text" class="form-control input-sm" ng-model="pr.exp2" oninput="this.value = this.value.toUpperCase()" /><br/>
	// 					<input type="text" class="form-control input-sm" ng-model="pr.exp3" oninput="this.value = this.value.toUpperCase()" /><br/>
	// 				</div>
	// 				<div class="col-md-2">
	// 					LICENSING REQUIREMENTS
	// 				</div>
	// 				<div class="col-md-10">
	// 					<input type="text" class="form-control input-sm" ng-model="pr.license1" oninput="this.value = this.value.toUpperCase()" /><br/>
	// 					<input type="text" class="form-control input-sm" ng-model="pr.license2" oninput="this.value = this.value.toUpperCase()" /><br/>
	// 					<input type="text" class="form-control input-sm" ng-model="pr.license3" oninput="this.value = this.value.toUpperCase()" /><br/>
	// 				</div>
	// 				<div class="col-md-2">
	// 					SKILLS/ABILITIES
	// 				</div>
	// 				<div class="col-md-10">
	// 					<input type="text" class="form-control input-sm" ng-model="pr.skill1" oninput="this.value = this.value.toUpperCase()" /><br/>
	// 					<input type="text" class="form-control input-sm" ng-model="pr.skill2" oninput="this.value = this.value.toUpperCase()" /><br/>
	// 					<input type="text" class="form-control input-sm" ng-model="pr.skill3" oninput="this.value = this.value.toUpperCase()" /><br/>
	// 				</div>
	// 				<div class="col-md-2">
	// 					PERSONAL CHARACTERISTICS
	// 				</div>
	// 				<div class="col-md-10">
	// 					<input type="text" class="form-control input-sm" ng-model="pr.char1" oninput="this.value = this.value.toUpperCase()" /><br/>
	// 					<input type="text" class="form-control input-sm" ng-model="pr.char2" oninput="this.value = this.value.toUpperCase()" /><br/>
	// 					<input type="text" class="form-control input-sm" ng-model="pr.char3" oninput="this.value = this.value.toUpperCase()" /><br/>
	// 				</div>
	// 			</div>
	// 			<div class="col-md-3">
	// 				Requested by <a ng-click="getEmp('requestedBy')" style="cursor: pointer;">...</a>
	// 				<input type="text" class="form-control input-sm" ng-model="pr.requestedBy" oninput="this.value = this.value.toUpperCase()" readonly/>
	// 			</div>
	// 			<div class="col-md-3">
	// 				Date
	// 				<input type="date" class="form-control input-sm" ng-model="pr.requestedByDate"/>
	// 			</div>
	// 			<div class="col-md-3">
	// 				Recommended by <a ng-click="getEmp('recommendedBy')" style="cursor: pointer;">...</a>
	// 				<input type="text" class="form-control input-sm" ng-model="pr.recommendedBy" oninput="this.value = this.value.toUpperCase()" readonly/>
	// 			</div>
	// 			<div class="col-md-3">
	// 				Date
	// 				<input type="date" class="form-control input-sm" ng-model="pr.recommendedByDate"/>
	// 			</div>
	// 			<div class="col-md-3">
	// 				Recommending Approval <a ng-click="getEmp('receivedBy')" style="cursor: pointer;">...</a>
	// 				<input type="text" class="form-control input-sm" ng-model="pr.receivedBy" oninput="this.value = this.value.toUpperCase()" readonly/>
	// 			</div>
	// 			<div class="col-md-3">
	// 				Date
	// 				<input type="date" class="form-control input-sm" ng-model="pr.receivedByDate"/>
	// 			</div>
	// 			<div class="col-md-3">
	// 				Approved by <a ng-click="getEmp('approvedBy')" style="cursor: pointer;">...</a>
	// 				<input type="text" class="form-control input-sm" ng-model="pr.approvedBy" oninput="this.value = this.value.toUpperCase()" readonly/>
	// 			</div>
	// 			<div class="col-md-3">
	// 				Date
	// 				<input type="date" class="form-control input-sm" ng-model="pr.approvedByDate"/>
	// 			</div>
	// 			<div class="col-md-12" align="right">
	// 				<br/>
	// 				<button class="btn btn-primary" ng-click="savePR(pr)">Create</button>
	// 				<button class="btn btn-danger">Close</button>
	// 			</div>
	// 		</div>
	// 	`;
	// 	template = angular.element(tplCrop);
	// 	linkFn = $compile(template);
	// 	html = linkFn($scope);

	// 	bootbox.dialog({
	// 		message: html,
	// 		size: "large"
	// 		//className: "dialogWide"
	// 	});
	// }



	$scope.approveApplicant = function(id) {
		$scope.dateHire = new Date(moment().format("YYYY-MM-DD"));
		$scope.dateNow = new Date(moment().format("YYYY-MM-DD"));
		$scope.reviewTag = true;
		$scope.finish = false;
		$scope.current = 4;
		$scope.basicPay = "";
		$scope.branch_list = []
		// $scope.selectedPosition_desc = "PLEASE SELECT POSITION TITLE";
		adminFactory.getBranch().then(function(result) {
		  $scope.branch_list = result.data;
		  console.log($scope.branch_list);
		})
		adminFactory.getApplicantDetails(id).then(function(result) {
		  
		  $scope.searchPR= result.data[0].pr_no;
		  $scope.selectedPosition = result.data[0].pr_position_des;
		  $scope.pr_details = result.data.pr_details;
				console.log('pr_Details of applicant',$scope.pr_details);
		  console.log($scope.selectedPosition);
		  $scope.hireApp = result.data[0];
		  console.log(result.data.pr_details)
		  //$scope.hireApp.app_bday = new Date(moment($scope.applicant.app_bday).format("YYYY-MM-DD"));
		  $scope.hireApp.app_bday = reformatDate($scope.hireApp.app_bday);
		  $scope.hireApp.family = result.data.family;
		  $scope.hireApp.educational_background = result.data.educational_background;
		  $scope.hireApp.work_experience = result.data.work_experience;
		  $scope.hireApp.emp_branch = result.data.pr_details.branch_id;
		  $scope.hireApp.pr_emp_type = result.data.pr_details.pr_emp_type;
		  $scope.hireApp.pr_ass_to_proj = result.data.pr_details.pr_ass_to_proj;
		  $scope.hireApp.pr_proj_name = result.data.pr_details.pr_proj_name;
		  $scope.hireApp.pr_under_probi = result.data.pr_details.pr_under_probi;
		  $scope.hireApp.pr_position_des = result.data.pr_details.pr_position_des;
		  
		  $scope.hireApp.datasource = 'payroll_new'
		  x = 0;
		  while ($scope.hireApp.work_experience.length > x) {
			$scope.hireApp.work_experience[x].app_employ_f = reformatDate($scope.hireApp.work_experience[x].app_employ_f);
			$scope.hireApp.work_experience[x].app_employ_t = reformatDate($scope.hireApp.work_experience[x].app_employ_t);
			x++;
		  }
		  $scope.hireApp.scholarship = result.data.scholarship;
		  $scope.hireApp.license_exam = result.data.license_exam;
		  x = 0;
		  while ($scope.hireApp.license_exam.length > x) {
			$scope.hireApp.license_exam[x].app_exam_date = reformatDate($scope.hireApp.license_exam[x].app_exam_date);
			x++;
		  }
		  $scope.hireApp.training = result.data.training;
		  x = 0;
		  while ($scope.hireApp.training.length > x) {
			$scope.hireApp.training[x].app_date = reformatDate($scope.hireApp.training[x].app_date);
			x++;
		  }
		  $scope.hireApp.family = result.data.family;
		  x = 0;
		  while ($scope.hireApp.family.length > x) {
			$scope.hireApp.family[x].app_fam_bday = reformatDate($scope.hireApp.family[x].app_fam_bday);
			if ($scope.hireApp.family[x].app_dependent == 'Y') {
			  $scope.hireApp.family[x].app_dependent = true;
			} else {
			  $scope.hireApp.family[x].app_dependent = false;
			}
			x++;
		  }
	
		  $scope.hireApp.additional_info = result.data.additional_info[0];
		  if ($scope.hireApp.app_m_status.toUpperCase() == "SINGLE") {
			$scope.hireApp.app_m_status = "S";
		  } else if ($scope.hireApp.app_m_status.toUpperCase() == "MARRIED") {
			$scope.hireApp.app_m_status = "M";
		  } else if ($scope.hireApp.app_m_status.toUpperCase() == "SEPARATED") {
			$scope.hireApp.app_m_status = "P";
		  } else if ($scope.hireApp.app_m_status.toUpperCase() == "WIDOWED") {
			$scope.hireApp.app_m_status = "W";
		  }
		  $scope.hireApp.hired_by =  $scope.userID ;
		  console.log($scope.hireApp);
	
		  tplCrop = `
			  <div ng-hide="finish">
			  <h4 ng-show="selectedPosition != ''">
				<strong>{{ selectedPosition_desc }}</strong>
			  </h4>
			  <div class="row">
				<div class="col-md-12">
				  <ul class="nav nav-tabs">
					<li ng-class="{ active : current == 1 }"><a ng-click="next(1, 'tab')" style="cursor: pointer;">Personnel Requisition</a></li>
					<li ng-class="{ active : current == 2 }"><a ng-click="next(2, 'tab')" style="cursor: pointer;">Applicant Details</a></li>
					<li ng-class="{ active : current == 3 }"><a ng-click="next(3, 'tab')" style="cursor: pointer;">Summary</a></li>
					<li ng-class="{ active : current == 4 }"><a ng-click="next(4, 'tab')" style="cursor: pointer;">Salary</a></li>
				  </ul>
				</div>
			  </div>
			  <div class="row w3-animate-opacity" ng-show="current==1">
				<div class="col-md-12">
				  <h4><strong>Selected Position title from Personnel Requisition</strong></h4>
				</div>
				<div class="col-md-12" align="right" style="display:none;">
				  <input type="text" class="form-control input-sm" ng-model="searchPR" style="width: 20%;"/>
				</div>
				<div class="col-md-12">
				  <table class="table table-hover" style="font-size: 12px;">
					<thead>
					<th>#</th>
										<th>Company</th>
										<th>Date Requested</th>
										<th>Position Title</th>
										<th>Department</th>
										<th>Division</th>
										<th>Section</th>
										<th>Location</th>
										<th>Hiring Status</th>
										<th>Requested by</th>
					</thead>
					<tr dir-paginate="pr in prs|filter: searchPR|itemsPerPage:10" style="cursor: pointer;" ng-selected="pr.pr_position_des == selectedPosition" >
					<td>{{ pr.id }}</td>
										<td><img src="contents/images/companies/{{pr.comp_prefix}}.png" height="20px"/></td>
										<td>{{ pr.pr_date_created }}</td>
										<td>{{ pr.pr_position_des }}</td>
										<td>{{ pr.pr_dept_des }}</td>
										<td>{{ pr.pr_div_des }}</td>
										<td>{{ pr.sect_name }}</td>
										<td>{{ pr.branch_id }}{{pr.branch_name}}</td>
										<td>{{ pr.pr_qty_hired }} / {{ pr.pr_num_rqrd }}</td>
										<td>{{ pr.pr_req_by }}</td>
					</tr>
				  </table>
				  <dir-pagination-controls max-size="10" direction-links="true" boundary-links="true" >
				  </dir-pagination-controls>
				</div>
				<div class="col-md-12" align="right">
				  <button class="btn btn-primary" ng-click="next(2, 'button')">Next >></button>
				</div>
			  </div>
			  <div class="row w3-animate-opacity" ng-show="current==2" style="overflow-x:hidden;overflow-y:auto; height: 80%;">
				<div class="col-xs-12">
				  <h4><strong>Review and complete the fields</strong></h4>
				</div>
				<div class="col-xs-10">
				  
				  <h5><strong>Personal Data</strong></h5>
				  <div class="col-xs-4">
					First Name *
					<input type="text" class="form-control input-sm" ng-model="hireApp.app_fname" oninput="this.value = this.value.toUpperCase()">
				  </div>
				  <div class="col-xs-4">
					Middle Name *
					<input type="text" class="form-control input-sm" ng-model="hireApp.app_mi" oninput="this.value = this.value.toUpperCase()">
				  </div>
				  <div class="col-xs-4">
					Last Name *
					<input type="text" class="form-control input-sm" ng-model="hireApp.app_lname" oninput="this.value = this.value.toUpperCase()">
				  </div>
				  <div class="col-xs-4">
					Suffix *
					<input type="text" class="form-control input-sm" ng-model="hireApp.app_suffix" oninput="this.value = this.value.toUpperCase()">
				  </div>
				  <div class="col-xs-4">
					Nickname *
					<input type="text" class="form-control input-sm" ng-model="hireApp.app_nname" oninput="this.value = this.value.toUpperCase()">
				  </div>
				  <div class="col-xs-4">
					Age *
					<input type="number" class="form-control input-sm" ng-model="hireApp.app_age" oninput="this.value = this.value.toUpperCase()">
				  </div>
				  <div class="col-xs-4">
					Email Address *
					<input type="text" class="form-control input-sm" ng-model="hireApp.app_email" oninput="this.value = this.value.toUpperCase()">
				  </div>
				  <div class="col-xs-4">
					Birthday *
					<input type="date" class="form-control input-sm" ng-model="hireApp.app_bday" oninput="this.value = this.value.toUpperCase()">
				  </div>
				  <div class="col-xs-4">
					Place of Birth *
					<input type="text" class="form-control input-sm" ng-model="hireApp.app_bday_place" oninput="this.value = this.value.toUpperCase()">
				  </div>
				  <div class="col-xs-4">
					Religion *
					<input type="text" class="form-control input-sm" ng-model="hireApp.app_religion" oninput="this.value = this.value.toUpperCase()">
				  </div>
				  <div class="col-xs-4">
					Nationality *
					<input type="text" class="form-control input-sm" ng-model="hireApp.app_nationality" oninput="this.value = this.value.toUpperCase()">
				  </div>
				  <div class="col-xs-4">
					Marital Status *
					<select class="form-control input-sm" ng-model="hireApp.app_m_status">
					  <option value="">-- SELECT --</option>
					  <option value="S">SINGLE</option>
					  <option value="M">MARRIED</option>
					  <option value="P">SEPARATED</option>
					  <option value="W">WIDOWED</option>
					</select>
				  </div>
				  <div class="col-xs-4">
					Gender *
					<input type="text" class="form-control input-sm" ng-model="hireApp.app_gender" oninput="this.value = this.value.toUpperCase()">
				  </div>
				  <div class="col-xs-4">
					Height *
					<input type="text" class="form-control input-sm" ng-model="hireApp.app_height" oninput="this.value = this.value.toUpperCase()">
				  </div>
				  <div class="col-xs-4">
					Weight *
					<input type="text" class="form-control input-sm" ng-model="hireApp.app_weight" oninput="this.value = this.value.toUpperCase()">
				  </div>
				  <div class="col-xs-4">
					Driver's License Number
					<input type="text" class="form-control input-sm" ng-model="hireApp.app_driver_no" oninput="this.value = this.value.toUpperCase()">
				  </div>
				  <div class="col-xs-4">
					SSS Number
					<input type="text" class="form-control input-sm" ng-model="hireApp.app_sss" oninput="this.value = this.value.toUpperCase()">
				  </div>
				  <div class="col-xs-4">
					TIN Number
					<input type="text" class="form-control input-sm" ng-model="hireApp.app_tin" oninput="this.value = this.value.toUpperCase()">
				  </div>
				  <div class="col-xs-4">
					HDMF Number
					<input type="text" class="form-control input-sm" ng-model="hireApp.app_pagibig" oninput="this.value = this.value.toUpperCase()">
				  </div>
				  <div class="col-xs-4">
					PhilHealth Number
					<input type="text" class="form-control input-sm" ng-model="hireApp.app_philhealth" oninput="this.value = this.value.toUpperCase()">
				  </div>
				</div>
				<div class="col-xs-2" align="center">
				  <img src="contents/images/applicants/{{hireApp.applicant_id}}.png" on-error-src="contents/images/face.jpg" width="150px" height="150px" />
				</div>
				<div class="col-xs-10">
				  <div class="col-xs-12 col-sm-12 col-md-12">
				  <br/>
				  <h5><strong>City Address</strong></h5>
				  </div>
				  <div class="col-xs-12 col-sm-12 col-md-3">
					House No
					<input class="form-control input-sm" ng-model="hireApp.app_city_house_no" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
				  </div>
				  <div class="col-xs-12 col-sm-12 col-md-3">
					Building Name
					<input class="form-control input-sm" ng-model="hireApp.app_city_bldng_name" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
				  </div>
				  <div class="col-xs-12 col-sm-12 col-md-3">
					Street
					<input class="form-control input-sm" ng-model="hireApp.app_city_street" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
				  </div>
				  <div class="col-xs-12 col-sm-12 col-md-3">
					Subdivision/ Village
					<input class="form-control input-sm" ng-model="hireApp.app_city_subd" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
				  </div>
				  <div class="col-xs-12 col-sm-12 col-md-3">
					Barangay
					<input class="form-control input-sm" ng-model="hireApp.app_city_brngy" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
				  </div>
				  <div class="col-xs-12 col-sm-12 col-md-3">
					City
					<input class="form-control input-sm" ng-model="hireApp.app_city_city" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
				  </div>
				  <div class="col-xs-12 col-sm-12 col-md-3">
					Province
					<input class="form-control input-sm" ng-model="hireApp.app_city_prov" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
				  </div>
				  <div class="col-xs-12 col-sm-12 col-md-3">
					Zipcode
					<input class="form-control input-sm" ng-model="hireApp.app_city_zip" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
				  </div>
				</div>
				<div class="col-xs-10">
				  <div class="col-xs-12 col-sm-12 col-md-12">
				  <br/>
				  <h5><strong>Permanent Address</strong></h5>
				  </div>
				  <div class="col-xs-12 col-sm-12 col-md-3">
					House No
					<input class="form-control input-sm" ng-model="hireApp.app_perm_house_no" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
				  </div>
				  <div class="col-xs-12 col-sm-12 col-md-3">
					Building Name
					<input class="form-control input-sm" ng-model="hireApp.app_perm_bldng_name" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
				  </div>
				  <div class="col-xs-12 col-sm-12 col-md-3">
					Street
					<input class="form-control input-sm" ng-model="hireApp.app_perm_street" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
				  </div>
				  <div class="col-xs-12 col-sm-12 col-md-3">
					Subdivision/ Village
					<input class="form-control input-sm" ng-model="hireApp.app_perm_subd" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
				  </div>
				  <div class="col-xs-12 col-sm-12 col-md-3">
					Barangay
					<input class="form-control input-sm" ng-model="hireApp.app_perm_brngy" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
				  </div>
				  <div class="col-xs-12 col-sm-12 col-md-3">
					City
					<input class="form-control input-sm" ng-model="hireApp.app_perm_city" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
				  </div>
				  <div class="col-xs-12 col-sm-12 col-md-3">
					Province
					<input class="form-control input-sm" ng-model="hireApp.app_perm_prov" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
				  </div>
				  <div class="col-xs-12 col-sm-12 col-md-3">
					Zipcode
					<input class="form-control input-sm" ng-model="hireApp.app_perm_zip" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
				  </div>
				</div>
				<div class="col-xs-12">
				  <h5><strong>Employee Official Work Schedule</strong></h5>
				  <div class="col-xs-4">
					Select Schedule:
					<select style="width: 100%;" ng-model="hireApp.group_code" class="form-control input-sm">
					  <option ng-repeat="user in sched_hdr" ng-model="hireApp.group_code" ng-selected="user.group_code == hireApp.group_code" value="{{user.group_code}}" >
						 {{user.group_code}} - {{user.group_description}}
					  </option>
					</select>
				  </div>
				 
				</div>
				
	
				<div class="col-xs-12">
				  <h5><strong>Contact Person in case of Emergency</strong></h5>
				  <div class="col-xs-4">
					Name
					<input type="text" class="form-control input-sm" ng-model="hireApp.app_e_name" oninput="this.value = this.value.toUpperCase()"/>
				  </div>
				  <div class="col-xs-4">
					Contact No.
					<input type="text" class="form-control input-sm" ng-model="hireApp.app_e_number" oninput="this.value = this.value.toUpperCase()"/>
				  </div>
				  <div class="col-xs-4">
					Relationship
					<input type="text" class="form-control input-sm" ng-model="hireApp.app_e_notes" oninput="this.value = this.value.toUpperCase()"/>
				  </div>
	
				  <div class="col-xs-4">
					Name
					<input type="text" class="form-control input-sm" ng-model="hireApp.app_e_name2" oninput="this.value = this.value.toUpperCase()"/>
				  </div>
				  <div class="col-xs-4">
					Contact No.
					<input type="text" class="form-control input-sm" ng-model="hireApp.app_e_number2" oninput="this.value = this.value.toUpperCase()"/>
				  </div>
				  <div class="col-xs-4">
					Relationship
					<input type="text" class="form-control input-sm" ng-model="hireApp.app_e_notes2" oninput="this.value = this.value.toUpperCase()"/>
				  </div>
				</div>
				<div class="col-xs-12">
				  <h5><strong>Family Members</strong></h5>
				  <table class="table table-hover" style="font-size: 12px;">
					<tr>
					  <td>Name</td>
					  <td>Birthday</td>
					  <td>Age</td>
					  <td>Address</td>
					  <td>Occupation</td>
					  <td>Phone Number</td>
					  <td>Relationship</td>
					  <td>Dependent</td>
					
					</tr>
					<tr ng-repeat="fam in hireApp.family">
					  <td><input type="text" class="form-control input-sm" ng-model="fam.app_fam_name" oninput="this.value = this.value.toUpperCase()"></td>
					  <td><input type="date" class="form-control input-sm" ng-model="fam.app_fam_bday"></td>
					  <td><input type="number" class="form-control input-sm" ng-model="fam.app_fam_age"></td>
					  <td><input type="text" class="form-control input-sm" ng-model="fam.app_fam_add" oninput="this.value = this.value.toUpperCase()"></td>
					  <td><input type="text" class="form-control input-sm" ng-model="fam.app_fam_occupation" oninput="this.value = this.value.toUpperCase()"></td>
					  <td><input type="text" class="form-control input-sm" ng-model="fam.app_contact_no" oninput="this.value = this.value.toUpperCase()"></td>
					  <td><input type="text" class="form-control input-sm" ng-model="fam.app_relation_to" oninput="this.value = this.value.toUpperCase()"></td>
					  <td align="center"><input type="checkbox" ng-model="fam.app_dependent"></td>
					 
					</tr>
					<tr ng-if="hireApp.family.length == 0">
					  <td colspan="7">No Records Found</td>
					</tr>
				  </table>
				 
				</div>
				
				<div class="col-xs-12">
              <h5><strong>Educational Background</strong></h5>
              <div class="col-xs-12">
                <table class="table table-hover" style="font-size: 12px;">
                  <tr>
                    <td>Education Level</td>
                    <td>Name of School/University</td>
                    <td>Year Started</td>
                    <td>Year Ended</td>
                    <td>Year Graduated</td>
                    <td>Course</td>
                 
                  </tr>
                  <tr ng-repeat="educ in hireApp.educational_background">
                    <td><select class="form-control input-sm" 
								ng-model="educ.app_edu_level" 
								ng-change="educ.app_edu_level = educ.app_edu_level.toUpperCase()">
							<option ng-repeat="educlvl in educationlvls" 
									ng-value="educlvl">{{ educlvl }}</option>
						</select>
					</td>
                    <td><input type="text" class="form-control input-sm" ng-model="educ.app_edu_name" oninput="this.value = this.value.toUpperCase()"></td>
                    <td><input type="text" class="form-control input-sm" ng-model="educ.app_year_started" oninput="this.value = this.value.toUpperCase()"></td>
                    <td><input type="text" class="form-control input-sm" ng-model="educ.app_year_ended" oninput="this.value = this.value.toUpperCase()"></td>
                    <td><input type="text" class="form-control input-sm" ng-model="educ.app_course" oninput="this.value = this.value.toUpperCase()"></td>
                    <td><input type="text" class="form-control input-sm" ng-model="educ.app_grad_year" oninput="this.value = this.value.toUpperCase()"></td>
                   
                  <tr ng-if="hireApp.educational_background.length == 0">
                    <td colspan="5">No Records Found</td>
                  </tr>
                </table>
             
              </div>
            </div>
				<div class="col-xs-12">
				  <h5><strong>Work Experience</strong></h5>
				  <div class="col-xs-12">
					<table class="table table-hover" style="font-size: 12px;">
					  <tr>
						<td>Employer's Name</td>
						<td>Last Position Held</td>
						<td>Employed From</td>
						<td>Employed To</td>
						<td>Last Salary Held</td>
						<td>Responsibilities</td>
					
					  </tr>
					  <tr ng-repeat="work in hireApp.work_experience">
						<td><input type="text" class="form-control input-sm" ng-model="work.app_emp_name" oninput="this.value = this.value.toUpperCase()"></td>
						<td><input type="text" class="form-control input-sm" ng-model="work.app_last_post" oninput="this.value = this.value.toUpperCase()"></td>
						<td><input type="date" class="form-control input-sm" ng-model="work.app_employ_f" oninput="this.value = this.value.toUpperCase()"></td>
						<td><input type="date" class="form-control input-sm" ng-model="work.app_employ_t" oninput="this.value = this.value.toUpperCase()"></td>
						<td><input type="text" class="form-control input-sm" ng-model="work.app_salary" oninput="this.value = this.value.toUpperCase()"></td>
						<td><input type="text" class="form-control input-sm" ng-model="work.app_responsibility" oninput="this.value = this.value.toUpperCase()"></td>
						
					  </tr>
					  <tr ng-if="hireApp.work_experience.length == 0">
						<td colspan="7">No Records Found</td>
					  </tr>
					</table>
					
				  </div>
				</div>
				<div class="col-xs-12">
				  <h5><strong>Training's Attended</strong></h5>
				  <table class="table table-hover" style="font-size: 12px;">
					<tr>
					  <td>Title</td>
					  <td>Conducted by</td>
					  <td>Date</td>
					  <td>Place</td>
					 
					</tr>
					<tr ng-repeat="training in hireApp.training">
					  <td><input type="text" class="form-control input-sm" ng-model="training.app_title" oninput="this.value = this.value.toUpperCase()"></td>
					  <td><input type="text" class="form-control input-sm" ng-model="training.app_conducted_by" oninput="this.value = this.value.toUpperCase()"></td>
					  <td><input type="date" class="form-control input-sm" ng-model="training.app_date" oninput="this.value = this.value.toUpperCase()"></td>
					  <td><input type="text" class="form-control input-sm" ng-model="training.app_where" oninput="this.value = this.value.toUpperCase()"></td>
					
					
					<tr ng-if="hireApp.training.length == 0">
					  <td colspan="4">No Records Found</td>
					</tr>
				  </table>
				
				</div>


				<div class="col-md-12" align="right">
				  <!--input type="submit" class="btn btn-primary" value="Review and accept"/-->
				  <button class="btn btn-primary" ng-click="next(3, 'button')">Review and accept </button>
				</div>
				<!--/form-->
			  </div>
			  <div class="row w3-animate-opacity" ng-show="current==3">
				<div class="col-md-12">
				  <h4><strong>Summary</strong></h4>
				</div>
				<div class="col-md-12">
				  <table class="table" style="font-size: 12px;">
					<thead>
					  <th width="10%">#</th>
					  <th width="20%">Status</th>
					  <th width="70%" colspan="2">Remarks</th>
					</thead>
					<tbody>
					  <tr>
						<td>1</td>
						<td>
						  <i class="fa fa-check" style="color: green;" ng-if="selectedPosition != ''"></i>
						  <i class="fa fa-times" style="color: red;" ng-if="selectedPosition == ''"></i>
						</td>
						<td colspan="2">{{ selectedPosition }}</td>
					  </tr>
					  <tr>
						<td>2</td>
						<td>
						  <i class="fa fa-check" style="color: green;" ng-if="reviewTag"></i>
						  <i class="fa fa-times" style="color: red;" ng-if="!reviewTag"></i>
						</td>
						<td colspan="2">
						  <p ng-if="reviewTag">
							APPLICANT DETAILS HAS BEEN REVIEWED BY {{ user.userFName + " " + user.userLName }}
						  </p>
						  <p ng-if="!reviewTag">
							PLEASE REVIEW APPLICANT DETAILS
						  </p>
						</td>
					  </tr>
					  <tr>
						<td>3</td>
						<td>
						  <i class="fa fa-check" style="color: green;" ng-if="datasource != ''"></i>
						  <i class="fa fa-times" style="color: red;" ng-if="datasource == ''"></i>
						</td>
						<td colspan="2">
						  <div class="col-md-6 nopadding">
							SELECTED DATASOURCE 
						  </div>
						  <div class="col-md-6 nopadding">
							<select class="form-control input-sm" ng-model="hireApp.datasource" readonly>
							  <option ng-repeat="dt in datasources" value="{{dt.datasource_name}}"
							  ng-selected="dt.datasource_name == hireApp.datasource"
							  >{{ dt.datasource_desc }}</option>
							</select>
						  </div>
						</td>
					  </tr>
					  <tr>
						<td>4</td>
						<td>
						  <i class="fa fa-check" style="color: green;" ng-if="poslvl != ''"></i>
						  <i class="fa fa-times" style="color: red;" ng-if="poslvl == ''"></i>
						</td>
						
						<td>
						  <div class="col-md-6 nopadding">
							POSITION LEVEL DESCRIPTION
						  </div>
						  
						  <div class="col-md-6 nopadding">
							<input type="text" class="form-control input-sm" ng-model="hireApp.pos_lvldesc" disabled/>
						  </div>
						</td>
					  </tr>
					  <tr>
					  <td></td>
					  <td colspan="2">
						  <div class="col-md-6 nopadding">
							<br/>
							HIRING DATE
						  </div>
						  <div class="col-md-6 nopadding">
							<br/>
							<input type="date" class="form-control input-sm" ng-model="dateHire" />
						  </div>
						</td>
					  </tr>
					</tbody>
				  </table>
				</div>
				
			  </div>
	
			  <div class="row w3-animate-opacity" ng-show="current==4">
				<div class="col-xs-12">
				  <h4><strong>Input Applicant's Initial Salary</strong></h4>
				</div>
				<div class="col-xs-12">
				  <table class="table" style="font-size: 12px;">
					<thead>
					  <th width="10%">Status</th>
					  <th width="90%" colspan="5">Details</th>
					</thead>
					<tbody>
					  <tr>
						<td>
						  <i class="fa fa-check" style="color: green;" ng-if="basicPay != ''"></i>
						  <i class="fa fa-times" style="color: red;" ng-if="basicPay == ''"></i>
						</td>
						
						<td>
						  <div class="col-xs-2">
							Hired Date *
							<input type="date" class="form-control input-sm" ng-model="dateHire" oninput="this.value = this.value.toUpperCase()">
						  </div>
						  <div class="col-xs-2">
							Basic Pay *
							<input type="number" class="form-control input-sm" ng-model="basicPay" oninput="this.value = this.value.toUpperCase()">
						  </div>
	
						  <div class="col-xs-3">
							Remarks *
							<input type="text" class="form-control input-sm" ng-model="remarks" oninput="this.value = this.value.toUpperCase()">
						  </div>
						  <div class="col-xs-3">
							Inserted By: *
							<input type="text" class="form-control input-sm" ng-model="userName" oninput="this.value = this.value.toUpperCase()" readonly>
						  </div>
						  <div class="col-xs-2">
							Date Effective *
							<input type="date" class="form-control input-sm" ng-model="dateNow" oninput="this.value = this.value.toUpperCase()">
						  </div>
						</td>
	
					  </tr>
					
	
	
					</tbody>
				  </table>
				</div>
				<div class="col-md-12" align="right">
				  <button class="btn btn-primary" ng-show="selectedPosition != '' && reviewTag && poslvl != '' && reviewTag && basicPay != ''" ng-click="proceedHiring(hireApp)">Finish</button>
				</div>
			</div>
			<div align="center" ng-show="finish">
			  <p><i class="fa fa-circle-o-notch w3-spin" style="font-size:50px"></i></p>
			  <h4>Processing, please wait</h4>
			</div>
			`;
	
		  /* <button class="btn btn-primary" ng-show="selectedPosition != '' && reviewTag && poslvl != '' && reviewTag && basicPay != ''" ng-click="proceedHiring(hireApp)">Finish</button> */ 
		  var template = angular.element(tplCrop);
		  var linkFn = $compile(template);
		  var html = linkFn($scope);
	
		  bootbox.dialog({
			size: "large",
			message: html,
			onEscape: true
		  });
		})
	  } 

	//new code 250206

	//new code
	$scope.createPR = function() {

		$scope.pr = {
			divID: 0,
			deptID: 0,
			posID: 0,
			posID: '',
			posDes: '',
			empBranch : '01',
			posSectID: '',
			posDivID: '',
			posDeptID: '',
			posCompID: '',
			posSectName: '',
			posDivName: '',
			posDeptName: '',
			posCompName:'',
			division: "",
			department: "",
			position: "",
			status: "R",
			eType:"REGULAR",
			assignedToProj:"NO",
			projName:"",
			underProbi:"YES",
			statusOthers: "",
			dateNeeded: new Date(moment().format("YYYY-MM-DD")),
			noRequired: 0,
			ageRange: "",
			sex: "",
			reason: "",
			reasonRemarks: "",
			educ1: "",
			educ2: "",
			educ3: "",
			exp1: "",
			exp2: "",
			exp3: "",
			license1: "",
			license2: "",
			license3: "",
			skill1: "",
			skill2: "",
			skill3: "",
			char1: "",
			char2: "",
			char3: "",
			requestedBy: "",
			requestedByID: "",
			requestedByDate: new Date(moment().format("YYYY-MM-DD")),
			recommendedBy: "",
			recommendedByID: "",
			recommendedByDate: new Date(moment().format("YYYY-MM-DD")),
			receivedBy: "",
			receivedByID: "",
			receivedByDate: new Date(moment().format("YYYY-MM-DD")),
			approvedBy: "",
			approvedByID: "",
			approvedByDate: new Date(moment().format("YYYY-MM-DD")),
			emp_code: $scope.user.userAccount,
		};
		$scope.positions = [];
		adminFactory.getAllPositions2().then(function(result) {
			$scope.positions = result.data;
		})
		tplCrop = `
			<div class="container-fluid">
				<h4><strong>Personnel Requisition</strong></h4>
				<div style="max-height: 70%; overflow-y: auto;">
					<div class="col-md-6">
						Requisitioning Division
						<input type="text" class="form-control input-sm" ng-model="pr.division" readonly/>
					</div>
					<div class="col-md-6">
						Requisitioning Department
						<input type="text" class="form-control input-sm" ng-model="pr.department" readonly/>
					</div>
					<div class="row">
					<div class="col-md-12">
						<div class="col-md-6">
							Position Title <a ng-click="viewPositions()" style="cursor: pointer;">...</a>
							<input type="text" class="form-control input-sm" ng-model="pr.position" readonly/>
						</div>
					</div>
					
					</div>

					<div class="col-md-3">
						Department
                		<input type="text" class="form-control input-sm" ng-model="pr.posDeptName" ng-disabled="pr.status != 'R'" readonly>
					</div>
					<div class="col-md-3">
						Division
						<input type="text" class="form-control input-sm" ng-model="pr.posDivName" ng-disabled="pr.status != 'R'" readonly>
					</div>
					<div class="col-md-3">
						Section
						<input type="text" class="form-control input-sm" ng-model="pr.posSectName" ng-disabled="pr.status != 'R'" readonly>
					</div>
					<div class="col-md-3">
						Location
						<select class="form-control input-sm" ng-model="pr.empBranch" >
							<option ng-repeat="branch in branch_list" value="{{branch.branch_code}}">
								{{branch.branch_code}} - {{branch.branch_name}}
							</option>
						</select>
					</div>
					
					
						
					<div class="row">
						<div class="col-md-12">
							<div class="col-md-6">
							Status
							<select class="form-control input-sm" ng-model="pr.status">
								<!-- <option value="PB">Probationary</option> -->
								<option value="R">Regular/Contractual</option>
								<option value="A">Agency</option>
								<!-- <option value="PR">Project</option> -->
								<!-- <option value="PT">Part-Time</option> -->
								<option value="O">OJT</option>
								<option value="C">Casual</option>
								<!-- <option value="OTH">Others</option> -->
							</select>
							</div>
						</div>
					</div>

					
					<div class="col-md-3">
						Employement Type
						<select class="form-control input-sm" ng-model="pr.eType" ng-disabled="pr.status != 'R'">
							<option ng-if="pr.status != 'R'" value=""></option>
							<option ng-if="pr.status == 'R'" value="REGULAR">Regular</option>
							<option ng-if="pr.status == 'R'" value="CONTRACTUAL">Contractual</option>
						</select> 
					</div>
					<div class="col-md-3">
						Under Probation
						<select class="form-control input-sm" ng-model= "pr.underProbi" ng-disabled="pr.status != 'R'">
							<option value="YES">Yes</option>
							<option value="NO">No</option>
						</select>
					</div>
					<div class="col-md-3">
						Assigned To Project
						<select class="form-control input-sm" ng-model= "pr.assignedToProj" ng-disabled="pr.status != 'R'"  >
							<option value="YES">Yes</option>
							<option value="NO">No</option>
						</select>
					</div>
					<div class="col-md-3">
						Project Name
           				<input type="text" class="form-control input-sm" ng-model="pr.projName" ng-disabled="pr.status != 'R'">
					</div>
					<div class="col-md-3">
						Date Needed
						<input type="date" class="form-control input-sm" ng-model="pr.dateNeeded" oninput="this.value = this.value.toUpperCase()"/>
					</div>
					<div class="col-md-3">
						Number Required
						<input type="number" class="form-control input-sm" ng-model="pr.noRequired"/>
					</div>
					<div class="col-md-3">
						Age Range
						<input type="text" class="form-control input-sm" ng-model="pr.ageRange"/>
					</div>
					<div class="col-md-3">
						Sex
						<select class="form-control input-sm" ng-model="pr.sex">
		            		<option value="Male">Male</option>
		            		<option value="Female">Female</option>
		            		<option value="Either">Either</option>
		            	</select>
					</div>
					<div class="col-md-12">
						Reason for request
						<select class="form-control input-sm" ng-model="pr.reason">
							<option value="For New Position">For New Position</option>
			                <option value="Replacement for Resigned Employee">Replacement for Resigned Employee</option>
			                <option value="For Project Hiring">For Project Hiring</option>
			                <option value="Reliever of Employee on leave">Reliever of Employee on leave</option>
			                <option value="Replacement for Transferred Employee">Replacement for Transferred Employee</option>
							<option value="Replacement for End of Contract Employee">Replacement for End of Contract Employee</option>
			                <option value="Additional Requirement">Additional Requirement</option>
		            	</select><br/>
		            	<input type="text" class="form-control input-sm" ng-model="pr.reasonRemarks" oninput="this.value = this.value.toUpperCase()"/>
					</div>
					<br>
					<h4 style="margin-top:10px;"><strong>Job Description</strong></h4>
					<div class="col-md-2">
						EDUCATION
					</div>
					<div class="col-md-10">
						<input type="text" class="form-control input-sm" ng-model="pr.educ1" oninput="this.value = this.value.toUpperCase()" /><br/>
						<input type="text" class="form-control input-sm" ng-model="pr.educ2" oninput="this.value = this.value.toUpperCase()" /><br/>
						<input type="text" class="form-control input-sm" ng-model="pr.educ3" oninput="this.value = this.value.toUpperCase()" /><br/>
					</div>
					<div class="col-md-2">
						WORK EXPERIENCE
					</div>
					<div class="col-md-10">
						<input type="text" class="form-control input-sm" ng-model="pr.exp1" oninput="this.value = this.value.toUpperCase()" /><br/>
						<input type="text" class="form-control input-sm" ng-model="pr.exp2" oninput="this.value = this.value.toUpperCase()" /><br/>
						<input type="text" class="form-control input-sm" ng-model="pr.exp3" oninput="this.value = this.value.toUpperCase()" /><br/>
					</div>
					<div class="col-md-2">
						LICENSING REQUIREMENTS
					</div>
					<div class="col-md-10">
						<input type="text" class="form-control input-sm" ng-model="pr.license1" oninput="this.value = this.value.toUpperCase()" /><br/>
						<input type="text" class="form-control input-sm" ng-model="pr.license2" oninput="this.value = this.value.toUpperCase()" /><br/>
						<input type="text" class="form-control input-sm" ng-model="pr.license3" oninput="this.value = this.value.toUpperCase()" /><br/>
					</div>
					<div class="col-md-2">
						SKILLS/ABILITIES
					</div>
					<div class="col-md-10">
						<input type="text" class="form-control input-sm" ng-model="pr.skill1" oninput="this.value = this.value.toUpperCase()" /><br/>
						<input type="text" class="form-control input-sm" ng-model="pr.skill2" oninput="this.value = this.value.toUpperCase()" /><br/>
						<input type="text" class="form-control input-sm" ng-model="pr.skill3" oninput="this.value = this.value.toUpperCase()" /><br/>
					</div>
					<div class="col-md-2">
						PERSONAL CHARACTERISTICS
					</div>
					<div class="col-md-10">
						<input type="text" class="form-control input-sm" ng-model="pr.char1" oninput="this.value = this.value.toUpperCase()" /><br/>
						<input type="text" class="form-control input-sm" ng-model="pr.char2" oninput="this.value = this.value.toUpperCase()" /><br/>
						<input type="text" class="form-control input-sm" ng-model="pr.char3" oninput="this.value = this.value.toUpperCase()" /><br/>
					</div>
				</div>
				<div class="col-md-3">
					Requested by <a ng-click="getEmp('requestedBy')" style="cursor: pointer;">...</a>
					<input type="text" class="form-control input-sm" ng-model="pr.requestedBy" oninput="this.value = this.value.toUpperCase()" readonly/>
				</div>
				<div class="col-md-3">
					Date
					<input type="date" class="form-control input-sm" ng-model="pr.requestedByDate"/>
				</div>
				<div class="col-md-3">
					Recommended by <a ng-click="getEmp('recommendedBy')" style="cursor: pointer;">...</a>
					<input type="text" class="form-control input-sm" ng-model="pr.recommendedBy" oninput="this.value = this.value.toUpperCase()" readonly/>
				</div>
				<div class="col-md-3">
					Date
					<input type="date" class="form-control input-sm" ng-model="pr.recommendedByDate"/>
				</div>
				<div class="col-md-3">
					Recommending Approval <a ng-click="getEmp('receivedBy')" style="cursor: pointer;">...</a>
					<input type="text" class="form-control input-sm" ng-model="pr.receivedBy" oninput="this.value = this.value.toUpperCase()" readonly/>
				</div>
				<div class="col-md-3">
					Date
					<input type="date" class="form-control input-sm" ng-model="pr.receivedByDate"/>
				</div>
				<div class="col-md-3">
					Approved by <a ng-click="getEmp('approvedBy')" style="cursor: pointer;">...</a>
					<input type="text" class="form-control input-sm" ng-model="pr.approvedBy" oninput="this.value = this.value.toUpperCase()" readonly/>
				</div>
				<div class="col-md-3">
					Date
					<input type="date" class="form-control input-sm" ng-model="pr.approvedByDate"/>
				</div>
				<div class="col-md-12" align="right">
					<br/>
					<button class="btn btn-primary" ng-click="savePR(pr)">Create</button>
					<button class="btn btn-danger" ng-click="closeModal()">Close</button>
				</div>
			</div>
		`;
		template = angular.element(tplCrop);
		linkFn = $compile(template);
		html = linkFn($scope);

		bootbox.dialog({
			message: html,
			size: "large"
			//className: "dialogWide"
		});
	}

	$scope.closeModal = function (){
		bootbox.hideAll();
	}

	$scope.savePR = function(pr) {
		bootbox.confirm("Confirm action for creation of PR for " + pr.position, function(ans) {
			if (ans) {
				$scope.pr.dateNeeded = moment($scope.pr.dateNeeded).format("YYYY-MM-DD");
				adminFactory.createPR(pr).then(function(result) {
					console.log(result);
					if (result.data.message == "success") {
						bootbox.hideAll();
						bootbox.alert("New PR has been successfuly created!");
						$scope.prs = [];
						adminFactory.getPendingPR().then(function(result2) {
							$scope.prs = result2.data;
						})
					} else {
						bootbox.alert(result.data.message);
					}
				})
			}
		})
	}

	$scope.getEmp = function(category) {
		$scope.cat = category;
		var tplCrop = `<fieldset>
	                    <input type="text" class="form-control input-sm" ng-model="empSearch" placeholder="Search here..."/>
	                    <br/>
	                    <div style="width: 100%; height: 60%; overflow-y: scroll;">
	                      <table class="table table-hover" style="font-size: 12px;">
	                        <tr>
	                          <td><strong>ID</strong></td>
	                          <td><strong>NAME</strong></td>
	                        </tr>
	                        <tr ng-repeat="emp in employees| filter: empSearch" style="cursor: pointer;" title="Select ` + category + `" ng-click="selectedEmp(cat, emp)">
	                          <td>{{ emp.emp_code }}</td>
	                          <td>{{ emp.emp_name }}</td>
	                        </tr>
	                      </table>
	                    </div>
	                  </fieldset>`;
		var template = angular.element(tplCrop);
		var linkFn = $compile(template);
		var html = linkFn($scope);

		bootbox.dialog({
			message: html,
			title: "HRIS+: Personnel Requisition",
			buttons: {
				cancel: {
					label: "Close",
					className: "btn btn-primary btn-sm",
					callback: function() {
						return true;
					}
				}
			}
		});
	}

	$scope.selectedEmp = function(cat, emp) {
		if (cat == 'requestedBy') {
			$scope.pr.requestedByID = emp.emp_code;
			$scope.pr.requestedBy = emp.emp_name;
		} else if (cat == 'recommendedBy') {
			$scope.pr.recommendedByID = emp.emp_code;
			$scope.pr.recommendedBy = emp.emp_name;
		} else if (cat == 'receivedBy') {
			$scope.pr.receivedByID = emp.emp_code;
			$scope.pr.receivedBy = emp.emp_name;
		} else if (cat == 'approvedBy') {
			$scope.pr.approvedByID = emp.emp_code;
			$scope.pr.approvedBy = emp.emp_name;
		}
	}

	$scope.viewPositions = function() {
		var tplCrop = `<fieldset>
	                    <input type="text" class="form-control input-sm" ng-model="posSearch" placeholder="Search here..."/>
	                    <br/>
	                    <div style="width: 100%; height: 60%; overflow-y: scroll;">
	                      <table class="table table-hover" style="font-size: 12px;">
	                        <tr>
	                          <td><strong>POSITION TITLE</strong></td>
	                          <td><strong>DIVISION</strong></td>
	                          <td><strong>DEPARTMENT</strong></td>
	                          <td><strong>COMPANY</strong></td>
	                        </tr>
	                        <tr ng-repeat="pos in positions| filter: posSearch" style="cursor: pointer;" title="Select Position" ng-click="selectPos(pos)">
	                          <td>{{ pos.Post_title }}</td>
	                          <td>{{ pos.div_desc }}</td>
	                          <td>{{ pos.dept_desc }}</td>
	                          <td>{{ pos.comp_desc }}</td>
	                        </tr>
	                      </table>
	                    </div>
	                  </fieldset>`;
		var template = angular.element(tplCrop);
		var linkFn = $compile(template);
		var html = linkFn($scope);

		bootbox.dialog({
			message: html,
			title: "HRIS+: Personnel Requisition",
			buttons: {
				cancel: {
					label: "Close",
					className: "btn btn-primary btn-sm",
					callback: function() {
						return true;
					}
				}
			}
		});
	}

	// $scope.selectPos = function(pos) {

	// 	$scope.pr.posID = pos.id;
	// 	$scope.pr.divID = pos.div_id;
	// 	$scope.pr.deptID = pos.dept_id;
	// 	$scope.pr.division = pos.div_desc;
	// 	$scope.pr.department = pos.dept_desc;
	// 	$scope.pr.position = pos.Post_title
	// 	//$scope.positionSpecs(id);
	// }


	//new code 250206

	$scope.selectPos = function(pos) {

		$scope.pr.posID = pos.id;
		$scope.pr.divID = pos.div_id;
		$scope.pr.deptID = pos.dept_id;
		$scope.pr.division = pos.div_name;
		$scope.pr.department = pos.dept_name;
		$scope.pr.position = pos.Post_title;
		$scope.pr.posSectID = pos.sect_id;
		$scope.pr.posDivID = pos.div_id;
		$scope.pr.posDeptID = pos.dept_id;
		$scope.pr.posCompID = pos.comp_id;
		$scope.pr.posSectName = pos.sect_name,
		$scope.pr.posDivName = pos.div_name;
		$scope.pr.posDeptName = pos.dept_name;
		$scope.pr.posCompName = pos.comp_desc;
		//$scope.positionSpecs(id);
	}



	$scope.newApplicant = function() {
		newApp();
	}

	function newApp() {
		$scope.applicant = {
			app_photo: "",
			app_photo_type: "",
			emp_code: $scope.user.userAccount,
			applicant_id: "",
			app_fname: "",
			app_mi: "",
			app_lname: "",
			app_res_add_a: "",
			app_res_tel: "",
			app_city_add_a: "",
			app_city_tell_no: "",
			app_prov_add_a: "",
			app_prov_tell_no: "",
			app_handphone: "",
			app_email: "",
			app_bday: "",
			app_bday_place: "",
			app_religion: "",
			app_nationality: "",
			app_m_status: "",
			app_gender: "",
			app_driver_no: "",
			app_sss: "",
			app_tin: "",
			app_pagibig: "",
			family: [{
				id: 0,
				app_fam_name: "",
				app_fam_bday: "",
				app_fam_age: "",
				app_fam_add: "",
				app_fam_occupation: "",
				app_contact_no: "",
				app_relation_to: "",
				app_dependent: ""
			}],
			educational_background: [{
				id: 0,
				app_edu_level: "",
				app_edu_name: "",
				app_course: "",
				app_grad_year: ""
			}],
			work_experience: [{
				id: 0,
				app_emp_name: "",
				app_last_post: "",
				app_employ_f: "",
				app_employ_t: "",
				app_salary: "",
				app_responsibility: ""
			}],
			scholarship: [{
				id: 0,
				app_awards_des: "",
				app_year: ""
			}],
			license_exam: [{
				id: 0,
				app_exam_des: "",
				app_rating: "",
				app_exam_date: "",
				app_exam_place: ""
			}],
			training: [{
				id: 0,
				app_title: "",
				app_conducted_by: "",
				app_date: "",
				app_where: ""
			}],
			additional_info: {
				app_languages_a: "",
				app_hobbies_a: "",
				app_strength_a: "",
				app_weakness_a: "",
				app_comp_sep: "",
				app_comp_sep_dtl: "",
				app_drive_year: "",
				app_drive_accident: "",
				app_drive_accident_dtl: ""
			}
		};
	}

	$scope.uploadPhoto = function() {
		tplCrop = `
			<div class="container-fluid">
				<div class="col-md-12" align="center">
					<h4><strong>TAKE A PHOTO</strong></h4>
					<div class="d-flex justify-content-center align-items-center" style="width: 300px; background: #212225; margin: 23px 0;">
	                    <div class="alert alert-error ng-scope" ng-show="webcamError" style="position: absolute; transform: translate(-50%, -50%); top: 50%; left: 50%; color: white;">
	                        <span>No webcam detected.</span>
	                    </div>
	                    <webcam channel="channel" on-streaming="onSuccess()" on-error="onError(err)" on-stream="onStream(stream)" id="checkVideo"></webcam>
	                    <canvas ng-model="ctxPat" id="snapshot" width="150" height="200" ng-hide="true"></canvas>
	                </div>
	                <button class="btn btn-primary" ng-click="makeSnapshot()"><i class="fa fa-camera"></i> Capture</button>
					<hr/>
				</div>
				<div class="file-upload col-md-12" align="center">
					<h4><strong>OR UPLOAD A FILE PHOTO</strong></h4>
	                <input type="file" id="fileInput" accept="image/*" onchange="angular.element(this).scope().handleFileSelect(this.files)"/>
					<br/>
					<button class="btn btn-primary" ng-click="uploadFile()">Upload</button>
				</div>
			</div>
		`;

		template = angular.element(tplCrop);
		linkFn = $compile(template);
		html = linkFn($scope);

		bootbox.dialog({
			message: html,
			onEscape: true
		});
	}

	$scope.handleFileSelect = function(files) {
		if (files && files.length > 0) {
			$scope.myFile = files[0];
			console.log('File selected:', $scope.myFile);
		}
	};

	$scope.uploadFile = function() {
		var file = $scope.myFile;
		console.log('File selected:', file);
		
		// Validate that a file was selected
		if (!file) {
			bootbox.alert('Please select a file first');
			return;
		}
		
		// Validate that it's a valid file object
		if (!(file instanceof Blob)) {
			bootbox.alert('Invalid file selected');
			return;
		}
		
		/*adminFactory.uploadFile(file, emp_code).then(function(result){
	        bootbox.hideAll();
	        $scope.time = moment().format();
	        console.log(result.data.message);
	        if(result.data.message == "success"){
	        	bootbox.alert("Successfully uploaded");
	        }else{
	        	bootbox.alert("Failed to uploaded");
	        }
	    })*/

		//var file = file;
		getBase64(file);
		console.log($scope.snapshotData);
	};

	function getBase64(file) {
		var reader = new FileReader();
		reader.readAsDataURL(file);
		reader.onload = function() {
			console.log('File loaded, setting photo data');
			if (!$scope.$$phase) {
				$scope.$apply(function() {
					$scope.applicant.app_photo = reader.result;
					$scope.applicant.app_photo_type = file.type;
					console.log('Photo set via $apply:', $scope.applicant.app_photo.substring(0, 50));
				});
			} else {
				$scope.applicant.app_photo = reader.result;
				$scope.applicant.app_photo_type = file.type;
				console.log('Photo set directly:', $scope.applicant.app_photo.substring(0, 50));
			}
			bootbox.hideAll();
		};
		reader.onerror = function(error) {
			console.log('Error: ', error);
			bootbox.alert('Failed to upload file');
		};
	}

	function checkAllFields(array) {
		//$x 
	}

	var _video = null,
		patData = null;

	$scope.showDemos = false;
	$scope.edgeDetection = false;
	$scope.mono = false;
	$scope.invert = false;

	$scope.patOpts = {
		x: 50,
		y: 25,
		w: 150,
		h: 200
	};


	$scope.channel = {};

	$scope.webcamError = false;
	$scope.onError = function(err) {
		if (!$scope.$$phase) {
			$scope.$apply(
				function() {
					$scope.webcamError = err;
				}
			);
		} else {
			$scope.webcamError = err;
		}
	};

	$scope.onSuccess = function() {

		_video = $scope.channel.video;
		if (!$scope.$$phase) {
			$scope.$apply(function() {
				$scope.patOpts.w = _video.width;
				$scope.patOpts.h = _video.height;
				$scope.showDemos = true;
			});
		} else {
			$scope.patOpts.w = _video.width;
			$scope.patOpts.h = _video.height;
			$scope.showDemos = true;
		}
	};

	$scope.makeSnapshot = function makeSnapshot() {
		if (_video) {
			$scope.patCanvas = document.querySelector('#snapshot');
			if (!$scope.patCanvas) return;

			$scope.patCanvas.width = _video.width;
			$scope.patCanvas.height = _video.height;
			$scope.ctxPat = $scope.patCanvas.getContext('2d');

			var idata = getVideoData($scope.patOpts.x, $scope.patOpts.y, $scope.patOpts.w, $scope.patOpts.h);
			$scope.ctxPat.putImageData(idata, 0, 0);

			sendSnapshotToServer($scope.patCanvas.toDataURL());

			$scope.patData = idata;
			console.log($scope.ctxPat);
		}
	};

	$scope.downloadSnapshot = function downloadSnapshot(dataURL) {
		$scope.isImgOk = true;
		$scope.tempImage = dataURL;
		console.log(dataURL);
	};

	$scope.takeAgain = function() {
		$scope.isImgOk = false;
		console.log($scope.snapshotData);
		$scope.snapshotData = "";
	}



	var getVideoData = function getVideoData(x, y, w, h) {
		var hiddenCanvas = document.createElement('canvas');
		hiddenCanvas.width = _video.width;
		hiddenCanvas.height = _video.height;
		var ctx = hiddenCanvas.getContext('2d');
		ctx.drawImage(_video, 0, 0, _video.width, _video.height);
		return ctx.getImageData(x, y, w, h);
	};

	var sendSnapshotToServer = function sendSnapshotToServer(imgBase64) {
		console.log('Snapshot captured, setting photo data');
		if (!$scope.$$phase) {
			$scope.$apply(function() {
				$scope.applicant.app_photo = imgBase64;
				$scope.applicant.app_photo_type = "image/png";
				console.log('Snapshot set via $apply:', imgBase64.substring(0, 50));
			});
		} else {
			$scope.applicant.app_photo = imgBase64;
			$scope.applicant.app_photo_type = "image/png";
			console.log('Snapshot set directly:', imgBase64.substring(0, 50));
		}
		// Close the modal after capturing
		bootbox.hideAll();
	};


	(function() {
		var requestAnimationFrame = window.requestAnimationFrame || window.mozRequestAnimationFrame ||
			window.webkitRequestAnimationFrame || window.msRequestAnimationFrame;
		window.requestAnimationFrame = requestAnimationFrame;
	})();

	var start = Date.now();

	function applyEffects(timestamp) {
		var progress = timestamp - start;

		if (_video && $scope.edgeDetection) {
			var videoData = getVideoData(0, 0, _video.width, _video.height);

			var resCanvas = document.querySelector('#result');
			if (!resCanvas) return;

			resCanvas.width = _video.width;
			resCanvas.height = _video.height;
			var ctxRes = resCanvas.getContext('2d');
			ctxRes.putImageData(videoData, 0, 0);

			Pixastic.process(resCanvas, "edges", {
				mono: $scope.mono,
				invert: $scope.invert
			});
		}

		if (progress < 20000) {
			requestAnimationFrame(applyEffects);
		}
	}

	requestAnimationFrame(applyEffects);
})