<?php
require 'Slim/Slim.php';
require 'pmes.php';
require 'admin.php';
require 'training.php';
require 'tab-org.php';
require 'other_functions.php';

header("Access-Control-Allow-Origin: *");
//header('content-type:text/html;charset=utf-8');
date_default_timezone_set('Asia/Manila');
ini_set('default_charset', 'utf-8');
ini_set('max_execution_time', 300);
error_reporting(E_ALL);

$app = new Slim();

$app->post('/addActivity', 'addActivity');
$app->post('/myTeamAttendance', 'myTeamAttendance');

$app->post('/getPRApprover', 'getPRApprover');
$app->post('/closePRApplication', 'closePRApplication');
$app->post('/updatePMESNotif', 'updatePMESNotif');
$app->post('/insertNotification', 'insertNotification');
$app->post('/checkDuplicateOT', 'checkDuplicateOT');

$app->post('/getMyNotif', 'getMyNotif');
$app->post('/getResignedEmployees', 'resignedEmployees');
$app->post('/updateNotif', 'updateNotif');
$app->post('/getMyTeamApplications', 'getMyTeamApplications');
$app->post('/getEmpForEvaluation', 'getEmpForEvaluation');
$app->get('/mySubordinate', 'mySubordinate');

$app->post('/getPMESAnnouncements', 'getPMESAnnouncements');
$app->post('/getPMESAnnouncementDetails', 'getPMESAnnouncementDetails');
$app->post('/savePMESAnnouncement', 'savePMESAnnouncement');

$app->get('/createNewID', 'createNewID');
$app->post('/createPR', 'createPR');
$app->post('/createNewApplicant', 'createNewApplicant');

$app->post('/saveApplicantToEmployeeRecord', 'saveApplicantToEmployeeRecord');
$app->post('/saveApplicantApproval', 'saveApplicantApproval');
$app->get('/getPendingPR', 'getPendingPR');

$app->post('/updateReportTemplate', 'updateReportTemplate');
$app->get('/getReportGeneratorTemplate', 'getReportGeneratorTemplate');
$app->post('/getEmployeeDetails', 'getEmployeeDetails');

$app->get('/getIP', 'getIP');
$app->get('/getDateTime', 'getDateTime');

$app->get('/connectEmployeeToPayroll', 'connectEmployeeToPayroll');

$app->post('/getImmHead', 'getImmHead');
$app->get('/getOTRate', 'getOTRate');

$app->post('/getEmpInPosition', 'getEmpInPosition');

$app->post('/unblockApps', 'unblockApps');
$app->post('/cwsBlock', 'cwsBlock');
$app->post('/leaveBlock', 'leaveBlock');

$app->post('/getAppliedLeaves', 'getAppliedLeaves');
$app->post('/getEmpAppliedLeaves', 'getEmpAppliedLeaves');
$app->post('/getAppliedLeaveReport', 'getAppliedLeaveReport');

$app->post('/getEmpAttendancePayroll', 'getEmpAttendancePayroll');
$app->post('/updateAttendance', 'updateAttendance');

//TO
$app->post('/getHeads', 'getHeads');

$app->post('/countCaLiqApprovals', 'countCaLiqApprovals');

//ADMIN 
$app->get('/getAllUsers', 'getAllUsers');
$app->get('/getAllApprovers', 'getAllApprovers');
$app->get('/getEmploymentStatus', 'getEmploymentStatus');
$app->get('/getAllPositions', 'getAllPositions');
$app->get('/getAllPositionsLvl', 'getAllPositionsLvl');
$app->get('/getAllPositions2', 'getAllPositions2');
$app->get('/getAllPositions3', 'getAllPositions3');
$app->get('/getBranch', 'getBranch');
$app->get('/getSalaryAccess', 'getSalaryAccess');
$app->get('/getBldupDatasource', 'getBldupDatasource');
$app->post('/updateUserData', 'updateUserData');
$app->post('/deleteUserData', 'deleteUserData');
$app->post('/deleteCalendar', 'deleteCalendar');
$app->post('/getPositionData', 'getPositionData');
$app->post('/saveEmployeeRecord', 'saveEmployeeRecord');
$app->post('/getPendingApprovalCount', 'getPendingApprovalCount');
$app->post('/updatePendingApprovers', 'updatePendingApprovers');
$app->post('/getEmpDetailsFromPayroll', 'getEmpDetailsFromPayroll');
$app->post('/uploadFile', 'uploadFile');
$app->post('/uploadLeaveFile', 'uploadLeaveFile');
$app->post('/resetPassword', 'resetPassword');
$app->post('/mimicAccount', 'mimicAccount');
$app->post('/saveAnnouncement', 'saveAnnouncement');
$app->post('/deleteAnnouncement', 'deleteAnnouncement');

$app->get('/getAllAnnouncements', 'getAllAnnouncements');
$app->get('/getAnnouncements', 'getAnnouncements');

$app->post('/getPositions2', 'getPositions2');
$app->post('/saveTO', 'saveTO');
$app->post('/removePosition', 'removePosition');
$app->post('/savePosition', 'savePosition');
$app->post('/deleteLevel', 'deleteLevel');
$app->post('/saveRowLevelTO', 'saveRowLevelTO');
$app->post('/getVLCredits', 'getVLCredits');
$app->post('/getLeaveCredits', 'getLeaveCredits');
$app->get('/idntfyDB', 'idntfyDB');


$app->get('/getAllDepartments', 'getAllDepartments');
$app->get('/getAllDivisions', 'getAllDivisions');
$app->get('/getAllSections', 'getAllSections');

$app->get('/getCompanies', 'getCompanies');
$app->post('/getDepartments', 'getDepartments');
$app->post('/getDivisions', 'getDivisions');
$app->post('/getSections', 'getSections');
$app->post('/buildTO', 'buildTO');

/*Applicant List*/
$app->get('/getApplicantList', 'getApplicantList');
$app->post('/getApplicantListFA', 'getApplicantListFA');
$app->get('/getApplicationBuildUps', 'getApplicationBuildUps');
$app->post('/getApplicantDetails', 'getApplicantDetails');
$app->post('/saveApplicantRecord', 'saveApplicantRecord');
$app->post('/applicantRemoveRecord', 'applicantRemoveRecord');

/*PMES*/
$app->post('/getPMESCompetencies', 'getPMESCompetencies');
$app->post('/getPMESRoles', 'getPMESRoles');
$app->post('/saveProfile', 'saveProfile');
$app->post('/submitProfile', 'submitProfile');
$app->post('/getDepartmentList', 'getDepartmentList');
$app->post('/getDivisionList', 'getDivisionList');
$app->post('/getPositionList', 'getPositionList');
$app->post('/getPositionList2', 'getPositionList2');
$app->post('/getAllHoliday', 'getAllHoliday');

$app->get('/getDivisionList2', 'getDivisionList2');
$app->get('/getDepartmentList2', 'getDepartmentList2');

$app->post('/deletePositionProfile', 'deletePositionProfile');
$app->post('/deleteEvaluation', 'deleteEvaluation');
$app->post('/getPMESDoc', 'getPMESDoc');

$app->post('/getPMESList', 'getPMESList');
$app->post('/getPMESPositionProfile', 'getPMESPositionProfile');
$app->post('/getPMESProfileWorkActivity', 'getPMESProfileWorkActivity');
$app->post('/PMESProfileChangeStatus', 'PMESProfileChangeStatus');
$app->get('/PMESEmailNotification', 'PMESEmailNotification');
$app->post('/getPMESMyApproval', 'getPMESMyApproval');
$app->post('/saveCurrentProfile', 'saveCurrentProfile');
$app->post('/getmyHead', 'getmyHead');
$app->post('/deleteWorkActivity', 'deleteWorkActivity');
$app->post('/getDeptPosProfile', 'getDeptPosProfile');
$app->post('/getProfileWorkActivities', 'getProfileWorkActivities');
$app->post('/saveEvaluation', 'saveEvaluation');
$app->post('/updateEvaluation', 'updateEvaluation');
$app->post('/getEvaluationDetails', 'getEvaluationDetails');
$app->post('/changeEvaluationStatus', 'changeEvaluationStatus');
$app->post('/getPMESMyApprovalEvaluation', 'getPMESMyApprovalEvaluation');
$app->post('/getApprovedEvaluation', 'getApprovedEvaluation');
$app->post('/getMyApprovedEvaluation', 'getMyApprovedEvaluation');
$app->post('/getEvaluationConcur', 'getEvaluationConcur');
$app->post('/getEvaluationDiscussion', 'getEvaluationDiscussion');
$app->get('/getEvaluators', 'getEvaluators');
$app->get('/getPMESApprovers', 'getPMESApprovers');

$app->post('/bellChartData', 'bellChartData');

$app->post('/ePMESReport', 'ePMESReport');
$app->post('/getCompetencyData', 'getCompetencyData');
$app->post('/getEvalHdr', 'getEvalHdr');

$app->post('/PMESReport1', 'PMESReport1');
$app->post('/PMESReport2', 'PMESReport2');

$app->get('/getPositionTitles', 'getPositionTitles');

$app->post('/getProfileAssignee', 'getProfileAssignee');

$app->post('/getLeaveRemarks', 'getLeaveRemarks');
$app->post('/getOBRemarks', 'getOBRemarks');





$app->post('/getEvaluationList', 'getEvaluationList');
$app->post('/getApprovedPositionProfiles', 'getApprovedPositionProfiles');
$app->post('/getMyEmployees', 'getMyEmployees');


$app->post('/getMyEmployeeList2', 'getMyEmployeeList2');

$app->post('/getAttendanceLog', 'getAttendanceLog');
$app->post('/getAttendanceLogDay', 'getAttendanceLogDay');
$app->post('/getAttendanceLogDay2', 'getAttendanceLogDay2');
$app->post('/getAllAttendanceLogs', 'getAllAttendanceLogs');

$app->get('/testCode', 'testCode');
$app->get('/getAttendanceLogToday', 'getAttendanceLogToday');
$app->get('/getAttendanceLogTodayCCU', 'getAttendanceLogTodayCCU');
$app->get('/getAttendanceLogTodayCebu', 'getAttendanceLogTodayCebu');

$app->get('/DateToday', 'getDateToday');

$app->post('/appOT', 'getOT');

$app->post('/dispOT', 'dispOT');

$app->post('/appOB', 'getOB');
$app->post('/dispOB', 'dispOB');

$app->post('/login', 'loginUser');
$app->post('/changePass', 'changePass');
$app->post('/checkPass', 'checkPass');

$app->get('/connect', 'getConnection');
$app->get('/connectDTR', 'getConnectionDTR');

$app->post('/personalInfo', 'getPersonalInfo');
$app->post('/famMembers', 'getFamilyMembers');
$app->post('/empRecord', 'getEmpRecord');
$app->post('/empList', 'getEmployeeList');
$app->post('/myempList', 'getMyEmployeeList');
$app->post('/positionList', 'positionList');
$app->post('/appLeave', 'getLeave');
$app->post('/appSuspension', 'getSuspension');
$app->get('/leavetype', 'getLeaveType');
$app->post('/addleave', 'addLeave');
$app->post('/getLeaveDaysBrkdwn', 'LeaveDaysBrkdwn');
$app->post('/getSuspensionDaysBrkdwn', 'SuspensionDaysBrkdwn');
$app->post('/leaveBalances', 'getLeaveBalances');
$app->post('/educAttain', 'getEducationalAttainment');
$app->post('/certAttain', 'getCertAttainment');
$app->post('/getEmpHistory', 'getEmpHistory');
$app->post('/getEmpAward', 'getEmpAward');
$app->post('/getEmpDisciplinary', 'getEmpDisciplinary');
$app->post('/countApprovals', 'getNumberOfApprovals');

$app->post('/addOTApp', 'addOTApp');
$app->post('/updateOT', 'updateOT');
$app->post('/addOBApp', 'addOBApp');
$app->post('/updateOB', 'updateOB');

$app->post('/updateLeave', 'UpdateLeave');
$app->post('/updateSuspension', 'UpdateSuspension');

$app->post('/getEmpWorkSched', 'getEmpWorkSchedule');
$app->post('/getWorkSched', 'getWorkSched');
$app->post('/getWorkSchedLeave', 'getWorkSchedLeave');


$app->post('/addCWSApp', 'addCWSApp');
$app->post('/getCWS', 'getCWS');
$app->post('/getCWSDetails', 'getCWSDetails');
$app->post('/checkCWSForDate', 'checkCWSForDate');
$app->post('/updateCWS', 'updateCWS');
$app->post('/cwsSeries', 'cwsSeries');
$app->post('/loaSeries', 'loaSeries');
$app->post('/obSeries', 'obSeries');
$app->post('/susSeries', 'susSeries');

$app->post('/submitPR', 'submitPR');
$app->post('/getPR', 'getPR');
$app->post('/emailPR', 'emailPR');
$app->post('/emailPRForApproval', 'emailPRForApproval');
$app->post('/activeToSubmitPR', 'activeToSubmitPR');


$app->post('/getPRApproval', 'getPRApproval');
$app->post('/prDetails', 'prDetails');
$app->post('/updatePR', 'updatePR');
$app->post('/getposSpecs', 'getposSpecs');
$app->post('/getPRLog', 'getPRLog');
$app->post('/prApplicants', 'prApplicants');
$app->post('/applicantDetails', 'applicantDetails');
$app->post('/getAppLog', 'getAppLog');
$app->post('/updateEPlanner', 'updateEPlanner');
$app->post('/getSchedule', 'getSchedule');
$app->get('/getBirthday', 'getBirthday');
$app->get('/getAnniversary', 'getAnniversary');
$app->post('/getAGMList', 'getAGMList');

//////////////APPROVAL/////////////////////
$app->post('/leaveApprovals', 'getLeaveApprovals');
$app->post('/suspensionApprovals', 'getSuspensionApprovals');
$app->post('/getApplicantApprovals', 'getApplicantApprovals');

$app->post('/suspensionAppDetails', 'getSuspensionAppDetails');
$app->post('/leaveAppDetails', 'getLeaveAppDetails');

$app->post('/getLeaveAttachments', 'getLeaveAttachments');
$app->post('/getSuspensionAttachments', 'getSuspensionAttachments');

$app->post('/approveApplication', 'ApproveApplication');
$app->post('/approveSuspensionApplication', 'ApproveSuspensionApplication');
$app->post('/disapproveLeave', 'disapproveLeave');
$app->post('/cancelLeave', 'cancelLeave');


$app->post('/disapproveSuspension', 'disapproveSuspension');

$app->post('/getOTClosed', 'getOTClosed');
$app->post('/getAllOTClosed', 'getAllOTClosed');
$app->post('/OTApprovals', 'getOTApprovals');
$app->post('/OTDetails', 'getOTDetails');
$app->post('/OTDetailsHist', 'getOTDetailsHist');
$app->post('/OTAction', 'OTAction');
$app->post('/OTRetrieve', 'OTRetrieve'); 
$app->post('/OTSubmitPayroll', 'OTSubmitPayroll');
$app->post('/showOTGroup', 'showOTGroup');
$app->post('/showOBGroup', 'showOBGroup');
$app->post('/cancelOT', 'OTCancel');

$app->post('/saveSubmitOT', 'saveSubmitOT');

$app->post('/getCWSApprovals', 'getCWSApprovals');
$app->post('/CWSAction', 'CWSAction');

$app->post('/OBApprovals', 'getOBApprovals');
$app->post('/OBDetails', 'getOBDetails');
$app->post('/OBDetailsHist', 'getOBDetailsHist');
$app->post('/OBAction', 'OBAction');
$app->post('/cancelOB', 'OBCancel');
//////////////APPROVAL/////////////////////

$app->post('/getDepartment', 'getDepartment');

/////////////REPORTS////////////////////////
$app->post('/cwsReports', 'cwsReports');
$app->post('/departmentList', 'departmentList');
$app->post('/divisionList', 'divisionList');
$app->post('/sectionList', 'sectionList');

$app->get('/companyList', 'companyList');

$app->post('/leaveReports', 'leaveReports');
$app->post('/suspensionReports', 'suspensionReports');
$app->post('/obReports', 'obReports');
$app->post('/otReports', 'otReports');
$app->post('/test', 'testArray');
$app->post('/getPRReports', 'getPRReports');
$app->post('/attendanceReports', 'attendanceReports');


///////////////EPLANNER/////////////////////
$app->post('/eGetSchedules', 'eGetSchedules');
$app->post('/eGetSchedules1', 'eGetSchedules1');
$app->get('/eGetRooms', 'eGetRooms');
$app->post('/eAddSched', 'eAddSched');
$app->post('/eAllHumans', 'eAllHumans');
$app->post('/updateSched', 'updateSched');
$app->post('/getSchedDay', 'getSchedDay');
$app->post('/getSchedDay1', 'getSchedDay1');

$app->post('/submitInterview', 'submitInterview');
//////////////APPLICANT//////////////////////
$app->post('/addApplicant', 'addApplicant');

$app->get('/idntfyPres', 'idntfyPres');
$app->post('/printApplication', 'printApplication');

$app->post('/getReporting', 'getReporting');

$app->post('/idntfyRedirect', 'idntfyRedirect');
$app->post('/updateRedirect', 'updateRedirect');

$app->post('/sendEmail', 'sendEmail');
$app->post('/retrieveApplication', 'retrieveApplication');

$app->get('/getRedirect', 'getRedirect');
$app->get('/getRedirect1', 'getRedirect1');

$app->get('/getEmpOTRetrieve', 'getEmpOTRetrieve');

$app->get('/getAllEmployees', 'getAllEmployees');

$app->get('/getEmployeesCompany', 'getEmployeesCompany');
$app->post('/getComp201', 'getComp201');
$app->post('/getReward', 'getReward');
$app->post('/getEmpCalendar', 'getEmpCalendar');
$app->post('/getEmpSched', 'getEmpSched');
$app->post('/getPMA', 'getPMA');
$app->post('/getPMES', 'getPMES');
$app->post('/getTraining', 'getTraining');
$app->post('/getOffense', 'getOffense');
$app->post('/getEmploymentRecord', 'getEmploymentRecord');
$app->post('/getEmp201', 'getEmp201');
$app->post('/getFamily', 'getFamily');
$app->post('/getEducAttains', 'getEducAttains');
$app->post('/getLicense', 'getLicense');
$app->get('/idntfyID', 'idntfyID');

$app->post('/emailOTBlocked', 'emailOTBlocked');
$app->post('/emailUnblockedOT', 'emailUnblockedOT');

$app->get('/getHeadsEmail', 'getHeadsEmail');

$app->get('/emailAdmin', 'emailAdmin');

$app->post('/updateChange', 'updateChange');
$app->post('/getBlocked', 'getBlocked');
$app->post('/getApprovers', 'getApprovers');
$app->post('/getEmpName', 'getEmpName');

$app->post('/isHoliday', 'isHoliday');
$app->post('/countPendingActualOT', 'countPendingActualOT');
$app->post('/getPendingActualOT', 'getPendingActualOT');
$app->get('/getManagers', 'getManagers');
$app->post('/getRemarks', 'getRemarks');
$app->post('/getCompany', 'getCompany');

// MANUAL UPLOAD OF DTR
$app->post('/uploadDTR','uploadDTR');
$app->post('/uploadCWS','uploadCWS');
$app->post('/saveOB','saveOB');
$app->post('/saveOT','saveOT');
$app->post('/saveLeave','saveLeave');
$app->post('/saveCWSIndiv','saveCWSIndiv');
$app->post('/getEmpCode','getEmpCode');

// CANCELLATIONS
$app->post('/getAppCancellation', 'getAppCancellation');
$app->post('/updateCancllationStatus', 'updateCancllationStatus');
$app->get('/getAllCancellation','getAllCancellation');

$app->post('/getEmpDetails','getEmpDetails');

$app->post('/getAbsentSummary', 'getAbsentSummary');

$app->post('/sendOTPayroll', 'sendOTPayroll');

$app->post('/dtrChangeMode', 'dtrChangeMode');

$app->post('/getApplications', 'getApplications');

$app->post('/getLeaveDetails', 'getLeaveDetails');


$app->post('/employee_record', 'employee_record');
$app->post('/updDepts', 'updDepts');
$app->post('/updCalendar', 'updCalendar');
$app->post('/updEduc', 'updEduc');
$app->post('/updLicense', 'updLicense');
$app->post('/updPMA', 'updPMA');
$app->post('/updPMES', 'updPMES');
$app->post('/updEmpHistory', 'updEmpHistory');
$app->post('/updWorkSched', 'updWorkSched');
$app->post('/updTraining', 'updTraining');
$app->post('/updDiscipAct', 'updDiscipAct');
$app->post('/updSalaryHis', 'updSalaryHis');

$app->get('/getSchedDetails', 'getSchedDetails');
$app->get('/getCalendar', 'getCalendar');
$app->post('/getHolidayDetails', 'getHolidayDetails');

$app->post('/updateRelData', 'updateRelData');
$app->post('/updCrossoverStatus', 'updCrossoverStatus');
$app->post('/changeEmpSched', 'changeEmpSched');
$app->post('/changePos', 'changePos');
$app->post('/changePoslvl', 'changePoslvl');
$app->post('/basicPay', 'basicPay');
$app->post('/addSuspension', 'addSuspension');
$app->post('/updRwrdComm', 'updRwrdComm');

$app->post('/leaveAlloc', 'leaveAlloc');
$app->post('/insertCalendar', 'insertCalendar');
$app->post('/cancelApplicant', 'cancelApplicant');

/* new code 250115 */

$app->post('/getAllTrainingReports', 'getAllTrainingReports');
$app->post('/getAllEmployeeListReport', 'getAllEmployeeListReport');
$app->get('/getTrainingCourseList', 'getTrainingCourseList');



/*end*/


/* new code 250203 for TO */

$app->post('/getCompanyHead', 'getCompanyHead');
$app->post('/getDepartmentHead', 'getDepartmentHead');
$app->post('/getDivisionHead', 'getDivisionHead');
$app->post('/getSectionHead', 'getSectionHead');
$app->post('/saveToHeads', 'saveToHeads');
$app->post('/deleteToHeads', 'deleteToHeads');
$app->get('/getAllUsersPr', 'getAllUsersPr');
$app->get('/getOrgChart', 'getOrgChart');


/* end of new code 250203 for TO */

/* new code 250219 for PMaA*/
$app->post('/getAllPma', 'getAllPma');
$app->post('/getAllPma2', 'getAllPma2');
$app->post('/insertPmaForm', 'insertPmaForm');
$app->post('/getPmaFormList', 'getPmaFormList');
$app->post('/updatePmaForm', 'updatePmaForm');
$app->post('/updatePmaDates', 'updatePmaDates');
$app->post('/getPmaReportList', 'getPmaReportList');
$app->post('/insertPma', 'insertPma');
$app->post('/getPositionTitleById', 'getPositionTitleById');
$app->post('/updateEmpPmaInfo', 'updateEmpPmaInfo');
$app->post('/getPmaFormNum', 'getPmaFormNum');
$app->post('/getTrainingListByPosition', 'getTrainingListByPosition');

// Training Courses CRUD API - 251014
$app->post('/insertTrainingCourse', 'insertTrainingCourse');
$app->get('/getTrainingCourses', 'getTrainingCourses');
$app->post('/getTrainingCourseById', 'getTrainingCourseById');
$app->post('/updateTrainingCourse', 'updateTrainingCourse');
$app->post('/deleteTrainingCourse', 'deleteTrainingCourse');
$app->post('/getNextCourseCode', 'getNextCourseCode');
$app->post('/getNextCourseCodeByPrefix', 'getNextCourseCodeByPrefix');
$app->post('/updateCourseStatus', 'updateCourseStatus');
$app->get('/getPositionLevels', 'getPositionLevels');

// Training Classification CRUD API - 251014
$app->get('/getTrainingClassifications', 'getTrainingClassifications');
$app->post('/insertTrainingClassification', 'insertTrainingClassification');
$app->post('/updateTrainingClassification', 'updateTrainingClassification');
$app->post('/deleteTrainingClassification', 'deleteTrainingClassification');

// Training Provider CRUD API - 251014
$app->get('/getTrainingProviders', 'getTrainingProviders');
$app->post('/insertTrainingProvider', 'insertTrainingProvider');
$app->post('/updateTrainingProvider', 'updateTrainingProvider');
$app->post('/deleteTrainingProvider', 'deleteTrainingProvider');

// Training Type CRUD API - 251125
$app->get('/getTrainingTypes', 'getTrainingTypes');
$app->post('/insertTrainingType', 'insertTrainingType');
$app->post('/updateTrainingType', 'updateTrainingType');
$app->post('/deleteTrainingType', 'deleteTrainingType');

// Training Form Footer API
$app->get('/getTrainingFormFooters', 'getTrainingFormFooters');
$app->post('/updateTrainingFormFooter', 'updateTrainingFormFooter');

// Training Plan API - 251016
$app->get('/getTrainingPlans', 'getTrainingPlans');
$app->post('/getTrainingPlanById', 'getTrainingPlanById');
$app->post('/insertTrainingPlan', 'insertTrainingPlan');
$app->post('/updateTrainingPlan', 'updateTrainingPlan');
$app->post('/deleteTrainingPlan', 'deleteTrainingPlan');
$app->get('/getEmployees', 'getEmployees');
$app->post('/getEmployeesByDepartmentDivision', 'getEmployeesByDepartmentDivision');
$app->post('/getEmployeeDeptDivForTraining', 'getEmployeeDeptDivForTraining');
$app->post('/checkDepartmentHead', 'checkDepartmentHead');
$app->post('/getDivisionsByDepartment', 'getDivisionsByDepartment');
$app->post('/getEmployeesByDeptAndDivision', 'getEmployeesByDeptAndDivision');
// ADDED: October 21, 2025 - Get employees by division_list.id
$app->post('/getEmployeesByDivisionId', 'getEmployeesByDivisionId');
// ADDED: November 27, 2025 - Get all employees by division (for training requests)
$app->post('/getAllEmployeesByDivisionId', 'getAllEmployeesByDivisionId');
$app->post('/saveTrainingPlanRequests', 'saveTrainingPlanRequests');
$app->post('/getTrainingPlanRequests', 'getTrainingPlanRequests');
$app->post('/getMasterTrainingPlanRequests', 'getMasterTrainingPlanRequests');
$app->post('/checkDuplicateParticipants', 'checkDuplicateParticipants');
// ADDED: October 21, 2025 - Get employee training history from res_training
$app->post('/getEmployeeTrainingHistory', 'getEmployeeTrainingHistory');

// ADDED: October 22, 2025 - Training Plan Division Management
$app->post('/getMyTrainingPlanDivisions', 'getMyTrainingPlanDivisions');
$app->post('/checkExistingTrainingPlanDiv', 'checkExistingTrainingPlanDiv');
$app->post('/createTrainingPlanDivision', 'createTrainingPlanDivision');
$app->post('/updateTrainingPlanDivision', 'updateTrainingPlanDivision');
$app->post('/deleteTrainingPlanDivision', 'deleteTrainingPlanDivision');
$app->post('/cancelTrainingPlanDivision', 'cancelTrainingPlanDivision');
$app->post('/submitTrainingPlanDivision', 'submitTrainingPlanDivision');
$app->post('/saveTrainingPlanParticipants', 'saveTrainingPlanParticipants');
$app->post('/getTrainingPlanDivParticipants', 'getTrainingPlanDivParticipants');
$app->get('/getTrainingPlanParticipants', 'getTrainingPlanParticipants');

// ADDED: December 18, 2025 - Training Enrollment Division Management
$app->post('/getMyTrainingEnrollments', 'getMyTrainingEnrollments');
$app->post('/getTrainingCoursesWithSchedules', 'getTrainingCoursesWithSchedules');
$app->post('/getAllScheduleEnrolledCounts', 'getAllScheduleEnrolledCounts'); // ADDED: December 26, 2025
$app->post('/getEnrolledParticipantsByCourseSchedule', 'getEnrolledParticipantsByCourseSchedule'); // ADDED: January 2, 2026
$app->post('/getEmployeeInfoByCode', 'getEmployeeInfoByCode'); // ADDED: January 2, 2026
$app->post('/getEnrollmentParticipants', 'getEnrollmentParticipants');
$app->post('/getEnrollmentById', 'getEnrollmentById'); // ADDED: December 23, 2025
$app->post('/checkExistingEnrollmentDiv', 'checkExistingEnrollmentDiv'); // ADDED: December 23, 2025
$app->post('/saveEnrollmentParticipants', 'saveEnrollmentParticipants'); // ADDED: December 19, 2025
$app->post('/deleteTrainingEnrollment', 'deleteTrainingEnrollment'); // ADDED: January 2, 2026

// Training Approval Workflow API - 251104
$app->post('/getTrainingPlansForApproval', 'getTrainingPlansForApproval');
$app->post('/approveTrainingPlan', 'approveTrainingPlan');
$app->post('/rejectTrainingPlan', 'rejectTrainingPlan');
$app->post('/cancelTrainingPlan', 'cancelTrainingPlan');

// Training Plan Division Approval API - 251110
$app->post('/getTrainingPlanDivForApproval', 'getTrainingPlanDivForApproval');
$app->post('/approveTrainingPlanDiv', 'approveTrainingPlanDiv');
$app->post('/revertTrainingPlanDiv', 'revertTrainingPlanDiv');

// Get Signup Details - 251113
$app->post('/getSignupDetails', 'getSignupDetails');

// Get Enrolled Participants for Schedule - 260115
$app->post('/getEnrolledParticipants', 'getEnrolledParticipants');

// Training Request CRUD API - 251229
$app->get('/getTrainingRequests', 'getTrainingRequests');
$app->post('/getTrainingRequestById', 'getTrainingRequestById');
$app->post('/insertTrainingRequest', 'insertTrainingRequest');
$app->post('/updateTrainingRequest', 'updateTrainingRequest');
$app->post('/deleteTrainingRequest', 'deleteTrainingRequest');
$app->post('/updateTrainingRequestStatus', 'updateTrainingRequestStatus');

// Training Request Approval API - 260108
$app->post('/getTrainingRequestsForApproval', 'getTrainingRequestsForApproval');
$app->post('/approveTrainingRequest', 'approveTrainingRequest');
$app->post('/revertTrainingRequest', 'revertTrainingRequest');

// Training Accountability API - 260112
$app->post('/getMyAccountability', 'getMyAccountability');
$app->post('/getPersonnelAccountability', 'getPersonnelAccountability');
$app->post('/getAccountabilityDetails', 'getAccountabilityDetails');
$app->post('/getAccountabilityForApproval', 'getAccountabilityForApproval');
$app->post('/countAccountabilityForApproval', 'countAccountabilityForApproval');
$app->post('/updateDRstatus', 'updateDRstatus');
$app->post('/updateTrainingAccountability', 'updateTrainingAccountability');
$app->get('/getAccountabilityNotificationCounts', 'getAccountabilityNotificationCounts'); // 260120

// Training Effectiveness API - 260121
$app->post('/getMyEffectiveness', 'getMyEffectiveness');


$app->run();

/* new code 250115 */




function getTrainingCourseList(){
	

	$data = array();
	$sql = "
				SELECT * from training_courses;
			";
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute();
		while($row = $stmt->fetch()){
	
			$data[] = $row;
		}
		echo json_encode(utf8ize($data));
	
	}

function getAllTrainingReports(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$empCode = $data['empCode'];
	$sect = (int)$data['sect'];
	$div = (int)$data['div'];
	$dept = (int)$data['dept'];
	$comp = (int)$data['comp'];

	$datas = array();


	try {
	
		if($empCode !='0'){
			if($sect != 0){
				$sql = "SELECT DISTINCT a.emp_code FROM employee_record a, Employee_list b WHERE a.emp_code = '".$empCode."' AND a.emp_code = b.emp_code AND b.emp_status = 'ACT' AND a.sect_code = " . $sect . " AND a.company_code = " . $comp;
			} else if($div != 0){
				$sql = "SELECT DISTINCT a.emp_code FROM employee_record a, Employee_list b WHERE a.emp_code = '".$empCode."' AND a.emp_code = b.emp_code AND b.emp_status = 'ACT' AND a.div_code = " . $div . " AND a.company_code = " . $comp;
			} else if($dept != 0){
				$sql = "SELECT DISTINCT a.emp_code FROM employee_record a, Employee_list b WHERE a.emp_code = '".$empCode."' AND b.emp_code ='".$empCode."' AND b.emp_status = 'ACT' AND a.dept_code = " . $dept . " AND a.company_code = " . $comp;
			} else if($comp != 0){
				$sql = "SELECT DISTINCT a.emp_code FROM employee_record a, Employee_list b WHERE a.emp_code = '".$empCode."' AND a.emp_code = b.emp_code AND b.emp_status = 'ACT' AND a.company_code = " . $comp;
			} else {
				$sql = "SELECT DISTINCT a.emp_code FROM employee_record a, Employee_list b WHERE a.emp_code = '".$empCode."' AND a.emp_code = b.emp_code AND b.emp_status = 'ACT'";
			}

		}else{
			if($sect != 0){
				$sql = "SELECT DISTINCT a.emp_code FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT' AND a.sect_code = " . $sect . " AND a.company_code = " . $comp;
			} else if($div != 0){
				$sql = "SELECT DISTINCT a.emp_code FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT' AND a.div_code = " . $div . " AND a.company_code = " . $comp;
			} else if($dept != 0){
				$sql = "SELECT DISTINCT a.emp_code FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT' AND a.dept_code = " . $dept . " AND a.company_code = " . $comp;
			} else if($comp != 0){
				$sql = "SELECT DISTINCT a.emp_code FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT' AND a.company_code = " . $comp;
			} else {
				$sql = "SELECT DISTINCT a.emp_code FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT'";
			}
		}
	
		

		$dbEmp = getConnection();
		$stmtEmp = $dbEmp->query($sql);
		$stmtEmp->execute();

		$results = array();
		while($rowEmp = $stmtEmp->fetch(PDO::FETCH_ASSOC)){
			$dbEmp2 = getConnection();
	

			
			$sql2 = "SELECT 
			(SELECT emp_name FROM employee_record WHERE emp_code = '".$rowEmp['emp_code']."') AS emp_name, * FROM res_training WHERE id_no = '".$rowEmp['emp_code']."' order by id_no ASC ";
		

			$stmtTraining = $dbEmp2->query($sql2);
			$stmtTraining->execute();

			while($rowTraining = $stmtTraining->fetch(PDO::FETCH_ASSOC)){
				$results[] = $rowTraining;
			}

			$dbEmp2 = null;
		}

		$datas = array($results);

	} catch(PDOException $e) {
		$datas["message"] = "Error: " . $e->getMessage();
	}

	echo json_encode(utf8ize($datas));
}

function getAllEmployeeListReport(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$sect = (int)$data['sect'];
	$div = (int)$data['div'];
	$dept = (int)$data['dept'];
	$comp = (int)$data['comp'];

	$datas = array();

	try {
		if($sect != 0){
			$sql = "SELECT DISTINCT a.emp_code, a.emp_name ,a.comp_des, a.dept_des, a.div_des, a.sect_des FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT' AND a.sect_code = " . $sect . " AND a.company_code = " . $comp;
		} else if($div != 0){
			$sql = "SELECT DISTINCT  a.emp_code, a.emp_name ,a.comp_des, a.dept_des, a.div_des, a.sect_des FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT' AND a.div_code = " . $div . " AND a.company_code = " . $comp;
		} else if($dept != 0){
			$sql = "SELECT DISTINCT  a.emp_code, a.emp_name ,a.comp_des, a.dept_des, a.div_des, a.sect_des FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT' AND a.dept_code = " . $dept . " AND a.company_code = " . $comp;
		} else if($comp != 0){
			$sql = "SELECT DISTINCT  a.emp_code, a.emp_name ,a.comp_des, a.dept_des, a.div_des, a.sect_des FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT' AND a.company_code = " . $comp;
		} else {
			$sql = "SELECT DISTINCT  a.emp_code, a.emp_name ,a.comp_des, a.dept_des, a.div_des, a.sect_des FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT'";
		}

		$dbEmp = getConnection();
		$stmtEmp = $dbEmp->query($sql);
		$stmtEmp->execute();

		$results = array();

		while($rowEmp = $stmtEmp->fetch(PDO::FETCH_ASSOC)){
			$results[] =$rowEmp;
		}

		$datas = array($results);

	} catch(PDOException $e) {
		$datas["message"] = "Error: " . $e->getMessage();
	}

	echo json_encode(utf8ize($datas));
}



/* end */

function loginUser() {
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$user = $data['usercode'];
    $pass = $data['userpassword'];

	$response = array();
	if ($user == 'aspac' && $pass == '@aspac2015') {
		$response['status'] = 'success';
		$response['message'] = 'Welcome Admin, you were logged in successfully.';
	}else if(strtoupper($user) == 'GUEST' && strtoupper($pass) == 'GUEST'){
		$response['status'] = 'success';
		$response['message'] = 'Good Day Applicant!';
		$response['isGuest'] = true;
	}
	else {
		$sql = "SELECT * FROM employee_list WHERE u_code = ? AND u_pass = ? AND emp_status='ACT'";
		try {
			$response['status'] = 'failed';
			$response['message'] = 'Invalid credentials.';
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute(array($user, $pass));
			if ($stmt->rowCount() != 0) {
				$row = $stmt->fetch(PDO::FETCH_ASSOC);
					$response['status'] = 'success';
					$response['empstatus'] = $row['emp_status'];
					$response['empcode'] = $row['emp_code'];
					$response['usertype'] = $row['u_type'];
					$response['web_dtr_access'] = $row['web_dtr_access'];

					$response['message'] = 'Welcome '.$row['given_name'].', you were logged in successfully!';	

					$sql = "SELECT * FROM employee_record where emp_code = '" . $response['empcode'] . "'";
					try{
						$stmt = $db->query($sql);  
						$stmt->execute();
						if($stmt->rowCount() != 0){
							$row2 = $stmt->fetch();
							$posID = $row2['position'];
							$deptID = $row2['dept_code'];

							$response['surname'] = $row2['emp_lname'];
							$response['givenname'] = $row2['emp_fname'];
							$response['middlename'] = $row2['emp_mi'];
							$response['compID'] = $row2['company_code'];

						$sql = "SELECT * FROM position_list WHERE id = " . $posID;

						try{
							$stmt = $db->query($sql);  
							$stmt->execute();
							$row3 = $stmt->fetch();
							if($row3['ch'] == 'Y'){
								//you are president
								$pos = 'ch';
								$rtable = 'company_code';
								$rno = $row3['comp_id'];

							}else{
								if($row3['dh'] == 'Y'){
									//you are dept head
									$pos = 'dh';
									$rtable = 'dept_code';
									$rno = $row3['dept_id'];
								}else{
									if($row3['dvh'] == 'Y'){
										//you are div head
										$pos = 'dvh';
										$rtable = 'div_code';
										$rno = $row3['div_id'];
									}else{
										if($row3['sh'] == 'Y'){
											//you are section head
											$pos = 'sh';
											$rtable = 'sect_code';
											$rno = $row3['sect_id'];
										}else{
											//you are rnkNfile
											$pos = 'rnkNfile';
											$rtable = 'sect_code';
											$rno = $row3['sect_id'];
										}
									}
								}
							}
							$sql = "SELECT dept_id FROM prior_exception_list";
							$stmt = $db->query($sql);  
							$stmt->execute();
							$exception = false;
							while($row = $stmt->fetch()){
								if($row['dept_id'] == $deptID){
									$exception = true;
								}
							}
							$response['deptcode'] = $deptID;
							$response['exception'] = $exception;
							$response['position'] = $pos;
							$response['rtable'] = $rtable;
							$response['rno'] = $rno;

							// Check all head roles - user can have multiple head positions
							$empCode = $response['empcode'];
							$response['isHead'] = false;
							$response['isCompanyHead'] = false;
							$response['isDepartmentHead'] = false;
							$response['isDivisionHead'] = false;
							$response['isSectionHead'] = false;

							// Check Company Head
							$sql = "SELECT COUNT(*) as count FROM company_head WHERE comp_head_id = ?";
							$stmt = $db->prepare($sql);
							$stmt->execute(array($empCode));
							$row = $stmt->fetch(PDO::FETCH_ASSOC);
							if ($row['count'] > 0) {
								$response['isCompanyHead'] = true;
								$response['isHead'] = true;
							}

							// Check Department Head
							$sql = "SELECT COUNT(*) as count FROM department_head WHERE dept_head_id = ?";
							$stmt = $db->prepare($sql);
							$stmt->execute(array($empCode));
							$row = $stmt->fetch(PDO::FETCH_ASSOC);
							if ($row['count'] > 0) {
								$response['isDepartmentHead'] = true;
								$response['isHead'] = true;
							}

							// Check Division Head - with debug
							$sql = "SELECT COUNT(*) as count, div_head_id FROM division_head WHERE div_head_id = ? GROUP BY div_head_id";
							$stmt = $db->prepare($sql);
							$stmt->execute(array($empCode));
							$row = $stmt->fetch(PDO::FETCH_ASSOC);
							
							// Debug: log the comparison
						$foundId = isset($row['div_head_id']) ? $row['div_head_id'] : 'none';
						$foundCount = isset($row['count']) ? $row['count'] : 0;
						error_log("Division Head Check - Looking for: '" . $empCode . "' Found: '" . $foundId . "' Count: " . $foundCount);
						
						if ($row && $row['count'] > 0) {
							$response['isDivisionHead'] = true;
							$response['isHead'] = true;
						}
						
						
						
					// Check section Head - with debug
					$sql = "SELECT COUNT(*) as count, sec_head_id FROM section_head WHERE sec_head_id = ? GROUP BY sec_head_id";
					$stmt = $db->prepare($sql);
					$stmt->execute(array($empCode));
					$row = $stmt->fetch(PDO::FETCH_ASSOC);
					
					// Debug: log the comparison
					$foundId = isset($row['sec_head_id']) ? $row['sec_head_id'] : 'none';
					$foundCount = isset($row['count']) ? $row['count'] : 0;
					error_log("Section Head Check - Looking for: '" . $empCode . "' Found: '" . $foundId . "' Count: " . $foundCount);
					
					if ($row && $row['count'] > 0) {
						$response['isSectionHead'] = true;
						$response['isHead'] = true;
					}


					}catch(PDOException $e) {
						$response['status'] = 'failed';
						$response['message'] = 'Confirm your user access to the administrator';
					}	
					}else{
						$response['status'] = 'failed';
						$response['message'] = 'No record found!';
					}
						

					}catch(PDOException $e) {
						echo '{"error":{"text":'. $e->getMessage() .'}}'; 
					}				
			}
		} catch(PDOException $e) {
			echo '{"error":{"text":'. $e->getMessage() .'}}'; 
		}
	}
	echo json_encode(utf8ize($response));
}

function changePass(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$pass = $data['pass'];
	$userID = $data['userID'];
	$msg = "";
	$sql = "UPDATE Employee_list set u_pass = '" . $pass . "' WHERE emp_code = '" . $userID . "'";

	try {
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		if($stmt->execute()){
			$msg = "You have successfuly updated your password";
		}else{
			$msg = "Failed to update";
		}
	} catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode(utf8ize($msg));

}

function checkPass(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$pass = $data['pass'];
	$userID = $data['userID'];
	$msg = false;
	$sql = "SELECT COUNT(*) AS num FROM Employee_list WHERE emp_code = '" . $userID . "' and u_pass = '" . $pass . "'";

	try {
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		$row = $stmt->fetch();

		if($row['num'] != 0){
			$msg = true;
		}else{
			$msg = false;
		}
	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode(utf8ize($msg));
}

function getEmployeeList(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json;");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$idnum = $data['empID'];

	$sql = "SELECT * FROM employee_record WHERE emp_code ='" . $idnum . "'";
	
	try {
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while ( $row = $stmt->fetch()) {
			//array_filter($row);
		    $data[] = $row;
		}
		
		
	} catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode(utf8ize($data));
}

function getMyEmployeeList(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$userID = $data['userID'];
	$rtable = $data['rtable'];
	$rno = $data['rno'];

	$datas = getMyEmpList3($userID, $rtable, $rno);

	echo json_encode(utf8ize($datas));

}

function getMyEmpList3($userID, $rtable, $rno){
	

	// $sql = "SELECT a.emp_code, a.emp_lname + ', ' + a.emp_fname + ' ' + SUBSTRING(a.emp_mi, 1, 1) + '.' AS emp_name, b.dvh, b.dh, a.report_to_id, c.comp_prefix FROM employee_record a, position_list b, Company_list c, Employee_list d WHERE c.id = a.company_code AND (a." . $rtable . "=" . $rno . ") and a.position = b.id AND a.emp_code = d.emp_code AND d.emp_status <> 'DACT' ORDER BY emp_lname ASC";

	$sql = "SELECT 
            a.emp_code, 
            MAX(a.emp_lname + ', ' + a.emp_fname + ' ' + 
            ISNULL(SUBSTRING(a.emp_mi, 1, 1) + '.', '')) AS emp_name, 
            MAX(b.dvh) AS dvh, 
            MAX(b.dh) AS dh, 
            MAX(a.report_to_id) AS report_to_id, 
            MAX(c.comp_prefix) AS comp_prefix
        FROM employee_record a
        JOIN position_list b ON a.position = b.id
        JOIN Company_list c ON c.id = a.company_code
        JOIN Employee_list d ON a.emp_code = d.emp_code
        WHERE (a." . $rtable . " = " . $rno . ") 
        AND d.emp_status <> 'DACT'
        GROUP BY a.emp_code
        ORDER BY MAX(a.emp_lname) ASC";


	try {
		$datas = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while ( $row = $stmt->fetch()) {
	
			$row['emp_name'] = rawurldecode($row['emp_name']);
			$row['company'] = $row['comp_prefix'];
			
			$datas[] = $row;
		    
		}
		
		
	} catch(PDOException $e) {
		$datas =  '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	return $datas;
}

function getMyEmpList($userID, $rtable, $rno){
	$topMgt = 'N';
	if($rtable == 'company_code' || $rtable == 'dept_code'){
		$topMgt = 'Y';
	}

	$sql = "SELECT emp_code, emp_name, dvh, dh, report_to_id FROM employee_record a, position_list b WHERE (a." . $rtable . "=" . $rno . " 
		or a.report_to_id = '" . $userID . "') and (a.position = b.id)";

	try {
		$datas = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while ( $row = $stmt->fetch()) {
	
			$row['emp_name'] = rawurldecode($row['emp_name']);
			
			if($topMgt == 'Y'){
				if($row['dvh'] == 'Y' || $row['dh'] == 'Y' || $row['report_to_id'] == $userID){
					$datas[] = $row;	
				}
			}else{
				$datas[] = $row;
			}
		    
		}
		
		
	} catch(PDOException $e) {
		$datas =  '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	return $datas;
}

function getMyEmpList2($userID, $rtable, $rno){
	$topMgt = 'N';
	if($rtable == 'company_code' || $rtable == 'dept_code'){
		$topMgt = 'Y';
	}

	$sql = "SELECT emp_code, emp_name, dvh, dh, report_to_id FROM employee_record a, position_list b WHERE (a." . $rtable . "=" . $rno . " 
		or a.report_to_id = '" . $userID . "') and (a.position = b.id)";

	try {
		$datas = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while ( $row = $stmt->fetch()) {
	
			$row['emp_name'] = rawurldecode($row['emp_name']);
			
			if($topMgt == 'Y'){
				if($row['dh'] == 'Y' || $row['report_to_id'] == $userID){
					$datas[] = $row;	
				}
			}else{
				$datas[] = $row;
			}
		    
		}
		
		
	} catch(PDOException $e) {
		$datas =  '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	return $datas;
}

function getMyEmpListOT($userID, $rtable, $rno){
	$topMgt = 'N';
	if($rtable == 'company_code'){
		$topMgt = 'Y';
	}

	$sql = "SELECT emp_code, emp_name, dvh, dh, report_to_id FROM employee_record a, position_list b WHERE (a." . $rtable . "=" . $rno . " 
		or a.report_to_id = '" . $userID . "') and (a.position = b.id)";

	try {
		$datas = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while ( $row = $stmt->fetch()) {
	
			$row['emp_name'] = rawurldecode($row['emp_name']);
			
			if($topMgt == 'Y'){
				if($row['dvh'] == 'Y' || $row['dh'] == 'Y' || $row['report_to_id'] == $userID){
					$datas[] = $row;	
				}
			}else{
				$datas[] = $row;
			}
		    
		}
		
		
	} catch(PDOException $e) {
		$datas =  '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	return $datas;
}

function getMyEmpListAll($userID, $rtable, $rno){
	

	$sql = "SELECT emp_code, emp_name, dvh, dh, report_to_id FROM employee_record a, position_list b WHERE (a." . $rtable . "=" . $rno . " 
		or a.report_to_id = '" . $userID . "') and (a.position = b.id)";

	try {
		$datas = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while ( $row = $stmt->fetch()) {
	
			$row['emp_name'] = rawurldecode($row['emp_name']);
			
			
			$datas[] = $row;
			
		    
		}
		
		
	} catch(PDOException $e) {
		$datas =  '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	return $datas;
}



function test() {
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$empcode = $data['empcode'];
    $status = $data['status'];

    $sql = "INSERT INTO leave_details(emp_code, leave_status) values(:empcode, :status)";
    $db = getConnection();
	$stmt = $db->prepare($sql); 

	$stmt->bindParam(':empcode', $empcode);
	$stmt->bindParam(':status', $status);

	$stmt->execute();

	$response = array();
	$response['status'] = 'success';
	$response['message'] = 'Welcome '. $sql . ', you were logged in successfully.';
	echo json_encode(utf8ize($response));
}

// function addApplicant() {
// 	$app = Slim::getInstance();   
// 	$app->response()->header("Content-Type", "application/json");
// 	$post = json_decode($app->request()->getBody());
// 	$data = get_object_vars($post);


// 	$personal = $data['personal'];

// 	$fname = $personal->fname;
// 	$mname =$personal->mname;
// 	$sname =$personal->sname;

// 	$family = $data['family'];
// 	$famLength = $data['famLength'];
// 	// $children = $data['children'];
// 	$education = $data['education'];
// 	$scholar = $data['scholar'];
// 	$license = $data['license'];
// 	$other = $data['other'];
// 	$workingexp = $data['workingexp'];
// 	$trainings = $data['trainings'];
// 	$personalref = $data['personalref'];
// 	// $childLength = $data['childLength'];
// 	$educLength = $data['educLength'];
// 	$schoLength = $data['schoLength'];
// 	$liceLength = $data['liceLength'];
// 	$workLength = $data['workLength'];
// 	$trainLength = $data['trainLength'];
// 	$prefLength = $data['prefLength'];
// 	$img = $data['img'];
// 	$rqmts = $data['rqmts'];

// 	$trxno = date("YmdHis");
// 	$dateToday = date("Y-m-d");

// 	$pathInPieces = explode('/', $_SERVER['DOCUMENT_ROOT']);
// 	$dir = $pathInPieces[0] . "wamp/www/HRIS-Plus-Version-2.0/contents/images/applicants/";

// 	$data = "";

// 	$sql = "SELECT * FROM app_personal_data WHERE app_fname LIKE '%" . $fname . "%' AND app_mi LIKE  '%" . $mname . "%' AND app_lname LIKE  '%" . $sname. "%'";
// 	$db = getConnection();
// 	$stmt = $db->prepare($sql);
// 	$stmt->execute();
// 	$row = $stmt->fetch();
// 	if($row['applicant_id']){
// 		$data = "Applicant data has already encoded to HRIS, applicant ID: " . $row['applicant_id'];
// 	}else{
		
// 		try {
// 			$sql = "INSERT INTO app_personal_data (app_age, app_status, app_lname, app_fname, app_mi, app_suffix, app_nname, 
// 				app_city_house_no, app_city_bldng_name, app_city_street, app_city_subd, app_city_brngy, app_city_city, app_city_prov, app_city_zip,
// 				app_perm_house_no, app_perm_bldng_name, app_perm_street, app_perm_subd, app_perm_brngy, app_perm_city, app_perm_prov, app_perm_zip,
// 				app_email, app_bday, app_bday_place, app_driver_no, app_sss, app_tin, app_pagibig, app_philhealth, app_religion, app_nationality, 
// 				app_m_status, app_gender, app_handphone, trx_no, date_applied, app_height, app_weight, app_bloodtype, 						
// 				app_e_name, app_e_number, app_e_notes, app_e_name2, app_e_number2, app_e_notes2) 
					
// 					VALUES (:age, 'A', :sname, :fname, :mname, :suffix, :nname, 
// 				:chouseno, :cbldngname, :cstreet, :csubd, :cbrngy, :ccity, :cprov, :czipcode, 
// 				:phouseno, :pbldngname, :pstreet, :psubd, :pbrngy, :pcity, :pprov, :pzipcode,
// 				:email, :dob, :pob, :dlicense, :sssno, :tinno, :hdmfno, :phealth, :religion, :nationality, 
// 				:status, :sex, :handphone, :trxno, :dateToday, :height, :weight, :btype,

// 				:app_e_name, :app_e_number, :app_e_notes, :app_e_name2, :app_e_number2, :app_e_notes2)";
// 				$db = getConnection();
// 				$stmt = $db->prepare($sql); 

// 				$stmt->bindParam(':age', $personal->age);
// 				$stmt->bindParam(':sname', $personal->sname);
// 				$stmt->bindParam(':fname', $personal->fname);
// 				$stmt->bindParam(':mname', $personal->mname);
// 				$stmt->bindParam(':suffix', $personal->suffix);
// 				$stmt->bindParam(':nname', $personal->nname);

// 				$stmt->bindParam(':chouseno', $personal->chouseno);
// 				$stmt->bindParam(':cbldngname', $personal->cbldngname);
// 				$stmt->bindParam(':cstreet', $personal->cstreet);
// 				$stmt->bindParam(':csubd', $personal->csubd);
// 				$stmt->bindParam(':cbrngy', $personal->cbrngy);
// 				$stmt->bindParam(':ccity', $personal->ccity);
// 				$stmt->bindParam(':cprov', $personal->cprov);
// 				$stmt->bindParam(':czipcode', $personal->czipcode);

// 				$stmt->bindParam(':phouseno', $personal->phouseno);
// 				$stmt->bindParam(':pbldngname', $personal->pbldngname);
// 				$stmt->bindParam(':pstreet', $personal->pstreet);
// 				$stmt->bindParam(':psubd', $personal->psubd);
// 				$stmt->bindParam(':pbrngy', $personal->pbrngy);
// 				$stmt->bindParam(':pcity', $personal->pcity);
// 				$stmt->bindParam(':pprov', $personal->pprov);
// 				$stmt->bindParam(':pzipcode', $personal->pzipcode);
				
// 				$stmt->bindParam(':email', $personal->email);
// 				$stmt->bindParam(':dob', $personal->dob);
// 				$stmt->bindParam(':pob', $personal->pob);
// 				$stmt->bindParam(':dlicense', $personal->dlicense);
// 				$stmt->bindParam(':sssno', $personal->sssno);
// 				$stmt->bindParam(':tinno', $personal->tinno);
// 				$stmt->bindParam(':hdmfno', $personal->hdmfno);
// 				$stmt->bindParam(':phealth', $personal->phealth);				
// 				$stmt->bindParam(':religion', $personal->religion);
// 				$stmt->bindParam(':nationality', $personal->nationality);

// 				$stmt->bindParam(':status', $personal->status);
// 				$stmt->bindParam(':sex', $personal->sex);
// 				$stmt->bindParam(':handphone', $personal->handphone);
// 				$stmt->bindParam(':trxno', $trxno);
// 				$stmt->bindParam(':dateToday', $dateToday);
// 				$stmt->bindParam(':height', $personal->height);
// 				$stmt->bindParam(':weight', $personal->eight);
// 				$stmt->bindParam(':btype', $personal->btype);

// 				$stmt->bindParam(':app_e_name', $personal->app_e_name);
// 				$stmt->bindParam(':app_e_number', $personal->app_e_number);
// 				$stmt->bindParam(':app_e_notes', $personal->app_e_notes);
// 				$stmt->bindParam(':app_e_name2', $personal->app_e_name2);
// 				$stmt->bindParam(':app_e_number2', $personal->app_e_number2);
// 				$stmt->bindParam(':app_e_notes2', $personal->app_e_notes2);

// 				$stmt->execute();			

			
// 			$sql = "SELECT applicant_id FROM app_personal_data WHERE trx_no = '" . $trxno . "'";
// 			$db = null;
// 			$db = getConnection();
// 			$stmt = $db->query($sql); 
			
// 			$row = $stmt->fetch();
// 			$appID = $row['applicant_id'];
// 			$img = str_replace('data:image/png;base64,', '', $img);
// 			$img = str_replace(' ', '+', $img);
// 			$data = base64_decode($img);
// 			$file = $dir . $appID . '.png';
// 			$success = file_put_contents($file, $data);

// 			foreach($family AS $fam){
// 				$dep = "N";
// 				if($fam->dependent){
// 					$dep = "Y";
// 				}
// 				if($famLength >= 0){
// 					$sql = "INSERT INTO app_fam_member(
// 						app_fam_name, 
// 						app_fam_bday, 
// 						app_fam_age, 
// 						app_relation_to, 
// 						app_fam_add, 
// 						app_fam_occupation, 
// 						app_contact_no, 
// 						app_dependent,
// 						applicant_id) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?)";
// 					$db = getConnection();
// 					$stmt = $db->prepare($sql);
// 					$stmt->execute(array(
// 						(string)$fam->name,
// 						(string)$fam->bday,
// 						(string)$fam->age,
// 						(string)$fam->relationship,
// 						(string)$fam->address,
// 						(string)$fam->occ,
// 						(string)$fam->phone,
// 						(string)$dep,
// 						(string)$appID
// 					));
// 				}	
// 				else{
// 				}
					
// 				$db = null;
// 			}
				

// 			foreach($education as $educ){
// 				if($educLength >= 0){
// 					$sql = "INSERT INTO app_edu_background(app_edu_level, app_edu_name, app_year_started, app_year_ended, app_course, app_grad_year, applicant_id) VALUES(?, ?, ?, ?, ?, ?, ?)";
// 					$db = null;
// 					$db = getConnection();
// 					$stmt = $db->prepare($sql);
// 					$stmt->execute(array(
// 						(string)$educ->level,
// 						(string)$educ->name,
// 						(string)$educ->tyear,
// 						(string)$educ->fyear,
// 						(string)$educ->gyear,
// 						(string)$educ->course,
// 						(string)$appID
// 					));
// 				}else{					
// 				}
// 			}
			
// 			foreach ($scholar as $scho) {
// 				if($schoLength >= 0){
// 					$sql = "INSERT INTO app_awards(app_awards_des, app_year, applicant_id) VALUES(?, ?, ?)";
// 					$db = null;
// 					$db = getConnection();
// 					$stmt = $db->prepare($sql);
// 					$stmt->execute(array(
// 						(string)$scho->scholarname,
// 						(string)$scho->scholaryear,
// 						(string)$appID
// 					));
// 				}else{
// 				}
// 			}

// 			foreach($license as $lic){
// 				if($liceLength >= 0){
// 					$sql = "INSERT INTO app_license_exam(app_exam_des, app_rating, app_exam_date, app_exam_place, applicant_id) VALUES(?, ?, ?, ?, ?)";
// 					$db = null;
// 					$db = getConnection();
// 					$stmt = $db->prepare($sql);
// 					$stmt->execute(array(
// 						(string)$lic->name,
// 						(string)$lic->rating,
// 						(string)$lic->date,
// 						(string)$lic->place,
// 						(string)$appID
// 					));
// 				}else{
// 				}
// 			}

// 			foreach($workingexp as $work){
// 				if($workLength >= 0){
// 					$sql = "INSERT INTO app_work_exp(app_emp_name, app_last_post, app_employ_f, app_employ_t, app_salary, app_responsibility, applicant_id) VALUES(?, ?, ?, ?, ?, ?, ?)";
// 					$db = null;
// 					$db = getConnection();
// 					$stmt = $db->prepare($sql);
// 					$stmt->execute(array(
// 						(string)$work->name,
// 						(string)$work->position,
// 						(string)$work->fdate,
// 						(string)$work->tdate,
// 						(string)$work->salary,
// 						(string)$work->responsibility,
// 						(string)$appID
// 					));
// 				}else{					
// 				}
// 			}

// 			foreach($trainings as $train){
// 				if($trainLength >= 0){
// 					$sql = "INSERT INTO app_training(app_title, app_conducted_by, app_date, app_where, applicant_id) VALUES(?, ?, ?, ?, ?)";
// 					$db = null;
// 					$db = getConnection();
// 					$stmt = $db->prepare($sql);
// 					$stmt->execute(array(
// 						(string)$train->title,
// 						(string)$train->conduct,
// 						(string)$train->date,
// 						(string)$train->held,
// 						(string)$appID
// 					));
// 				}else{
// 				}
// 			}

// 			$sql = "INSERT INTO app_other_detail(app_languages_a, app_hobbies_a, app_strength_a, app_weakness_a, app_comp_sep, app_comp_sep_dtl, 
// 					app_drive_year, app_drive_accident, app_drive_accident_dtl, applicant_id) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
// 				$db = null;
// 				$db = getConnection();
// 				$stmt = $db->prepare($sql);
// 				$stmt->execute(array(
// 					(string)$other->dialect,
// 					(string)$other->hobbies,
// 					(string)$other->strength,
// 					(string)$other->weakness,
// 					(string)$other->comp,
// 					(string)$other->Ycomp,
// 					(string)$other->yrDriving,
// 					(string)$other->vAcc,
// 					(string)$other->yVAcc,
// 					(string)$appID
// 				));
// 				$stmt->execute();

// 			$name = $personal->fname . " " . $personal->mname . " " . $personal->sname;
				
// 			$sql = "INSERT INTO app_requirement(app_no, app_name, tor, Diploma, nbi, cedula, police, barangay, sss_contribution, e1, tin, pag_ibig, philhealth, pic_2x2, pic_1x1, coe, form_2316, nso_birth_cert, depend_bcert, m_contract) 
// 				VALUES('" . $appID . "', '" . $name . "', '" . $rqmts[0]->req . "', '" . $rqmts[1]->req . "', '" . $rqmts[2]->req . "', '" . $rqmts[3]->req . "', '" . $rqmts[4]->req . "', '" . $rqmts[5]->req . "', '" . $rqmts[6]->req . "',
// 					'" . $rqmts[7]->req . "', '" . $rqmts[8]->req . "', '" . $rqmts[9]->req . "','" . $rqmts[10]->req . "', '" . $rqmts[11]->req . "', '" . $rqmts[12]->req . "',
// 					'" . $rqmts[13]->req . "', '" . $rqmts[14]->req . "', '" . $rqmts[15]->req . "','" . $rqmts[16]->req . "', '" . $rqmts[17]->req . "')";
// 				$db = null;
// 				$db = getConnection();
// 				$stmt = $db->query($sql);

// 				$data = "You have successfuly filled up the application form " . $name . "<br/>Applicant ID: " . $appID;
// 			} catch(PDOException $e) {
// 				$data = "Error: " . $e;
// 			}
// 	}
// 	echo json_encode($data); 
// }

function addApplicant() {
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);


	$personal = $data['personal'];

	$fname = $personal->fname;
	$mname =$personal->mname;
	$sname =$personal->sname;

	$family = $data['family'];
	$famLength = $data['famLength'];
	// $children = $data['children'];
	$education = $data['education'];
	$scholar = $data['scholar'];
	$license = $data['license'];
	$other = $data['other'];
	$workingexp = $data['workingexp'];
	$trainings = $data['trainings'];
	$personalref = $data['personalref'];
	// $childLength = $data['childLength'];
	$educLength = $data['educLength'];
	$schoLength = $data['schoLength'];
	$liceLength = $data['liceLength'];
	$workLength = $data['workLength'];
	$trainLength = $data['trainLength'];
	$prefLength = $data['prefLength'];
	$img = $data['img'];
	$rqmts = $data['rqmts'];

	$trxno = date("YmdHis");
	$dateToday = date("Y-m-d");

	$pathInPieces = explode('/', $_SERVER['DOCUMENT_ROOT']);
	$dir = "C:/www/HRIS-Plus-Version-2.0/contents/images/applicants/";

	$data = "";

	$sql = "SELECT * FROM app_personal_data WHERE app_fname LIKE '%" . $fname . "%' AND app_mi LIKE  '%" . $mname . "%' AND app_lname LIKE  '%" . $sname. "%'";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute();
	$row = $stmt->fetch();
	if($row['applicant_id']){
		$data = "Applicant data has already encoded to HRIS, applicant ID: " . $row['applicant_id'];
	}else{
		
		try {
			$sql = "INSERT INTO app_personal_data (app_age, app_status, app_lname, app_fname, app_mi, app_suffix, app_nname, 
				app_city_house_no, app_city_bldng_name, app_city_street, app_city_subd, app_city_brngy, app_city_city, app_city_prov, app_city_zip,
				app_perm_house_no, app_perm_bldng_name, app_perm_street, app_perm_subd, app_perm_brngy, app_perm_city, app_perm_prov, app_perm_zip,
				app_email, app_bday, app_bday_place, app_driver_no, app_sss, app_tin, app_pagibig, app_philhealth, app_religion, app_nationality, 
				app_m_status, app_gender, app_handphone, trx_no, date_applied, app_height, app_weight, app_bloodtype, 						
				app_e_name, app_e_number, app_e_notes, app_e_name2, app_e_number2, app_e_notes2) 
					
					VALUES (:age, 'A', :sname, :fname, :mname, :suffix, :nname, 
				:chouseno, :cbldngname, :cstreet, :csubd, :cbrngy, :ccity, :cprov, :czipcode, 
				:phouseno, :pbldngname, :pstreet, :psubd, :pbrngy, :pcity, :pprov, :pzipcode,
				:email, :dob, :pob, :dlicense, :sssno, :tinno, :hdmfno, :phealth, :religion, :nationality, 
				:status, :sex, :handphone, :trxno, :dateToday, :height, :weight, :btype,

				:app_e_name, :app_e_number, :app_e_notes, :app_e_name2, :app_e_number2, :app_e_notes2)";
				$db = getConnection();
				$stmt = $db->prepare($sql); 

				$stmt->bindParam(':age', $personal->age);
				$stmt->bindParam(':sname', $personal->sname);
				$stmt->bindParam(':fname', $personal->fname);
				$stmt->bindParam(':mname', $personal->mname);
				$stmt->bindParam(':suffix', $personal->suffix);
				$stmt->bindParam(':nname', $personal->nname);

				$stmt->bindParam(':chouseno', $personal->chouseno);
				$stmt->bindParam(':cbldngname', $personal->cbldngname);
				$stmt->bindParam(':cstreet', $personal->cstreet);
				$stmt->bindParam(':csubd', $personal->csubd);
				$stmt->bindParam(':cbrngy', $personal->cbrngy);
				$stmt->bindParam(':ccity', $personal->ccity);	
				$stmt->bindParam(':cprov', $personal->cprov);
				$stmt->bindParam(':czipcode', $personal->czipcode);

				$stmt->bindParam(':phouseno', $personal->phouseno);
				$stmt->bindParam(':pbldngname', $personal->pbldngname);
				$stmt->bindParam(':pstreet', $personal->pstreet);
				$stmt->bindParam(':psubd', $personal->psubd);
				$stmt->bindParam(':pbrngy', $personal->pbrngy);
				$stmt->bindParam(':pcity', $personal->pcity);
				$stmt->bindParam(':pprov', $personal->pprov);
				$stmt->bindParam(':pzipcode', $personal->pzipcode);
				
				$stmt->bindParam(':email', $personal->email);
				$stmt->bindParam(':dob', $personal->dob);
				$stmt->bindParam(':pob', $personal->pob);
				$stmt->bindParam(':dlicense', $personal->dlicense);
				$stmt->bindParam(':sssno', $personal->sssno);
				$stmt->bindParam(':tinno', $personal->tinno);
				$stmt->bindParam(':hdmfno', $personal->hdmfno);
				$stmt->bindParam(':phealth', $personal->phealth);				
				$stmt->bindParam(':religion', $personal->religion);
				$stmt->bindParam(':nationality', $personal->nationality);

				$stmt->bindParam(':status', $personal->status);
				$stmt->bindParam(':sex', $personal->sex);
				$stmt->bindParam(':handphone', $personal->handphone);
				$stmt->bindParam(':trxno', $trxno);
				$stmt->bindParam(':dateToday', $dateToday);
				$stmt->bindParam(':height', $personal->height);
				$stmt->bindParam(':weight', $personal->eight);
				$stmt->bindParam(':btype', $personal->btype);

				$stmt->bindParam(':app_e_name', $personal->app_e_name);
				$stmt->bindParam(':app_e_number', $personal->app_e_number);
				$stmt->bindParam(':app_e_notes', $personal->app_e_notes);
				$stmt->bindParam(':app_e_name2', $personal->app_e_name2);
				$stmt->bindParam(':app_e_number2', $personal->app_e_number2);
				$stmt->bindParam(':app_e_notes2', $personal->app_e_notes2);

				$stmt->execute();			

			
			$sql = "SELECT applicant_id FROM app_personal_data WHERE trx_no = '" . $trxno . "'";
			$db = null;
			$db = getConnection();
			$stmt = $db->query($sql); 
			
			$row = $stmt->fetch();
			$appID = $row['applicant_id'];
			$img = str_replace('data:image/png;base64,', '', $img);
			$img = str_replace(' ', '+', $img);
			$data = base64_decode($img);
			$file = $dir . $appID . '.png';
			$success = file_put_contents($file, $data);

			foreach($family AS $fam){
				$dep = "N";
				if($fam->dependent){
					$dep = "Y";
				}
				//if($famLength >= 0){
					$sql = "INSERT INTO app_fam_member(
						app_fam_name, 
						app_fam_bday, 
						app_fam_age, 
						app_relation_to, 
						app_fam_add, 
						app_fam_occupation, 
						app_contact_no, 
						app_dependent,
						applicant_id) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?)";
					$db = getConnection();
					$stmt = $db->prepare($sql);
					$stmt->execute(array(
						(string)$fam->name,
						(string)$fam->bday,
						(string)$fam->age,
						(string)$fam->relationship,
						(string)$fam->address,
						(string)$fam->occ,
						(string)$fam->phone,
						(string)$dep,
						(string)$appID
					));
				//}	
				//else{
				//}
					
				$db = null;
			}
				

			foreach($education as $educ){
				//if($educLength >= 0){
					$sql = "INSERT INTO app_edu_background(app_edu_level, app_edu_name, app_year_started, app_year_ended, app_course, app_grad_year, applicant_id) VALUES(?, ?, ?, ?, ?, ?, ?)";
					$db = null;
					$db = getConnection();
					$stmt = $db->prepare($sql);
					$stmt->execute(array(
						(string)$educ->level,
						(string)$educ->name,
						(string)$educ->tyear,
						(string)$educ->fyear,
						(string)$educ->gyear,
						(string)$educ->course,
						(string)$appID
					));
				//}else{					
				//}
			}
			
			foreach ($scholar as $scho) {
				//if($schoLength >= 0){
					$sql = "INSERT INTO app_awards(app_awards_des, app_year, applicant_id) VALUES(?, ?, ?)";
					$db = null;
					$db = getConnection();
					$stmt = $db->prepare($sql);
					$stmt->execute(array(
						(string)$scho->scholarname,
						(string)$scho->scholaryear,
						(string)$appID
					));
				//}else{
				//}
			}

			foreach($license as $lic){
				//if($liceLength >= 0){
					$sql = "INSERT INTO app_license_exam(app_exam_des, app_rating, app_exam_date, app_exam_place, applicant_id) VALUES(?, ?, ?, ?, ?)";
					$db = null;
					$db = getConnection();
					$stmt = $db->prepare($sql);
					$stmt->execute(array(
						(string)$lic->name,
						(string)$lic->rating,
						(string)$lic->date,
						(string)$lic->place,
						(string)$appID
					));
				//}else{
				//}
			}

			foreach($workingexp as $work){
				//if($workLength >= 0){
					$sql = "INSERT INTO app_work_exp(app_emp_name, app_last_post, app_employ_f, app_employ_t, app_salary, app_responsibility, applicant_id) VALUES(?, ?, ?, ?, ?, ?, ?)";
					$db = null;
					$db = getConnection();
					$stmt = $db->prepare($sql);
					$stmt->execute(array(
						(string)$work->name,
						(string)$work->position,
						(string)$work->fdate,
						(string)$work->tdate,
						(string)$work->salary,
						(string)$work->responsibility,
						(string)$appID
					));
				//}else{					
				//}
			}

			foreach($trainings as $train){
				//if($trainLength >= 0){
					$sql = "INSERT INTO app_training(app_title, app_conducted_by, app_date, app_where, applicant_id) VALUES(?, ?, ?, ?, ?)";
					$db = null;
					$db = getConnection();
					$stmt = $db->prepare($sql);
					$stmt->execute(array(
						(string)$train->title,
						(string)$train->conduct,
						(string)$train->date,
						(string)$train->held,
						(string)$appID
					));
				//}else{
				//}
			}

			$sql = "INSERT INTO app_other_detail(app_languages_a, app_hobbies_a, app_strength_a, app_weakness_a, app_comp_sep, app_comp_sep_dtl, 
					app_drive_year, app_drive_accident, app_drive_accident_dtl, applicant_id) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array(
					(string)$other->dialect,
					(string)$other->hobbies,
					(string)$other->strength,
					(string)$other->weakness,
					(string)$other->comp,
					(string)$other->Ycomp,
					(string)$other->yrDriving,
					(string)$other->vAcc,
					(string)$other->yVAcc,
					(string)$appID
				));
				$stmt->execute();

			$name = $personal->fname . " " . $personal->mname . " " . $personal->sname;
				
			$sql = "INSERT INTO app_requirement(app_no, app_name, tor, Diploma, nbi, cedula, police, barangay, sss_contribution, e1, tin, pag_ibig, philhealth, pic_2x2, pic_1x1, coe, form_2316, nso_birth_cert, depend_bcert, m_contract) 
				VALUES('" . $appID . "', '" . $name . "', '" . $rqmts[0]->req . "', '" . $rqmts[1]->req . "', '" . $rqmts[2]->req . "', '" . $rqmts[3]->req . "', '" . $rqmts[4]->req . "', '" . $rqmts[5]->req . "', '" . $rqmts[6]->req . "',
					'" . $rqmts[7]->req . "', '" . $rqmts[8]->req . "', '" . $rqmts[9]->req . "','" . $rqmts[10]->req . "', '" . $rqmts[11]->req . "', '" . $rqmts[12]->req . "',
					'" . $rqmts[13]->req . "', '" . $rqmts[14]->req . "', '" . $rqmts[15]->req . "','" . $rqmts[16]->req . "', '" . $rqmts[17]->req . "')";
				$db = null;
				$db = getConnection();
				$stmt = $db->query($sql);

				$data = "You have successfuly filled up the application form " . $name . "<br/>Applicant ID: " . $appID;
			} catch(PDOException $e) {
				$data = "Error: " . $e;
			}
	}
	echo json_encode($data); 
}

function getPersonalInfo(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$idnum = $data['empID'];

	$sql = "SELECT * FROM personal_record WHERE emp_code ='" . $idnum . "'";
	try {
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while ( $row = $stmt->fetch()) {
			array_filter($row);
		    $data[] = $row;
		}
		
	} catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode($data);


}

function getFamilyMembers(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$idnum = $data['empID'];

	$sql = "SELECT * FROM family_member WHERE emp_code ='" . $idnum . "'";
	
	try {
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while ( $row = $stmt->fetch()) {
			array_filter($row);
			if($row['mem_dependent'] == 'Y'){
				$row['mem_dependent'] = true;
			}else{
				$row['mem_dependent'] = false;
			}
		    $data[] = $row;
		}
		
		
	} catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode($data);

}

function getEmpHistory(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$idnum = $data['empID'];

	$sql = "SELECT * FROM employment_history WHERE emp_code ='" . $idnum . "'";
	
	try {
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while ( $row = $stmt->fetch()) {
			array_filter($row);
		    $data[] = $row;
		}
		
		
	} catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode($data);

}

function getEmpAward(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$idnum = $data['empID'];

	$sql = "SELECT * FROM employee_award WHERE emp_code ='" . $idnum . "' ORDER BY date_given DESC";
	
	try {
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while ( $row = $stmt->fetch()) {
			array_filter($row);
		    $data[] = $row;
		}
		
		
	} catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode($data);

}

function getEmpDisciplinary(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$idnum = $data['empID'];

	$sql = "SELECT * FROM employee_disciplinary WHERE emp_code ='" . $idnum . "' ORDER BY date_given DESC";
	
	try {
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while ( $row = $stmt->fetch()) {
			array_filter($row);
		    $data[] = $row;
		}
		
	} catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode($data);

}



function getEducationalAttainment(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$idnum = $data['empID'];

	$sql = "SELECT * FROM education_attain WHERE emp_code ='" . $idnum . "'";
	
	try {
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while ( $row = $stmt->fetch()) {
			array_filter($row);
		    $data[] = $row;
		}
		
		
	} catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode($data);

}

function getCertAttainment(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$idnum = $data['empID'];

	$sql = "SELECT * FROM certificate_attain WHERE emp_code ='" . $idnum . "'";
	
	try {
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while ( $row = $stmt->fetch()) {
			array_filter($row);
		    $data[] = $row;
		}
		
		
	} catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode($data);

}



function getEmpRecord(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$idnum = $data['empID'];

	//$sql = "SELECT *, (SELECT emp_email FROM Employee_list WHERE emp_code = employee_record.emp_code) AS emp_email FROM employee_record WHERE emp_code ='" . $idnum . "'";
	//$sql = "SELECT a.*, b.* FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND a.emp_code = '" . $idnum . "'";
	/*$sql = "SELECT a.id, a.company_code, a.dept_code, a.div_code, a.sect_code, a.hired_date,
			a.anniv_date, a.resign_date, a.position, a.tax_id, a.sss_number, a.pagibig_number, 
			a.Ph_number, a.Bank_account_no, a.comp_type, a.solo_exp_date, a.emp_name, a.datasource, 
			a.emp_status, a.emp_code, a.emp_lname, a.emp_fname, a.emp_mi, (SELECT d_name FROM department_list WHERE id = a.dept_code) AS dept_des,
			(SELECT di_name FROM division_list WHERE id = a.div_code) AS div_des, (SELECT sect_name FROM section_list WHERE id = a.sect_code) AS sect_des,
			(SELECT Post_title FROM position_list WHERE id = a.position) AS post_des, b.*, 'asd' as div_des FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND a.emp_code = '" . $idnum . "''";*/
	$sql = "SELECT a.*, b.*, (SELECT d_name FROM department_list WHERE id = a.dept_code) AS dept_des,
			(SELECT di_name FROM division_list WHERE id = a.div_code) AS div_des, (SELECT sect_name FROM section_list WHERE id = a.sect_code) AS sect_des,
			(SELECT Post_title FROM position_list WHERE id = a.position) AS post_des, b.* FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND a.emp_code = '" . $idnum . "'";

	try {
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql); 
		$stmt->execute();
		while ( $row = $stmt->fetch()) {
			array_filter($row);
		    $data[] = $row;
		}
	} catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode($data);
}


function getOT() {

	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$idnum = $data['empID'];
	$status = $data['status'];
	if($status == 'X'){
		$sql = "SELECT distinct ot_hdr_id FROM ot_details where (ot_emp_code='". $idnum . "' or ot_crt_id='" . $idnum . "') and ot_status IN 
		('X', 'S') and ot_hdr_id is not null ORDER BY ot_hdr_id DESC";
	}else{
		$sql = "SELECT distinct ot_hdr_id FROM ot_details where (ot_emp_code='". $idnum . "' or ot_crt_id='" . $idnum . "') and ot_status = '" . $status . "' 
		and ot_hdr_id is not null ORDER BY ot_hdr_id DESC";
	}
	try {
		$details = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while ( $row = $stmt->fetch()) {
			//array_filter($row);
			$headerID = $row['ot_hdr_id'];
			$sql2 = "SELECT * FROM ot_header where id=" . $headerID;
			try{
				$db = getConnection();
				$stmt2 = $db->query($sql2);  
				$stmt2->execute();
				$row2 = $stmt2->fetch();

			    $details[] = array('dateCreated' => $row2['ot_crt_date'], 'createdBy' => $row2['ot_crt_name'], 'createdByID' => $row2['ot_crt_id'], 
			    	'status' => $row2['ot_hdr_status'], 'headerID' => $row2['id']);

			}catch(PDOException $e) {
				echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
			}
			
		}
		
	} catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}
	echo json_encode($details);

}

function getOB() {

	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$idnum = $data['empID'];
	$status = $data['status'];

	$sql = "SELECT distinct ob_hdr_id FROM ob_details where (ob_emp_code='". $idnum . "' or ob_crt_id = '" . $idnum . "') and ob_status IN 
	(" . $status . ") order by ob_hdr_id DESC";

	try {
		$details = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while ( $row = $stmt->fetch()) {
			$headerID = $row['ob_hdr_id'];
			$sql2 = "SELECT * FROM ob_header where id=" . $headerID . " ORDER by id DESC";
				$db = getConnection();
				$stmt2 = $db->query($sql2);  
				$stmt2->execute();
				$row2 = $stmt2->fetch();

			    $details[] = array('dateCreated' => $row2['ob_crt_date'], 'createdBy' => $row2['ob_crt_name'], 'createdByID' => $row2['ob_crt_id'], 
			    	'status' => $row2['ob_hdr_status'], 'headerID' => $row2['id'], 'refno' => $row2['ob_ref_no_b']);

		}
		
	} catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}
	echo json_encode($details);
}

function updateOB(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$hid = $data['id'];
	$status = $data['status'];	

	$sql = "UPDATE ob_header SET ob_hdr_status = '" . $status . "' WHERE id = " . $hid;	

	try{

		$db = getConnection();
		$stmt = $db->prepare($sql);  
		$stmt->execute();

		$sql2 = "UPDATE ob_details SET ob_status = '" . $status . "' WHERE ob_hdr_id = " . $hid;
		try{
			$stmt = $db->prepare($sql2);  
			$stmt->execute();
			$msg = 'You have successfuly submitted your application form!';

		}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
		}
	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}
	echo json_encode(utf8ize($msg));
}

function dispOT(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$hid = $data['hid'];

	$sql = "SELECT * FROM ot_details where ot_hdr_id = " . $hid;

	try{
		$details = array();
		$db = getConnection();
		$stmt = $db->prepare($sql);  
		$stmt->execute();
		while ( $row = $stmt->fetch()) {
			$details[] = array('id' => $row['ot_id'], 'empcode' => $row['ot_emp_code'], 'empname' => $row['ot_emp_name'], 'fdate' => $row['ot_fdate'], 
				'ftime' => $row['ot_ftime'], 'tdate' => $row['ot_tdate'], 'ttime' => $row['ot_ttime'], 'purpose' => $row['ot_purpose'], 
				'status' => $row['ot_status'], 'remarks' => $row['ot_remarks']);
		}
	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode($details);
}

function updateOT(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$hid = $data['id'];
	$status = $data['status'];	

	$sql = "UPDATE ot_header SET ot_hdr_status = '" . $status . "' WHERE id = " . $hid;	

	try{

		$db = getConnection();
		$stmt = $db->prepare($sql);  
		$stmt->execute();

		$sql2 = "UPDATE ot_details SET ot_status = '" . $status . "' WHERE ot_hdr_id = " . $hid;
		try{
			$stmt = $db->prepare($sql2);  
			$stmt->execute();
			$msg = 'You have successfuly submitted your application form!';

		}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
		}
	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}
	echo json_encode(utf8ize($msg));
}

function dispOB(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$hid = $data['hid'];

	$sql = "SELECT * FROM ob_details where ob_hdr_id = " . $hid;

	try{
		$details = array();
		$db = getConnection();
		$stmt = $db->prepare($sql);  
		$stmt->execute();
		while ( $row = $stmt->fetch()) {
			$details[] = array('id' => $row['ob_id'], 'empcode' => $row['ob_emp_code'], 'empname' => $row['ob_emp_name'], 'fdate' => $row['ob_from_date'], 
				'ftime' => $row['ob_from_time'], 'tdate' => $row['ob_to_date'], 'ttime' => $row['ob_to_time'], 'destination' => $row['ob_destination'], 
				'purpose' => $row['ob_purpose'], 'status' => $row['ob_status'], 'remarks' => $row['ob_remarks']);
		}
	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode($details);
}


function getLeave(){

	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$idnum = $data['empID'];
	$status = $data['status'];

	$sql = "SELECT * FROM leave_table WHERE lv_emp_code ='" . $idnum . "' and lv_status = '" . $status . "' ORDER BY lv_id DESC";
	
	try {
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while ( $row = $stmt->fetch()) {
			array_filter($row);
		    $data[] = $row;
		}
		
		
	} catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode($data);
}





function getSuspension(){

	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$emp_creator = $data['emp_creator'];
	$status = $data['status'];

	// $sql = "SELECT * FROM suspension_header WHERE ss_emp_code ='" . $idnum . "' and ss_status = '" . $status . "' ORDER BY ss_id DESC";
	$sql="SELECT * FROM suspension_header WHERE ss_creator_id ='" . $emp_creator . "' and ss_status = '" . $status . "' ORDER BY ss_id DESC";
	try {
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while ( $row = $stmt->fetch()) {
			array_filter($row);
		    $data[] = $row;
		}
		
		
	} catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode(utf8ize($data));
}







function getLeaveBalances(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$idnum = $data['empID'];

	$sql = "SELECT * FROM employee_record WHERE emp_code ='" . $idnum . "'";

	try {
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while ( $row = $stmt->fetch()) {
			array_filter($row);
		    $data[] = $row;
		}
		
		
	} catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode($data);

}

function testArray(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");

	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$data2 = $data['arr'];

	foreach ($data2 as $customer) {
		$name = $customer->name;
	  echo json_encode("Insert into " . $name);
	}
}

function addOTApp(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");

	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$data2 = $data['employees'];

	$crt_id = $data['crt_by'];
	$crt_name = $data['crt_name'];
	$crt_date = $data['crt_date'];
	$status = $data['status'];
	$trxno = $crt_id . date("YmdHis");
	$approver = $data['approver'];
	//for Header
	//first Insert the OT_header then SElect ID 
	//create variable ID then Insert in ot_header column in Ot_details

	$sql1 = "INSERT INTO ot_header(ot_crt_id, ot_crt_name, ot_crt_date, ot_trx_no, ot_hdr_status, approver) VALUES(:crt_id, :crt_name, :crt_date, :trxno, :hdrStatus, :approver)";

	

	try{
		$db = getConnection();
		$stmt1 = $db->prepare($sql1); 
		$stmt1->bindParam(':crt_id', $crt_id);
		$stmt1->bindParam(':crt_name', $crt_name);
		$stmt1->bindParam(':crt_date', $crt_date);
		$stmt1->bindParam(':trxno', $trxno);
		$stmt1->bindParam(':hdrStatus', $status);
		$stmt1->bindParam(':approver', $approver);
		
		$stmt1->execute();

		$db = null;

		$sql2 = "SELECT id FROM ot_header WHERE ot_trx_no='". $trxno . "'";

		try{
			$db = getConnection();
			$stmt2 = $db->query($sql2);  
			$stmt2->execute();

			$row = $stmt2->fetch(PDO::FETCH_ASSOC);
			$ot_id = $row['id'];
			$db = null;

		}catch(PDOException $e) {
			echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
		}

		foreach ($data2 as $employee) {
		$emp_code = $employee->empcode;
		$emp_name = $employee->name;
		$fdate = date($employee->fdate);
		$ftime = $employee->ftime;
		$tdate = date($employee->tdate);
		$ttime = $employee->ttime;
		$purpose = $employee->purpose;

	  	$sql3 = "INSERT INTO ot_details(ot_emp_code,ot_emp_name,ot_fdate,ot_ftime,ot_tdate,ot_ttime,ot_purpose,ot_status, ot_hdr_id, ot_crt_id, ot_remarks) 
	  	VALUES(:emp_code, :emp_name, :fdate, :ftime, :tdate, :ttime, :purpose, :status, :ot_id, :crtid, '')";

	  	try{
    	$db = getConnection();
		$stmt3 = $db->prepare($sql3); 

		$stmt3->bindParam(':ot_id', $ot_id);
		$stmt3->bindParam(':emp_code', $emp_code);
		$stmt3->bindParam(':emp_name', $emp_name);
		$stmt3->bindParam(':fdate', $fdate);
		$stmt3->bindParam(':ftime', $ftime);
		$stmt3->bindParam(':tdate', $tdate);
		$stmt3->bindParam(':ttime', $ttime);
		$stmt3->bindParam(':status', $status);
		$stmt3->bindParam(':purpose', $purpose);
		$stmt3->bindParam(':crtid', $crt_id);


		$stmt3->execute();
		//$db = null;
		
	    }catch(PDOException $e) {
			echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
		}
	}



	}catch(PDOException $e) {
			echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}
		
	echo json_encode($data2);

}



function addOBApp(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");

	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$data2 = $data['employees'];

	$crt_id = $data['crt_by'];
	$crt_name = $data['crt_name'];
	$department = $data['department'];
	$crt_date = $data['crt_date'];
	$dept_code = $data['deptcode'];
	$div_code = $data['divcode'];
	$status = $data['status'];
	$approver = $data['approver'];

	$trxno = $crt_id . date("YmdHis");
	//for Header
	//first Insert the OT_header then SElect ID 
	//create variable ID then Insert in ot_header column in Ot_details

	$sql1 = "INSERT INTO ob_header(ob_crt_id, ob_crt_name, ob_crt_date, ob_department, dept_code, div_code, ob_hdr_status, trx_id, approver) 
	VALUES(:crt_id, :crt_name, :crt_date, :department, :deptcode, :divcode, :status, :trx, :approver)";

	

	try{
		$db = getConnection();
		$stmt = $db->prepare($sql1); 
		$stmt->bindParam(':crt_id', $crt_id);
		$stmt->bindParam(':crt_name', $crt_name);
		$stmt->bindParam(':crt_date', $crt_date);
		$stmt->bindParam(':department', $department);
		$stmt->bindParam(':deptcode', $dept_code);
		$stmt->bindParam(':divcode', $div_code);
		$stmt->bindParam(':status', $status);
		$stmt->bindParam(':trx', $trxno);
		$stmt->bindParam(':approver', $approver);
		
		$stmt->execute();

		$db = null;

		$sql2 = "SELECT id FROM ob_header WHERE trx_id = '" . $trxno . "'";

		try{
			$db = getConnection();
			$stmt = $db->query($sql2);  
			$stmt->execute();

			$row = $stmt->fetch(PDO::FETCH_ASSOC);
			$ob_id = $row['id'];
			$db = null;

		}catch(PDOException $e) {
			echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
		}

		foreach ($data2 as $employee) {
			$emp_code = $employee->empcode;
			$emp_name = $employee->name;
			$fdate = date($employee->fdate);
			$ftime = $employee->ftime;
			$tdate = date($employee->tdate);
			$ttime = $employee->ttime;
			$destination = $employee->destination;
			$purpose = $employee->purpose;
		
	  		$sql3 = "INSERT INTO ob_details(ob_emp_code, ob_emp_name, ob_from_date, ob_from_time, ob_to_date, ob_to_time, ob_destination, 
	  			ob_purpose, ob_status, ob_hdr_id, ob_crt_id, ob_remarks) VALUES(:emp_code, :emp_name, :fdate, :ftime, :tdate, :ttime, 
	  			:destination, :purpose, :status, :ob_id, :crtid, '')";

		  	try{
		    	$db = getConnection();
				$stmt = $db->prepare($sql3); 

				$stmt->bindParam(':ob_id', $ob_id);
				$stmt->bindParam(':emp_code', $emp_code);
				$stmt->bindParam(':emp_name', $emp_name);
				$stmt->bindParam(':fdate', $fdate);
				$stmt->bindParam(':ftime', $ftime);
				$stmt->bindParam(':tdate', $tdate);
				$stmt->bindParam(':ttime', $ttime);
				$stmt->bindParam(':destination', $destination);
				$stmt->bindParam(':purpose', $purpose);
				$stmt->bindParam(':status', $status);
				$stmt->bindParam(':crtid', $crt_id);

				$stmt->execute();
			
		    }catch(PDOException $e) {
				echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
			}
	}

	}catch(PDOException $e) {
			echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}
		
	echo json_encode($ob_id);

}

function appCheck(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");

	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$divcode = $data['divcode'];
	$deptcode = $data['deptcode'];


}

// function getNumberOfApprovals(){ 
// 	$app = Slim::getInstance();
// 	$app->response()->header("Content-Type", "application/json");
// 	$post = json_decode($app->request()->getBody());
// 	$data = get_object_vars($post);

// 	$empcode = $data['empcode'];
// 	$rtable = $data['rtable'];
// 	$isHiring = $data['isHiring'];
// 	$rno = $data['rno'];
// 	$position = $data['position'];

// 	/*$empcode = '02-021';
// 	$rtable = 'div_code';
// 	$rno = 21;
// 	$position = 'dvh';*/

// 	$otRedirect = getRedirect($empcode, 'ot');
// 	$cwsRedirect = getRedirect($empcode, 'cws');
// 	$obRedirect = getRedirect($empcode, 'ob');
// 	$loaRedirect = getRedirect($empcode, 'loa');
// 	$susRedirect = getRedirect($empcode, 'sus');
	
// 	$countLeave = 0;
// 	$countSuspension = 0;
// 	$countOT = 0;
// 	$countOB = 0;
// 	$countCWS = 0;
// 	$approvals_profile = 0;
// 	$approvals_evaluation = 0;
// 	$countHiring = 0;

// 	$application_leave = 0;
// 	$application_suspension = 0;
// 	$application_ot = 0;
// 	$application_ob = 0;
// 	$application_cws = 0;
// 	$application_profile = 0;
// 	$application_evaluation = 0;

// 	//LEAVE APPROVALS
// 	//$sql = "SELECT COUNT(*) AS approvals_leave FROM leave_table WHERE lv_status = ? AND approver IN ('" . $empcode . "' " . $loaRedirect. ")";
// 	$sql = "SELECT COUNT(*) AS approvals_leave FROM leave_table WHERE (approver IN ('" . $empcode . "') OR lv_emp_code IN (''" . $loaRedirect . ")) AND lv_status = ?";
// 	$db = null;
// 	$db = getConnection();
// 	$stmt = $db->prepare($sql);
// 	$stmt->execute(array('FA'));
// 	$row = $stmt->fetch();
// 	$countLeave = $row['approvals_leave'];

// 	//SUSPENSION APPROVALS
// 	//$sql = "SELECT COUNT(*) AS approvals_leave FROM leave_table WHERE lv_status = ? AND approver IN ('" . $empcode . "' " . $loaRedirect. ")";
// 	$sql = "SELECT COUNT(*) AS approvals_suspension FROM suspension_header WHERE (approver IN ('" . $empcode . "') OR ss_creator_id IN (''" . $susRedirect . ")) AND ss_status = ?";
// 	$db = null;
// 	$db = getConnection();
// 	$stmt = $db->prepare($sql);
// 	$stmt->execute(array('FA'));
// 	$row = $stmt->fetch();
// 	$countSuspension = $row['approvals_suspension'];

// 	//CWS APPROVALS
// 	//$sql = "SELECT COUNT(*) AS approvals_cws FROM cws_header WHERE cws_status = ? AND approver IN ('" . $empcode . "' " . $cwsRedirect. ")";
// 	$sql = "SELECT COUNT(*) AS approvals_cws FROM cws_header WHERE (approver IN ('" . $empcode . "') OR cws_crt_id IN (''" . $cwsRedirect. ")) AND cws_status = ?";
// 	$db = null;
// 	$db = getConnection();
// 	$stmt = $db->prepare($sql);
// 	$stmt->execute(array('FA'));
// 	$row = $stmt->fetch();
// 	$countCWS = $row['approvals_cws'];

// 	//OT APPROVALS
// 	//$sql = "SELECT COUNT(*) AS approvals_ot FROM ot_header a, ot_details b WHERE a.id = b.ot_hdr_id AND b.ot_status = ? AND a.approver IN ('" . $empcode . "' " . $otRedirect. ")";
// 	$sql = "SELECT COUNT(*) AS approvals_ot FROM ot_header a, ot_details b WHERE a.id = b.ot_hdr_id AND (a.approver IN ('" . $empcode . "') OR a.ot_crt_id IN (''" . $otRedirect. ")) AND b.ot_status = ?";
// 	$db = null;
// 	$db = getConnection();
// 	$stmt = $db->prepare($sql);
// 	$stmt->execute(array('FA'));
// 	$row = $stmt->fetch();
// 	$countOT = $row['approvals_ot'];

// 	//OB APPROVALS
// 	//$sql = "SELECT COUNT(*) AS approvals_ob FROM ob_header a, ob_details b WHERE a.id = b.ob_hdr_id AND b.ob_status = ? AND a.approver IN ('" . $empcode . "' " . $obRedirect. ")";
// 	$sql = "SELECT COUNT(*) AS approvals_ob FROM ob_header a, ob_details b WHERE a.id = b.ob_hdr_id AND (a.approver IN ('" . $empcode . "') OR a.ob_crt_id IN (''" . $obRedirect. ")) AND b.ob_status = ?";
// 	$db = null;
// 	$db = getConnection();
// 	$stmt = $db->prepare($sql);
// 	$stmt->execute(array('FA'));
// 	$row = $stmt->fetch();
// 	$countOB = $row['approvals_ob'];

// 	//OB APPROVALS
// 	//$sql = "SELECT COUNT(*) AS approvals_ob FROM ob_header a, ob_details b WHERE a.id = b.ob_hdr_id AND b.ob_status = ? AND a.approver IN ('" . $empcode . "' " . $obRedirect. ")";
// 	$sql = "SELECT COUNT(*) approvals_hiring FROM app_personal_data a FULL JOIN empsalary_access f ON a.pos_lvl = f.job_level WHERE f.emp_code IN ('" . $empcode . "') AND a.app_status='FA' AND a.applicant_id IS NOT NULL ";
// 	$db = null;
// 	$db = getConnection();
// 	$stmt = $db->prepare($sql);
// 	$stmt->execute(array('FA'));
// 	$row = $stmt->fetch();
// 	$countHiring = $row['approvals_hiring'];


// 	//PR APPROVALS
// 	if($position == 'ch'){
// 		//$sql = "SELECT COUNT(*) AS approvals_pr FROM pr_details WHERE pr_status = ? AND approver IN ('" . $empcode . "' " . $obRedirect. ")";
// 		//$sql = "SELECT COUNT(*) AS approvals_pr FROM pr_details WHERE pr_status = ? or (approver = '" . $empcode . "' and pr_status = 'N')";
// 		$sql = "SELECT COUNT(*) AS approvals_pr FROM pr_details WHERE (pr_dept IN (SELECT dept_id FROM position_list WHERE head_by = ( SELECT id FROM position_list where ch = 'Y' and comp_id = ".$rno.") AND (dh <> 'Y' OR dh is null)) AND pr_status = 'DPR') OR (approver = '" . $empcode . "' and pr_status = 'N')";
// 		$db = null;
// 		$db = getConnection();
// 		$stmt = $db->prepare($sql);
// 		$stmt->execute();
// 		$row = $stmt->fetch();
// 		$countPR = $row['approvals_pr'];
// 	}else if($position == 'dh'){
// 		//$sql = "SELECT COUNT(*) AS approvals_pr FROM pr_details WHERE (pr_status = 'R' AND pr_dept = ".$rno.") or (approver = '" . $empcode . "' and pr_status = 'N')";
// 		if($empcode == '86-010'){
// 			$sql = "SELECT COUNT(*) AS approvals_pr FROM pr_details WHERE (pr_status = 'DPR' AND pr_dept IN (".$rno.", 30, 32) ) or (approver = '" . $empcode . "' and pr_status = 'DPR')";
// 		}elseif($empcode == '95-015'){
// 			$sql = "SELECT COUNT(*) AS approvals_pr FROM pr_details 
// 			WHERE (pr_status = 'DPR' AND pr_dept IN (".$rno.", 23 ) ) or (approver = '" . $empcode . "' and pr_status = 'DPR')";
				
// 		}else{
// 			$sql = "SELECT COUNT(*) AS approvals_pr FROM pr_details WHERE (pr_status = 'DPR' AND pr_dept = ".$rno.") or (approver = '" . $empcode . "' and pr_status = 'DPR')";
// 		}
// 		$db = null;
// 		$db = getConnection();
// 		$stmt = $db->prepare($sql);
// 		$stmt->execute();
// 		$row = $stmt->fetch();
// 		$countPR = $row['approvals_pr'];
// 	}else{
// 		$sql = "SELECT COUNT(*) AS approvals_pr FROM pr_details WHERE pr_status = ? AND approver IN ('" . $empcode . "')";
// 		$db = null;
// 		$db = getConnection();
// 		$stmt = $db->prepare($sql);
// 		$stmt->execute(array('N'));
// 		$row = $stmt->fetch();
// 		$countPR = $row['approvals_pr'];
// 	}
	

// 	//LEAVE APPLICATIONS
// 	$sql = "SELECT COUNT(*) AS application_leave FROM leave_table where lv_status = ? AND lv_emp_code = ?";
// 	$db = null;
// 	$db = getConnection();
// 	$stmt = $db->prepare($sql);
// 	$stmt->execute(array('FA', $empcode));
// 	$row = $stmt->fetch();
// 	$application_leave = $row['application_leave'];

// 	//SUSPENSION APPLICATIONS
// 	$sql = "SELECT COUNT(*) AS application_suspension FROM suspension_header where ss_status = ? AND ss_creator_id = ?";
// 	$db = null;
// 	$db = getConnection();
// 	$stmt = $db->prepare($sql);
// 	$stmt->execute(array('FA', $empcode));
// 	$row = $stmt->fetch();
// 	$application_suspension = $row['application_suspension'];

// 	//OT APPLICATIONS
// 	$sql = "SELECT COUNT(*) AS application_ot FROM ot_details where ot_status = ? AND ot_emp_code = ?";
// 	$db = null;
// 	$db = getConnection();
// 	$stmt = $db->prepare($sql);
// 	$stmt->execute(array('FA', $empcode));
// 	$row = $stmt->fetch();
// 	$application_ot = $row['application_ot'];

// 	//OB APPLICATIONS
// 	$sql = "SELECT COUNT(*) AS application_ob FROM ob_details where ob_status = ? AND ob_emp_code = ?";
// 	$db = null;
// 	$db = getConnection();
// 	$stmt = $db->prepare($sql);
// 	$stmt->execute(array('FA', $empcode));
// 	$row = $stmt->fetch();
// 	$application_ob = $row['application_ob'];

// 	//PR APPLICATIONS
// 	$sql = "SELECT COUNT(*) AS application_pr FROM pr_details where pr_status = ? AND pr_req_id = ?";
// 	$db = null;
// 	$db = getConnection();
// 	$stmt = $db->prepare($sql);
// 	$stmt->execute(array('N', $empcode));
// 	$row = $stmt->fetch();
// 	$application_pr = $row['application_pr'];

// 	//CWS APPLICATIONS
// 	$sql = "SELECT COUNT(*) AS application_cws FROM cws_header where cws_status = ? AND cws_crt_id = ?";
// 	$db = null;
// 	$db = getConnection();
// 	$stmt = $db->prepare($sql);
// 	$stmt->execute(array('FA', $empcode));
// 	$row = $stmt->fetch();
// 	$application_cws = $row['application_cws'];


// 	if($position == 'dh' || $position == 'dvh' || $position == 'ch'){
// 		//APPROVALS PROFILE
// 		$sql = "SELECT COUNT(*) AS application_profile FROM pmes_position_profile a, pmes_position_profile_series b WHERE a.id = b.profile_id AND b.profile_status = ? AND (a.created_by_id = ? OR b.updated_by_id = ?) and a.status = ?";
// 		$db = null;
// 		$db = getConnection();
// 		$stmt = $db->prepare($sql);
// 		$stmt->execute(array('FA', $empcode, $empcode, 'FA'));
// 		$row = $stmt->fetch();
// 		$application_profile = $row['application_profile'];

// 		//APPROVALS EVALUATION
// 		$sql = "SELECT COUNT(*) AS application_evaluation FROM pmes_evaluation WHERE status = ? AND appraiser_id = ?";
// 		$db = null;
// 		$db = getConnection();
// 		$stmt = $db->prepare($sql);
// 		$stmt->execute(array('FA', $empcode, $empcode, 'FA'));
// 		$row = $stmt->fetch();
// 		$application_evaluation = $row['application_evaluation'];

// 		$emps = getMyHeads($rtable, $rno, $empcode);
		
// 		$sql = "SELECT COUNT(*) AS approvals_profile FROM pmes_position_profile WHERE id IN (SELECT DISTINCT profile_id FROM pmes_position_profile_series WHERE assignee = '" . $empcode . "' and profile_status = 'FA') AND status = 'FA'";
// 		$stmt = $db->prepare($sql);  
// 		$stmt->execute();
// 		$row = $stmt->fetch();
// 		$approvals_profile = $row['approvals_profile'];

// 		$sql = "SELECT COUNT(*) AS approvals_evaluation FROM pmes_evaluation WHERE id IN (SELECT DISTINCT evaluation_id FROM pmes_evaluation_series WHERE assignee = '" . $empcode . "' and evaluation_status = 'FA') AND status = 'FA'";
// 		$stmt = $db->prepare($sql);
// 		$stmt->execute();
// 		$row = $stmt->fetch();
// 		$approvals_evaluation = $row['approvals_evaluation'];

// 	}else{
// 		//APPLICATIONS PROFILE
// 		$sql = "SELECT COUNT(*) AS application_profile FROM pmes_position_profile WHERE status = ? AND created_by_id = ?";
// 		$db = null;
// 		$db = getConnection();
// 		$stmt = $db->prepare($sql);
// 		$stmt->execute(array('FA', $empcode));
// 		$row = $stmt->fetch();
// 		$application_profile = $row['application_profile'];

// 		//APPLICATIONS EVALUATION
// 		$sql = "SELECT COUNT(*) AS application_evaluation FROM pmes_evaluation WHERE appraisee_id  = ? AND status = ?";
// 		$db = null;
// 		$db = getConnection();
// 		$stmt = $db->prepare($sql);
// 		$stmt->execute(array($empcode, 'X'));
// 		$row = $stmt->fetch();
// 		$application_evaluation = $row['application_evaluation'];
// 	}

// 	$totalCountApproval = $countLeave + $countSuspension + $countOT + $countOB + $countHiring + $countCWS + $approvals_profile + $approvals_evaluation + $countPR;
// 	$totalCountApplication = $application_leave + $application_suspension + $application_ot + $application_ob + $application_cws + $application_profile + $application_evaluation + $application_pr;
// 	$data[] = array(
// 				'countLeave'=>$countLeave,
// 				'countSuspension'=>$countSuspension,
// 				'countOT' => $countOT, 
// 				'countOB' => $countOB,
// 				'countHiring' => $countHiring,
// 				'countPR' => $countPR, 
// 				'countCWS' => $countCWS,
// 				'countProfile' => $approvals_profile,
// 				'countEval' => $approvals_evaluation,
// 				'totalApproval' => $totalCountApproval,
// 				'countAppLeave' => $application_leave, 
// 				'countAppSuspension' => $application_suspension, 
// 				'countAppOT' => $application_ot, 
// 				'countAppOB' => $application_ob,
// 				'countAppPR' => $application_pr,
// 				'countAppCWS' => $application_cws,
// 				'countAppProfile' => $application_profile,
// 				'countAppEval' => $application_evaluation,
// 				'totalApplication' => $totalCountApplication
// 			);

// 	echo json_encode($data);
// }


function getNumberOfApprovals_old(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");

	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$empcode = $data['empcode'];
	$rtable = $data['rtable'];
	$rno = $data['rno'];
	$position = $data['position'];
	
	/*$empcode = '15-029';
	$rtable = 'sect_code';
	$rno = 74;
	$position = 'sh';*/
	$myemplys = "";
	$myemplys2 = "";
	$countOB = 0;
	$countOT = 0;
	$db = getConnection();

	$otRedirect = getRedirect($empcode, 'ot');
	$cwsRedirect = getRedirect($empcode, 'cws');
	$obRedirect = getRedirect($empcode, 'ob');
	$loaRedirect = getRedirect($empcode, 'loa');

	$sql = "SELECT COUNT(*) FROM leave_table where lv_status = 'FA' and approver IN ('" . $empcode . "' " . $loaRedirect. ")";
	//$sql2 = "SELECT COUNT(*) FROM ot_header where ot_hdr_status = 'FA' and approver IN ('" . $empcode . "' " . $redirect. ")";
	$sql2 = "SELECT * FROM ot_header WHERE ot_hdr_status = 'FA' and approver IN('" . $empcode . "' " . $otRedirect. ")";
	$stmt = $db->prepare($sql2);
	$stmt->execute();
	while($row = $stmt->fetch(PDO::FETCH_NUM)){
		$db = null;
		$subSQL = "SELECT COUNT(*) FROM ot_details WHERE ot_status = 'FA' and ot_hdr_id = " . $row[0];
		$db = getConnection();
		$stmt2 = $db->prepare($subSQL);  
		$stmt2->execute();
		
		$row2 = $stmt2->fetch(PDO::FETCH_NUM);
		if($row2[0] != 0){
			$countOT++;
		}
	}
	/*$sql3 = "SELECT COUNT(*) FROM ob_header where ob_hdr_status = 'FA' and approver IN ('" . $empcode . "' " . $redirect. ")";*/
	$sql3 = "SELECT * FROM ob_header WHERE ob_hdr_status = 'FA' and approver IN('" . $empcode . "' " . $obRedirect. ")";
	$stmt = $db->prepare($sql3);
	$stmt->execute();
	while($row = $stmt->fetch(PDO::FETCH_NUM)){
		$db = null;
		$subSQL = "SELECT COUNT(*) FROM ob_details WHERE ob_status = 'FA' and ob_hdr_id = " . $row[0];
		$db = getConnection();
		$stmt2 = $db->prepare($subSQL);  
		$stmt2->execute();
		
		$row2 = $stmt2->fetch(PDO::FETCH_NUM);
		if($row2[0] != 0){
			$countOB++;
		}
	}
		
		$sql8 = "SELECT COUNT(*) FROM cws_header where cws_status = 'FA' and approver IN ('" . $empcode . "' " . $cwsRedirect. ")";

		$sql4 = "SELECT COUNT(*) FROM leave_table where lv_status = 'FA' AND lv_emp_code='" . $empcode . "'";
		$sql5 = "SELECT COUNT(*) FROM ot_details where ot_status = 'FA' AND ot_emp_code='" . $empcode . "'";
		$sql6 = "SELECT COUNT(*) FROM ob_details where ob_status = 'FA' AND ob_emp_code='" . $empcode . "'";
		$sql7 = "SELECT COUNT(*) FROM cws_header where cws_status = 'FA' AND cws_crt_id='" . $empcode . "'";

		//Application in PMES
		

			$data = array();
			try {
				
				
			if($position != 'rnkNfile'){
				$stmt = $db->prepare($sql);  
				$stmt->execute();

				$row = $stmt->fetch(PDO::FETCH_NUM);
				$countLeave = $row[0];

				//$stmt = $db->prepare($sql2);  
				//$stmt->execute();

				//$row = $stmt->fetch(PDO::FETCH_NUM);
				//$countOT = $row[0];

				//$stmt = $db->prepare($sql3);  
				//$stmt->execute();

				//$row = $stmt->fetch(PDO::FETCH_NUM);
				//$countOB = $row[0];

				$stmt = $db->prepare($sql8);  
				$stmt->execute();

				$row = $stmt->fetch(PDO::FETCH_NUM);
				$countCWS = $row[0];
			}
				$stmt = $db->prepare($sql4);  
				$stmt->execute();

				$row = $stmt->fetch(PDO::FETCH_NUM);
				$appLeave = $row[0];

				$stmt = $db->prepare($sql5);  
				$stmt->execute();

				$row = $stmt->fetch(PDO::FETCH_NUM);
				$appOT = $row[0];

				$stmt = $db->prepare($sql6);  
				$stmt->execute();

				$row = $stmt->fetch(PDO::FETCH_NUM);
				$appOB = $row[0];

				$stmt = $db->prepare($sql7);  
				$stmt->execute();

				$row = $stmt->fetch(PDO::FETCH_NUM);
				$appCWS = $row[0];

				

				//pmes approval
				
				$countProfile = 0;
				$countEval = 0;
				$countAppProfile = 0;
				$countAppEval = 0;

				if($position == 'dh' || $position == 'dvh' || $position == 'ch'){
					//$sql9 = "SELECT COUNT(*) AS totalProfile FROM pmes_position_profile WHERE status = 'FA' AND created_by_id = '" . $empcode . "'";
					$sql9 = "SELECT COUNT(*) AS totalProfile FROM pmes_position_profile a, pmes_position_profile_series b WHERE a.id = b.profile_id AND b.profile_status = 'FA' AND (a.created_by_id = '" . $empcode . "' OR b.updated_by_id = '" . $empcode . "') and a.status = 'FA'";
					$sql10 = "SELECT COUNT(*) AS totalEvaluation FROM pmes_evaluation WHERE status = 'FA' AND appraiser_id = '" . $empcode . "'";

					$stmt = $db->prepare($sql9);  
					$stmt->execute();

					$row = $stmt->fetch(PDO::FETCH_NUM);
					$appProfile = $row[0];

					$stmt = $db->prepare($sql10);  
					$stmt->execute();

					$row = $stmt->fetch(PDO::FETCH_NUM);
					$appEval = $row[0];

					$emps = getMyHeads($rtable, $rno, $empcode);
					//$sql = "SELECT COUNT(*) FROM pmes_position_profile WHERE updated_by_id IN (" . $emps  . ") AND status = 'FA'";
					//$sql = "SELECT COUNT(*) FROM pmes_position_profile_series a, pmes_position_profile b WHERE a.profile_id = b.id AND a.profile_status = 'FA' AND b.status = 'FA' AND a.assignee = '" . $empcode . "'";
					$sql = "SELECT COUNT(*) FROM pmes_position_profile WHERE id IN (SELECT DISTINCT profile_id FROM pmes_position_profile_series WHERE assignee = '" . $empcode . "' and profile_status = 'FA') AND status = 'FA'";
					$stmt = $db->prepare($sql);  
					$stmt->execute();
					$row = $stmt->fetch(PDO::FETCH_NUM);
					$countProfile = $row[0];

					//$sql = "SELECT COUNT(*) FROM pmes_evaluation WHERE appraiser_id IN (" . $emps  . ") AND status = 'FA'";
					//$sql = "SELECT COUNT(*) FROM pmes_evaluation_series a, pmes_evaluation b WHERE a.evaluation_id = b.id AND a.evaluation_status = 'FA' AND b.status = 'FA' AND a.assignee = '" . $empcode . "'";
					$sql = "SELECT COUNT(*) FROM pmes_evaluation WHERE id IN (SELECT DISTINCT evaluation_id FROM pmes_evaluation_series WHERE assignee = '" . $empcode . "' and evaluation_status = 'FA') AND status = 'FA'";
					$stmt = $db->prepare($sql);
					$stmt->execute();
					$row = $stmt->fetch(PDO::FETCH_NUM);
					$countEval = $row[0];
				}else{
					$sql9 = "SELECT COUNT(*) AS totalProfile FROM pmes_position_profile WHERE status = 'FA' AND created_by_id = '" . $empcode . "'";
					$sql10 = "SELECT COUNT(*) FROM pmes_evaluation WHERE appraisee_id  = '" . $empcode . "' AND status = 'X'";

					$stmt = $db->prepare($sql9);  
					$stmt->execute();

					$row = $stmt->fetch(PDO::FETCH_NUM);
					$appProfile = $row[0];

					$stmt = $db->prepare($sql10);
					$stmt->execute();

					$row = $stmt->fetch(PDO::FETCH_NUM);
					$appEval = $row[0];

					$stmt = $db->prepare($sql);  
					$stmt->execute();
					$row = $stmt->fetch(PDO::FETCH_NUM);
					$countEval = $row[0];
				}

				if($position != 'rnkNfile'){
					

					$totalCountApproval = $countLeave + $countOT + $countOB + $countCWS + $countProfile + $countEval;

					$totalCountApplication = $appLeave + $appOT + $appOB + $appCWS + $appProfile + $appEval;

					$data[] = array('countLeave' => $countLeave, 'countOT' => $countOT, 'countOB' => $countOB, 'countCWS' => $countCWS, 'countProfile' => $countProfile, 'countEval' => $countEval,
						'totalApproval' => $totalCountApproval, 'countAppLeave' => $appLeave, 'countAppOT' => $appOT, 'countAppOB' => $appOB, 
						'countAppCWS' => $appCWS, 'countAppProfile' => $appProfile, 'countAppEval' => $appEval, 'totalApplication' => $totalCountApplication);
				}else{
					

					$totalCountApplication = $appLeave + $appOT + $appOB + $appCWS + $appEval;

					$data[] = array('countAppLeave' => $appLeave, 'countAppOT' => $appOT, 'countAppOB' => $appOB, 'countAppCWS' => $appCWS, 'countAppProfile' => $appProfile, 'countAppEval' => $appEval,
						'totalApplication' => $totalCountApplication);
				}

			} catch(PDOException $e) {
				echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
			}
	
	echo json_encode($data);


//----------------------------------------------------------------------------------------------------------------------

}
function getLeaveType() {
	$sql = "SELECT * FROM leave_type WHERE  NOT leave_description='UNDERTIME' AND NOT leave_description = 'SUSPENSION'";
	try {
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);
		$stmt->execute();
		while ( $row = $stmt->fetch()) {
			array_filter($row);
		    $data[] = $row;
		}
		$db = null;
	} catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}
	echo json_encode($data);
}

function addLeave() {
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$empcode = $data['empcode'];
	$empname = $data['empname'];
    $cdate = date($data['cdate']);
    $empdiv = $data['empdiv'];
   	$type = $data['type'];
   	$status = $data['status'];
    $dfrom = date($data['fdate']);
    $dto = date($data['tdate']);
    $days = $data['days'];
    $reason = $data['reason'];
    
    $dptcode = $data['deptcode'];
    $divcode = $data['divcode'];

    $approver = $data['approver'];
    $vlCategory = $data['vlCategory'];

    $trxno = $empcode . date("YmdHis");

    $lv_det = $data['brkDays'];
    $dateToday = date("Y-m-d");

    $message = "";

    if($status == "A"){
    	$action = "saved";
    }
    else{
    	$action = "submitted";
    }

    $leaveTypeTable = "";

    if($type == "SL"){
    	$leaveTypeTable = "s_leave";
    }
    else if($type =="VL"){
    	$leaveTypeTable = "v_leave";
    }
    else if($type =="EL"){
    	$leaveTypeTable = "e_leave";
    }
    else if($type =="SPL"){
    	$leaveTypeTable = "solo_leave";
    }
    else if($type =="MOB"){
    	$leaveTypeTable = "ob_gyne_leave";
    }
    else if($type =="VOV"){
    	$leaveTypeTable = "vov_leave";
    }
   $data = array();

 	$sql = "INSERT INTO leave_table(lv_emp_code, lv_emp_name, lv_crt_date, lv_emp_div, lv_type, lv_fdate, lv_tdate, lv_days, lv_reason, lv_status, dept_code, div_code, lv_trx_no, lv_remarks, approver, is_planned) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";

    try{
    	$db = getConnection();
		$stmt = $db->prepare($sql); 


		if($stmt->execute(array($empcode, $empname, $dateToday, $empdiv, $type, $dfrom, $dto, (float)$days, $reason, $status, (int)$dptcode, (int)$divcode, $trxno, '', $approver, $vlCategory))){

			$sql3 = "SELECT lv_id FROM leave_table WHERE lv_trx_no = ?";

			$stmt = $db->prepare($sql3);  
			$stmt->execute(array($trxno));
			$row = $stmt->fetch();
			$lv_id = $row['lv_id'];

			foreach ($lv_det as $det) {
				$lv_date = date($det->thisDate);
				$lv_day = $det->thisDay;
				$lv_count = $det->dayType;
				$lv_pay = $det->pay;

				$sql4 = "INSERT INTO leave_details(lv_date, lv_day, lv_count, lv_hdr_id, lv_pay) VALUES(?, ?, ?, ?, ?)";	
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql4);
				$stmt->execute(array($lv_date, $lv_day, (float)$lv_count, (int)$lv_id, $lv_pay));

			}
			$data['message'] = "You have successfuly " . $action . " your Leave Application!";
			$data['leave_id'] = $lv_id;
		}else{
			$data['message'] = "Error: Failed to submit your Leave Application (Please check your fields)";
		}
    }catch(PDOException $e) {
		$data['message'] = 'Something went wrong, Error: '. $e->getMessage(); 
	}
	echo json_encode($data);
}

function UpdateLeave(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$leaveID = $data['leaveID'];
	$dateFrom = $data['dateFrom'];
	$dateTo = $data['dateTo'];
	$days = $data['days'];
	$status = $data['status'];
	$reason = $data['reason'];

	$sql = "UPDATE leave_table SET lv_fdate = ?, lv_tdate = ?, lv_days = ?, lv_status = ?, lv_reason = ? WHERE lv_id = ?";
	try{
		$data = array();
		$db = getConnection();
		$stmt = $db->prepare($sql);  
		$stmt->execute(array($dateFrom, $dateTo, floatval($days), $status, $reason, $leaveID));

		$stmt->execute();

		echo json_encode("Leave Application Successfuly Updated!");

	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode($leaveID);
}


function UpdateSuspension(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$suspensionID = $data['suspensionID'];
	$dateFrom = $data['dateFrom'];
	$dateTo = $data['dateTo'];
	$days = $data['days'];
	$status = $data['status'];
	$reason = $data['reason'];


	$emp = hrisToPayrollID($suspensionID);

	$sql = "UPDATE suspension_header SET ss_fdate = ?, ss_tdate = ?, ss_days = ?, ss_status = ?, ss_reason = ? WHERE ss_id = ?";
	try{
		$data = array();
		$db = getConnection();
		$stmt = $db->prepare($sql);  
		$stmt->execute(array(convertDate($dateFrom), convertDate($dateTo), floatval($days), $status, $reason, $emp));

		$stmt->execute();

		echo json_encode("Suspension Application Successfuly Updated!");

	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode($suspensionID);
}




function LeaveDaysBrkdwn(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$hdrID = $data['hdrID'];

	$sql = "SELECT * FROM leave_details WHERE lv_hdr_id =" . $hdrID;

	try{
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while ( $row = $stmt->fetch()) {
			array_filter($row);
		    $data[] = $row;
		}
	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}
	echo json_encode($data);
}

// function getWorkSchedLeave(){
// 	$app = Slim::getInstance();   
// 	$app->response()->header("Content-Type", "application/json");
// 	$post = json_decode($app->request()->getBody());
// 	$data = get_object_vars($post);

// 	//$schedID = $data['schedID'];
// 	$start = convertDate($data['start']);
// 	$end = convertDate($data['end']);
// 	$userID2 = $data['userID2'];
// 	$sql="SELECT COUNT(*) AS total FROM cws_header a INNER JOIN cws_details b on a.id = b.cws_header_id WHERE a.cws_crt_id = ? AND b.cws_date BETWEEN ? AND ?";
// 			$db = getConnection();
// 			$stmt = $db->prepare($sql);  
// 			$stmt->execute(array($userID2, $start, $end));
// 			$row = $stmt->fetch();
// 			$total = $row['total'];

// 	try{
// 		$data = array();

		
// 		if($total == 0){
// 			$db = null;
// 			$db = getConnection();
// 			// look for specific sched

// 			$sql = "SELECT (CONVERT(TIME(0),day_in) )AS time_in , (CONVERT(TIME(0),day_out) ) AS time_out, day_type AS sched_type, day_code, schedule_code AS sched_grp_id FROM group_schedule_dtl WHERE emp_code = ?
// 					ORDER BY CASE
// 			 		WHEN day_code = 'Sunday' THEN 1
// 			 		WHEN day_code = 'Monday' THEN 2
// 			 		WHEN day_code = 'Tuesday' THEN 3
// 			 		WHEN day_code = 'Wednesday' THEN 4
// 			 		WHEN day_code = 'Thursday' THEN 5
// 			 		WHEN day_code = 'Friday' THEN 6
// 			 		WHEN day_code = 'Saturday' THEN 7 END ASC
// 					";

// 			//
// 			$stmt = $db->prepare($sql);  
// 			$stmt->execute(array($userID2));
// 			$gotSched = false;
// 			while ( $row = $stmt->fetch()) {
// 				$gotSched = true;
// 				array_filter($row);
// 			    $data[] = $row;
// 			}
// 			if (!$gotSched) {
// 				$sql = "SELECT (CONVERT(TIME(0),day_in) )AS time_in , (CONVERT(TIME(0),day_out) ) AS time_out, day_type AS sched_type, day_code, group_code AS sched_grp_id FROM group_schedule_hdr 
// 						LEFT OUTER JOIN comp201 ON group_schedule_hdr.group_code = comp201.schedule_code WHERE comp201.emp_code = ?

// 						ORDER BY CASE
// 				 		WHEN day_code = 'Sunday' THEN 1
// 				 		WHEN day_code = 'Monday' THEN 2
// 				 		WHEN day_code = 'Tuesday' THEN 3
// 				 		WHEN day_code = 'Wednesday' THEN 4
// 				 		WHEN day_code = 'Thursday' THEN 5
// 				 		WHEN day_code = 'Friday' THEN 6
// 				 		WHEN day_code = 'Saturday' THEN 7 END ASC
// 						";
				
// 				//$db = getConnection();
// 				$stmt = $db->prepare($sql);  
// 				$stmt->execute(array($userID2));
// 				while ( $row = $stmt->fetch()) {
// 					array_filter($row);
// 				    $data[] = $row;
// 				}
// 			}
// 			$gotSched=false;
// 		}
// 		else{
// 			$sql = "SELECT b.cws_change_in AS time_in, b.cws_change_out AS time_out, b.cws_remarks AS sched_type, b.cws_day AS day_code FROM cws_header a INNER JOIN cws_details b ON a.id = b.cws_header_id WHERE a.cws_crt_id = ? AND b.cws_date BETWEEN ? AND ?";
// 			$db = null;
// 			$db = getConnection();
// 			$stmt = $db->prepare($sql);  
// 			$stmt->execute(array($userID2, $start, $end));
// 			while ( $row = $stmt->fetch()) {
// 				array_filter($row);
// 			    $data[] = $row;
// 			}
// 			// $sql = "SELECT (CONVERT(TIME(0),day_in) )AS time_in , (CONVERT(TIME(0),day_out) ) AS time_out, day_type AS sched_type, day_code, group_code AS sched_grp_id FROM group_schedule_hdr 
// 			// 		LEFT OUTER JOIN comp201 ON group_schedule_hdr.group_code = comp201.schedule_code WHERE comp201.emp_code = ?

// 			// 		ORDER BY CASE
// 			//  		WHEN day_code = 'Sunday' THEN 1
// 			//  		WHEN day_code = 'Monday' THEN 2
// 			//  		WHEN day_code = 'Tuesday' THEN 3
// 			//  		WHEN day_code = 'Wednesday' THEN 4
// 			//  		WHEN day_code = 'Thursday' THEN 5
// 			//  		WHEN day_code = 'Friday' THEN 6
// 			//  		WHEN day_code = 'Saturday' THEN 7 END ASC
// 			// 		";
			
// 			// $db = getConnection();
// 			// $stmt = $db->prepare($sql);  
// 			// $stmt->execute(array($userID2));
// 			// while ( $row = $stmt->fetch()) {
// 			// 	array_filter($row);
// 			//     $data[] = $row;
// 			// }

// 		}		

// 	}catch(PDOException $e) {
// 		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
// 	}
// 	echo json_encode($data);
// }
function getWorkSchedLeave(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	//$schedID = $data['schedID'];
	$start = convertDate($data['start']);
	$end = convertDate($data['end']);
	$userID2 = $data['userID2'];

	try{
		$data = array();

			$db = null;
			$db = getConnection();

			$sql = "SELECT (CONVERT(TIME(0),day_in) )AS time_in , (CONVERT(TIME(0),day_out) ) AS time_out, day_type AS sched_type, day_code, schedule_code AS sched_grp_id FROM group_schedule_dtl WHERE emp_code = ?
					ORDER BY CASE
			 		WHEN day_code = 'Sunday' THEN 1
			 		WHEN day_code = 'Monday' THEN 2
			 		WHEN day_code = 'Tuesday' THEN 3
			 		WHEN day_code = 'Wednesday' THEN 4
			 		WHEN day_code = 'Thursday' THEN 5
			 		WHEN day_code = 'Friday' THEN 6
			 		WHEN day_code = 'Saturday' THEN 7 END ASC
					";

			//
			$stmt = $db->prepare($sql);  
			$stmt->execute(array($userID2));
			$gotSched = false;
			while ( $row = $stmt->fetch()) {
				$gotSched = true;
				array_filter($row);
			    $data[] = $row;
			}
			if (!$gotSched) {
				$sql = "SELECT (CONVERT(TIME(0),day_in) )AS time_in , (CONVERT(TIME(0),day_out) ) AS time_out, day_type AS sched_type, day_code, group_code AS sched_grp_id FROM group_schedule_hdr 
						LEFT OUTER JOIN comp201 ON group_schedule_hdr.group_code = comp201.schedule_code WHERE comp201.emp_code = ?

						ORDER BY CASE
				 		WHEN day_code = 'Sunday' THEN 1
				 		WHEN day_code = 'Monday' THEN 2
				 		WHEN day_code = 'Tuesday' THEN 3
				 		WHEN day_code = 'Wednesday' THEN 4
				 		WHEN day_code = 'Thursday' THEN 5
				 		WHEN day_code = 'Friday' THEN 6
				 		WHEN day_code = 'Saturday' THEN 7 END ASC
						";
				
				$stmt = $db->prepare($sql);  
				$stmt->execute(array($userID2));
				while ( $row = $stmt->fetch()) {
					array_filter($row);
				    $data[] = $row;
				}
			// }
			$gotSched=false;
	
		
		}		

	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}
	echo json_encode($data);
}


// function getWorkSched(){

	
// 	$app = Slim::getInstance();   
// 	$app->response()->header("Content-Type", "application/json");
// 	$post = json_decode($app->request()->getBody());
// 	$data = get_object_vars($post);

// 	//$schedID = $data['schedID'];
// 	$userID = $data['userID'];
	

// 	try{
// 		$data = array();
// 		$sql = "SELECT (CONVERT(TIME(0),day_in) )AS time_in , (CONVERT(TIME(0),day_out) ) AS time_out, day_type AS sched_type, day_code, group_code AS sched_grp_id FROM group_schedule_hdr 
// 				LEFT OUTER JOIN comp201 ON group_schedule_hdr.group_code = comp201.schedule_code WHERE comp201.emp_code = ?

// 				ORDER BY CASE
// 		 		WHEN day_code = 'Sunday' THEN 1
// 		 		WHEN day_code = 'Monday' THEN 2
// 		 		WHEN day_code = 'Tuesday' THEN 3
// 		 		WHEN day_code = 'Wednesday' THEN 4
// 		 		WHEN day_code = 'Thursday' THEN 5
// 		 		WHEN day_code = 'Friday' THEN 6
// 		 		WHEN day_code = 'Saturday' THEN 7 END ASC
// 				";
		

// 		$db = getConnection();
// 		$stmt = $db->prepare($sql);  
// 		$stmt->execute(array($userID));
// 		while ( $row = $stmt->fetch()) {
// 			array_filter($row);
// 		    $data[] = $row;
// 		}

// 	}catch(PDOException $e) {
// 		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
// 	}
// 	echo json_encode($data);
// }

function getWorkSched(){

	
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	//$schedID = $data['schedID'];
	$userID = $data['userID'];


	try{
		$data = array();
		$sql = "SELECT day_in as time_in , day_out as time_out, day_type as sched_type, * FROM group_schedule_dtl WHERE emp_code = ?";

		$db = getConnection();
		$stmt = $db->prepare($sql);  
		$stmt->execute(array($userID));
		while ( $row = $stmt->fetch()) {
			
			array_filter($row);
		    $data[] = $row;
		}

	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}
	echo json_encode($data);
}





function getCWS(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$empid = $data['empID'];
	$status = $data['status'];

	$sql = "SELECT * FROM cws_header where cws_crt_id = '" . $empid . "' and cws_status = '" . $status . "'order by id DESC";

	try{
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while ( $row = $stmt->fetch()) {
			array_filter($row);
		    $data[] = $row;
		}
	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}
	echo json_encode($data);
}

function getCWSDetails(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$id = $data['id'];

	$sql = "SELECT * FROM cws_header where id = " . $id;

	try{
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		$row = $stmt->fetch();


		$cid = $row['cws_crt_id'];
		$cdate= $row['cws_crt_date'];
		$cname = $row['cws_crt_name'];
		$cdate = $row['cws_crt_date'];
		$cstatus = $row['cws_status'];
		$effFrom = $row['cws_eff_from'];
		$effTo = $row['cws_eff_to'];
		$reason = $row['cws_reason'];
		$remarks = $row['cws_remarks'];
		$crefno = $row['cws_ref_no_b'];
		$cws_block = $row['cws_block'];

		$sql2 = "SELECT * FROM cws_details where cws_header_id = " . $id;
		try{
			$stmt = $db->query($sql2);  
			$stmt->execute();
			while ( $row = $stmt->fetch()) {
				array_filter($row);
			    $details[] = $row;
			}

		}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
		}
		
		$data[] = array('id' => $id,'cid' => $cid, 'cname' => $cname, 'cdate' => $cdate, 'cstatus' => $cstatus, 'effFrom' => $effFrom, 
			'effTo' => $effTo, 'details' => $details, 'reason' => $reason, 'remarks' => $remarks, 'refno' => $crefno, 'cws_block' =>$cws_block, 'cws_crt_date' => $cdate);

	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}
	echo json_encode($data);
}

function checkCWSForDate(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$empId = $data['empId'];
	$checkDate = $data['checkDate'];

	$sql = "SELECT COUNT(*) AS cws_count FROM cws_header a 
			INNER JOIN cws_details b ON a.id = b.cws_header_id 
			WHERE a.cws_crt_id = ? 
			AND a.cws_status = 'X' 
			AND b.cws_date = ?";

	try{
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($empId, $checkDate));
		$row = $stmt->fetch(PDO::FETCH_ASSOC);
		
		$result = array(
			'hasCWS' => ($row['cws_count'] > 0),
			'count' => $row['cws_count']
		);
		
	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
		return;
	}
	echo json_encode($result);
}



function addCWSApp(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$crt_id = $data['crt_id'];
	$crt_name = $data['crt_name'];
	$crt_date = date($data['crt_date']);
	$status = $data['status'];
	$effFrom = $data['cfrom'];
	$effTo = $data['cto'];
	$details = $data['details'];
	$deptcode = $data['deptcode'];
	$divcode = $data['divcode'];
	$reason = $data['reason'];
	$approver = $data['approver'];

	$trxno = $crt_id . date("YmdHis");
	$dateToday = date("Y-m-d");
	$sql = "INSERT INTO cws_header(cws_crt_id, cws_crt_name, cws_crt_date, cws_status, cws_eff_from, cws_eff_to, cws_trx_no, dept_code, div_code, 
		cws_reason, cws_remarks, approver) VALUES(:crt_id,:crt_name,:crt_date,:hdrStatus,:efrom, :eto ,:trxno, :deptcode, :divcode, :reason, '', :approver)";
	try{
		$db = getConnection();
		$stmt = $db->prepare($sql); 
		$stmt->bindParam(':crt_id', $crt_id);
		$stmt->bindParam(':crt_name', $crt_name);
		$stmt->bindParam(':crt_date', $crt_date);
		$stmt->bindParam(':hdrStatus', $status);
		$stmt->bindParam(':efrom', $effFrom);
		$stmt->bindParam(':eto', $effTo);
		$stmt->bindParam(':trxno', $trxno);
		$stmt->bindParam(':deptcode', $deptcode);
		$stmt->bindParam(':divcode', $divcode);
		$stmt->bindParam(':reason', $reason);
		$stmt->bindParam(':approver', $approver);
		$stmt->execute();
		$sql2 = "SELECT * FROM cws_header WHERE cws_trx_no='" . $trxno . "'";
		try{
			$db = getConnection();
			$stmt = $db->query($sql2);  
			$stmt->execute();
			$row = $stmt->fetch(PDO::FETCH_ASSOC);
			$cws_id = $row['id'];
			foreach($details as $detail){
				$date = $detail->thisDate;
				$day = $detail->thisDay;
				$off_in = $detail->offTimeIn;
				$off_out = $detail->offTimeOut;
				$change_in = $detail->chTimeIn;
				$change_out = $detail->chTimeOut;
				$remarks = $detail->remarks;

				$sql3 = "INSERT INTO cws_details(cws_date, cws_day, cws_off_in, cws_off_out, cws_change_in, cws_change_out, cws_remarks, cws_header_id) 
				VALUES(:cdate, :cday, :off_in, :off_out, :change_in, :change_out, :remarks, :cws_id)";
				try{
					$db = getConnection();
					$stmt = $db->prepare($sql3); 
					$stmt->bindParam(':cdate', $date);
					$stmt->bindParam(':cday', $day);
					$stmt->bindParam(':off_in', $off_in);
					$stmt->bindParam(':off_out', $off_out);
					$stmt->bindParam(':change_in', $change_in);
					$stmt->bindParam(':change_out', $change_out);
					$stmt->bindParam(':remarks', $remarks);
					$stmt->bindParam(':cws_id', $cws_id);
					$stmt->execute();
					if($status == 'FA'){
						$response = "You have successfuly submitted your CWS Application";
					}else{
						$response = "You have successfuly saved your CWS Application";
					}

					//-----------------------------------------
					
					//-----------------------------------------

				}catch(PDOException $e) {
					echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
				}
			}
		}catch(PDOException $e) {
			echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
		}
	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode(utf8ize($response));
}


function sendEmail(){

	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$approver = $data['approver'];
	$crt_name = $data['crt_name'];
	$subject = $data['subject'];
	$dateToday = date("Y-m-d");
	$remarks = $data['remarks'];
	$emailTo = getUserIDEmail($approver);

	$bcc = "no-reply@aspacphils.com.ph";

	$link = $data['link'];

	if($emailTo = getUserIDEmail($approver)){
		$emailTo = getUserIDEmail($approver);
	}else{
		$emailTo = "no-reply@aspacphils.com.ph";
	}


	$message = "<html><body>";
	$message .= "<table rules='all' style='border-color: #666;' cellpadding='10'>";
	$message .= "<tr style='background: #eee;'><td colspan='2'><strong>" . $subject . "</strong></td></tr>";
	$message .= "<tr><td><strong>Requested by:</strong> </td><td>" . $crt_name . "</td></tr>";
	$message .= "<tr><td><strong>Date Requested:</strong> </td><td>" . $dateToday . "</td></tr>";
	$message .= "<tr><td><strong>Remarks:</strong> </td><td>" . $remarks . "</td></tr>";
	$message .= "<tr><td><strong>Visit:</strong> </td><td><a href='" . $link . "'>" . $link . "</a></td></tr>";
	$message .= "</table>";
	$message .= "</body><br/>This is a system generated email, no need to reply</html>";



	$headers = "From: no-reply@aspacphils.com.ph" . "\r\n";
	$headers .= "Reply-To: ". $emailTo . "\r\n";
	$headers .= "MIME-Version: 1.0\r\n";
	$headers .= "Content-Type: text/html; charset=ISO-8859-1\r\n";
	$headers .= "Bcc: ". $bcc . "\r\n";

	/*if(mail($emailTo, $subject, $message, $headers)){
		$response = "Change of Work Schedule has been notify " . $emailTo;
	}else{
		$response = "Not Sent!!!";
	}*/
	
	try{
		mail($emailTo, $subject, $message, $headers);

	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode("SUccess");
}


/*function sendEmailtoDivHead(){

	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$approver = $data['approver'];
	$crt_name = $data['crt_name'];
	$subject = $data['subject'];
	$dateToday = date("Y-m-d");
	$remarks = $data['remarks'];
	$emailTo = getUserIDEmail($approver);

	$bcc = "hris.aspac@aspacphils.com.ph";

	$link = $data['link'];

	if($emailTo = getUserIDEmail($approver)){
		$emailTo = getUserIDEmail($approver);
	}else{
		$emailTo = "hris.aspac@aspacphils.com.ph";
	}


	$message = "<html><body>";
	$message .= "<table rules='all' style='border-color: #666;' cellpadding='10'>";
	$message .= "<tr style='background: #eee;'><td colspan='2'><strong>" . $subject . "</strong></td></tr>";
	$message .= "<tr><td><strong>Requested by:</strong> </td><td>" . $crt_name . "</td></tr>";
	$message .= "<tr><td><strong>Date Requested:</strong> </td><td>" . $dateToday . "</td></tr>";
	$message .= "<tr><td><strong>Remarks:</strong> </td><td>" . $remarks . "</td></tr>";
	$message .= "<tr><td><strong>Visit:</strong> </td><td><a href='" . $link . "'>" . $link . "</a></td></tr>";
	$message .= "</table>";
	$message .= "</body><br/>This is a system generated email, no need to reply</html>";



	$headers = "From: no-reply@aspacphils.com.ph" . "\r\n";
	$headers .= "Reply-To: ". $emailTo . "\r\n";
	$headers .= "MIME-Version: 1.0\r\n";
	$headers .= "Content-Type: text/html; charset=ISO-8859-1\r\n";
	$headers .= "Bcc: ". $bcc . "\r\n";


	try{
		mail($emailTo, $subject, $message, $headers);

	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode("SUccess");
}
*/


////////////////////APPROVALS////////////////////////////////////////////////////////////////
function getLeaveApprovals(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$rtable = $data['rtable'];
	$rno = $data['rno'];
	$userID = $data['userID'];
	$myemplys = "";
	$data = array();

	$redirect = getRedirect($userID, 'loa');

	//////////////////////////////////////////////////////////////////////
	/*if($rtable == 'div_code' || $rtable == 'dept_code'){
		$myemplys = getEmpOTRetrieve($userID, $rtable, $rno);

		$sql = "SELECT * FROM leave_table WHERE lv_status IN ('FA', 'D', 'X') and lv_emp_code IN (" . $myemplys . ", " . $redirect . ")";
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while ( $row = $stmt->fetch()) {
			array_filter($row);
		    $data[] = $row;
		}
	}

	echo json_encode($data);*/
	//////////////////////////////////////////////////////////////////////

	//$sql = "SELECT * FROM leave_table WHERE lv_status IN ('FA', 'D', 'X') and approver IN ('" . $userID . "'" . $redirect . ") order by lv_id DESC";
	//$sql = "SELECT *, (SELECT TOP 1 leave_description FROM leave_type WHERE leave_code = lv_type) as leave_description FROM leave_table WHERE lv_status IN ('FA', 'D', 'X') and approver IN ('" . $userID . "'" . $redirect . ") ORDER BY lv_id DESC";
	$sql = "SELECT TOP 500 *, (SELECT TOP 1 leave_description FROM leave_type WHERE leave_code = lv_type) as leave_description FROM leave_table WHERE (approver IN ('" . $userID . "') OR lv_emp_code IN (''" . $redirect . ")) AND lv_status IN ('FA', 'D', 'X') ORDER BY lv_id DESC";
			
	$db = getConnection();
	$stmt = $db->query($sql);  
	$stmt->execute();
	while ( $row = $stmt->fetch()) {
		array_filter($row);
		if(!$row['leave_description']){
			$row['leave_description'] = $row['lv_type'];
		}
	    $data[] = $row;
	}
	$db = null;
	echo json_encode($data);
}

function getLeaveAppDetails(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$leaveid = $data['leaveID'];

	//$sql = "SELECT * FROM leave_table where lv_id = " . $leaveid;
	$sql = "SELECT *, (SELECT TOP 1 leave_description FROM leave_type WHERE leave_code = lv_type) as leave_description FROM leave_table where lv_id = " . $leaveid;
	try {
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while ( $row = $stmt->fetch()) {
			array_filter($row);
			if(!$row['leave_description']){
				$row['leave_description'] = $row['lv_type'];
			}
		    $data[] = $row;
		}
		$db = null;
	} catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}
	echo json_encode($data);

}

function getLeaveAttachments(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$leaveid = $data['leaveID'];

	$sql = "SELECT * FROM leave_attachment WHERE lv_id = ?";
	try {
		$data = array();
		$db = getConnection();
		$stmt = $db->prepare($sql);  
		$stmt->execute(array((int)$leaveid));
		$row = $stmt->fetchAll();
		$data = $row;

		$db = null;
	} catch(PDOException $e) {
		$data['message'] = "Error: " . $e->getMessage(); 
	}
	echo json_encode($data);
}

function getSuspensionAttachments(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$susid = $data['susID'];

	$sql = "SELECT * FROM suspension_attachment WHERE sus_id = ?";
	try {
		$data = array();
		$db = getConnection();
		$stmt = $db->prepare($sql);  
		$stmt->execute(array((int)$susid));
		$row = $stmt->fetchAll();
		$data = $row;

		$db = null;
	} catch(PDOException $e) {
		$data['message'] = "Error: " . $e->getMessage(); 
	}
	echo json_encode($data);
}

// function ApproveApplication(){
// 	$app = Slim::getInstance();   
// 	$app->response()->header("Content-Type", "application/json");
// 	$post = json_decode($app->request()->getBody());
// 	$data = get_object_vars($post);
// 	$leaveid = $data['leaveID'];
// 	$leavedays = $data['leaveDays'];
// 	$leavetype = $data['leaveType'];
// 	$status = $data['status'];
// 	$remarks = $data['remarks'];
// 	$det = $data['det'];
// 	$reason = $data['reason'];
// 	$rqstrID = $data['rqstrID'];
// 	$numDay = 0;
// 	$statusX = 'X';
// 	$Stime = date("H:i:s");
// 	$Sdate = date("Y-m-d");

// 	$dateTime = $Sdate .' '.  $Stime;

// 	$typeLeave = "";

// 	if($leavetype == "SL" || $leavetype == "MOB"){
// 		$column = "s_leave";
// 		$typeLeave = "S";
// 	}
// 	else if($leavetype == "VL" || $leavetype == "SPL" || $leavetype == "TL"){
// 		$column = "v_leave";
// 		$typeLeave = "V";
// 	}
// 	else if($leavetype == "EL" || $leavetype == "VOV"){
// 		$column = "e_leave";
// 		$typeLeave = "E";
// 	}
// 	else if($leavetype == "MAT"){
// 		$column = "mat_leave";
// 		$typeLeave = "M";
// 	}
// 	else if($leavetype == "PAT"){
// 		$column = "pat_leave";
// 		$typeLeave = "P";
// 	}

// 	$userID = $data['userID'];
// 	$userName = $data['userName'];
// 	$dept = substr($data['dept'], 0, 20);

// 	$dateToday = date("Y-m-d");
// 	$loasID = $userID . date("YmdHis");
// 	$aa = "";

// 	$sql = "INSERT INTO loa_series(loa_session_id, loa_approved_by, loa_approved_date, loa_approver_id, loa_approved_dept) 
// 	VALUES('" . $loasID . "', '" . $userName . "', '" . $dateToday . "', '" . $userID . "', '" . $dept . "')";

// 	try{
// 		$db = getConnection();
// 		$stmt = $db->prepare($sql);  
// 		if($stmt->execute()){
		

// 		$sql1 = "SELECT loa_ref_no_b FROM loa_series WHERE loa_session_id = '" . $loasID . "'";

// 			$stmt = $db->prepare($sql1);  
// 			$stmt->execute();
// 			$row = $stmt->fetch();
// 			$lv_ref_no_b = $row['loa_ref_no_b'];

// 			$sql = "UPDATE leave_table SET lv_status = '" . $statusX . "', lv_remarks = '" . $remarks . "', lv_ref_no_b = '" . $lv_ref_no_b . "', approved_date_time = '" . $dateTime . "' WHERE lv_id =" . $leaveid;

// 				$stmt = $db->prepare($sql);  
// 				if($stmt->execute()){
// 						$sql = "SELECT * FROM leave_details WHERE lv_hdr_id = " . $leaveid;
// 						$stmt = $db->prepare($sql);  
// 						$stmt->execute();
// 						$detID = array();
// 						$leaveDetails = array();
// 						while($row = $stmt->fetch()){
// 							$detID[] = array('id' => $row['id']);
// 							$leaveDetails[] = $row;
// 						}
// 					if($status != "C"){
// 					$detIDLenght = sizeof($detID) - 1;
// 					$x = 0;
// 					while ($detIDLenght >= $x) {
						
// 						$id = $detID[$x]['id'];
// 						$lvDate = $leaveDetails[$x]['lv_date'];
// 						$lvNo = $leaveDetails[$x]['lv_count'];
// 						$lvStatus = 'X';

// 						$Dpay =  $det[$x]->pay;
// 						$Dstatus = $det[$x]->status;
// 						$sql = "UPDATE leave_details SET lv_pay = '" . $Dpay . "' , lv_status = '" . $Dstatus . "' WHERE id = " . $id;
// 						$stmt = $db->prepare($sql);  
// 						$stmt->execute();

// 						if($Dstatus == 'X' && $leavetype != "UL"){
// 							$sql = "SELECT lv_count FROM leave_details where id = " . $id;
// 							$stmt = $db->prepare($sql);  
// 							$stmt->execute();
// 							$row = $stmt->fetch();
// 							$numDay = $numDay + $row['lv_count'];

// 							$ecode = $rqstrID;
// 							/*if($ecode[0] == 'S'){
// 								$emp = substr($ecode, 1);
// 								$db2 = getConnectionDTRSH();
// 							}else{
// 								$emp = $ecode;
// 								$db2 = getConnectionDTR();

// 							}*/

// 							if($ecode[0] == 'S'){
// 								$emp = substr($ecode, 1);
// 								$db2 = getConnectionDTRSH();
// 							}else{
// 								$emp = $ecode;
// 								if(idntfyPayroll($emp) == "payroll_cebu"){
// 									$db2 = getConnectionPCebu();
// 								}else{
// 									$db2 = getConnectionDTR();
// 								}
// 							}
// 							/*$selected = idntfyPayroll($ecode);
// 							$db2 = connectPayrollDB($selected);
// 							$emp = $ecode;
// 							if($ecode[0] == 'S' || $ecode[0] == 'A' || $ecode[0] == 'K'){
// 								$emp = substr($ecode, 1);
// 							}*/
// 							$db2 = getPayrollDataSource($ecode);
// 							$emp = hrisToPayrollID($ecode);


// 							$payrollSql = "SELECT COUNT(*) as num FROM emp_applied_leave WHERE emp_code = '" . $emp . "' and leave_date = '" . $lvDate . "'";
							
// 							//$db2 = getConnectionDTR();
// 							// $stmt2 = $db2->prepare($payrollSql); 
// 							// $stmt2->execute();
// 							// $row2 = $stmt2->fetch();
// 							// if($row2['num'] == 0){
// 							// 	$sql = "INSERT INTO emp_applied_leave(emp_code, leave_date, leave_type, leave_remarks, leave_status, with_pay, leave_day_no) 
// 							// 	VALUES(?, ?, ?, ?, ?, ?, ?)";
// 							// 	$stmt3 = $db2->prepare($sql); 
// 							// 	$stmt3->execute(array($emp, $lvDate, $typeLeave, strtoupper($reason), $lvStatus, $Dpay, $lvNo));
// 							// }else{
// 							// 	//UPDATE STATEMENT
// 							// 	$sql = "UPDATE emp_applied_leave SET leave_type = '" . $typeLeave . "', leave_remarks = '" . strtoupper($reason) . "', leave_status = '" . $lvStatus . "', with_pay = '" . $Dpay . "', leave_day_no = '" . $lvNo . "' 
// 							// 	WHERE emp_code = '" . $emp . "' and leave_date = '" . $lvDate . "'";
// 							// 	$stmt3 = $db2->prepare($sql);
// 							// 	$stmt3->execute();

// 							// }
// 							// $db2 = null;

// 						}
// 						$x++;
// 					}
					
// 					if($leavetype != "UL"){

// 						$sql = "SELECT " . $column . " FROM employee_record WHERE emp_code =  '" . $rqstrID . "'";
// 						$stmt = $db->prepare($sql);  
// 						if($stmt->execute()){
// 							$row = $stmt->fetch();
// 							$lvCol = $row[$column];

// 							$tot = $lvCol - $numDay;

// 							$sql = "UPDATE employee_record SET " . $column . " = " . $tot . " WHERE emp_code = '" . $rqstrID . "'";
// 							$stmt = $db->prepare($sql);  
// 							if($stmt->execute()){
// 								if($statusX == 'X'){

// 									$data = "You have successfuly Approved Leave Application!";
// 								}else{
// 									$data = "You have successfuly Disapproved Leave Application!";
// 								}
// 							}else{
// 								$data = "Failed. something error";
// 							}
// 						}
// 					}
// 					}else{
// 						$data = "Leave Application has been cancelled!";
// 					}
// 				}

// 		}		

// 	}catch(PDOException $e) {
// 		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
// 	}
	
// 	echo json_encode($data);

// }

function ApproveApplication(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$leaveid = $data['leaveID'];
	$leavedays = $data['leaveDays'];
	$leavetype = $data['leaveType'];
	$status = $data['status'];
	$remarks = $data['remarks'];
	$det = $data['det'];
	$reason = $data['reason'];
	$rqstrID = $data['rqstrID'];
	$numDay = 0;
	$statusX = 'X';
	$Stime = date("H:i:s");
	$Sdate = date("Y-m-d");

	$dateTime = $Sdate .' '.  $Stime;

	$typeLeave = "";

	if($leavetype == "SL" || $leavetype == "MOB"){
		$column = "s_leave";
		$typeLeave = "S";
	}
	else if($leavetype == "VL" || $leavetype == "SPL" || $leavetype == "TL"){
		$column = "v_leave";
		$typeLeave = "V";
	}
	else if($leavetype == "EL" || $leavetype == "VOV"){
		$column = "e_leave";
		$typeLeave = "E";
	}
	else if($leavetype == "MAT"){
		$column = "mat_leave";
		$typeLeave = "M";
	}
	else if($leavetype == "PAT"){
		$column = "pat_leave";
		$typeLeave = "P";
	}

	$userID = $data['userID'];
	$userName = $data['userName'];
	$dept = substr($data['dept'], 0, 20);

	$dateToday = date("Y-m-d");
	$loasID = $userID . date("YmdHis");
	$aa = "";

	$sql = "INSERT INTO loa_series(loa_session_id, loa_approved_by, loa_approved_date, loa_approver_id, loa_approved_dept) 
	VALUES('" . $loasID . "', '" . $userName . "', '" . $dateToday . "', '" . $userID . "', '" . $dept . "')";

	try{
		$db = getConnection();
		$stmt = $db->prepare($sql);  
		if($stmt->execute()){
		

		$sql1 = "SELECT loa_ref_no_b FROM loa_series WHERE loa_session_id = '" . $loasID . "'";

			$stmt = $db->prepare($sql1);  
			$stmt->execute();
			$row = $stmt->fetch();
			$lv_ref_no_b = $row['loa_ref_no_b'];

			$sql = "UPDATE leave_table SET lv_status = '" . $statusX . "', lv_remarks = '" . $remarks . "', lv_ref_no_b = '" . $lv_ref_no_b . "', approved_date_time = '" . $dateTime . "' WHERE lv_id =" . $leaveid;

				$stmt = $db->prepare($sql);  
				if($stmt->execute()){
						$sql = "SELECT * FROM leave_details WHERE lv_hdr_id = " . $leaveid;
						$stmt = $db->prepare($sql);  
						$stmt->execute();
						$detID = array();
						$leaveDetails = array();
						while($row = $stmt->fetch()){
							$detID[] = array('id' => $row['id']);
							$leaveDetails[] = $row;
						}
					if($status != "C"){
					$detIDLenght = sizeof($detID) - 1;
					$x = 0;
					while ($detIDLenght >= $x) {
						
						$id = $detID[$x]['id'];
						$lvDate = $leaveDetails[$x]['lv_date'];
						$lvNo = $leaveDetails[$x]['lv_count'];
						$lvStatus = 'X';

						$Dpay =  $det[$x]->pay;
						$Dstatus = $det[$x]->status;
						$sql = "UPDATE leave_details SET lv_pay = '" . $Dpay . "' , lv_status = '" . $Dstatus . "' WHERE id = " . $id;
						$stmt = $db->prepare($sql);  
						$stmt->execute();

						if($Dstatus == 'X' && $leavetype != "UL"){
							$sql = "SELECT lv_count FROM leave_details where id = " . $id;
							$stmt = $db->prepare($sql);  
							$stmt->execute();
							$row = $stmt->fetch();
							$numDay = $numDay + $row['lv_count'];

							$ecode = $rqstrID;
							
							$db2 = getPayrollDataSource($ecode);
							$emp = hrisToPayrollID($ecode);


							$payrollSql = "SELECT COUNT(*) as num FROM emp_applied_leave WHERE emp_code = '" . $emp . "' and leave_date = '" . $lvDate . "'";
							
							//$db2 = getConnectionDTR();
							$stmt2 = $db2->prepare($payrollSql); 
							$stmt2->execute();
							$row2 = $stmt2->fetch();
							if($row2['num'] == 0){
								$sql = "INSERT INTO emp_applied_leave(emp_code, leave_date, leave_type, leave_remarks, leave_status, with_pay, leave_day_no) 
								VALUES(?, ?, ?, ?, ?, ?, ?)";
								$stmt3 = $db2->prepare($sql); 
								$stmt3->execute(array($emp, $lvDate, $typeLeave, strtoupper($reason), $lvStatus, $Dpay, $lvNo));
							}else{
								//UPDATE STATEMENT
								$sql = "UPDATE emp_applied_leave SET leave_type = '" . $typeLeave . "', leave_remarks = '" . strtoupper($reason) . "', leave_status = '" . $lvStatus . "', with_pay = '" . $Dpay . "', leave_day_no = '" . $lvNo . "' 
								WHERE emp_code = '" . $emp . "' and leave_date = '" . $lvDate . "'";
								$stmt3 = $db2->prepare($sql);
								$stmt3->execute();

							}
							$db2 = null;

						}
						$x++;
					}
					
					if($leavetype != "UL"){

						$sql = "SELECT " . $column . " FROM employee_record WHERE emp_code =  '" . $rqstrID . "'";
						$stmt = $db->prepare($sql);  
						if($stmt->execute()){
							$row = $stmt->fetch();
							$lvCol = $row[$column];

							$tot = $lvCol - $numDay;

							$sql = "UPDATE employee_record SET " . $column . " = " . $tot . " WHERE emp_code = '" . $rqstrID . "'";
							$stmt = $db->prepare($sql);  
							if($stmt->execute()){
								if($statusX == 'X'){

									$data = "You have successfuly Approved Leave Application!";
								}else{
									$data = "You have successfuly Disapproved Leave Application!";
								}
							}else{
								$data = "Failed. something error";
							}
						}
					}
					}else{
						$data = "Leave Application has been cancelled!";
					}
				}

		}		

	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}
	
	echo json_encode($data);

}


function disapproveLeave(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$id = $data['leaveid'];
	$remarks = $data['remarks'];
	$pay = "NO";

	$sql = "UPDATE leave_table SET lv_remarks = '" . $remarks . "', lv_pay = '" . $pay . "', lv_status = 'D' where lv_id = " . $id;

	try {
		$db = getConnection();
		$stmt = $db->prepare($sql);  
		$stmt->execute();

		$response = "ok";

	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode(utf8ize($response));

}


//new code
function cancelLeave(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$id = $data['leaveid'];
	$remarks = $data['remarks'];
	$pay = "NO";

	$sql = "UPDATE leave_table SET lv_remarks = '" . $remarks . "', lv_pay = '" . $pay . "', lv_status = 'C' where lv_id = " . $id;

	try {
		$db = getConnection();
		$stmt = $db->prepare($sql);  
		$stmt->execute();

		$response = "Leave Application has been cancelled!";

	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode(utf8ize($response));

}

function disapproveSuspension(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$id = $data['susID'];
	$remarks = $data['remarks'];
	$pay = "NO";

	$sql = "UPDATE suspension_header SET ss_remarks = '" . $remarks . "', ss_pay = '" . $pay . "', ss_status = 'D' where ss_id = " . $id;

	try {
		$db = getConnection();
		$stmt = $db->prepare($sql);  
		$stmt->execute();

		$response = "ok";

	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode(utf8ize($response));

}

// function OTRetrieve(){
// 	$app = Slim::getInstance();   
// 	$app->response()->header("Content-Type", "application/json");
// 	$post = json_decode($app->request()->getBody());
// 	$data = get_object_vars($post);

// 	$dateApproved = $data['dateApproved'];
// 	$userID = $data['userID'];
// 	$rtable = $data['rtable'];
// 	$rno = $data['rno'];
// 	$stat = $data['status'];
// 	$myemplys = "";
// 	$user = $data['user'];


// 	$datas = array();
// 	if($user == 'PAYROLL'){
// 		$sql = "SELECT * FROM ot_details where ot_fdate = '" . $dateApproved . "' and ot_status = '" . $stat . "'";
		
// 	}else{

// 		$myemplys = getEmpOTRetrieve($userID, $rtable, $rno);
// 		$sql = "SELECT * FROM ot_details where ot_fdate = '" . $dateApproved . "' and ot_status = '" . $stat . "' and ot_emp_code IN (SELECT emp_code FROM employee_record WHERE approver_actual_ot_id = '" . $userID . "' OR (actual_ot_redirect = 'Y' AND actual_ot_redirect_id = '" . $userID . "'))";
// 	}

// 	try{
		
// 		$db = getConnection();
// 		$data = array();

// 		$stmt = $db->query($sql);  
// 		$stmt->execute();
// 		while ( $row = $stmt->fetch()) {
// 		   	$data[] = $row;
// 		}

// 		$dataLength = sizeof($data) - 1;
// 		$x = 0;
// 		$z = array();

// 		while($dataLength >= $x){
// 			$ecode = $data[$x]['ot_emp_code'];
// 			/*
// 			if(strtoupper($ecode[0]) == 'S' || strtoupper($ecode[0]) == 'A' || strtoupper($ecode[0]) == 'K'){
// 				$emp = substr($ecode, 1);
// 			}else{
// 				$emp = $ecode;
// 			}
// 			//$emp = convertID($ecode);
// 			*/

// 			if($ecode == 'S04-035' || $ecode == 'S00-039' || $ecode == 'A97-079' || $ecode == 'S86-008'){
// 				$emp = substr($ecode, 1);
// 			}else{
// 				$emp = convertID($ecode);
// 			}

// 			$sql4 = "SELECT emp_branch FROM comp201 WHERE emp_code = ?";
// 			$db4 = null;
// 			$db4 = getPayrollDataSource($ecode);
// 			$stmt4 = $db4->prepare($sql4);
// 			$stmt4->execute(array($emp));
// 			$row4 = $stmt4->fetch();
// 			$branch = $row4['emp_branch'];

// 			$db2 = null;
// 			$db2 = getPayrollDataSource($ecode);
// 			$db1 = null;
// 			$db1 = getConnection();
				
// 				$sql = "SELECT * from holiday_table where holiday_date = '" . $data[$x]['ot_fdate'] . "' AND (branch = '" . $branch . "' OR branch = '--')";
// 				$hol = $sql;
// 				$stmt4 = $db1->query($sql);
// 				$row4 = $stmt4->fetch(PDO::FETCH_NUM);
// 				if($row4[0] > 0){
// 					$isHol = true;
// 				}else{
// 					$isHol = false;
// 				}

// 				if(date('A', strtotime($data[$x]['ot_tdate'] . ' ' . $data[$x]['ot_ttime'])) == "AM"){
// 					//FIRST OUT
// 					$sql = "SELECT func_get_in('" . $emp . "', '" . $data[$x]['ot_fdate'] . "') AS 'IN', (SELECT FIRST dateformat(dtr_time,'hh:nn') FROM dtr_data_log WHERE dtr_code = '" . $emp . "' AND dtr_date = '" . $data[$x]['ot_tdate'] . "' AND dtr_mode = 'O') AS 'OUT' FROM dummy";
// 					$stmt3 = $db2->query($sql);
// 					$stmt3->execute();
// 					$row3 = $stmt3->fetch();
					

// 					$dateFlag = substr($row3['IN'], 0, 2);
// 					$dateInStr = substr($row3['IN'],2);
// 					$dateOutStr = $data[$x]['ot_tdate'] . ' ' . $row3['OUT'];
// 				}else{
// 					//LAST OUT
// 					$sql = "SELECT func_get_in('" . $emp . "', '" . $data[$x]['ot_fdate'] . "') AS 'IN', func_get_out('" . $emp . "', '" . $data[$x]['ot_tdate'] . "') AS 'OUT' FROM dummy";
// 					$stmt3 = $db2->query($sql);
// 					$stmt3->execute();
// 					$row3 = $stmt3->fetch();
					

// 					$dateFlag = substr($row3['IN'], 0, 2);
// 					$dateInStr = substr($row3['IN'],2);
// 					$dateOutStr = $row3['OUT'];
// 				}


// 				//0
// 				if($dateFlag == 'RD' || $isHol || $dateFlag == 'OS'){
// 					//1
// 					$prevDate = date('Y-m-d', strtotime('-1 day', strtotime($data[$x]['ot_fdate'])));
// 					$sql = "SELECT work_date, time_in, date_out, time_out FROM emp_work_sched WHERE emp_code = '" . $emp . "' AND work_date = '" . $prevDate . "'";
// 					$stmt = $db2->query($sql);
// 					$stmt->execute();
// 					if($row4 = $stmt->fetch()){
// 						$time_in = $row4['time_in'];
// 						$date_out = $row4['date_out'];
// 						$time_out = $row4['time_out'];
// 					}else{
// 						$prevDay = date("l", strtotime($prevDate));
// 						$sql = "SELECT b.day_in, b.day_out FROM comp201 a, group_schedule_dtl b WHERE a.emp_code = '" . $emp . "' AND b.group_code = a.schedule_code AND b.day_code = '" . $prevDay . "'";
// 						$stmt = $db2->query($sql);
// 						$stmt->execute();
// 						$row4 = $stmt->fetch();
// 						$time_in = $row4['day_in'];
// 						$date_out = $data[$x]['ot_fdate'];
// 						$time_out = $row4['day_out'];
// 					}

// 					if (strtotime($time_in) >= strtotime("16:00:00")) {
// 						//NIGHTSHIFT - COMPARE OT IN WITH PREV DAY SCHED OUT IF 15 GREATER THAN 15 MINS
// 						$ot_start = $data[$x]['ot_fdate'] . " " . $data[$x]['ot_ftime'];
// 						$prev_sched_out = $date_out . " " . $time_out;

// 						$datetime1 = date_create($ot_start);
// 						$datetime2 = date_create($prev_sched_out);
						
// 						$mins = round(($datetime2->format('U') - $datetime1->format('U')) / (60));

// 						if($mins > 15){
// 							if($dateInStr == 'NO DTR'){
// 								$dateIn = '';
// 							}else{
// 								$dateIn = substr($dateInStr, 11); //ACTUAL OT IN
// 							}
// 						}else{
// 							$dateIn = $data[$x]['ot_ftime']; //APPLIED OT IN
// 						}

// 					}else{
// 						//REGULARSHIFT - USE REG. OT RULES FOR NON-CROSSOVER
// 						if($dateInStr == 'NO DTR'){
// 							$dateIn = '';
// 						}else{
// 							$dateIn = substr($dateInStr, 11); //ACTUAL OT IN
// 						}
// 					}
// 				}else{
// 					$dateIn = $data[$x]['ot_ftime'];
// 				}


// 				if($dateOutStr == 'NO DTR'){
// 					$dateOut = '';
// 					$timeOut = '';
// 				}else{
// 					$dateOut = substr($dateOutStr, 0, 10);
// 					$timeOut = substr($dateOutStr, 11);
// 				}


// 				/*$datas[] = array('ot_id'=> $data[$x]['ot_id'], 'ot_emp_code' => $data[$x]['ot_emp_code'], 'ot_emp_name' => $data[$x]['ot_emp_name'], 'ot_fdate' => $data[$x]['ot_fdate'], 
// 						'ot_ftime' => $data[$x]['ot_ftime'], 'ot_tdate' => $data[$x]['ot_tdate'], 'ot_ttime' => $data[$x]['ot_ttime'], 'ot_ref_no_b' => $data[$x]['ot_ref_no_b'], 
// 						'ot_remarks' => $data[$x]['ot_remarks'], 
// 						'ot_hours' => $data[$x]['ot_hours'], 'ot_remarks2' => $data[$x]['ot_remarks2'], 'ot_actIn' => $dateIn, 'ot_actOut' => $timeOut, 'actual_date_out'=> $dateOut, 'ot_purpose' => $data[$x]['ot_purpose'], 'ot_block' => $data[$x]['ot_block']);
// 				*/
// 				if($stat == 'S'){
// 					$datas[] = array(
// 						'ot_id'=> $data[$x]['ot_id'], 
// 						'ot_emp_code' => $data[$x]['ot_emp_code'], 
// 						'ot_emp_name' => $data[$x]['ot_emp_name'], 
// 						'ot_fdate' => $data[$x]['ot_fdate'], 
// 						'ot_ftime' => $data[$x]['ot_ftime'], 
// 						'ot_tdate' => $data[$x]['ot_tdate'], 
// 						'ot_ttime' => $data[$x]['ot_ttime'], 
// 						'ot_ref_no_b' => $data[$x]['ot_ref_no_b'], 
// 						'ot_remarks' => $data[$x]['ot_remarks'],
// 						'ot_hours' => $data[$x]['ot_hours'], 
// 						'ot_remarks2' => $data[$x]['ot_remarks2'], 
// 						'ot_actIn' => $data[$x]['ot_act_ftime'], 
// 						'actual_date_in'=> $data[$x]['ot_act_fdate'], 
// 						'ot_actOut' => $data[$x]['ot_act_ttime'], 
// 						'actual_date_out'=> $data[$x]['ot_act_tdate'], 
// 						'ot_purpose' => $data[$x]['ot_purpose'], 
// 						'ot_block' => $data[$x]['ot_block'],
// 						'holSql' => $hol
// 					);
// 				}else{
// 					$datas[] = array(
// 						'ot_id'=> $data[$x]['ot_id'], 
// 						'ot_emp_code' => $data[$x]['ot_emp_code'], 
// 						'ot_emp_name' => $data[$x]['ot_emp_name'], 
// 						'ot_fdate' => $data[$x]['ot_fdate'], 
// 						'ot_ftime' => $data[$x]['ot_ftime'], 
// 						'ot_tdate' => $data[$x]['ot_tdate'], 
// 						'ot_ttime' => $data[$x]['ot_ttime'], 
// 						'ot_ref_no_b' => $data[$x]['ot_ref_no_b'], 
// 						'ot_remarks' => $data[$x]['ot_remarks'],
// 						'ot_hours' => $data[$x]['ot_hours'], 
// 						'ot_remarks2' => $data[$x]['ot_remarks2'], 
// 						'ot_actIn' => $dateIn, 
// 						'actual_date_in'=> $data[$x]['ot_fdate'], 
// 						'ot_actOut' => $timeOut, 
// 						'actual_date_out'=> $dateOut, 
// 						'ot_purpose' => $data[$x]['ot_purpose'], 
// 						'ot_block' => $data[$x]['ot_block'],
// 						'holSql' => $hol
// 					);
// 				}
// 			$x++;
// 		}
// 	}catch(PDOException $e) {
// 		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
// 	}

// 	//echo json_encode($dataLength . " && " . $x);
// 	echo json_encode(utf8ize($datas));
// }

function OTRetrieves(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$dateApproved = $data['dateApproved'];
	$userID = $data['userID'];
	$rtable = $data['rtable'];
	$rno = $data['rno'];
	$stat = $data['status'];
	$myemplys = "";
	$user = $data['user'];
	$isHol = false;
	$isRd = false;


	$datas = array();
	if($user == 'PAYROLL'){
		$sql = "SELECT * FROM ot_details where ot_fdate = '" . $dateApproved . "' and ot_status = '" . $stat . "'";
		
	}else{

		$myemplys = getEmpOTRetrieve($userID, $rtable, $rno);
		$sql = "SELECT * FROM ot_details where ot_fdate = '" . $dateApproved . "' and ot_status = '" . $stat . "' and ot_emp_code IN (SELECT emp_code FROM employee_record WHERE approver_actual_ot_id = '" . $userID . "' OR (actual_ot_redirect = 'Y' AND actual_ot_redirect_id = '" . $userID . "'))";
	}

	try{
		
		$db = getConnection();
		$data = array();

		$stmt = $db->query($sql);  
		$stmt->execute();
		while ( $row = $stmt->fetch()) {
		   	$data[] = $row;
		}

		$dataLength = sizeof($data) - 1;
		$x = 0;
		

		while($dataLength >= $x){
			$ecode = $data[$x]['ot_emp_code'];

			
			$sql2 = "  SELECT (b.branch_code + ' - ' + b.branch_name) AS emp_branch
						FROM branch b
						JOIN comp201 a ON a.emp_branch = b.branch_code
						WHERE a.emp_code = ? ";
			
			$stmt2 = $db->prepare($sql2);
			$stmt2->execute(array($ecode));
			$row2 = $stmt2->fetch();
			$branch = $row2['emp_branch'];

			$sql3 = "SELECT * FROM holiday_table WHERE holiday_date = '".$dateApproved."' AND (branch = '".$branch."' OR branch = '--')";
			$stmt3 = $db->query($sql3);
			$row3 = $stmt3->fetch();
			
			if ($row3) {
				$isHol = true; // Holiday found, so it is a holiday.
			} else {
				$isHol = false; // No holiday found, so it is a regular day.
			}


			$sql = "SELECT DATENAME(WEEKDAY, '".$dateApproved."') AS day_name";
			$stmt = $db->prepare($sql);
			$stmt->execute();

			// Fetch the result as an associative array
			$row = $stmt->fetch(PDO::FETCH_ASSOC);
			$dateDay = $row['day_name'];

	

			$sql4 = "SELECT 
							CONVERT(TIME(0), day_in) AS time_in,
							CONVERT(TIME(0), day_out) AS time_out,
							day_type AS sched_type,
							day_code,
							group_code AS sched_grp_id
						FROM 
							group_schedule_hdr
						LEFT OUTER JOIN 
							comp201 ON group_schedule_hdr.group_code = comp201.schedule_code 
						WHERE 
							comp201.emp_code = ? 
							AND group_schedule_hdr.day_code = '".$dateDay."'";

			

			$db = getConnection();
			$stmt = $db->prepare($sql4);  
			$stmt->execute(array($userID));
			$row1 = $stmt->fetch();

			if ($row1) {
				if ($row1['sched_type'] == "RD" || $row1['sched_type'] == "OS") {
					$isRd = true; // It is a rest day or off shift
				} else {
					$isRd = false; // It is a regular working day
				}
			}




			
			/*
			if(strtoupper($ecode[0]) == 'S' || strtoupper($ecode[0]) == 'A' || strtoupper($ecode[0]) == 'K'){
				$emp = substr($ecode, 1);
			}else{
				$emp = $ecode;
			}
			//$emp = convertID($ecode);
			*/

			// if($ecode == 'S04-035' || $ecode == 'S00-039' || $ecode == 'A97-079' || $ecode == 'S86-008'){
			// 	$emp = substr($ecode, 1);
			// }else{
			// 	$emp = convertID($ecode);
			// }

			// $sql4 = "SELECT emp_branch FROM comp201 WHERE emp_code = ?";
			// $db4 = null;
			// $db4 = getPayrollDataSource($ecode);
			// $stmt4 = $db4->prepare($sql4);
			// $stmt4->execute(array($emp));
			// $row4 = $stmt4->fetch();
			// $branch = $row4['emp_branch'];

			$db2 = null;
			$db2 = getPayrollDataSource($ecode);
			// $db1 = null;
			// $db1 = getConnection();
				
			// 	$sql = "SELECT * from holiday_table where holiday_date = '" . $data[$x]['ot_fdate'] . "' AND (branch = '" . $branch . "' OR branch = '--')";
			$hol = $sql;
			// 	$stmt4 = $db1->query($sql);
			// 	$row4 = $stmt4->fetch(PDO::FETCH_NUM);
			// 	if($row4[0] > 0){
			// 		$isHol = true;
			// 	}else{
			// 		$isHol = false;
			// 	}

				if(date('A', strtotime($data[$x]['ot_tdate'] . ' ' . $data[$x]['ot_ttime'])) == "AM"){
					//FIRST OUT
					$sql = "SELECT func_get_in('" . $ecode . "', '" . $data[$x]['ot_fdate'] . "') AS 'IN', (SELECT FIRST dateformat(dtr_time,'hh:nn') FROM dtr_data_log WHERE dtr_code = '" . $ecode . "' AND dtr_date = '" . $data[$x]['ot_tdate'] . "' AND dtr_mode = 'O') AS 'OUT' FROM dummy";

					
					$stmt4 = $db2->query($sql);
					$stmt4->execute();
					$row3 = $stmt4->fetch();
					

					$dateFlag = substr($row3['IN'], 0, 2);
					$dateInStr = substr($row3['IN'],2);
					$dateOutStr = $data[$x]['ot_tdate'] . ' ' . $row3['OUT'];
				}else{
					//LAST OUT
					$sql = "SELECT func_get_in('" . $ecode . "', '" . $data[$x]['ot_fdate'] . "') AS 'IN', func_get_out('" . $ecode . "', '" . $data[$x]['ot_tdate'] . "') AS 'OUT' FROM dummy";
					$stmt4 = $db2->query($sql);
					$stmt4->execute();
					$row3 = $stmt4->fetch();
					

					$dateFlag = substr($row3['IN'], 0, 2);
					$dateInStr = substr($row3['IN'],2);
					$dateOutStr = $row3['OUT'];
				}


				//0
				if($dateFlag == 'RD' || $isHol || $dateFlag == 'OS'){

					// $sql = "SELECT a.cws_crt_id
					// FROM cws_header a
					// JOIN cws_details b ON a.id = b.cws_header_id
					// WHERE a.cws_crt_id = :ecode 
					// AND b.cws_date = :cws_date";
			
					// $stmt4 = $db->prepare($sql);
					// $stmt4->execute([
					// 	':ecode' =>  $ecode, 
					// 	':cws_date' => $data[$x]['ot_fdate']
					// ]);
					
					// $row4 = $stmt4->fetch();
					
					// if (!empty($row4)) {
					// 	// Your code here when the record is found
					// }
			
					
						//1
						$prevDate = date('Y-m-d', strtotime('-1 day', strtotime($data[$x]['ot_fdate'])));
						$sql = "SELECT work_date, time_in, date_out, time_out FROM emp_work_sched WHERE emp_code = '" . $ecode . "' AND work_date = '" . $prevDate . "'";
						$stmt = $db2->query($sql);
						$stmt->execute();
						if($row4 = $stmt->fetch()){
							$time_in = $row4['time_in'];
							$date_out = $row4['date_out'];
							$time_out = $row4['time_out'];
						}else{
							$prevDay = date("l", strtotime($prevDate));
							$sql = "SELECT b.day_in, b.day_out FROM comp201 a, group_schedule_dtl b WHERE a.emp_code = '" . $ecode . "' AND b.group_code = a.schedule_code AND b.day_code = '" . $prevDay . "'";
							$stmt = $db2->query($sql);
							$stmt->execute();
							$row4 = $stmt->fetch();
							$time_in = $row4['day_in'];
							$date_out = $data[$x]['ot_fdate'];
							$time_out = $row4['day_out'];
						}
	
						if (strtotime($time_in) >= strtotime("16:00:00")) {
							//NIGHTSHIFT - COMPARE OT IN WITH PREV DAY SCHED OUT IF 15 GREATER THAN 15 MINS
							$ot_start = $data[$x]['ot_fdate'] . " " . $data[$x]['ot_ftime'];
							$prev_sched_out = $date_out . " " . $time_out;
	
							$datetime1 = date_create($ot_start);
							$datetime2 = date_create($prev_sched_out);
							
							$mins = round(($datetime2->format('U') - $datetime1->format('U')) / (60));
	
							if($mins > 15){
								if($dateInStr == 'NO DTR'){
									$dateIn = '';
								}else{
									// $dateIn = substr($dateInStr, 11); //ACTUAL OT IN
									$dateIn = substr($dateInStr, 11); //ACTUAL OT IN
									
									$sql4 = "SELECT TOP 1 *
									FROM dtr_log
									where dtr_id= ?
									AND dtr_date = ?
									AND dtr_mode ='IN'";
								
									$stmt4 = $db->prepare($sql4);
									$stmt4->execute(array($ecode,$dateApproved));
									$row4 = $stmt4->fetch();

									if($row4){
										$timeIn = $row4['dtr_time'];
										
										if($timeIn>$data[$x]['ot_ftime']){
											$dateIn = $timeIn;
											$dateIn = substr(  $timeIn, 0, 5);
										}else{
											$dateIn = substr(  $data[$x]['ot_ftime'], 0, 5);
				
										}
									}else{
										// $dateIn = $data[$x]['ot_ftime'];
										$dateIn = substr(  $data[$x]['ot_ftime'], 0, 5);
									}
									
								}
							}else{
								$dateIn = $data[$x]['ot_ftime']; //APPLIED OT IN
								
							}
							
						}else{
							//REGULARSHIFT - USE REG. OT RULES FOR NON-CROSSOVER
							if($dateInStr == 'NO DTR'){
								$dateIn = '';
							}else{
								$dateIn = substr($dateInStr, 11); //ACTUAL OT IN
								
								$sql4 = "SELECT TOP 1 *
								FROM dtr_log
								where dtr_id= ?
								AND dtr_date = ?
								AND dtr_mode ='IN'";
							
								$stmt4 = $db->prepare($sql4);
								$stmt4->execute(array($ecode,$dateApproved));
								$row4 = $stmt4->fetch();

								if($row4){
									$timeIn = $row4['dtr_time'];
									
									if($timeIn>$data[$x]['ot_ftime']){
										$dateIn = $timeIn;
										$dateIn = substr(  $timeIn, 0, 5);
									}else{
										$dateIn = substr(  $data[$x]['ot_ftime'], 0, 5);
			
									}
								}else{
									// $dateIn = $data[$x]['ot_ftime'];
									$dateIn = substr(  $data[$x]['ot_ftime'], 0, 5);
								}
								
							}
						}
				}else{

					$dateIn = $data[$x]['ot_ftime'];

				}
	
	
					if($dateOutStr == 'NO DTR'){
							$sql5 = "SELECT TOP 1 *
							FROM dtr_log
							where dtr_id= ?
							AND dtr_date = ?
							AND dtr_mode ='OUT' 
							order by dtr_date desc;";
						
							$stmt5 = $db->prepare($sql5);
							$stmt5->execute(array($ecode,$data[$x]['ot_fdate']));
							$row5 = $stmt5->fetch();

							$dateOut = $row5['dtr_date'];
							$timeOut = $row5['dtr_time'];
					
							$timeOut = substr(  $timeOut, 0, 5);
					}else{
						$dateOut = substr($dateOutStr, 0, 10);
						$timeOut = substr($dateOutStr, 11);
				}
	
	
					/*$datas[] = array('ot_id'=> $data[$x]['ot_id'], 'ot_emp_code' => $data[$x]['ot_emp_code'], 'ot_emp_name' => $data[$x]['ot_emp_name'], 'ot_fdate' => $data[$x]['ot_fdate'], 
							'ot_ftime' => $data[$x]['ot_ftime'], 'ot_tdate' => $data[$x]['ot_tdate'], 'ot_ttime' => $data[$x]['ot_ttime'], 'ot_ref_no_b' => $data[$x]['ot_ref_no_b'], 
							'ot_remarks' => $data[$x]['ot_remarks'], 
							'ot_hours' => $data[$x]['ot_hours'], 'ot_remarks2' => $data[$x]['ot_remarks2'], 'ot_actIn' => $dateIn, 'ot_actOut' => $timeOut, 'actual_date_out'=> $dateOut, 'ot_purpose' => $data[$x]['ot_purpose'], 'ot_block' => $data[$x]['ot_block']);
					*/
					if($stat == 'S'){
						$datas[] = array(
							'ot_id'=> $data[$x]['ot_id'], 
							'ot_emp_code' => $data[$x]['ot_emp_code'], 
							'ot_emp_name' => $data[$x]['ot_emp_name'], 
							'ot_fdate' => $data[$x]['ot_fdate'], 
							'ot_ftime' => $data[$x]['ot_ftime'], 
							'ot_tdate' => $data[$x]['ot_tdate'], 
							'ot_ttime' => $data[$x]['ot_ttime'], 
							'ot_ref_no_b' => $data[$x]['ot_ref_no_b'], 
							'ot_remarks' => $data[$x]['ot_remarks'],
							'ot_hours' => $data[$x]['ot_hours'], 
							'ot_remarks2' => $data[$x]['ot_remarks2'], 
							'ot_actIn' => $data[$x]['ot_act_ftime'], 
							'actual_date_in'=> $data[$x]['ot_act_fdate'], 
							'ot_actOut' => $data[$x]['ot_act_ttime'], 
							'actual_date_out'=> $data[$x]['ot_act_tdate'], 
							'ot_purpose' => $data[$x]['ot_purpose'], 
							'ot_block' => $data[$x]['ot_block'],
							'holSql' => $hol
						);
					}else{
						
						if(!$dateIn)$dateIn = $data[$x]['ot_ftime'];

						$datas[] = array(
							'ot_id'=> $data[$x]['ot_id'], 
							'ot_emp_code' => $data[$x]['ot_emp_code'], 
							'ot_emp_name' => $data[$x]['ot_emp_name'], 
							'ot_fdate' => $data[$x]['ot_fdate'], 
							'ot_ftime' => $data[$x]['ot_ftime'], 
							'ot_tdate' => $data[$x]['ot_tdate'], 
							'ot_ttime' => $data[$x]['ot_ttime'], 
							'ot_ref_no_b' => $data[$x]['ot_ref_no_b'], 
							'ot_remarks' => $data[$x]['ot_remarks'],
							'ot_hours' => $data[$x]['ot_hours'], 
							'ot_remarks2' => $data[$x]['ot_remarks2'], 
							'ot_actIn' => $dateIn, 
							'actual_date_in'=> $data[$x]['ot_fdate'], 
							'ot_actOut' => $timeOut, 
							'actual_date_out'=> $dateOut, 
							'ot_purpose' => $data[$x]['ot_purpose'], 
							'ot_block' => $data[$x]['ot_block'],
							'holSql' => $hol
						);
					}
				$x++;
		}
	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode($datas);
	

}


function OTRetrieve(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$dateApproved = $data['dateApproved'];
	$userID = $data['userID'];
	$rtable = $data['rtable'];
	$rno = $data['rno'];
	$stat = $data['status'];
	$myemplys = "";
	$user = $data['user'];


	$datas = array();
	if($user == 'PAYROLL'){
		$sql = "SELECT * FROM ot_details where ot_fdate = '" . $dateApproved . "' and ot_status = '" . $stat . "'";
		
	}else{

		$myemplys = getEmpOTRetrieve($userID, $rtable, $rno);
		$sql = "SELECT * FROM ot_details where ot_fdate = '" . $dateApproved . "' and ot_status = '" . $stat . "' and ot_emp_code IN (SELECT emp_code FROM employee_record WHERE approver_actual_ot_id = '" . $userID . "' OR (actual_ot_redirect = 'Y' AND actual_ot_redirect_id = '" . $userID . "'))";
	}

	try{
		
		$db = getConnection();
		$data = array();

		$stmt = $db->query($sql);  
		$stmt->execute();
		while ( $row = $stmt->fetch()) {
		   	$data[] = $row;
		}

		$dataLength = sizeof($data) - 1;
		$x = 0;
		$z = array();

		while($dataLength >= $x){
			$ecode = $data[$x]['ot_emp_code'];
			/*
			if(strtoupper($ecode[0]) == 'S' || strtoupper($ecode[0]) == 'A' || strtoupper($ecode[0]) == 'K'){
				$emp = substr($ecode, 1);
			}else{
				$emp = $ecode;
			}
			//$emp = convertID($ecode);
			*/

			if($ecode == 'S04-035' || $ecode == 'S00-039' || $ecode == 'A97-079' || $ecode == 'S86-008'){
				$emp = substr($ecode, 1);
			}else{
				$emp = convertID($ecode);
			}

			$sql4 = "SELECT emp_branch FROM comp201 WHERE emp_code = ?";
			$db4 = null;
			$db4 = getPayrollDataSource($ecode);
			$stmt4 = $db4->prepare($sql4);
			$stmt4->execute(array($emp));
			$row4 = $stmt4->fetch();
			$branch = $row4['emp_branch'];

			$db2 = null;
			$db2 = getPayrollDataSource($ecode);
			$db1 = null;
			$db1 = getConnection();
				
				$sql = "SELECT * from holiday_table where holiday_date = '" . $data[$x]['ot_fdate'] . "' AND (branch = '" . $branch . "' OR branch = '--')";
				$hol = $sql;
				$stmt4 = $db1->query($sql);
				$row4 = $stmt4->fetch(PDO::FETCH_NUM);
				if($row4[0] > 0){
					$isHol = true;
				}else{
					$isHol = false;
				}

				if(date('A', strtotime($data[$x]['ot_tdate'] . ' ' . $data[$x]['ot_ttime'])) == "AM"){
					//FIRST OUT
					$sql = "SELECT func_get_in('" . $emp . "', '" . $data[$x]['ot_fdate'] . "') AS 'IN', (SELECT FIRST dateformat(dtr_time,'hh:nn') FROM dtr_data_log WHERE dtr_code = '" . $emp . "' AND dtr_date = '" . $data[$x]['ot_tdate'] . "' AND dtr_mode = 'O') AS 'OUT' FROM dummy";
					$stmt3 = $db2->query($sql);
					$stmt3->execute();
					$row3 = $stmt3->fetch();
					

					$dateFlag = substr($row3['IN'], 0, 2);
					$dateInStr = substr($row3['IN'],2);
					$dateOutStr = $data[$x]['ot_tdate'] . ' ' . $row3['OUT'];
				}else{
					//LAST OUT
					$sql = "SELECT func_get_in('" . $emp . "', '" . $data[$x]['ot_fdate'] . "') AS 'IN', func_get_out('" . $emp . "', '" . $data[$x]['ot_tdate'] . "') AS 'OUT' FROM dummy";
					$stmt3 = $db2->query($sql);
					$stmt3->execute();
					$row3 = $stmt3->fetch();
					

					$dateFlag = substr($row3['IN'], 0, 2);
					$dateInStr = substr($row3['IN'],2);
					$dateOutStr = $row3['OUT'];
				}


				//0
				if($dateFlag == 'RD' || $isHol || $dateFlag == 'OS'){
					//1
					$prevDate = date('Y-m-d', strtotime('-1 day', strtotime($data[$x]['ot_fdate'])));
					$sql = "SELECT work_date, time_in, date_out, time_out FROM emp_work_sched WHERE emp_code = '" . $emp . "' AND work_date = '" . $prevDate . "'";
					$stmt = $db2->query($sql);
					$stmt->execute();
					if($row4 = $stmt->fetch()){
						$time_in = $row4['time_in'];
						$date_out = $row4['date_out'];
						$time_out = $row4['time_out'];
					}else{
						$prevDay = date("l", strtotime($prevDate));
						$sql = "SELECT b.day_in, b.day_out FROM comp201 a, group_schedule_dtl b WHERE a.emp_code = '" . $emp . "' AND b.group_code = a.schedule_code AND b.day_code = '" . $prevDay . "'";
						$stmt = $db2->query($sql);
						$stmt->execute();
						$row4 = $stmt->fetch();
						$time_in = $row4['day_in'];
						$date_out = $data[$x]['ot_fdate'];
						$time_out = $row4['day_out'];
					}

					if (strtotime($time_in) >= strtotime("16:00:00")) {
						//NIGHTSHIFT - COMPARE OT IN WITH PREV DAY SCHED OUT IF 15 GREATER THAN 15 MINS
						$ot_start = $data[$x]['ot_fdate'] . " " . $data[$x]['ot_ftime'];
						$prev_sched_out = $date_out . " " . $time_out;

						$datetime1 = date_create($ot_start);
						$datetime2 = date_create($prev_sched_out);
						
						$mins = round(($datetime2->format('U') - $datetime1->format('U')) / (60));

						if($mins > 15){
							if($dateInStr != 'NO DTR'){
								$dateIn = '';
							}else{
								$dateIn = substr($dateInStr, 11); //ACTUAL OT IN
							}
						}else{
							$dateIn = $data[$x]['ot_ftime']; //APPLIED OT IN
						}

					}else{
						//REGULARSHIFT - USE REG. OT RULES FOR NON-CROSSOVER
						if($dateInStr == 'NO DTR'){
							$dateIn = '';
						}else{
							$dateIn = substr($dateInStr, 11); //ACTUAL OT IN
						}
					}
				}else{
					$dateIn = $data[$x]['ot_ftime'];
				}


				if($dateOutStr == 'NO DTR'){
					$sql5 = "SELECT TOP 1 *
					FROM dtr_log
					where dtr_id= ?
					AND dtr_date = ?
					AND dtr_mode ='OUT' 
					order by dtr_date desc;";
				
					$stmt5 = $db->prepare($sql5);
					$stmt5->execute(array($ecode,$data[$x]['ot_fdate']));
					$row5 = $stmt5->fetch();

					$dateOut = $row5['dtr_date'];
					$timeOut = $row5['dtr_time'];
			
					$timeOut = substr(  $timeOut, 0, 5);
				}else{
					$dateOut = substr($dateOutStr, 0, 10);
					$timeOut = substr($dateOutStr, 11);
				}


				/*$datas[] = array('ot_id'=> $data[$x]['ot_id'], 'ot_emp_code' => $data[$x]['ot_emp_code'], 'ot_emp_name' => $data[$x]['ot_emp_name'], 'ot_fdate' => $data[$x]['ot_fdate'], 
						'ot_ftime' => $data[$x]['ot_ftime'], 'ot_tdate' => $data[$x]['ot_tdate'], 'ot_ttime' => $data[$x]['ot_ttime'], 'ot_ref_no_b' => $data[$x]['ot_ref_no_b'], 
						'ot_remarks' => $data[$x]['ot_remarks'], 
						'ot_hours' => $data[$x]['ot_hours'], 'ot_remarks2' => $data[$x]['ot_remarks2'], 'ot_actIn' => $dateIn, 'ot_actOut' => $timeOut, 'actual_date_out'=> $dateOut, 'ot_purpose' => $data[$x]['ot_purpose'], 'ot_block' => $data[$x]['ot_block']);
				*/
				if($stat == 'S'){
					$datas[] = array(
						'ot_id'=> $data[$x]['ot_id'], 
						'ot_emp_code' => $data[$x]['ot_emp_code'], 
						'ot_emp_name' => $data[$x]['ot_emp_name'], 
						'ot_fdate' => $data[$x]['ot_fdate'], 
						'ot_ftime' => $data[$x]['ot_ftime'], 
						'ot_tdate' => $data[$x]['ot_tdate'], 
						'ot_ttime' => $data[$x]['ot_ttime'], 
						'ot_ref_no_b' => $data[$x]['ot_ref_no_b'], 
						'ot_remarks' => $data[$x]['ot_remarks'],
						'ot_hours' => $data[$x]['ot_hours'], 
						'ot_remarks2' => $data[$x]['ot_remarks2'], 
						'ot_actIn' => $data[$x]['ot_act_ftime'], 
						'actual_date_in'=> $data[$x]['ot_act_fdate'], 
						'ot_actOut' => $data[$x]['ot_act_ttime'], 
						'actual_date_out'=> $data[$x]['ot_act_tdate'], 
						'ot_purpose' => $data[$x]['ot_purpose'], 
						'ot_block' => $data[$x]['ot_block'],
						'holSql' => $hol
					);
				}else{
					$datas[] = array(
						'ot_id'=> $data[$x]['ot_id'], 
						'ot_emp_code' => $data[$x]['ot_emp_code'], 
						'ot_emp_name' => $data[$x]['ot_emp_name'], 
						'ot_fdate' => $data[$x]['ot_fdate'], 
						'ot_ftime' => $data[$x]['ot_ftime'], 
						'ot_tdate' => $data[$x]['ot_tdate'], 
						'ot_ttime' => $data[$x]['ot_ttime'], 
						'ot_ref_no_b' => $data[$x]['ot_ref_no_b'], 
						'ot_remarks' => $data[$x]['ot_remarks'],
						'ot_hours' => $data[$x]['ot_hours'], 
						'ot_remarks2' => $data[$x]['ot_remarks2'], 
						'ot_actIn' => $dateIn, 
						'actual_date_in'=> $data[$x]['ot_fdate'], 
						'ot_actOut' => $timeOut, 
						'actual_date_out'=> $dateOut, 
						'ot_purpose' => $data[$x]['ot_purpose'], 
						'ot_block' => $data[$x]['ot_block'],
						'holSql' => $hol
					);
				}
			$x++;
		}
	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	//echo json_encode($dataLength . " && " . $x);
	echo json_encode(utf8ize($datas));
}
function countPendingActualOT(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$fdate = $data['fdate'];
	$tdate = $data['tdate'];
	$userID = $data['userID'];
	$rtable = $data['rtable'];
	$rno = $data['rno'];
	$myemplys = "";

	//$myemplys = getEmpOTRetrieve($userID, $rtable, $rno);

	//$sql = "SELECT COUNT(*) AS pendingOT FROM ot_details where ot_fdate BETWEEN '" . $fdate . "' AND '" . $tdate . "' and ot_status = 'X' and ot_emp_code IN ( " . $myemplys . " )";

	$sql = "SELECT COUNT(*) AS pendingOT FROM ot_details where ot_fdate BETWEEN '" . $fdate . "' AND '" . $tdate . "' and ot_status = 'X' and ot_emp_code IN (SELECT emp_code FROM employee_record WHERE approver_actual_ot_id = '" . $userID .  "' OR (actual_ot_redirect = 'Y' AND actual_ot_redirect_id = '" . $userID . "'))";

	try{
		
		$db = getConnection();
		$data = 0;

		$stmt = $db->query($sql);
		$stmt->execute();
		$row = $stmt->fetch();
		$data = $row["pendingOT"];

		$dataLength = sizeof($data) - 1;
		$x = 0;
		$z = array();

		
	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode((int)$data);
}

function idntfyDB($emp_code){
	/*$db = null;
	$sql = "SELECT emp_code FROM comp201 WHERE emp_code = '" . $emp_code . "'";
	$db = getConnectionDTR();
	$stmt = $db->query($sql);
	$row = $stmt->fetch();
	if(count($row[0]) != 0){
		return true;
	}else{
		return false;
	}*/

	$db = null;
	$sql = "SELECT TOP 1 dtr_company FROM dtr_log WHERE dtr_id = '" . $emp_code . "' ORDER BY dtr_date DESC";

	$db = getConnection();
	$stmt = $db->query($sql);
	$row = $stmt->fetch();
	if($row['dtr_company'] == 'ASPAC-RNF' || $row['dtr_company'] == 'WEB-DTR' || $row['dtr_company'] == 'CCU-RNF'){
		//return 'payroll_new';
		return getConnectionDTR();
	}else if($row['dtr_company'] == 'SLI-RNF'){
		//return 'payroll_apc';
		return getConnectionDTRSH();
	}else if($row['dtr_company'] == 'AWLI-RNF'){
		//return 'payroll_awli';
		return getConnectionPAwli();
	}else if($row['dtr_company'] == 'CEBU-RNF'){
		//return 'payroll_cebu';
		return getConnectionPCebu();
	}else if($row['dtr_company'] == 'ASPAC-HD' || $row['dtr_company'] == 'SLI-HD' || $row['dtr_company'] == 'CEBU-HD'){
		//return 'payroll_test';
		return getConnectionPTest();
	}else{
		return getConnectionDTR();
	}
	/*$db = null;
	$sql = "SELECT payroll_db FROM employee_record WHERE emp_code = '" . $emp_code . "'";
	$db = getConnection();
	$stmt = $db->query($sql);
	$row = $stmt->fetch();
	if($row['payroll_db'] == 'payroll_new'){
		return getConnectionDTR();
	}else if($row['payroll_db'] == 'payroll_apc'){
		return getConnectionDTRSH();
	}else if($row['payroll_db'] == 'payroll_apc'){
		return getConnectionDTRSH();
	}*/

	/*CCU-HD - payroll_new
	CCU-RNF - payroll_new ---------
	ASPAC-HD - payroll_test -------
	CEBU-RNF - payroll_cebu
	WEB-DTR - payroll_new ---------
	ASPAC-RNF - payroll_new ---------
	SLI-RNF - payroll_apc----------
	SLI-HD - payroll_test----------
	AWLI-RNF - payroll_awli-------
	CEBU-HD - payroll_test---------*/
}

// function getPendingActualOT(){
// 	$app = Slim::getInstance();   
// 	$app->response()->header("Content-Type", "application/json");
// 	$post = json_decode($app->request()->getBody());
// 	$data = get_object_vars($post);

// 	$fdate = $data['fdate'];
// 	$tdate = $data['tdate'];
// 	$userID = $data['userID'];

// 	/*$rtable = $data['rtable'];
// 	$rno = $data['rno'];*/
// 	/*$myemplys = "";*/

// 	/*$fdate = '2019-05-01';
// 	$tdate = '2019-07-01';
// 	$userID = 'S04-035';
// 	$datas = array();*/

// 	$sql = "SELECT * FROM ot_details where ot_fdate BETWEEN '" . $fdate . "' AND '" . $tdate . "' and ot_status = 'X' and ot_emp_code IN (SELECT emp_code FROM employee_record WHERE approver_actual_ot_id = '" . $userID . "' OR (actual_ot_redirect = 'Y' AND actual_ot_redirect_id = '" . $userID . "'))";

// 	try{
		
// 		$db = getConnection(); 
// 		$data = array();

// 		$stmt = $db->query($sql);  
// 		$stmt->execute();
// 		while ( $row = $stmt->fetch()) {
// 		   	$data[] = $row;
// 		}

// 		$dataLength = sizeof($data) - 1;
// 		$x = 0;
// 		$z = array();

// 		while($dataLength >= $x){
// 			$ecode = $data[$x]['ot_emp_code'];
// 			if($ecode == 'S04-035' || $ecode == 'S00-039' || $ecode == 'A97-079' || $ecode == 'S86-008'){
// 				$emp = substr($ecode, 1);
// 			}else{
// 				$emp = convertID($ecode);
// 			}
// 			/*if(strtoupper($ecode[0]) == 'S' || strtoupper($ecode[0]) == 'A' || strtoupper($ecode[0]) == 'K'){
// 				$emp = substr($ecode, 1);
// 			}else{
// 				$emp = $ecode;
// 			}*/
// 			//$emp = convertID($ecode);

// 			$sql4 = "SELECT emp_branch FROM comp201 WHERE emp_code = ?";
// 			$db4 = null;
// 			$db4 = getPayrollDataSource($ecode);
// 			$stmt4 = $db4->prepare($sql4);
// 			$stmt4->execute(array($emp));
// 			$row4 = $stmt4->fetch();
// 			$branch = $row4['emp_branch'];

// 			$db2 = null;
// 			$db2 = getPayrollDataSource($ecode);
				
// 				$sql = "SELECT * from holiday_table where holiday_date = '" . $data[$x]['ot_fdate'] . "' AND (branch = '" . $branch . "' OR branch = '00')";
// 				$hol = $sql;
// 				$stmt4 = $db2->query($sql);
// 				$row4 = $stmt4->fetch(PDO::FETCH_NUM);
// 				if($row4[0] > 0){
// 					$isHol = true;
// 				}else{
// 					$isHol = false;
// 				}
// 				if(date('A', strtotime($data[$x]['ot_tdate'] . ' ' . $data[$x]['ot_ttime'])) == "AM"){
// 					//FIRST OUT
// 					$sql = "SELECT func_get_in('" . $emp . "', '" . $data[$x]['ot_fdate'] . "') AS 'IN', (SELECT FIRST dateformat(dtr_time,'hh:nn') FROM dtr_data_log WHERE dtr_code = '" . $emp . "' AND dtr_date = '" . $data[$x]['ot_tdate'] . "' AND dtr_mode = 'O') AS 'OUT' FROM dummy";
// 					$stmt3 = $db2->query($sql);
// 					$stmt3->execute();
// 					$row3 = $stmt3->fetch();
					

// 					$dateFlag = substr($row3['IN'], 0, 2);
// 					$dateInStr = substr($row3['IN'],2);
// 					$dateOutStr = $data[$x]['ot_tdate'] . ' ' . $row3['OUT'];
// 				}else{
// 					//LAST OUT
// 					$sql = "SELECT func_get_in('" . $emp . "', '" . $data[$x]['ot_fdate'] . "') AS 'IN', func_get_out('" . $emp . "', '" . $data[$x]['ot_tdate'] . "') AS 'OUT' FROM dummy";
// 					$stmt3 = $db2->query($sql);
// 					$stmt3->execute();
// 					$row3 = $stmt3->fetch();

// 					$dateFlag = substr($row3['IN'], 0, 2);
// 					$dateInStr = substr($row3['IN'],2);
// 					$dateOutStr = $row3['OUT'];
// 				}


// 				if($dateFlag == 'RD' || $isHol || $dateFlag == 'OS'){
// 					//1
// 					$prevDate = date('Y-m-d', strtotime('-1 day', strtotime($data[$x]['ot_fdate'])));
// 					$sql = "SELECT work_date, time_in, date_out, time_out FROM emp_work_sched WHERE emp_code = '" . $emp . "' AND work_date = '" . $prevDate . "'";
// 					$stmt = $db2->query($sql);
// 					$stmt->execute();
// 					if($row4 = $stmt->fetch()){
// 						$time_in = $row4['time_in'];
// 						$date_out = $row4['date_out'];
// 						$time_out = $row4['time_out'];
// 					}else{
// 						$prevDay = date("l", strtotime($prevDate));
// 						$sql = "SELECT b.day_in, b.day_out FROM comp201 a, group_schedule_dtl b WHERE a.emp_code = '" . $emp . "' AND b.group_code = a.schedule_code AND b.day_code = '" . $prevDay . "'";
// 						$stmt = $db2->query($sql);
// 						$stmt->execute();
// 						$row4 = $stmt->fetch();
// 						$time_in = $row4['day_in'];
// 						$date_out = $data[$x]['ot_fdate'];
// 						$time_out = $row4['day_out'];
// 					}

// 					if (strtotime($time_in) >= strtotime("16:00:00")) {
// 						//NIGHTSHIFT - COMPARE OT IN WITH PREV DAY SCHED OUT IF 15 GREATER THAN 15 MINS
// 						$ot_start = $data[$x]['ot_fdate'] . " " . $data[$x]['ot_ftime'];
// 						$prev_sched_out = $date_out . " " . $time_out;
// 						//echo $ot_start . '<br/>';
// 						$datetime1 = date_create($ot_start);
// 						$datetime2 = date_create($prev_sched_out);
						
// 						$mins = round(($datetime2->format('U') - $datetime1->format('U')) / (60));

// 						if($mins > 15){
// 							if($dateInStr == 'NO DTR'){
// 								$dateIn = '';
// 							}else{
// 								$dateIn = substr($dateInStr, 11); //ACTUAL OT IN
// 							}
// 						}else{
// 							$dateIn = $data[$x]['ot_ftime']; //APPLIED OT IN
// 						}

// 					}else{
// 						//REGULARSHIFT - USE REG. OT RULES FOR NON-CROSSOVER
// 						if($dateInStr == 'NO DTR'){
// 							$dateIn = '';
// 						}else{
// 							$dateIn = substr($dateInStr, 11); //ACTUAL OT IN
// 						}
// 					}
// 				}else{
// 					$dateIn = $data[$x]['ot_ftime'];
// 				}

// 				if(!$dateIn) $dateIn = $data[$x]['ot_ftime'];


// 				if($dateOutStr == 'NO DTR'){
// 					$dateOut = '';
// 					$timeOut = '';
// 				}else{
// 					$dateOut = substr($dateOutStr, 0, 10);
// 					$timeOut = substr($dateOutStr, 11);
// 				}


// 				$datas[] = array('ot_id'=> $data[$x]['ot_id'], 'ot_emp_code' => $data[$x]['ot_emp_code'], 'ot_emp_name' => $data[$x]['ot_emp_name'], 'ot_fdate' => $data[$x]['ot_fdate'], 
// 						'ot_ftime' => $data[$x]['ot_ftime'], 'ot_tdate' => $data[$x]['ot_tdate'], 'ot_ttime' => $data[$x]['ot_ttime'], 'ot_ref_no_b' => $data[$x]['ot_ref_no_b'], 
// 						'ot_remarks' => $data[$x]['ot_remarks'], /*'ot_approved_by' => $row2['ot_approved_by'], 'ot_approved_date' => $row2['ot_approved_date'], */
// 						'ot_hours' => $data[$x]['ot_hours'], 'ot_remarks2' => $data[$x]['ot_remarks2'], 'ot_actIn' => $dateIn, 'ot_actOut' => $timeOut, 'actual_date_out'=> $dateOut, 'ot_purpose' => $data[$x]['ot_purpose'], 'ot_block' => $data[$x]['ot_block'], 'hol' => $hol);


// 			$x++;
// 		}
// 	}catch(PDOException $e) {
// 		//echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
// 		$datas[] = "Something went wrong, Error: " . $e;
// 	}

// 	echo json_encode(utf8ize($datas));
// }

function getPendingActualOTs(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$fdate = $data['fdate'];
	$tdate = $data['tdate'];
	$userID = $data['userID'];
	$isRd = false;

	/*$rtable = $data['rtable'];
	$rno = $data['rno'];*/
	/*$myemplys = "";*/

	/*$fdate = '2019-05-01';
	$tdate = '2019-07-01';
	$userID = 'S04-035';
	$datas = array();*/

	// $fdate = '2024-01-01';
	// $tdate = '2025-07-01';


	$sql = "SELECT * FROM ot_details where ot_fdate BETWEEN '" . $fdate . "' AND '" . $tdate . "' and ot_status = 'X' and ot_emp_code IN (SELECT emp_code FROM employee_record WHERE approver_actual_ot_id = '" . $userID . "' OR (actual_ot_redirect = 'Y' AND actual_ot_redirect_id = '" . $userID . "'))";

	try{
		
		$db = getConnection(); 
		$data = array();

		$stmt = $db->query($sql);  
		$stmt->execute();
		while ( $row = $stmt->fetch()) {
		   	$data[] = $row;
		}

		$dataLength = sizeof($data) - 1;
		$x = 0;
		

		while($dataLength >= $x){
			$ecode = $data[$x]['ot_emp_code'];

			
			$sql2 = "  SELECT (b.branch_code + ' - ' + b.branch_name) AS emp_branch
						FROM branch b
						JOIN comp201 a ON a.emp_branch = b.branch_code
						WHERE a.emp_code = ? ";
			
			$stmt2 = $db->prepare($sql2);
			$stmt2->execute(array($ecode));
			$row2 = $stmt2->fetch();
			$branch = $row2['emp_branch'];

			$sql3 = "SELECT * FROM holiday_table WHERE holiday_date = '".$data[$x]['ot_fdate']."' AND (branch = '".$branch."' OR branch = '--')";
			$stmt3 = $db->query($sql3);
			$row3 = $stmt3->fetch();
			
			if ($row3) {
				$isHol = true; // Holiday found, so it is a holiday.
			} else {
				$isHol = false; // No holiday found, so it is a regular day.
			}


			$sql = "SELECT DATENAME(WEEKDAY, '".$data[$x]['ot_fdate']."') AS day_name";
			$stmt = $db->prepare($sql);
			$stmt->execute();

			// Fetch the result as an associative array
			$row = $stmt->fetch(PDO::FETCH_ASSOC);
			$dateDay = $row['day_name'];

	

			$sql4 = "SELECT 
							CONVERT(TIME(0), day_in) AS time_in,
							CONVERT(TIME(0), day_out) AS time_out,
							day_type AS sched_type,
							day_code,
							group_code AS sched_grp_id
						FROM 
							group_schedule_hdr
						LEFT OUTER JOIN 
							comp201 ON group_schedule_hdr.group_code = comp201.schedule_code 
						WHERE 
							comp201.emp_code = ? 
							AND group_schedule_hdr.day_code = '".$dateDay."'";

			

			$db = getConnection();
			$stmt = $db->prepare($sql4);  
			$stmt->execute(array($userID));
			$row1 = $stmt->fetch();

			if ($row1) {
				if ($row1['sched_type'] == "RD" || $row1['sched_type'] == "OS") {
					$isRd = true; // It is a rest day or off shift
				} else {
					$isRd = false; // It is a regular working day
				}
			}
			
			/*
			if(strtoupper($ecode[0]) == 'S' || strtoupper($ecode[0]) == 'A' || strtoupper($ecode[0]) == 'K'){
				$emp = substr($ecode, 1);
			}else{
				$emp = $ecode;
			}
			//$emp = convertID($ecode);
			*/

			// if($ecode == 'S04-035' || $ecode == 'S00-039' || $ecode == 'A97-079' || $ecode == 'S86-008'){
			// 	$emp = substr($ecode, 1);
			// }else{
			// 	$emp = convertID($ecode);
			// }

			// $sql4 = "SELECT emp_branch FROM comp201 WHERE emp_code = ?";
			// $db4 = null;
			// $db4 = getPayrollDataSource($ecode);
			// $stmt4 = $db4->prepare($sql4);
			// $stmt4->execute(array($emp));
			// $row4 = $stmt4->fetch();
			// $branch = $row4['emp_branch'];

			$db2 = null;
			$db2 = getPayrollDataSource($ecode);
			// $db1 = null;
			// $db1 = getConnection();
				
			// 	$sql = "SELECT * from holiday_table where holiday_date = '" . $data[$x]['ot_fdate'] . "' AND (branch = '" . $branch . "' OR branch = '--')";
			$hol = $sql;
			// 	$stmt4 = $db1->query($sql);
			// 	$row4 = $stmt4->fetch(PDO::FETCH_NUM);
			// 	if($row4[0] > 0){
			// 		$isHol = true;
			// 	}else{
			// 		$isHol = false;
			// 	}
				if(date('A', strtotime($data[$x]['ot_tdate'] . ' ' . $data[$x]['ot_ttime'])) == "AM"){
					//FIRST OUT
					$sql = "SELECT func_get_in('" . $ecode . "', '" . $data[$x]['ot_fdate'] . "') AS 'IN', (SELECT FIRST dateformat(dtr_time,'hh:nn') FROM dtr_data_log WHERE dtr_code = '" . $ecode. "' AND dtr_date = '" . $data[$x]['ot_tdate'] . "' AND dtr_mode = 'O') AS 'OUT' FROM dummy";
					$stmt3 = $db2->query($sql);
					$stmt3->execute();
					$row3 = $stmt3->fetch();
					

					$dateFlag = substr($row3['IN'], 0, 2);
					$dateInStr = substr($row3['IN'],2);
					$dateOutStr = $data[$x]['ot_tdate'] . ' ' . $row3['OUT'];
				}else{
					//LAST OUT
					$sql = "SELECT func_get_in('" .$ecode . "', '" . $data[$x]['ot_fdate'] . "') AS 'IN', func_get_out('" . $ecode. "', '" . $data[$x]['ot_tdate'] . "') AS 'OUT' FROM dummy";
					$stmt3 = $db2->query($sql);
					$stmt3->execute();
					$row3 = $stmt3->fetch();

					$dateFlag = substr($row3['IN'], 0, 2);
					$dateInStr = substr($row3['IN'],2);
					$dateOutStr = $row3['OUT'];
				}


				if($isRd || $isHol ){	
					//1
					$prevDate = date('Y-m-d', strtotime('-1 day', strtotime($data[$x]['ot_fdate'])));
					$sql = "SELECT work_date, time_in, date_out, time_out FROM emp_work_sched WHERE emp_code = '" . $ecode . "' AND work_date = '" . $prevDate . "'";
					$stmt = $db2->query($sql);
					$stmt->execute();
					if($row4 = $stmt->fetch()){
						$time_in = $row4['time_in'];
						$date_out = $row4['date_out'];
						$time_out = $row4['time_out'];
					}else{
						$prevDay = date("l", strtotime($prevDate));
						$sql = "SELECT b.day_in, b.day_out FROM comp201 a, group_schedule_dtl b WHERE a.emp_code = '" . $ecode . "' AND b.group_code = a.schedule_code AND b.day_code = '" . $prevDay . "'";
						$stmt = $db2->query($sql);
						$stmt->execute();
						$row4 = $stmt->fetch();
						$time_in = $row4['day_in'];
						$date_out = $data[$x]['ot_fdate'];
						$time_out = $row4['day_out'];
					}

					if (strtotime($time_in) >= strtotime("16:00:00")) {
						//NIGHTSHIFT - COMPARE OT IN WITH PREV DAY SCHED OUT IF 15 GREATER THAN 15 MINS
						$ot_start = $data[$x]['ot_fdate'] . " " . $data[$x]['ot_ftime'];
						$prev_sched_out = $date_out . " " . $time_out;
						//echo $ot_start . '<br/>';
						$datetime1 = date_create($ot_start);
						$datetime2 = date_create($prev_sched_out);
						
						$mins = round(($datetime2->format('U') - $datetime1->format('U')) / (60));

						if($mins > 15){
							if($dateInStr == 'NO DTR'){
								$dateIn = '';
							}else{
								$dateIn = substr($dateInStr, 11); //ACTUAL OT IN
								
								
							}
						}else{
							$dateIn = $data[$x]['ot_ftime']; //APPLIED OT IN
						}

					}else{
						//REGULARSHIFT - USE REG. OT RULES FOR NON-CROSSOVER
						if($dateInStr == 'NO DTR'){
							$dateIn = '';
						}else{
							$dateIn = substr($dateInStr, 11); //ACTUAL OT IN
							$sql4 = "SELECT TOP 1 *
							FROM dtr_log
							where dtr_id= ?
							AND dtr_date = ?
							AND dtr_mode ='IN'";
						
							$stmt4 = $db->prepare($sql4);
							$stmt4->execute(array($ecode,$data[$x]['ot_fdate']));
							$row4 = $stmt4->fetch();

							if($row4){
								$timeIn = $row4['dtr_time'];
								
								if($timeIn>$data[$x]['ot_ftime']){
									$dateIn = $timeIn;
									$dateIn = substr(  $timeIn, 0, 5);
								}else{
									$dateIn = substr(  $data[$x]['ot_ftime'], 0, 5);
		
								}
							}else{
								// $dateIn = $data[$x]['ot_ftime'];
								$dateIn = substr(  $data[$x]['ot_ftime'], 0, 5);
							}
						}
					}
				}else{
					$dateIn = $data[$x]['ot_ftime'];
							
				}

				if(!$dateIn) $dateIn = $data[$x]['ot_ftime'];


				if($dateOutStr == 'NO DTR'){
					
							$sql5 = "SELECT TOP 1 *
							FROM dtr_log
							where dtr_id= ?
							AND dtr_date = ?
							AND dtr_mode ='OUT' 
							order by dtr_date desc;";
						
							$stmt5 = $db->prepare($sql5);
							$stmt5->execute(array($ecode,$data[$x]['ot_fdate']));
							$row5 = $stmt5->fetch();

							$dateOut = $row5['dtr_date'];
							$timeOut = $row5['dtr_time'];
							$dateOut = substr($dateOut, 0, 10);
							$timeOut = substr($timeOut, 11);

				}else{
					$dateOut = substr($dateOutStr, 0, 10);
					$timeOut = substr($dateOutStr, 11);
				}


				$datas[] = array('ot_id'=> $data[$x]['ot_id'], 'ot_emp_code' => $data[$x]['ot_emp_code'], 'ot_emp_name' => $data[$x]['ot_emp_name'], 'ot_fdate' => $data[$x]['ot_fdate'], 
						'ot_ftime' => $data[$x]['ot_ftime'], 'ot_tdate' => $data[$x]['ot_tdate'], 'ot_ttime' => $data[$x]['ot_ttime'], 'ot_ref_no_b' => $data[$x]['ot_ref_no_b'], 
						'ot_remarks' => $data[$x]['ot_remarks'], /*'ot_approved_by' => $row2['ot_approved_by'], 'ot_approved_date' => $row2['ot_approved_date'], */
						'ot_hours' => $data[$x]['ot_hours'], 'ot_remarks2' => $data[$x]['ot_remarks2'], 'ot_actIn' => $dateIn, 'ot_actOut' => $timeOut, 'actual_date_out'=> $dateOut, 'ot_purpose' => $data[$x]['ot_purpose'], 'ot_block' => $data[$x]['ot_block'], 'hol' => $hol);


			$x++;
		}
	}catch(PDOException $e) {
		//echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
		$datas[] = "Something went wrong, Error: " . $e;
	}

	echo json_encode(utf8ize($datas));
}
function getPendingActualOT(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$fdate = $data['fdate'];
	$tdate = $data['tdate'];
	$userID = $data['userID'];
	$isRd = false;
	$datas=array();


	/*$rtable = $data['rtable'];
	$rno = $data['rno'];*/
	/*$myemplys = "";*/

	/*$fdate = '2019-05-01';
	$tdate = '2019-07-01';
	$userID = 'S04-035';
	$datas = array();*/

	// $fdate = '2024-01-01';
	// $tdate = '2025-07-01';


	$sql = "SELECT * FROM ot_details where ot_fdate BETWEEN '" . $fdate . "' AND '" . $tdate . "' and ot_status = 'X' and ot_emp_code IN (SELECT emp_code FROM employee_record WHERE approver_actual_ot_id = '" . $userID . "' OR (actual_ot_redirect = 'Y' AND actual_ot_redirect_id = '" . $userID . "'))";

	try{
		
		$db = getConnection(); 
		$data = array();

		$stmt = $db->query($sql);  
		$stmt->execute();
		while ( $row = $stmt->fetch()) {
		   	$data[] = $row;
		}

		$dataLength = sizeof($data) - 1;
		$x = 0;
		

		while($dataLength >= $x){
			$ecode = $data[$x]['ot_emp_code'];

			
			$sql2 = "  SELECT (b.branch_code + ' - ' + b.branch_name) AS emp_branch
						FROM branch b
						JOIN comp201 a ON a.emp_branch = b.branch_code
						WHERE a.emp_code = ? ";
			
			$stmt2 = $db->prepare($sql2);
			$stmt2->execute(array($ecode));
			$row2 = $stmt2->fetch();
			$branch = $row2['emp_branch'];
			$stmt2->closeCursor(); 


			$sql3 = "SELECT * FROM holiday_table WHERE holiday_date = '".$data[$x]['ot_fdate']."' AND (branch = '".$branch."' OR branch = '--')";

			$stmt3 = $db->prepare($sql3);
			$stmt3->execute();
			$row3 = $stmt3->fetch();
			$stmt3->closeCursor();
			
			if ($row3) {
				$isHol = true; // Holiday found, so it is a holiday.
			} else {
				$isHol = false; // No holiday found, so it is a regular day.
			}


			$sql = "SELECT DATENAME(WEEKDAY, '".$data[$x]['ot_fdate']."') AS day_name";



			$stmt = $db->prepare($sql);
			$stmt->execute();
			$row = $stmt->fetch();
			$stmt3->closeCursor();
			$dateDay = $row['day_name'];

	

			$sql4 = "SELECT 
							CONVERT(TIME(0), day_in) AS time_in,
							CONVERT(TIME(0), day_out) AS time_out,
							day_type AS sched_type,
							day_code,
							group_code AS sched_grp_id
						FROM 
							group_schedule_hdr
						LEFT OUTER JOIN 
							comp201 ON group_schedule_hdr.group_code = comp201.schedule_code 
						WHERE 
							comp201.emp_code = ? 
							AND group_schedule_hdr.day_code = '".$dateDay."'";

			

			$db = getConnection();
			$stmt = $db->prepare($sql4);  
			$stmt->execute(array($userID));
			$row1 = $stmt->fetch();

			if ($row1) {
				if ($row1['sched_type'] == "RD" || $row1['sched_type'] == "OS") {
					$isRd = true; // It is a rest day or off shift
				} else {
					$isRd = false; // It is a regular working day
				}
			}
			
			/*
			if(strtoupper($ecode[0]) == 'S' || strtoupper($ecode[0]) == 'A' || strtoupper($ecode[0]) == 'K'){
				$emp = substr($ecode, 1);
			}else{
				$emp = $ecode;
			}
			//$emp = convertID($ecode);
			*/

			// if($ecode == 'S04-035' || $ecode == 'S00-039' || $ecode == 'A97-079' || $ecode == 'S86-008'){
			// 	$emp = substr($ecode, 1);
			// }else{
			// 	$emp = convertID($ecode);
			// }

			// $sql4 = "SELECT emp_branch FROM comp201 WHERE emp_code = ?";
			// $db4 = null;
			// $db4 = getPayrollDataSource($ecode);
			// $stmt4 = $db4->prepare($sql4);
			// $stmt4->execute(array($emp));
			// $row4 = $stmt4->fetch();
			// $branch = $row4['emp_branch'];

			$db2 = null;
			$db2 = getPayrollDataSource($ecode);
			// $db1 = null;
			// $db1 = getConnection();
				
			// 	$sql = "SELECT * from holiday_table where holiday_date = '" . $data[$x]['ot_fdate'] . "' AND (branch = '" . $branch . "' OR branch = '--')";
			$hol = $sql;
			// 	$stmt4 = $db1->query($sql);
			// 	$row4 = $stmt4->fetch(PDO::FETCH_NUM);
			// 	if($row4[0] > 0){
			// 		$isHol = true;
			// 	}else{
			// 		$isHol = false;
			// 	}
				if(date('A', strtotime($data[$x]['ot_tdate'] . ' ' . $data[$x]['ot_ttime'])) == "AM"){
					//FIRST OUT
					$sql = "SELECT func_get_in('" . $ecode . "', '" . $data[$x]['ot_fdate'] . "') AS 'IN', (SELECT FIRST dateformat(dtr_time,'hh:nn') FROM dtr_data_log WHERE dtr_code = '" . $ecode. "' AND dtr_date = '" . $data[$x]['ot_tdate'] . "' AND dtr_mode = 'O') AS 'OUT' FROM dummy";
					$stmt3 = $db2->query($sql);
					$stmt3->execute();
					$row3 = $stmt3->fetch();
					

					$dateFlag = substr($row3['IN'], 0, 2);
					$dateInStr = substr($row3['IN'],2);
					$dateOutStr = $data[$x]['ot_tdate'] . ' ' . $row3['OUT'];
				}else{
					//LAST OUT
					$sql = "SELECT func_get_in('" .$ecode . "', '" . $data[$x]['ot_fdate'] . "') AS 'IN', func_get_out('" . $ecode. "', '" . $data[$x]['ot_tdate'] . "') AS 'OUT' FROM dummy";
					$stmt3 = $db2->query($sql);
					$stmt3->execute();
					$row3 = $stmt3->fetch();

					$dateFlag = substr($row3['IN'], 0, 2);
					$dateInStr = substr($row3['IN'],2);
					$dateOutStr = $row3['OUT'];
				}


				if($isRd || $isHol ){	
					//1
					$prevDate = date('Y-m-d', strtotime('-1 day', strtotime($data[$x]['ot_fdate'])));
					$sql = "SELECT work_date, time_in, date_out, time_out FROM emp_work_sched WHERE emp_code = '" . $ecode . "' AND work_date = '" . $prevDate . "'";
					$stmt = $db2->query($sql);
					$stmt->execute();
					if($row4 = $stmt->fetch()){
						$time_in = $row4['time_in'];
						$date_out = $row4['date_out'];
						$time_out = $row4['time_out'];
					}else{
						$prevDay = date("l", strtotime($prevDate));
						$sql = "SELECT b.day_in, b.day_out FROM comp201 a, group_schedule_dtl b WHERE a.emp_code = '" . $ecode . "' AND b.group_code = a.schedule_code AND b.day_code = '" . $prevDay . "'";
						$stmt = $db2->query($sql);
						$stmt->execute();
						$row4 = $stmt->fetch();
						$time_in = $row4['day_in'];
						$date_out = $data[$x]['ot_fdate'];
						$time_out = $row4['day_out'];
					}

					if (strtotime($time_in) >= strtotime("16:00:00")) {
						//NIGHTSHIFT - COMPARE OT IN WITH PREV DAY SCHED OUT IF 15 GREATER THAN 15 MINS
						$ot_start = $data[$x]['ot_fdate'] . " " . $data[$x]['ot_ftime'];
						$prev_sched_out = $date_out . " " . $time_out;
						//echo $ot_start . '<br/>';
						$datetime1 = date_create($ot_start);
						$datetime2 = date_create($prev_sched_out);
						
						$mins = round(($datetime2->format('U') - $datetime1->format('U')) / (60));

						if($mins > 15){
							if($dateInStr == 'NO DTR'){
								$dateIn = '';
							}else{
								$dateIn = substr($dateInStr, 11); //ACTUAL OT IN
								
								
							}
						}else{
							$dateIn = $data[$x]['ot_ftime']; //APPLIED OT IN
						}

					}else{
						//REGULARSHIFT - USE REG. OT RULES FOR NON-CROSSOVER
						if($dateInStr == 'NO DTR'){
							$dateIn = '';
						}else{
							$dateIn = substr($dateInStr, 11); //ACTUAL OT IN
							$sql4 = "SELECT TOP 1 *
							FROM dtr_log
							where dtr_id= ?
							AND dtr_date = ?
							AND dtr_mode ='IN'";
						
							$stmt4 = $db->prepare($sql4);
							$stmt4->execute(array($ecode,$data[$x]['ot_fdate']));
							$row4 = $stmt4->fetch();

							if($row4){
								$timeIn = $row4['dtr_time'];
								
								if($timeIn>$data[$x]['ot_ftime']){
									$dateIn = $timeIn;
									$dateIn = substr(  $timeIn, 0, 5);
								}else{
									$dateIn = substr(  $data[$x]['ot_ftime'], 0, 5);
		
								}
							}else{
								// $dateIn = $data[$x]['ot_ftime'];
								$dateIn = substr(  $data[$x]['ot_ftime'], 0, 5);
							}
						}
					}
				}else{
					$dateIn = $data[$x]['ot_ftime'];
							
				}

				if(!$dateIn) $dateIn = $data[$x]['ot_ftime'];


				if($dateOutStr == 'NO DTR'){
					
							$sql5 = "SELECT TOP 1 *
							FROM dtr_log
							where dtr_id= ?
							AND dtr_date = ?
							AND dtr_mode ='OUT' 
							order by dtr_date desc;";
						
							$stmt5 = $db->prepare($sql5);
							$stmt5->execute(array($ecode,$data[$x]['ot_fdate']));
							$row5 = $stmt5->fetch();

							$dateOut = $row5['dtr_date'];
							$timeOut = $row5['dtr_time'];
							$dateOut = substr($dateOut, 0, 10);
							$timeOut = substr(  $timeOut, 0, 5);

				}else{
					$dateOut = substr($dateOutStr, 0, 10);
					$timeOut = substr($dateOutStr, 11);
				}


				$datas[] = array('ot_id'=> $data[$x]['ot_id'], 'ot_emp_code' => $data[$x]['ot_emp_code'], 'ot_emp_name' => $data[$x]['ot_emp_name'], 'ot_fdate' => $data[$x]['ot_fdate'], 
						'ot_ftime' => $data[$x]['ot_ftime'], 'ot_tdate' => $data[$x]['ot_tdate'], 'ot_ttime' => $data[$x]['ot_ttime'], 'ot_ref_no_b' => $data[$x]['ot_ref_no_b'], 
						'ot_remarks' => $data[$x]['ot_remarks'], /*'ot_approved_by' => $row2['ot_approved_by'], 'ot_approved_date' => $row2['ot_approved_date'], */
						'ot_hours' => $data[$x]['ot_hours'], 'ot_remarks2' => $data[$x]['ot_remarks2'], 'ot_actIn' => $dateIn, 'ot_actOut' => $timeOut, 'actual_date_out'=> $dateOut, 'ot_purpose' => $data[$x]['ot_purpose'], 'ot_block' => $data[$x]['ot_block'], 'hol' => $hol);


			$x++;
		}
	}catch(PDOException $e) {
		//echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
		$datas[] = "Something went wrong, Error: " . $e;
	}

	echo json_encode(utf8ize($datas));
}




function getEmpOTRetrieve($userID, $rtable, $rno){
	/*$userID, $rtable, $rno*/
	/*$userID = '14-031';
	$rtable = 'dept_code';
	$rno = 26;
*/
	$data = array();
	$data2 = array();
	$divID = "";
	$table = "division_list";
	if($rtable == 'div_code'){
		$table = "division_list";
	}else{
		$table = "department_list";
	}
		$sql = "SELECT * FROM " . $table . " where oic_code = '" . $userID . "'";
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		
		while($row = $stmt->fetch()){
			$data[] = $row;
		}
		$z = sizeof($data) - 1;

		if($z >= 0){
			$delim = ",";
			while($z >= 0){
				if($z == 0){
					$delim = "";
				}
				$divID = $divID . $data[$z]['id'] . $delim;
				
				$z--;
			}

			$sql = "SELECT emp_code FROM employee_record WHERE " . $rtable . " IN (" . $divID . ")";
			$db = null;
			$db = getConnection();
			$stmt = $db->query($sql);  
			$stmt->execute();

			while($row = $stmt->fetch()){
				$data2[] = $row;
			}
			$dataLength = sizeof($data2) - 1;
			$delim = "";
			$myemplys = "";
			while($dataLength >= 0){
				if($dataLength == 0){
					$delim = "";		
				}else{
					$delim = ",";
				}
				$row2 = $data2;
				
					$myemplys = $myemplys . "'" . $row2[$dataLength]['emp_code'] . "'" . $delim;
				
				$dataLength--;
			}
		}else{
			$data2 = getMyEmpListOT($userID, $rtable, $rno);
			$dataLength = sizeof($data2) - 1;
			$delim = "";
			$myemplys = "";
			while($dataLength >= 0){
				if($dataLength == 0){
					$delim = "";		
				}else{
					$delim = ",";
				}
				$row2 = $data2;
				
					$myemplys = $myemplys . "'" . $row2[$dataLength]['emp_code'] . "'" . $delim;
				
				$dataLength--;
			}
		}

	//echo json_encode($myemplys);
	return $myemplys;
	//echo $myemplys;
}

function printApplication(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$datas = array();
	$appID = $data['appID'];

	try{

	$sql = "SELECT * FROM app_personal_data WHERE applicant_id = '" . $appID . "'";
	$db = getConnection();
	$stmt = $db->query($sql);  
	$stmt->execute();
	$d1 = array();
	while($row = $stmt->fetch()){
		$d1[] = $row;
	}
	
	$sql = "SELECT * FROM app_awards WHERE applicant_id = '" . $appID . "'";
	$db = null;
	$db = getConnection();
	$stmt = $db->query($sql);  
	$stmt->execute();
	$d2 = array();
	while($row = $stmt->fetch()){
		$d2[] = $row;
	}
	$sql = "SELECT * FROM app_edu_background WHERE applicant_id = '" . $appID . "'";
	$db = null;
	$db = getConnection();
	$stmt = $db->query($sql);  
	$stmt->execute();
	$d3 = array();
	while($row = $stmt->fetch()){
		$d3[] = $row;
	}
	$sql = "SELECT * FROM app_fam_member WHERE applicant_id = '" . $appID . "'";
	$db = null;
	$db = getConnection();
	$stmt = $db->query($sql);  
	$stmt->execute();
	$d4 = array();
	while($row = $stmt->fetch()){
		$d4[] = $row;
	}
	$sql = "SELECT * FROM app_license_exam WHERE applicant_id = '" . $appID . "'";
	$db = null;
	$db = getConnection();
	$stmt = $db->query($sql);  
	$stmt->execute();
	$d5 = array();
	while($row = $stmt->fetch()){
		$d5[] = $row;
	}
	$sql = "SELECT * FROM app_other_detail WHERE applicant_id = '" . $appID . "'";
	$db = null;
	$db = getConnection();
	$stmt = $db->query($sql);  
	$stmt->execute();
	$d6 = array();
	while($row = $stmt->fetch()){
		$d6[] = $row;
	}
	$sql = "SELECT * FROM app_personal_ref WHERE applicant_id = '" . $appID . "'";
	$db = null;
	$db = getConnection();
	$stmt = $db->query($sql);  
	$stmt->execute();
	$d7 = array();
	while($row = $stmt->fetch()){
		$d7[] = $row;
	}
	$sql = "SELECT * FROM app_training WHERE applicant_id = '" . $appID . "'";
	$db = null;
	$db = getConnection();
	$stmt = $db->query($sql);  
	$stmt->execute();
	$d8 = array();
	while($row = $stmt->fetch()){
		$d8[] = $row;
	}
	$sql = "SELECT * FROM app_work_exp WHERE applicant_id = '" . $appID . "'";
	$db = null;
	$db = getConnection();
	$stmt = $db->query($sql);  
	$stmt->execute();
	$d9 = array();
	while($row = $stmt->fetch()){
		$d9[] = $row;
	}

	$datas = array('personal' => $d1, 'awards' => $d2, 'educ' => $d3, 'fam' => $d4, 'exam' => $d5, 'other' => $d6, 'ref' => $d7, 'training' => $d8, 'work' => $d9);

	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode(utf8ize($datas));
}

function OTSubmitPayroll(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$datas = $data['datas'];
	$stat = $data['status'];

	$Stime = date("H:i:s");
	$Sdate = date("Y-m-d");

	$dateTime = $Sdate .' '.  $Stime;
	$response = array();
	foreach ($datas as $data) {
		$afdate = convertDate($data->ot_act_fdate);
		$aftime = convertTime($data->ot_act_ftime);
		$atdate = convertDate($data->ot_act_tdate);
		$attime = convertTime($data->ot_act_ttime);
		$hours = $data->ot_hours;
		$remarks = $data->ot_remarks2;
		$id = (int)$data->ot_id;
		$div_head = $data->ot_div_head;

		$otHour = floor($hours);
			
		$otMin = $hours - $otHour;
		if ($otMin >= 0 && $otMin <= .24999) { $otMin = 0.0; }
		if ($otMin >= .25 && $otMin <= .49999) { $otMin = 0.25; }
		if ($otMin >= .50 && $otMin <= .74999) { $otMin = 0.50; }
		if ($otMin >= .75 && $otMin <= .99999) { $otMin = 0.75; }

		$otFloatValue = $otHour + $otMin;

		$otInMin = round($otMin * 60);
		$strOtHr = str_pad($otHour,2,'0',STR_PAD_LEFT).":".str_pad($otInMin,2,'0',STR_PAD_LEFT);

		

		$sql = "UPDATE ot_details set ot_act_fdate = '" . $afdate . "', ot_act_ftime = '" . $aftime . "', 
		ot_act_tdate = '" . $atdate . "', ot_act_ttime = '" . $attime . "', ot_hours = " . $otFloatValue . ", ot_remarks2 = '" . $remarks . "', 
		ot_status = '" . $stat . "', ot_submitted_date_time = '" . $dateTime . "', ot_block = 'N', ot_div_head = '" . $div_head . "'  WHERE ot_id = " . $id;

	  	try{
	  		$db = getConnection();
	  		$stmt = $db->query($sql);  
			$stmt->execute();
			
			if($stat == 'S'){
				$sqlOtDetails = "SELECT * FROM ot_details WHERE ot_id = ".$id;
				$stmt = $db->query($sqlOtDetails);
				$stmt->execute();
				
				$row = $stmt->fetch();
				$empId = $row['ot_emp_code'];

				$hrisId = $empId;
				$db_payroll = getPayrollDataSource($hrisId);
				//$empId = convertID($empId);
				$empId = hrisToPayrollID($hrisId);

				$sqlGetRate = "SELECT emp_rph FROM comp201 WHERE emp_code = '".$empId."'";
				$stmtPay = $db_payroll->query($sqlGetRate);
				$stmtPay->execute();

				$row = $stmtPay->fetch();

				$empHrRate = $row['emp_rph'];
				$otDate = $afdate;
				$otType = 'R';

				$rates = getOTRate($hrisId, $otDate);
				$otRateType = $rates['ot_code'];
				$otRate = floatval($rates['ot_rate']);
				$otRate2 = $empHrRate * $otRate;
				//NIGHT DIFF RATE
				$splitRate = getNdRate($otFloatValue, $afdate, $aftime);
				$ratePerHourND = $otRate2 * .10;

				$ndAmount = (float)$splitRate['ndRate'] * (float)$ratePerHourND;
				$ndHrs = sprintf('%02d:%02d', (float)$splitRate['ndRate'], fmod((float)$splitRate['ndRate'], 1) * 60);
				//$normalAmount = (float)$otRate * (float)$splitRate['normalRate'] * (float)$empHrRate;
				
				$otAmount = $otFloatValue * $otRate2;
				$db_payroll = null;
				$sqlPayroll = "INSERT INTO overtime_table (emp_code, ot_date, ot_type, ot_rate, ot_hrs, ot_amount, ot_rate_type, ot_approved, nd_amount, nd_hrs) VALUES ('".$empId."', '".$otDate."', '".$otType."', ".$otRate2.", '".$strOtHr."',".$otAmount.", '".$otRateType."', 'Y', ".$ndAmount.", '".$ndHrs."')";
				$db_payroll = getPayrollDataSource($hrisId);
				$stmtPay = $db_payroll->prepare($sqlPayroll);
				if($stmtPay->execute()){
					$response['message'] = "Successfuly";
				}else{
					$response['message'] = "Failed";
				}
				$db_payroll = null;
				/*$otAmount = $otRate * $otFloatValue * $empHrRate;
				

				$db_payroll = null;
				$sqlPayroll = "INSERT INTO overtime_table (emp_code, ot_date, ot_type, ot_rate, ot_hrs, ot_amount, ot_rate_type, ot_approved, nd_amount, nd_hrs) VALUES ('".$empId."', '".$otDate."', '".$otType."', ".$otRate2.", '".$strOtHr."',".$otAmount.", '".$otRateType."', 'Y', 0.00, '00:00:00')";
				$db_payroll = getPayrollDataSource($hrisId);
				$stmtPay = $db_payroll->prepare($sqlPayroll);
				if($stmtPay->execute()){
					$response['message'] = "Successfuly";
				}else{
					$response['message'] = "Failed";
				}*/
				
			}
	  	}catch(PDOException $e) {
			$response['message'] = $sql . '{"error":{"text":"'. $e->getMessage() .'"}}'; 
		}
	}

	echo json_encode($response);
}


function getOTRate($emp_code, $ot_date){
	date_default_timezone_set('Asia/Kuala_Lumpur');
	//Check for holiday
	$holidayType = "";
	$sql = "SELECT * FROM holiday_table WHERE holiday_date = ?";
	$db = null;
	$db = getPayrollDataSource($emp_code);
	$stmt = $db->prepare($sql);
	$stmt->execute(array($ot_date));
	if($row = $stmt->fetch()){
		$holidayType = $row['holiday_type'];
	}
	//Check employee Schedule
	$dayType = "RE"; //Default
	$sql = "SELECT day_type FROM emp_work_sched WHERE emp_code = ? and work_date = ?";
	$db = null;
	$db = getPayrollDataSource($emp_code);
	$stmt = $db->prepare($sql);
	$stmt->execute(array($emp_code, $ot_date));
	if($row = $stmt->fetch()){
		$dayType = $row['day_type'];
	}else{
		$dayCode = date('l', strtotime($ot_date));
		$sql = "SELECT b.day_type FROM comp201 a, group_schedule_dtl b WHERE a.schedule_code = b.group_code AND a.emp_code = ? AND day_code = ?";
		$db = null;
		$db = getPayrollDataSource($emp_code);
		$stmt = $db->prepare($sql);
		$stmt->execute(array($emp_code, $dayCode));
		if($row = $stmt->fetch()){
			$dayType = $row['day_type'];
		}
	}
	$ot_code = "A";
	//ASSESS
	if($holidayType == "" && $dayType == "RE"){
		//REGULAR A
		$ot_code = "A";
	}else if($holidayType == "" && $dayType == "RD"){
		//REST DAY 0
		$ot_code = "0";
	}else if($holidayType == "S" && $dayType == "RE"){
		//SPECIAL HOLIDAY REGULAR C
		$ot_code = "C";
	}else if($holidayType == "L" && $dayType == "RE"){
		//LEGAL HOLIDAY REGULAR D
		$ot_code = "D";
	}else if($holidayType == "S" && $dayType == "RD"){
		//SPECIAL HOLIDAY AND RESTDAY E
		$ot_code = "E";
	}else if($holidayType == "L" && $dayType == "RD"){
		//LEGAL HOLIDAY AND RESTDAY 4
		$ot_code = "4";
	}

	$sql = "SELECT ot_code, ot_rate FROM ot_table WHERE ot_code = ?";
	$db = null;
	$db = getPayrollDataSource($emp_code);
	$stmt = $db->prepare($sql);
	$stmt->execute(array($ot_code));
	$row = $stmt->fetch();

	return $row;
}

function getNdRate($approvedOTHrs, $fdate, $ftime){
	$data = array();
	$x = 0;
	$cHr = strtotime($fdate . " " . $ftime);
	$ndHrs = 0;
	$hrs = 0;
	$excessMinutes = ((float)$approvedOTHrs - (int)$approvedOTHrs) * 60;
	while((int)$approvedOTHrs > $x){
		$cHr = $cHr + 60*60;
		if(strtotime(date("H:i", $cHr)) > strtotime("22:00") || strtotime(date("H:i", $cHr)) <= strtotime("06:00")){
			$ndHrs++;
		}else{
			$hrs++;
		}
		$x++;
	}
	$cHr = strtotime("+{$excessMinutes} minutes", $cHr);
	$finalDate = date('Y-m-d H:i', $cHr);
	$finalDate = strtotime(date("H:i", strtotime($finalDate)));
	$excessMinutes = round($excessMinutes / 60, 2);
	if(strtotime(date("H:i", $finalDate)) >= strtotime("22:00") || strtotime(date("H:i", $finalDate)) <= strtotime("06:00")){
		//$ndHrs = $ndHrs + $excessMinutes;
		if(strtotime(date("H:i", $finalDate)) == strtotime("22:00")){
			$hrs = $hrs + $excessMinutes;
		}else{
			$ndHrs = $ndHrs + $excessMinutes;
		}
	}else{
		$hrs = $hrs + $excessMinutes;
	}
	$data = array('normalRate' => $hrs, 'ndRate' => $ndHrs);
	return $data;
}

function saveSubmitOT(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$datas = $data['datas'];

	$Stime = date("H:i:s");
	$Sdate = date("Y-m-d");

	$dateTime = $Sdate .' '.  $Stime;

	foreach ($datas as $data) {
		$afdate = $data->ot_act_fdate;
		$aftime = $data->ot_act_ftime;
		$atdate = $data->ot_act_tdate;
		$attime = $data->ot_act_ttime;
		$hours = $data->ot_hours;
		$remarks = $data->ot_remarks2;
		$id = $data->ot_id;
		$div_head = $data->ot_div_head;

		$otHour = floor($hours);
			
		$otMin = $hours - $otHour;
		if ($otMin >= 0 && $otMin <= .24999) { $otMin = 0.0; }
		if ($otMin >= .25 && $otMin <= .49999) { $otMin = 0.25; }
		if ($otMin >= .50 && $otMin <= .74999) { $otMin = 0.50; }
		if ($otMin >= .75 && $otMin <= .99999) { $otMin = 0.75; }

		$otFloatValue = $otHour + $otMin;

		$otInMin = round($otMin * 60);
		$strOtHr = str_pad($otHour,2,'0',STR_PAD_LEFT).":".str_pad($otInMin,2,'0',STR_PAD_LEFT);

		$sql = "UPDATE ot_details set ot_act_fdate = '" . $afdate . "', ot_act_ftime = '" . $aftime . "', ot_act_tdate = '" . $atdate . "', ot_act_ttime = '" . $attime . "', ot_hours = " . $otFloatValue . ", ot_remarks2 = '" . $remarks . "', ot_div_head = '" . $div_head . "', ot_block = 'Y' WHERE ot_id = " . $id;

	  	try{
	  		$db = getConnection();
	  		$stmt = $db->query($sql);  
			$stmt->execute();
			
	  	}catch(PDOException $e) {
			echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
		}
	}

	echo json_encode("Successfuly");
}


function OTSubmitPayroll_old(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$datas = $data['datas'];
	$stat = $data['status'];

	foreach ($datas as $data) {
		$afdate = $data->ot_act_fdate;
		$aftime = $data->ot_act_ftime;
		$atdate = $data->ot_act_tdate;
		$attime = $data->ot_act_ttime;
		$hours = $data->ot_hours;
		$remarks = $data->ot_remarks2;
		$id = $data->ot_id;

		$sql = "UPDATE ot_details set ot_act_fdate = '" . $afdate . "', ot_act_ftime = '" . $aftime . "', 
		ot_act_tdate = '" . $atdate . "', ot_act_ttime = '" . $attime . "', ot_hours = " . $hours . ", ot_remarks2 = '" . $remarks . "', 
		ot_status = '" . $stat . "'  WHERE ot_id = " . $id;
	  	try{
	  		$db = getConnection();
	  		$stmt = $db->query($sql);  
			$stmt->execute();
	  	}catch(PDOException $e) {
			echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
		}
	}

	echo json_encode("Successfuly");
}

function getOTClosed(){

	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$userID = $data['userID'];
	$sql2 = "SELECT TOP 500 id, ot_approved_by, ot_approved_date, ot_approved_dept, ot_approver_id, ot_ref_no_b from ot_series WHERE ot_approver_id = '" . $userID . "' ORDER BY id DESC";

	try{
		$db = getConnection();
		$data1 = array();
		$stmt = $db->query($sql2);  
		$stmt->execute();
		while ( $row = $stmt->fetch()) {
		   	$data1[] = $row;
		}
		
		$datas[] = $data1;
		
	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}
	echo json_encode(utf8ize($datas));
}

function getAllOTClosed(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$refno = $data['refno'];

	$sql = "SELECT * FROM ot_details WHERE ot_ref_no_b = '" . $refno . "'";

	try{
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();

		while($row=$stmt->fetch()){
			$data[] = $row;
		}

	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}
	
	echo json_encode($data);

}

function getOTApprovals(){
	/*$sql = "SELECT * FROM ot_header WHERE ot_hdr_status = 'FOR-APPROVAL' order by ot_crt_date DESC";*/
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$userID = $data['userID'];
	$status = $data['status'];
	$rtable = $data['rtable'];
	$rno = $data['rno'];
	
	$myemplys = "";

	$redirect = getRedirect($userID, 'ot');

	//$sql2 = "SELECT * FROM ot_header WHERE ot_hdr_status = '" . $status . "' and approver IN ('" . $userID . "' " . $redirect . ") order by id DESC";
	$sql2 = "SELECT TOP 500 * FROM ot_header WHERE (approver IN ('" . $userID . "') OR ot_crt_id IN (''" . $redirect . ")) AND ot_hdr_status = '" . $status . "' order by id DESC";

	$data = array();
	$db = getConnection();
	$stmt = $db->query($sql2);  
	$stmt->execute();
	
	/*while ( $row = $stmt->fetch()) {
		array_filter($row);
		$data1[] = $row;
	}*/
		
	while ( $row = $stmt->fetch()) {
		if($row['ot_hdr_status'] == 'FA'){
			$db = null;
			$sql2 = "SELECT COUNT(*) as num FROM ot_details WHERE ot_status = 'FA' and ot_hdr_id = " . $row[0];
			$db = getConnection();
			$stmt2 = $db->query($sql2);  
			$stmt2->execute();
			$row2 = $stmt2->fetch();
			if($row2[0] != 0){
				array_filter($row);
				$data[] = $row;
			}
		}else{
			array_filter($row);
			$data[] = $row;
		}
	}

	echo json_encode($data);
}

function idntfyRedirect(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$userID = $data['userID'];

	$sql = "SELECT redirect_id FROM Employee_list WHERE u_code = '" . $userID . "'";

	try {
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		$row = $stmt->fetch();

		$red = $row['redirect_id'];
		
	} catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode($red);


}

function updateRedirect(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$red = $data['red'];
	$userID = $data['userID'];

	$sql = "UPDATE Employee_list SET redirect_id = '" . $red . "' WHERE u_code = '" . $userID . "'";

	try {
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		
		$response = "DONE";
	} catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode(utf8ize($response));
}
function getOTDetails(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$hdrID = $data['appID'];

	$sql = "SELECT * FROM ot_details where ot_hdr_id = " . $hdrID . " and ot_status = 'FA'";

	try {
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while ( $row = $stmt->fetch()) {
			array_filter($row);
		    $data[] = $row;
		}
		$db = null;
	} catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}
	echo json_encode($data);

}

function getOTDetailsHist(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$hdrID = $data['appID'];

	$sql = "SELECT * FROM ot_details where ot_hdr_id = " . $hdrID;

	try {
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while ( $row = $stmt->fetch()) {
			array_filter($row);
		    $data[] = $row;
		}
		$db = null;
	} catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}
	echo json_encode($data);

}


function OTCancel(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$id = $data['id'];

	$sql = "UPDATE ot_header SET ot_hdr_status = 'C' WHERE id = " . $id;

	try{
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();

		$sql = "UPDATE ot_details SET ot_status = 'C' where ot_hdr_id = " . $id;
		$stmt = $db->query($sql);  
		$stmt->execute();

		$response = "ok";
	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode(utf8ize($response));
}


function OTAction(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$passedOT = $data['passedOT'];
	$failedOT = $data['failedOT'];

	$userID = $data['userID'];
	$userName = $data['userName'];
	$dept = $data['dept'];
	$dateToday = date("Y-m-d");
	$otsID = $userID . date("YmdHis");

	$data = array();
	$names = "";


	$sql = "INSERT INTO ot_series(ot_session_id, ot_approved_by, ot_approved_date, ot_approver_id, ot_approved_dept) VALUES(?, ?, ?, ?, ?)";

	try{

		$db = getConnection();
		$stmt = $db->prepare($sql);  
		$stmt->execute(array($otsID, $userName, $dateToday, $userID, $dept));

		$sql = "SELECT ot_ref_no_b from ot_series WHERE ot_session_id = ?";

		$stmt = $db->prepare($sql);  
		$stmt->execute(array($otsID));

		$row = $stmt->fetch();
		$ot_ref_no_b = $row['ot_ref_no_b'];

		foreach($passedOT as $passed){
			$sql = "UPDATE ot_details SET ot_status = ?, ot_remarks = ?, ot_ref_no_b = ? WHERE ot_id = ?";
			$db = null;
			$db = getConnection();
			$stmt = $db->prepare($sql);  
			$stmt->execute(array($passed->ot_status, $passed->ot_remarks, $ot_ref_no_b, (int)$passed->ot_id));
		}

		foreach($failedOT as $failed){
			$sql = "UPDATE ot_details SET ot_auth_block = ?, ot_remarks = ?, ot_ref_no_b = ?, ot_auth_block_date = CONVERT(datetime, GETDATE()) WHERE ot_id = ?";
			$db = null;
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute(array('Y', $failed->ot_remarks, $ot_ref_no_b, $failed->ot_id));

			$names = "<div> OT Applicant: <strong>" . $failed->ot_emp_name . "</strong><br/> OT Date: <strong>" . $failed->ot_fdate . "</strong><br/>OT Time: <strong>" . $failed->ot_ftime . " - " . $failed->ot_ttime . "</strong><br/></div>" . $names;

			applicationBlock($userID, $userName, $names, 'ot');
		}

		//Check ot_hdr_id
		foreach($passedOT as $passed){
			$sql = "SELECT COUNT(*) AS num FROM ot_details WHERE ot_hdr_id = ? AND ot_status = ?" ;
			$db = null;
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute(array((int)$passed->ot_hdr_id, 'FA'));
			$row = $stmt->fetch();

			if($row['num'] == 0){
				$sql2 = "UPDATE ot_header SET ot_hdr_status = ? WHERE id = ?";
				$db2 = null;
				$db2 = getConnection();
				$stmt2 = $db2->prepare($sql2);
				$stmt2->execute(array('CL', (int)$passed->ot_hdr_id));
			}
		}

		$data['message'] = $ot_ref_no_b;
	}catch(PDOException $e) {
		$data['message'] = "Error: " . $e->getMessage() . $sql; 
	}

	//echo json_encode($ot_ref_no_b);
	echo json_encode($data);
}

function showOTGroup(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$ids = $data['ids'];

	$data = array();
	foreach ($ids as $id) {
		$sql = "SELECT * FROM ot_details where ot_hdr_id = " . $id . " and ot_status = 'FA'";

		try{	
			//$data = array();
			$db = getConnection();
			$stmt = $db->query($sql);  
			$stmt->execute();
			while ( $row = $stmt->fetch()) {
			    $data[] = $row;
			}
		}catch(PDOException $e) {
			echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
		}
	}
	echo json_encode(utf8ize($data));
}
//OFFICIAL BUSINESS APPROVAL
function getOBApprovals(){
	/*$sql = "SELECT * FROM ot_header WHERE ot_hdr_status = 'FOR-APPROVAL' order by ot_crt_date DESC";*/
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	//$status = $data['status'];
	$rtable = $data['rtable'];
	$rno = $data['rno'];
	$userID = $data['userID'];
	
	/*$status = 'FA';
	$rtable = 'div_code';
	$rno = 17;
	$userID = '16-024';*/
	
	$myemplys = "";

	$redirect = getRedirect($userID, 'ob');
	
	$threeMonthsAgo = date('Y-m-d', strtotime('-3 months'));

	//$sql = "SELECT * FROM ob_header WHERE ob_hdr_status IN ('FA', 'CL') and approver IN ('" . $userID . "' " . $redirect . ") order by id DESC";
	$sql = "SELECT * FROM ob_header WHERE (approver IN ('" . $userID . "') OR ob_crt_id IN (''" . $redirect . ")) AND ob_hdr_status IN ('FA', 'CL') AND ob_crt_date >= '" . $threeMonthsAgo . "' order by id DESC";

	$data = array();
	$db = getConnection();
	$stmt = $db->query($sql);  
	$stmt->execute();
	while ( $row = $stmt->fetch()) {
		if($row['ob_hdr_status'] == 'FA'){
			$db = null;
			$sql2 = "SELECT COUNT(*) as num FROM ob_details WHERE ob_status = 'FA' and ob_hdr_id = " . $row[0];
			$db = getConnection();
			$stmt2 = $db->query($sql2);  
			$stmt2->execute();
			$row2 = $stmt2->fetch();
			if($row2[0] != 0){
				array_filter($row);
				$data[] = $row;
			}
		}else{
			array_filter($row);
			$data[] = $row;
		}
		
	}
		$db = null;

	echo json_encode($data);


}

function showOBGroup(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$ids = $data['ids'];

	$data = array();
	foreach ($ids as $id) {
		$sql = "SELECT a.*, b.ob_crt_date FROM ob_details a, ob_header b where a.ob_hdr_id = b.id AND a.ob_hdr_id = " . $id . " and a.ob_status = 'FA'";
		try{
			$db = getConnection();
			$stmt = $db->query($sql);  
			$stmt->execute();
			while ( $row = $stmt->fetch()) {
			    $data[] = $row;
			}
		}catch(PDOException $e) {
			echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
		}
	}
	echo json_encode(utf8ize($data));
}

function getOBDetails(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$hdrID = $data['appID'];

	$sql = "SELECT * FROM ob_details where ob_hdr_id = " . $hdrID . " and ob_status = 'FA'";

	try {
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while ( $row = $stmt->fetch()) {
			array_filter($row);
		    $data[] = $row;
		}
		$db = null;
	} catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}
	echo json_encode($data);

}

function getOBDetailsHist(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$hdrID = $data['appID'];

	$sql = "SELECT * FROM ob_details where ob_hdr_id = " . $hdrID;

	try {
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while ( $row = $stmt->fetch()) {
			array_filter($row);
		    $data[] = $row;
		}
		$db = null;
	} catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}
	echo json_encode($data);

}

function OBCancel(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$id = $data['id'];

	$sql = "UPDATE ob_header SET ob_hdr_status = 'C' WHERE id = " . $id;

	try{
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();

		$sql = "UPDATE ob_details SET ob_status = 'C' where ob_hdr_id = " . $id;
		$stmt = $db->query($sql);  
		$stmt->execute();

		$response = "ok";
	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode(utf8ize($response));
}


function OBAction(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$passedOB = $data['passedOB'];
	$failedOB = $data['failedOB'];

	$userID = $data['userID'];
	$userName = $data['userName'];
	$dept = $data['dept'];
	$dateToday = date("Y-m-d");
	$obsID = $userID . date("YmdHis");

	$ob_ref_no_b = "";

	$Stime = date("H:i:s");
	$Sdate = date("Y-m-d");

	$dateTime = $Sdate .' '.  $Stime;
	$count = 0;
	$message = "";
	$names = "";

	$data = array();
	$sql = "INSERT INTO ob_series(ob_session_id, ob_approved_by, ob_approved_date, ob_approver_id, ob_approved_dept) VALUES(?, ?, ?, ?, ?)";

	try{
		$db = getConnection();
		$stmt = $db->prepare($sql);  
		$stmt->execute(array($obsID, $userName, $dateToday, $userID, $dept));

		$sql = "SELECT ob_ref_no_b from ob_series WHERE ob_session_id = ?";
		$db = null;
		$db = getConnection();
		$stmt = $db->prepare($sql);  
		$stmt->execute(array($obsID));

		$row = $stmt->fetch();
		$ob_ref_no_b = $row['ob_ref_no_b'];

		foreach($passedOB as $passed){
			$sql = "UPDATE ob_details SET ob_status = ?, ob_remarks = ?, ob_ref_no_b = ?, approved_date_time = ? WHERE ob_id = ?";
			$db = null;
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute(array($passed->ob_status, $passed->ob_remarks, $ob_ref_no_b, $dateTime, (int)$passed->ob_id));

			$sql = "INSERT INTO ob_table(emp_code, ob_date, remarks) VALUES(?, ?, ?)";
			$db = null;
			$emp_code = $passed->ob_emp_code;
			$db = getPayrollDataSource($emp_code);
			$stmt = $db->prepare($sql);
			$emp_code = hrisToPayrollID($emp_code);
			
			$stmt->execute(array($emp_code, convertDate($passed->ob_from_date), 'OB: ' . $passed->ob_purpose));
		}

		foreach($failedOB as $failed){
			$sql = "UPDATE ob_details SET ob_auth_block = ?, ob_remarks = ?, ob_ref_no_b = ?, ob_auth_block_date = CONVERT(datetime, GETDATE()) WHERE ob_id = ?";
			$db = null;
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute(array('Y', $failed->ob_remarks, $ob_ref_no_b, $failed->ob_id));

			$names = "<div> OB Applicant: <strong>" . $failed->ob_emp_name . "</strong><br/> OB Date/Time: <strong>" . $failed->ob_from_date . " " . $failed->ob_from_time .  " to " . $failed->ob_to_date . " " . $failed->ob_to_time .  "</strong><br/>OB Destination: <strong>" . $failed->ob_destination . "</strong><br/>OB Purpose: <strong>" . $failed->ob_purpose . "</strong><br/></div>" . $names;

			applicationBlock($userID, $userName, $names, 'ob');
		}

		foreach($passedOB as $passed){
			$sql = "SELECT COUNT(*) AS num FROM ob_details WHERE ob_hdr_id = ? AND ob_status = ?" ;
			$db = null;
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute(array((int)$passed->ob_hdr_id, 'FA'));
			$row = $stmt->fetch();

			if($row['num'] == 0){
				$sql2 = "UPDATE ob_header SET ob_hdr_status = ? WHERE id = ?";
				$db2 = null;
				$db2 = getConnection();
				$stmt2 = $db2->prepare($sql2);
				$stmt2->execute(array('CL', (int)$passed->ob_hdr_id));
			}
		}
		$data['message'] = $ob_ref_no_b;
	}catch(PDOException $e) {
		$data['message'] = "Something went wrong, Error: " . $e->getMessage(); 
	}

	echo json_encode($data);

}

///// CWS

function CWSAction(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$id = $data['id'];
	$status = $data['status'];
	$remarks = $data['remarks'];

	$userID = $data['userID'];
	$userName = $data['userName'];
	$dept = $data['dept'];

	$cwsDet = array();

	$Stime = date("H:i:s");
	$Sdate = date("Y-m-d");

	$dateTime = $Sdate .' '.  $Stime;

	$dateToday = date("Y-m-d");
	$cwssID = $userID . date("YmdHis");
	

	$msg = "";
	$sql = "INSERT INTO cws_series(cws_session_id, cws_approved_by, cws_approved_date, cws_approver_id, cws_approved_dept) VALUES('" . $cwssID . "', '" . $userName . "', '" . $dateToday . "', '" . $userID . "', '" . $dept . "')";

	try{
		$db = getConnection();
		$stmt = $db->prepare($sql);  
		$stmt->execute();
		

		$sql1 = "SELECT cws_ref_no_b FROM cws_series WHERE cws_session_id = '" . $cwssID . "'";
		try{
			$stmt = $db->prepare($sql1);  
			$stmt->execute();
			$row = $stmt->fetch();
			$cws_ref_no_b = $row['cws_ref_no_b'];

			$sql = "UPDATE cws_header SET cws_status = '" . $status . "', cws_remarks = '" . $remarks . "', cws_ref_no_b = '" . $cws_ref_no_b . "', approved_date_time = '" . $dateTime . "' WHERE id =" . $id;

			try{
				$stmt = $db->prepare($sql);  
				$stmt->execute();
				if($status == 'X'){

					$sql = "SELECT * FROM cws_details WHERE cws_header_id = (SELECT id FROM cws_header WHERE cws_ref_no_b = '" . $cws_ref_no_b . "')";
					$db = null;
					$db = getConnection();
					$stmt = $db->prepare($sql);  
					$stmt->execute();

					while ( $row = $stmt->fetch()) {
					    $cwsDet[] = $row;
					}

					$sql = "SELECT cws_crt_id FROM cws_header WHERE cws_ref_no_b = '" . $cws_ref_no_b . "'";
					$stmt = $db->prepare($sql);  
					$stmt->execute();
					$row = $stmt->fetch();
					$reqID = $row['cws_crt_id'];

					$x = sizeof($cwsDet) - 1;
					$y = 0;
					while ($x >= $y) {
						$ecode = $reqID;
						$db2 = getPayrollDataSource($ecode);
						$emp = hrisToPayrollID($ecode);

						$sql = "SELECT COUNT(*) AS num FROM emp_work_sched WHERE emp_code = '" . $emp . "' and work_date = '" . $cwsDet[$y]['cws_date'] . "'";
						$stmt = $db2->prepare($sql);  
						$stmt->execute();
						$row = $stmt->fetch();
						$num = $row['num'];
						if($num == 0){
							//NOT FOUND
							$sql = "INSERT INTO emp_work_sched(emp_code, work_date, time_in, date_out, time_out, day_code, day_type) 
							VALUES('" . $emp . "', '" . $cwsDet[$y]['cws_date'] . "', '" . checkTimeBlank($cwsDet[$y]['cws_change_in']) . "', '" . $cwsDet[$y]['cws_date'] . "', 
							'" . checkTimeBlank($cwsDet[$y]['cws_change_out']) . "', '" . $cwsDet[$y]['cws_day'] . "', '" . $cwsDet[$y]['cws_remarks'] . "')";
						}else{
							//FOUND RECORD
							$sql = "UPDATE emp_work_sched SET time_in = '" . $cwsDet[$y]['cws_change_in'] . "', time_out = '" . $cwsDet[$y]['cws_change_out'] . "' WHERE emp_code = '" . $emp . "' AND work_date = '" . $cwsDet[$y]['cws_date'] . "'";
						}

						$db2->beginTransaction();
						$stmt = $db2->prepare($sql);  
						$stmt->execute();
						$db2->commit();
						$db2 = null;
						

						$y++;
					}

					$msg = "You have successfuly Approved CWS Application!";
				}else{
					$msg = "You have successfuly Disapproved CWS Application!";
				}
			}catch(PDOException $e) {
				$db2->rollback();
				echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
			}

		}catch(PDOException $e) {
			echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
		}

	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}
	

	echo json_encode(utf8ize($msg));

}


// function CWSAction(){
// 	$app = Slim::getInstance();   
// 	$app->response()->header("Content-Type", "application/json");
// 	$post = json_decode($app->request()->getBody());
// 	$data = get_object_vars($post);
// 	$id = $data['id'];
// 	$status = $data['status'];
// 	$remarks = $data['remarks'];

// 	$userID = $data['userID'];
// 	$userName = $data['userName'];
// 	$dept = $data['dept'];

// 	$cwsDet = array();

// 	$Stime = date("H:i:s");
// 	$Sdate = date("Y-m-d");

// 	$dateTime = $Sdate .' '.  $Stime;

// 	$dateToday = date("Y-m-d");
// 	$cwssID = $userID . date("YmdHis");
	

// 	$msg = "";
// 	$sql = "INSERT INTO cws_series(cws_session_id, cws_approved_by, cws_approved_date, cws_approver_id, cws_approved_dept) VALUES('" . $cwssID . "', '" . $userName . "', '" . $dateToday . "', '" . $userID . "', '" . $dept . "')";

// 	try{
// 		$db = getConnection();
// 		$stmt = $db->prepare($sql);  
// 		$stmt->execute();
		

// 		$sql1 = "SELECT cws_ref_no_b FROM cws_series WHERE cws_session_id = '" . $cwssID . "'";
// 		try{
// 			$stmt = $db->prepare($sql1);  
// 			$stmt->execute();
// 			$row = $stmt->fetch();
// 			$cws_ref_no_b = $row['cws_ref_no_b'];

// 			$sql = "UPDATE cws_header SET cws_status = '" . $status . "', cws_remarks = '" . $remarks . "', cws_ref_no_b = '" . $cws_ref_no_b . "', approved_date_time = '" . $dateTime . "' WHERE id =" . $id;

// 			try{
// 				$stmt = $db->prepare($sql);  
// 				$stmt->execute();
// 				if($status == 'X'){

// 					$sql = "SELECT * FROM cws_details WHERE cws_header_id = (SELECT id FROM cws_header WHERE cws_ref_no_b = '" . $cws_ref_no_b . "')";
// 					$db = null;
// 					$db = getConnection();
// 					$stmt = $db->prepare($sql);  
// 					$stmt->execute();

// 					while ( $row = $stmt->fetch()) {
// 					    $cwsDet[] = $row;
// 					}

// 					$sql = "SELECT cws_crt_id FROM cws_header WHERE cws_ref_no_b = '" . $cws_ref_no_b . "'";
// 					$stmt = $db->prepare($sql);  
// 					$stmt->execute();
// 					$row = $stmt->fetch();
// 					$reqID = $row['cws_crt_id'];

// 					$x = sizeof($cwsDet) - 1;
// 					$y = 0;
// 					while ($x >= $y) {
// 						$ecode = $reqID;
// 						$db2 = getPayrollDataSource($ecode);
// 						$emp = hrisToPayrollID($ecode);

// 						$sql = "SELECT COUNT(*) AS num FROM emp_work_sched WHERE emp_code = '" . $emp . "' and work_date = '" . $cwsDet[$y]['cws_date'] . "'";
// 						$stmt = $db2->prepare($sql);  
// 						$stmt->execute();
// 						$row = $stmt->fetch();
// 						$num = $row['num'];
// 						if($num == 0){
// 							//NOT FOUND
// 							$sql = "INSERT INTO emp_work_sched(emp_code, work_date, time_in, date_out, time_out, day_code, day_type) 
// 							VALUES('" . $emp . "', '" . $cwsDet[$y]['cws_date'] . "', '" . checkTimeBlank($cwsDet[$y]['cws_change_in']) . "', '" . $cwsDet[$y]['cws_date'] . "', 
// 							'" . checkTimeBlank($cwsDet[$y]['cws_change_out']) . "', '" . $cwsDet[$y]['cws_day'] . "', '" . $cwsDet[$y]['cws_remarks'] . "')";
// 						}else{
// 							//FOUND RECORD
// 							$sql = "UPDATE emp_work_sched SET time_in = '" . $cwsDet[$y]['cws_change_in'] . "', time_out = '" . $cwsDet[$y]['cws_change_out'] . "' WHERE emp_code = '" . $emp . "' AND work_date = '" . $cwsDet[$y]['cws_date'] . "'";
// 						}

// 						$db2->beginTransaction();
// 						$stmt = $db2->prepare($sql);  
// 						$stmt->execute();
// 						$db2->commit();
// 						$db2 = null;
						

// 						$y++;
// 					}

// 					$msg = "You have successfuly Approved CWS Application!";
// 				}else{
// 					$msg = "You have successfuly Disapproved CWS Application!";
// 				}
// 			}catch(PDOException $e) {
// 				$db2->rollback();
// 				echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
// 			}

// 		}catch(PDOException $e) {
// 			echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
// 		}

// 	}catch(PDOException $e) {
// 		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
// 	}
	

// 	echo json_encode(utf8ize($msg));

// }


// function CWSAction(){
// 	$app = Slim::getInstance();   
// 	$app->response()->header("Content-Type", "application/json");
// 	$post = json_decode($app->request()->getBody());
// 	$data = get_object_vars($post);
// 	$id = $data['id'];
// 	$status = $data['status'];
// 	$remarks = $data['remarks'];

// 	$userID = $data['userID'];
// 	$userName = $data['userName'];
// 	$dept = $data['dept'];

// 	$cwsDet = array();

// 	$Stime = date("H:i:s");
// 	$Sdate = date("Y-m-d");

// 	$dateTime = $Sdate .' '.  $Stime;

// 	$dateToday = date("Y-m-d");
// 	$cwssID = $userID . date("YmdHis");
	

// 	$msg = "";
// 	$sql = "INSERT INTO cws_series(cws_session_id, cws_approved_by, cws_approved_date, cws_approver_id, cws_approved_dept) VALUES('" . $cwssID . "', '" . $userName . "', '" . $dateToday . "', '" . $userID . "', '" . $dept . "')";

// 	try{
// 		$db = getConnection();
// 		$stmt = $db->prepare($sql);  
// 		$stmt->execute();
		

// 		$sql1 = "SELECT cws_ref_no_b FROM cws_series WHERE cws_session_id = '" . $cwssID . "'";
// 		try{
// 			$stmt = $db->prepare($sql1);  
// 			$stmt->execute();
// 			$row = $stmt->fetch();
// 			$cws_ref_no_b = $row['cws_ref_no_b'];

// 			$sql = "UPDATE cws_header SET cws_status = '" . $status . "', cws_remarks = '" . $remarks . "', cws_ref_no_b = '" . $cws_ref_no_b . "', approved_date_time = '" . $dateTime . "' WHERE id =" . $id;

// 			try{
// 				$stmt = $db->prepare($sql);  
// 				$stmt->execute();
// 				if($status == 'X'){

// 					$sql = "SELECT * FROM cws_details WHERE cws_header_id = (SELECT id FROM cws_header WHERE cws_ref_no_b = '" . $cws_ref_no_b . "')";
// 					$db = null;
// 					$db = getConnection();
// 					$stmt = $db->prepare($sql);  
// 					$stmt->execute();

// 					while ( $row = $stmt->fetch()) {
// 					    $cwsDet[] = $row;
// 					}

// 					$sql = "SELECT cws_crt_id FROM cws_header WHERE cws_ref_no_b = '" . $cws_ref_no_b . "'";
// 					$stmt = $db->prepare($sql);  
// 					$stmt->execute();
// 					$row = $stmt->fetch();
// 					$reqID = $row['cws_crt_id'];

// 					$x = sizeof($cwsDet) - 1;
// 					$y = 0;
// 					while ($x >= $y) {
// 						$ecode = $reqID;
// 						$db2 = getPayrollDataSource($ecode);
// 						$emp = hrisToPayrollID($ecode);

// 						$sql = "SELECT COUNT(*) AS num FROM emp_work_sched WHERE emp_code = '" . $emp . "' and work_date = '" . $cwsDet[$y]['cws_date'] . "'";
// 						$stmt = $db2->prepare($sql);  
// 						$stmt->execute();
// 						$row = $stmt->fetch();
// 						$num = $row['num'];
// 						if($num == 0){
// 							//NOT FOUND
// 							$sql = "INSERT INTO emp_work_sched(emp_code, work_date, time_in, date_out, time_out, day_code, day_type) 
// 							VALUES('" . $emp . "', '" . $cwsDet[$y]['cws_date'] . "', '" . checkTimeBlank($cwsDet[$y]['cws_change_in']) . "', '" . $cwsDet[$y]['cws_date'] . "', 
// 							'" . checkTimeBlank($cwsDet[$y]['cws_change_out']) . "', '" . $cwsDet[$y]['cws_day'] . "', '" . $cwsDet[$y]['cws_remarks'] . "')";
// 						}else{
// 							//FOUND RECORD
// 							$sql = "UPDATE emp_work_sched SET time_in = '" . $cwsDet[$y]['cws_change_in'] . "', time_out = '" . $cwsDet[$y]['cws_change_out'] . "' WHERE emp_code = '" . $emp . "' AND work_date = '" . $cwsDet[$y]['cws_date'] . "'";
// 						}

// 						$db2->beginTransaction();
// 						$stmt = $db2->prepare($sql);  
// 						$stmt->execute();
// 						$db2->commit();
// 						$db2 = null;
						

// 						$y++;
// 					}

// 					$msg = "You have successfuly Approved CWS Application!";
// 				}else{
// 					$msg = "You have successfuly Disapproved CWS Application!";
// 				}
// 			}catch(PDOException $e) {
// 				$db2->rollback();
// 				echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
// 			}

// 		}catch(PDOException $e) {
// 			echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
// 		}

// 	}catch(PDOException $e) {
// 		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
// 	}
	

// 	echo json_encode(utf8ize($msg));

// }


function checkTimeBlank($time){
	if($time == '' || $time == null){
		return '00:00';
	}else{
		return $time;
	}
}

function CWSActionOLD(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$id = $data['id'];
	$status = $data['status'];
	$remarks = $data['remarks'];

	$userID = $data['userID'];
	$userName = $data['userName'];
	$dept = $data['dept'];

	$dateToday = date("Y-m-d");
	$cwssID = $userID . date("YmdHis");

	$sql = "INSERT INTO cws_series(cws_session_id, cws_approved_by, cws_approved_date, cws_approver_id, cws_approved_dept) VALUES('" . $cwssID . "', '" . $userName . "', '" . $dateToday . "', '" . $userID . "', '" . $dept . "')";

	try{
		$db = getConnection();
		$stmt = $db->prepare($sql);  
		$stmt->execute();
		

		$sql1 = "SELECT cws_ref_no_b FROM cws_series WHERE cws_session_id = '" . $cwssID . "'";
		try{
			$stmt = $db->prepare($sql1);  
			$stmt->execute();
			$row = $stmt->fetch();
			$cws_ref_no_b = $row['cws_ref_no_b'];

			$sql = "UPDATE cws_header SET cws_status = '" . $status . "', cws_remarks = '" . $remarks . "', cws_ref_no_b = '" . $cws_ref_no_b . "' WHERE id =" . $id;

			try{
				$stmt = $db->prepare($sql);  
				$stmt->execute();
				if($status == 'X'){
					$data = "You have successfuly Approved CWS Application!";
				}else{
					$data = "You have successfuly Disapproved CWS Application!";
				}
			}catch(PDOException $e) {
				echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
			}

		}catch(PDOException $e) {
			echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
		}

	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}
	

	echo json_encode($dept);

}

function getRedirect($empcode, $category){

	//$sql = "SELECT u_code FROM Employee_list WHERE redirect_id = '" . $empcode . "'";
	$sql = "";
	if($category == "ot"){
		$sql = "SELECT emp_code AS empID FROM employee_record WHERE ot_redirect = 'Y' AND ot_redirect_id = '" . $empcode . "'";
	}else if($category == "cws"){
		$sql = "SELECT emp_code AS empID FROM employee_record WHERE cws_redirect = 'Y' AND cws_redirect_id = '" . $empcode . "'";
	}else if($category == "ob"){
		$sql = "SELECT emp_code AS empID FROM employee_record WHERE ob_redirect = 'Y' AND ob_redirect_id = '" . $empcode . "'";
	}else if($category == "sus"){
		$sql = "SELECT emp_code AS empID FROM employee_record WHERE loa_redirect = 'Y' AND loa_redirect_id = '" . $empcode . "'";
	}else{
		$sql = "SELECT emp_code AS empID FROM employee_record WHERE loa_redirect = 'Y' AND loa_redirect_id = '" . $empcode . "'";
	}

	$db = getConnection();
	$stmt = $db->query($sql);  
	$stmt->execute();

	$data = array();
	$redirect = "";
	$delim = ",";
	while($row = $stmt->fetch()){
		$data[] = $row;
	}

	$redLength = sizeof($data) - 1;
	while ($redLength >= 0) {
		$redirect = $redirect . $delim . "'" . $data[$redLength]['empID'] . "'" ;
		if($redLength < 1){
			$delim = "";
		}
		
		$redLength--;
	}

	return $redirect;

}

function getRedirect1(){

	$empcode = '96-061';
	$sql = "SELECT u_code FROM Employee_list WHERE redirect_id = '" . $empcode . "'";

	$db = getConnection();
	$stmt = $db->query($sql);  
	$stmt->execute();

	$data = array();
	$redirect = "";
	$delim = ",";
	while($row = $stmt->fetch()){
		$data[] = $row;
	}

	$redLength = sizeof($data) - 1;
	while ($redLength >= 0) {
		$redirect = $redirect . "'" . $data[$redLength]['u_code'] . "'" . $delim;
		if($redLength < 1){
			$delim = "";
		}
		
		$redLength--;
	}

	echo $redirect;

}
function getCWSApprovals(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$rtable = $data['rtable'];
	$rno = $data['rno'];
	$userID = $data['userID'];
	
	$redirect = getRedirect($userID, 'cws');

	//$sql = "SELECT * FROM cws_header WHERE cws_status IN ('FA', 'D', 'X') and approver IN ('" . $userID . "'" . $redirect . ") order by cws_crt_date DESC";
	$sql = "SELECT * FROM cws_header WHERE (approver IN ('" . $userID . "') OR cws_crt_id IN (''" . $redirect . ")) AND cws_status IN ('FA', 'D', 'X') ORDER BY cws_crt_date DESC";
		
	$datas = array();
	$db = getConnection();
	$stmt = $db->query($sql);  
	$stmt->execute();
	while ( $row = $stmt->fetch()) {
		array_filter($row);
	    $datas[] = $row;
	}
		$db = null;
			

	echo json_encode(utf8ize($datas));
}

function updateCWS(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$id = $data['id'];
	$status = $data['status'];

	$sql = "UPDATE cws_header SET cws_status = '". $status . "' WHERE id = " . $id;

	try {

		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();

	} catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

}

function getDepartment(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$rno = $data['rno'];
	$rtable = $data['rtable'];

	if($rtable == 'company_code'){
		$table = 'Company_list';
		$column = 'comp_name';
	}else if($rtable == 'dept_code'){
		$table = 'department_list';
		$column = 'd_name';
	}else if($rtable == 'div_code'){
		$table = 'division_list';
		$column = 'di_name';
	}else if($rtable == 'sect_code'){
		$table = 'section_list';
		$column = 'sect_name';
	}

	$sql = "SELECT " . $column . " FROM " . $table . " WHERE id = " . $rno;

	try{
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		$row = $stmt->fetch();
		$name = $row[$column];


	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo str_replace('\\/', '/', json_encode($name));
}



function cwsSeries(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$refno = $data['refno'];

	$sql = "SELECT * FROM cws_series where cws_ref_no_b = '" . $refno . "'";
	try{
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while($row = $stmt->fetch()){
			$data[] = $row;
		}

	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode($data);
}

function obSeries(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$refno = $data['refno'];

	$sql = "SELECT * FROM ob_series where ob_ref_no_b = (SELECT TOP 1 ob_ref_no_b FROM ob_details where ob_hdr_id = " . $refno . ")";
	try{
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while($row = $stmt->fetch()){
			$data[] = $row;
		}

	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode($data);
}

function loaSeries(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$refno = $data['refno'];

	$sql = "SELECT * FROM loa_series where loa_ref_no_b = '" . $refno . "'";
	try{
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while($row = $stmt->fetch()){
			$data[] = $row;
		}

	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode($data);
}

function susSeries(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$refno = $data['refno'];

	$sql = "SELECT * FROM suspension_series where sus_ref_no_b = '" . $refno . "'";
	try{
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while($row = $stmt->fetch()){
			$data[] = $row;
		}

	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode($data);
}

function getDateToday(){
	date_default_timezone_set('Asia/Kuala_Lumpur');
	$dateToday = date('Y-m-d');

	echo json_encode($dateToday);

}

/////////////////////////////////////////REPORTS////////////////////////////////////////////////////////

function getDeptEmps($dept, $comp){
	$deptEmps = "";
	if($dept == 0){
			$sql = "SELECT emp_code FROM employee_record WHERE company_code = " . $comp;
		}else if($comp == 0){
			$sql = "SELECT emp_code FROM employee_record WHERE dept_code = " . $dept;
		}else{
			$sql = "SELECT emp_code FROM employee_record WHERE dept_code = " . $dept . " and company_code = " . $comp;
		}
		
		try{
			$emps = array();
			$db = getConnection();
			$stmt = $db->query($sql);
			$stmt->execute();
			while($row = $stmt->fetch()){
				$emps[] = $row;
			}


			$dataLength = sizeof($emps) - 1;
			$delim = "";
			while($dataLength >= 0){
				if($dataLength == 0){
					$delim = "";		
				}else{
					$delim = ",";
				}
				
				$deptEmps = $deptEmps . "'" . $emps[$dataLength]['emp_code'] . "'" . $delim;
				
				$dataLength--;
			}
		}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	return $deptEmps;
}

function getDivEmps($div, $comp){
	$divEmps = "";
	if($div == 0){
			$sql = "SELECT emp_code FROM employee_record WHERE company_code = " . $comp;
		}else if($comp == 0){
			$sql = "SELECT emp_code FROM employee_record WHERE div_code = " . $div;
		}else{
			$sql = "SELECT emp_code FROM employee_record WHERE div_code = " . $div . " and company_code = " . $comp;
		}
		
		try{
			$emps = array();
			$db = getConnection();
			$stmt = $db->query($sql);
			$stmt->execute();
			while($row = $stmt->fetch()){
				$emps[] = $row;
			}


			$dataLength = sizeof($emps) - 1;
			$delim = "";
			while($dataLength >= 0){
				if($dataLength == 0){
					$delim = "";		
				}else{
					$delim = ",";
				}
				
				$divEmps = $divEmps . "'" . $emps[$dataLength]['emp_code'] . "'" . $delim;
				
				$dataLength--;
			}
		}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	return $divEmps;
}

function getSectEmps($sect, $comp){
	$sectEmps = "";
	if($sect == 0){
		$sql = "SELECT emp_code FROM employee_record WHERE company_code = " . $comp;
	}else if($comp == 0){
		$sql = "SELECT emp_code FROM employee_record WHERE sect_code = " . $sect;
	}else{
		$sql = "SELECT emp_code FROM employee_record WHERE sect_code = " . $sect . " and company_code = " . $comp;
	}
		
	try{
		$emps = array();
		$db = getConnection();
		$stmt = $db->query($sql);
		$stmt->execute();
		while($row = $stmt->fetch()){
			$emps[] = $row;
		}


		$dataLength = sizeof($emps) - 1;
		$delim = "";
		while($dataLength >= 0){
			if($dataLength == 0){
				$delim = "";		
			}else{
				$delim = ",";
			}
			
			$sectEmps = $sectEmps . "'" . $emps[$dataLength]['emp_code'] . "'" . $delim;
			
			$dataLength--;
		}
	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	return $sectEmps;
}




function cwsReports(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$from = $data['from'];
	$to = $data['to'];
	$status = $data['status'];
	$sect = $data['sect'];
	$div = $data['div'];
	$dept = $data['dept'];
	$comp = $data['comp'];
	$emps = "";
	$allow = false;
	$obIDs = array();


	if($sect != 0 || $div != 0 || $dept != 0 || $comp != 0){
		//$deptEmps = getDeptEmps2($sect, $div, $dept, $comp);

		if($sect != 0){
			$emps = getSectEmps($sect, $comp);
		}else if($div != 0){
			$emps = getDivEmps($div, $comp);
		}else{
			$emps = getDeptEmps($dept, $comp);
		}

		if($emps != null){
			
			//$sql = "SELECT * FROM cws_header WHERE cws_eff_from between '" . $from . "' and '" . $to . "' and cws_status = '" . $status . "' and cws_crt_id IN(" . $emps . ") ORDER BY cws_crt_name, cws_eff_from ASC";
			$sql = "SELECT a.id, a.cws_crt_id, a.cws_crt_date, a.cws_ref_no, a.cws_status, a.cws_trx_no, a.dept_code, a.div_code, a.cws_eff_from, a.cws_eff_to, a.cws_remarks, a.cws_reason, a.report_to_id, a.cws_ref_no_b, a.approver, a.approved_date_time, UPPER(b.emp_lname) + ', ' + UPPER(b.emp_fname) AS cws_crt_name FROM cws_header a, employee_record b WHERE a.cws_crt_id = b.emp_code AND a.cws_eff_from between '" . $from . "' and '" . $to . "' and a.cws_status = '" . $status . "' and a.cws_crt_id IN(" . $emps . ") ORDER BY b.emp_lname, a.cws_eff_from ASC";
			$allow = true;

		}
		
	}else{
		//$sql = "SELECT * FROM cws_header WHERE cws_eff_from between '" . $from . "' and '" . $to . "' and cws_status = '" . $status . "' ORDER BY cws_crt_name, cws_eff_from ASC";
		$sql = "SELECT a.id, a.cws_crt_id, a.cws_crt_date, a.cws_ref_no, a.cws_status, a.cws_trx_no, a.dept_code, a.div_code, a.cws_eff_from, a.cws_eff_to, a.cws_remarks, a.cws_reason, a.report_to_id, a.cws_ref_no_b, a.approver, a.approved_date_time, UPPER(b.emp_lname) + ', ' + UPPER(b.emp_fname) AS cws_crt_name FROM cws_header a, employee_record b WHERE a.cws_crt_id = b.emp_code AND a.cws_eff_from between '" . $from . "' and '" . $to . "' and a.cws_status = '" . $status . "' ORDER BY b.emp_lname, a.cws_eff_from ASC";
		$allow = true;
	}


	$data = array();
	if($allow == true){
		try{
			
			$db = getConnection();
			$stmt = $db->query($sql);  
			$stmt->execute();
			while($row = $stmt->fetch()){
				$data[] = $row;
			}

		}catch(PDOException $e) {
			echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
		}
	}
	echo json_encode($data);


}

function leaveReports(){

	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$from = $data['from'];
	$to = $data['to'];
	$status = $data['status'];
	$sect = $data['sect'];
	$div = $data['div'];
	$dept = $data['dept'];
	$comp = $data['comp'];
	$emps = "";
	$allow = false;
	$obIDs = array();


	if($sect != 0 || $div != 0 || $dept != 0 || $comp != 0){
		//$deptEmps = getDeptEmps2($sect, $div, $dept, $comp);

		if($sect != 0){
			$emps = getSectEmps($sect, $comp);
		}else if($div != 0){
			$emps = getDivEmps($div, $comp);
		}else{
			$emps = getDeptEmps($dept, $comp);
		}

		if($emps != null){
			
			//$sql = "SELECT * FROM leave_table WHERE lv_fdate between '" . $from . "' and '" . $to . "' and lv_status = '" . $status . "' and lv_emp_code IN(" . $emps . ") ORDER BY lv_emp_name, lv_fdate ASC";
			$sql = "SELECT a.lv_id, a.lv_emp_code, a.lv_crt_date, a.lv_emp_div, a.lv_type, a.lv_fdate, a.lv_fhalf_day, a.lv_tdate, a.lv_thalf_day, a.lv_days, a.lv_reason, a.lv_pay, a.lv_status, a.dept_code, a.div_code, a.lv_ref_no, a.lv_remarks, a.lv_trx_no, a.approved_by, a.approved_date, a.approved_time, a.report_to_id, a.prev_bal, a.lv_ref_no_b, a.approver, a.approved_date_time, UPPER(b.emp_lname) + ', ' + UPPER(b.emp_fname) AS lv_emp_name, (SELECT TOP 1 leave_description FROM leave_type WHERE leave_code = lv_type) as leave_description FROM leave_table a, employee_record b WHERE a.lv_emp_code = b.emp_code AND a.lv_fdate between '" . $from . "' and '" . $to . "' and a.lv_status = '" . $status . "' AND a.lv_emp_code IN(" . $emps . ") ORDER BY b.emp_lname, a.lv_fdate ASC";
			$allow = true;
		}
		
	}else{
		//$sql = "SELECT * FROM leave_table WHERE lv_fdate between '" . $from . "' and '" . $to . "' and lv_status = '" . $status . "' ORDER BY lv_emp_name, lv_fdate ASC";
		$sql = "SELECT a.lv_id, a.lv_emp_code, a.lv_crt_date, a.lv_emp_div, a.lv_type, a.lv_fdate, a.lv_fhalf_day, a.lv_tdate, a.lv_thalf_day, a.lv_days, a.lv_reason, a.lv_pay, a.lv_status, a.dept_code, a.div_code, a.lv_ref_no, a.lv_remarks, a.lv_trx_no, a.approved_by, a.approved_date, a.approved_time, a.report_to_id, a.prev_bal, a.lv_ref_no_b, a.approver, a.approved_date_time, UPPER(b.emp_lname) + ', ' + UPPER(b.emp_fname) AS lv_emp_name, (SELECT TOP 1 leave_description FROM leave_type WHERE leave_code = lv_type) as leave_description FROM leave_table a, employee_record b WHERE a.lv_emp_code = b.emp_code AND a.lv_fdate between '" . $from . "' and '" . $to . "' and a.lv_status = '" . $status . "' ORDER BY b.emp_lname, a.lv_fdate ASC";
		$allow = true;
	}

	$data = array();
	if($allow == true){
		try{
			
			$db = getConnection();
			$stmt = $db->query($sql);  
			$stmt->execute();
			while($row = $stmt->fetch()){
				$data[] = $row;
			}

		}catch(PDOException $e) {
			echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
		}
	}
	echo json_encode($data);
}

function suspensionReports(){

	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$from = $data['from'];
	$to = $data['to'];
	$status = $data['status'];
	$sect = $data['sect'];
	$div = $data['div'];
	$dept = $data['dept'];
	$comp = $data['comp'];
	$emps = "";
	$allow = false;
	$obIDs = array();


	if($sect != 0 || $div != 0 || $dept != 0 || $comp != 0){
		//$deptEmps = getDeptEmps2($sect, $div, $dept, $comp);

		if($sect != 0){
			$emps = getSectEmps($sect, $comp);
		}else if($div != 0){
			$emps = getDivEmps($div, $comp);
		}else{
			$emps = getDeptEmps($dept, $comp);
		}

		if($emps != null){
			
			//$sql = "SELECT * FROM leave_table WHERE lv_fdate between '" . $from . "' and '" . $to . "' and lv_status = '" . $status . "' and lv_emp_code IN(" . $emps . ") ORDER BY lv_emp_name, lv_fdate ASC";
			$sql = "SELECT a.ss_id, a.ss_emp_code, a.ss_crt_date, a.ss_emp_div, a.ss_type, a.ss_fdate, a.ss_fhalf_day, a.ss_tdate, a.ss_thalf_day, a.ss_days, a.ss_reason, a.ss_pay, a.ss_status, a.dept_code, a.div_code, a.ss_ref_no, a.ss_remarks, a.ss_trx_no, a.approved_by, a.approved_date, a.approved_time, a.report_to_id, a.prev_bal, a.ss_ref_no_b, a.approver, a.approved_date_time, UPPER(b.emp_lname) + ', ' + UPPER(b.emp_fname) AS ss_emp_name, (SELECT TOP 1 leave_description FROM leave_type WHERE leave_code = ss_type) as suspension_description FROM suspension_header a, employee_record b WHERE a.ss_emp_code = b.emp_code AND a.ss_fdate between '" . $from . "' and '" . $to . "' and a.ss_status = '" . $status . "' AND a.ss_emp_code IN(" . $emps . ") ORDER BY b.emp_lname, a.ss_fdate ASC";
			$allow = true;
	
		}
		
	}else{
		//$sql = "SELECT * FROM leave_table WHERE lv_fdate between '" . $from . "' and '" . $to . "' and lv_status = '" . $status . "' ORDER BY lv_emp_name, lv_fdate ASC";
		$sql = "SELECT a.ss_id, a.ss_emp_code, a.ss_crt_date, a.ss_emp_div, a.ss_type, a.ss_fdate, a.ss_fhalf_day, a.ss_tdate, a.ss_thalf_day, a.ss_days, a.ss_reason, a.ss_pay, a.ss_status, a.dept_code, a.div_code, a.ss_ref_no, a.ss_remarks, a.ss_trx_no, a.approved_by, a.approved_date, a.approved_time, a.report_to_id, a.prev_bal, a.ss_ref_no_b, a.approver, a.approved_date_time, UPPER(b.emp_lname) + ', ' + UPPER(b.emp_fname) AS ss_emp_name, (SELECT TOP 1 leave_description FROM leave_type WHERE leave_code = ss_type) as suspension_description FROM suspension_header a, employee_record b WHERE a.ss_emp_code = b.emp_code AND a.ss_fdate between '" . $from . "' and '" . $to . "' and a.ss_status = '" . $status . "' ORDER BY b.emp_lname, a.ss_fdate ASC";
			$allow = true;
	}

	$data = array();
	if($allow == true){
		try{
			
			$db = getConnection();
			$stmt = $db->query($sql);  
			$stmt->execute();
			while($row = $stmt->fetch()){
				$data[] = $row;
			}

		}catch(PDOException $e) {
			echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
		}
	}
	echo json_encode($data);
}


function obReports(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$from = $data['from'];
	$to = $data['to'];
	$status = $data['status'];
	$sect = $data['sect'];
	$div = $data['div'];
	$dept = $data['dept'];
	$comp = $data['comp'];
	$emps = "";
	$allow = false;
	$obIDs = array();


	if($sect != 0 || $div != 0 || $dept != 0 || $comp != 0){
		//$deptEmps = getDeptEmps2($sect, $div, $dept, $comp);

		if($sect != 0){
			$emps = getSectEmps($sect, $comp);
		}else if($div != 0){
			$emps = getDivEmps($div, $comp);
		}else{
			$emps = getDeptEmps($dept, $comp);
		}

		if($emps != null){
			//$sql = "SELECT * FROM ob_details WHERE ob_from_date BETWEEN '" . $from . "' and '" . $to . "' and ob_emp_code IN (" . $emps . ") and ob_status = '" . $status . "' ORDER BY ob_emp_name, ob_from_date ASC";
			$sql = "SELECT a.ob_id, a.ob_emp_code, a.ob_from_date, a.ob_from_time, a.ob_to_date, a.ob_to_time, a.ob_destination, a.ob_purpose, a.ob_status, a.ob_remarks, a.ob_ref_no, a.ob_hdr_id, a.ob_crt_id, a.ob_ref_no_b, a.approved_date_time, UPPER(b.emp_lname) + ', ' + UPPER(b.emp_fname) AS ob_emp_name FROM ob_details a, employee_record b WHERE a.ob_emp_code = b.emp_code AND a.ob_from_date BETWEEN '" . $from . "' and '" . $to . "' and a.ob_status = '" . $status . "' AND a.ob_emp_code IN (" . $emps . ") ORDER BY b.emp_lname, a.ob_from_date ASC";
			$allow = true;
		}
		
	}else{
		//$sql = "SELECT * FROM ob_details WHERE ob_from_date BETWEEN '" . $from . "' and '" . $to . "' and ob_status = '" . $status . "' ORDER BY ob_emp_name, ob_from_date ASC";
		$sql = "SELECT a.ob_id, a.ob_emp_code, a.ob_from_date, a.ob_from_time, a.ob_to_date, a.ob_to_time, a.ob_destination, a.ob_purpose, a.ob_status, a.ob_remarks, a.ob_ref_no, a.ob_hdr_id, a.ob_crt_id, a.ob_ref_no_b, a.approved_date_time, UPPER(b.emp_lname) + ', ' + UPPER(b.emp_fname) AS ob_emp_name FROM ob_details a, employee_record b WHERE a.ob_emp_code = b.emp_code AND a.ob_from_date BETWEEN '" . $from . "' and '" . $to . "' and a.ob_status = '" . $status . "' ORDER BY b.emp_lname, a.ob_from_date ASC";
		$allow = true;
	}


	try{
		$db = getConnection();
		$stmt = $db->query($sql);  
		if($stmt->execute()){
			while($row = $stmt->fetch()){
				$obIDs[] = $row;

			}

		}
	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	$obIDsLenght = sizeof($obIDs) -1;
	$x = 0;
	$datas = array();
	while ( $x <= $obIDsLenght) {
		$sql = "SELECT * FROM ob_header WHERE id = " . $obIDs[$x]['ob_hdr_id'];
			$stmt = $db->query($sql);

			if($stmt->execute()){
				$row = $stmt->fetch();
				$datas[] = array('ob_crt_date' => $row['ob_crt_date'], 
						'ob_emp_code' => $obIDs[$x]['ob_emp_code'], 
						'ob_emp_name' => $obIDs[$x]['ob_emp_name'], 
						'ob_from_date' => $obIDs[$x]['ob_from_date'], 
						'ob_from_time' => $obIDs[$x]['ob_from_time'], 
						'ob_to_date' => $obIDs[$x]['ob_to_date'], 
						'ob_to_time' => $obIDs[$x]['ob_to_time'], 
						'ob_destination' => $obIDs[$x]['ob_destination'], 
						'ob_purpose' => $obIDs[$x]['ob_purpose'],
						'ob_status' => $obIDs[$x]['ob_status'], 
						'ob_remarks' => $obIDs[$x]['ob_remarks'],
						'approved_date_time' => $obIDs[$x]['approved_date_time']);
				
			}
		$x++;
	}


	echo json_encode(utf8ize($datas));
}

/*function obReports(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$from = $data['from'];
	$to = $data['to'];
	$status = $data['status'];
	$sect = $data['sect'];
	$div = $data['div'];
	$dept = $data['dept'];
	$comp = $data['comp'];
	$emps = "";
	$allow = false;
	$obIDs = array();


	if($sect != 0 || $div != 0 || $dept != 0 || $comp != 0){
		//$deptEmps = getDeptEmps2($sect, $div, $dept, $comp);

		if($sect != 0){
			$emps = getSectEmps($sect, $comp);
		}else if($div != 0){
			$emps = getDivEmps($div, $comp);
		}else{
			$emps = getDeptEmps($dept, $comp);
		}

		if($emps != null){
			$sql = "SELECT id, ob_crt_date FROM ob_header WHERE ob_crt_date between '" . $from . "' and '" . $to . "' and ob_crt_id IN (" . $emps . ") ORDER BY id ASC";
			$allow = true;
		}
		
	}else{
		$sql = "SELECT id, ob_crt_date FROM ob_header WHERE ob_crt_date between '" . $from . "' and '" . $to . "' ORDER BY id ASC";
		$allow = true;
	}


	try{
		$db = getConnection();
		$stmt = $db->query($sql);  
		if($stmt->execute()){
			while($row = $stmt->fetch()){
				$obIDs[] = $row;

			}

		}
	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	$obIDsLenght = sizeof($obIDs) -1;
	$x = 0;
	$datas = array();
	while ( $x <= $obIDsLenght) {
		$sql = "SELECT * FROM ob_details WHERE ob_hdr_id = " . $obIDs[$x]['id'] ." and ob_status = '" . $status ."'";
			$stmt = $db->query($sql);  
			if($stmt->execute()){

				while($row = $stmt->fetch()){
					$datas[] = array('ob_crt_date' => $obIDs[$x]['ob_crt_date'], 'ob_emp_code' => $row['ob_emp_code'], 'ob_emp_name' => $row['ob_emp_name'], 'ob_from_date' => $row['ob_from_date'], 'ob_from_time' => $row['ob_from_time'], 'ob_to_date' => $row['ob_to_date'], 'ob_to_time' => $row['ob_to_time'], 'ob_destination' => $row['ob_destination'], 'ob_purpose' => $row['ob_purpose'],'ob_status' => $row['ob_status'], 'ob_remarks' => $row['ob_remarks']);
				}
			}
		$x++;
	}


	echo json_encode(utf8ize($datas));
}*/

function otReports(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$from = $data['from'];
	$to = $data['to'];
	$status = $data['status'];
	$sect = (int)$data['sect'];
	$div = (int)$data['div'];
	$dept = (int)$data['dept'];
	$comp = (int)$data['comp'];


	$emps = "";
	$allow = false;
	$obIDs = array();


	if($sect != 0 || $div != 0 || $dept != 0 || $comp != 0){
		//$deptEmps = getDeptEmps2($sect, $div, $dept, $comp);

		if($sect != 0){
			$emps = getSectEmps($sect, $comp);
		}else if($div != 0){
			$emps = getDivEmps($div, $comp);
		}else{
			$emps = getDeptEmps($dept, $comp);
		}

		if($emps != null){
			//$sql = "SELECT * FROM ot_details WHERE ot_fdate between '" . $from . "' and '" . $to . "' and ot_emp_code IN (" . $emps . ") and ot_status = '" . $status ."' ORDER BY ot_emp_name, ot_fdate ASC";
			$sql = "SELECT a.ot_id, a.ot_emp_code, a.ot_fdate, a.ot_ftime, a.ot_tdate, a.ot_ttime, a.ot_purpose, a.ot_status, a.ot_remarks, a.ot_ref_no, a.ot_hdr_id, a.ot_crt_id, a.report_to_id, a.ot_dept_code, a.ot_div_code, a.ot_sect_code, a.ot_ref_no_b, a.ot_act_fdate, a.ot_act_ftime, a.ot_act_tdate, a.ot_act_ttime, a.ot_hours, a.ot_remarks2, a.ot_submitted_date_time, a.ot_block, a.ot_div_head, UPPER(b.emp_lname) + ', ' + UPPER(b.emp_fname) AS ot_emp_name FROM ot_details a, employee_record b WHERE a.ot_emp_code = b.emp_code AND a.ot_fdate BETWEEN '" . $from . "' and '" . $to . "' and a.ot_status = '" . $status ."' AND a.ot_emp_code IN (" . $emps . ") ORDER BY b.emp_lname, a.ot_fdate ASC";
			$allow = true;
		}
		
	}else{
		//$sql = "SELECT * FROM ot_details WHERE ot_fdate between '" . $from . "' and '" . $to . "' and ot_status = '" . $status ."' ORDER BY ot_emp_name, ot_fdate ASC";
		$sql = "SELECT a.ot_id, a.ot_emp_code, a.ot_fdate, a.ot_ftime, a.ot_tdate, a.ot_ttime, a.ot_purpose, a.ot_status, a.ot_remarks, a.ot_ref_no, a.ot_hdr_id, a.ot_crt_id, a.report_to_id, a.ot_dept_code, a.ot_div_code, a.ot_sect_code, a.ot_ref_no_b, a.ot_act_fdate, a.ot_act_ftime, a.ot_act_tdate, a.ot_act_ttime, a.ot_hours, a.ot_remarks2, a.ot_submitted_date_time, a.ot_block, a.ot_div_head, UPPER(b.emp_lname) + ', ' + UPPER(b.emp_fname) AS ot_emp_name FROM ot_details a, employee_record b WHERE a.ot_emp_code = b.emp_code AND a.ot_fdate BETWEEN '" . $from . "' and '" . $to . "' and a.ot_status = '" . $status ."' ORDER BY b.emp_lname, a.ot_fdate ASC";
		$allow = true;
	}

	try{

		$db = getConnection();
		$stmt = $db->query($sql);
		$otIDs = array();
		$datas = array();  
		if($stmt->execute()){
			while($row = $stmt->fetch()){
				$otIDs[] = $row;
			}

			$otIDsLenght = sizeof($otIDs) -1;
			$x = 0;
			
			if($otIDsLenght >= 0){
				while ( $x <= $otIDsLenght) {
				$sql = "SELECT * FROM ot_header WHERE id = " . $otIDs[$x]['ot_hdr_id'];
					$stmt = $db->query($sql);  
					if($stmt->execute()){

						while($row = $stmt->fetch()){
							$payrollCheck = otPayrollCheck($otIDs[$x]['ot_fdate'], $otIDs[$x]['ot_emp_code']);
							$inPayroll = $payrollCheck['inPayroll'];
							$source = $payrollCheck['source'];

							$datas[] = array('ot_crt_date' => $row['ot_crt_date'], 'ot_emp_code' => $otIDs[$x]['ot_emp_code'],
							 'ot_emp_name' => $otIDs[$x]['ot_emp_name'], 'ot_fdate' => $otIDs[$x]['ot_fdate'], 'ot_ftime' => $otIDs[$x]['ot_ftime'],
							 'ot_tdate' => $otIDs[$x]['ot_tdate'], 'ot_ttime' => $otIDs[$x]['ot_ttime'], 'ot_attime' => $otIDs[$x]['ot_act_ttime'], 'ot_purpose' => $otIDs[$x]['ot_purpose'],
							  'ot_status' => $otIDs[$x]['ot_status'], 'ot_remarks' => $otIDs[$x]['ot_remarks'], 'ot_remarks2' => $otIDs[$x]['ot_remarks2'],
							   'ot_hours' => $otIDs[$x]['ot_hours'], 'ot_submitted_date_time' => $otIDs[$x]['ot_submitted_date_time'], 'ot_id' => $otIDs[$x]['ot_id'], 'ot_block' => $otIDs[$x]['ot_block'], 'ot_payroll' => $payrollCheck, 'source' => $source);
							//$datas[] = $row;
						}
					}

				$x++;
				}
			}
			
		}
	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode(utf8ize($datas));
}

function otPayrollCheck($ot_date, $emp_code){
	/*$ot_date = "2018-08-23";
	$emp_code = "15-029";*/
	$data = array();
	$source = idntfyPayroll($emp_code);
	/*if(idntfy($emp_code) == "S"){
		$db = getConnectionDTRSH();
		$emp_code = substr($emp_code, 1);
		$source = "payroll_apc";
	}else if(idntfy($emp_code) == "A"){
		$db = getConnectionPAwli();
		$emp_code = substr($emp_code, 1);
		$source = "payroll_awli";
	}else{
		if(idntfyDB($emp_code)){
			$db = getConnectionDTR();
			$source = "payroll_new";
		}else{
			$db = getConnectionPCebu();
			$source = "payroll_cebu";
		}
	}*/
	//echo $emp_code . " <br/>";
	$emp_code2 = $emp_code;
	$db = null;
	$db = idntfyDB($emp_code);
	/*if($emp_code[0] == 'S' || $emp_code[0] == 'A' || $emp_code[0] == 'K'){
		$emp_code2 = substr($emp_code, 1);
	}*/
	$emp_code2 = convertID($emp_code);
	$sql = "SELECT count(*) as num FROM overtime_table WHERE emp_code = '" . $emp_code2 . "' AND ot_date = '" . $ot_date . "'";
	$stmt = $db->query($sql);
	if($stmt->execute()){
		$row = $stmt->fetch();
		$db = null;
		$data = array('inPayroll' => $row["num"], 'source' => $source);
		return $data;
	}

}

function getDeptEmps2($sec, $div, $dept, $comp){
	$deptEmps = "";
		if($sec == 0){
			$sql = "SELECT emp_code FROM employee_record WHERE sect_code = " . $sec;
		}
		else if($div == 0){
			$sql = "SELECT emp_code FROM employee_record WHERE div_code = " . $div;
		}
		else if($dept == 0){
			$sql = "SELECT emp_code FROM employee_record WHERE company_code = " . $comp;
		}else if($comp == 0){
			$sql = "SELECT emp_code FROM employee_record WHERE dept_code = " . $dept;
		}else{
			$sql = "SELECT emp_code FROM employee_record WHERE dept_code = " . $dept . " and company_code = " . $comp;
		}
		
		try{
			$emps = array();
			$db = getConnection();
			$stmt = $db->query($sql);
			$stmt->execute();
			while($row = $stmt->fetch()){
				$emps[] = $row;
			}


			$dataLength = sizeof($emps) - 1;
			$delim = "";
			while($dataLength >= 0){
				if($dataLength == 0){
					$delim = "";		
				}else{
					$delim = ",";
				}
				
				$deptEmps = $deptEmps . "'" . $emps[$dataLength]['emp_code'] . "'" . $delim;
				
				$dataLength--;
			}
		}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	return $deptEmps;
}

// function attendanceReports(){
// 	$app = Slim::getInstance();   
// 	$app->response()->header("Content-Type", "application/json");
// 	$post = json_decode($app->request()->getBody());
// 	$data = get_object_vars($post);

// 	$search = $data['search'];
// 	$dateFrom = convertDate($search->fdate);
// 	$dateTo = convertDate($search->tdate);
// 	$sect = (int)$data['sect'];
// 	$div = (int)$data['div'];
// 	$dept = (int)$data['dept'];
// 	$comp = (int)$data['comp'];

// 	$employees = array();
// 	$datas = array();
// 	$dtr = array();
// 	$remarks = array();

// 	$leaveData = array();
// 	$obData = array();
// 	$holData = array();
// 	$modes = array("I", "O");
// 	try{
// 		//if($sect != 0 || $div != 0 || $dept != 0 || $comp != 0){
// 			/*if($sect != 0){
// 				if($sect == 0){
// 					$sql = "SELECT a.emp_code FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT' AND a.company_code = " . $comp;
// 				}else if($comp == 0){
// 					$sql = "SELECT a.emp_code FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT' AND a.sect_code = " . $sect;
// 				}else{
// 					$sql = "SELECT a.emp_code FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT' AND a.sect_code = " . $sect . " and a.company_code = " . $comp;
// 				}
// 			}else if($div != 0){
// 				if($div == 0){
// 					$sql = "SELECT a.emp_code FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT' AND a.company_code = " . $comp;
// 				}else if($comp == 0){
// 					$sql = "SELECT a.emp_code FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT' AND a.div_code = " . $div;
// 				}else{
// 					$sql = "SELECT a.emp_code FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT' AND a.div_code = " . $div . " and a.company_code = " . $comp;
// 				}

// 			}else{
// 				if($dept == 0){
// 					$sql = "SELECT a.emp_code FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT' AND a.company_code = " . $comp;
// 				}else if($comp == 0){
// 					$sql = "SELECT a.emp_code FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT' AND a.dept_code = " . $dept;
// 				}else{
// 					$sql = "SELECT a.emp_code FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT' AND a.dept_code = " . $dept . " and a.company_code = " . $comp;
// 				}
// 			}*/

// 			if($sect != 0){
// 				$sql = "SELECT a.emp_code FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT' AND a.sect_code = " . $sect . " and a.company_code = " . $comp;
// 			}else if($div != 0){
// 				$sql = "SELECT a.emp_code FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT' AND a.div_code = " . $div . " and a.company_code = " . $comp;
// 			}else if($dept != 0){
// 				$sql = "SELECT a.emp_code FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT' AND a.dept_code = " . $dept . " and a.company_code = " . $comp;
// 			}else if($comp != 0){
// 				$sql = "SELECT a.emp_code FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT' AND a.company_code = " . $comp;
// 			}else{
// 				$sql = "SELECT a.emp_code FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT'";
// 			}

// 			$dbEmp = null;
// 			$dbEmp = getConnection();
// 			$stmtEmp = $dbEmp->query($sql);
// 			$stmtEmp->execute();
// 			while($rowEmp = $stmtEmp->fetch()){
// 				$emp_code = $rowEmp["emp_code"];
// 				$empID2 = convertID($emp_code);
// 				$datediff = strtotime($dateTo) - strtotime($dateFrom);
// 				$datediff = $datediff / (60 * 60 * 24);
// 				$currDate = $dateFrom;

// 				while($datediff >= 0){
// 					foreach ($modes as $mode) {
// 						$sql = "SELECT *, '' AS remarks FROM dtr_data_log WHERE dtr_date = '" . date('Y-m-d', strtotime($currDate)) . "' and dtr_code = '$emp_code' AND dtr_mode = '$mode' ORDER BY dtr_date ASC";
// 						$db = null;
// 						$db = getPayrollDataSource($emp_code);
// 						$stmt = $db->query($sql);
// 						$stmt->execute();
// 						$row = $stmt->fetchAll();
// 						if(sizeof($row) == 0){
// 							$dtr[] = array('dtr_code'=>$emp_code, 'dtr_date'=>date('Y-m-d', strtotime($currDate)), 'dtr_time'=>'-', 'dtr_mode'=>$mode, 'dtr_name'=>getEmpName2($emp_code, $empID2), 'dtr_day'=>date('l', strtotime($currDate)), 'remarks'=>'', 'with_logs' => 'NO');
// 						}else{
// 							$x = 0;
// 							while(sizeof($row) > $x){
// 								$dtr[] = array('dtr_code'=> $row[$x]['dtr_code'], 'dtr_date'=>$row[$x]['dtr_date'], 'dtr_time'=>$row[$x]['dtr_time'], 'dtr_mode'=>$row[$x]['dtr_mode'],'dtr_name'=>getEmpName2($emp_code, $empID2), 'dtr_day'=>date('l', strtotime($currDate)), 'remarks'=>'', 'with_logs'=>'YES');
// 								$x++;
// 							}
// 						}
// 					}
					
// 					$currDate = date('Y-m-d', strtotime($currDate . ' +1 day'));
// 					$datediff--;
// 				}

// 				$leaveSQL = "SELECT * FROM emp_applied_leave WHERE emp_code = '$emp_code' AND leave_date BETWEEN '$dateFrom' AND '$dateTo'";
// 				$db = null;
// 				$db = getPayrollDataSource($emp_code);
// 				$stmt = $db->query($leaveSQL);
// 				$stmt->execute();
// 				while($row = $stmt->fetch()){
// 					$leaveData[] = $row;
// 				}

// 				$obSQL = "SELECT * FROM ob_table WHERE emp_code = '$emp_code' AND ob_date BETWEEN '$dateFrom' AND '$dateTo'";
// 				$db = null;
// 				$db = getPayrollDataSource($emp_code);
// 				$stmt = $db->query($obSQL);
// 				$stmt->execute();
// 				while($row = $stmt->fetch()){
// 					$obData[] = $row;
// 				}

// 				$holSQL = "SELECT *, '$emp_code' AS emp_code FROM holiday_table WHERE holiday_date BETWEEN '$dateFrom' AND '$dateTo'";
// 				$db = null;
// 				$db = getConnection();
// 				$stmt = $db->query($holSQL);
// 				$stmt->execute();
// 				while($row = $stmt->fetch()){
// 					$holData[] = $row;
// 				}
// 			}
// 		/*}
// 		else{

// 		}*/

// 		$remarks = array("leave"=>$leaveData, "ob"=>$obData, "holiday"=>$holData);
// 		$datas = array("dtr"=>$dtr, "remarks"=>$remarks);

// 	}catch(PDOException $e){
// 		$datas["message"] = "Error: " . $e;
// 	}

// 	echo json_encode(utf8ize($datas));
// }

function attendanceReports(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$search = $data['search'];
	$dateFrom = convertDate($search->fdate);
	$dateTo = convertDate($search->tdate);
	$sect = (int)$data['sect'];
	$div = (int)$data['div'];
	$dept = (int)$data['dept'];
	$comp = (int)$data['comp'];

	$employees = array();
	$datas = array();
	$dtr = array();
	$remarks = array();

	$leaveData = array();
	$obData = array();
	$holData = array();
	$modes = array("IN", "OUT");
	try{
		//if($sect != 0 || $div != 0 || $dept != 0 || $comp != 0){
			/*if($sect != 0){
				if($sect == 0){
					$sql = "SELECT a.emp_code FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT' AND a.company_code = " . $comp;
				}else if($comp == 0){
					$sql = "SELECT a.emp_code FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT' AND a.sect_code = " . $sect;
				}else{
					$sql = "SELECT a.emp_code FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT' AND a.sect_code = " . $sect . " and a.company_code = " . $comp;
				}
			}else if($div != 0){
				if($div == 0){
					$sql = "SELECT a.emp_code FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT' AND a.company_code = " . $comp;
				}else if($comp == 0){
					$sql = "SELECT a.emp_code FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT' AND a.div_code = " . $div;
				}else{
					$sql = "SELECT a.emp_code FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT' AND a.div_code = " . $div . " and a.company_code = " . $comp;
				}

			}else{
				if($dept == 0){
					$sql = "SELECT a.emp_code FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT' AND a.company_code = " . $comp;
				}else if($comp == 0){
					$sql = "SELECT a.emp_code FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT' AND a.dept_code = " . $dept;
				}else{
					$sql = "SELECT a.emp_code FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT' AND a.dept_code = " . $dept . " and a.company_code = " . $comp;
				}
			}*/

			if($sect != 0){
				$sql = "SELECT a.emp_code FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT' AND a.sect_code = " . $sect . " and a.company_code = " . $comp;
			}else if($div != 0){
				$sql = "SELECT a.emp_code FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT' AND a.div_code = " . $div . " and a.company_code = " . $comp;
			}else if($dept != 0){
				$sql = "SELECT a.emp_code FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT' AND a.dept_code = " . $dept . " and a.company_code = " . $comp;
			}else if($comp != 0){
				$sql = "SELECT a.emp_code FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT' AND a.company_code = " . $comp;
			}else{
				$sql = "SELECT a.emp_code FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT'";
			}

			$dbEmp = null;
			$dbEmp = getConnection();
			$stmtEmp = $dbEmp->query($sql);
			$stmtEmp->execute();
			while($rowEmp = $stmtEmp->fetch()){
				$emp_code = $rowEmp["emp_code"];
				$empID2 = convertID($emp_code);
				$datediff = strtotime($dateTo) - strtotime($dateFrom);
				$datediff = $datediff / (60 * 60 * 24);
				$currDate = $dateFrom;

				while($datediff >= 0){
					foreach ($modes as $mode) {
						// For IN mode: get the first (earliest) time, for OUT mode: get the last (latest) time
						if($mode == "IN") {
							$sql = "SELECT TOP 1 *, '' AS remarks FROM dtr_log WHERE dtr_date = '" . date('Y-m-d', strtotime($currDate)) . "' AND dtr_id = '$emp_code' AND dtr_mode = '$mode' ORDER BY dtr_time ASC";
						} else {
							$sql = "SELECT TOP 1 *, '' AS remarks FROM dtr_log WHERE dtr_date = '" . date('Y-m-d', strtotime($currDate)) . "' AND dtr_id = '$emp_code' AND dtr_mode = '$mode' ORDER BY dtr_time DESC";
						}
						$db = null;
						$db = getConnection();
						$stmt = $db->query($sql);
						$stmt->execute();
						$row = $stmt->fetchAll();
						if(sizeof($row) == 0){
							// Set dtr_source to "-" for dates earlier than September 26, 2025
							$currentDateCheck = date('Y-m-d', strtotime($currDate));
							$cutoffDate = '2025-09-26';
							$sourcValue = ($currentDateCheck < $cutoffDate) ? '-' : '-';
							$dtr[] = array('dtr_id'=>$emp_code, 'dtr_date'=>date('Y-m-d', strtotime($currDate)), 'dtr_time'=>'-', 'dtr_mode'=>$mode,  'dtr_source'=>$sourcValue,'dtr_name'=>getEmpName2($emp_code, $empID2), 'dtr_day'=>date('l', strtotime($currDate)), 'remarks'=>'', 'with_logs' => 'NO');
						}else{
							$x = 0;
							while(sizeof($row) > $x){
								// Set dtr_source to "-" for dates earlier than September 26, 2025
								$currentDateCheck = date('Y-m-d', strtotime($currDate));
								$cutoffDate = '2025-09-26';
								$sourcValue = ($currentDateCheck < $cutoffDate) ? '-' : ($row[$x]['dtr_source'] === null ? 'Biometric / ID Card' : $row[$x]['dtr_source']);
								$dtr[] = array('dtr_id'=> $row[$x]['dtr_id'], 'dtr_date'=>$row[$x]['dtr_date'], 'dtr_time'=>$row[$x]['dtr_time'], 'dtr_mode'=>$row[$x]['dtr_mode'],'dtr_source' => $sourcValue,'dtr_name'=>getEmpName2($emp_code, $empID2), 'dtr_day'=>date('l', strtotime($currDate)), 'remarks'=>'', 'with_logs'=>'YES');
								$x++;
							}
						}
					}
					
					$currDate = date('Y-m-d', strtotime($currDate . ' +1 day'));
					$datediff--;
				}

				$leaveSQL = "SELECT * FROM leave_table JOIN leave_details ON leave_table.lv_id = leave_details.lv_hdr_id
				WHERE leave_table.lv_emp_code = '$emp_code' AND leave_table.lv_status ='X' AND leave_details.lv_date BETWEEN '$dateFrom' AND '$dateTo'";
				$db = null;
				$db = getConnection();
				$stmt = $db->query($leaveSQL);
				$stmt->execute();
				while($row = $stmt->fetch()){
					$leaveData[] = $row;
				}

				$obSQL = "SELECT * FROM ob_details WHERE ob_emp_code = '$emp_code' AND ob_from_date BETWEEN '$dateFrom' AND '$dateTo'";
				$db = null;
				$db = getConnection();
				$stmt = $db->query($obSQL);
				$stmt->execute();
				while($row = $stmt->fetch()){
					$obData[] = $row;
				}

				$holSQL = "SELECT *, '$emp_code' AS emp_code FROM holiday_table WHERE holiday_date BETWEEN '$dateFrom' AND '$dateTo'";
				$db = null;
				$db = getConnection();
				$stmt = $db->query($holSQL);
				$stmt->execute();
				while($row = $stmt->fetch()){
					$holData[] = $row;
				}
			}
		/*}
		else{

		}*/

		$remarks = array("leave"=>$leaveData, "ob"=>$obData, "holiday"=>$holData);
		$datas = array("dtr"=>$dtr, "remarks"=>$remarks);

	}catch(PDOException $e){
		$datas["message"] = "Error: " . $e;
	}

	echo json_encode(utf8ize($datas));
}


function departmentList(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$ccode = $data['ccode'];

	$sql = "SELECT id, d_name FROM department_list WHERE comp_id = " . $ccode . " ORDER BY d_name DESC";

	try{
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while($row = $stmt->fetch()){
			$data[] = $row;
		}
	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode($data);

}


function divisionList(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$ccode = $data['ccode'];

	$sql = "SELECT id, di_name FROM division_list WHERE dept_id = " . $ccode . " ORDER BY di_name DESC";

	try{
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while($row = $stmt->fetch()){
			$data[] = $row;
		}
	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode($data);

}

function sectionList(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$ccode = $data['ccode'];

	$sql = "SELECT id, sect_name FROM section_list WHERE div_id = " . $ccode . " ORDER BY sect_name DESC";

	try{
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while($row = $stmt->fetch()){
			$data[] = $row;
		}
	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode($data);

}

function getAllEmployees(){
	

	$sql = "SELECT emp_code, emp_name FROM employee_record";

	try {
		$datas = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while ( $row = $stmt->fetch()) {
	
			$datas[] = $row;
		    
		}
		
		
	} catch(PDOException $e) {
		$datas =  '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode(utf8ize($datas));
}



// function positionList(){
// 	$app = Slim::getInstance();   
// 	$app->response()->header("Content-Type", "application/json");
// 	$post = json_decode($app->request()->getBody());
// 	$data = get_object_vars($post);
// 	$deptID = $data['deptID'];

// 	$sql = "SELECT id, Post_title FROM position_list where dept_id = " . $deptID . " ORDER BY Post_title ASC";

// 	try{
// 		$data = array();
// 		$db = getConnection();
// 		$stmt = $db->query($sql);  
// 		$stmt->execute();
// 		while($row = $stmt->fetch()){
// 			$data[] = $row;
// 		}
// 	}catch(PDOException $e) {
// 		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
// 	}

// 	echo json_encode($data);
// }



function positionList(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$deptID = $data['deptID'];

	$sql = "SELECT id, Post_title,
			(SELECT id from section_list where id = position_list.sect_id) as sect_id, 
			(SELECT id from division_list where id = position_list.div_id) as div_id, 
			(SELECT id from department_list where id = position_list.dept_id) as dept_id, 
			(SELECT sect_name from section_list where id = position_list.sect_id) as sect_name, 
			(SELECT di_name from division_list where id = position_list.div_id) as div_name, 
			(SELECT d_name from department_list where id = position_list.dept_id) as dept_name  ,
			(SELECT comp_name from company_list where id = position_list.comp_id) as comp_name  ,
			(SELECT comp_id from company_list where id = position_list.comp_id) as comp_id 
			FROM position_list 
			WHERE dept_id = " . $deptID . " 
			AND div_id IN (SELECT id FROM division_list)
			AND (sect_id IS NULL OR sect_id = '' OR sect_id IN (SELECT id FROM section_list))
			ORDER BY Post_title ASC";

	try{
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while($row = $stmt->fetch()){
			$data[] = $row;
		}
	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode($data);
}

// function submitPR(){
// 	$app = Slim::getInstance();   
// 	$app->response()->header("Content-Type", "application/json");
// 	$post = json_decode($app->request()->getBody());
// 	$data = get_object_vars($post);
// 	$pr = $data['pr'];
// 	$stat = $data['status'];
// 	$userID = $data['userID'];
// 	$userName = $data['userName'];
// 	$approver = $data['approver'];
	
// 	//temp
// 	$divID = 0;

// 	$deptID = $pr->deptID;
// 	$dept = $pr->department;
// 	$divID = $pr->divID;
// 	$div = $pr->division;
// 	$posID = $pr->posID;
// 	$status = $pr->status;
// 	$statusOthers = $pr->statusOthers;
// 	$dateNeeded = $pr->dateNeeded;
// 	$noRequired = $pr->noRequired;
// 	$ageRange = $pr->ageRange;
// 	$sex = $pr->sex;
// 	$reason = $pr->reason;
// 	$reasonRemarks = $pr->reasonRemarks;
// 	$empstatus = $pr->status;
// 	$empstatusOth = $pr->statusOthers;
// 	$reason = $pr->reason;
// 	$reasonRemarks = $pr->reasonRemarks;
// 	$educ1 = $pr->educ1;
// 	$educ2 = $pr->educ2;
// 	$educ3 = $pr->educ3;
// 	$exp1 = $pr->exp1;
// 	$exp2 = $pr->exp2;
// 	$exp3 = $pr->exp3;
// 	$license1 = $pr->license1;
// 	$license2 = $pr->license2;
// 	$license3 = $pr->license3;
// 	$skill1 = $pr->skill1;
// 	$skill2 = $pr->skill2;
// 	$skill3 = $pr->skill3;
// 	$char1 = $pr->char1;
// 	$char2 = $pr->char2;
// 	$char3 = $pr->char3;

// 	$dateToday = date('Y-m-d');
// 	$trxno = $userID . date("YmdHis");
// 	$pos = $pr->position;
// 	$positionLength = sizeof($pr->position) - 1;
// 	$x = 0;
// 	$response = "";

// 	if($divID == "" or $divID == null){
// 		$divID = 0;
// 	}
// 	while($positionLength >= $x) {
// 		if($pos[$x]->posID == $posID){
// 			$posDes = $pos[$x]->posDes;
// 		}
// 		$x++;
// 	}

// 	$sql = "INSERT INTO pr_details(pr_status, pr_dept, pr_dept_des, pr_div, pr_div_des, pr_position_id, pr_position_des, pr_date_created, pr_req_by, pr_date_need,pr_num_rqrd, 
// 									pr_age_range, pr_sex, pr_reason_rqst, pr_reason_rqst_dtl, pr_emp_status, pr_emp_oth_status, pr_educ1, pr_educ2, pr_educ3, pr_wrk_exp1, pr_wrk_exp2, pr_wrk_exp3, 
// 									pr_licensing_req1, pr_licensing_req2, pr_licensing_req3, pr_skills, pr_skills_1, pr_skills_2, pr_personal_char, pr_personal_char_1, pr_personal_char_2, pr_trx, pr_req_id, approver) 
// 			VALUES(:stat, :deptID, :dept, :divID, :div, :posID, :posDes, :dateToday, :userName, :dateNeeded, :noRequired, :ageRange, :sex, :reason, :reasonRemarks, :empstatus, 
// 					:empstatusOth, :educ1, :educ2, :educ3, :exp1, :exp2, :exp3, :license1, :license2, :license3, :skill1, :skill2, :skill3, :char1, :char2, :char3,
// 					:trxno, :userID, :approver)";
	
// 	try{
// 		$db = getConnection();
// 		$stmt = $db->prepare($sql); 

// 		$stmt->bindParam(':stat', $stat);
// 		$stmt->bindParam(':deptID', $deptID);
// 		$stmt->bindParam(':dept', $dept);
// 		$stmt->bindParam(':divID', $divID);
// 		$stmt->bindParam(':div', $div);
// 		$stmt->bindParam(':posID', $posID);
// 		$stmt->bindParam(':posDes', $posDes);
// 		$stmt->bindParam(':dateToday', $dateToday);
// 		$stmt->bindParam(':userName', $userName);
// 		$stmt->bindParam(':dateNeeded', $dateNeeded);
// 		$stmt->bindParam(':noRequired', $noRequired);
// 		$stmt->bindParam(':ageRange', $ageRange);
// 		$stmt->bindParam(':sex', $sex);
// 		$stmt->bindParam(':reason', $reason);
// 		$stmt->bindParam(':reasonRemarks', $reasonRemarks);
// 		$stmt->bindParam(':empstatus', $empstatus);
// 		$stmt->bindParam(':empstatusOth', $empstatusOth);
// 		$stmt->bindParam(':educ1', $educ1);
// 		$stmt->bindParam(':educ2', $educ2);
// 		$stmt->bindParam(':educ3', $educ3);
// 		$stmt->bindParam(':exp1', $exp1);
// 		$stmt->bindParam(':exp2', $exp2);
// 		$stmt->bindParam(':exp3', $exp3);
// 		$stmt->bindParam(':license1', $license1);
// 		$stmt->bindParam(':license2', $license2);
// 		$stmt->bindParam(':license3', $license3);
// 		$stmt->bindParam(':skill1', $skill1);
// 		$stmt->bindParam(':skill2', $skill2);
// 		$stmt->bindParam(':skill3', $skill3);
// 		$stmt->bindParam(':char1', $char1);
// 		$stmt->bindParam(':char2', $char2);
// 		$stmt->bindParam(':char3', $char3);
// 		$stmt->bindParam(':trxno', $trxno);
// 		$stmt->bindParam(':userID', $userID);
// 		$stmt->bindParam(':approver', $approver);

// 		$stmt->execute();
// 		$db = null;
// 		$sql = "SELECT id FROM pr_details WHERE pr_trx ='" . $trxno . "'";
// 		$db = getConnection();
// 		$stmt = $db->prepare($sql);  
// 		$stmt->execute();
// 		$row = $stmt->fetch();
// 		$pr_id = $row['id'];
// 		$db = null;
// 		$hist = "Personnel Requisition Created by " . $userName . " Date : " . $dateToday;
// 		$sql = "INSERT INTO pr_log(pr_history, pr_update_by, pr_date_updated, pr_id) VALUES(:hist, :userName, :dateToday, :pr_id)";
// 		$db = getConnection();
// 		$stmt = $db->prepare($sql);
// 		$stmt->bindParam(':hist', $hist);
// 		$stmt->bindParam(':userName', $userName);
// 		$stmt->bindParam(':dateToday', $dateToday);
// 		$stmt->bindParam(':pr_id', $pr_id);

// 		$stmt->execute();
		
// 		if($stat == "DPR"){
// 			$db = null;
// 			$hist = "Personnel Request Recommended by " . $userName . " Dated : " . $dateToday;
// 			$sql = "INSERT INTO pr_log(pr_history, pr_update_by, pr_date_updated, pr_id) VALUES(:hist, :userName, :dateToday, :pr_id)";
// 			$db = getConnection();
// 			$stmt = $db->prepare($sql);
// 			$stmt->bindParam(':hist', $hist);
// 			$stmt->bindParam(':userName', $userName);
// 			$stmt->bindParam(':dateToday', $dateToday);
// 			$stmt->bindParam(':pr_id', $pr_id);

// 			$stmt->execute();
// 		}
		
// 		if($stat == 'N'){
// 			$response = "You have successfuly submitted your PR Request!";
// 		}else{
// 			$response = "You have successfuly saved your PR Request!";
// 		}
// 	}catch(PDOException $e) {
// 		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
// 	}


// 	echo json_encode(utf8ize($response));

// }


//newcode 250602
function submitPR(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$pr = $data['pr'];
	$stat = $data['status'];
	$userID = $data['userID'];
	$userName = $data['userName'];
	$approver = $data['approver'];
	
	//temp
	$divID = 0;
	// $empBranch = $pr->empBranchName;
	$empBranch = $pr->empBranch;
	$compID = $pr->posCompID;
	$compName = $pr->posCompName;
	$sectID = $pr->posSectID;
	$sectName = $pr->posSectName;
	$deptID = $pr->posDeptID;
	$dept = $pr->posDeptName;
	$divID = $pr->posDivID;
	$div = $pr->posDivName;
	$posID = $pr->posID;
	$status = $pr->status;
	$statusOthers = $pr->statusOthers;
	$dateNeeded = $pr->dateNeeded;
	$noRequired = $pr->noRequired;
	$ageRange = $pr->ageRange;
	$sex = $pr->sex;
	$reason = $pr->reason;
	$reasonRemarks = $pr->reasonRemarks;
	$empstatus = $pr->status;
	$empstatusOth = $pr->statusOthers;
	$reason = $pr->reason;
	$reasonRemarks = $pr->reasonRemarks;
	$educ1 = $pr->educ1;
	$educ2 = $pr->educ2;
	$educ3 = $pr->educ3;
	$exp1 = $pr->exp1;
	$exp2 = $pr->exp2;
	$exp3 = $pr->exp3;
	$license1 = $pr->license1;
	$license2 = $pr->license2;
	$license3 = $pr->license3;
	$skill1 = $pr->skill1;
	$skill2 = $pr->skill2;
	$skill3 = $pr->skill3;
	$char1 = $pr->char1;
	$char2 = $pr->char2;
	$char3 = $pr->char3;
	$pr_emp_type = $pr->eType;
	$pr_ass_to_proj = $pr->assignedToProj;
	$pr_proj_name = $pr->projName;
	$pr_under_probi = $pr->underProbi;
	$isConfirmed = 0;

	$dateToday = date('Y-m-d');
	$trxno = $userID . date("YmdHis");
	$pos = $pr->position;
	$positionLength = sizeof($pr->position) - 1;
	$x = 0;
	$response = "";

	if($divID == "" or $divID == null){
		$divID = 0;
	}
	while($positionLength >= $x) {
		if($pos[$x]->posID == $posID){
			$posDes = $pos[$x]->posDes;
		}
		$x++;
	}


	
	if($stat == 'DPR'){
		$dprID = $data['userID'];
		$dprName = $data['userName'];
		$rcmdDate = $dateToday;
		$recvDate = null;
		$appDate = null;
		$rID = '';
		$rName = '';
	}else if($stat == 'R'){
		$rID = $data['userID'];
		$rName = $data['userName'];
		$dprID = $data['userID'];
		$dprName = $data['userName'];
		$rcmdDate = $dateToday;
		$recvDate = null;
		$appDate = $dateToday;

	}else{
		$rID = '';
		$rName = '';
		$dprID = '';
		$dprName = '';
		$rcmdDate = null;
		$recvDate = null;
		$appDate = null;
	}
	

	$sql = "INSERT INTO pr_details(pr_status, pr_dept, pr_dept_des, pr_div, pr_div_des, pr_position_id, pr_position_des, pr_date_created, pr_req_by, pr_date_need,pr_num_rqrd, 
									pr_age_range, pr_sex, pr_reason_rqst, pr_reason_rqst_dtl, pr_emp_status, pr_emp_oth_status, pr_educ1, pr_educ2, pr_educ3, pr_wrk_exp1, pr_wrk_exp2, pr_wrk_exp3, 
									pr_licensing_req1, pr_licensing_req2, pr_licensing_req3, pr_skills, pr_skills_1, pr_skills_2, pr_personal_char, pr_personal_char_1, pr_personal_char_2, pr_trx, pr_req_id, approver,pr_emp_type,pr_ass_to_proj,pr_proj_name,pr_under_probi,is_confirmed,pr_rcmd_id, pr_rcmd_by,pr_approved_by_id,pr_approved_by_name ,sect_id, sect_name,branch_id, pr_rcmd_date, pr_recv_date, pr_approve_date, pr_comp_name, pr_comp_id) 
			VALUES(:stat, :deptID, :dept, :divID, :div, :posID, :posDes, :dateToday, :userName, :dateNeeded, :noRequired, :ageRange, :sex, :reason, :reasonRemarks, :empstatus, 
					:empstatusOth, :educ1, :educ2, :educ3, :exp1, :exp2, :exp3, :license1, :license2, :license3, :skill1, :skill2, :skill3, :char1, :char2, :char3,
					:trxno, :userID, :approver, :pr_emp_type, :pr_ass_to_proj, :pr_proj_name, :pr_under_probi, :is_confirmed, :pr_rcmd_id, :pr_rcmd_by , :pr_approved_by_id, :pr_approved_by_name, :sect_id, :sect_name,:branch_id, :pr_rcmd_date, :pr_recv_date, :pr_approve_date, :pr_comp_name, :pr_comp_id)";

	try{
		$db = getConnection();
		$stmt = $db->prepare($sql); 

		$stmt->bindParam(':stat', $stat);
		$stmt->bindParam(':deptID', $deptID);
		$stmt->bindParam(':dept', $dept);
		$stmt->bindParam(':divID', $divID);
		$stmt->bindParam(':div', $div);
		$stmt->bindParam(':posID', $posID);
		$stmt->bindParam(':posDes', $posDes);
		$stmt->bindParam(':dateToday', $dateToday);
		$stmt->bindParam(':userName', $userName);
		$stmt->bindParam(':dateNeeded', $dateNeeded);
		$stmt->bindParam(':noRequired', $noRequired);
		$stmt->bindParam(':ageRange', $ageRange);
		$stmt->bindParam(':sex', $sex);
		$stmt->bindParam(':reason', $reason);
		$stmt->bindParam(':reasonRemarks', $reasonRemarks);
		$stmt->bindParam(':empstatus', $empstatus);
		$stmt->bindParam(':empstatusOth', $empstatusOth);
		$stmt->bindParam(':educ1', $educ1);
		$stmt->bindParam(':educ2', $educ2);
		$stmt->bindParam(':educ3', $educ3);
		$stmt->bindParam(':exp1', $exp1);
		$stmt->bindParam(':exp2', $exp2);
		$stmt->bindParam(':exp3', $exp3);
		$stmt->bindParam(':license1', $license1);
		$stmt->bindParam(':license2', $license2);
		$stmt->bindParam(':license3', $license3);
		$stmt->bindParam(':skill1', $skill1);
		$stmt->bindParam(':skill2', $skill2);
		$stmt->bindParam(':skill3', $skill3);
		$stmt->bindParam(':char1', $char1);
		$stmt->bindParam(':char2', $char2);
		$stmt->bindParam(':char3', $char3);
		$stmt->bindParam(':trxno', $trxno);
		$stmt->bindParam(':userID', $userID);
		$stmt->bindParam(':approver', $approver);
		$stmt->bindParam(':pr_emp_type', $pr_emp_type);
		$stmt->bindParam(':pr_ass_to_proj', $pr_ass_to_proj);
		$stmt->bindParam(':pr_proj_name', $pr_proj_name);
		$stmt->bindParam(':pr_under_probi', $pr_under_probi);
		$stmt->bindParam(':is_confirmed', $isConfirmed);
		$stmt->bindParam(':pr_rcmd_id', $dprID);
		$stmt->bindParam(':pr_rcmd_by', $dprName);
		$stmt->bindParam(':pr_approved_by_id', $rID);
		$stmt->bindParam(':pr_approved_by_name', $rName);
		$stmt->bindParam(':sect_id', $sectID);
		$stmt->bindParam(':sect_name', $sectName);
		$stmt->bindParam(':branch_id', $empBranch);
		$stmt->bindParam(':pr_rcmd_date', $rcmdDate);
		$stmt->bindParam(':pr_recv_date', $recvDate);
		$stmt->bindParam(':pr_approve_date', $appDate);
		$stmt->bindParam(':pr_comp_id', $compID);
		$stmt->bindParam(':pr_comp_name', $compName);

		
		$stmt->execute();
		$db = null;
		$sql = "SELECT id FROM pr_details WHERE pr_trx ='" . $trxno . "'";
		$db = getConnection();
		$stmt = $db->prepare($sql);  
		$stmt->execute();
		$row = $stmt->fetch();
		$pr_id = $row['id'];
		$db = null;
		$hist = "Personnel Requisition Created by " . $userName . " Date : " . $dateToday;
		$sql = "INSERT INTO pr_log(pr_history, pr_update_by, pr_date_updated, pr_id) VALUES(:hist, :userName, :dateToday, :pr_id)";
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->bindParam(':hist', $hist);
		$stmt->bindParam(':userName', $userName);
		$stmt->bindParam(':dateToday', $dateToday);
		$stmt->bindParam(':pr_id', $pr_id);

		$stmt->execute();
		
		if($stat == "DPR"){
			$db = null;
			$hist = "Personnel Request Recommended by " . $userName . " Dated : " . $dateToday . ' ( Automatically recommended by the system since the creator is the recommender for this level.)';
			$sql = "INSERT INTO pr_log(pr_history, pr_update_by, pr_date_updated, pr_id) VALUES(:hist, :userName, :dateToday, :pr_id)";
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->bindParam(':hist', $hist);
			$stmt->bindParam(':userName', $userName);
			$stmt->bindParam(':dateToday', $dateToday);
			$stmt->bindParam(':pr_id', $pr_id);

			$stmt->execute();
		}
		if($stat == "R"){
			$db = null;
			$hist = "Personnel Request Recommended by " . $userName . " Dated : " . $dateToday . ' 
			( Automatically recommended by the system since the creator is the recommender for this level.)';
			$sql = "INSERT INTO pr_log(pr_history, pr_update_by, pr_date_updated, pr_id) VALUES(:hist, :userName, :dateToday, :pr_id)";
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->bindParam(':hist', $hist);
			$stmt->bindParam(':userName', $userName);
			$stmt->bindParam(':dateToday', $dateToday);
			$stmt->bindParam(':pr_id', $pr_id);

			$stmt->execute();

			$db = null;
			$hist = "Personnel Request Approved by  " . $userName . " Dated : " . $dateToday. "
			(Automatically Approved by the system since the creator is the Approver for this level.)";
			$sql = "INSERT INTO pr_log(pr_history, pr_update_by, pr_date_updated, pr_id) VALUES(:hist, :userName, :dateToday, :pr_id)";
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->bindParam(':hist', $hist);
			$stmt->bindParam(':userName', $userName);
			$stmt->bindParam(':dateToday', $dateToday);
			$stmt->bindParam(':pr_id', $pr_id);

			$stmt->execute();

		}


		
		if($stat == 'N'){
			$response = "You have successfuly submitted your PR Request!";
		}else{
			$response = "You have successfuly saved your PR Request!";
		}
	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}


	echo json_encode(utf8ize($response));

}

function emailPR(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$userName = $data['userName'];
	$posID = $data['posID'];
	$posDesc = getPosDesc($posID);
	//$posID = $pr->posID;
	$noRequired = $data['noRequired'];
	$approver = $data['approver'];
	$status = $data['status'];
	
	$dateToday = date('Y-m-d');
	$bcc = "no-reply@aspacphils.com.ph";
	$sub = "For Approval";
	if($status == "DPR"){
		// $sub = "For Receiving";
		$sub = "For Approval";
		//get HR Email Email
		$hrHead = getHRHead();		
		// $emailTo = getUserIDEmail($hrHead);
		$emailTo = getUserIDEmail($approver);
	}else if($status == "N"){
		$sub = "For Recommendation";
		$emailTo = getUserIDEmail($approver);
	}else if($status == "R"){
		$sub = "For Receiving";
		$hrHead = getHRHead();
		$emailTo = getUserIDEmail($hrHead);
	}
	
	if(!$emailTo || $emailTo == ""){
		$emailTo = "no-reply@aspacphils.com.ph";
	}

	$subject = 'HRIS+ PR: ' . $sub;

	$message = "<html><body>";
	$message .= "<table rules='all' style='border-color: #666;' cellpadding='10'>";
	$message .= "<tr style='background: #eee;'><td colspan='2'><strong>Personnel Requisition ". $sub ."</strong></td></tr>";
	$message .= "<tr><td><strong>Requested by:</strong> </td><td>" . $userName . "</td></tr>";
	$message .= "<tr><td><strong>Date Requested:</strong> </td><td>" . $dateToday . "</td></tr>";
	$message .= "<tr><td><strong>Position Requested:</strong> </td><td>" . $posDesc . "</td></tr>";
	$message .= "<tr><td><strong>Number Required:</strong> </td><td>" . $noRequired . "</td></tr>";
	$message .= "<tr><td><strong>Visit:</strong> </td><td><a href='http://hris.aspacphils.com.ph/hris-plus-version-2.0/#/approvals/personnel-requisition'>http://hris.aspacphils.com.ph/hris-plus-version-2.0/#/approvals/personnel-requisition</a></td></tr>";
	$message .= "</table>";
	$message .= "</body></html>";



	$headers = "From: no-reply@aspacphils.com.ph" . "\r\n";
	$headers .= "Reply-To: ". $emailTo . "\r\n";
	$headers .= "MIME-Version: 1.0\r\n";
	$headers .= "Content-Type: text/html; charset=ISO-8859-1\r\n";
	$headers .= "Bcc: ". $bcc . "\r\n";

	if(mail($emailTo, $subject, $message, $headers)){
		$response = "Personnel Requisition has been notify " . $emailTo;
	}else{
		$response = "Not Sent, Invalid email address";
	}

	echo json_encode(utf8ize($response));
}

function emailAdmin($room, $date, $time, $reservedBy){
	//
	/*$room = "Conference Room"; 
	$date = "09/27/2017";
	$time = "1:30 to 5:30"; 
	$reservedBy = "Laurince Portacio";*/

	$response = "";
	try{
		
		$dateToday = date('Y-m-d');
		$bcc = "no-reply@aspacphils.com.ph";

		$emailTo = getMyEmail('A17-001');
		if(!$emailTo){
			$emailTo = "no-reply@aspacphils.com.ph";
		}

		$subject = 'HRIS+ E-Planner: Room Reservation';

		$message = "<html><body><div> " . 
					"Dear Admin, <br/><br/> &nbsp; &nbsp; There is a new reserved room confirmed by receptionist. Please see the room reservation details below.  <br/><br/>  &nbsp; &nbsp;  &nbsp; &nbsp; Room: " . $room . 
						"<br/> &nbsp; &nbsp;  &nbsp; &nbsp; Date and Time: " . $date . " - " . $time . 
						"<br/> &nbsp; &nbsp;  &nbsp; &nbsp; Reserved by: " . $reservedBy . 
						"<br/><br/></br/><br/></br/><i>This is an automatically generated email, please do not reply</i></div></body></html>";

		$headers = "From: no-reply@aspacphils.com.ph" . "\r\n";
		$headers .= "Reply-To: ". $emailTo . "\r\n";
		$headers .= "MIME-Version: 1.0\r\n";
		$headers .= "Content-Type: text/html; charset=ISO-8859-1\r\n";
		$headers .= "Bcc: ". $bcc . "\r\n";

		if(mail($emailTo, $subject, $message, $headers)){
			$response = "Email notification has been sent to " . $emailTo;
		}else{
			$response = "Not Sent, Invalid email address";
		}
	}catch(PDOException $e){
		$response = "Error ->" . $e;
	}
	

	echo json_encode(utf8ize($response));
}

function emailOTBlocked(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$response = "";
	try{
		$userName = $data['userName'];
		$emp_code = $data['emp_code'];
		$names = $data['names'];
		date_default_timezone_set('Asia/Kuala_Lumpur');
		$dateToday = date('Y-m-d');
		$time = date("H:i:s");

		$bcc = "no-reply@aspacphils.com.ph";

		$hr = getHREmail();
		$deptHead = getHeadsEmail($emp_code);
		$cc = $hr . "," . $deptHead . ", payroll@aspacphils.com.ph";

		//$emailTo = getHeadsEmail($emp_code);
		$emailTo = getMyEmail($emp_code);

		if(!$emailTo){
			$emailTo = "no-reply@aspacphils.com.ph";
		}
		
		$subject = 'HRIS+ OT: Your Actual OT Submission was Blocked! ' . $dateToday . ' ' . $time;

		$message = "<html><body><div><h4><strong>HRIS+ Actual OT Submission has been blocked! </strong></h4>" . $names . " The OT approval/submission by <strong>" . $userName . " </strong> for the above item/s has exceeded three (3) working days and submission has been blocked. To unblock the submission, send a request memo to your Department Head with an explanation why the approval of the above Actual OT exceeded 3 working days. <br/><br/></br/><i>This is an automatically generated email. No need to reply.</i></div></body></html>";

		$headers = "From: no-reply@aspacphils.com.ph" . "\r\n";
		$headers .= "Reply-To: ". $emailTo . "\r\n";
		$headers .= "MIME-Version: 1.0\r\n";
		$headers .= "Content-Type: text/html; charset=ISO-8859-1\r\n";
		$headers .= "Cc: ". $cc . "\r\n";
		$headers .= "Bcc: ". $bcc . "\r\n";

		if(mail($emailTo, $subject, $message, $headers)){
			$response = "Email notification has been sent to " . $emailTo;
		}else{
			$response = "Not Sent, Invalid email address";
		}
	}catch(PDOException $e){
		$response = "Error ->" . $e;
	}
	

	echo json_encode(utf8ize($response));
}

function emailUnblockedOT(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$response = "";
	try{
		$userName = $data['userName'];
		$emp_code = $data['emp_code'];
		$names = $data['names'];
		date_default_timezone_set('Asia/Kuala_Lumpur');
		$dateToday = date('Y-m-d');
		$time = date("H:i:s");

		$bcc = "no-reply@aspacphils.com.ph";
		$hr = getHREmail();
		$deptHead = getHeadsEmail($emp_code);
		$cc = $hr . "," . $deptHead;

		//$emailTo = getHeadsEmail($emp_code);
		$emailTo = getMyEmail($emp_code);

		if(!$emailTo){
			$emailTo = "no-reply@aspacphils.com.ph";
		}
		
		$subject = 'HRIS+ Notice of HRIS+ OT Submission ' . $dateToday . ' ' . $time;

		$message = "<html><body><div><h4><strong>HRIS+ Actual OT that had been previously blocked has been submitted!</strong></h4>" . $names . " The above Actual OT has been submitted to Payroll. <br/><br/></br/><i>This is an automatically generated email. No need to reply.</i></div></body></html>";

		$headers = "From: no-reply@aspacphils.com.ph" . "\r\n";
		$headers .= "Reply-To: ". $emailTo . "\r\n";
		$headers .= "MIME-Version: 1.0\r\n";
		$headers .= "Content-Type: text/html; charset=ISO-8859-1\r\n";
		$headers .= "Cc: ". $cc . "\r\n";
		$headers .= "Bcc: ". $bcc . "\r\n";

		if(mail($emailTo, $subject, $message, $headers)){
			$response = "Email notification has been sent to " . $emailTo;
		}else{
			$response = "Not Sent, Invalid email address";
		}
	}catch(PDOException $e){
		$response = "Error ->" . $e;
	}


	echo json_encode(utf8ize($response));
}

function getHeadsEmail($id){
	$email = "no-reply@aspacphils.com.ph";
	//$sql = "SELECT TOP 1 b.emp_email FROM employee_record a, Employee_list b WHERE a.emp_code = '" . $id . "' and a.re_id = b.emp_code";
	$sql = "SELECT TOP 1 emp_comp_mail as emp_email FROM emp201 WHERE emp_code = '" . $id . "'";

	try{
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		$row = $stmt->fetch();
		if($row["emp_email"]){
			$email = $row["emp_email"];
		}
		
	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	return $email;
}

function getMyEmail($id){
	$email = "no-reply@aspacphils.com.ph";
	//$sql = "SELECT TOP 1 emp_email from Employee_list where emp_code = '" . $id . "' AND emp_status = 'ACT' order by id DESC";
	$sql = "SELECT TOP 1 emp_comp_mail as emp_email FROM emp201 WHERE emp_code = '" . $id . "'";

	try{
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		$row = $stmt->fetch();
		if($row["emp_email"]){
			$email = $row["emp_email"];
		}
		
	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	return $email;
}

function getHREmail(){
	$email = "no-reply@aspacphils.com.ph";
	// $sql = "SELECT TOP 1 emp_email from Employee_list where u_type = 'hr-admin' and emp_status = 'ACT'"; 	
	$sql = "SELECT TOP 1 b.emp_comp_mail as emp_email from Employee_list a INNER JOIN emp201 b ON a.emp_code b.emp_code WHERE a.u_type = 'hr-admin' and a.emp_status = 'ACT'"; 	

	try{
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		$row = $stmt->fetch();
		if($row["emp_email"]){
			$email = $row["emp_email"];
		}
		
	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	return $email;
}


//rqstr, rqstDate, userName, userID, position, numRqrd
function emailPRForApproval(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$rqstr = $data['rqstr'];
	$rqstDate = $data['rqstDate'];
	$userName = $data['userName'];
	$userID = $data['userID'];
	$position = $data['position'];
	$numRqrd = $data['numRqrd'];
	$compID = $data['compID'];
	$rqstrID = $data['rqstrID'];

	$dateToday = date('Y-m-d');
	$bcc = "no-reply@aspacphils.com.ph";
	

	//$sql= "SELECT emp_email, given_name, mi_name, sur_name FROM Employee_list WHERE emp_code = (SELECT emp_code FROM employee_record WHERE position = (SELECT id FROM position_list WHERE ch= 'Y' and comp_id = " . $compID . "))";
	//$sql = "SELECT TOP 1 sect_code, div_code, dept_code, company_code, emp_code, emp_fname + ' ' + emp_lname AS emp_name, (SELECT TOP 1 emp_email FROM Employee_list WHERE emp_code = employee_record.emp_code) AS emp_email FROM employee_record WHERE (sect_code = 0 OR sect_code is null) AND (div_code = 0 or div_code is null) AND dept_code = (SELECT dept_code FROM employee_record WHERE emp_code = '".$rqstrID."')";
	//$sql = "SELECT b.emp_code, b.given_name + ' ' + b.sur_name AS emp_name, b.emp_email FROM department_list a, Employee_list b WHERE a.oic_code = b.emp_code AND b.emp_status = 'ACT' AND a.id = (SELECT dept_code FROM employee_record WHERE emp_code = '".$rqstrID."')";

	//$sql = "SELECT b.emp_code, b.given_name + ' ' + b.sur_name AS emp_name, b.emp_email FROM department_list a, Employee_list b WHERE a.oic_code = b.emp_code AND b.emp_status = 'ACT' AND a.id = (SELECT dept_code FROM employee_record WHERE emp_code = '".$rqstrID."')";

	$sql = "SELECT b.emp_code, b.given_name + ' ' + b.sur_name AS emp_name, c.emp_comp_mail as emp_email 
		FROM department_list a 
		INNER JOIN Employee_list b ON a.oic_code = b.emp_code 
		INNER JOIN emp201 c ON a.oic_code = c.emp_code 
		WHERE b.emp_status = 'ACT' AND a.id = (SELECT dept_code FROM employee_record WHERE emp_code = '".$rqstrID."')";

	try {
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		$row = $stmt->fetch();

		$emailTo = $row['emp_email'];
		$approverName = $row['emp_name'];

	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	if(!$emailTo){
		$emailTo = "no-reply@aspacphils.com.ph";
	}

	$subject = 'HRIS+ Personnel Request for Approval';

	$message = "<html><body>";
	$message .= "<table rules='all' style='border-color: #666;' cellpadding='10'>";
	$message .= "<tr style='background: #eee;'><td colspan='2'><strong>Personnel Requisition for Approval</strong></td></tr>";
	$message .= "<tr><td><strong>Requested by:</strong> </td><td>" . $rqstr . "</td></tr>";
	$message .= "<tr><td><strong>Date Requested:</strong> </td><td>" . $rqstDate . "</td></tr>";
	$message .= "<tr><td><strong>Position Requested:</strong> </td><td>" . $position . "</td></tr>";
	$message .= "<tr><td><strong>Number Required:</strong> </td><td>" . $numRqrd . "</td></tr>";
	$message .= "<tr><td><strong>Recieved by:</strong> </td><td>" . $userName . "</td></tr>";
	$message .= "<tr><td><strong>Visit:</strong> </td><td><a href='http://hris.aspacphils.com.ph/hris-plus-version-2.0/#/approvals/personnel-requisition'>http://hris.aspacphils.com.ph/hris-plus-version-2.0/#/approvals/personnel-requisition</a></td></tr>";
	$message .= "</table>";
	$message .= "</body></html>";


	$headers = "From: no-reply@aspacphils.com.ph" . "\r\n";
	$headers .= "Reply-To: ". $emailTo . "\r\n";
	$headers .= "MIME-Version: 1.0\r\n";
	$headers .= "Content-Type: text/html; charset=ISO-8859-1\r\n";
	$headers .= "Bcc: ". $bcc . "\r\n";

	if(mail($emailTo, $subject, $message, $headers)){
		$response = "You have successfuly recieved the PR Request. <br/> Approval of Application has been moved to " . $approverName . "<br/> Personnel Requisition has been notify " . $emailTo;
	}else{
		$response = "You have successfuly recieved the PR Request. <br/> Email Not Sent to the approver, Invalid email address";
	}

	echo json_encode(utf8ize($response));
}

function getPR(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$userID = $data['userID'];
	$status = $data['status'];

	$sql = "SELECT * FROM pr_details where pr_req_id = '" . $userID . "' and pr_status = '" . $status . "' ORDER BY id DESC";

	try{
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while($row = $stmt->fetch()){
			$data[] = $row;
		}
	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode($data);
}


// function getPRApproval(){
// 	$app = Slim::getInstance();   
// 	$app->response()->header("Content-Type", "application/json");
// 	$post = json_decode($app->request()->getBody());
// 	$data = get_object_vars($post);
// 	$userID = $data['userID'];
// 	$rtable = $data['rtable'];
// 	$rno = $data['rno'];
// 	$status = $data['status'];
// 	$myemplys = "";
// 	$isPres = $data['isPres'];

	
// 	if($rtable == "company_code"){
// 		$sql = "SELECT * FROM pr_details WHERE (pr_dept IN (SELECT dept_id FROM position_list WHERE head_by = ( SELECT id FROM position_list where ch = 'Y' and comp_id = ".$rno.") AND (dh <> 'Y' OR dh is null)) AND pr_status = 'DPR') OR (approver = '" . $userID . "' and pr_status = 'N')";
// 	}else if($rtable == "dept_code"){
// 		if($userID == '95-015'){
// 			$sql = "SELECT * FROM pr_details WHERE (pr_status = '" . $status . "' AND pr_dept IN (23,24)) or (approver = '" . $userID . "' and pr_status = '" . $status . "')";
// 		} else {
// 			$sql = "SELECT * FROM pr_details WHERE (pr_status = '" . $status . "' AND pr_dept IN (SELECT id FROM department_list WHERE oic_code = '" . $userID . "')) or (approver = '" . $userID . "' and pr_status = '" . $status . "')";
// 		}
// 	}else{
// 		$sql = "SELECT * FROM pr_details WHERE pr_status = '" . $status . "' AND approver IN ('" . $userID . "')";
// 	}
	
// 	try{
// 		$data = array();
// 		$db = getConnection();
// 		$stmt = $db->query($sql);  
// 		$stmt->execute();
// 		while($row = $stmt->fetch()){
// 			$data[] = $row;
// 		}
// 	}catch(PDOException $e) {
// 		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
// 	}

// 	echo json_encode($data);
// }


function getPRReports(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$status = $data['status'];

	$sql = "SELECT * FROM pr_details WHERE pr_status = '" . $status . "' ORDER BY id DESC";

	try{
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while($row = $stmt->fetch()){
			$data[] = $row;
		}
	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode($data);
}

function prDetails(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$id = $data['id'];

	$sql = "SELECT * FROM pr_details where id = " . $id;

	try{
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while($row = $stmt->fetch()){
			$data[] = $row;
		}
	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode($data);
}

function getPRLog(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$id = $data['id'];

	$sql = "SELECT * FROM pr_log where pr_id = " . $id;

	try{
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while($row = $stmt->fetch()){
			$data[] = $row;
		}
	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode($data);

}

function prApplicants(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$id = $data['id'];

	$sql = "SELECT * FROM app_personal_data where pr_no = '" . $id . "' and app_status != 'A'";

	try{
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while($row = $stmt->fetch()){
			$data[] = $row;
		}
	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode($data);

}

function activeToSubmitPR(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$id = $data['id'];
	$status = $data['status'];

	$sql = "UPDATE pr_details set pr_status = '" . $status . "' where id = " . $id;
	$db = getConnection();
	$stmt = $db->query($sql);  
	if($stmt->execute()){
		$msg = "Personnel Requisition successfuly submitted";
	}else{
		$msg = "Error submitting personal requisition";
	}

	echo json_encode(utf8ize($msg));
}

// function updatePR(){
// 	$app = Slim::getInstance();   
// 	$app->response()->header("Content-Type", "application/json");
// 	$post = json_decode($app->request()->getBody());
// 	$data = get_object_vars($post);
// 	$id = $data['id'];
// 	$status = $data['status'];
// 	$rBy = $data['userName'];
// 	$rId = $data['userID'];
// 	$dateToday = date("Y-m-d");
// 	$time = date("H:i:s");

// 	if($status == "C"){
// 		$sql = "UPDATE pr_details SET pr_status = '" . $status . "' where id = " . $id;
// 	}else if($status == "X"){
// 		$sql = "UPDATE pr_details SET pr_status = '" . $status . "', pr_approved_by_id = '" . $rId . "', pr_approved_by_name = '" . $rBy . "' where id = " . $id;
// 	}else{
// 		$sql = "UPDATE pr_details SET pr_status = '" . $status . "', pr_rcmd_by='" . $rBy . "', pr_rcmd_id='" . $rId . "' where id = " . $id;
// 	}
	
// 	try{
// 		$data = array();
// 		$db = getConnection();
// 		$stmt = $db->query($sql);  
// 		$stmt->execute();
		
		
// 		if($status == "X"){
// 			$hist = "Personnel Request Received by " . $rBy . " Dated : " . $dateToday . " " . $time;
// 			$sql = "INSERT INTO pr_log(pr_history, pr_update_by, pr_date_updated, pr_id) VALUES('" . $hist . "', '" . $rBy . "', '" . $dateToday . "', " . $id . ")";
// 			$stmt = $db->query($sql);  
// 		}else if($status == "D"){
// 			$hist = "Personnel Request Disapproved by " . $rBy . " Dated : " . $dateToday . " " . $time;
// 			$sql = "INSERT INTO pr_log(pr_history, pr_update_by, pr_date_updated, pr_id) VALUES('" . $hist . "', '" . $rBy . "', '" . $dateToday . "', " . $id . ")";
// 			$stmt = $db->query($sql);  
// 		}else if($status == "DPR"){
// 			$hist = "Personnel Request Recommended by " . $rBy . " Dated : " . $dateToday . " " . $time;
// 			$sql = "INSERT INTO pr_log(pr_history, pr_update_by, pr_date_updated, pr_id) VALUES('" . $hist . "', '" . $rBy . "', '" . $dateToday . "', " . $id . ")";
// 			$stmt = $db->query($sql);  
// 		}else if($status == "C"){
// 			$hist = "Personnel Request Cancelled by " . $rBy . " Dated : " . $dateToday . " " . $time;
// 			$sql = "INSERT INTO pr_log(pr_history, pr_update_by, pr_date_updated, pr_id) VALUES('" . $hist . "', '" . $rBy . "', '" . $dateToday . "', " . $id . ")";
// 			$stmt = $db->query($sql);  
// 		}else if($status == "R"){
// 			$hist = "Personnel Request Approved by " . $rBy . " Dated : " . $dateToday . " " . $time;
// 			$sql = "INSERT INTO pr_log(pr_history, pr_update_by, pr_date_updated, pr_id) VALUES('" . $hist . "', '" . $rBy . "', '" . $dateToday . "', " . $id . ")";
// 			$stmt = $db->query($sql);  
// 		}
// 		$data = "Successfuly Updated";
// 	}catch(PDOException $e) {
// 		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
// 	}

// 	echo json_encode($sql);
// }


//new code 250207
function updatePR(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$id = $data['id'];
	$status = $data['status'];
	$rBy = $data['userName'];
	$rId = $data['userID'];
	$dateToday = date("Y-m-d");
	$time = date("H:i:s");
	$isConfirmed = $data['isConfirmed'];

	

	if($status == "C"){
		$sql = "UPDATE pr_details SET pr_status = '" . $status . "' where id = " . $id;
	}else if($status == "R"){
		// $sql = "UPDATE pr_details SET pr_status = '" . $status . "', pr_approved_by_id = '" . $rId . "', pr_approved_by_name = '" . $rBy . "' where id = " . $id;

		if($isConfirmed =='null' ){
			$sql = "UPDATE pr_details SET pr_status = '" . $status . "',  pr_approve_date = '".$dateToday."',pr_approved_by_name='" . $rBy . "', pr_approved_by_id='" . $rId . "' , is_confirmed = '0' where id = " . $id;
		}else{
			$sql = "UPDATE pr_details SET pr_status = '" . $status . "', pr_approved_by_id='" . $rBy . "', pr_approved_by_name='" . $rId . "' , is_confirmed = '" . $isConfirmed . "' where id = " . $id;
		}
	}else if($status == "DPR"){
		if($isConfirmed == 'null' ){
			$sql = "UPDATE pr_details SET pr_status = '" . $status . "', pr_rcmd_date = '".$dateToday."', pr_rcmd_by='" . $rBy . "', pr_rcmd_id='" . $rId . "' , is_confirmed = '0' where id = " . $id;
		}else{
			$sql = "UPDATE pr_details SET pr_status = '" . $status . "', pr_rcmd_by='" . $rBy . "', pr_rcmd_id='" . $rId . "' , is_confirmed = '" . $isConfirmed . "' where id = " . $id;
		}
		
	}else if($status == "X"){
		if($isConfirmed == 'null' ){
			$sql = "UPDATE pr_details SET pr_status = '" . $status . "', pr_recv_date = '".$dateToday."',pr_recv_by='" . $rBy . "', pr_recv_id='" . $rId . "' , is_confirmed = '0' where id = " . $id;
		}else{
			$sql = "UPDATE pr_details SET pr_status = '" . $status . "', pr_recv_by='" . $rBy . "', pr_recv_id='" . $rId . "' , is_confirmed = '" . $isConfirmed . "' where id = " . $id;
		}
		
	}else if($status == "N"){
		if($isConfirmed == 'null' ){
			$sql = "UPDATE pr_details SET pr_status = '" . $status . "', pr_rcmd_date = '".$dateToday."', pr_rcmd_by='" . $rBy . "', pr_rcmd_id='" . $rId . "' , is_confirmed = '0' where id = " . $id;
		}else{
			$sql = "UPDATE pr_details SET pr_status = '" . $status . "', pr_rcmd_by='" . $rBy . "', pr_rcmd_id='" . $rId . "' , is_confirmed = '" . $isConfirmed . "' where id = " . $id;
		}
	}else if($status == "D"){
			$sql = "UPDATE pr_details SET pr_status = '" . $status . "', is_confirmed = '0' where id = " . $id;
	}	
	
	try{
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		

		if($status == "X"){
			$hist = "Personnel Request Received by " . $rBy . " Dated : " . $dateToday . " " . $time;
			$sql = "INSERT INTO pr_log(pr_history, pr_update_by, pr_date_updated, pr_id) VALUES('" . $hist . "', '" . $rBy . "', '" . $dateToday . "', " . $id . ")";
			$stmt = $db->query($sql);  
		}else if($status == "D"){
			$hist = "Personnel Request Disapproved by " . $rBy . " Dated : " . $dateToday . " " . $time;
			$sql = "INSERT INTO pr_log(pr_history, pr_update_by, pr_date_updated, pr_id) VALUES('" . $hist . "', '" . $rBy . "', '" . $dateToday . "', " . $id . ")";
			$stmt = $db->query($sql);  
		}else if($status == "N" ){
			$hist = "Personnel Request Recommended by " . $rBy . " Dated : " . $dateToday . " " . $time; 
			$sql = "INSERT INTO pr_log(pr_history, pr_update_by, pr_date_updated, pr_id) VALUES('" . $hist . "', '" . $rBy . "', '" . $dateToday . "', " . $id . ")";
			$stmt = $db->query($sql);  
		}else if($status == "DPR" && $isConfirmed =='null' ){
			$hist = "Personnel Request Recommended by " . $rBy . " Dated : " . $dateToday . " " . $time;
			$sql = "INSERT INTO pr_log(pr_history, pr_update_by, pr_date_updated, pr_id) VALUES('" . $hist . "', '" . $rBy . "', '" . $dateToday . "', " . $id . ")";
			$stmt = $db->query($sql);  
		}else if($status == "DPR" && $isConfirmed !='0'){
			$hist = "Personnel Request Approved by " . $rBy . " Dated : " . $dateToday . " " . $time;
			$sql = "INSERT INTO pr_log(pr_history, pr_update_by, pr_date_updated, pr_id) VALUES('" . $hist . "', '" . $rBy . "', '" . $dateToday . "', " . $id . ")";
			$stmt = $db->query($sql);  
		}else if($status == "C"){
			$hist = "Personnel Request Cancelled by " . $rBy . " Dated : " . $dateToday . " " . $time;
			$sql = "INSERT INTO pr_log(pr_history, pr_update_by, pr_date_updated, pr_id) VALUES('" . $hist . "', '" . $rBy . "', '" . $dateToday . "', " . $id . ")";
			$stmt = $db->query($sql);  
		}else if($status == "R" && $isConfirmed =='null'){
			$hist = "Personnel Request Approved by " . $rBy . " Dated : " . $dateToday . " " . $time;
			$sql = "INSERT INTO pr_log(pr_history, pr_update_by, pr_date_updated, pr_id) VALUES('" . $hist . "', '" . $rBy . "', '" . $dateToday . "', " . $id . ")";
			$stmt = $db->query($sql);  
		}else if($status == "R"  && $isConfirmed !='0'){
			$hist = "Personnel Request Received by " . $rBy . " Dated : " . $dateToday . " " . $time;
			$sql = "INSERT INTO pr_log(pr_history, pr_update_by, pr_date_updated, pr_id) VALUES('" . $hist . "', '" . $rBy . "', '" . $dateToday . "', " . $id . ")";
			$stmt = $db->query($sql);  
		}else if($status == "D"){
			$hist = "Personnel Request Disapproved by " . $rBy . " Dated : " . $dateToday . " " . $time;
			$sql = "INSERT INTO pr_log(pr_history, pr_update_by, pr_date_updated, pr_id) VALUES('" . $hist . "', '" . $rBy . "', '" . $dateToday . "', " . $id . ")";
			$stmt = $db->query($sql);  
		}
		$data = "Successfuly Updated";
	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode($sql);
}

function applicantDetails(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$appID = $data['appID'];

	$data1 = array();
	$sql = "SELECT * FROM app_personal_data WHERE applicant_id = '" . $appID . "'";
	$db = getConnection();
	$stmt = $db->query($sql);  
	$stmt->execute();
	while($row = $stmt->fetch()){
		$data1[] = $row;
	}
	$data2 = array();
	$sql = "SELECT * FROM app_fam_member WHERE applicant_id = '" . $appID . "'";
	$db = getConnection();
	$stmt = $db->query($sql);  
	$stmt->execute();
	while($row = $stmt->fetch()){
		$data2[] = $row;
	}
	$data3 = array();
	$sql = "SELECT * FROM app_edu_background WHERE applicant_id = '" . $appID . "'";
	$db = getConnection();
	$stmt = $db->query($sql);  
	$stmt->execute();
	while($row = $stmt->fetch()){
		$data3[] = $row;
	}
	$data4 = array();
	$sql = "SELECT * FROM app_awards WHERE applicant_id = '" . $appID . "'";
	$db = getConnection();
	$stmt = $db->query($sql);  
	$stmt->execute();
	while($row = $stmt->fetch()){
		$data4[] = $row;
	}
	$data5 = array();
	$sql = "SELECT * FROM app_license_exam WHERE applicant_id = '" . $appID . "'";
	$db = getConnection();
	$stmt = $db->query($sql);  
	$stmt->execute();
	while($row = $stmt->fetch()){
		$data5[] = $row;
	}
	$data6 = array();
	$sql = "SELECT * FROM app_other_detail WHERE applicant_id = '" . $appID . "'";
	$db = getConnection();
	$stmt = $db->query($sql);  
	$stmt->execute();
	while($row = $stmt->fetch()){
		$data6[] = $row;
	}
	$data7 = array();
	$sql = "SELECT * FROM app_work_exp WHERE applicant_id = '" . $appID . "'";
	$db = getConnection();
	$stmt = $db->query($sql);  
	$stmt->execute();
	while($row = $stmt->fetch()){
		$data7[] = $row;
	}
	$data8 = array();
	$sql = "SELECT * FROM app_training WHERE applicant_id = '" . $appID . "'";
	$db = getConnection();
	$stmt = $db->query($sql);  
	$stmt->execute();
	while($row = $stmt->fetch()){
		$data8[] = $row;
	}
	$data9 = array();
	$sql = "SELECT * FROM app_personal_ref WHERE applicant_id = '" . $appID . "'";
	$db = getConnection();
	$stmt = $db->query($sql);  
	$stmt->execute();
	while($row = $stmt->fetch()){
		$data9[] = $row;
	}



	$datas = array();

	$datas = array('data1' => $data1, 'data2' => $data2, 'data3' => $data3, 'data4' => $data4, 'data5' => $data5, 'data6' => $data6, 'data7' => $data7, 'data8' => $data8, 'data9' => $data9);

	echo json_encode(utf8ize($datas));


}

function getAppLog(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$id = $data['appID'];

	$sql = "SELECT * FROM e_planner WHERE e_applicant_id = '" . $id . "'";

	try{
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while($row = $stmt->fetch()){
			$data[] = $row;
		}
	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode($data);
}

function updateEPlanner(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$id = $data['appID'];

	$sql = "SELECT TOP 1 * FROM e_planner WHERE e_applicant_id = '" . $id . "'";
	try{
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		$row = $stmt->fetch();
			
		$eID = $row['id'];

		$sql = "UPDATE e_planner SET e_status = 'X' WHERE id = " . $eID;
		$stmt = $db->query($sql);  
		if($stmt->execute()){
			$response = 'SUCCESS';
		}else{
			$response = 'Someting Error';
		}

		
	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode(utf8ize($response));

}

function getSchedule(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$userID = $data['userID'];
	$dateStart = $data['dateStart'];

	$sql = "SELECT * FROM e_planner WHERE e_date_f = '" . $dateStart .  "' and e_status <> 'C' and (e_reserve_by_id = '" . $userID . "' OR e_attendees LIKE '%" . $userID . "%')";

	try{
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while($row = $stmt->fetch()){
			$data[] = array('title' => $row["e_remarks"], 'details' => $row["e_room_des"] . " at " . $row["e_time_f"] . " to " . $row["e_time_t"]);
		}
		////BIRTHDAY
		// $date = date("-m-d", strtotime($dateStart));
		$date = date("-m-d", strtotime($dateStart));

//		$sql = "SELECT b.emp_lname, b.emp_fname, b.emp_mid, b.emp_code FROM emp201 a, comp201 b WHERE a.emp_code = b.emp_code AND a.emp_bday LIKE '%" . $date . "' AND (b.emp_status <> 'Resign' AND b.emp_status <> 'RESIGNED')";

		$sql = "SELECT b.emp_lname, b.emp_fname, b.emp_mid, b.emp_code FROM emp201 a, comp201 b WHERE a.emp_code = b.emp_code AND a.emp_bday LIKE '%" . $date . "' AND (b.emp_status NOT IN ('Resign','RESIGNED') )";
		$db = getConnection();
		$stmt = $db->query($sql);
		$stmt->execute();
		while($row = $stmt->fetch()){
			$comp = getCompanyName($row["emp_code"]);
			$details = $comp['comp_name'];
			$data[] = array('title' => "HAPPY BIRTHDAY " . rawurldecode($row['emp_fname']) . " " . rawurldecode($row['emp_lname']) . "!", 'details' => $details);
		}

		// $sql = "SELECT b.emp_lname, b.emp_fname, b.emp_mid, b.emp_code FROM emp201 a, comp201 b WHERE a.emp_code = b.emp_code AND a.emp_bday LIKE '%" . $date . "' AND b.emp_status <> 'Resign'";
		// $db = getConnectionDTR();
		// $stmt = $db->query($sql);  
		// $stmt->execute();
		// while($row = $stmt->fetch()){
		// 	$data[] = array('title' => "HAPPY BIRTHDAY " . rawurldecode($row['emp_fname']) . " " . rawurldecode($row['emp_lname']) . "!", 'details' => "ASPAC INTERNATIONAL INC.");
		// }

		// $sql = "SELECT b.emp_lname, b.emp_fname, b.emp_mid, b.emp_code FROM emp201 a, comp201 b WHERE a.emp_code = b.emp_code AND a.emp_bday LIKE '%" . $date . "' AND b.emp_status <> 'Resign'";
		// $db = getConnectionDTRSH();
		// $stmt = $db->query($sql);  
		// $stmt->execute();
		// while($row = $stmt->fetch()){
		// 	$data[] = array('title' => "HAPPY BIRTHDAY " . rawurldecode($row['emp_fname']) . " " . rawurldecode($row['emp_lname']) . "!", 'details' => "SUPERHAWK LOGISTICS INC.");
		// }

		// $sql = "SELECT b.emp_lname, b.emp_fname, b.emp_mid, b.emp_code FROM emp201 a, comp201 b WHERE a.emp_code = b.emp_code AND a.emp_bday LIKE '%" . $date . "' AND b.emp_status <> 'Resign'";
		// $db = getConnectionPCebu();
		// $stmt = $db->query($sql);  
		// $stmt->execute();
		// while($row = $stmt->fetch()){
		// 	$data[] = array('title' => "HAPPY BIRTHDAY " . rawurldecode($row['emp_fname']) . " " . rawurldecode($row['emp_lname']) . "!", 'details' => "ASPAC INTERNATIONAL INC.");
		// }

		// $sql = "SELECT b.emp_lname, b.emp_fname, b.emp_mid, b.emp_code FROM emp201 a, comp201 b WHERE a.emp_code = b.emp_code AND a.emp_bday LIKE '%" . $date . "' AND b.emp_status <> 'Resign'";
		// $db = getConnectionPAwli();
		// $stmt = $db->query($sql);  
		// $stmt->execute();
		// while($row = $stmt->fetch()){
		// 	$data[] = array('title' => "HAPPY BIRTHDAY " . rawurldecode($row['emp_fname']) . " " . rawurldecode($row['emp_lname']) . "!", 'details' => "ASPAC WORLDWIDE LOGISTICS");
		// }

		////BIRTHDAY


		////ANNIVERSARY

		/*$sql = "SELECT emp_lname, emp_fname, emp_mid FROM comp201 WHERE emp_anniv LIKE '%" . $date . "' AND emp_status <> 'Resign'";
		$db = getConnectionPTest();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while($row = $stmt->fetch()){
			$data[] = array('title' => "HAPPY ANNIVERSARY " . rawurldecode($row['emp_fname']) . " " . rawurldecode($row['emp_lname']) . "!", 'details' => "ASPAC MANILA");
		}

		$sql = "SELECT emp_lname, emp_fname, emp_mid FROM comp201 WHERE emp_anniv LIKE '%" . $date . "' AND emp_status <> 'Resign'";
		$db = getConnectionDTR();
		$stmt = $db->query($sql);
		$stmt->execute();
		while($row = $stmt->fetch()){
			$data[] = array('title' => "HAPPY ANNIVERSARY " . rawurldecode($row['emp_fname']) . " " . rawurldecode($row['emp_lname']) . "!", 'details' => "ASPAC MANILA");
		}

		$sql = "SELECT emp_lname, emp_fname, emp_mid FROM comp201 WHERE emp_anniv LIKE '%" . $date . "' AND emp_status <> 'Resign'";
		$db = getConnectionDTRSH();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while($row = $stmt->fetch()){
			$data[] = array('title' => "HAPPY ANNIVERSARY " . rawurldecode($row['emp_fname']) . " " . rawurldecode($row['emp_lname']) . "!", 'details' => "SUPERHAWK");
		}

		$sql = "SELECT emp_lname, emp_fname, emp_mid FROM comp201 WHERE emp_anniv LIKE '%" . $date . "' AND emp_status <> 'Resign'";
		$db = getConnectionPCebu();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while($row = $stmt->fetch()){
			$data[] = array('title' => "HAPPY ANNIVERSARY " . rawurldecode($row['emp_fname']) . " " . rawurldecode($row['emp_lname']) . "!", 'details' => "ASPAC CEBU");
		}*/


	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode(utf8ize($data));
}


function getBirthday(){
	/*$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$date = $data['date'];*/
	$date = date("-m-d", strtotime("2017-12-06"));

	$sql = "SELECT b.emp_lname, b.emp_fname, b.emp_mid FROM emp201 a, comp201 b WHERE a.emp_code = b.emp_code AND a.emp_bday LIKE '%" . $date . "' AND b.emp_status <> 'Resign'";

	try{
		$data = array();
		$db = getConnectionDTR();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while($row = $stmt->fetch()){
			$data[] = "HAPPY BIRTHDAY " . rawurldecode($row['emp_fname']) . " " . rawurldecode($row['emp_lname']) . "!";
		}

		$sql = "SELECT b.emp_lname, b.emp_fname, b.emp_mid FROM emp201 a, comp201 b WHERE a.emp_code = b.emp_code AND a.emp_bday LIKE '%" . $date . "' AND b.emp_status <> 'Resign'";
		$db = getConnectionDTRSH();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while($row = $stmt->fetch()){
			$data[] = "HAPPY BIRTHDAY " . rawurldecode($row['emp_fname']) . " " . rawurldecode($row['emp_lname']) . "!";
		}

		$sql = "SELECT b.emp_lname, b.emp_fname, b.emp_mid FROM emp201 a, comp201 b WHERE a.emp_code = b.emp_code AND a.emp_bday LIKE '%" . $date . "' AND b.emp_status <> 'Resign'";
		$db = getConnectionPCebu();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while($row = $stmt->fetch()){
			$data[] = "HAPPY BIRTHDAY " . rawurldecode($row['emp_fname']) . " " . rawurldecode($row['emp_lname']) . "!";
		}

	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode(utf8ize($data));
}

function getAnniversary(){
	/*$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$date = $data['date'];*/
	$date = date("-m-d", strtotime("2017-12-30"));

	$sql = "SELECT emp_lname, emp_fname, emp_mid FROM comp201 WHERE emp_anniv LIKE '%" . $date . "' AND emp_status <> 'Resign'";

	try{
		$data = array();
		$db = getConnectionDTR();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while($row = $stmt->fetch()){
			$data[] = "HAPPY ANNIVERSARY " . rawurldecode($row['emp_fname']) . " " . rawurldecode($row['emp_lname']) . "!";
		}

		$sql = "SELECT emp_lname, emp_fname, emp_mid FROM comp201 WHERE emp_anniv LIKE '%" . $date . "' AND emp_status <> 'Resign'";
		$db = getConnectionDTRSH();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while($row = $stmt->fetch()){
			$data[] = "HAPPY ANNIVERSARY " . rawurldecode($row['emp_fname']) . " " . rawurldecode($row['emp_lname']) . "!";
		}

		$sql = "SELECT emp_lname, emp_fname, emp_mid FROM comp201 WHERE emp_anniv LIKE '%" . $date . "' AND emp_status <> 'Resign'";
		$db = getConnectionPCebu();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while($row = $stmt->fetch()){
			$data[] = "HAPPY ANNIVERSARY " . rawurldecode($row['emp_fname']) . " " . rawurldecode($row['emp_lname']) . "!";
		}

	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode(utf8ize($data));
}


function getAGMList(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$emp_code = $data['emp_code'];
	$condition = false;

	$sql = "SELECT * FROM agm_list WHERE emp_code = '" . $emp_code . "'";
	try{
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);
		if ($stmt->rowCount() != 0) {
			$condition = true;
		}

	}catch(PDOException $e){
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}
	echo json_encode($condition);

}

function idntfyPres(){

	echo getEmailDeptHead('15-022');

	
}

function getEmailDeptHead($empcode){
	

	$sql = "SELECT * FROM employee_record WHERE emp_code = '" . $empcode . "'";
	$db = getConnection();
	$stmt = $db->query($sql);  
	$stmt->execute();
	$row = $stmt->fetch();
	$deptID = $row['dept_code'];
	$reportTo = $row['report_to_id'];
	$position = $row['position'];
	$email = "";

	$sql = "SELECT * FROM position_list WHERE dept_id = " . $deptID . " AND dh = 'Y'";
	try{
		$stmt = $db->query($sql);  
		$data = array();
		$stmt->execute();
		while($row = $stmt->fetch()){
			$data[] = $row;
		}

		if(sizeof($data) != 0 && $data[0]['id'] != $position){
			$sql = "SELECT emp_code FROM employee_record WHERE position = " . $data[0]['id'];
			$stmt = $db->query($sql);  
			
			$stmt->execute();
			$row = $stmt->fetch();
			$empID = $row['emp_code'];

			// $sql = "SELECT * FROM Employee_list WHERE emp_code = '" . $empID . "'";
			$sql = "SELECT emp_comp_mail  as emp_email FROM emp201 WHERE emp_code = '" . $empID . "'";
			$stmt = $db->query($sql);  
			$stmt->execute();
			$row = $stmt->fetch();
			$email = $row['emp_email'];

		}else if($reportTo != ""){
			//$sql = "SELECT * FROM Employee_list WHERE emp_code = '" . $reportTo . "'";
			$sql = "SELECT emp_comp_mail  as emp_email FROM emp201 WHERE emp_code = '" . $reportTo . "'";
			$stmt = $db->query($sql);  
			$stmt->execute();
			$row = $stmt->fetch();
			$email = $row['emp_email'];
		}else{

			$sql = "SELECT b.id from employee_record a, position_list b where a.emp_code='" . $empcode . "' and b.ch = 'Y' and a.company_code = b.comp_id";
			$stmt = $db->query($sql);  
			$stmt->execute();
			$row = $stmt->fetch();
			$posID = $row['id'];
			//$sql = "SELECT b.emp_email from employee_record a, Employee_list b where a.position = " . $posID . " and a.emp_code = b.emp_code";
			$sql = "SELECT b.emp_comp_mail as emp_email from employee_record a, emp201 b where a.position = " . $posID . " and a.emp_code = b.emp_code";
			$db = null;
			$db = getConnection();
			$stmt = $db->query($sql);  
			$stmt->execute();
			$row = $stmt->fetch();

			//no approver direct to the president
			$email = $row['emp_email'];
		}
	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	return $email;



}

function getUserIDEmail($empcode){

	//$sql = "SELECT emp_email FROM Employee_list where emp_code = '" . $empcode . "' AND sur_name <> 'ADMIN' AND given_name <> 'ASPAC'";

	$sql = "SELECT emp_comp_mail FROM emp201 where emp_code = '" . $empcode . "'";

	try{
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		$row = $stmt->fetch();

		$email = $row['emp_comp_mail'];
		
	}catch(Exception $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
		error_log($e->getMessage());
	}

	return $email;
}

function companyList(){

	$sql = "SELECT id, comp_name FROM Company_list ORDER BY comp_name ASC";

	try{
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while($row = $stmt->fetch()){
			$data[] = $row;
		}
	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode(utf8ize($data));
}

function getposSpecs(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$id = $data['id'];

	$sql = "SELECT * FROM job_edu WHERE post_id = " . $id;

	try{
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		if($stmt->execute()){
			$row = $stmt->fetch();
			
			$response['educ1'] = $row['edu_des1'];
			$response['educ2'] = $row['edu_des2'];
			$response['educ3'] = $row['edu_des3'];
		}
		$db = null;
		$db = getConnection();
		$sql = "SELECT * FROM job_license WHERE post_id = " . $id;
		$stmt = $db->query($sql);  
		if($stmt->execute()){
			$row = $stmt->fetch();
			
			$response['license1'] = $row['license_des1'];
			$response['license2'] = $row['license_des2'];
		}
		$db = null;
		$db = getConnection();
		$sql = "SELECT * FROM job_personal WHERE post_id = " . $id;
		$stmt = $db->query($sql);  
		if($stmt->execute()){
			$row = $stmt->fetch();
			
			$response['personal1'] = $row['personal_des1'];
			$response['personal2'] = $row['personal_des2'];
			$response['personal3'] = $row['personal_des3'];
		}
		$db = null;
		$db = getConnection();	
		$sql = "SELECT * FROM job_skills WHERE post_id = " . $id;
		$stmt = $db->query($sql);  
		if($stmt->execute()){
			$row = $stmt->fetch();
			
			$response['skills1'] = $row['skills_des1'];
			$response['skills2'] = $row['skills_des2'];
			$response['skills3'] = $row['skills_des3'];
		}
		$db = null;
		$db = getConnection();
		$sql = "SELECT * FROM job_work_exp WHERE post_id = " . $id;
		$stmt = $db->query($sql);  
		if($stmt->execute()){
			$row = $stmt->fetch();
			
			$response['work1'] = $row['work_des1'];
			$response['work2'] = $row['work_des2'];
			$response['work3'] = $row['work_des3'];
		}
	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode(utf8ize($response));
}


///////////////////////////////E PlANNNEERRRRRRRRRRRRR //////////////////

function eGetSchedules(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$date = $data['date'];

	$sql = "SELECT * FROM e_planner WHERE e_status <> 'C' and e_date_f = '" . $date . "' ORDER BY e_time_f, e_date_f ASC";

	try{
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
			while($row = $stmt->fetch()){
				$data[] = $row;
			}
	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode(utf8ize($data));
}

function eGetSchedules1(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$roomID = $data['roomID'];
	$sql = "SELECT * FROM e_planner WHERE e_status <> 'C' and e_room_id = " . $roomID . " ORDER BY e_time_f, e_date_f ASC";

	try{
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
			while($row = $stmt->fetch()){
				$data[] = $row;
			}
	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode(utf8ize($data));
}

function arr1($string){
	$x = explode(',', $string);

	return $x;
}
function getSchedDay(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$day = $data['day'];
	$startDate = date("Y-m-d", strtotime($day));
	$room = $data['room'];
	$x = 0;
	$data = array();

	while ($x < 6) {
		$sql = "SELECT * FROM e_planner WHERE e_date_f = '" . $startDate . "' AND e_status <> 'C' AND e_room_id= " . $room . " ORDER BY e_time_f ASC";
		try{
			
			$db = getConnection();
			$stmt = $db->query($sql);  
			$stmt->execute();
			$y = 0;
			//$att = "";
			while($row = $stmt->fetch()){
				$string = $row['e_attendees'];
				$array = explode(',', $string);

				
				$empLength = sizeof($array) - 1;
				$c = 0;
				$att = "";
				while ($empLength >= $c) {
					$db2 = null;
					$db2 = getConnection();
					$sql2 = "SELECT * FROM employee_record WHERE emp_code LIKE '%" . $array[$c] . "%'";
					$stmt2 = $db2->query($sql2);  
					$stmt2->execute();
					while($row2 = $stmt2->fetch()){
						$att = $att .  $row2['emp_lname'] . ", ";
					}
					$c++;
				}
				if($string == ''){
					$att = '';
				}
				$data[$x][$y] = array('e_room_des' => $row['e_room_des'], 
									'e_room_id' => $row['e_room_id'], 
									'e_date_f' => $row['e_date_f'],
									'e_time_f' => $row['e_time_f'],
									'e_date_t' => $row['e_date_t'],
									'e_time_t' => $row['e_time_t'],
									'e_reserve_by' => $row['e_reserve_by'],
									'e_reserve_by_id' => $row['e_reserve_by_id'],
									'e_created_by' => $row['e_created_by'], 
									'e_created_by_id' => $row['e_created_by_id'],
									'e_remarks' => $row['e_remarks'],
									'e_status' => $row['e_status'],
									'e_applicant_id' => $row['e_applicant_id'],
									'e_type' => $row['e_type'],
									'e_attendees' => $att,
									'e_other_attendees' => $row['e_other_attendees']);
				
				$y++;
			}
		}catch(PDOException $e) {
			echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
		}

		$db = null;
		$startDate = date('Y-m-d', strtotime("+1 day", strtotime($startDate)));

		$x++;
	}

	echo json_encode(utf8ize($data));
}

function getSchedDay1(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$id = $data['id'];
	$data = array();

		$sql = "SELECT * FROM e_planner WHERE id = " . $id;
		try{
			
			$db = getConnection();
			$stmt = $db->query($sql);  
			$stmt->execute();
			$y = 0;
			//$att = "";
			while($row = $stmt->fetch()){
				$string = $row['e_attendees'];
				$array = explode(',', $string);

				
				$empLength = sizeof($array) - 1;
				$c = 0;
				$att = "";
				while ($empLength >= $c) {
					$db2 = null;
					$db2 = getConnection();
					$sql2 = "SELECT * FROM employee_record WHERE emp_code LIKE '%" . $array[$c] . "%'";
					$stmt2 = $db2->query($sql2);  
					$stmt2->execute();
					while($row2 = $stmt2->fetch()){
						$att = $att .  $row2['emp_lname'] . ", ";
					}
					$c++;
				}
				if($string == ''){
					$att = '';
				}
				$data[$y] = array('e_room_des' => $row['e_room_des'], 
									'e_room_id' => $row['e_room_id'], 
									'e_date_f' => $row['e_date_f'],
									'e_time_f' => $row['e_time_f'],
									'e_date_t' => $row['e_date_t'],
									'e_time_t' => $row['e_time_t'],
									'e_reserve_by' => $row['e_reserve_by'],
									'e_reserve_by_id' => $row['e_reserve_by_id'],
									'e_created_by' => $row['e_created_by'], 
									'e_created_by_id' => $row['e_created_by_id'],
									'e_remarks' => $row['e_remarks'],
									'e_status' => $row['e_status'],
									'e_applicant_id' => $row['e_applicant_id'],
									'e_type' => $row['e_type'],
									'e_attendees' => $att,
									'e_other_attendees' => $row['e_other_attendees']);
				
				$y++;
			}
		}catch(PDOException $e) {
			echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
		}

	echo json_encode(utf8ize($data));
}
function eAddSched(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$sched = $data['sched'];

	//dateReserve: "", Stime: "", Etime: "", rooms: "", schedType: "", idnum: "", name: "", remarks: ""
	$dateReserve = $sched->dateReserve;
	$Stime = $sched->Stime;
	$Etime = $sched->Etime;
	$rooms = $sched->rooms;
	$resName = $sched->resName;
	$resID = $sched->resID;
	$eremarks = $sched->eremarks;
	$eattendees = $sched->eattendees;
	$oeattendees = $sched->oeattendees;
	$etype = $sched->etype;
	$userID = $data['userID'];
	$userName = $data['userName'];
	$eStat = $data['eStat'];
	$msg = "";
	$sql = "SELECT COUNT(*) as numReserved FROM e_planner WHERE e_time_f BETWEEN '" . $Stime . "' AND '" . $Etime . "' AND e_date_f = '" . $dateReserve . "' AND e_room_id = " . $rooms . " AND e_status <> 'C'";
	try{
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		$row = $stmt->fetch();
		$numReserved = $row['numReserved'];
		$msg = "The room is not available";
		if($numReserved == 0){
			$sql = "SELECT * FROM room WHERE id = " . $rooms; 
			$db = null;
			$db = getConnection();
			$stmt = $db->query($sql);  
			$stmt->execute();
			$row = $stmt->fetch();
			$roomDes = $row['room_description'] . " " . $row['room_floor'];

			/*$sql = "INSERT INTO e_planner(e_other_attendees, e_status, e_attendees, e_room_des, e_room_id, e_date_f, e_time_f, e_date_t, e_time_t, e_reserve_by_id, e_reserve_by, e_created_by, e_created_by_id, e_remarks, e_type) 
			VALUES ('" . $oeattendees . "','" . $eStat . "', '" . $eattendees . "', '" . $roomDes . "', " . $rooms . ", '" . $dateReserve . "', 
				'" . $Stime . "', '" . $dateReserve . "', '" . $Etime . "', '" . $resID . "', '" . $resName . "', '" . $userName . "', 
				'" . $userID . "', '" . $eremarks . "', '" . $etype . "')";*/
			
			$sql = "INSERT INTO e_planner(e_other_attendees, e_status, e_attendees, e_room_des, e_room_id, e_date_f, e_time_f, e_date_t, 
											e_time_t, e_reserve_by_id, e_reserve_by, e_created_by, e_created_by_id, e_remarks, e_type) 
			VALUES (:oeattendees, :eStat, :eattendees, :roomDes, :rooms, :dateReserve, :Stime, :dateReserve2, :Etime, :resID, :resName, 
					:userName, :userID, :eremarks, :etype)";

			$msg = "You have successfuly reserved a room";

			$stmt = $db->prepare($sql);

			$stmt->bindParam(':oeattendees', $oeattendees);
			$stmt->bindParam(':eStat', $eStat);
			$stmt->bindParam(':eattendees', $eattendees);
			$stmt->bindParam(':roomDes', $roomDes);
			$stmt->bindParam(':rooms', $rooms);
			$stmt->bindParam(':dateReserve', $dateReserve);
			$stmt->bindParam(':Stime', $Stime);
			$stmt->bindParam(':dateReserve2', $dateReserve);
			$stmt->bindParam(':Etime', $Etime);
			$stmt->bindParam(':resID', $resID);
			$stmt->bindParam(':resName', $resName);
			$stmt->bindParam(':userName', $userName);
			$stmt->bindParam(':userID', $userID);
			$stmt->bindParam(':eremarks', $eremarks);
			$stmt->bindParam(':etype', $etype);

			$stmt->execute();

			if($eStat == 'N'){
				emailAdmin($roomDes, $dateReserve, $Stime . ' to ' . $Etime, $resName);
			}
			
		}

	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}
	echo json_encode(utf8ize($msg));

}


function submitInterview(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	//feedback, vAccDate, vDes, profLicense, nonProfLicense, studentLicense, remarksLicense
	$appID = $data['appID'];
	$appName = $data['appName'];
	$posID = $data['posID'];
	$posDes = $data['posDes'];
	$feedback = $data['feedback'];
	$q1 = $feedback->q1;
	$q2 = $feedback->q2;
	$q3 = $feedback->q3;
	$q4 = $feedback->q4;
	$q5 = $feedback->q5;
	$q6 = $feedback->q6;
	$q7 = $feedback->q7;
	$q8 = $feedback->q8;
	$q9 = $feedback->q9;
	$q10 = $feedback->q10;
	$q11 = $feedback->q11;
	$q12 = $feedback->q12;
	$q13 = $feedback->q13;
	$q14 = $feedback->q14;
	$vAccDate = $data['vAccDate'];
	$vDes = $data['vDes'];
	$profLicense = $data['profLicense'];
	$nonProfLicense = $data['nonProfLicense'];
	$studentLicense = $data['studentLicense'];
	$remarksLicense = $data['remarksLicense'];
	$remarksInterview = $data['remarksInterview'];
	$reco = $data['reco'];
	$startDate = $data['startDate'];
	$salary = $data['salary'];
	$userName = $data['userName'];
	$userID = $data['userID'];

	$brief = "Vechicular Accident Dated: " . $vAccDate . ", Details " . $vDes;
	$dateToday = date("Y-m-d");

	$sql = "INSERT INTO app_interview(app_applicant, app_position, app_position_id, int_date, gen_appearance, 
		self_confidence, self_expression, physical_condition, mental_alertness, maturity_judgement, 
		gen_attitude, edu_background, ability_along, experience, job_stability, motivation, driver_license, vechicular_accident, 
		accident_brief, pLicense, npLicense, sLicense, lRemarks, remarksInterview,
		recommendation, prepared_start, prepared_salary, interviewer, interviewer_id, int_status) 
		VALUES('" . $appID . "', '" . $posDes . "', " . $posID . ", '" . $dateToday . "', '" . $q1 . "', 
			'" . $q2 . "', '" . $q3 . "', '" . $q4 . "', '" . $q5 . "', '" . $q6 . "', 
			'" . $q7 . "', '" . $q8 . "', '" . $q9 . "', '" . $q10 . "', '" . $q11 . "', '" . $q12 . "', '" . $q13 . "', '" . $q14 . "', 
			'" . $brief . "', '" . $profLicense . "', '" . $nonProfLicense . "', '" . $studentLicense . "', '" . $remarksLicense . "', 
			'" . $remarksInterview . "','" . $reco . "', '" . $startDate . "', '" . $salary . "', '" . $userName . "', '" . $userID . "', '')";

	try{
		$data = array();
		$db = getConnection();
		if($stmt = $db->query($sql)){
		//$stmt->execute()
			$response = "success";
		}else{
			$response = "failed";
		}
		
	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}	

	echo json_encode(utf8ize($response));
}
function updateSched(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$id = $data['id'];
	$status = $data['status'];

	$sql = "UPDATE e_planner SET e_status = '" . $status . "' WHERE id = " . $id;
	try{
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		if($stmt->execute()){
			$response = "success";
			$db = null;

			$sql = "SELECT * FROM e_planner WHERE id = " . $id;
			$db = getConnection();
			$stmt = $db->query($sql);  
			$stmt->execute();
			$row = $stmt->fetch();

			$roomDes = $row["e_room_des"];
			$dateReserve = $row["e_date_f"];
			$Stime = $row["e_time_f"];
			$Etime = $row["e_time_t"];
			$resName = $row["e_reserve_by"];

			emailAdmin($roomDes, $dateReserve, $Stime . ' to ' . $Etime, $resName);

		}
		
	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}
	echo json_encode(utf8ize($response));
}

function eAllHumans(){
	$sql = "SELECT * FROM employee_list WHERE emp_status = 'ACT'";
	$data = array();

	try{
		
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while($row = $stmt->fetch()){
			$empName = $row['sur_name'] . " " . $row['given_name'] . " " . $row['mi_name'];

			$data[] = array('emp_code' => $row['emp_code'], 'emp_name' => $empName);
		}
	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode($data);
}

function eGetRooms(){
	/*$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);*/
	//$date = $data['date'];

	$sql = "SELECT * FROM room";

	try{
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
			while($row = $stmt->fetch()){
				$data[] = array('id' => $row['id'], 'des' => $row['room_description'] . " " . $row['room_floor']);
			}
	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode($data);
}

function getReporting(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$id = $data['id'];

	$data = array();
	$sql = "SELECT * FROM employee_record WHERE emp_code = '" . $id . "'";
	$db = getConnection();
	$stmt = $db->query($sql);
	$stmt->execute();
	$row = $stmt->fetch();

	$data[] = array(
				array('rid' => $row['re_id'], 'rName' => $row['re_direct']), 
				array('rid' => $row['re_id_1'], 'rName' => $row['re_direct_1']), 
				array('rid' => $row['re_id_2'], 'rName' => $row['re_direct_2']), 
				array('rid' => $row['re_id_3'], 'rName' => $row['re_direct_3']),
				array('rid' => $row['approver_actual_ot_id'], 'rName' => $row['approver_actual_ot_name']),
				array('rid' => $row['pmes_approver_id'], 'rName' => $row['pmes_approver_name'])
			);
	
	echo json_encode($data);
}

/*function retrieveApplication(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$appType = $data['appType'];
	$fdate = $data['fdate'];
	$tdate = $data['tdate'];
	$empID = $data['empID'];
	$datas = array();

	if($appType == 'cws'){
		$sql = "SELECT * FROM cws_header WHERE cws_eff_from BETWEEN '" . $fdate . "' AND '" . $tdate . "' and cws_crt_id = '" . $empID . "' and cws_status = 'X'";
	}
	else if($appType == 'loa'){
		$sql = "SELECT * FROM leave_table WHERE lv_fdate BETWEEN '" . $fdate . "' AND '" . $tdate . "' and lv_emp_code = '" . $empID . "' and lv_status = 'X'";
	}
	else if($appType == 'ob'){
		$sql = "SELECT * FROM ob_details WHERE ob_from_date BETWEEN '" . $fdate . "' AND '" . $tdate . "' and ob_emp_code = '" . $empID . "' and ob_status = 'X'";
	}
	else if($appType == 'ot'){
		$sql = "SELECT * FROM ot_details WHERE ot_fdate BETWEEN '" . $fdate . "' AND '" . $tdate . "' and ot_emp_code = '" . $empID . "' and ot_status = 'S'";
	}
	else if($appType == 'dtr'){
		$sql = "SELECT * FROM dtr_log WHERE dtr_date BETWEEN '" . $fdate . "' AND '" . $tdate . "' and dtr_id = '" . $empID . "' ORDER BY dtr_date DESC";
	}

	$db = getConnection();
	$stmt = $db->query($sql);
	$stmt->execute();
	while ( $row = $stmt->fetch()) {
	    $datas[] = $row;
	}

	echo json_encode(utf8ize($datas));
}*/

function getLeaveRemarks(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$emp_code = $data['emp_code'];
	$fdate = $data['fdate'];
	$tdate = $data['tdate'];

	$datas = array();
	//$sql = "SELECT a.lv_reason FROM leave_table a, leave_details b WHERE a.lv_id = b.lv_hdr_id AND a.lv_status = ? AND a.lv_emp_code = ? and b.lv_date = ?";
	$sql = "SELECT 'LEAVE: ' + a.lv_reason AS lv_reason, b.lv_date, a.lv_emp_name FROM leave_table a, leave_details b WHERE a.lv_id = b.lv_hdr_id AND a.lv_status = ? AND a.lv_emp_code = ? and b.lv_date BETWEEN ? AND ?";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array('X', $emp_code, $fdate, $tdate));

	if($stmt->rowCount() != 0){
		while ($row = $stmt->fetch()) {
			$datas[] = $row;
		}
		//$leaveRemarks = "LEAVE: " . $row['lv_reason'];
	}

	echo json_encode(utf8ize($datas));
}

function getOBRemarks(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$emp_code = $data['emp_code'];
	$date = $data['date'];

	$sql = "SELECT ob_purpose FROM ob_details WHERE ob_emp_code = ? AND ob_from_date = ? AND ob_status = ?";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array($emp_code, $date, 'X'));

	if($stmt->rowCount() != 0){
		$row = $stmt->fetch();
		$obRemarks = $row['ob_purpose'];
	}else{
		$obRemarks = "";
	}

	echo json_encode(utf8ize($obRemarks));
}



function retrieveApplication(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$appType = $data['appType'];
	$fdate = $data['fdate'];
	$tdate = $data['tdate'];
	$empID = $data['empID'];

	$empID2 = $data['empID'];

	$datas = array();


	$empID2 = convertID($empID);

	if($appType == 'cws'){

		$sql = "SELECT a.id, b.cws_date, b.cws_day, b.cws_change_in, b.cws_change_out, b.cws_remarks, a.cws_reason FROM cws_header a, cws_details b WHERE a.id = b.cws_header_id AND a.cws_eff_from BETWEEN '" . $fdate . "' AND '" . $tdate . "' and a.cws_crt_id = '" . $empID . "' and a.cws_status = 'X' ORDER BY b.cws_date DESC";
		$db = getConnection();
		$stmt = $db->query($sql);
		$stmt->execute();
		while ( $row = $stmt->fetch()) {
		    $datas[] = $row;
		}
	}
	else if($appType == 'loa'){
		if($empID == 'S04-035' || $empID == 'S00-039' || $empID == 'A97-079'){
			$empID2 = oldID($empID);
		}

		// $sql = "SELECT * FROM emp_applied_leave WHERE emp_code = '" . $empID2 . "' AND leave_date BETWEEN '" . $fdate . "' AND '" . $tdate . "' ORDER BY leave_date DESC";
		$sql = "SELECT a.*, b.* FROM leave_table a, leave_details b WHERE a.lv_id=b.lv_hdr_id AND a.lv_emp_code='" . $empID2 . "' AND  a.lv_status = 'X' AND b.lv_date BETWEEN '" . $fdate . "' AND '" . $tdate . "' ORDER BY b.lv_date DESC";
		$selected = idntfyPayroll($empID);
		$db = getConnection($selected);

		$stmt = $db->query($sql);
		$stmt->execute();
		while ( $row = $stmt->fetch()) {
			if($row['lv_type'] == 'S'){
				$row['lv_type'] = 'SICK LEAVE';
			}else if($row['lv_type'] == 'V'){
				$row['lv_type'] = 'VACATION LEAVE';
			}else if($row['lv_type'] == 'E'){
				$row['lv_type'] = 'EMERGENCY LEAVE';
			}else if($row['lv_type'] == 'A'){
				$row['lv_type'] = 'AWOL';
			}else if($row['lv_type'] == 'P'){
				$row['lv_type'] = 'PATERNITY LEAVE';
			}else if($row['lv_type'] == 'M'){
				$row['lv_type'] = 'MATERNITY LEAVE';
			}else if($row['lv_type'] == 'B'){
				$row['lv_type'] = 'ABSENT';
			}

		    $datas[] = $row;
		}
	}
	else if($appType == 'ob'){
		$sql = "SELECT * FROM ob_details WHERE ob_from_date BETWEEN '" . $fdate . "' AND '" . $tdate . "' and ob_emp_code = '" . $empID . "' and ob_status = 'X' ORDER BY ob_from_date DESC";
		$db = getConnection();
		$stmt = $db->query($sql);
		$stmt->execute();
		while ( $row = $stmt->fetch()) {
		    $datas[] = $row;
		}
	}
	else if($appType == 'ot'){
		if($empID == 'S04-035' || $empID == 'S00-039' || $empID == 'A97-079'){
			$empID2 = oldID($empID);
		}
		$sql = "SELECT * FROM overtime_table WHERE emp_code = '" . $empID2 . "' AND ot_date BETWEEN '" . $fdate . "' AND '" . $tdate . "' ORDER BY ot_date DESC";
		$selected = idntfyPayroll($empID);
		$db = connectPayrollDB($selected);

		$stmt = $db->query($sql);
		$stmt->execute();
		while ( $row = $stmt->fetch()) {
		    $datas[] = $row;
		}
	}
	else if($appType == 'dtr'){
		if($empID == 'S04-035' || $empID == 'S00-039' || $empID == 'A97-079'){
			$empID2 = oldID($empID);
		}
		$datediff = strtotime($tdate) - strtotime($fdate);
		$datediff = $datediff / (60 * 60 * 24);
		$currDate = $fdate;
		while($datediff >= 0){
			$sql = "SELECT * FROM dtr_log WHERE dtr_id = '" . $empID . "' and dtr_date = '" . date('Y-m-d', strtotime($currDate)) . "'  ORDER BY dtr_date ASC";
			// $db = getPayrollDataSource($empID);
			$db=getConnection();
			$stmt = $db->query($sql);
			$stmt->execute();
			$row = $stmt->fetchAll();

			if(sizeof($row) == 0){
				$datas[] = array('dtr_id'=>$empID, 'dtr_date'=>date('Y-m-d', strtotime($currDate)), 'dtr_time'=>'-', 'dtr_mode'=>'-', 'dtr_name'=>getNameFromDTRLog($empID2, $empID));
			}else{
				$x = 0;
				while(sizeof($row) > $x){
					$datas[] = $row[$x];
					$x++;
				}
			}
			$currDate = date('Y-m-d', strtotime($currDate . ' +1 day'));
			
			$datediff--;
		}
		$db = null;
	}else if($appType == 'sp'){
		
		
		$sql = "
		SELECT 
			(SELECT TOP 1 leave_description FROM leave_type WHERE leave_code = ss_type) AS suspension_description, 
			* 
		FROM 
			suspension_header 
		WHERE 
			ss_fdate BETWEEN '".$fdate."' AND '".$tdate."' 
			AND ss_status = 'X' 
			AND ss_emp_code = '".$empID."' 
		ORDER BY 
			ss_fdate ASC
		";



			
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while($row = $stmt->fetch()){
			$datas[] = $row;
		}

		$db = null;


	}
	
	echo json_encode(utf8ize($datas));
}

function getNameFromDTRLog($empID2, $empID){
	
	$sql = "SELECT TOP 1 dtr_name, dtr_date FROM dtr_log WHERE dtr_id = '" . $empID . "' ORDER BY dtr_date DESC";
	$db = getConnection();
	$stmt = $db->query($sql);
	$stmt->execute();
	$row = $stmt->fetchAll();
	
	return $row[0]['dtr_name'];
}

function idntfy($id){
	return substr($id, 0, 1);
}


function getAttendanceLog (){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$emp_code = $data['emp_code'];
	$lname = $data['lname'];
	
	$from = strtotime(date('Y-m-d') . ' -30 days');
	$to = strtotime(date('Y-m-d'));
	$datas = array();
	$sql = "";

	$sql = "SELECT DISTINCT dtr_date, dtr_id, dtr_name, dtr_time, dtr_mode, dtr_company FROM dtr_log WHERE dtr_id = '" . $emp_code . "' AND dtr_date BETWEEN '" . date('Y-m-d', $from) . "' AND '" . date('Y-m-d', $to) . "' ORDER BY dtr_date DESC";

	$db = getConnection();
	$stmt = $db->query($sql);
	$stmt->execute();
	while ( $row = $stmt->fetch()) {
	    $datas[] = $row;
	}
	echo json_encode(utf8ize($datas));
}

function getAttendanceLogDay (){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$emp_code = $data['emp_code'];

	$day = $data['day'];
	$lname = $data['lname'];

	$datas = array();

	//$sql = "SELECT * FROM dtr_log WHERE dtr_id = '" . $emp_code . "' AND dtr_date = '" . $day . "'";
	$sql = "SELECT DISTINCT dtr_date, dtr_id, dtr_name, dtr_time, dtr_mode, dtr_company FROM dtr_log WHERE dtr_id = '" . $emp_code . "' AND dtr_date = '" . $day . "'";
	$db = getConnection();
	$stmt = $db->query($sql);
	$stmt->execute();
	while ( $row = $stmt->fetch()) {
	    $datas[] = $row;
	}
	echo json_encode(utf8ize($datas));
}

function getAttendanceLogDay2 (){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$emp_code = $data['emp_code'];

	$day = $data['day'];

	$datas = array();

	$sql = "SELECT * FROM dtr_log WHERE dtr_id LIKE '%" . $emp_code . "%' AND dtr_date = '" . $day . "'";
	$db = getConnection();
	$stmt = $db->query($sql);
	$stmt->execute();
	while ( $row = $stmt->fetch()) {
	    $datas[] = $row;
	}
	echo json_encode(utf8ize($datas));
}

function getAllAttendanceLogs(){

	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$from = $data['from'];
	$to = $data['to'];
	$company = $data['company'];

	$datas = array();
	$sql = "SELECT * FROM dtr_log WHERE dtr_date BETWEEN '" . $from . "' AND '" . $to . "' AND dtr_company LIKE '%" . $company . "%' ORDER BY dtr_name ASC, dtr_date ASC";

	$db = getConnection();
	$stmt = $db->query($sql);
	while ( $row = $stmt->fetch()) {
	   // Apply date-based dtr_source logic - set to "-" for dates earlier than September 26, 2025
		$currentDateCheck = $row['dtr_date'];
		$cutoffDate = '2025-09-26';
		$row['dtr_source'] = ($currentDateCheck < $cutoffDate) ? '-' : ($row['dtr_source'] === null ? 'Biometric / ID Card' : $row['dtr_source']);
		$datas[] = $row;
	}
	echo json_encode(utf8ize($datas));

}

// function getAttendanceLogToday(){
// 	$datas = array();
// 	//$sql = "SELECT * FROM dtr_log WHERE dtr_date = '" . date("Y-m-d") . "' AND dtr_company IN ('ASPAC-RNF', 'ASPAC-HD', 'SLI-RNF', 'SLI-HD') ORDER BY id DESC";
// 	$sql = "SELECT DISTINCT dtr_id, dtr_name, dtr_date, dtr_time, dtr_mode, dtr_company, dtr_source FROM dtr_log WHERE dtr_date = '" . date("Y-m-d") . "' AND dtr_company IN ('ASPAC-RNF', 'ASPAC-HD', 'SLI-RNF', 'SLI-HD') ORDER BY dtr_time DESC";
// 	$db = getConnection();
// 	$stmt = $db->query($sql);
// 	while ( $row = $stmt->fetch()) {
// 	    $datas[] = $row;
// 	}
// 	echo json_encode($datas);
// }

// function getAttendanceLogTodayCCU(){
// 	$datas = array();
// 	$sql = "SELECT DISTINCT dtr_id, dtr_name, dtr_date, dtr_time, dtr_mode, dtr_company ,dtr_source  FROM dtr_log WHERE dtr_date = '" . date("Y-m-d") . "' AND dtr_company IN ('CCU-RNF', 'CCU-HD') ORDER BY dtr_time DESC";

// 	$db = getConnection();
// 	$stmt = $db->query($sql);
// 	while ( $row = $stmt->fetch()) {
// 	    $datas[] = $row;
// 	}
// 	echo json_encode($datas);
// }

// function getAttendanceLogTodayCebu(){
// 	$datas = array();
// 	$sql = "SELECT DISTINCT dtr_id, dtr_name, dtr_date, dtr_time, dtr_mode, dtr_company ,dtr_source FROM dtr_log WHERE dtr_date = '" . date("Y-m-d") . "' AND dtr_company IN ('CEBU-RNF', 'CEBU-HD') ORDER BY dtr_time DESC";

// 	$db = getConnection();
// 	$stmt = $db->query($sql);
// 	while ( $row = $stmt->fetch()) {
// 	    $datas[] = $row;
// 	}
// 	echo json_encode($datas);
// }

function getAttendanceLogToday(){
	$datas = array();
	//$sql = "SELECT * FROM dtr_log WHERE dtr_date = '" . date("Y-m-d") . "' AND dtr_company IN ('ASPAC-RNF', 'ASPAC-HD', 'SLI-RNF', 'SLI-HD') ORDER BY id DESC";
	$sql = "SELECT DISTINCT dtr_id, dtr_name, dtr_date, dtr_time, dtr_mode, dtr_company,dtr_source FROM dtr_log WHERE dtr_date = '" . date("Y-m-d") . "' AND dtr_company IN ('ASPAC-RNF', 'ASPAC-HD', 'SLI-RNF', 'SLI-HD') ORDER BY dtr_time DESC";
	$db = getConnection();
	$stmt = $db->query($sql);
	while ( $row = $stmt->fetch()) {
		// Apply date-based dtr_source logic - set to "-" for dates earlier than September 26, 2025
		$currentDateCheck = $row['dtr_date'];
		$cutoffDate = '2025-09-26';
		$row['dtr_source'] = ($currentDateCheck < $cutoffDate) ? '-' : ($row['dtr_source'] === null ? 'Biometric / ID Card' : $row['dtr_source']);
		$datas[] = $row;
	}
	echo json_encode($datas);
}

function getAttendanceLogTodayCCU(){
	$datas = array();
	$sql = "SELECT DISTINCT dtr_id, dtr_name, dtr_date, dtr_time, dtr_mode, dtr_company,dtr_source  FROM dtr_log WHERE dtr_date = '" . date("Y-m-d") . "' AND dtr_company IN ('CCU-RNF', 'CCU-HD') ORDER BY dtr_time DESC";

	$db = getConnection();
	$stmt = $db->query($sql);
	while ( $row = $stmt->fetch()) {
		// Apply date-based dtr_source logic - set to "-" for dates earlier than September 26, 2025
		$currentDateCheck = $row['dtr_date'];
		$cutoffDate = '2025-09-26';
		$row['dtr_source'] = ($currentDateCheck < $cutoffDate) ? '-' : ($row['dtr_source'] === null ? 'Biometric / ID Card' : $row['dtr_source']);
		$datas[] = $row;
	}
	echo json_encode($datas);
}

function getAttendanceLogTodayCebu(){
	$datas = array();
	$sql = "SELECT DISTINCT dtr_id, dtr_name, dtr_date, dtr_time, dtr_mode, dtr_company ,dtr_source  FROM dtr_log WHERE dtr_date = '" . date("Y-m-d") . "' AND dtr_company IN ('CEBU-RNF', 'CEBU-HD') ORDER BY dtr_time DESC";

	$db = getConnection();
	$stmt = $db->query($sql);
	while ( $row = $stmt->fetch()) {
		// Apply date-based dtr_source logic - set to "-" for dates earlier than September 26, 2025
		$currentDateCheck = $row['dtr_date'];
		$cutoffDate = '2025-09-26';
		$row['dtr_source'] = ($currentDateCheck < $cutoffDate) ? '-' : ($row['dtr_source'] === null ? 'Biometric / ID Card' : $row['dtr_source']);
		$datas[] = $row;
	}
	echo json_encode($datas);
}

function getEmployeesCompany(){

	/*$datas = array();
	$sql = "SELECT emp_code, emp_lname, emp_fname, emp_mid FROM comp201 WHERE emp_status <> 'Resign'";

	$db = getConnectionDTR();
	$stmt = $db->query($sql);
	while ( $row = $stmt->fetch()) {
	    $datas[] = array(
	    	'emp_code'=> $row['emp_code'], 
	    	'emp_code2'=> $row['emp_code'], 
	    	'emp_lname'=> rawurldecode($row['emp_lname']), 
	    	'emp_fname'=> rawurldecode($row['emp_fname']),
	    	'emp_mid'=> rawurldecode($row['emp_mid']),
	    	'company' => 'ASPAC');
	}
	$db = null;

	$db2 = getConnectionDTRSH();
	$stmt2 = $db2->query($sql);
	while ( $row2 = $stmt2->fetch()) {
	    $datas[] = array(
	    	'emp_code'=> 'S' . $row2['emp_code'], 
	    	'emp_code2'=> rawurldecode($row2['emp_code']), 
	    	'emp_lname'=> rawurldecode($row2['emp_lname']), 
	    	'emp_fname'=> rawurldecode($row2['emp_fname']),
	    	'emp_mid'=> $row2['emp_mid'],
	    	'company' => 'SUPERHAWK');
	}
	$db2 = null;

	$db3 = getConnectionPCebu();
	$stmt3 = $db3->query($sql);
	while ( $row3 = $stmt3->fetch()) {
	    $datas[] = array(
	    	'emp_code'=> $row3['emp_code'], 
	    	'emp_code2'=> rawurldecode($row3['emp_code']), 
	    	'emp_lname'=> rawurldecode($row3['emp_lname']), 
	    	'emp_fname'=> rawurldecode($row3['emp_fname']),
	    	'emp_mid'=> $row3['emp_mid'],
	    	'company' => 'ASPAC');
	}
	$db3 = null;

	$db4 = getConnectionPTest();
	$stmt4 = $db4->query($sql);
	while ( $row4 = $stmt4->fetch()) {
	    $datas[] = array(
	    	'emp_code'=> $row4['emp_code'], 
	    	'emp_code2'=> rawurldecode($row4['emp_code']), 
	    	'emp_lname'=> rawurldecode($row4['emp_lname']), 
	    	'emp_fname'=> rawurldecode($row4['emp_fname']),
	    	'emp_mid'=> $row4['emp_mid'],
	    	'company' => 'ASPAC');
	}
	$db4 = null;*/

	$sql = "SELECT b.sur_name, b.given_name, b.mi_name, b.emp_code, (SELECT comp_prefix FROM Company_list WHERE id = a.company_code) AS company FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT'";
	$db = getConnection();
	$stmt = $db->query($sql);
	while ( $row = $stmt->fetch()) {
	    $datas[] = array(
	    	'emp_code'=> $row['emp_code'], 
	    	'emp_code2'=> $row['emp_code'], 
	    	'emp_lname'=> rawurldecode($row['sur_name']), 
	    	'emp_fname'=> rawurldecode($row['given_name']),
	    	'emp_mid'=> rawurldecode($row['mi_name']),
	    	'company' => $row['company']);
	}

	echo json_encode(utf8ize($datas));
}

function getComp201(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$datas = array();

	$hris_code = $data['emp_code'];
	$company = $data['company'];
	$emp_code = $data['emp_code'];

	$dbName = idntfyPayroll($emp_code);
	$emp_code = convertID($emp_code);
	/*if($emp_code[0] == 'A' || $emp_code[0] == 'S' || $emp_code[0] == 'K'){
		if($dbName != 'payroll_test'){
			$emp_code = substr($emp_code, 1, 6);
		}
	}*/

	$sql = "SELECT a.emp_code, a.emp_fname, a.emp_mid, a.emp_lname, a.emp_hdate, a.emp_anniv, a.emp_rdate, a.emp_position, a.emp_pagno, a.emp_sssno, a.emp_tinno, a.emp_acctno, a.emp_status, a.emp_taxcode, a.emp_sl, a.emp_vl, a.emp_contract_status, b.emp_philno, c.branch_name, d.dept_name, a.emp_regularization, a.emp_pmes_due_date, a.emp_contract_status, a.emp_eval_due_date, a.emp_rtype, a.schedule_code FROM comp201 a, emp201 b, branch c, department d WHERE a.emp_code = b.emp_code AND c.branch_code = a.emp_branch AND d.dept_id = a.emp_dept AND a.emp_code = '" . $emp_code . "' AND a.emp_status <> 'Resign'";

	try{
		$db = getConnection();
		$stmt = $db->query($sql);
		$row = $stmt->fetch();
		if(!$row){
			$sql = "SELECT a.emp_code, a.emp_fname, a.emp_mid, a.emp_lname, a.emp_hdate, a.emp_anniv, a.emp_rdate, a.emp_position, a.emp_pagno, a.emp_sssno, a.emp_tinno, a.emp_acctno, a.emp_status, a.emp_taxcode, a.emp_sl, a.emp_vl, a.emp_contract_status, b.emp_philno, c.branch_name, d.dept_name, a.emp_regularization, a.emp_pmes_due_date, a.emp_contract_status, a.emp_eval_due_date, a.emp_rtype, a.schedule_code FROM comp201 a, emp201 b, branch c, department d WHERE a.emp_code = b.emp_code AND c.branch_code = a.emp_branch AND d.dept_id = a.emp_dept AND a.emp_barcode = '" . $emp_code . "' AND a.emp_status <> 'Resign'";
			$db = null;
			$db = getConnection();
			$stmt = $db->query($sql);
			$row = $stmt->fetch();


		}
		$datas[] = $row;

		$datas[0]['emp_name'] = $row['emp_fname'] . ' ' . $row['emp_mid'] . ' ' . $row['emp_lname'];
		$compDetails[] = getCompanyName($hris_code);
		$datas[0]['emp_name'] = $row['emp_fname'] . ' ' . $row['emp_mid'] . ' ' . $row['emp_lname'];
		$datas[0]['emp_company'] = $compDetails['comp_name'];
		$datas[0]['emp_pres'] = $compDetails['emp_pres'];

	}catch(PDOException $e){
		$datas["message"] = "Something went wrong, Error Details -> " . $e;
	}
	
	echo json_encode(utf8ize($datas));
}

function getPMA(){

	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$datas = array();
	$company = $data['company'];
	$emp_code = $data['emp_code'];

	/*if($emp_code[0] == 'A' || $emp_code[0] == 'S' || $emp_code[0] == 'K'){
		$emp_code = substr($emp_code, 1, 6);
	}*/
	$emp_code = convertID($emp_code);

	$sql = "SELECT a.* FROM person_movement a, comp201 b WHERE remarks LIKE 'PMA%' AND a.id_no = b.emp_code AND b.emp_status <> 'Resign' AND a.id_no = '" . $emp_code . "'";

	try{
		$db = getConnection();
		$stmt = $db->query($sql);
		$datas = array();
		while ( $row = $stmt->fetch()) {
		    $datas[] = $row;
		}
	}catch(PDOException $e){
		$datas["message"] = "Something went wrong, Error Details -> " . $e;
	}

	echo json_encode(utf8ize($datas));

}

function getPMES(){

	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$datas = array();
	$company = $data['company'];
	$emp_code = $data['emp_code'];

	/*if($emp_code[0] == 'A' || $emp_code[0] == 'S' || $emp_code[0] == 'K'){
		$emp_code = substr($emp_code, 1, 6);
	}*/
	$emp_code = convertID($emp_code);

	$sql = "SELECT * FROM person_movement WHERE remarks LIKE 'PMES%' AND id_no = '" . $emp_code . "' ORDER BY move_date DESC";

	try{
		$db = getConnection();
		$stmt = $db->query($sql);
		$datas = array();
		while ( $row = $stmt->fetch()) {
		    $datas[] = $row;
		}
	}catch(PDOException $e){
		$datas["message"] = "Something went wrong, Error Details -> " . $e;
	}

	echo json_encode(utf8ize($datas));

}

function getTraining(){

	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$datas = array();
	$company = $data['company'];
	$emp_code = $data['emp_code'];

	/*if($emp_code[0] == 'A' || $emp_code[0] == 'S' || $emp_code[0] == 'K'){
		$emp_code = substr($emp_code, 1, 6);
	}*/
	$emp_code = convertID($emp_code);

	$sql = "SELECT a.* FROM res_training a, comp201 b WHERE a.id_no = b.emp_code AND b.emp_status <> 'Resign' AND a.id_no = '" . $emp_code . "' ORDER BY a.train_date DESC";

	try{
		$db = getConnection();
		$stmt = $db->query($sql);
		$datas = array();
		while ( $row = $stmt->fetch()) {
		    $datas[] = $row;
		}
	}catch(PDOException $e){
		$datas["message"] = "Something went wrong, Error Details -> " . $e;
	}

	echo json_encode(utf8ize($datas));

}

function getReward(){

	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$datas = array();
	$company = $data['company'];
	$emp_code = $data['emp_code'];

	/*if($emp_code[0] == 'A' || $emp_code[0] == 'S' || $emp_code[0] == 'K'){
		$emp_code = substr($emp_code, 1, 6);
	}*/
	$emp_code = convertID($emp_code);

	$sql = "SELECT a.* FROM res_reward a, comp201 b WHERE b.emp_code = a.id_no AND b.emp_status <> 'Resign' AND id_no = '" . $emp_code . "' ORDER BY date_reward DESC";

	try{
		$db = getConnection();
		$stmt = $db->query($sql);
		$datas = array();
		while ( $row = $stmt->fetch()) {
		    $datas[] = $row;
		}
	}catch(PDOException $e){
		$datas["message"] = "Something went wrong, Error Details -> " . $e;
	}


	echo json_encode(utf8ize($datas));

}

function getEmpCalendar(){

	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$datas = array();
	$company = $data['company'];
	$emp_code = $data['emp_code'];

	/*if($emp_code[0] == 'A' || $emp_code[0] == 'S' || $emp_code[0] == 'K'){
		$emp_code = substr($emp_code, 1, 6);
	}*/
	$emp_code = convertID($emp_code);

	$sql = "SELECT * FROM emp_calendar WHERE emp_id = '" . $emp_code . "' ORDER BY emp_date DESC";

	try{
		$db = getPayrollDataSource($data['emp_code']);
		$stmt = $db->query($sql);
		$datas = array();
		while ( $row = $stmt->fetch()) {
		    $datas[] = $row;
		}
	}catch(PDOException $e){
		$datas["message"] = "Something went wrong, Error Details -> " . $e;
	}

	echo json_encode(utf8ize($datas));

}

function getEmpSched(){

	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$datas = array();
	$company = $data['company'];
	$group_code = $data['group_code'];

	$sql = "SELECT * FROM group_schedule_dtl WHERE group_code = '" . $group_code . "'";


	try{
		if($company == 'ASPAC'){
			$db = getConnectionDTR();
			$stmt = $db->query($sql);
			while ( $row = $stmt->fetch()) {
			    $datas[] = $row;
			}
			if(sizeof($datas) == 0){
				$db = getConnectionPTest();
				$stmt = $db->query($sql);
				while ( $row = $stmt->fetch()) {
				    $datas[] = $row;
				}
				if(sizeof($datas) == 0){
					$db = getConnectionPCebu();
					$stmt = $db->query($sql);
					while ( $row = $stmt->fetch()) {
					    $datas[] = $row;
					}
				}
			}
		}else if($company == 'SUPERHAWK'){
			$db = getConnectionDTRSH();
			$stmt = $db->query($sql);
			while ( $row = $stmt->fetch()) {
			    $datas[] = $row;
			}
			if(sizeof($datas) == 0){
				$db = getConnectionPTest();
				$stmt = $db->query($sql);
				while ( $row = $stmt->fetch()) {
				    $datas[] = $row;
				}
			}
		}else if($company == 'AWLI'){
			$db = getConnectionPAwli();
			$stmt = $db->query($sql);
			while ( $row = $stmt->fetch()) {
			    $datas[] = $row;
			}
			if(sizeof($datas) == 0){
				$db = getConnectionPTest();
				$stmt = $db->query($sql);
				while ( $row = $stmt->fetch()) {
				    $datas[] = $row;
				}
			}
		}
	}catch(PDOException $e){
		$datas["message"] = "Something went wrong, Error Details -> " . $e;
	}

	echo json_encode(utf8ize($datas));

}

function getOffense(){

	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$datas = array();
	$company = $data['company'];
	$emp_code = $data['emp_code'];

	/*if($emp_code[0] == 'A' || $emp_code[0] == 'S' || $emp_code[0] == 'K'){
		$emp_code = substr($emp_code, 1, 6);
	}*/
	$emp_code = convertID($emp_code);

	$sql = "SELECT a.* FROM res_offense a, comp201 b WHERE b.emp_code = a.id_no AND b.emp_status <> 'Resign' AND id_no = '" . $emp_code . "' ORDER BY date_offense DESC";

	try{
		$db = getConnection();
		$stmt = $db->query($sql);
		$datas = array();
		while ( $row = $stmt->fetch()) {
		    $datas[] = $row;
		}
	}catch(PDOException $e){
		$datas["message"] = "Something went wrong, Error Details -> " . $e;
	}

	echo json_encode(utf8ize($datas));
}

function getEmploymentRecord(){

	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$datas = array();
	$company = $data['company'];
	$emp_code = $data['emp_code'];


	/*if($emp_code[0] == 'A' || $emp_code[0] == 'S' || $emp_code[0] == 'K'){
		$emp_code = substr($emp_code, 1, 6);
	}*/
	$emp_code = convertID($emp_code);

	$sql = "SELECT a.* FROM emp_records a, comp201 b WHERE b.emp_code = a.emp_code AND b.emp_status <> 'Resign' AND a.emp_code = '" . $emp_code . "'";

	try{
		$db = getConnection();
		$stmt = $db->query($sql);
		$datas = array();
		while ( $row = $stmt->fetch()) {
		    $datas[] = $row;
		}
	}catch(PDOException $e){
		$datas["message"] = "Something went wrong, Error Details -> " . $e;
	}

	echo json_encode(utf8ize($datas));
}

function getEmp201(){

	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$datas = array();
	$company = $data['company'];
	$emp_code = $data['emp_code'];

	/*if($emp_code[0] == 'A' || $emp_code[0] == 'S' || $emp_code[0] == 'K'){
		$emp_code = substr($emp_code, 1, 6);
	}*/
	$emp_code = convertID($emp_code);

	$sql = "SELECT a.*, b.emp_status FROM emp201 a, comp201 b WHERE a.emp_code = b.emp_code AND a.emp_code = '" . $emp_code . "' AND b.emp_status <> 'Resign'";

	try{
		$db = getConnection();
		$stmt = $db->query($sql);
		$datas = array();
		$row = $stmt->fetch();
		$datas = $row;
		if(!$datas){
			$sql = "SELECT a.*, b.emp_status FROM emp201 a, comp201 b WHERE a.emp_code = b.emp_code AND b.emp_barcode = '" . $emp_code . "' AND b.emp_status <> 'Resign'";
			$db = null;
			$db = getConnection();
			$stmt = $db->query($sql);
			$datas = array();
			$row = $stmt->fetch();
			$datas = $row;
		}

	}catch(PDOException $e){
		$datas["message"] = "Something went wrong, Error Details -> " . $e;
	}

	echo json_encode(utf8ize($datas));
}

function getFamily(){

	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$datas = array();
	$company = $data['company'];
	$emp_code = $data['emp_code'];

	/*if($emp_code[0] == 'A' || $emp_code[0] == 'S' || $emp_code[0] == 'K'){
		$emp_code = substr($emp_code, 1, 6);
	}*/
	$emp_code = convertID($emp_code);

	$sql = "SELECT a.* FROM emp_dependents a, comp201 b WHERE a.emp_code = b.emp_code AND b.emp_status <> 'Resign' AND a.emp_code = '" . $emp_code . "' ORDER BY a.bdate_dep ASC";

	try{
		$db = getConnection();
		$stmt = $db->query($sql);
		$datas = array();
		while ( $row = $stmt->fetch()) {
		    $datas[] = $row;
		}
	}catch(PDOException $e){
		$datas["message"] = "Something went wrong, Error Details -> " . $e;
	}

	echo json_encode(utf8ize($datas));
}

function getEducAttains(){

	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$datas = array();
	$company = $data['company'];
	$emp_code = $data['emp_code'];


	/*if($emp_code[0] == 'A' || $emp_code[0] == 'S' || $emp_code[0] == 'K'){
		$emp_code = substr($emp_code, 1, 6);
	}*/
	$emp_code = convertID($emp_code);


	$sql = "SELECT a.* FROM emp_educ a, comp201 b WHERE a.emp_code = b.emp_code AND b.emp_status <> 'Resign' AND a.emp_code = '" . $emp_code . "'";

	try{
		$db = getConnection();
		$stmt = $db->query($sql);
		$datas = array();
		while ( $row = $stmt->fetch()) {
		    $datas[] = $row;
		}
	}catch(PDOException $e){
		$datas["message"] = "Something went wrong, Error Details -> " . $e;
	}

	echo json_encode(utf8ize($datas));
}

function getLicense(){

	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$datas = array();
	$company = $data['company'];
	$emp_code = $data['emp_code'];

	/*if($emp_code[0] == 'A' || $emp_code[0] == 'S' || $emp_code[0] == 'K'){
		$emp_code = substr($emp_code, 1, 6);
	}*/
	$emp_code = convertID($emp_code);

	$sql = "SELECT a.* FROM emp_license a, comp201 b WHERE a.emp_code = b.emp_code AND b.emp_status <> 'Resign' AND a.emp_code = '" . $emp_code . "'";


	try{
		$db = getConnection();
		$stmt = $db->query($sql);
		$datas = array();
		while ( $row = $stmt->fetch()) {
		    $datas[] = $row;
		}
	}catch(PDOException $e){
		$datas["message"] = "Something went wrong, Error Details -> " . $e;
	}

	echo json_encode(utf8ize($datas));
}



function updateChange(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$datas = array();
	$id = $data['id'];
	$table = $data['table'];
	$col = $data['col'];
	$val = $data['val'];
	$idCol = $data['idCol'];

	$sql = "UPDATE " . $table . " SET " . $col . " = '" . $val . "' WHERE " . $idCol . " = " . $id;

	$db = getConnection();
	$stmt = $db->query($sql);  
	$message = "";
	if($stmt->execute()){
		$message = "Successfuly updated!";
	}else{
		$message = "Something went wrong!";
	}

	echo json_encode($message);
}

function unblockApps(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$datas = $data['datas'];
	$appType = $data['appType'];

	/*$data = array();
	try{
		if($appType == 'OT'){
			foreach($datas as $app){
				$sql = "UPDATE ot_details SET ot_status = ?, ot_auth_block = ? WHERE ot_id = ?";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute('X', 'N', (int)$app->ot_id);
			}
		}else if($appType == 'OB'){
			foreach($datas as $app){
				$sql = "UPDATE ob_details SET ob_status = ?, ob_auth_block = ? WHERE ob_id = ?";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute('X', 'N', (int)$app->ob_id);
			}
		}else if($appType == 'LOA'){
			foreach($datas as $app){
				$lvs = array();
				$sql = "SELECT * FROM leave_details WHERE lv_hdr_id = ?";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute((int)$app->lv_hdr_id);
				
				if($leavetype == "SL" || $leavetype == "MOB"){
					$typeLeave = "S";
				}
				else if($leavetype == "VL" || $leavetype == "SPL" || $leavetype == "TL"){
					$typeLeave = "V";
				}
				else if($leavetype == "EL" || $leavetype == "VOV"){
					$typeLeave = "E";
				}
				else if($leavetype == "MAT"){
					$typeLeave = "M";
				}
				else if($leavetype == "PAT"){
					$typeLeave = "P";
				}
				while ($row = $stmt->fetch()){
				    $lvs[] = $row;
				}

				foreach($lvs as $lv){
					$sql = "INSERT INTO emp_applied_leave VALUES(?, ?, ?, ?, ?, ?, ?)";
					$db = null;
					$db = getPayrollDataSource($app->lv_emp_code);
					$stmt = $db->prepare($sql);
					$stmt->execute($app->lv_emp_code, $lv->lv_date, $typeLeave, floatval($lv->lv_count), $app->lv_reason, $lv->lv_pay, 'X');
				}

				$sql = "UPDATE leave_table SET lv_status = ?, lv_block = ? WHERE lv_id = ?";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute('X', 'N', (int)$app->lv_id);
			}
		}else if($appType == 'CWS'){
			foreach($datas as $app){
				$cws = array();
				$sql = "SELECT * FROM cws_details WHERE cws_header_id = ?";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute($app->id);
				while ($row = $stmt->fetch()){
				    $cws[] = $row;
				}
			}
			foreach($cws as $cw){
				$sql = "INSERT INTO emp_work_sched VALUES(?, ?, ?, ?, ?, ?, ?)";
				$db = null;
				$db = getPayrollDataSource($app->cws_crt_id);
				$stmt = $db->prepare($sql);
				$stmt->execute($app->cws_crt_id, $cw->cws_date, $cw->cws_change_in, $cw->cws_date, $cw->cws_change_out, $cw->cws_day, $cw->cws_remarks);

			}
			$sql = "UPDATE cws_header SET cws_status = ?, cws_block = ? WHERE id = ?";
			$db = null;
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute('X', 'N', (int)$app->id);
		}
		$data['message'] = "success"; 
	}catch(PDOException $e){
		$data['message'] = "Something went wrong, Error: " . $e; 
	}

	$db = null;*/

	echo json_encode($datas);
}

function getBlocked(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$datas = array();
	$fdate = $data['fdate'];
	$tdate = $data['tdate'];
	$emp_name = $data['emp_name'];
	$appType = $data['appType'];

	if($appType == 'AOT'){
		$sql = "SELECT * FROM ot_details WHERE ot_fdate BETWEEN '" . $fdate . "' AND '" . $tdate . "' AND ot_emp_name LIKE '%" . $emp_name . "%' AND ot_block = 'Y' AND ot_status = 'X' ORDER BY ot_div_head ASC";
	}else if($appType == 'CWS'){
		$sql = "SELECT * FROM cws_header WHERE cws_eff_from BETWEEN '" . $fdate . "' AND '" . $tdate . "' AND cws_crt_name LIKE '%" . $emp_name . "%' AND cws_block = 'Y' AND cws_status = 'FA' ORDER BY approver ASC";
	}else if($appType == 'LOA'){
		$sql = "SELECT *, (SELECT TOP 1 leave_description FROM leave_type WHERE leave_code = lv_type) as leave_description FROM leave_table WHERE lv_fdate BETWEEN '" . $fdate . "' AND '" . $tdate . "' AND lv_emp_name LIKE '%" . $emp_name . "%' AND lv_block = 'Y' AND lv_status = 'FA' ORDER BY approver ASC";
	}else if($appType == 'OT'){
		$sql = "SELECT * FROM ot_details WHERE ot_fdate BETWEEN '" . $fdate . "' AND '" . $tdate . "' AND ot_emp_name LIKE '%" . $emp_name . "%' AND ot_auth_block = 'Y' AND ot_status = 'FA' ORDER BY ot_fdate ASC";
	}else if($appType == 'OB'){
		$sql = "SELECT * FROM ob_details WHERE ob_from_date BETWEEN '" . $fdate . "' AND '" . $tdate . "' AND ob_emp_name LIKE '%" . $emp_name . "%' AND ob_auth_block = 'Y' AND ob_status = 'FA' ORDER BY ob_from_date ASC";
	}
	

	$db = getConnection();
	$stmt = $db->query($sql);
	while ( $row = $stmt->fetch()) {
	    $datas[] = $row;
	}
	echo json_encode(utf8ize($datas));
}

function getApprovers(){
	$sql = "SELECT DISTINCT a.*, b.emp_email FROM ot_actual_approver a, Employee_list b WHERE a.emp_code = b.emp_code";
	$datas = array();
	$db = getConnection();
	$stmt = $db->query($sql);  
	while ( $row = $stmt->fetch()) {
	    $datas[] = $row;
	}
	echo json_encode(utf8ize($datas));
}

function isHoliday(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$datas = array();
	$date = $data['date'];

	//$date = "2017-11-02";

	$db = getConnectionDTR();
	$sql = "SELECT * from holiday_table WHERE holiday_date = '" . $date . "'";
	$stmt = $db->query($sql);
	$row = $stmt->fetch(PDO::FETCH_NUM);
	if($row[0] > 0){
		$isHol = true;
	}else{
		$isHol = false;
	}
	$db = null;

	echo json_encode($isHol);
}

function getEmpName(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$datas = array();
	$emp_code = $data['emp_code'];

	$name = "";
	$sql = "SELECT emp_fname + ' ' + emp_lname AS emp_name FROM employee_record WHERE emp_code = '" . $emp_code . "'";

	$db = getConnection();
	$stmt = $db->query($sql);
	$row = $stmt->fetch();

	$name = $row["emp_name"];

	echo json_encode($name);
}

function getManagers(){
	$sql = "SELECT a.emp_code, a.emp_lname, a.emp_fname, a.emp_mi, b.comp_prefix AS company, (SELECT TOP 1 dtr_mode FROM dtr_log WHERE dtr_id LIKE '%' + a.emp_code + '%' AND dtr_date = '" . date('Y-m-d') . "' ORDER BY dtr_date DESC, dtr_time DESC) AS mode, b.comp_name FROM employee_record a, Company_list b, Employee_list c WHERE a.emp_code = c.emp_code AND c.emp_status = 'ACT' AND a.company_code = b.id AND manager = 'Y' ORDER BY emp_lname ASC";


	$datas = array();
	$db = getConnection();
	$stmt = $db->query($sql);  
	while ( $row = $stmt->fetch()) {
		if($row['mode'] == 'IN'){
			$row['mode'] = "#55C34D";
		}else{
			$row['mode'] = "#ABB1BA";
		}
	    $datas[] = $row;
	}
	echo json_encode(utf8ize($datas));
}

function getCompany(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$datas = array();
	$id = $data['id'];


	$sql = "SELECT comp_prefix FROM Company_list WHERE id = " . $id;


	$datas = array();
	$db = getConnection();
	$stmt = $db->query($sql);
	$row = $stmt->fetch();
	$datas[] = $row;

	echo json_encode(utf8ize($datas));
}

function getRemarks(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$datas = array();

	$emp_code = $data['emp_code'];
	$date = $data['date'];

	/*$emp_code = "01-012";
	$date = "2017-11-20";*/

	//check leave
	$sql = "SELECT a.*, b.* FROM leave_details a, leave_table b WHERE a.lv_hdr_id = b.lv_id AND lv_emp_code LIKE '%" . $emp_code . "%' AND a.lv_date = '" . $date . "' AND b.lv_status = 'X'";

	$db = getConnection();
	$stmt = $db->query($sql);
	if ($stmt->rowCount() != 0) {
		while($row = $stmt->fetch()){
			$row['type'] = $row['lv_type'];
			$row['remarks'] = $row['lv_reason'];
			$datas[] = $row;
		}
		$db = null;

	}else{
		//check OB
		$sql = "select a.* from ob_details a, ob_header b where a.ob_hdr_id = b.id and a.ob_emp_code LIKE '%" . $emp_code . "%' and a.ob_from_date = '" . $date . "'";
		$db = getConnection();
		$stmt = $db->query($sql);
		if ($stmt->rowCount() != 0) {
			while($row = $stmt->fetch()){
				$row['type'] = "OB";
				$row['remarks'] = $row['ob_destination'] . " - " . $row['ob_purpose'];
				$datas[] = $row;
			}
			$db = null;
		}else{
			/*$sql = "SELECT TOP 1 * FROM dtr_log WHERE dtr_id LIKE '%" . $emp_code . "%' and dtr_date = '" . $date . "' ORDER BY dtr_time DESC";
			$db = getConnection();
			$stmt = $db->query($sql);
			if ($stmt->rowCount() != 0) {
				$row = $stmt->fetch();
				$row['category'] = "dtr";
				if($row['dtr_mode'] == "OUT"){
					$row['remarks'] = "Out of office time " . $row['dtr_time'];
				}else{
					$row['remarks'] = "Present";
				}
				$datas = $row;
				$db = null;
			}else{
				$row['category'] = "nodtr";
				$row['remarks'] = "No DTR Logs";
				$datas = $row;
			}*/
			
			$datas = array();
		}
	}
	echo json_encode(utf8ize($datas));
}

function getDep(){
	$datas = array();
	$sql = "SELECT * FROM emp_dependents WHERE emp_code IN (SELECT distinct emp_code FROM comp201 where emp_status <> 'Resign') ORDER BY emp_code ASC";
	$db = getConnectionDTRSH();
	$stmt = $db->query($sql);
	while ( $row = $stmt->fetch()) {
	    $datas[] = $row;
	}

	echo json_encode(utf8ize($datas));
}

function getMyEmployeeList2(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$datas = array();

	$emp_code = $data['emp_code'];
	$sql = "SELECT company_code, dept_code, div_code, sect_code FROM employee_record WHERE emp_code = '" . $emp_code . "'";
	$db = getConnection();
	$stmt = $db->query($sql);
	$row = $stmt->fetch();

	if((int)$row['sect_code'] != 0){
		$sql2 = "SELECT a.emp_code, a.emp_lname, a.emp_fname, a.emp_mi AS emp_mid, a.emp_fname + ' ' + a.emp_lname AS emp_name FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT' AND a.company_code = " . $row['company_code'] . " AND a.dept_code = " . $row['dept_code'] . " AND a.div_code = " . $row['div_code'] . " AND a.sect_code = " . $row['sect_code'];
	}else if((int)$row['div_code'] != 0){
		$sql2 = "SELECT a.emp_code, a.emp_lname, a.emp_fname, a.emp_mi AS emp_mid, a.emp_fname + ' ' + a.emp_lname AS emp_name FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT' AND a.company_code = " . $row['company_code'] . " AND a.dept_code = " . $row['dept_code'] . " AND a.div_code = " . $row['div_code'];
	}else if((int)$row['dept_code'] != 0){
		$sql2 = "SELECT a.emp_code, a.emp_lname, a.emp_fname, a.emp_mi AS emp_mid, a.emp_fname + ' ' + a.emp_lname AS emp_name FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT' AND a.company_code = " . $row['company_code'] . " AND a.dept_code = " . $row['dept_code'];
	}
	$db = null;
	$db2 = getConnection();
	$stmt2 = $db2->query($sql2);
	while ( $row2 = $stmt2->fetch()) {
	    $datas[] = array('emp_code'=> $row2['emp_code'], 'emp_name' => $row2['emp_name'], 'emp_fname' => $row2['emp_fname'], 'emp_mid' => $row2['emp_mid'], 'emp_lname' => $row2['emp_lname'], 'company' => 'ASPAC');
	}
	$db2 = null;
	echo json_encode(utf8ize($datas));
}

function mySubordinate($emp_code){
	$sql = "SELECT company_code, dept_code, div_code, sect_code FROM employee_record WHERE emp_code = '" . $emp_code . "'";
	$db = getConnection();
	$stmt = $db->query($sql);
	$row = $stmt->fetch();

	if((int)$row['sect_code'] != 0){
		$sql2 = "SELECT DISTINCT a.emp_code, a.emp_lname, a.emp_fname, a.emp_mi AS emp_mid, a.emp_fname + ' ' + a.emp_lname AS emp_name, a.payroll_db FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT' AND a.company_code = " . $row['company_code'] . " AND a.dept_code = " . $row['dept_code'] . " AND a.div_code = " . $row['div_code'] . " AND a.sect_code = " . $row['sect_code'];
	}else if((int)$row['div_code'] != 0){
		$sql2 = "SELECT DISTINCT a.emp_code, a.emp_lname, a.emp_fname, a.emp_mi AS emp_mid, a.emp_fname + ' ' + a.emp_lname AS emp_name, a.payroll_db FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT' AND a.company_code = " . $row['company_code'] . " AND a.dept_code = " . $row['dept_code'] . " AND a.div_code = " . $row['div_code'];
	}else if((int)$row['dept_code'] != 0){
		$sql2 = "SELECT DISTINCT a.emp_code, a.emp_lname, a.emp_fname, a.emp_mi AS emp_mid, a.emp_fname + ' ' + a.emp_lname AS emp_name, a.payroll_db FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT' AND a.company_code = " . $row['company_code'] . " AND a.dept_code = " . $row['dept_code'];
	}
	$db = null;
	$db2 = getConnection();
	$stmt2 = $db2->query($sql2);
	$employees = array();
	while ( $row2 = $stmt2->fetch()) {
	    $employees[] = $row2;
	}
	$db2 = null;
	return $employees;
}

function resignedEmployees(){
	$db = null;
	$dateToday = date('Y-m-d');
	$sql = "SELECT emp_fname, emp_lname, emp_code, emp_rdate FROM comp201 WHERE emp_status = 'ACTIVE' AND emp_rdate <= ?";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$row = $stmt->execute(array($dateToday));
	$employees = array();
	while ( $row = $stmt->fetch()) {
		$message = 'EMPLOYEE: '.$row['emp_fname'].' '.$row['emp_lname'].' way already resigned as of '.$row['emp_rdate'].' but still tagged as ACTIVE';
		$row['message'] = $message;
	    $employees[] = $row;
	}
	echo json_encode(utf8ize($employees));
}

function getAbsentSummary(){

	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$datas = array();

	$from = $data['from'];
	$to = $data['to'];
	$company = $data['company'];

	$sql = "SELECT a.emp_fname + ' ' +  a.emp_lname AS emp_name, b.* FROM comp201 a, emp_applied_leave b WHERE a.emp_code = b.emp_code AND a.emp_status <> 'Resign' AND b.leave_type = 'B' AND b.leave_date BETWEEN '" . $from . "' AND '" . $to . "'";

	if($company == "ASPAC"){
		$db = getConnectionDTR();
	}else if($company == "SUPERHAWK"){
		$db = getConnectionDTRSH();
	}else if($company == "AWLI"){
		$db = getConnectionPAwli();
	}else if($company == "CEBU"){
		$db = getConnectionPCebu();
	}
	
	$stmt = $db->query($sql);
	while ( $row = $stmt->fetch()) {
	    $datas[] = $row;
	}

	echo json_encode(utf8ize($datas));
}

function sendOTPayroll(){

	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$datas = array();

	$empId = $data['emp_code'];
	$otDate = $data['ot_date'];
	$hours = $data['ot_hours'];
	$payroll = $data['payroll'];

	/*$empId = '14-010';
	$otDate = '2018-08-27';
	$hours = '8.00';
	$payroll = 'payroll_cebu';
*/
	$otHour = floor($hours);
			
	$otMin = $hours - $otHour;
	if ($otMin >= 0 && $otMin <= .24999) { $otMin = 0.0; }
	if ($otMin >= .25 && $otMin <= .49999) { $otMin = 0.25; }
	if ($otMin >= .50 && $otMin <= .74999) { $otMin = 0.50; }
	if ($otMin >= .75 && $otMin <= .99999) { $otMin = 0.75; }

	$otFloatValue = $otHour + $otMin;

	$otInMin = round($otMin * 60);
	$strOtHr = str_pad($otHour,2,'0',STR_PAD_LEFT).":".str_pad($otInMin,2,'0',STR_PAD_LEFT);


	if($payroll == 'payroll_awli'){
		$db_payroll = getConnectionPAwli();
	} else if($payroll == 'payroll_apc'){
		$db_payroll = getConnectionDTRSH();
	} else if($payroll == 'payroll_cebu'){
		$db_payroll = getConnectionPCebu();
	} else{
		$db_payroll = getConnectionDTR();
	}


	$sqlGetRate = "select emp_rph from comp201 where emp_code = '".$empId."'";
	$stmtPay = $db_payroll->query($sqlGetRate);
	$stmtPay->execute();

	$row = $stmtPay->fetch();

	$empHrRate = $row['emp_rph'];
	$otType = 'R';
	$otRateType = 'A';
	
	$otRate = 1.25;
	//$otAmount = $otRate * $hours * $empHrRate;
	$otAmount = $otRate * $otFloatValue * $empHrRate;
	$otRate2 = $empHrRate * $otRate;

	$sqlSelect = "SELECT COUNT(*) as num FROM overtime_table WHERE emp_code = '" . $empId . "' AND ot_date = '" . $otDate . "'";
	$stmtSelect = $db_payroll->prepare($sqlSelect);
	$stmtSelect->execute();
	$rowSelect = $stmtSelect->fetch();
	$exist = $rowSelect['num'];

	if($exist == 0){
		$sqlPayroll = "INSERT INTO overtime_table (emp_code, ot_date, ot_type, ot_rate, ot_hrs, ot_amount, ot_rate_type, ot_approved, nd_amount, nd_hrs) VALUES ('".$empId."', '".$otDate."', '".$otType."', ".$otRate2.", '".$strOtHr."',".$otAmount.", '".$otRateType."', 'Y', 0.00, '00:00:00')";
	}else{
		$sqlPayroll = "UPDATE overtime_table SET ot_type = '" . $otType . "', ot_rate = '" . $otRate2 . "', ot_hrs = '" . $strOtHr . "', ot_amount='" . $otAmount . "', ot_rate_type='" . $otRateType . "' WHERE emp_code = '" . $empId . "' AND ot_date = '" . $otDate . "'";
	}
	
	$stmtPay = $db_payroll->prepare($sqlPayroll);
	if($stmtPay->execute()){
		$message = "SUCCESS";
	}else{
		$message = "FAILED";
	}
	$db_payroll = null;

	echo json_encode($message);
}

function getAllHoliday(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$datas = array();
	$emp_code = $data['emp_code'];
	$fdate = $data['fdate'];
	$tdate = $data['tdate'];
	$emp_branch = getEmpBranch($emp_code);
	//$date = "2017-11-02";
	$datas = array();
	//$db = getConnectionDTR();
	$db = getConnection();
	$sql = "SELECT * from holiday_table WHERE holiday_date BETWEEN '" . $fdate . "' AND '" . $tdate . "' AND branch IN ('" . $emp_branch . "', '--','')";
	$stmt = $db->query($sql);
	while($row = $stmt->fetch()){
		$datas[] = $row;
	}
	$db = null;

	echo json_encode($datas);
}

function getEmpBranch($emp_code){
	$sql = "SELECT emp_branch FROM comp201 WHERE emp_code = '" . $emp_code . "'";
	$db = getConnectionDTR();
	$stmt = $db->query($sql);
	if($row = $stmt->fetch()){
		$emp_branch = $row["emp_branch"];
	}else{
		$emp_branch = "00";
	}
	
	return $emp_branch;
}

function dtrChangeMode(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$datas = array();

	$dtr_code = $data['dtr_code'];
	$dtr_date = $data['dtr_date'];
	$dtr_time = $data['dtr_time'];
	$dtr_mode = $data['dtr_mode'];
	$dtr_company = $data['dtr_company'];

	$hmode = "";
	$pmode = "";
	
	if($dtr_mode == "OUT"){
		$hmode = "OUT";
		$pmode = "O";
	}else{
		$hmode = "IN";
		$pmode = "I";
	}
	$message = "";
	try{
		//UPDATE HRIS
		$sql = "UPDATE dtr_log SET dtr_mode = '" . $hmode . "' WHERE dtr_id = '" . $dtr_code . "' AND dtr_date = '" . $dtr_date . "' AND dtr_time = '" . $dtr_time . "'";
		$db = getConnection();
		$stmt = $db->query($sql);

		//UPDATE PAYROLL
		$sql = "SELECT COUNT(*) AS num FROM dtr_data_log WHERE dtr_code = '" . $dtr_code . "' AND dtr_date = '" . $dtr_date . "' AND dtr_time = '" . $dtr_time . "'";
		$db2 = getPayrollConnection($dtr_company);
		$stmt2 = $db2->query($sql2);
		$row2 = $stmt2->fetch();
		if($row2['num'] > 0){
			$sql2 = "UPDATE dtr_data_log SET dtr_mode = '" . $pmode . "' WHERE dtr_code = '" . $dtr_code . "' AND dtr_date = '" . $dtr_date . "' AND dtr_time = '" . $dtr_time . "'";
			$db2 = getPayrollConnection($dtr_company);
			$stmt2 = $db2->query($sql2);
		}else{
			$sql2 = "INSERT INTO dtr_data_log VALUES('" . $dtr_code . "', '" . $dtr_name . "', '" . $dtr_date . "', '" . $dtr_time . "', '" . $pmode . "')";
		}
		

		$message = "Successfuly updated";
	}catch(PDOException $e){
		$message = "Failed to update " . $e;
	}
	

	echo json_encode($message);
}

function getPayrollConnection($company) {

	switch ($company) {
		case "ASPAC-RNF":
			$dbuser="dba";
			$dbpass="aspac2000";
			$dbh = new PDO('odbc:payroll_new', $dbuser, $dbpass);
			break;
		case "ASPAC-HD":
			$dbuser="dba";
			$dbpass="aspac2000";
			$dbh = new PDO('odbc:payroll_test', $dbuser, $dbpass);
			break;
		case "CCU-RNF":
			$dbuser="dba";
			$dbpass="aspac2000";
			$dbh = new PDO('odbc:payroll_new', $dbuser, $dbpass);
			break;
		case "CCU-HD":
			$dbuser="dba";
			$dbpass="aspac2000";
			$dbh = new PDO('odbc:payroll_test', $dbuser, $dbpass);
			break;
		case "SLI-RNF":
			$dbuser="dba";
			$dbpass="aspac2000";
			$dbh = new PDO('odbc:payroll_apc', $dbuser, $dbpass);
			break;
		case "SLI-HD":
			$dbuser="dba";
			$dbpass="aspac2000";
			$dbh = new PDO('odbc:payroll_test', $dbuser, $dbpass);
			break;
		case "CEBU-RNF":
			$dbuser="dba";
			$dbpass="aspac2000";
			$dbh = new PDO('odbc:payroll_cebu', $dbuser, $dbpass);
			break;
		case "CEBU-HD":
			$dbuser="dba";
			$dbpass="aspac2000";
			$dbh = new PDO('odbc:payroll_test', $dbuser, $dbpass);
			break;
		case "AWLI-RNF":
			$dbuser="dba";
			$dbpass="aspac2000";
			$dbh = new PDO('odbc:payroll_awli', $dbuser, $dbpass);
			break;
		case "AWLI-HD":
			$dbuser="dba";
			$dbpass="aspac2000";
			$dbh = new PDO('odbc:payroll_test', $dbuser, $dbpass);
			break;
	}
	$dbh->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
	return $dbh;
}

function getAppliedLeaves(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$datas = array();

	$emp_code = $data['emp_code'];

	//$emp_code = '17-029';
	$dateToday = date('Y-m-d');
	$db = null;
	$sql = "SELECT payroll_db FROM employee_record WHERE emp_code = ?";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array($emp_code));
	$row = $stmt->fetch();
	$payrollDB = $row['payroll_db'];
	$db = null;

	$emp_code = convertID($emp_code);
	$sql = "SELECT emp_anniv, emp_hdate FROM comp201 WHERE emp_code = ?";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array($emp_code));
	$row = $stmt->fetch();

	if($row['emp_anniv'] != ''){
		$emp_anniv = strtotime($row['emp_anniv']);
		$anniv = date('Y') . '-' . date('m', $emp_anniv) . '-' . date('d', $emp_anniv);

		if(strtotime($anniv) > strtotime($dateToday)){
			$anniv = date('Y-m-d', strtotime("-1 year", strtotime($anniv)));
		}
		$remarks = "Since Latest Anniversary Date | " . $anniv;
	}else{
		$anniv = $row['emp_hdate'];
		$remarks = "An Anniversary Date has not been identified yet. Hence, leaves listed here are based on Hiring Date | " . $anniv;
	}

	/*if($emp_code[0] == 'S' || $emp_code[0] == 'A' || $emp_code[0] == 'K'){
		$emp_code = substr($emp_code, 1);
	}*/

	//VL
	$sql = "SELECT * FROM leave_table WHERE lv_type = ? AND lv_emp_code = ? AND lv_fdate >= ? AND lv_status = ?";
	//$sql = "SELECT * FROM emp_applied_leave WHERE leave_type = ? AND emp_code = ? AND leave_date >= ?";
	$db = null;
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array('VL', $emp_code, $anniv, 'X'));
	$vl = array();
	$totalVL = 0;
	while($row = $stmt->fetch()){
		$vl[] = array('lv_fdate'=> $row['lv_fdate'], 'lv_tdate'=> $row['lv_tdate'], 'lv_days'=> $row['lv_days'], 'lv_reason'=> $row['lv_reason']);
		//$vl[] = array('lv_date' => $row['leave_date'], 'lv_days'=> $row['leave_day_no'], 'lv_reason' => $row['leave_remarks']);
		$totalVL = $totalVL + (float)$row['lv_days'];
	}

	//SL
	$sql = "SELECT * FROM leave_table WHERE lv_type = ? AND lv_emp_code = ? AND lv_fdate >= ? AND lv_status = ?";
	//$sql = "SELECT * FROM emp_applied_leave WHERE leave_type = ? AND emp_code = ? AND leave_date >= ?";
	$db = null;
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array('SL', $emp_code, $anniv, 'X'));
	$sl = array();
	$totalSL = 0;
	while($row = $stmt->fetch()){
		$sl[] = array('lv_fdate'=> $row['lv_fdate'], 'lv_tdate'=> $row['lv_tdate'], 'lv_days'=> $row['lv_days'], 'lv_reason'=> $row['lv_reason']);
		$totalSL = $totalSL + (float)$row['lv_days'];
	}

	//EL
	$sql = "SELECT * FROM leave_table WHERE lv_type = ? AND lv_emp_code = ? AND lv_fdate >= ? AND lv_status = ?";
	//$sql = "SELECT * FROM emp_applied_leave WHERE leave_type = ? AND emp_code = ? AND leave_date >= ?";
	$db = null;
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array('EL', $emp_code, $anniv, 'X'));
	$el = array();
	$totalEL = 0;
	while($row = $stmt->fetch()){
		$el[] = array('lv_fdate'=> $row['lv_fdate'], 'lv_tdate'=> $row['lv_tdate'], 'lv_days'=> $row['lv_days'], 'lv_reason'=> $row['lv_reason']);
		$totalEL = $totalEL + (float)$row['lv_days'];
	}

	//MAT
	$sql = "SELECT * FROM leave_table WHERE lv_type = ? AND lv_emp_code = ? AND lv_fdate >= ? AND lv_status = ?";
	//$sql = "SELECT * FROM emp_applied_leave WHERE leave_type = ? AND emp_code = ? AND leave_date >= ?";
	$db = null;
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array('MAT', $emp_code, $anniv, 'X'));
	$MAT = array();
	$totalMAT = 0;
	while($row = $stmt->fetch()){
		$MAT[] = array('lv_fdate'=> $row['lv_fdate'], 'lv_tdate'=> $row['lv_tdate'], 'lv_days'=> $row['lv_days'], 'lv_reason'=> $row['lv_reason']);
		$totalMAT = $totalMAT + (float)$row['lv_days'];
	}

	//PAT
	$sql = "SELECT * FROM leave_table WHERE lv_type = ? AND lv_emp_code = ? AND lv_fdate >= ? AND lv_status = ?";
	//$sql = "SELECT * FROM emp_applied_leave WHERE leave_type = ? AND emp_code = ? AND leave_date >= ?";
	$db = null;
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array('PAT', $emp_code, $anniv, 'X'));
	$PAT = array();
	$totalPAT = 0;
	while($row = $stmt->fetch()){
		$PAT[] = array('lv_fdate'=> $row['lv_fdate'], 'lv_tdate'=> $row['lv_tdate'], 'lv_days'=> $row['lv_days'], 'lv_reason'=> $row['lv_reason']);
		$totalPAT = $totalPAT + (float)$row['lv_days'];
	}

	$data = array(
		'vlList'=> $vl, 'totalVL' => $totalVL,
		'slList'=> $sl, 'totalSL' => $totalSL,
		'elList'=> $el, 'totalEL' => $totalEL,
		'matList'=> $MAT, 'totalMAT' => $totalMAT,
		'patList'=> $PAT, 'totalPAT' => $totalPAT,
		'annivDate'=> $anniv, 'remarks' => $remarks
	);

	echo json_encode(utf8ize($data));
}

function getEmpAppliedLeaves(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$datas = array();

	$emp_code = $data['emp_code'];

	//$emp_code = '17-029';
	$dateToday = date('Y-m-d');
	$db = null;
	$sql = "SELECT payroll_db FROM employee_record WHERE emp_code = ?";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array($emp_code));
	$row = $stmt->fetch();
	$payrollDB = $row['payroll_db'];
	$db = null;

	$emp_code = convertID($emp_code);
	$sql = "SELECT emp_anniv, emp_hdate FROM comp201 WHERE emp_code = ?";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array($emp_code));
	$row = $stmt->fetch();

	if($row['emp_anniv'] != ''){
		$emp_anniv = strtotime($row['emp_anniv']);
		$anniv = date('Y') . '-' . date('m', $emp_anniv) . '-' . date('d', $emp_anniv);

		if(strtotime($anniv) > strtotime($dateToday)){
			$anniv = date('Y-m-d', strtotime("-1 year", strtotime($anniv)));
		}
		$remarks = "Since Latest Anniversary Date | " . $anniv;
	}else{
		$anniv = $row['emp_hdate'];
		$remarks = "An Anniversary Date has not been identified yet. Hence, leaves listed here are based on Hiring Date | " . $anniv;
	}

	/*if($emp_code[0] == 'S' || $emp_code[0] == 'A' || $emp_code[0] == 'K'){
		$emp_code = substr($emp_code, 1);
	}*/

	//VL
	$sql = "SELECT * FROM leave_table WHERE lv_type = ? AND lv_emp_code = ? AND lv_fdate >= ? AND lv_status = ?";
	//$sql = "SELECT * FROM emp_applied_leave WHERE leave_type = ? AND emp_code = ? AND leave_date >= ?";
	$db = null;
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array('VL', $emp_code, $anniv, 'X'));
	$vl = array();
	$totalVL = 0;
	while($row = $stmt->fetch()){
		$vl[] = array('lv_fdate'=> $row['lv_fdate'], 'lv_tdate'=> $row['lv_tdate'], 'lv_days'=> $row['lv_days'], 'lv_reason'=> $row['lv_reason']);
		//$vl[] = array('lv_date' => $row['leave_date'], 'lv_days'=> $row['leave_day_no'], 'lv_reason' => $row['leave_remarks']);
		$totalVL = $totalVL + (float)$row['lv_days'];
	}

	//SL
	$sql = "SELECT * FROM leave_table WHERE lv_type = ? AND lv_emp_code = ? AND lv_fdate >= ? AND lv_status = ?";
	//$sql = "SELECT * FROM emp_applied_leave WHERE leave_type = ? AND emp_code = ? AND leave_date >= ?";
	$db = null;
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array('SL', $emp_code, $anniv, 'X'));
	$sl = array();
	$totalSL = 0;
	while($row = $stmt->fetch()){
		$sl[] = array('lv_fdate'=> $row['lv_fdate'], 'lv_tdate'=> $row['lv_tdate'], 'lv_days'=> $row['lv_days'], 'lv_reason'=> $row['lv_reason']);
		$totalSL = $totalSL + (float)$row['lv_days'];
	}

	//EL
	$sql = "SELECT * FROM leave_table WHERE lv_type = ? AND lv_emp_code = ? AND lv_fdate >= ? AND lv_status = ?";
	//$sql = "SELECT * FROM emp_applied_leave WHERE leave_type = ? AND emp_code = ? AND leave_date >= ?";
	$db = null;
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array('EL', $emp_code, $anniv, 'X'));
	$el = array();
	$totalEL = 0;
	while($row = $stmt->fetch()){
		$el[] = array('lv_fdate'=> $row['lv_fdate'], 'lv_tdate'=> $row['lv_tdate'], 'lv_days'=> $row['lv_days'], 'lv_reason'=> $row['lv_reason']);
		$totalEL = $totalEL + (float)$row['lv_days'];
	}

	//MAT
	$sql = "SELECT * FROM leave_table WHERE lv_type = ? AND lv_emp_code = ? AND lv_fdate >= ? AND lv_status = ?";
	//$sql = "SELECT * FROM emp_applied_leave WHERE leave_type = ? AND emp_code = ? AND leave_date >= ?";
	$db = null;
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array('MAT', $emp_code, $anniv, 'X'));
	$MAT = array();
	$totalMAT = 0;
	while($row = $stmt->fetch()){
		$MAT[] = array('lv_fdate'=> $row['lv_fdate'], 'lv_tdate'=> $row['lv_tdate'], 'lv_days'=> $row['lv_days'], 'lv_reason'=> $row['lv_reason']);
		$totalMAT = $totalMAT + (float)$row['lv_days'];
	}

	//PAT
	$sql = "SELECT * FROM leave_table WHERE lv_type = ? AND lv_emp_code = ? AND lv_fdate >= ? AND lv_status = ?";
	//$sql = "SELECT * FROM emp_applied_leave WHERE leave_type = ? AND emp_code = ? AND leave_date >= ?";
	$db = null;
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array('PAT', $emp_code, $anniv, 'X'));
	$PAT = array();
	$totalPAT = 0;
	while($row = $stmt->fetch()){
		$PAT[] = array('lv_fdate'=> $row['lv_fdate'], 'lv_tdate'=> $row['lv_tdate'], 'lv_days'=> $row['lv_days'], 'lv_reason'=> $row['lv_reason']);
		$totalPAT = $totalPAT + (float)$row['lv_days'];
	}

	$data = array(
		'vlList'=> $vl, 'totalVL' => $totalVL,
		'slList'=> $sl, 'totalSL' => $totalSL,
		'elList'=> $el, 'totalEL' => $totalEL,
		'matList'=> $MAT, 'totalMAT' => $totalMAT,
		'patList'=> $PAT, 'totalPAT' => $totalPAT,
		'annivDate'=> $anniv, 'remarks' => $remarks
	);

	echo json_encode(utf8ize($data));
}

function getAppliedLeaveReport(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	//$payrollDB = array('payroll_new', 'payroll_cebu', 'payroll_apc', 'payroll_awli', 'payroll_test');
	$payrollDB = array('payroll_new', 'payroll_cebu', 'payroll_apc', 'payroll_awli', 'payroll_test');
	//$emp_name = '';
	$emp_name = $data['emp_name'];
	$dateToday = date('Y-m-d');
	$datas = array();

	$x = 0;
	while(sizeof($payrollDB) > $x){
		
		$selected = $payrollDB[$x];

		if($emp_name == ''){
			$sql = "SELECT emp_code, emp_lname, emp_fname, emp_anniv, emp_hdate, emp_regularization FROM comp201 WHERE emp_status <> 'Resign' ORDER BY emp_lname ASC";
		}else{
			$sql = "SELECT emp_code, emp_lname, emp_fname, emp_anniv, emp_hdate, emp_regularization FROM comp201 WHERE emp_status <> 'Resign' AND (emp_fname LIKE '%" . $emp_name . "%' OR emp_lname LIKE '%" . $emp_name . "%') ORDER BY emp_lname ASC";
		}
		$datas[] = appliedLeaves($selected, $sql);
		$x++;
	}

	echo json_encode($datas);
}

function cwsBlock(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$cwsData = $data['cwsData'];
	$names = $data['names'];
	$emp_code = $data['emp_code'];
	$emp_name = $data['emp_name'];
	$appType = "cws";

	$data = array();
	try{
		$sql = "UPDATE cws_header SET cws_block = ?, cws_block_date = CONVERT(datetime, GETDATE()) WHERE id = ? ";
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array('Y', (int)$cwsData->id));

		applicationBlock($emp_code, $emp_name, $names, $appType);
		$data['message'] = "success";
	}catch(PDOException $e){
		$data['message'] = "Someting went wrong. Error: " + $e;
	}

	echo json_encode($data);
}

function leaveBlock(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$leaveID = $data['leaveID'];
	$names = $data['names'];
	$remarks = $data['remarks'];
	$userID = $data['userID'];
	$userName = $data['userName'];
	$leaveType = $data['leaveType'];

	$data = array();
	try{
		$sql = "UPDATE leave_table SET lv_block = ?, lv_block_date = CONVERT(datetime, GETDATE()) WHERE lv_id = ?";
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array('Y', (int)$leaveID));

		if(applicationBlock($userID, $userName, $names, $leaveType)){
			$data[] = "success";
		}else{
			$data[] = "failed";
		}
	}catch(PDOException $e){
		$data['message'] = "Someting went wrong. Error: " + $e;
	}
	
	echo json_encode($data);
}

//Actual OT Approver - Auto fill in ITHelpdesk#5434
function getImmHead(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$emp_code = $data['emp_code'];
	$data = array();

	$sql = "SELECT TOP 1 a.emp_code, a.emp_name FROM employee_record a, Employee_list b WHERE a.div_code = (SELECT div_code FROM employee_record WHERE emp_code = '" . $emp_code . "') and (a.sect_code = '' OR a.sect_code is null OR a.sect_code = 0) AND a.emp_code = b.emp_code AND b.emp_status = 'ACT'";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute();
	$row = $stmt->fetch();
	$data = $row;

	echo json_encode($data);
}

function getMyTeamApplications(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$fdate = $data['fdate'];
	$tdate = $data['tdate'];
	$emp_code = $data['emp_code'];

	$mySubordinate = mySubordinate($emp_code);

	try{
		$data = array();
		foreach ($mySubordinate as $emp) {
			//CHECK LEAVE
			$sql = "SELECT 'LEAVE OF ABSENCE' AS app_type, lv_emp_code AS emp_code, lv_emp_name AS emp_name, lv_fdate AS fdate, lv_tdate AS tdate, lv_status AS status, lv_reason AS reason FROM leave_table WHERE lv_emp_code = ? AND lv_fdate BETWEEN ? AND ? AND (lv_status = ? OR lv_status = ?)";
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute(array(
				$emp['emp_code'],
				$fdate,
				$tdate,
				'FA',
				'X'
			));
			while($row = $stmt->fetch()){
				$data[] = $row;
			}
			//CHECK OB
			$sql = "SELECT 'OFFICIAL BUSINESS' AS app_type, ob_emp_code AS emp_code, ob_emp_name AS emp_name, ob_from_date AS fdate, ob_to_date AS tdate, ob_status AS status, ob_destination + ' - ' + ob_purpose AS reason FROM ob_details WHERE ob_emp_code = ? AND ob_from_date BETWEEN ? AND ? AND (ob_status = ? OR ob_status = ?)";
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute(array(
				$emp['emp_code'],
				$fdate,
				$tdate,
				'FA',
				'X'
			));
			while($row = $stmt->fetch()){
				$data[] = $row;
			}

			//CHECK CWS
			$sql = "SELECT 'CHANGE OF WORK SCHEDULE' AS app_type, cws_crt_id AS emp_code, cws_crt_name AS emp_name, cws_eff_from AS fdate, cws_eff_to AS tdate, cws_status AS status, cws_reason AS reason FROM cws_header WHERE cws_crt_id = ? AND cws_eff_from BETWEEN ? AND ? AND (cws_status = ? OR cws_status = ?)";
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute(array(
				$emp['emp_code'],
				$fdate,
				$tdate,
				'FA',
				'X'
			));
			while($row = $stmt->fetch()){
				$data[] = $row;
			}

			//CHECK CALENDAR
			$subordinateID = $emp['emp_code'];
			$sql = "SELECT 'APPOINTMENT' AS app_type, '$subordinateID' AS emp_code, (SELECT TOP 1 emp_fname + ' ' + emp_lname FROM employee_record WHERE emp_code = '$subordinateID') AS emp_name, e_date_f AS fdate, e_date_t AS tdate, e_time_f AS ftime, e_time_t AS ttime, e_status AS status, e_remarks AS reason, (SELECT room_description + ' ' + room_floor FROM room WHERE id = e_room_id) AS room_desc FROM e_planner WHERE e_attendees LIKE '%$subordinateID%' AND e_date_f BETWEEN '$fdate' AND '$tdate' AND e_status = 'N'";

			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute();
			while($row = $stmt->fetch()){
				if($row['emp_code'] != $emp_code){
					$data[] = $row;
				}
			}
		}
		usort($data, "date_sort");

	}catch(PDOException $e){
		$data["message"] = "Error: " . $e . " SQL : " . $sql;
	}



	echo json_encode($data);
}

function date_sort($a, $b) {
	return strtotime($b['fdate']) - strtotime($a['fdate']);
}

function updateNotif(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	date_default_timezone_set('Asia/Kuala_Lumpur');
	$id = $data['id'];
	$dateToday = date("Y-m-d H:i:s");
	try{
		$sql = "UPDATE notification_table SET flag = ?, date_flag = ? WHERE id = ?";
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array(
			"Y",
			$dateToday,
			(int)$id
		));
		$data["message"] = "success";

	}catch(PDOException $e){
		$data["message"] = "Error: " . $e;
	}

	echo json_encode($data);
}

function checkDuplicateOT(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$emp_code = $data['emp_code'];
	$fdate = $data['fdate'];
	$ftime = $data['ftime'];

	try{
		$data = array();
		$sql = "SELECT COUNT(*) AS exist FROM ot_details WHERE ot_emp_code = ? AND ot_fdate = ? AND ot_ftime = ? AND (ot_status = ? OR ot_status = ? OR ot_status = ?)";
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array(
			$emp_code,
			$fdate,
			$ftime,
			'FA',
			'X',
			'S'
		));
		$row = $stmt->fetch();
		$data["exist"] = $row['exist'];

	}catch(PDOException $e){
		$data["message"] = "Error: " . $e;
	}

	echo json_encode($data);
}

function closePRApplication(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$id = $data['id'];

	try{
		$sql = "UPDATE pr_details SET pr_status = ? WHERE id = ?";
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array(
			"CL",
			(int)$id
		));
	}catch(PDOException $e){
		$data["message"] = "Error: " . $e;
	}

	echo json_encode($data);
}

// function myTeamAttendance(){
// 	$app = Slim::getInstance();   
// 	$app->response()->header("Content-Type", "application/json");
// 	$post = json_decode($app->request()->getBody());
// 	$data = get_object_vars($post);

// 	$searchData = $data['search'];
// 	$employees = $data['emps'];
// 	$dateFrom = convertDate($searchData->fdate);
// 	$dateTo = convertDate($searchData->tdate);
// 	$emp_code = $searchData->emp_code;

// 	/*if($emp_code == "ALL"){
// 		$emp_code = "";

// 		foreach ($employees as $emp) {
// 			$emp_code = $emp_code . "'" . $emp->emp_code . "',";
// 		}

// 		$emp_code = substr($emp_code, 0, -1);

// 		//$sql = "SELECT * FROM dtr_log WHERE dtr_date BETWEEN ";
// 	}

// 	$datediff = strtotime($dateTo) - strtotime($dateFrom);
// 	$datediff = $datediff / (60 * 60 * 24);
// 	$currDate = $fdate;
// 	while($datediff >= 0){
// 		$sql = "SELECT * FROM dtr_data_log WHERE dtr_date = '" . date('Y-m-d', strtotime($currDate)) . "' and dtr_code IN (".$emp_code.") ORDER BY dtr_date ASC";

// 		$db = getPayrollDataSource($empID);
// 		$stmt = $db->query($sql);
// 		$stmt->execute();
// 		$row = $stmt->fetchAll();
// 		if(sizeof($row) == 0){
// 			$datas[] = array('dtr_code'=>$empID2, 'dtr_date'=>date('Y-m-d', strtotime($currDate)), 'dtr_time'=>'-', 'dtr_mode'=>'-', 'dtr_name'=>getNameFromDTRLog($empID2, $empID));
// 		}else{
// 			$x = 0;
// 			while(sizeof($row) > $x){
// 				$datas[] = $row[$x];
// 				$x++;
// 			}
// 		}
// 		$currDate = date('Y-m-d', strtotime($currDate . ' +1 day'));
		
// 		$datediff--;
// 	}*/
// 	$datas = array();
// 	$dtr = array();
// 	$remarks = array();

// 	$leaveData = array();
// 	$obData = array();
// 	$holData = array();
// 	$modes = array("I", "O");

// 	if($emp_code == "ALL"){
// 		foreach ($employees as $employee) {
// 			$empID2 = convertID($employee->emp_code);
// 			$datediff = strtotime($dateTo) - strtotime($dateFrom);
// 			$datediff = $datediff / (60 * 60 * 24);
// 			$currDate = $dateFrom;
// 			error_log($empID2);
// 			error_log('1x');
// 			while($datediff >= 0){
// 				foreach ($modes as $mode) {
// 					/*
// 					$sql = "SELECT *, '' AS remarks FROM dtr_data_log WHERE dtr_date = '" . date('Y-m-d', strtotime($currDate)) . "' and dtr_code = '$employee->emp_code' AND dtr_mode = '$mode' ORDER BY dtr_date ASC";
// 					$db = null;
// 					$db = getPayrollDataSource($employee->emp_code);
// 					$stmt = $db->query($sql);
// 					$stmt->execute();
// 					$row = $stmt->fetchAll();
// 					if(sizeof($row) == 0){
// 						$dtr[] = array('dtr_code'=>$employee->emp_code, 'dtr_date'=>date('Y-m-d', strtotime($currDate)), 'dtr_time'=>'-', 'dtr_mode'=>$mode, 'dtr_name'=>getEmpName2($employee->emp_code, $empID2), 'dtr_day'=>date('l', strtotime($currDate)), 'remarks'=>'', 'with_logs' => 'NO');
// 					}else{
// 						$x = 0;
// 						while(sizeof($row) > $x){
// 							$dtr[] = array('dtr_code'=> $row[$x]['dtr_code'], 'dtr_date'=>$row[$x]['dtr_date'], 'dtr_time'=>$row[$x]['dtr_time'], 'dtr_mode'=>$row[$x]['dtr_mode'],'dtr_name'=>getEmpName2($employee->emp_code, $empID2), 'dtr_day'=>date('l', strtotime($currDate)), 'remarks'=>'', 'with_logs'=>'YES');
// 							$x++;
// 						}
// 					}
// 					*/
// 					$dtrMode = $mode == 'I' ? 'IN' : 'OUT';
// 					if ($mode == 'I') {
// 						$sql = "SELECT TOP 1 *, '' AS remarks FROM dtr_log WHERE dtr_date = '" . date('Y-m-d', strtotime($currDate)) . "' and dtr_id = '$employee->emp_code' AND dtr_mode = '$dtrMode' ORDER BY id ASC";
// 					} else {
// 						$sql = "SELECT TOP 1 *, '' AS remarks FROM dtr_log WHERE dtr_date = '" . date('Y-m-d', strtotime($currDate)) . "' and dtr_id = '$employee->emp_code' AND dtr_mode = '$dtrMode' ORDER BY id DESC";
// 					}
// 					$db = null;
// 					$db = getConnection();
// 					$stmt = $db->query($sql);
// 					$stmt->execute();
// 					$row = $stmt->fetchAll();
// 					if(sizeof($row) == 0){
// 						$dtr[] = array('dtr_code'=>$employee->emp_code, 'dtr_date'=>date('Y-m-d', strtotime($currDate)), 'dtr_time'=>'-', 'dtr_mode'=>$mode, 'dtr_name'=>getEmpName2($employee->emp_code, $empID2), 'dtr_day'=>date('l', strtotime($currDate)), 'remarks'=>'', 'with_logs' => 'NO');
// 					}else{
// 						$x = 0;
// 						while(sizeof($row) > $x){
// 							$dtr[] = array('dtr_code'=> $row[$x]['dtr_id'], 'dtr_date'=>$row[$x]['dtr_date'], 'dtr_time'=>$row[$x]['dtr_time'], 'dtr_mode'=>$row[$x]['dtr_mode'],'dtr_name'=>getEmpName2($employee->emp_code, $empID2), 'dtr_day'=>date('l', strtotime($currDate)), 'remarks'=>'', 'with_logs'=>'YES');
// 							$x++;
// 						}
// 					}

// 				}
// 				error_log('2x');				
// 				$currDate = date('Y-m-d', strtotime($currDate . ' +1 day'));
// 				$datediff--;
// 			}


// 			$sql = "SELECT 'LEAVE: ' + a.lv_reason AS lv_reason, b.lv_date, a.lv_emp_name FROM leave_table a, leave_details b WHERE a.lv_id = b.lv_hdr_id AND a.lv_status = ? AND a.lv_emp_code = ? and b.lv_date BETWEEN ? AND ?";
// 			$db = getConnection();
// 			$stmt = $db->prepare($sql);
// 			$stmt->execute(array('X', $employee->emp_code, $dateFrom,$dateTo));



// 			$leaveSQL = "SELECT * FROM emp_applied_leave WHERE emp_code = '$employee->emp_code' AND leave_date BETWEEN '$dateFrom' AND '$dateTo'";
// 			$db = null;
// 			$db = getPayrollDataSource($employee->emp_code);
// 			$stmt = $db->query($leaveSQL);
// 			$stmt->execute();
// 			while($row = $stmt->fetch()){
// 				$leaveData[] = $row;
// 			}
// 			error_log('3x');				

// 			$obSQL = "SELECT * FROM ob_table WHERE emp_code = '$employee->emp_code' AND ob_date BETWEEN '$dateFrom' AND '$dateTo'";
// 			$db = null;
// 			$db = getPayrollDataSource($employee->emp_code);
// 			$stmt = $db->query($obSQL);
// 			$stmt->execute();
// 			while($row = $stmt->fetch()){
// 				$obData[] = $row;
// 			}
// 			error_log('4x');				

// 			$holSQL = "SELECT *, '$employee->emp_code' AS emp_code FROM holiday_table WHERE holiday_date BETWEEN '$dateFrom' AND '$dateTo'";
// 			$db = null;
// 			$db = getConnection();
// 			$stmt = $db->query($holSQL);
// 			$stmt->execute();
// 			while($row = $stmt->fetch()){
// 				$holData[] = $row;
// 			}
// 			error_log('5x');				

// 		}
// 	}else{
// 		$empID2 = convertID($emp_code);
// 		$datediff = strtotime($dateTo) - strtotime($dateFrom);
// 		$datediff = $datediff / (60 * 60 * 24);
// 		$currDate = $dateFrom;

// 		while($datediff >= 0){
// 			foreach ($modes as $mode) {

// 				$dtrMode = $mode == 'I' ? 'IN' : 'OUT';
// 				/*
// 				$sql = "SELECT *, '' AS remarks FROM dtr_log WHERE dtr_date = '" . date('Y-m-d', strtotime($currDate)) . "' and dtr_id = '$emp_code' AND dtr_mode = '$dtrMode' ORDER BY dtr_date ASC";
// 				*/
// 				if ($mode == 'I') {
// 					$sql = "SELECT TOP 1 *, '' AS remarks FROM dtr_log WHERE dtr_date = '" . date('Y-m-d', strtotime($currDate)) . "' and dtr_id = '$emp_code' AND dtr_mode = '$dtrMode' ORDER BY id ASC";
// 				} else {
// 					$sql = "SELECT TOP 1 *, '' AS remarks FROM dtr_log WHERE dtr_date = '" . date('Y-m-d', strtotime($currDate)) . "' and dtr_id = '$emp_code' AND dtr_mode = '$dtrMode' ORDER BY id DESC";
// 				}
				
// 				$db = null;
// 				$db = getConnection();
// 				#$db = getPayrollDataSource($emp_code);
// 				$stmt = $db->query($sql);
// 				$stmt->execute();
// 				$row = $stmt->fetchAll();
// 				if(sizeof($row) == 0){
// 					$dtr[] = array('dtr_code'=>$emp_code, 'dtr_date'=>date('Y-m-d', strtotime($currDate)), 'dtr_time'=>'-', 'dtr_mode'=>$mode, 'dtr_name'=>getEmpName2($emp_code, $empID2), 'dtr_day'=>date('l', strtotime($currDate)), 'remarks'=>'', 'with_logs' => 'NO');
// 				}else{
// 					$x = 0;
// 					while(sizeof($row) > $x){
// 						/*$row[$x]['dtr_day'] = date('l', strtotime($currDate));
// 						$row[$x]['with_logs'] = "YES";
// 						$dtr[] = $row[$x];*/
// 						$dtr[] = array('dtr_code'=> $row[$x]['dtr_id'], 'dtr_date'=>$row[$x]['dtr_date'], 'dtr_time'=>$row[$x]['dtr_time'], 'dtr_mode'=>$row[$x]['dtr_mode'],'dtr_name'=>getEmpName2($emp_code, $empID2), 'dtr_day'=>date('l', strtotime($currDate)), 'remarks'=>'', 'with_logs'=>'YES');
// 						$x++;
// 					}
// 				}
// 			}
// 			$currDate = date('Y-m-d', strtotime($currDate . ' +1 day'));
// 			$datediff--;
// 		}


// 		$leaveSQL = "SELECT * FROM emp_applied_leave WHERE emp_code = '$emp_code' AND leave_date BETWEEN '$dateFrom' AND '$dateTo'";
// 		$db = null;
// 		$db = getPayrollDataSource($emp_code);
// 		$stmt = $db->query($leaveSQL);
// 		$stmt->execute();
// 		$leaveData = $stmt->fetchAll();

// 		$obSQL = "SELECT * FROM ob_table WHERE emp_code = '$emp_code' AND ob_date BETWEEN '$dateFrom' AND '$dateTo'";
// 		$db = null;
// 		$db = getPayrollDataSource($emp_code);
// 		$stmt = $db->query($obSQL);
// 		$stmt->execute();
// 		$obData = $stmt->fetchAll();

// 		$holSQL = "SELECT *, '$emp_code' AS emp_code FROM holiday_table WHERE holiday_date BETWEEN '$dateFrom' AND '$dateTo'";
// 		$db = null;
// 		$db = getConnection();
// 		$stmt = $db->query($holSQL);
// 		$stmt->execute();
// 		$holData = $stmt->fetchAll();
// 	}

// 	$remarks = array("leave"=>$leaveData, "ob"=>$obData, "holiday"=>$holData);
// 	$datas = array("dtr"=>$dtr, "remarks"=>$remarks);

// 	echo json_encode($datas);
// }

function myTeamAttendance(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$searchData = $data['search'];
	$employees = $data['emps'];
	$dateFrom = convertDate($searchData->fdate);
	$dateTo = convertDate($searchData->tdate);
	$emp_code = $searchData->emp_code;

	/*if($emp_code == "ALL"){
		$emp_code = "";

		foreach ($employees as $emp) {
			$emp_code = $emp_code . "'" . $emp->emp_code . "',";
		}

		$emp_code = substr($emp_code, 0, -1);

		//$sql = "SELECT * FROM dtr_log WHERE dtr_date BETWEEN ";
	}

	$datediff = strtotime($dateTo) - strtotime($dateFrom);
	$datediff = $datediff / (60 * 60 * 24);
	$currDate = $fdate;
	while($datediff >= 0){
		$sql = "SELECT * FROM dtr_data_log WHERE dtr_date = '" . date('Y-m-d', strtotime($currDate)) . "' and dtr_code IN (".$emp_code.") ORDER BY dtr_date ASC";

		$db = getPayrollDataSource($empID);
		$stmt = $db->query($sql);
		$stmt->execute();
		$row = $stmt->fetchAll();
		if(sizeof($row) == 0){
			$datas[] = array('dtr_code'=>$empID2, 'dtr_date'=>date('Y-m-d', strtotime($currDate)), 'dtr_time'=>'-', 'dtr_mode'=>'-', 'dtr_name'=>getNameFromDTRLog($empID2, $empID));
		}else{
			$x = 0;
			while(sizeof($row) > $x){
				$datas[] = $row[$x];
				$x++;
			}
		}
		$currDate = date('Y-m-d', strtotime($currDate . ' +1 day'));
		
		$datediff--;
	}*/
	$datas = array();
	$dtr = array();
	$remarks = array();

	$leaveData = array();
	$obData = array();
	$holData = array();
	$modes = array("IN", "OUT");

	if($emp_code == "ALL"){
		foreach ($employees as $employee) {
			$empID2 = convertID($employee->emp_code);
			$datediff = strtotime($dateTo) - strtotime($dateFrom);
			$datediff = $datediff / (60 * 60 * 24);
			$currDate = $dateFrom;

			while($datediff >= 0){
				foreach ($modes as $mode) {
					// For IN mode: get the first (earliest) time, for OUT mode: get the last (latest) time
					if($mode == "IN") {
						$sql = "SELECT TOP 1 *, '' AS remarks FROM dtr_log WHERE dtr_date = '" . date('Y-m-d', strtotime($currDate)) . "' AND dtr_id = '$employee->emp_code' AND dtr_mode = '$mode' ORDER BY dtr_time ASC";
					} else {
						$sql = "SELECT TOP 1 *, '' AS remarks FROM dtr_log WHERE dtr_date = '" . date('Y-m-d', strtotime($currDate)) . "' AND dtr_id = '$employee->emp_code' AND dtr_mode = '$mode' ORDER BY dtr_time DESC";
					}
					$db = null;
					$db = getConnection();
					$stmt = $db->query($sql);
					$stmt->execute();
					$row = $stmt->fetchAll();
					if(sizeof($row) == 0){
						// Set dtr_source to "-" for dates earlier than September 26, 2025
						$currentDateCheck = date('Y-m-d', strtotime($currDate));
						$cutoffDate = '2025-09-26';
						$sourcValue = ($currentDateCheck < $cutoffDate) ? '-' : '-';
						$dtr[] = array('dtr_id'=>$employee->emp_code, 'dtr_date'=>date('Y-m-d', strtotime($currDate)), 'dtr_time'=>'-', 'dtr_mode'=>$mode, 'dtr_source'=>$sourcValue, 'dtr_name'=>getEmpName2($employee->emp_code), 'dtr_day'=>date('l', strtotime($currDate)), 'remarks'=>'', 'with_logs' => 'NO');
					}else{
						$x = 0;
						while(sizeof($row) > $x){
							// Set dtr_source to "-" for dates earlier than September 26, 2025
							$currentDateCheck = date('Y-m-d', strtotime($currDate));
							$cutoffDate = '2025-09-26';
							$sourcValue = ($currentDateCheck < $cutoffDate) ? '-' : ($row[$x]['dtr_source'] === null ? 'Biometric / ID Card' : $row[$x]['dtr_source']);
							$dtr[] = array('dtr_id'=> $row[$x]['dtr_id'], 'dtr_date'=>$row[$x]['dtr_date'], 'dtr_time'=>$row[$x]['dtr_time'], 'dtr_mode'=>$row[$x]['dtr_mode'], 'dtr_source' => $sourcValue, 'dtr_name'=>getEmpName2($employee->emp_code), 'dtr_day'=>date('l', strtotime($currDate)), 'remarks'=>'', 'with_logs'=>'YES');
							$x++;
						}
					}
				}
				
				$currDate = date('Y-m-d', strtotime($currDate . ' +1 day'));
				$datediff--;
			}

			$leaveSQL = "SELECT * FROM leave_table JOIN leave_details ON leave_table.lv_id = leave_details.lv_hdr_id
			WHERE leave_table.lv_emp_code = '$employee->emp_code' AND leave_table.lv_status ='X' AND leave_details.lv_date BETWEEN '$dateFrom' AND '$dateTo'";
			$db = null;
			$db = getConnection();
			$stmt = $db->query($leaveSQL);
			$stmt->execute();
			while($row = $stmt->fetch()){
				$leaveData[] = $row;
			}

			$obSQL = "SELECT * FROM ob_details WHERE ob_emp_code = '$employee->emp_code' AND ob_from_date BETWEEN '$dateFrom' AND '$dateTo'";
			$db = null;
			$db = getConnection();
			$stmt = $db->query($obSQL);
			$stmt->execute();
			while($row = $stmt->fetch()){
				$obData[] = $row;
			}

			$holSQL = "SELECT *, '$employee->emp_code' AS emp_code FROM holiday_table WHERE holiday_date BETWEEN '$dateFrom' AND '$dateTo'";
			$db = null;
			$db = getConnection();
			$stmt = $db->query($holSQL);
			$stmt->execute();
			while($row = $stmt->fetch()){
				$holData[] = $row;
			}
		}
	}else{
		$empID2 = convertID($emp_code);
		$datediff = strtotime($dateTo) - strtotime($dateFrom);
		$datediff = $datediff / (60 * 60 * 24);
		$currDate = $dateFrom;

		while($datediff >= 0){
			foreach ($modes as $mode) {
				// For IN mode: get the first (earliest) time, for OUT mode: get the last (latest) time
				if($mode == "IN") {
					$sql = "SELECT TOP 1 *, '' AS remarks FROM dtr_log WHERE dtr_date = '" . date('Y-m-d', strtotime($currDate)) . "' AND dtr_id = '$emp_code' AND dtr_mode = '$mode' ORDER BY dtr_time ASC";
				} else {
					$sql = "SELECT TOP 1 *, '' AS remarks FROM dtr_log WHERE dtr_date = '" . date('Y-m-d', strtotime($currDate)) . "' AND dtr_id = '$emp_code' AND dtr_mode = '$mode' ORDER BY dtr_time DESC";
				}
				$db = null;
				$db = getConnection();
				$stmt = $db->query($sql);
				$stmt->execute();
				$row = $stmt->fetchAll();
				if(sizeof($row) == 0){
					// Set dtr_source to "-" for dates earlier than September 26, 2025
					$currentDateCheck = date('Y-m-d', strtotime($currDate));
					$cutoffDate = '2025-09-26';
					$sourcValue = ($currentDateCheck < $cutoffDate) ? '-' : '-';
					$dtr[] = array('dtr_id'=>$emp_code, 'dtr_date'=>date('Y-m-d', strtotime($currDate)), 'dtr_time'=>'-', 'dtr_mode'=>$mode, 'dtr_source'=>$sourcValue, 'dtr_name'=>getEmpName2($emp_code), 'dtr_day'=>date('l', strtotime($currDate)), 'remarks'=>'', 'with_logs' => 'NO');
				}else{
					$x = 0;
					while(sizeof($row) > $x){
						// Set dtr_source to "-" for dates earlier than September 26, 2025
						$currentDateCheck = date('Y-m-d', strtotime($currDate));
						$cutoffDate = '2025-09-26';
						$sourcValue = ($currentDateCheck < $cutoffDate) ? '-' : ($row[$x]['dtr_source'] === null ? 'Biometric / ID Card' : $row[$x]['dtr_source']);
						$dtr[] = array('dtr_id'=> $row[$x]['dtr_id'], 'dtr_date'=>$row[$x]['dtr_date'], 'dtr_time'=>$row[$x]['dtr_time'], 'dtr_mode'=>$row[$x]['dtr_mode'], 'dtr_source' => $sourcValue, 'dtr_name'=>getEmpName2($emp_code), 'dtr_day'=>date('l', strtotime($currDate)), 'remarks'=>'', 'with_logs'=>'YES');
						$x++;
					}
				}
			}
			$currDate = date('Y-m-d', strtotime($currDate . ' +1 day'));
			$datediff--;
		}

		$leaveSQL = "SELECT * FROM leave_table JOIN leave_details ON leave_table.lv_id = leave_details.lv_hdr_id
		WHERE leave_table.lv_emp_code = '$emp_code' AND leave_table.lv_status ='X' AND leave_details.lv_date BETWEEN '$dateFrom' AND '$dateTo'";
		$db = null;
		$db = getConnection();
		$stmt = $db->query($leaveSQL);
		$stmt->execute();
		while($row = $stmt->fetch()){
			$leaveData[] = $row;
		}

		$obSQL = "SELECT * FROM ob_details WHERE ob_emp_code = '$emp_code' AND ob_from_date BETWEEN '$dateFrom' AND '$dateTo'";
		$db = null;
		$db = getConnection();
		$stmt = $db->query($obSQL);
		$stmt->execute();
		while($row = $stmt->fetch()){
			$obData[] = $row;
		}

		$holSQL = "SELECT *, '$emp_code' AS emp_code FROM holiday_table WHERE holiday_date BETWEEN '$dateFrom' AND '$dateTo'";
		$db = null;
		$db = getConnection();
		$stmt = $db->query($holSQL);
		$stmt->execute();
		while($row = $stmt->fetch()){
			$holData[] = $row;
		}
	}

	$remarks = array("leave"=>$leaveData, "ob"=>$obData, "holiday"=>$holData);
	$datas = array("dtr"=>$dtr, "remarks"=>$remarks);

	echo json_encode($datas);
}


function getEmpName2($emp_code){
	$sql = "SELECT emp_lname + ', ' + emp_fname + ' ' + SUBSTRING(emp_mi, 1, 1) + '.' AS full_name FROM employee_record WHERE emp_code = '$emp_code'";
	$db = null;
	$db = getConnection();
	$stmt = $db->query($sql);
	$stmt->execute();

	$row = $stmt->fetchAll();

	return utf8ize($row[0]['full_name']);
}

function addSuspension() {
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$emp_creator = $data['emp_creator'];
	$empcode = $data['empcode'];
	$empname = $data['empname'];
    $cdate = date($data['cdate']);
    $empdiv = $data['empdiv'];
   	$type = $data['type'];
   	$status = $data['status'];
    $dfrom = date($data['fdate']);
    $dto = date($data['tdate']);
    $days = $data['days'];
    $reason = $data['reason'];
    
    $dptcode = $data['deptcode'];
    $divcode = $data['divcode'];

    $approver = $data['approver'];
    $vlCategory = $data['vlCategory'];

    $trxno = $empcode . date("YmdHis");

    $lv_det = $data['brkDays'];
    $dateToday = date("Y-m-d");

    $message = "";

    if($status == "A"){
    	$action = "saved";
    }
    else{
    	$action = "submitted";
    }

    $suspensionTypeTable = "";

    if($type == "SUS"){
    	$suspensionTypeTable = "sus_leave";
    }
    else{
    }
   $data = array();

 	$sql = "INSERT INTO suspension_header(ss_creator_id, ss_emp_code, ss_emp_name, ss_crt_date, ss_emp_div, ss_type, ss_fdate, ss_tdate, ss_days, ss_reason, ss_status, dept_code, div_code, ss_trx_no, ss_remarks, approver, is_planned) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";

    try{
    	$db = getConnection();
		$stmt = $db->prepare($sql); 


		if($stmt->execute(array($emp_creator, $empcode, $empname, $dateToday, $empdiv, $type, $dfrom, $dto, (float)$days, $reason, $status, (int)$dptcode, (int)$divcode, $trxno, '', $approver, $vlCategory))){

			$sql3 = "SELECT ss_id FROM suspension_header WHERE ss_trx_no = ?";

			$stmt = $db->prepare($sql3);  
			$stmt->execute(array($trxno));
			$row = $stmt->fetch();
			$ss_id = $row['ss_id'];

			foreach ($lv_det as $det) {
				$ss_date = date($det->thisDate);
				$ss_day = $det->thisDay;
				$ss_count = $det->dayType;
				$ss_pay = $det->pay;

				$sql4 = "INSERT INTO suspension_details(ss_date, ss_day, ss_count, ss_hdr_id, ss_pay) VALUES(?, ?, ?, ?, ?)";	
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql4);
				$stmt->execute(array($ss_date, $ss_day, (float)$ss_count, (int)$ss_id, $ss_pay));

			}
			$data['message'] = "You have successfully " . $action . " your Suspension Application!";
			$data['ss_id'] = $ss_id;
		}else{
			$data['message'] = "Error: Failed to submit your Suspension Application (Please check your fields)";
		}
    }catch(PDOException $e) {
		$data['message'] = 'Something went wrong, Error: '. $e->getMessage(); 
	}
	echo json_encode($data);
}

function getSuspensionApprovals(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$rtable = $data['rtable'];
	$rno = $data['rno'];
	$userID = $data['userID'];
	$myemplys = "";
	$data = array();

	$redirect = getRedirect($userID, 'loa');

	$sql = "SELECT TOP 500 *, (SELECT TOP 1 leave_description 
			FROM leave_type WHERE leave_code = ss_type) as leave_description 
			FROM suspension_header WHERE (approver IN ('" . $userID . "') OR ss_emp_code IN (''" . $redirect . ")) AND ss_status IN ('FA', 'D', 'X')
			ORDER BY ss_id DESC";
			
	$db = getConnection();
	$stmt = $db->query($sql);  
	$stmt->execute();
	while ( $row = $stmt->fetch()) {
		array_filter($row);
		if(!$row['leave_description']){
			$row['leave_description'] = $row['lv_type'];
		}
	    $data[] = $row;
	}
	$db = null;
	echo json_encode($data);
}



function getApplicantApprovals(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$rtable = $data['rtable'];
	$rno = $data['rno'];
	$userID = $data['userID'];
	
	$data = array();
	try {
		if($userID == '15-022' || $userID == '14-012'){
			$sql="SELECT TOP 500 * FROM app_personal_data WHERE app_status IN ('FA') AND pos_lvl between 1 AND 6 ORDER BY id DESC";
			$db = getConnection();
			$stmt = $db->query($sql);  
			$stmt->execute();
			while ( $row = $stmt->fetch()) {
				$data[] = $row;
			}
			$db = null;

		} else if($userID == '86-008' || $userID == 'S86-008'){
			$sql="SELECT TOP 500 * FROM app_personal_data WHERE app_status IN ('FA') AND pos_lvl between 1 AND 6 ORDER BY id DESC";
			$sql="SELECT TOP 500 * FROM app_personal_data WHERE app_status IN ('FA') AND pos_lvl between 1 AND 6 ORDER BY id DESC";
			$db = getConnection();
			$stmt = $db->query($sql);  
			$stmt->execute();
			while ( $row = $stmt->fetch()) {
				$data[] = $row;
			}
			$db = null;

		} else if($userID == '80-001' || $userID == 'A20021'){
			$sql="SELECT TOP 500 * FROM app_personal_data WHERE app_status IN ('FA') AND pos_lvl between 1 AND 6 ORDER BY id DESC";
			$sql="SELECT TOP 500 * FROM app_personal_data WHERE app_status IN ('FA') AND pos_lvl between 1 AND 6 ORDER BY id DESC";
			$db = getConnection();
			$stmt = $db->query($sql);  
			$stmt->execute();
			while ( $row = $stmt->fetch()) {
				$data[] = $row;
			}
			$db = null;

		} else if($userID == 'S21017' || $userID == 'K86-010' || $userID == 'S86-010'){
			$sql="SELECT TOP 500 * FROM app_personal_data WHERE app_status IN ('FA') AND pos_lvl between 1 AND 6 ORDER BY id DESC";
			$sql="SELECT TOP 500 * FROM app_personal_data WHERE app_status IN ('FA') AND pos_lvl between 1 AND 6 ORDER BY id DESC";
			$db = getConnection();
			$stmt = $db->query($sql);  
			$stmt->execute();
			while ( $row = $stmt->fetch()) {
				$data[] = $row;
			}
			$db = null;

		} else{

		}
	} catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}
	echo json_encode($data);


}


function getSuspensionAppDetails(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$suspensionId = $data['susID'];

	//$sql = "SELECT * FROM leave_table where lv_id = " . $leaveid;
	$sql = "SELECT *, (SELECT TOP 1 leave_description FROM leave_type WHERE leave_code = ss_type) as suspension_description FROM suspension_header where ss_id = " . $suspensionId;
	try {
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while ( $row = $stmt->fetch()) {
			array_filter($row);
			if(!$row['suspension_description']){
				$row['suspension_description'] = $row['ss_type'];
			}
		    $data[] = $row;
		}
		$db = null;
	} catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}
	echo json_encode($data);

}

function ApproveSuspensionApplication(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$susid = $data['susID'];
	$susdays = $data['susDays'];
	$sustype = $data['susType'];
	$status = $data['status'];
	$remarks = $data['remarks'];
	$det = $data['det'];
	$reason = $data['reason'];
	$rqstrID = $data['rqstrID'];
	$numDay = 0;
	$statusX = 'X';
	$Stime = date("H:i:s");
	$Sdate = date("Y-m-d");

	$dateTime = $Sdate .' '.  $Stime;

	$typeLeave = "";

	if($sustype == "SUS"){
		$column = "sus_leave";
		$typeLeave = "P";
	} else{

	}

	$userID = $data['userID'];
	$userName = $data['userName'];
	$dept = substr($data['dept'], 0, 20);

	$dateToday = date("Y-m-d");
	$loasID = $userID . date("YmdHis");
	$aa = "";

	$sql = "INSERT INTO suspension_series(sus_session_id, sus_approved_by, sus_approved_date, sus_approver_id, sus_approved_dept) 
	VALUES('" . $loasID . "', '" . $userName . "', '" . $dateToday . "', '" . $userID . "', '" . $dept . "')";

	try{
		$db = getConnection();
		$stmt = $db->prepare($sql);  
		if($stmt->execute()){
		

			$sql1 = "SELECT sus_ref_no_b FROM suspension_series WHERE sus_session_id = '" . $loasID . "'";

			$stmt = $db->prepare($sql1);  
			$stmt->execute();
			$row = $stmt->fetch();
			$ss_ref_no_b = $row['sus_ref_no_b'];

			$sql = "UPDATE suspension_header SET ss_status = '" . $statusX . "', ss_remarks = '" . $remarks . "', ss_ref_no_b = '" . $ss_ref_no_b . "', approved_date_time = '" . $dateTime . "' WHERE ss_id =" . $susid;

			$stmt = $db->prepare($sql);  
			if($stmt->execute()){
				$sql = "SELECT * FROM suspension_details WHERE ss_hdr_id = " . $susid;
				$stmt = $db->prepare($sql);  
				$stmt->execute();
				$detID = array();
				$susDetails = array();
				while($row = $stmt->fetch()){
					$detID[] = array('id' => $row['id']);
					$susDetails[] = $row;
				}
				if($status != "C"){
					$detIDLenght = sizeof($detID) - 1;
					$x = 0;
					while ($detIDLenght >= $x) {
						
						$id = $detID[$x]['id'];
						$susDate = $susDetails[$x]['ss_date'];
						$susNo = $susDetails[$x]['ss_count'];
						$susStatus = 'X';

						$Dpay =  $det[$x]->pay;
						$Dstatus = $det[$x]->status;
						$sql = "UPDATE suspension_details SET ss_pay = '" . $Dpay . "' , ss_status = '" . $Dstatus . "' WHERE id = " . $id;
						$stmt = $db->prepare($sql);  
						$stmt->execute();

						if($Dstatus == 'X' && $sustype != "UL"){
							$sql = "SELECT ss_count FROM suspension_details where id = " . $id;
							$stmt = $db->prepare($sql);  
							$stmt->execute();
							$row = $stmt->fetch();
							$numDay = $numDay + $row['ss_count'];

							$ecode = $rqstrID;
						
							$db2 = getPayrollDataSource($ecode);
							$emp = hrisToPayrollID($ecode);


							$payrollSql = "SELECT COUNT(*) as num FROM emp_applied_leave WHERE emp_code = '" . $emp . "' and leave_date = '" . $susDate . "'";
							
							//$db2 = getConnectionDTR();
							$stmt2 = $db2->prepare($payrollSql); 
							$stmt2->execute();
							$row2 = $stmt2->fetch();
							if($row2['num'] == 0){
								$sql = "INSERT INTO emp_applied_leave(emp_code, leave_date, leave_type, leave_remarks, leave_status, with_pay, leave_day_no) 
								VALUES(?, ?, ?, ?, ?, ?, ?)";
								$stmt3 = $db2->prepare($sql); 
								$stmt3->execute(array($emp, $susDate, $typeLeave, strtoupper($reason), $susStatus, $Dpay, $susNo));
							}else{
								//UPDATE STATEMENT
								$sql = "UPDATE emp_applied_leave SET leave_type = '" . $typeLeave . "', leave_remarks = '" . strtoupper($reason) . "', leave_status = '" . $susStatus . "', with_pay = '" . $Dpay . "', leave_day_no = '" . $susNo . "' 
								WHERE emp_code = '" . $emp . "' and leave_date = '" . $susDate . "'";
								$stmt3 = $db2->prepare($sql);
								$stmt3->execute();

							}
							$db2 = null;

						}
						$x++;
					
					}
					
					if($sustype == "SUS" ){

						$sql = "SELECT " . $column . " FROM employee_record WHERE emp_code =  '" . $rqstrID . "'";
						$stmt = $db->prepare($sql);  
						if($stmt->execute()){
							$row = $stmt->fetch();
							$lvCol = $row[$column];

							$tot = $lvCol + $numDay;

							$sql = "UPDATE employee_record SET " . $column . " = " . $tot . " WHERE emp_code = '" . $rqstrID . "'";
							$stmt = $db->prepare($sql);  
							if($stmt->execute()){
								if($statusX == 'X'){

									$data = "You have successfuly Approved Suspension Application!";
								}else{
									$data = "You have successfuly Disapproved Suspension Application!";
								}
							}else{
								$data = "Failed. something error";
							}
						}
					}
					else{
						$data = "Suspension Application has been cancelled!";
					}
				}
			}
		}		

	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}
	
	echo json_encode($data);

}


function SuspensionDaysBrkdwn(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$hdrID = $data['hdrID'];

	$sql = "SELECT a.ss_status, b.* FROM suspension_header a JOIN suspension_details b ON a.ss_id = b. ss_hdr_id WHERE ss_hdr_id =" . $hdrID;

	try{
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while ( $row = $stmt->fetch()) {
			array_filter($row);
		    $data[] = $row;
		}
	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}
	echo json_encode($data);
}



function addULApp(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$ul_id = $data['ul_id'];
	$ul_name = $data['ul_name'];
	$ul_date = date($data['ul_date']);
	$status = $data['status'];
	$effFrom = $data['ulfrom'];
	$effTo = $data['ulto'];
	$details = $data['details'];
	$deptcode = $data['deptcode'];
	$divcode = $data['divcode'];
	$reason = $data['reason'];
	$approver = $data['approver'];

	$trxno = $crt_id . date("YmdHis");
	$dateToday = date("Y-m-d");
	$sql = "INSERT INTO ul_header(cws_crt_id, cws_crt_name, cws_crt_date, cws_status, cws_eff_from, cws_eff_to, cws_trx_no, dept_code, div_code, 
		cws_reason, cws_remarks, approver) VALUES(:crt_id,:crt_name,:crt_date,:hdrStatus,:efrom, :eto ,:trxno, :deptcode, :divcode, :reason, '', :approver)";
	try{
		$db = getConnection();
		$stmt = $db->prepare($sql); 
		$stmt->bindParam(':ul_crt_id', $ul_id);
		$stmt->bindParam(':ul_crt_name', $ul_name);
		$stmt->bindParam(':ul_crt_date', $ul_date);
		$stmt->bindParam(':ul_status', $status);
		$stmt->bindParam(':ul_eff_from', $effFrom);
		$stmt->bindParam(':ul_eff_to', $effTo);
		$stmt->bindParam(':ul_trx_no', $details);
		$stmt->bindParam(':dept_code', $deptcode);
		$stmt->bindParam(':div_code', $divcode);
		$stmt->bindParam(':ul_reason', $reason);
		$stmt->bindParam(':approver', $approver);
		$stmt->execute();
		$sql2 = "SELECT * FROM ul_header WHERE ul_trx_no='" . $trxno . "'";
		try{
			$db = getConnection();
			$stmt = $db->query($sql2);  
			$stmt->execute();
			$row = $stmt->fetch(PDO::FETCH_ASSOC);
			$cws_id = $row['id'];
			foreach($details as $detail){
				$date = $detail->thisDate;
				$day = $detail->thisDay;
				$off_in = $detail->offTimeIn;
				$off_out = $detail->offTimeOut;
				$change_in = $detail->chTimeIn;
				$change_out = $detail->chTimeOut;
				$remarks = $detail->remarks;

				$sql3 = "INSERT INTO ul_details(ul_date, ul_day, ul_off_in, ul_off_out, ul_change_in, ul_change_out, ul_remarks, ul_header_id) 
				VALUES(:cdate, :cday, :off_in, :off_out, :change_in, :change_out, :remarks, :cws_id)";
				try{
					$db = getConnection();
					$stmt = $db->prepare($sql3); 
					$stmt->bindParam(':cdate', $date);
					$stmt->bindParam(':cday', $day);
					$stmt->bindParam(':off_in', $off_in);
					$stmt->bindParam(':off_out', $off_out);
					$stmt->bindParam(':change_in', $change_in);
					$stmt->bindParam(':change_out', $change_out);
					$stmt->bindParam(':remarks', $remarks);
					$stmt->bindParam(':cws_id', $cws_id);
					$stmt->execute();
					if($status == 'FA'){
						$response = "You have successfuly submitted your CWS Application";
					}else{
						$response = "You have successfuly saved your CWS Application";
					}

					//-----------------------------------------

					

					//-----------------------------------------

				}catch(PDOException $e) {
					echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
				}
			}
		}catch(PDOException $e) {
			echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
		}
	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode(utf8ize($response));
}


//Connection Of Database
function getConnection() {
	/*$dbuser="hris_2015";
	$dbpass="@aspac2015";
	$dbh = new PDO('odbc:hris_2015', $dbuser, $dbpass);
	$dbh->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

	return $dbh;*/

	$dbuser="sa";
	$dbpass="p@ssw0rd";
	$dbh = new PDO('odbc:hris_plus', $dbuser, $dbpass);
	// $dbh = new PDO('odbc:hris_test', $dbuser, $dbpass);
	$dbh->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

	return $dbh;
}

function getPayrollNewDB($dbname){
	$dbuser="sa";
	$dbpass="p@ssw0rd";
	$db = "odbc:".$dbname;
	//$db = "odbc:payroll_apc";
	$dbh = new PDO($db, $dbuser, $dbpass);
	$dbh->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
	return $dbh;
}




//dtr connection
function getConnectionDTR() {
	$dbuser="dba";
	$dbpass="aspac2000";
	$dbh = new PDO('odbc:payroll_new', $dbuser, $dbpass);
	$dbh->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
	
	return $dbh;
}
function getConnectionDTRSH() {
	$dbuser="dba";
	$dbpass="aspac2000";
	$dbh = new PDO('odbc:payroll_apc', $dbuser, $dbpass);
	$dbh->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
	
	return $dbh;
}

function getConnectionPCebu() {
	$dbuser="dba";
	$dbpass="aspac2000";
	$dbh = new PDO('odbc:payroll_cebu', $dbuser, $dbpass);
	$dbh->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
	
	return $dbh;
}

function getConnectionPTest() {
	$dbuser="dba";
	$dbpass="aspac2000";
	$dbh = new PDO('odbc:payroll_test', $dbuser, $dbpass);
	$dbh->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
	
	return $dbh;
}

function getConnectionPAwli() {
	$dbuser="dba";
	$dbpass="aspac2000";
	$dbh = new PDO('odbc:payroll_awli', $dbuser, $dbpass);
	$dbh->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
	
	return $dbh;
}

function fmsDB() {
	$dbuser="dba";
	$dbpass="sql";
	$dbh = new PDO('odbc:2016_fms', $dbuser, $dbpass);
	$dbh->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
	
	return $dbh;
}
function fmsUrcptdDB() {
	$dbuser="dba";
	$dbpass="sql";
	$dbh = new PDO('odbc:2016_urcptd', $dbuser, $dbpass);
	$dbh->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
	
	return $dbh;
}


function payroll_aspac() {
	$dbuser="sa";
	$dbpass="p@ssw0rd";
	$dbh = new PDO('odbc:payroll_aspac', $dbuser, $dbpass);
	$dbh->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
	
	return $dbh;
}

function payroll_superhawk() {
	$dbuser="sa";
	$dbpass="p@ssw0rd";
	$dbh = new PDO('odbc:payroll_superhawk', $dbuser, $dbpass);
	$dbh->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
	
	return $dbh;
}

function payroll_alkemy() {
	$dbuser="sa";
	$dbpass="p@ssw0rd";
	$dbh = new PDO('odbc:payroll_alkemy', $dbuser, $dbpass);
	$dbh->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
	
	return $dbh;
}


function html($string) {
	return $string;
    //return htmlspecialchars($string, REPLACE_FLAGS, CHARSET);
}

?>

