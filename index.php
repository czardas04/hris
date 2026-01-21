<html lang="en" data-ng-app="hrisApp">
	<?php $version = parse_ini_file("version.ini"); ?>
	<head>
		<title>HRIS+</title>
		<meta http-equiv="content-type" content="text/html; charset=utf-8" />
		
		<link rel="icon" type="image/png" href="contents/images/favicon.jpg?v=<?php echo $version['version_no'];?>">
		<link rel="stylesheet" href="contents/css/bootstrap3.css?v=<?php echo $version['version_no'];?>" media="screen">
		<link rel="stylesheet" href="contents/css/custom.min.css?v=<?php echo $version['version_no'];?>">
		<link rel="stylesheet" type="text/css" href="contents/css/font-awesome.css?v=<?php echo $version['version_no'];?>" />
		<link rel="stylesheet" href="contents/css/ej.widgets.all.min.css?v=<?php echo $version['version_no'];?>"  />
		<link href="scripts/jquerysctipttop.css?v=<?php echo $version['version_no'];?>" rel="stylesheet" type="text/css">
		<link href='scripts/loading-bar.css?v=<?php echo $version['version_no'];?>' rel='stylesheet' />
		<link href="contents/ej.widgets.all.min.css?v=<?php echo $version['version_no'];?>" rel="stylesheet" />
		<link href="contents/default-responsive.css?v=<?php echo $version['version_no'];?>" rel="stylesheet" />
		<link href="contents/w3.css?v=<?php echo $version['version_no'];?>" rel="stylesheet" />
		<link rel="stylesheet" href="contents/css/extra.css?v=<?php echo $version['version_no'];?>">
		<link rel="stylesheet" href="contents/css/star-rating.css?v=<?php echo $version['version_no'];?>" media="all" rel="stylesheet" type="text/css"/>
		<link href='scripts/datepicker.css?v=<?php echo $version['version_no'];?>' rel='stylesheet' type='text/css'>
		<link href='contents/css/calendar.less?v=<?php echo $version['version_no'];?>' rel='stylesheet' type='text/less'>
		<link href="contents/css/switchery.min.css?v=<?php echo $version['version_no'];?>" rel="stylesheet">
		<link href="contents/css/fullcalendar.css?v=<?php echo $version['version_no'];?>" rel="stylesheet">
		<link href="contents/css/magnific-popup.css?v=<?php echo $version['version_no'];?>" rel="stylesheet">
		<link href="contents/css/custom-bootbox.css?v=<?php echo $version['version_no'];?>" rel="stylesheet">
		
		<!-- <link href="https://cdnjs.cloudflare.com/ajax/libs/twitter-bootstrap/4.5.2/css/bootstrap.css" rel="stylesheet"> -->
		<link href="https://cdn.datatables.net/1.11.3/css/dataTables.bootstrap4.min.css" rel="stylesheet">
		<link href="https://cdn.datatables.net/fixedcolumns/4.0.1/css/fixedColumns.bootstrap4.min.css" rel="stylesheet">
	</head>
	<body data-ng-controller="navBarController" ng-class="{'loginBg' : currentRoute == '/login'}">
		<div class="bb-alert alert">
			<span></span>
		</div>
		<div class="navbar navbar-default navbar-fixed-top" id = "none-printable" ng-hide="currentRoute == '/login'">
			<div class="container-fluid">
				<div class="navbar-header" ng-hide="isMobile">
					<h2 style="color: white;">
					<img src="contents/images/aspac-white.png" height="30px;">
					<strong>HRIS+</strong>
					</h2>
					<button ng-if="(authentication.isAuth && authentication.position != 'rnkNfile') == true" class="navbar-toggle" type="button" data-toggle="collapse" data-target="#navbar-main">
					<span class="icon-bar"></span>
					<span class="icon-bar"></span>
					<span class="icon-bar"></span>
					</button>
				</div>
				<div class="navbar-collapse collapse" id="navbar-main">
					<ul class="nav navbar-nav navbar-right">
						<li ng-show="authentication.isAuth"><a ui-sref="home" ui-sref-active="active"><i class="glyphicon glyphicon-home"></i> </a></li>
						<li ng-show="authentication.isAuth" ng-if="authentication.isReception == true"><a ui-sref="e-planner" ui-sref-active="active">E-planner </a></li>
						<li ng-show="authentication.isAuth" class="dropdown">
							<a class="dropdown-toggle" data-toggle="dropdown" role="button" aria-expanded="false">Applications <span class="caret"></span></a>
							<ul class="dropdown-menu dropdown-menu-right" role="menu">
								<li><a ui-sref="applications-CWS">Change of Work Schedule</a></li>
								<li><a ui-sref="applications-LOA">Leave of Absence</a></li>
								<li><a ui-sref="applications-OB">Official Business</a></li>
								<li ng-if="authentication.position == 'dh' || authentication.position == 'dvh' || authentication.position == 'ch' ||authentication.position == 'sh'"><a ui-sref="applications-SS">Suspension </a></li>
								<!-- <li><a ui-sref="applications-UT">Undertime </a></li> -->
								<li><a ui-sref="applications-OT">Over Time </a></li>
								<li ng-if="(authentication.isAuth && authentication.position != 'rnkNfile') == true" class="divider"></li>
								<li ng-if="(authentication.isAuth && authentication.position != 'rnkNfile') == true"><a ui-sref="application-personnel-requisition">Personnel Requisition</a></li>
								<li ng-if="authentication.rtable != 'sect_code'">
									<a  style="cursor:hand;" ui-sref="pma-applications">Personnel Movement</a>
								</li>
							</ul>
						</li>
						<li ng-if="(authentication.isAuth && authentication.position != 'rnkNfile') == true" class="dropdown" ng-if="authentication.isAdmin">
							<a class="dropdown-toggle" data-toggle="dropdown" role="button" aria-expanded="false">Approvals <span class="caret"></span></a>
							<ul class="dropdown-menu dropdown-menu-right" role="menu">
								<li><a ui-sref="approvals-CWS">Change of Work Schedule</a></li>
								<li><a ui-sref="approvals-LOA">Leave of Absence</a></li>
								<li><a ui-sref="approvals-OB">Official Business</a></li>
								<li ng-if="authentication.position == 'dh' || authentication.position == 'ch'||authentication.position == 'sh'"><a ui-sref="approvals-SUS">Suspension</a></li>
								<!-- <li><a ui-sref="approvals-UT">Undertime </a></li> -->
								<li><a ui-sref="approvals-OT">Over Time</a></li>
								<li ng-if="authentication.rtable == 'div_code' || authentication.rtable == 'dept_code'"><a ui-sref="approvals-OT-submit"> &nbsp &nbsp &nbsp Actual OT</a></li>

								<li class="divider"></li>
								<li><a ui-sref="approvals-training">Training</a></li>

								<li ng-if="authentication.rtable != 'sect_code'" class="divider"></li>
								<li ng-if="authentication.rtable != 'sect_code'"><a ui-sref="approvals-PR">Personnel Requisition</a></li>
								<li ng-if="authentication.rtable != 'sect_code'"><a ui-sref="pma-approvals">Personnel Movement</a></li>
								<li ng-if="(authentication.isAuth && authentication.isHiring) == true "><a ui-sref="approvals-SA">Hiring</a></li>
							</ul>
							<li ng-if="(authentication.isAuth && (authentication.isPayroll || authentication.isAdmin || authentication.isHr)) || (authentication.isAuth && (authentication.position == 'ch' || authentication.position == 'dvh' || authentication.position == 'dh'))" class="dropdown">
								<a class="dropdown-toggle" data-toggle="dropdown" role="button" aria-expanded="false">Reports <span class="caret"></span></a>
								<ul class="dropdown-menu dropdown-menu-right" role="menu">
									<li ng-if="(authentication.isAuth && authentication.isHr) == true || authentication.isPayroll || authentication.isAdmin"><a ui-sref="reports-CWS">CWS Summary</a></li>
									<li ng-if="authentication.position != 'rnkNfile'"><a ui-sref="reports-applied-leave">Accumulated Leave Report</a></li>
									<li ng-if="(authentication.isAuth && authentication.isHr) == true || authentication.isPayroll || authentication.isAdmin"><a ui-sref="reports-LOA">LOA Summary</a></li>
									<li ng-if="(authentication.isAuth && authentication.isHr) == true || authentication.isPayroll || authentication.isAdmin"><a ui-sref="reports-OB">OB Summary</a></li>
									<li ng-if="(authentication.isAuth && authentication.isHr) == true || authentication.isPayroll || authentication.isAdmin"><a ui-sref="reports-OT">OT Summary</a></li>
									<li ng-if="(authentication.isAuth && authentication.isHr) == true || authentication.isPayroll || authentication.isAdmin"><a ui-sref="reports-PR">PR Summary</a></li>
									<li ng-if="(authentication.isAdmin || authentication.isHr || authentication.isPayroll) && !authentication.isHrStaff "><a ui-sref="reports-PMA">Personnel Movement Summary</a></li>
									
									<li ng-if="(authentication.isAuth && authentication.isHr) == true || authentication.isPayroll || authentication.isAdmin"><a ui-sref="reports-Absent">Absent Summary</a></li>
									<li ng-if="(authentication.isAuth && authentication.isHr) == true || authentication.isPayroll || authentication.isAdmin"><a ui-sref="reports-Suspension">Suspension Summary</a></li>
									<li ng-if="(authentication.isAuth && authentication.isHr) == true || authentication.isPayroll || authentication.isAdmin"><a ui-sref="reports-Attendance">Attendance Summary</a></li>
									<li ng-if="authentication.position != 'rnkNfile'"><a ui-sref="reports-PMES">PMES Summary</a></li>
									<li ng-if="(authentication.isAuth && authentication.isHr) == true || authentication.isAdmin || authentication.isHead"><a ui-sref="reports-Training">Training Summary</a></li>
									<li ng-if="(authentication.isAuth && authentication.isHr) == true || authentication.isPayroll || authentication.isAdmin"><a ui-sref="reports-employee">Report Generator</a></li>
								</ul>
							</li>
							<li ng-if="authentication.isAuth" class="dropdown">
								<a class="dropdown-toggle" data-toggle="dropdown" role="button" aria-expanded="false">Attendance <span class="caret"></span></a>
								<ul class="dropdown-menu dropdown-menu-right" role="menu">
									<li ng-if="isAGM || authentication.isAdmin"><a ui-sref="managers-dtr">Managers</a></li>
									<li ng-if="authentication.isAuth && (authentication.isHr || authentication.isPayroll || isAGM == 'true' || authentication.isAdmin)"><a ui-sref="employees-dtr">ASPAC HO Employees</a></li>
									<li ng-if="authentication.isAuth && (authentication.isHr || authentication.isPayroll || isAGM == 'true' || authentication.isAdmin)"><a ui-sref="attendance">Search</a></li>
									<li ng-if="authentication.position == 'dh' || authentication.position == 'dvh' || authentication.position == 'ch'" ui-sref="my-team-attendance"><a style="cursor: pointer;">My Team</a></li>
									<li ng-if="authentication.web_dtr_access == 1"><a style="cursor: pointer;" ng-click="goToWebDTR()">Web DTR</a></li>

								</ul>
							</li>
							<li ng-if="authentication.isAuth" class="dropdown">
								<a class="dropdown-toggle" data-toggle="dropdown" role="button" aria-expanded="false">PMES <span class="caret"></span></a>
								<ul class="dropdown-menu dropdown-menu-right" role="menu">
									<li ng-if="authentication.position == 'sh' || authentication.position == 'dh' || authentication.position == 'dvh' || authentication.position == 'ch'"><a ui-sref="pmes-profile">Position Profile</a></li>
									<li><a ui-sref="pmes-evaluation">Evaluation</a></li>
								</ul>
							</li> 
							<!-- Training Menu - 251016 --> 
							<li ng-if="authentication.isAuth" class="dropdown">
								<a href="#" class="dropdown-toggle" data-toggle="dropdown" role="button" aria-expanded="false" aria-haspopup="true">Training <span class="caret"></span></a>
								<ul class="dropdown-menu" role="menu">
									<li ng-if="authentication.isHr" ><a ui-sref="master-training-plan">Master Training Plan</a></li>
									<li ng-if="authentication.isCompanyHead || authentication.isDepartmentHead || authentication.isDivisionHead || authentication.isSectionHead"><a ui-sref="training-plan-list" >Training Plan</a></li>
									<li ng-if="authentication.isCompanyHead || authentication.isDepartmentHead || authentication.isDivisionHead || authentication.isSectionHead"><a ui-sref="training-enrollment-list">Training Enrollment</a></li>
									<li ng-if="authentication.isCompanyHead || authentication.isDepartmentHead || authentication.isDivisionHead || authentication.isSectionHead"><a ui-sref="training-request-list">Training Request</a></li>
									<li><a ui-sref="accountability-plan-list">Accountability & Assessment</a></li>
								</ul>
							</li>
							<!-- End Training Menu -->
							<li ng-show="authentication.isAuth"><a ui-sref="employee-information.employee" ui-sref-active="active">Employee Info</a></li>
							<!-- <li ng-show="authentication.isAuth && (authentication.isAdmin || authentication.isHr || authentication.isPayroll)"><a ui-sref="admin" ui-sref-active="active">Admin</a></li> -->
							<li ng-show="(authentication.isAuth && (authentication.isPayroll || authentication.isAdmin || authentication.isHr || authentication.userLName == 'ADMIN'))"><a ui-sref="admin" ui-sref-active="active">Admin</a></li>						
						<!-- Combined Notifications Bell - January 20, 2026 -->
						<li class="dropdown" ng-if="authentication.position == 'rnkNfile' || authentication.position == 'sh' || authentication.position == 'dh' || authentication.position == 'dvh' || authentication.isAuth">
							<a class="dropdown-toggle" data-toggle="dropdown" role="button" aria-expanded="false">
								<i class="glyphicon glyphicon-bell"></i>
								<span class="badge badge-danger" style="background-color: red;" ng-if="(activeNotifications.length + accountabilityNotifications.total) > 0">{{ activeNotifications.length + accountabilityNotifications.total }}</span>
							</a>
							<ul class="dropdown-menu notify-drop" style="min-width: 300px;">
								<div class="drop-content" style="max-height: 250px; overflow-y: auto; overflow-x: hidden;">
									<!-- PMES Notifications -->
									<li ng-repeat="notif in activeNotifications">
										<div class="row" style="margin-left: 0px; border-bottom: 1px solid #eee; padding: 5px 0;">
											<div class="col-md-3 col-sm-3 col-xs-3">
												<div class="notify-img">
													<img class="round_img" src="contents/images/employees/{{notif.emp_code}}.jpg" height="50px" alt="">
												</div>
											</div>
											<div class="col-md-7 col-sm-7 col-xs-7">
												<a ng-if="notif.type == 'RESIGNED'" ui-sref="users" style="font-size: 10px; cursor: pointer;">{{ notif.message }}</a>
												<a ng-if="notif.type != 'RESIGNED'" ui-sref="pmes-new-evaluation({id: notif.evaluation_id})" style="font-size: 10px; cursor: pointer;">{{ notif.message }}</a>
												<br/>
											</div>
											<div class="col-md-1 col-sm-1 col-xs-1">
												<a ng-if="notif.type == 'EVALUATION'" ng-click="notifFlag(notif.id, $index)" style="cursor: pointer; color: #2875C7" title="Mark as accomplished"><i class="fa fa-check-square"></i></a>
											</div>
										</div>
									</li>
									
									<!-- Training Accountability Notifications -->
									<li ng-if="accountabilityNotifications.myAccountability > 0">
										<div class="row" style="margin-left: 0px; padding: 10px; cursor: pointer; border-bottom: 1px solid #eee;" ng-click="goToAccountability()">
											<div class="col-md-10 col-sm-10 col-xs-10">
												<strong style="font-size: 11px;">My Accountability Plan</strong>
												<br/>
												<span style="font-size: 10px;">{{ accountabilityNotifications.myAccountability }} plan(s) to fill up</span>
											</div>
											<div class="col-md-2 col-sm-2 col-xs-2 text-right">
												<span class="badge" style="background-color: red;">{{ accountabilityNotifications.myAccountability }}</span>
											</div>
										</div>
									</li>
									<li ng-if="accountabilityNotifications.myPersonnelAccountability > 0">
										<div class="row" style="margin-left: 0px; padding: 10px; cursor: pointer; border-bottom: 1px solid #eee;" ng-click="goToAccountability()">
											<div class="col-md-10 col-sm-10 col-xs-10">
												<strong style="font-size: 11px;">Personnel Accountability Review</strong>
												<br/>
												<span style="font-size: 10px;">{{ accountabilityNotifications.myPersonnelAccountability }} plan(s) to review</span>
											</div>
											<div class="col-md-2 col-sm-2 col-xs-2 text-right">
												<span class="badge" style="background-color: red;">{{ accountabilityNotifications.myPersonnelAccountability }}</span>
											</div>
										</div>
									</li>
									
									<!-- No notifications message -->
									<li ng-if="activeNotifications.length == 0 && accountabilityNotifications.total === 0">
										<div class="col-md-12 col-sm-12 col-xs-12" style="padding: 15px;">
											<p style="text-align: center; margin: 0;">No notifications</p>
										</div>
									</li>
								</div>
							</ul>
						</li>
							<li class="dropdown" ng-if="authentication.isAuth">
								<a class="dropdown-toggle" data-toggle="dropdown" role="button" aria-expanded="false"><i class="glyphicon glyphicon-cog"></i></a>
								<ul class="dropdown-menu dropdown-menu-right" role="menu">
								<li class="dropdown-submenu pull-left">
									<a tabindex="-1" href="#">Reference Guides</a>
									<ul class="dropdown-menu dropdown-menu-left">
										<li><a href="contents/files/HRIS+Quick-Reference-Guide-v1.pdf" target="_blank">HRIS+</a></li>
										<li><a href="contents/files/Calibrated-PMES-User-Guide-v2.pdf" target="_blank">Calibrated PMES</a></li>
										<li><a href="contents/files/Training Module User Guide.pdf" target="_blank">Training Module</a></li>
									</ul>
								</li>
								<li><a ng-click="changePass()" href="">Change Password</a></li>
									<li ng-if="authentication.isAuth || authentication.isGuest"><a href="" ng-click="logOutConfirmation()" ui-sref-active="active">Logout</a></li>
								</ul>
							</li>
							<li ng-if="authentication.isGuest"><a href="" ng-click="logOutConfirmation()" ui-sref-active="active">Logout</a></li>
						</li>
					</ul>
				</div>
			</div>
		</div>

	

		<div ui-view autoscroll="false" class="content">
			
		</div>

		<script type="text/javascript">
			// Set version for cache busting
			var appVersion = '<?php echo $version['version_no'] . '.' . time(); ?>';
		</script>

		<script src="scripts/jquery-1.12.4.js"></script>
		<script type="text/javascript" src="scripts/angular.min.js"></script>
		<script src="scripts/ui-bootstrap-tpls-0.11.2.js"></script>
		<script src="scripts/bootstrap1.js"></script>
		<script type="text/javascript" src="scripts/angular-animate.js"></script>
		<script type="text/javascript" src="scripts/angular-ui-router.min.js"></script>
		<script data-require="moment.js@2.8.3" data-semver="2.8.3" src="scripts/moment.min.js"></script>
		<script src="scripts/angular-resource.js"></script>
		<script src="scripts/pixastic.custom.js"></script>
		<script src="scripts/webcam.min.js"></script>
		<script src='scripts/datepicker.js'></script>
		<script type='text/javascript'>
			$(function() {
				$('.jquery.datepicker')
				.datepicker({readonly: false})
				.on('change', function() {
					$(this).siblings('.value').text($(this).val());
				})
				.trigger('change');
			});
		</script>
		<script type="text/javascript" src="scripts/ng-device-detector.js?v=<?php echo $version['version_no'];?>"></script>
		<script type="text/javascript" src="scripts/ng-device-detector.min.js?v=<?php echo $version['version_no'];?>"></script>
		<script type="text/javascript" src="app/app.js?v=<?php echo $version['version_no'];?>"></script>
		<script type="text/javascript" src="scripts/angular-local-storage.min.js?v=<?php echo $version['version_no'];?>"></script>
		<script type="text/javascript" src="scripts/dirPagination.js?v=<?php echo $version['version_no'];?>"></script>
		<script type="text/javascript" src="scripts/bootbox.min.js?v=<?php echo $version['version_no'];?>"></script>
		<script type="text/javascript" src="scripts/underscore-min.js?v=<?php echo $version['version_no'];?>"></script>
		<script type="text/javascript" src="scripts/underscore.string.min.js?v=<?php echo $version['version_no'];?>"></script>
		<script type="text/javascript" src="scripts/loading-bar.js?v=<?php echo $version['version_no'];?>"></script>
		<script type="text/javascript" src="scripts/tableExport.js?v=<?php echo $version['version_no'];?>"></script>
		<script type="text/javascript" src="scripts/jszip.js?v=<?php echo $version['version_no'];?>"></script>
		<script type="text/javascript" src="scripts/xlsx.full.min.js?v=<?php echo $version['version_no'];?>"></script>
		<script type="text/javascript" src="scripts/ng-file-upload.min.js?v=<?php echo $version['version_no'];?>"></script>
		<script src="scripts/jsrender.min.js?v=<?php echo $version['version_no'];?>"></script>
		<script src="scripts/ej.web.all.min.js?v=<?php echo $version['version_no'];?>"></script>
		<script src="scripts/ej.unobtrusive.min.js?v=<?php echo $version['version_no'];?>"></script>
		<script src="scripts/properties.js?v=<?php echo $version['version_no'];?>" type="text/javascript"></script>
		<script src="scripts/ej.widget.angular.min.js?v=<?php echo $version['version_no'];?>"></script>
		<script type="text/javascript" src="scripts/less.min.js?v=<?php echo $version['version_no'];?>"></script>
		<script type="text/javascript" src="scripts/printDirective.js?v=<?php echo $version['version_no'];?>"></script>
		<!-- PMES -->
		<script src="scripts/jquery-validation/dist/jquery.validate.min.js?v=<?php echo $version['version_no'];?>"></script>
		<script src="scripts/jquery-validation/dist/additional-methods.min.js?v=<?php echo $version['version_no'];?>"></script>
		<script src="scripts/jquery-steps/jquery.steps.min.js?v=<?php echo $version['version_no'];?>"></script>
		<script src="scripts/minimalist-picker/dobpicker.js?v=<?php echo $version['version_no'];?>"></script>
		<script src="scripts/nouislider/nouislider.min.js?v=<?php echo $version['version_no'];?>"></script>
		<script src="scripts/wnumb/wNumb.js?v=<?php echo $version['version_no'];?>"></script>
		<script type="text/javascript" src="scripts/Chart.bundle.js?v=<?php echo $version['version_no'];?>"></script>
		<script type="text/javascript" src="scripts/utils.js?v=<?php echo $version['version_no'];?>"></script>
		<script src="scripts/rating/ng-rateit.js?v=<?php echo $version['version_no'];?>" type="text/javascript"></script>
		<link href="scripts/rating/ng-rateit.css?v=<?php echo $version['version_no'];?>" type="text/css" rel="stylesheet">
		<script type="text/javascript" src="scripts/angular-spinkit.js?v=<?php echo $version['version_no'];?>"></script>
		<script type="text/javascript" src="scripts/angular-idle.min.js?v=<?php echo $version['version_no'];?>"></script>
		<link rel="stylesheet" href="contents/jquery-ui.css?v=<?php echo $version['version_no'];?>">
		<script src="scripts/jquery-ui.js?v=<?php echo $version['version_no'];?>"></script>
		<!-- Treant -->
		<link rel="stylesheet" href="scripts/treant/Treant.css?v=<?php echo $version['version_no'];?>">
		<link rel="stylesheet" href="scripts/treant/custom-colored.css?v=<?php echo $version['version_no'];?>">
		<script src="scripts/treant/raphael.js?v=<?php echo $version['version_no'];?>"></script>
		<script src="scripts/treant/Treant.js?v=<?php echo $version['version_no'];?>"></script>
		<script src="scripts/calendar/fullcalendar.min.js?v=<?php echo $version['version_no'];?>"></script>
		<script src="scripts/calendar/jquery.fullcalendar.js?v=<?php echo $version['version_no'];?>"></script>
		<script type="text/javascript" src="scripts/tableToExcel.js?v=<?php echo $version['version_no'];?>"></script>
		<script type="text/javascript" src="scripts/crypto/components/core-min.js?v=<?php echo $version['version_no'];?>"></script>
		<script type="text/javascript" src="scripts/crypto/rollups/aes.js?v=<?php echo $version['version_no'];?>"></script>
		<script type="text/javascript" src="scripts/crypto/components/cipher-core-min.js?v=<?php echo $version['version_no'];?>"></script>
		<script type="text/javascript" src="scripts/crypto/components/enc-base64-min.js?v=<?php echo $version['version_no'];?>"></script>
		<script type="text/javascript" src="scripts/crypto/rollups/pbkdf2.js?v=<?php echo $version['version_no'];?>"></script>
		<script type="text/javascript" src="scripts/crypto/components/enc-utf16-min.js?v=<?php echo $version['version_no'];?>"></script>
	<script type="text/javascript">
		// Dynamically load app scripts with cache busting
		document.write('<script type="text/javascript" src="app/router/router.js?v=' + appVersion + '"><\/script>');
		document.write('<script type="text/javascript" src="app/directives/animatedView.js?v=' + appVersion + '"><\/script>');
		document.write('<script type="text/javascript" src="app/controllers/controllers.js?v=' + appVersion + '"><\/script>');
		document.write('<script type="text/javascript" src="app/controllers/ApprovalControllers.js?v=' + appVersion + '"><\/script>');
		document.write('<script type="text/javascript" src="app/controllers/reportsControllers.js?v=' + appVersion + '"><\/script>');
		document.write('<script type="text/javascript" src="app/controllers/ePlannerController.js?v=' + appVersion + '"><\/script>');
		document.write('<script type="text/javascript" src="app/controllers/guestController.js?v=' + appVersion + '"><\/script>');
		document.write('<script type="text/javascript" src="app/controllers/prController.js?v=' + appVersion + '"><\/script>');
		document.write('<script type="text/javascript" src="app/controllers/cwsController.js?v=' + appVersion + '"><\/script>');
		document.write('<script type="text/javascript" src="app/controllers/leaveController.js?v=' + appVersion + '"><\/script>');
		document.write('<script type="text/javascript" src="app/controllers/undertimeController.js?v=' + appVersion + '"><\/script>');
		document.write('<script type="text/javascript" src="app/controllers/suspensionController.js?v=' + appVersion + '"><\/script>');
		document.write('<script type="text/javascript" src="app/controllers/salaryApprovalController.js?v=' + appVersion + '"><\/script>');
		document.write('<script type="text/javascript" src="app/controllers/obController.js?v=' + appVersion + '"><\/script>');
		document.write('<script type="text/javascript" src="app/controllers/otController.js?v=' + appVersion + '"><\/script>');
		document.write('<script type="text/javascript" src="app/controllers/adminController.js?v=' + appVersion + '"><\/script>');
		document.write('<script type="text/javascript" src="app/controllers/trainingCoursesController.js?v=' + appVersion + '"><\/script>');
		document.write('<script type="text/javascript" src="app/controllers/trainingPlanController.js?v=' + appVersion + '"><\/script>');
		document.write('<script type="text/javascript" src="app/controllers/trainingApprovalsController.js?v=' + appVersion + '"><\/script>');
		document.write('<script type="text/javascript" src="app/controllers/trainingEnrollmentController.js?v=' + appVersion + '"><\/script>');
		document.write('<script type="text/javascript" src="app/controllers/trainingRequestController.js?v=' + appVersion + '"><\/script>');
		document.write('<script type="text/javascript" src="app/controllers/pmesController.js?v=' + appVersion + '"><\/script>');
		document.write('<script type="text/javascript" src="app/controllers/pmesEvaluationController.js?v=' + appVersion + '"><\/script>');
		document.write('<script type="text/javascript" src="app/controllers/applicantController.js?v=' + appVersion + '"><\/script>');
		document.write('<script type="text/javascript" src="app/controllers/myTeamAttendanceController.js?v=' + appVersion + '"><\/script>');
		document.write('<script type="text/javascript" src="app/services/adminFactory.js?v=' + appVersion + '"><\/script>');
		document.write('<script type="text/javascript" src="app/services/authService.js?v=' + appVersion + '"><\/script>');
		document.write('<script type="text/javascript" src="app/controllers/pmaController.js?v=' + appVersion + '"><\/script>');
	</script>		
		<!-- <script type="text/javascript" src="https://code.jquery.com/jquery-3.5.1.js"></script> -->
		<!-- DataTables core must be loaded first, then plugins -->
		<script type="text/javascript" src="scripts/jquery.dataTables.min.js?v=<?php echo $version['version_no'];?>"></script>
		<script type="text/javascript" src="scripts/dataTables.bootstrap4.min.js?v=<?php echo $version['version_no'];?>"></script>
		<script type="text/javascript" src="scripts/dataTables.fixedColumns.min.js?v=<?php echo $version['version_no'];?>"></script>
		<!-- <script type="text/javascript" src="https://cdn.datatables.net/1.11.3/js/jquery.dataTables.min.js"></script>
		<script type="text/javascript" src="https://cdn.datatables.net/1.11.3/js/dataTables.bootstrap4.min.js"></script>
		<script type="text/javascript" src="https://cdn.datatables.net/fixedcolumns/4.0.1/js/dataTables.fixedColumns.min.js"></script> -->
	</body>
</html>