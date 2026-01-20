app.config(function($stateProvider, $urlRouterProvider){
	$version = "3.230802";
	$xx = false;
	$urlRouterProvider.otherwise('home');

	$stateProvider
		.state('home', {
			url : '/home',
			templateUrl : 'app/partials/home.html?v=1&cache='+$version,
			controller : "homeController"
		})
		.state('applications-OT', {
			url : '/applications/overtime',
			templateUrl : 'app/partials/applications/overtime.html?v=1&cache='+$version,
			controller : "overtimeApplicationController"
		})
		.state('applications-OT-form', {
			url : '/applications/overtime-form',
			templateUrl : 'app/partials/applications/forms/form-overtime.html?v=1&cache='+$version,
			controller : "overtimeApplicationController"
		})
		.state('applications-LOA-form', {
			url : '/applications/leave-of-absence-form',
			templateUrl : 'app/partials/applications/forms/form-leaveofabsence.html?v=1&cache='+$version,
			controller : "leaveApplicationController"
		})
		.state('applications-OB', {
			url : '/applications/official-business',
			templateUrl : 'app/partials/applications/official-business.html?v=1&cache='+$version,
			controller : "OBApplicationController"
		})
		.state('applications-OB-form', {
			url : '/applications/official-business-form',
			templateUrl : 'app/partials/applications/forms/form-officialbusiness.html?v=1&cache='+$version,
			controller : "OBApplicationController"
		})
		.state('applications-CWS', {
			url : '/applications/change-of-work-schedule',
			templateUrl : 'app/partials/applications/change-of-work-schedule.html?v=1&cache='+$version,
			controller : "CWSApplicationController" 
		})
		.state('applications-LOA', {
			url : '/applications/leave-of-absence',
			templateUrl : 'app/partials/applications/leave-of-absence.html?v=1&cache='+$version,
			controller : "leaveApplicationController"
		})
		.state('applications-CWS-form', {
			url : '/applications/change-of-work-schedule-form',
			templateUrl : 'app/partials/applications/forms/form-change-work-sched.html?v=1&cache='+$version,
			controller : "CWSApplicationController"
		})
		.state('approvals-CWS', {
			url : '/approvals/change-of-work-schedule',
			templateUrl : 'app/partials/approvals/change-of-work-schedule.html?v=1&cache='+$version,
			controller : "CWSApprovalController"
		})
		.state('approvals-OT', {
			url : '/approvals/over-time',
			templateUrl : 'app/partials/approvals/overtime.html?v=1&cache='+$version,
			controller : "otApprovalController"
		})
		.state('approvals-OT-submit', {
			url : '/approvals/over-time-submit-to-payroll',
			templateUrl : 'app/partials/approvals/overtime-submit.html?v=1&cache='+$version,
			controller : "otApprovalController"
		})
		.state('payroll-ot', {
			url : '/payroll/submitted-overtime',
			templateUrl : 'app/partials/applications/payroll/overtime.html?v=1&cache='+$version,
			controller : "otApprovalController"
		})
		.state('approvals-LOA', {
			url : '/approvals/leave-of-absence',
			templateUrl : 'app/partials/approvals/leave-of-absence.html?v=1&cache='+$version,
			controller : "leaveApprovalController"
		})
		.state('approvals-training', {
			url : '/approvals/training',
			templateUrl : 'app/partials/approvals/training-approvals.html?v=1&cache='+$version,
			controller : "trainingApprovalsController"
		})
		.state('approvals-OB', {
			url : '/approvals/official-business',
			templateUrl : 'app/partials/approvals/official-business.html?v=1&cache='+$version,
			controller : "obApprovalController"
		})
		.state('reports-CWS', {
			url : '/reports/change-of-work-schedule',
			templateUrl : 'app/partials/reports/reports-cws.html?v=1&cache='+$version,
			controller : "cwsReports"
		})
		.state('reports-LOA', {
			url : '/reports/leave-of-absence',
			templateUrl : 'app/partials/reports/reports-loa.html?v=1&cache='+$version,
			controller : "leaveReports"
		})
		.state('reports-OB', {
			url : '/reports/official-business',
			templateUrl : 'app/partials/reports/reports-ob.html?v=1&cache='+$version,
			controller : "obReports"
		})
		.state('reports-OT', {
			url : '/reports/over-time',
			templateUrl : 'app/partials/reports/reports-ot.html?v=1&cache='+$version,
			controller : "otReports"
		})
		.state('reports-PR', {
			url : '/reports/personnel-requisition',
			templateUrl : 'app/partials/reports/reports-pr.html?v=1&cache='+$version,
			controller : "prReports"
		})
		.state('reports-Absent', {
			url : '/reports/absent',
			templateUrl : 'app/partials/reports/reports-absent.html?v=1&cache='+$version,
			controller : "absentReports"
		})
		.state('reports-Suspension', {
			url : '/reports/suspension',
			templateUrl : 'app/partials/reports/reports-suspension.html?v=1&cache='+$version,
			controller : "suspensionReports"
		})
		.state('reports-Attendance', {
			url : '/reports/attendance',
			templateUrl : 'app/partials/reports/reports-attendance.html?v=1&cache='+$version,
			controller : "attendanceReports"
		})
		.state('reports-PMES', {
			url : '/reports/pmes',
			templateUrl : 'app/partials/reports/reports-pmes.html?v=1&cache='+$version,
			controller : "pmesReports"
		})
		/* new code 250115 */
		.state('reports-Training', {
			url : '/reports/training',
			templateUrl : 'app/partials/reports/reports-training.html?v=1&cache='+$version,
			controller : "trainingReports"
		})/* end  */
		.state('training-enrollment-list', {
			url : '/training-enrollment-list',
			templateUrl : 'app/partials/training/training-enrollment-list.html?v=1&cache='+$version,
			controller : "trainingEnrollmentListController"
		})
		.state('training-enrollment-view', {
			url : '/training-enrollment-view/:enrollmentId?mode',
			templateUrl : 'app/partials/training/training-enrollment-view.html?v=1&cache='+$version,
			controller : "trainingEnrollmentViewController"
		})
		/* Training Accountability Routes - 260112 */
		.state('accountability-plan-list', {
			url : '/accountability-plan-list',
			templateUrl : 'app/partials/training/accountability-plan-list.html?v=1&cache='+$version,
			controller : "trainingAccountabilityListController"
		})
		.state('accountability-plan-form', {
			url : '/accountability-plan-form/:accountabilityId/:mode?fromApprovals',
			templateUrl : 'app/partials/training/accountability-plan-form.html?v=1&cache='+$version,
			controller : "trainingAccountabilityFormController"
		})
		/* End Training Accountability Routes */

	
		/* Master Training Plan Routes - 251016 */
		.state('master-training-plan', {
			url : '/master-training-plan',
			templateUrl : 'app/partials/training/master-training-plan.html?v=1&cache='+$version,
			controller : "trainingPlanController"
		})
		.state('master-training-plan-form', {
			url : '/master-training-plan-form/:planId',
			templateUrl : 'app/partials/training/master-training-plan-form.html?v=1&cache='+$version,
			controller : "trainingPlanController"
		})
		.state('master-training-plan-view', {
			url : '/master-training-plan-view/:planId',
			templateUrl : 'app/partials/training/master-training-plan-view.html?v=1&cache='+$version,
			controller : "trainingPlanController"
		})
		/* End Master Training Plan Routes */
		/* Training Plan Routes (View Only) - 251020 */
		.state('training-plan-list', {
			url : '/training-plan-list',
			templateUrl : 'app/partials/training/training-plan-list.html?v=1&cache='+$version,
			controller : "trainingPlanListController"
		})
		.state('training-plan-view', {
			url : '/training-plan-view/:planDivId',
			templateUrl : 'app/partials/training/training-plan-view.html?v=1&cache='+$version,
			controller : "trainingPlanViewController"
		})
		/* End Training Plan Routes */
		/* Training Request Routes - 251229 */
		.state('training-request-list', {
			url : '/training-request-list',
			templateUrl : 'app/partials/training/training-request-list.html?v=1&cache='+$version,
			controller : "trainingRequestController"
		})
		.state('training-request-form', {
			url : '/training-request-form/:requestId?approvalMode&returnTo',
			templateUrl : 'app/partials/training/training-request-form.html?v=1&cache='+$version,
			controller : "trainingRequestController"
		})
		/* End Training Request Routes */
		.state('employee-information', {
			url : '/employee-information',
			templateUrl : 'app/partials/empinfo.html?v=1&cache='+$version,
			controller : "empinfoController"
		})
		.state('employee-information.personal', {
			url : '/personal',
			templateUrl : 'app/partials/employee/personal.html?v=1&cache='+$version,
			controller : "empinfoController"
		})
		.state('employee-information.employee', {
			url : '/employee-record',
			templateUrl : 'app/partials/employee/employee-record.html?v=1&cache='+$version,
			controller : "empinfoController" 
		})
		.state('employee-information.dtr', {
			url : '/daily-time-record',
			templateUrl : 'app/partials/employee/dtr.html?v=1&cache='+$version,
			controller : "empinfoController"
		})
		.state('employee-information.employment', {
			url : '/employment-history',
			templateUrl : 'app/partials/employee/employment-history.html?v=1&cache='+$version,
			controller : "empinfoController"
		})
		.state('employee-information.awards', {
			url : '/awards',
			templateUrl : 'app/partials/employee/awards.html?v=1&cache='+$version,
			controller : "empinfoController"
		})
		.state('employee-information.disciplinary', {
			url : '/disciplinary-actions',
			templateUrl : 'app/partials/employee/disciplinary-actions.html?v=1&cache='+$version,
			controller : "empinfoController"
		})
		.state('employee-information.pmes', {
			url : '/pmes-history',
			templateUrl : 'app/partials/employee/pmes.html?v=1&cache='+$version,
			controller : "empinfoController"
		})
		.state('employee-information.pma', {
			url : '/pma',
			templateUrl : 'app/partials/employee/pma.html?v=1&cache='+$version,
			controller : "empinfoController"
		})
		.state('employee-information.employee-calendar', {
			url : '/employee-calendar',
			templateUrl : 'app/partials/employee/employee-calendar.html?v=1&cache='+$version,
			controller : "empinfoController"
		})
		.state('employee-information.trainings', {
			url : '/trainings',
			templateUrl : 'app/partials/employee/trainings.html?v=1&cache='+$version,
			controller : "empinfoController"
		})
		.state('employee-information.preEmployment', {
			url : '/preEmployment',
			templateUrl : 'app/partials/employee/preEmployment.html?v=1&cache='+$version,
			controller : "empinfoController"
		})
		
		.state('employee-information.salaryhistory', {
			url : '/salaryhistory',
			templateUrl : 'app/partials/employee/salaryhistory.html?v=1&cache='+$version,
			controller : "empinfoController"
		})
		.state('employee-information.hrForms', {
			url : '/hr-forms',
			templateUrl : 'app/partials/employee/hrForms.html?v=1&cache='+$version,
			controller : "empinfoController"
		})
		.state('form-personnel-requisition', {
			url : '/personnel-requisition-form',
			templateUrl : 'app/partials/applications/forms/personnel-requisition-form.html?v=1&cache='+$version,
			controller : "prApplication"
		})
		.state('application-personnel-requisition', {
			url : '/personnel-requisition',
			templateUrl : 'app/partials/applications/personnel-requisition.html?v=1&cache='+$version,
			controller : "prApplication"
		})
		.state('application-personnel-requisition-candidates', {
			url : '/personnel-requisition-candidates',
			templateUrl : 'app/partials/applications/personnel-requisition-candidates.html?v=1&cache='+$version,
			params : {'posID' : 'a', 'posDes' : 'a', 'cand' : 'a'},
			controller : "prApplication"
		})
		.state('e-planner', {
			url : '/e-planner',
			templateUrl : 'app/partials/e-planner.html?v=1&cache='+$version,
			controller : "ePlannerController"
		})
		.state('application-interview-form', {
			url : '/interview-form',
			templateUrl : 'app/partials/applications/forms/form-interview.html?v=1&cache='+$version,
			params : {'id': '', 'name' : '','posID2': '', 'posDes' : ''},
			controller : "prApplication"
		})

		.state('approvals-PR', {
			url : '/approvals/personnel-requisition',
			templateUrl : 'app/partials/approvals/personnel-requisition.html?v=1&cache='+$version,
			controller : "prApprovalController"
		})
		.state('guest-AppEmp', {
			url : '/guest/application-for-employment',
			templateUrl : 'app/partials/guest/application-for-employment.html?v=1&cache='+$version,
			controller : "guestController"
		})
		.state('guest-AppEmp.personalData', {
			url : '/personal-data',
			templateUrl : 'app/partials/guest/personal-data.html?v=1&cache='+$version,
			controller : "guestController"
		})
		.state('guest-AppEmp.familyMembers', {
			url : '/family-members',
			templateUrl : 'app/partials/guest/family-members.html?v=1&cache='+$version,
			controller : "guestController"
		})
		.state('guest-AppEmp.educBackground', {
			url : '/family-members',
			templateUrl : 'app/partials/guest/educational-background.html?v=1&cache='+$version,
			controller : "guestController"
		})
		.state('guest-AppEmp.scholarAwards', {
			url : '/scholar-license',
			templateUrl : 'app/partials/guest/scholar_license.html?v=1&cache='+$version,
			controller : "guestController"
		})
		.state('guest-AppEmp.otherInfo', {
			url : '/other-information',
			templateUrl : 'app/partials/guest/other-information.html?v=1&cache='+$version,
			controller : "guestController"
		})
		.state('guest-AppEmp.otherInfo2', {
			url : '/other-information-2',
			templateUrl : 'app/partials/guest/wtp.html?v=1&cache='+$version,
			controller : "guestController"
		})
		/*.state('announcements', {
			url : '/announcements',
			templateUrl : 'app/partials/announcements.html?v=1&cache='+$version,
			controller : "mainController"
		})*/
		.state('admin', {
			url : '/administrator',
			templateUrl : 'app/partials/admin/admin.html?v=1&cache='+$version,
			controller : "adminController"
		})
		.state('app-unblock', {
			url : '/app-unblock',
			templateUrl : 'app/partials/admin/app-unblock.html?v=1&cache='+$version,
			controller : "unblockController"
		})
		.state('attendance', {
			url : '/attendance',
			templateUrl : 'app/partials/admin/attendance.html?v=1&cache='+$version,
			controller : "attendanceController"
		})
		.state('employees-dtr', {
			url : '/employees-dtr',
			templateUrl : 'app/partials/admin/dtr.html?v=1&cache='+$version,
			controller : "adminController"
		})
		.state('managers-dtr', {
			url : '/managers-dtr',
			templateUrl : 'app/partials/admin/managers.html?v=1&cache='+$version,
			controller : "attendanceController"
		})
		.state('dtr', {
			url : '/dtr',
			templateUrl : 'app/partials/admin/dtr.html?v=1&cache='+$version,
			controller : "adminController"
		})
		.state('dtr-ccu', {
			url : '/dtr-ccu',
			templateUrl : 'app/partials/admin/dtr-ccu.html?v=1&cache='+$version,
			controller : "adminController"
		})
		.state('dtr-cebu', {
			url : '/dtr-cebu',
			templateUrl : 'app/partials/admin/dtr-cebu.html?v=1&cache='+$version,
			controller : "adminController"
		})
		.state('pmes', {
			url : '/pmes',
			templateUrl : 'app/partials/pmes/pmes.html?v=1&cache='+$version,
			controller : "pmesController"
		})
		.state('pmes-profile', {
			url : '/pmes/position-profile',
			templateUrl : 'app/partials/pmes/profile/profile.html?v=1&cache='+$version,
			params: {
	            status: 'FA'
	        },
			controller : "pmesController"
		})
		.state('pmes-evaluation', {
			url : '/pmes/performance-evaluation',
			templateUrl : 'app/partials/pmes/evaluation/evaluation.html?v=1&cache='+$version,
			params: {
	            status: 'FA'
	        },
			controller : "pmesEvaluationController"
		})
		.state('pmes-new-evaluation', {
			url : '/pmes/pmes-new-evaluation',
			templateUrl : 'app/partials/pmes/evaluation/new-evaluation.html?v=1&cache='+$version,
			params: {
	            id: null,
	            review_type: "",
	            period_from: "",
	            period_to: ""
	        },
			controller : "pmesEvaluationController"
		})
		.state('pmes-performance-evaluation', {
			url : '/pmes/pmes-performance-evaluation',
			templateUrl : 'app/partials/pmes/evaluation/new-evaluation.html?v=1&cache='+$version,
			params: {
	            id: null
	        },
			controller : "pmesEvaluationController"
		})
		.state('pmes-new-profile', {
			url : '/pmes/position-new-profile',
			templateUrl : 'app/partials/pmes/profile/new-profile.html?v=1&cache='+$version,
			params: {
	            id: null,
	            cloneID: null,
				cloneLevel: null,
	        },
			controller : "pmesController"
		})
		.state('pmes-position-profile', {
			url : '/pmes/pmes-position-profile',
			templateUrl : 'app/partials/pmes/profile/new-profile.html?v=1&cache='+$version,
			params: {
	            id: null
	        },
			controller : "pmesController"
		})
		.state('login', {
			url : '/login',
			templateUrl : 'app/partials/login.html?v=1&cache='+$version,
			controller : "loginController"
		})
		.state('table-organization', {
			url : '/table-of-organization',
			templateUrl : 'app/partials/admin/to.html?v=1&cache='+$version,
			controller : "toController"
		})
		.state('users', {
			url : '/users',
			templateUrl : 'app/partials/admin/users.html?v=1&cache='+$version,
			controller : "userController"
		})
		.state('announcement', {
			url : '/announcement',
			templateUrl : 'app/partials/admin/announcement.html?v=1&cache='+$version,
			controller : "announcementController"
		})
		.state('pmes-admin', {
			url : '/pmes-admin',
			templateUrl : 'app/partials/admin/pmes.html?v=1&cache='+$version,
			controller : "pmesAnnouncementController"
		})
		.state('attendance-fixer', {
			url : '/attendance-fixer',
			templateUrl : 'app/partials/admin/attendance-fixer.html?v=1&cache='+$version,
			controller : "adminController"
		})
		.state('applicant-list', {
			url : '/applicant-list',
			templateUrl : 'app/partials/admin/applicant-list.html?v=1&cache='+$version,
			controller : "applicantController"
		})
		.state('reports-applied-leave', {
			url : '/reports-accumulated-leave',
			templateUrl : 'app/partials/reports/reports-applied-leave.html?v=1&cache='+$version,
			controller : "appliedLeaveReport"
		})
		.state('reports-employee', {
			url : '/reports-employee',
			templateUrl : 'app/partials/reports/reports-employee.html?v=1&cache='+$version,
			controller : "employeeReport"
		})
		.state('my-team-attendance', {
			url : '/my-team-attendance',
			templateUrl : 'app/partials/admin/my-team-attendance.html?v=1&cache='+$version,
			controller : "myTeamAttendanceController"
		})
		.state('manual-entries', {
			url : '/manual-entries',
			templateUrl : 'app/partials/admin/manual-entries.html?v=1&cache='+$version,
			controller : "manualDTRUploadController"
		})
		.state('manual-entries.dtr', {
			url : '/manual-dtr-upload',
			templateUrl : 'app/partials/admin/manual-dtr-upload.html?v=1&cache='+$version,
			controller : "manualDTRUploadController"
		})
		.state('manual-entries.cwsindivupload', {
			url : '/manual-cws-individual-upload',
			templateUrl : 'app/partials/admin/upload-cws-approval.html?v=1&cache='+$version,
			controller : "manualCWSIndivuploadController"
		})
		.state('manual-entries.cwsmassupload', {
			url : '/manual-cws-mass-upload',
			templateUrl : 'app/partials/admin/upload-cws.html?v=1&cache='+$version,
			controller : "manualCWSuploadController"
		})
		.state('manual-entries.ot', {
			url : '/manual-ot-upload',
			templateUrl : 'app/partials/admin/upload-ot.html?v=1&cache='+$version,
			controller : "manualOTuploadController"
		})
		.state('manual-entries.ob', {
			url : '/manual-ob-upload',
			templateUrl : 'app/partials/admin/upload-ob.html?v=1&cache='+$version,
			controller : "manualOBuploadController"
		})
		.state('manual-entries.leave', {
			url : '/manual-leave-upload',
			templateUrl : 'app/partials/admin/upload-leave.html?v=1&cache='+$version,
			controller : "manualLeaveuploadController"
		})
		.state('cancellation', {
			url : '/cancellation',
			templateUrl : 'app/partials/admin/cancellation.html?v=1&cache='+$version,
			controller : "cancellationController"
		})
		.state('calendar-management', {
			url : '/calendar-management',
			templateUrl : 'app/partials/admin/calendar-management.html?v=1&cache='+$version,
			controller : "calendarController"
		})
		.state('training-courses', {
			url : '/training-courses',
			templateUrl : 'app/partials/admin/admin-training-courses.html?v=1&cache='+$version,
			controller : "trainingCoursesController"
		})
		.state('applications-SS', {
			url : '/applications/suspension',
			templateUrl : 'app/partials/applications/suspension.html?v=1&cache='+$version,
			controller : "suspensionApplicationController"
		})
		.state('applications-ss-form', {
			url : '/applications/suspension-form',
			templateUrl : 'app/partials/applications/forms/form-suspension.html?v=1&cache='+$version,
			controller : "suspensionApplicationController"
		})
		.state('approvals-SUS', {
			url : '/approvals/suspension',
			templateUrl : 'app/partials/approvals/suspension.html?v=1&cache='+$version,
			controller : "suspensionApprovalController"
		})		
		.state('applications-UT', {
			url : '/applications/undertime',
			templateUrl : 'app/partials/applications/undertime.html?v=1&cache='+$version,
			controller : "undertimeApplicationController"
		})
		.state('applications-ut-form', {
			url : '/applications/undertime-form',
			templateUrl : 'app/partials/applications/forms/form-undertime.html?v=1&cache='+$version,
			controller : "undertimeApplicationController"
		})
		.state('approvals-UT', {
			url : '/approvals/undertime',
			templateUrl : 'app/partials/approvals/undertime.html?v=1&cache='+$version,
			controller : "undertimeApprovalController"
		})
		.state('approvals-SA', {
			url : '/approvals/salary',
			templateUrl : 'app/partials/approvals/salary.html?v=1&cache='+$version,
			controller : "salaryApprovalController"
		}).state('pma-applications-regularization', {
			url : '/pma/applications/regularization',
			templateUrl : 'app/partials/pma/regularization.html?v=1&cache='+$version,
			controller : "regularizationController"
		})
		.state('pma-applications-transfer', {
			url : '/pma/applications/transfer',
			templateUrl : 'app/partials/pma/transfer.html?v=1&cache='+$version,
			controller : "transferController"
		})
		.state('pma-approvals', {
			url : '/pma/approvals',
			templateUrl : 'app/partials/pma/approval.html?v=1&cache='+$version,
			controller : "approvalsController"
		})
		.state('pma-applications', {
			url : '/pma/applications',
			templateUrl : 'app/partials/pma/application.html?v=1&cache='+$version,
			controller : "applicationsController"
		})
		.state('pma-regularization-form', {
			url : '/pma/regularization-form',
			templateUrl : 'app/partials/applications/forms/form-regularization.html?v=1&cache='+$version,
			controller : "regularizationFormController"
		})
		.state('pma-transfer-form', {
			url : '/pma/transfer-form',
			templateUrl : 'app/partials/applications/forms/form-transfer.html?v=1&cache='+$version,
			controller : "transferFormController"
		}).state('pma-transfer-form-temp', {
			url : '/pma/transfer-form-temp',
			templateUrl : 'app/partials/applications/forms/form-transfer-temp.html?v=1&cache='+$version,
			controller : "transferTempFormController"
		}).state('pma-change-of-title-form', {
			url : '/pma/change-of-title-form',
			templateUrl : 'app/partials/applications/forms/form-change-of-title.html?v=1&cache='+$version,
			controller : "changeOfTitleFormController"
		}).state('pma-promotion-form', {
			url : '/pma/promotion-form',
			templateUrl : 'app/partials/applications/forms/form-promotion.html?v=1&cache='+$version,
			controller : "promotionFormController"
		}).state('pma-promotion-probationary-form', {
			url : '/pma/promotion-probationary-form',
			templateUrl : 'app/partials/applications/forms/form-promotion-probi.html?v=1&cache='+$version,
			controller : "promotionProbiFormController"
		}).state('pma-reclassification-form', {
			url : '/pma/reclassification-form',
			templateUrl : 'app/partials/applications/forms/form-reclassification.html?v=1&cache='+$version,
			controller : "reclassificationFormController"
		}).state('pma-salary-adjustment-form', {
			url : '/pma/salary-adjustment-form',
			templateUrl : 'app/partials/applications/forms/form-salary-adjustment.html?v=1&cache='+$version,
			controller : "salaryAdjustmentFormController"
		}).state('reports-PMA', {
			url : '/reports/pma',
			templateUrl : 'app/partials/reports/reports-pma.html?v=1&cache='+$version,
			controller : "pmaReports"
		})		;

});
app.run(function($rootScope, $state, $location, authService, adminFactory, $compile) {

  // enumerate routes that don't need authentication
  var routesThatDontRequireAuth = ['/login', '/dtr', '/dtr-cebu', '/dtr-ccu'];

  // check if current location matches route  
  var routeClean = function (route) {
    return _.find(routesThatDontRequireAuth,
      function (noAuthRoute) {
        //console.log(_.str.startsWith(route, noAuthRoute));
        return _.str.startsWith(route, noAuthRoute);

      });
  };
  $rootScope.currentRoute = $location.url();
  console.log($rootScope.currentRoute);

	$rootScope.$on('$locationChangeSuccess', function (ev, to, toParams, from, fromParams) {
	if(authService.authentication.isGuest){
		$state.go('guest-AppEmp');
		$rootScope.currentRoute = $location.url();
	}
	else if (!routeClean($location.url()) && !authService.authentication.isAuth) {
		$state.go('login');
		$rootScope.currentRoute = $location.url();
	}
	else{
		if(authService.authentication.isAuth && routeClean($location.url())){
			adminFactory.getAGMList(authService.authentication.userAccount).then(function(result){
		    	$rootScope.isAGM = result.data;
		    })
			$state.go('home');
		}
	}
    $rootScope.isMobile = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(navigator.userAgent.toLowerCase());
    console.log($rootScope.isMobile);
  });

  
  

});


app.config(function(IdleProvider, KeepaliveProvider) {
	//IdleProvider.idle(60*10); //10 minutes idle
    IdleProvider.idle(60*15);
    IdleProvider.timeout(5); //5 seconds count down to logoff
	KeepaliveProvider.interval(10); 
})

app.run(function ($rootScope, $state, Idle, $location, authService) {
    
	$rootScope.$on('IdleTimeout', function () {
        //if ($rootScope.ipIsAllowed === false) {
        window.localStorage.removeItem('ls.authorizationData');
        authService.authentication.isAuth = false;
        Idle.unwatch();
        $state.go('login');
        bootbox.hideAll();
        bootbox.alert("You have been signed out due to 15 minutes of inactivity.");

	});
});
