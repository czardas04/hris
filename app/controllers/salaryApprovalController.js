// app.controller('salaryApprovalController', function($scope, $state, $compile, adminFactory, authService, cfpLoadingBar) {

//   // $scope.userID = authService.authentication.userAccount;
// $scope.selectedCompany = "aspac";
//   $scope.companyDesc = "ASPAC INTERNATIONAL INC.";
//   $scope.userID = authService.authentication.userAccount;
//   $scope.userName = authService.authentication.userFName + " " + authService.authentication.userLName;
//   $scope.appList = [];
//   /*$scope.applicant = {
//     family_members: [],
//     educational_background: [],
//     work_experience: [],
//     scholarship: [],
//     license_exam: [],
//     training: [],
//     additional_info: []
//   };*/
//   $scope.employees = [];
//   $scope.civil_status = [];
//   $scope.gender = [{
//     gender: 'MALE'
//   }, {
//     gender: 'FEMALE'
//   }];
//   $scope.prs = [];
//   $scope.currentView = 1;
//   $scope.datasources = [];

//   init();

//   function init() {
//     $scope.salaryStatus = 'FA';
//     adminFactory.getApplicantListFA($scope.userID).then(function(result) {
//       console.log(result.data);
//       $scope.appList = result.data;
//     })
//      adminFactory.getPendingPR().then(function(result) {
//       $scope.prs = result.data;
//     })
//     adminFactory.getBldupDatasource().then(function(result) {
//       $scope.datasources = result.data;
//       console.log(result);
//     })
//    adminFactory.getSchedDetails().then(function(result) {
//       $scope.sched_hdr = result.data;
//       console.log(result);
//     })

    
//   };
//   // $scope.approveApplicant = function(id) {
//   //   adminFactory.getApplicantDetails(id).then(function(result) {
//   //     console.log(result);
//   //   })
//   // }
//   function reformatDate(string) {
//     return new Date(moment(string).format("YYYY-MM-DD"));
//   }


//   $scope.viewContent = function(id) {
//     $scope.currentView = id;
//   }

//   $scope.next = function(num, type) {
//     $scope.current = num;
//     if (num == 3 && type != "tab") {
//       $scope.reviewTag = true;
//     }
//   }
//   $scope.selectPR = function(id, desc, company) {
//     console.log(id);
//     $scope.selectedPosition = id;
//     $scope.selectedPosition_desc = company + " - " + desc;
//   }

//   $scope.cancelApplicant = function(id) {
//     bootbox.dialog({
//       animate: true,
//       backdrop: true,
//       message:  "Are you sure you want to Cancel Hiring applicant?",
//       title: " ",
//       buttons: {
//         cancel: {
//           label: 'No', 
//           callback: function(){
//             return true;
//           }
//         },          
//         save: {
//           label: "Yes", 
//           className: "btn btn-primary",
//           callback: function(){
//             adminFactory.cancelApplicant(id).then(function(result){
//               console.log(result);
//               Notification.show("Successfully Cancelled. Applicant Status reverted to Active.");
//               adminFactory.getApplicantListFA($scope.userID).then(function(result) {
//                 console.log(result.data);
//                 $scope.appList = result.data;
//               })
//             })

//             return true;
//           }
        
//         }
//       }
//     })
//     return true;
      
//   }


//   $scope.approveApplicant = function(id) {
//     $scope.dateHire = new Date(moment().format("YYYY-MM-DD"));
//     $scope.dateNow = new Date(moment().format("YYYY-MM-DD"));
//     $scope.reviewTag = true;
//     $scope.finish = false;
//     $scope.current = 4;
//     $scope.basicPay = "";
//     $scope.branch_list = []
//     // $scope.selectedPosition_desc = "PLEASE SELECT POSITION TITLE";
//     adminFactory.getBranch().then(function(result) {
//       $scope.branch_list = result.data;
//       console.log($scope.branch_list);
//     })
//     adminFactory.getApplicantDetails(id).then(function(result) {
//       console.log(result.data);
//       $scope.selectedPosition = result.data[0].pr_position_des;
//       console.log($scope.selectedPosition);
//       $scope.hireApp = result.data[0];
//       //$scope.hireApp.app_bday = new Date(moment($scope.applicant.app_bday).format("YYYY-MM-DD"));
//       $scope.hireApp.app_bday = reformatDate($scope.hireApp.app_bday);
//       $scope.hireApp.family = result.data.family;
//       $scope.hireApp.educational_background = result.data.educational_background;
//       $scope.hireApp.work_experience = result.data.work_experience;
//       $scope.hireApp.emp_branch = '01'
//       $scope.hireApp.datasource = 'payroll_new'
//       x = 0;
//       while ($scope.hireApp.work_experience.length > x) {
//         $scope.hireApp.work_experience[x].app_employ_f = reformatDate($scope.hireApp.work_experience[x].app_employ_f);
//         $scope.hireApp.work_experience[x].app_employ_t = reformatDate($scope.hireApp.work_experience[x].app_employ_t);
//         x++;
//       }
//       $scope.hireApp.scholarship = result.data.scholarship;
//       $scope.hireApp.license_exam = result.data.license_exam;
//       x = 0;
//       while ($scope.hireApp.license_exam.length > x) {
//         $scope.hireApp.license_exam[x].app_exam_date = reformatDate($scope.hireApp.license_exam[x].app_exam_date);
//         x++;
//       }
//       $scope.hireApp.training = result.data.training;
//       x = 0;
//       while ($scope.hireApp.training.length > x) {
//         $scope.hireApp.training[x].app_date = reformatDate($scope.hireApp.training[x].app_date);
//         x++;
//       }
//       $scope.hireApp.family = result.data.family;
//       x = 0;
//       while ($scope.hireApp.family.length > x) {
//         $scope.hireApp.family[x].app_fam_bday = reformatDate($scope.hireApp.family[x].app_fam_bday);
//         if ($scope.hireApp.family[x].app_dependent == 'Y') {
//           $scope.hireApp.family[x].app_dependent = true;
//         } else {
//           $scope.hireApp.family[x].app_dependent = false;
//         }
//         x++;
//       }

//       $scope.hireApp.additional_info = result.data.additional_info[0];
//       if ($scope.hireApp.app_m_status.toUpperCase() == "SINGLE") {
//         $scope.hireApp.app_m_status = "S";
//       } else if ($scope.hireApp.app_m_status.toUpperCase() == "MARRIED") {
//         $scope.hireApp.app_m_status = "M";
//       } else if ($scope.hireApp.app_m_status.toUpperCase() == "SEPARATED") {
//         $scope.hireApp.app_m_status = "P";
//       } else if ($scope.hireApp.app_m_status.toUpperCase() == "WIDOWED") {
//         $scope.hireApp.app_m_status = "W";
//       }
//       $scope.hireApp.hired_by =  $scope.userID ;
//       console.log($scope.hireApp);

//       tplCrop = `
//           <div ng-hide="finish">
//           <h4 ng-show="selectedPosition != ''">
//             <strong>{{ selectedPosition_desc }}</strong>
//           </h4>
//           <div class="row">
//             <div class="col-md-12">
//               <ul class="nav nav-tabs">
//                 <li ng-class="{ active : current == 1 }"><a ng-click="next(1, 'tab')" style="cursor: pointer;">Personnel Requisition</a></li>
//                 <li ng-class="{ active : current == 2 }"><a ng-click="next(2, 'tab')" style="cursor: pointer;">Applicant Details</a></li>
//                 <li ng-class="{ active : current == 3 }"><a ng-click="next(3, 'tab')" style="cursor: pointer;">Summary</a></li>
//                 <li ng-class="{ active : current == 4 }"><a ng-click="next(4, 'tab')" style="cursor: pointer;">Salary</a></li>
//               </ul>
//             </div>
//           </div>
//           <div class="row w3-animate-opacity" ng-show="current==1">
//             <div class="col-md-12">
//               <h4><strong>Select Position title from Personnel Requisition</strong></h4>
//             </div>
//             <div class="col-md-12" align="right">
//               <input type="text" class="form-control input-sm" ng-model="searchPR" style="width: 20%;"/>
//             </div>
//             <div class="col-md-12">
//               <table class="table table-hover" style="font-size: 12px;">
//                 <thead>
//                   <th>#</th>
//                   <th>Company</th>
//                   <th>Date Requested</th>
//                   <th>Position Title</th>
//                   <th>Department</th>
//                   <th>Hiring Status</th>
//                   <th>Requested by</th>
//                 </thead>
//                 <tr dir-paginate="pr in prs|filter: searchPR|itemsPerPage:10" style="cursor: pointer;" ng-selected="pr.pr_position_des == selectedPosition" >
//                   <td>{{ pr.id }}</td>
//                   <td><img src="contents/images/companies/{{pr.comp_prefix}}.png" height="20px"/></td>
//                   <td>{{ pr.pr_date_created }}</td>
//                   <td>{{ pr.pr_position_des }}</td>
//                   <td>{{ pr.pr_dept_des }}</td>
//                   <td>{{ pr.pr_qty_hired }} / {{ pr.pr_num_rqrd }}</td>
//                   <td>{{ pr.pr_req_by }}</td>
//                 </tr>
//               </table>
//               <dir-pagination-controls max-size="10" direction-links="true" boundary-links="true" >
//               </dir-pagination-controls>
//             </div>
//             <div class="col-md-12" align="right">
//               <button class="btn btn-primary" ng-click="next(2, 'button')">Next >></button>
//             </div>
//           </div>
//           <div class="row w3-animate-opacity" ng-show="current==2" style="overflow-x:hidden;overflow-y:auto; height: 80%;">
//             <div class="col-xs-12">
//               <h4><strong>Review and complete the fields</strong></h4>
//             </div>
//             <div class="col-xs-10">
              
//               <h5><strong>Personal Data</strong></h5>
//               <div class="col-xs-4">
//                 First Name *
//                 <input type="text" class="form-control input-sm" ng-model="hireApp.app_fname" oninput="this.value = this.value.toUpperCase()">
//               </div>
//               <div class="col-xs-4">
//                 Middle Name *
//                 <input type="text" class="form-control input-sm" ng-model="hireApp.app_mi" oninput="this.value = this.value.toUpperCase()">
//               </div>
//               <div class="col-xs-4">
//                 Last Name *
//                 <input type="text" class="form-control input-sm" ng-model="hireApp.app_lname" oninput="this.value = this.value.toUpperCase()">
//               </div>
//               <div class="col-xs-4">
//                 Suffix *
//                 <input type="text" class="form-control input-sm" ng-model="hireApp.app_suffix" oninput="this.value = this.value.toUpperCase()">
//               </div>
//               <div class="col-xs-4">
//                 Nickname *
//                 <input type="text" class="form-control input-sm" ng-model="hireApp.app_nname" oninput="this.value = this.value.toUpperCase()">
//               </div>
//               <div class="col-xs-4">
//                 Age *
//                 <input type="number" class="form-control input-sm" ng-model="hireApp.app_age" oninput="this.value = this.value.toUpperCase()">
//               </div>
//               <div class="col-xs-4">
//                 Email Address *
//                 <input type="text" class="form-control input-sm" ng-model="hireApp.app_email" oninput="this.value = this.value.toUpperCase()">
//               </div>
//               <div class="col-xs-4">
//                 Birthday *
//                 <input type="date" class="form-control input-sm" ng-model="hireApp.app_bday" oninput="this.value = this.value.toUpperCase()">
//               </div>
//               <div class="col-xs-4">
//                 Place of Birth *
//                 <input type="text" class="form-control input-sm" ng-model="hireApp.app_bday_place" oninput="this.value = this.value.toUpperCase()">
//               </div>
//               <div class="col-xs-4">
//                 Religion *
//                 <input type="text" class="form-control input-sm" ng-model="hireApp.app_religion" oninput="this.value = this.value.toUpperCase()">
//               </div>
//               <div class="col-xs-4">
//                 Nationality *
//                 <input type="text" class="form-control input-sm" ng-model="hireApp.app_nationality" oninput="this.value = this.value.toUpperCase()">
//               </div>
//               <div class="col-xs-4">
//                 Marital Status *
//                 <select class="form-control input-sm" ng-model="hireApp.app_m_status">
//                   <option value="">-- SELECT --</option>
//                   <option value="S">SINGLE</option>
//                   <option value="M">MARRIED</option>
//                   <option value="P">SEPARATED</option>
//                   <option value="W">WIDOWED</option>
//                 </select>
//               </div>
//               <div class="col-xs-4">
//                 Gender *
//                 <input type="text" class="form-control input-sm" ng-model="hireApp.app_gender" oninput="this.value = this.value.toUpperCase()">
//               </div>
//               <div class="col-xs-4">
//                 Height *
//                 <input type="text" class="form-control input-sm" ng-model="hireApp.app_height" oninput="this.value = this.value.toUpperCase()">
//               </div>
//               <div class="col-xs-4">
//                 Weight *
//                 <input type="text" class="form-control input-sm" ng-model="hireApp.app_weight" oninput="this.value = this.value.toUpperCase()">
//               </div>
//               <div class="col-xs-4">
//                 Driver's License Number
//                 <input type="text" class="form-control input-sm" ng-model="hireApp.app_driver_no" oninput="this.value = this.value.toUpperCase()">
//               </div>
//               <div class="col-xs-4">
//                 SSS Number
//                 <input type="text" class="form-control input-sm" ng-model="hireApp.app_sss" oninput="this.value = this.value.toUpperCase()">
//               </div>
//               <div class="col-xs-4">
//                 TIN Number
//                 <input type="text" class="form-control input-sm" ng-model="hireApp.app_tin" oninput="this.value = this.value.toUpperCase()">
//               </div>
//               <div class="col-xs-4">
//                 HDMF Number
//                 <input type="text" class="form-control input-sm" ng-model="hireApp.app_pagibig" oninput="this.value = this.value.toUpperCase()">
//               </div>
//               <div class="col-xs-4">
//                 PhilHealth Number
//                 <input type="text" class="form-control input-sm" ng-model="hireApp.app_philhealth" oninput="this.value = this.value.toUpperCase()">
//               </div>
//             </div>
//             <div class="col-xs-2" align="center">
//               <img src="contents/images/applicants/{{hireApp.applicant_id}}.png" on-error-src="contents/images/face.jpg" width="150px" height="150px" />
//             </div>
//             <div class="col-xs-10">
//               <div class="col-xs-12 col-sm-12 col-md-12">
//               <br/>
//               <h5><strong>City Address</strong></h5>
//               </div>
//               <div class="col-xs-12 col-sm-12 col-md-3">
//                 House No
//                 <input class="form-control input-sm" ng-model="hireApp.app_city_house_no" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
//               </div>
//               <div class="col-xs-12 col-sm-12 col-md-3">
//                 Building Name
//                 <input class="form-control input-sm" ng-model="hireApp.app_city_bldng_name" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
//               </div>
//               <div class="col-xs-12 col-sm-12 col-md-3">
//                 Street
//                 <input class="form-control input-sm" ng-model="hireApp.app_city_street" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
//               </div>
//               <div class="col-xs-12 col-sm-12 col-md-3">
//                 Subdivision/ Village
//                 <input class="form-control input-sm" ng-model="hireApp.app_city_subd" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
//               </div>
//               <div class="col-xs-12 col-sm-12 col-md-3">
//                 Barangay
//                 <input class="form-control input-sm" ng-model="hireApp.app_city_brngy" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
//               </div>
//               <div class="col-xs-12 col-sm-12 col-md-3">
//                 City
//                 <input class="form-control input-sm" ng-model="hireApp.app_city_city" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
//               </div>
//               <div class="col-xs-12 col-sm-12 col-md-3">
//                 Province
//                 <input class="form-control input-sm" ng-model="hireApp.app_city_prov" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
//               </div>
//               <div class="col-xs-12 col-sm-12 col-md-3">
//                 Zipcode
//                 <input class="form-control input-sm" ng-model="hireApp.app_city_zip" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
//               </div>
//             </div>
//             <div class="col-xs-10">
//               <div class="col-xs-12 col-sm-12 col-md-12">
//               <br/>
//               <h5><strong>Permanent Address</strong></h5>
//               </div>
//               <div class="col-xs-12 col-sm-12 col-md-3">
//                 House No
//                 <input class="form-control input-sm" ng-model="hireApp.app_perm_house_no" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
//               </div>
//               <div class="col-xs-12 col-sm-12 col-md-3">
//                 Building Name
//                 <input class="form-control input-sm" ng-model="hireApp.app_perm_bldng_name" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
//               </div>
//               <div class="col-xs-12 col-sm-12 col-md-3">
//                 Street
//                 <input class="form-control input-sm" ng-model="hireApp.app_perm_street" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
//               </div>
//               <div class="col-xs-12 col-sm-12 col-md-3">
//                 Subdivision/ Village
//                 <input class="form-control input-sm" ng-model="hireApp.app_perm_subd" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
//               </div>
//               <div class="col-xs-12 col-sm-12 col-md-3">
//                 Barangay
//                 <input class="form-control input-sm" ng-model="hireApp.app_perm_brngy" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
//               </div>
//               <div class="col-xs-12 col-sm-12 col-md-3">
//                 City
//                 <input class="form-control input-sm" ng-model="hireApp.app_perm_city" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
//               </div>
//               <div class="col-xs-12 col-sm-12 col-md-3">
//                 Province
//                 <input class="form-control input-sm" ng-model="hireApp.app_perm_prov" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
//               </div>
//               <div class="col-xs-12 col-sm-12 col-md-3">
//                 Zipcode
//                 <input class="form-control input-sm" ng-model="hireApp.app_perm_zip" maxlength="150" oninput="this.value = this.value.toUpperCase()"/>
//               </div>
//             </div>
//             <div class="col-xs-12">
//               <h5><strong>Employee Official Work Schedule</strong></h5>
//               <div class="col-xs-4">
//                 Select Schedule:
//                 <select style="width: 100%;" ng-model="hireApp.group_code" class="form-control input-sm">
//                   <option ng-repeat="user in sched_hdr" ng-model="hireApp.group_code" ng-selected="user.group_code == hireApp.group_code" value="{{user.group_code}}" >
//                      {{user.group_code}} - {{user.group_description}}
//                   </option>
//                 </select>
//               </div>
             
//             </div>
            

//             <div class="col-xs-12">
//               <h5><strong>Contact Person in case of Emergency</strong></h5>
//               <div class="col-xs-4">
//                 Name
//                 <input type="text" class="form-control input-sm" ng-model="hireApp.app_e_name" oninput="this.value = this.value.toUpperCase()"/>
//               </div>
//               <div class="col-xs-4">
//                 Contact No.
//                 <input type="text" class="form-control input-sm" ng-model="hireApp.app_e_number" oninput="this.value = this.value.toUpperCase()"/>
//               </div>
//               <div class="col-xs-4">
//                 Relationship
//                 <input type="text" class="form-control input-sm" ng-model="hireApp.app_e_notes" oninput="this.value = this.value.toUpperCase()"/>
//               </div>

//               <div class="col-xs-4">
//                 Name
//                 <input type="text" class="form-control input-sm" ng-model="hireApp.app_e_name2" oninput="this.value = this.value.toUpperCase()"/>
//               </div>
//               <div class="col-xs-4">
//                 Contact No.
//                 <input type="text" class="form-control input-sm" ng-model="hireApp.app_e_number2" oninput="this.value = this.value.toUpperCase()"/>
//               </div>
//               <div class="col-xs-4">
//                 Relationship
//                 <input type="text" class="form-control input-sm" ng-model="hireApp.app_e_notes2" oninput="this.value = this.value.toUpperCase()"/>
//               </div>
//             </div>
//             <div class="col-xs-12">
//               <h5><strong>Family Members</strong></h5>
//               <table class="table table-hover" style="font-size: 12px;">
//                 <tr>
//                   <td>Name</td>
//                   <td>Birthday</td>
//                   <td>Age</td>
//                   <td>Address</td>
//                   <td>Occupation</td>
//                   <td>Phone Number</td>
//                   <td>Relationship</td>
//                   <td>Dependent</td>
//                   <td></td>
//                 </tr>
//                 <tr ng-repeat="fam in hireApp.family">
//                   <td><input type="text" class="form-control input-sm" ng-model="fam.app_fam_name" oninput="this.value = this.value.toUpperCase()"></td>
//                   <td><input type="date" class="form-control input-sm" ng-model="fam.app_fam_bday"></td>
//                   <td><input type="number" class="form-control input-sm" ng-model="fam.app_fam_age"></td>
//                   <td><input type="text" class="form-control input-sm" ng-model="fam.app_fam_add" oninput="this.value = this.value.toUpperCase()"></td>
//                   <td><input type="text" class="form-control input-sm" ng-model="fam.app_fam_occupation" oninput="this.value = this.value.toUpperCase()"></td>
//                   <td><input type="text" class="form-control input-sm" ng-model="fam.app_contact_no" oninput="this.value = this.value.toUpperCase()"></td>
//                   <td><input type="text" class="form-control input-sm" ng-model="fam.app_relation_to" oninput="this.value = this.value.toUpperCase()"></td>
//                   <td align="center"><input type="checkbox" ng-model="fam.app_dependent"></td>
//                   <td><i class="fa fa-minus" ng-click="removeItemHiring($index, 'family')" title="Remove" style="cursor: pointer;"></i></td>
//                 </tr>
//                 <tr ng-if="hireApp.family.length == 0">
//                   <td colspan="7">No Records Found</td>
//                 </tr>
//               </table>
//               <button class="btn btn-primary" ng-click="addRow('hire_family_members')">Add</button>
//             </div>
            
//             <div class="col-xs-12">
//               <h5><strong>Educational Background</strong></h5>
//               <div class="col-xs-12">
//                 <table class="table table-hover" style="font-size: 12px;">
//                   <tr>
//                     <td>Education Level</td>
//                     <td>Name of School/University</td>
//                     <td>Year Started</td>
//                     <td>Year Ended</td>
//                     <td>Year Graduated</td>
//                     <td>Course</td>
//                     <td></td>
//                   </tr>
//                   <tr ng-repeat="educ in hireApp.educational_background">
//                     <td><select class="form-control input-sm" ng-model="educ.app_edu_level" oninput="this.value = this.value.toUpperCase()" ng-model="educ.app_edu_level">
//                           <option ng-repeat="educlvl in educationlvls" value="{{educ.educlvl}}">{{educlvl}}</option>
//                         </select>
//                     </td>
//                     <td><input type="text" class="form-control input-sm" ng-model="educ.app_edu_name" oninput="this.value = this.value.toUpperCase()"></td>
//                     <td><input type="text" class="form-control input-sm" ng-model="educ.app_year_started" oninput="this.value = this.value.toUpperCase()"></td>
//                     <td><input type="text" class="form-control input-sm" ng-model="educ.app_year_ended" oninput="this.value = this.value.toUpperCase()"></td>
//                     <td><input type="text" class="form-control input-sm" ng-model="educ.app_course" oninput="this.value = this.value.toUpperCase()"></td>
//                     <td><input type="text" class="form-control input-sm" ng-model="educ.app_grad_year" oninput="this.value = this.value.toUpperCase()"></td>
//                     <td><i class="fa fa-minus" ng-click="removeItemHiring($index, 'educational_background')" title="Remove" style="cursor: pointer;"></i></td>
//                   </tr>
//                   <tr ng-if="hireApp.educational_background.length == 0">
//                     <td colspan="5">No Records Found</td>
//                   </tr>
//                 </table>
//                 <button class="btn btn-primary" ng-click="addRow('hire_educational_background')">Add</button>
//               </div>
//             </div>
//             <div class="col-xs-12">
//               <h5><strong>Work Experience</strong></h5>
//               <div class="col-xs-12">
//                 <table class="table table-hover" style="font-size: 12px;">
//                   <tr>
//                     <td>Employer's Name</td>
//                     <td>Last Position Held</td>
//                     <td>Employed From</td>
//                     <td>Employed To</td>
//                     <td>Last Salary Held</td>
//                     <td>Responsibilities</td>
//                     <td></td>
//                   </tr>
//                   <tr ng-repeat="work in hireApp.work_experience">
//                     <td><input type="text" class="form-control input-sm" ng-model="work.app_emp_name" oninput="this.value = this.value.toUpperCase()"></td>
//                     <td><input type="text" class="form-control input-sm" ng-model="work.app_last_post" oninput="this.value = this.value.toUpperCase()"></td>
//                     <td><input type="date" class="form-control input-sm" ng-model="work.app_employ_f" oninput="this.value = this.value.toUpperCase()"></td>
//                     <td><input type="date" class="form-control input-sm" ng-model="work.app_employ_t" oninput="this.value = this.value.toUpperCase()"></td>
//                     <td><input type="text" class="form-control input-sm" ng-model="work.app_salary" oninput="this.value = this.value.toUpperCase()"></td>
//                     <td><input type="text" class="form-control input-sm" ng-model="work.app_responsibility" oninput="this.value = this.value.toUpperCase()"></td>
//                     <td><i class="fa fa-minus" ng-click="removeItemHiring($index, 'work_experience')" title="Remove" style="cursor: pointer;"></i></td>
//                   </tr>
//                   <tr ng-if="hireApp.work_experience.length == 0">
//                     <td colspan="7">No Records Found</td>
//                   </tr>
//                 </table>
//                 <button class="btn btn-primary" ng-click="addRow('hire_work_experience')">Add</button>
//               </div>
//             </div>
//             <div class="col-xs-12">
//               <h5><strong>Training's Attended</strong></h5>
//               <table class="table table-hover" style="font-size: 12px;">
//                 <tr>
//                   <td>Title</td>
//                   <td>Conducted by</td>
//                   <td>Date</td>
//                   <td>Place</td>
//                   <td></td>
//                 </tr>
//                 <tr ng-repeat="training in hireApp.training">
//                   <td><input type="text" class="form-control input-sm" ng-model="training.app_title" oninput="this.value = this.value.toUpperCase()"></td>
//                   <td><input type="text" class="form-control input-sm" ng-model="training.app_conducted_by" oninput="this.value = this.value.toUpperCase()"></td>
//                   <td><input type="date" class="form-control input-sm" ng-model="training.app_date" oninput="this.value = this.value.toUpperCase()"></td>
//                   <td><input type="text" class="form-control input-sm" ng-model="training.app_where" oninput="this.value = this.value.toUpperCase()"></td>
//                   <td><i class="fa fa-minus" ng-click="removeItemHiring($index, 'training')" title="Remove" style="cursor: pointer;"></i></td>
//                 </tr>
//                 <tr ng-if="hireApp.training.length == 0">
//                   <td colspan="4">No Records Found</td>
//                 </tr>
//               </table>
//               <button class="btn btn-primary" ng-click="addRow('hire_training')">Add</button>
//             </div>
//             <div class="col-md-12" align="right">
//               <!--input type="submit" class="btn btn-primary" value="Review and accept"/-->
//               <button class="btn btn-primary" ng-click="next(3, 'button')">Review and accept </button>
//             </div>
//             <!--/form-->
//           </div>
//           <div class="row w3-animate-opacity" ng-show="current==3">
//             <div class="col-md-12">
//               <h4><strong>Summary</strong></h4>
//             </div>
//             <div class="col-md-12">
//               <table class="table" style="font-size: 12px;">
//                 <thead>
//                   <th width="10%">#</th>
//                   <th width="20%">Status</th>
//                   <th width="70%" colspan="2">Remarks</th>
//                 </thead>
//                 <tbody>
//                   <tr>
//                     <td>1</td>
//                     <td>
//                       <i class="fa fa-check" style="color: green;" ng-if="selectedPosition != ''"></i>
//                       <i class="fa fa-times" style="color: red;" ng-if="selectedPosition == ''"></i>
//                     </td>
//                     <td colspan="2">{{ selectedPosition }}</td>
//                   </tr>
//                   <tr>
//                     <td>2</td>
//                     <td>
//                       <i class="fa fa-check" style="color: green;" ng-if="reviewTag"></i>
//                       <i class="fa fa-times" style="color: red;" ng-if="!reviewTag"></i>
//                     </td>
//                     <td colspan="2">
//                       <p ng-if="reviewTag">
//                         APPLICANT DETAILS HAS BEEN REVIEWED BY {{ user.userFName + " " + user.userLName }}
//                       </p>
//                       <p ng-if="!reviewTag">
//                         PLEASE REVIEW APPLICANT DETAILS
//                       </p>
//                     </td>
//                   </tr>
//                   <tr>
//                     <td>3</td>
//                     <td>
//                       <i class="fa fa-check" style="color: green;" ng-if="datasource != ''"></i>
//                       <i class="fa fa-times" style="color: red;" ng-if="datasource == ''"></i>
//                     </td>
//                     <td colspan="2">
//                       <div class="col-md-6 nopadding">
//                         SELECTED DATASOURCE 
//                       </div>
//                       <div class="col-md-6 nopadding">
//                         <select class="form-control input-sm" ng-model="hireApp.datasource" readonly>
//                           <option ng-repeat="dt in datasources" value="{{dt.datasource_name}}"
//                           ng-selected="dt.datasource_name == hireApp.datasource"
//                           >{{ dt.datasource_desc }}</option>
//                         </select>
//                       </div>
//                     </td>
//                   </tr>
//                   <tr>
//                     <td>4</td>
//                     <td>
//                       <i class="fa fa-check" style="color: green;" ng-if="poslvl != ''"></i>
//                       <i class="fa fa-times" style="color: red;" ng-if="poslvl == ''"></i>
//                     </td>
                    
//                     <td>
//                       <div class="col-md-6 nopadding">
//                         POSITION LEVEL DESCRIPTION
//                       </div>
                      
//                       <div class="col-md-6 nopadding">
//                         <input type="text" class="form-control input-sm" ng-model="hireApp.pos_lvldesc" disabled/>
//                       </div>
//                     </td>
//                   </tr>
//                   <tr>
//                   <td></td>
//                   <td colspan="2">
//                       <div class="col-md-6 nopadding">
//                         <br/>
//                         HIRING DATE
//                       </div>
//                       <div class="col-md-6 nopadding">
//                         <br/>
//                         <input type="date" class="form-control input-sm" ng-model="dateHire" />
//                       </div>
//                     </td>
//                   </tr>
//                 </tbody>
//               </table>
//             </div>
            
//           </div>

//           <div class="row w3-animate-opacity" ng-show="current==4">
//             <div class="col-xs-12">
//               <h4><strong>Input Applicant's Initial Salary</strong></h4>
//             </div>
//             <div class="col-xs-12">
//               <table class="table" style="font-size: 12px;">
//                 <thead>
//                   <th width="10%">Status</th>
//                   <th width="90%" colspan="5">Details</th>
//                 </thead>
//                 <tbody>
//                   <tr>
//                     <td>
//                       <i class="fa fa-check" style="color: green;" ng-if="basicPay != ''"></i>
//                       <i class="fa fa-times" style="color: red;" ng-if="basicPay == ''"></i>
//                     </td>
                    
//                     <td>
//                       <div class="col-xs-2">
//                         Hired Date *
//                         <input type="date" class="form-control input-sm" ng-model="dateHire" oninput="this.value = this.value.toUpperCase()">
//                       </div>
//                       <div class="col-xs-2">
//                         Basic Pay *
//                         <input type="number" class="form-control input-sm" ng-model="basicPay" oninput="this.value = this.value.toUpperCase()">
//                       </div>

//                       <div class="col-xs-3">
//                         Remarks *
//                         <input type="text" class="form-control input-sm" ng-model="remarks" oninput="this.value = this.value.toUpperCase()">
//                       </div>
//                       <div class="col-xs-3">
//                         Inserted By: *
//                         <input type="text" class="form-control input-sm" ng-model="userName" oninput="this.value = this.value.toUpperCase()" readonly>
//                       </div>
//                       <div class="col-xs-2">
//                         Date Effective *
//                         <input type="date" class="form-control input-sm" ng-model="dateNow" oninput="this.value = this.value.toUpperCase()" readonly>
//                       </div>
//                     </td>

//                   </tr>
//                   <tr>
//                     <td>
//                       <i class="fa fa-check" style="color: green;" ng-if="basicPay != ''"></i>
//                       <i class="fa fa-times" style="color: red;" ng-if="basicPay == ''"></i>
//                     </td>
                    
//                     <td>                      
//                       <div class="col-md-4">
//                       Assign to Branch:
//                       <select class="form-control input-sm" ng-model="hireApp.emp_branch">
//                         <option ng-repeat="branch in branch_list" value="{{branch.branch_code}}" ng-model="hireApp.emp_branch" ng-selected="branch.branch_code == hireApp.emp_branch">
//                             {{branch.branch_code}} {{branch.branch_name}}
//                         </option>
//                     </select>
//                       </div>
//                     </td>
//                   </tr>


//                 </tbody>
//               </table>
//             </div>
//             <div class="col-md-12" align="right">
//               <button class="btn btn-primary" ng-show="selectedPosition != '' && reviewTag && poslvl != '' && reviewTag && basicPay != ''" ng-click="proceedHiring(hireApp)">Finish</button>
//             </div>
//         </div>
//         <div align="center" ng-show="finish">
//           <p><i class="fa fa-circle-o-notch w3-spin" style="font-size:50px"></i></p>
//           <h4>Processing, please wait</h4>
//         </div>
//         `;

//       /* <button class="btn btn-primary" ng-show="selectedPosition != '' && reviewTag && poslvl != '' && reviewTag && basicPay != ''" ng-click="proceedHiring(hireApp)">Finish</button> */ 
//       var template = angular.element(tplCrop);
//       var linkFn = $compile(template);
//       var html = linkFn($scope);

//       bootbox.dialog({
//         size: "large",
//         message: html,
//         onEscape: true
//       });
//     })
//   } 

//   $scope.proceedHiring = function(applicantDetails) {
//     $scope.finish = true;
//    console.log(applicantDetails);
//     adminFactory.saveApplicantToEmployeeRecord(applicantDetails, $scope.selectedPosition, $scope.poslvldesc, $scope.dateHire, $scope.basicPay, $scope.remarks, $scope.userName, $scope.dateNow).then(function(result) {

//       console.log(result);
//       if (result.data.message == "success") {
//         bootbox.hideAll();
//         bootbox.alert(`<div align='center'> 
//                   New employee ` + result.data.emp_code + ` has been successfuly encoded HRIS. <br/>
//                   <div style="border-style: double; padding: 10px 20px 20px 20px; width: 70%;">
//                   ` + result.data.pr_status + `
//                   </div>
//                 </div>`);
//         $scope.appList = [];
//         adminFactory.getApplicantListFA($scope.userID).then(function(result) {
//           console.log(result.data);
//           $scope.appList = result.data;
//         })
//       } else {
//         bootbox.alert("Something went wrong.");
//       }

//     })
//   }

// });


app.controller('salaryApprovalController', function($scope, $state, $compile, adminFactory, authService, cfpLoadingBar) {
  // $scope.userID = authService.authentication.userAccount;
$scope.selectedCompany = "aspac";
  $scope.companyDesc = "ASPAC INTERNATIONAL INC.";
  $scope.userID = authService.authentication.userAccount;
  $scope.userName = authService.authentication.userFName + " " + authService.authentication.userLName;
  $scope.appList = [];
  $scope.pr_details =[];
  $scope.app_details = [];
	$scope.costCenter = '';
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
    $scope.salaryStatus = 'FA';
    adminFactory.getApplicantListFA($scope.userID).then(function(result) {
      console.log(result.data,"applicantlistdata");
      $scope.appList = result.data;
    })
     adminFactory.getPendingPR().then(function(result) {
      $scope.prs = result.data;
    })
    adminFactory.getBldupDatasource().then(function(result) {
      $scope.datasources = result.data;
      console.log(result);
    })
   adminFactory.getSchedDetails().then(function(result) {
      $scope.sched_hdr = result.data;
      console.log(result);
    })
    adminFactory.getAllPositionsLvl().then(function(result) {
			$scope.position_level = result.data;
			console.log($scope.position_level);
		})

    $scope.educationlvls = ["ELEMENTARY", "HIGH SCHOOL", "SENIOR HIGH SCHOOL", "VOCATIONAL", "COLLEGE", "MASTER'S", "DOCTORATE (PHD)"];

    
  };
  // $scope.approveApplicant = function(id) {
  //   adminFactory.getApplicantDetails(id).then(function(result) {
  //     console.log(result);
  //   })
  // }
  function reformatDate(string) {
    return new Date(moment(string).format("YYYY-MM-DD"));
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

  $scope.cancelApplicant = function(id) {
    bootbox.dialog({
      animate: true,
      backdrop: true,
      message:  "Are you sure you want to Cancel Hiring applicant?",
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
            adminFactory.cancelApplicant(id).then(function(result){
              console.log(result);
              Notification.show("Successfully Cancelled. Applicant Status reverted to Active.");
              adminFactory.getApplicantListFA($scope.userID).then(function(result) {
                console.log(result.data);
                $scope.appList = result.data;
              })
            })

            return true;
          }
        
        }
      }
    })
    return true;
      
  }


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
      $scope.applicantDetails = result.data;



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
      $scope.basicPay = result.data[0].app_salary;
      $scope.remarks = result.data[0].remarks;
      $scope.dateNow = result.data[0].effectivity_date?new Date(result.data[0].effectivity_date):$scope.dateNow;
      $scope.dateHire = result.data[0].date_hired?new Date(result.data[0].date_hired):$scope.dateHire;
      console.log( $scope.basicPay,"test basic pay");
      console.log( result.data[0].date_hired,"test");
      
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
                  <td></td>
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
                  <td><i class="fa fa-minus" ng-click="removeItemHiring($index, 'family')" title="Remove" style="cursor: pointer;"></i></td>
                </tr>
                <tr ng-if="hireApp.family.length == 0">
                  <td colspan="7">No Records Found</td>
                </tr>
              </table>
              <button class="btn btn-primary" ng-click="addRow('hire_family_members')">Add</button>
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
                    <td></td>
                  </tr>
                  <tr ng-repeat="educ in hireApp.educational_background">
                    <td><select class="form-control input-sm" 
                                ng-model="educ.app_edu_level" 
                                ng-change="educ.app_edu_level = educ.app_edu_level.toUpperCase()">
                          <option ng-repeat="educlvl in educationlvls" 
                                  ng-value="educlvl">{{ educlvl }}</option>
                        </select>
										</td>
                    <td><input type="text" class="form-control input-sm" ng-model="educ.app_edu_level" oninput="this.value = this.value.toUpperCase()"></td>
                    <td><input type="text" class="form-control input-sm" ng-model="educ.app_year_started" oninput="this.value = this.value.toUpperCase()"></td>
                    <td><input type="text" class="form-control input-sm" ng-model="educ.app_year_ended" oninput="this.value = this.value.toUpperCase()"></td>
                    <td><input type="text" class="form-control input-sm" ng-model="educ.app_course" oninput="this.value = this.value.toUpperCase()"></td>
                    <td><input type="text" class="form-control input-sm" ng-model="educ.app_grad_year" oninput="this.value = this.value.toUpperCase()"></td>
                    <td><i class="fa fa-minus" ng-click="removeItemHiring($index, 'educational_background')" title="Remove" style="cursor: pointer;"></i></td>
                  </tr>
                  <tr ng-if="hireApp.educational_background.length == 0">
                    <td colspan="5">No Records Found</td>
                  </tr>
                </table>
                <button class="btn btn-primary" ng-click="addRow('hire_educational_background')">Add</button>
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
                    <td></td>
                  </tr>
                  <tr ng-repeat="work in hireApp.work_experience">
                    <td><input type="text" class="form-control input-sm" ng-model="work.app_emp_name" oninput="this.value = this.value.toUpperCase()"></td>
                    <td><input type="text" class="form-control input-sm" ng-model="work.app_last_post" oninput="this.value = this.value.toUpperCase()"></td>
                    <td><input type="date" class="form-control input-sm" ng-model="work.app_employ_f" oninput="this.value = this.value.toUpperCase()"></td>
                    <td><input type="date" class="form-control input-sm" ng-model="work.app_employ_t" oninput="this.value = this.value.toUpperCase()"></td>
                    <td><input type="text" class="form-control input-sm" ng-model="work.app_salary" oninput="this.value = this.value.toUpperCase()"></td>
                    <td><input type="text" class="form-control input-sm" ng-model="work.app_responsibility" oninput="this.value = this.value.toUpperCase()"></td>
                    <td><i class="fa fa-minus" ng-click="removeItemHiring($index, 'work_experience')" title="Remove" style="cursor: pointer;"></i></td>
                  </tr>
                  <tr ng-if="hireApp.work_experience.length == 0">
                    <td colspan="7">No Records Found</td>
                  </tr>
                </table>
                <button class="btn btn-primary" ng-click="addRow('hire_work_experience')">Add</button>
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
                  <td></td>
                </tr>
                <tr ng-repeat="training in hireApp.training">
                  <td><input type="text" class="form-control input-sm" ng-model="training.app_title" oninput="this.value = this.value.toUpperCase()"></td>
                  <td><input type="text" class="form-control input-sm" ng-model="training.app_conducted_by" oninput="this.value = this.value.toUpperCase()"></td>
                  <td><input type="date" class="form-control input-sm" ng-model="training.app_date" oninput="this.value = this.value.toUpperCase()"></td>
                  <td><input type="text" class="form-control input-sm" ng-model="training.app_where" oninput="this.value = this.value.toUpperCase()"></td>
                  <td><i class="fa fa-minus" ng-click="removeItemHiring($index, 'training')" title="Remove" style="cursor: pointer;"></i></td>
                </tr>
                <tr ng-if="hireApp.training.length == 0">
                  <td colspan="4">No Records Found</td>
                </tr>
              </table>
              <button class="btn btn-primary" ng-click="addRow('hire_training')">Add</button>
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
            <div class="col-xs-12" >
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
                        <input type="date" class="form-control input-sm" ng-model="dateHire" oninput="this.value = this.value.toUpperCase()" ng-readonly="hireApp.app_status == 'FP'">
                      </div>
                      <div class="col-xs-2">
                        Basic Pay *
                        <input type="number" class="form-control input-sm" ng-model="basicPay" oninput="this.value = this.value.toUpperCase()" ng-readonly="hireApp.app_status == 'FP'">
                      </div>

                      <div class="col-xs-3">
                        Remarks *
                        <input type="text" class="form-control input-sm" ng-model="remarks" oninput="this.value = this.value.toUpperCase()" ng-readonly="hireApp.app_status == 'FP'">
                      </div>
                      <div class="col-xs-3">
                        Inserted By: *
                        <input type="text" class="form-control input-sm" ng-model="userName" oninput="this.value = this.value.toUpperCase()" readonly>
                      </div>
                      <div class="col-xs-2">
                        Date Effective *
                        <input type="date" class="form-control input-sm" ng-model="dateNow" oninput="this.value = this.value.toUpperCase()"ng-readonly="hireApp.app_status == 'FP'">
                      </div>
                    </td>

                  </tr>
                


                </tbody>
              </table>
            </div>
            <div class="col-md-12" align="right">
              <button class="btn btn-primary" ng-show="hireApp.app_status == 'FA'" ng-click="pmaApproval(hireApp)">Submit for PMA Processing</button>
              
              <button class="btn btn-primary" ng-click="proceedHiring(hireApp)" ng-show="false">Finish</button>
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

  $scope.proceedHiring = function(applicantDetails) {
    $scope.finish = true;
   console.log(applicantDetails,"test");

  
    // adminFactory.saveApplicantToEmployeeRecord(applicantDetails, $scope.selectedPosition, $scope.poslvldesc, $scope.dateHire, $scope.basicPay, $scope.remarks, $scope.userName, $scope.dateNow).then(function(result) {

    //   console.log(result);
    //   if (result.data.message == "success") {
    //     bootbox.hideAll();
    //     bootbox.alert(`<div align='center'> 
    //               New employee ` + result.data.emp_code + ` has been successfuly encoded HRIS. <br/>
    //               <div style="border-style: double; padding: 10px 20px 20px 20px; width: 70%;">
    //               ` + result.data.pr_status + `
    //               </div>
    //             </div>`);
    //     $scope.appList = [];
 
    //   } else {
    //     bootbox.alert("Something went wrong.");
    //   }

    // })
  }

  $scope.pmaApproval = function(applicantDetails) {
        // Close the modal immediately
        bootbox.hideAll();
        
        // Show loading overlay
        $scope.disableButton = true;

        const selectedRank = $scope.position_level.find(posLvl => posLvl.level_code ===  $scope.applicantDetails[0].pos_lvl);
        if (selectedRank) {
          $scope.rank =  selectedRank.rank.toUpperCase();
        }   

      
    
        $scope.empDetails={
          emp_code:$scope.applicantDetails[0].applicant_id, // For ng-model="empDetails.emp_code"
          emp_company: $scope.applicantDetails.pr_details.pr_comp_name, // For ng-model="empDetails.emp_company"
          emp_fname: $scope.applicantDetails[0].app_fname, // For ng-model="empDetails.emp_fname"
          emp_mid: $scope.applicantDetails[0].app_mi, // For ng-model="empDetails.emp_mid"
          emp_lname: $scope.applicantDetails[0].app_lname, // For ng-model="empDetails.emp_lname"
          emp_suffix: $scope.applicantDetails[0].app_suffix, // For ng-model="empDetails.emp_lname"
          emp_position: $scope.applicantDetails.pr_details.pr_position_id, // For ng-model="empDetails.emp_position"
          post_desc: $scope.applicantDetails.pr_details.pr_position_des, // For ng-model="empDetails.post_desc"
          rank: $scope.rank,
          position_lvl: $scope.applicantDetails[0].pos_lvl, // For ng-model="empDetails.position_lvl"
          branch_name: $scope.applicantDetails.pr_details.branch_id, // For ng-model="empDetails.branch_name"
          proj_assigned: $scope.applicantDetails.pr_details.pr_ass_to_proj || 'NO', // For ng-model="empDetails.proj_assigned"
          emp_probi: 'YES', // For ng-model="empDetails.emp_probi"
          proj_name: $scope.applicantDetails.pr_details.pr_proj_name,
          emp_status: 'ACTIVE', // For ng-model="empDetails.emp_status"
          emp_hdate:$scope.dateNow, // For ng-model="empDetails.emp_hdate"
          dept_des: $scope.applicantDetails.pr_details.pr_dept_des,
          div_des: $scope.applicantDetails.pr_details.pr_div_des,
          sect_des: $scope.applicantDetails.pr_details.sect_name,
          dept_des_id: $scope.applicantDetails.pr_details.pr_dept_des,
          div_des_id: $scope.applicantDetails.pr_details.pr_div,
          sect_des_id: $scope.applicantDetails.pr_details.sect_id,
          
          // Adding _to for only the duplicate fields
          emp_position_to: $scope.applicantDetails.pr_details.pr_position_id, // Duplicate with emp_position
          post_desc_to: $scope.applicantDetails.pr_details.pr_position_des, // For ng-model="empDetails.post_desc"
          rank_to: $scope.rank,
          
          position_lvl_to: $scope.applicantDetails[0].pos_lvl, // Duplicate with position_lvl
          branch_name_to: $scope.applicantDetails.pr_details.branch_id, // Duplicate with branch_name
          proj_assigned_to: $scope.applicantDetails.pr_details.pr_ass_to_proj || 'NO', // Duplicate with proj_assigned
          proj_name_to:  $scope.applicantDetails.pr_details.pr_proj_name, // Duplicate with proj_name
          emp_status_to: 'ACTIVE',  // Duplicate with emp_status
          dept_des_to: $scope.applicantDetails.pr_details.pr_dept_des,
          div_des_to: $scope.applicantDetails.pr_details.pr_div_des,
          sect_des_to: $scope.applicantDetails.pr_details.sect_name,
          dept_des_id_to: $scope.applicantDetails.pr_details.pr_dept,
          div_des_id_to: $scope.applicantDetails.pr_details.pr_div,
          sect_des_id_to: $scope.applicantDetails.pr_details.sect_id,
          emp_probi_to:'YES',
    
          // Emptying specific fields
          effectivity_date: $scope.dateNow, // Empty this field
          pmes: '', // Empty this field
          cost_center_from:  $scope.applicantDetails.pr_details.pr_div_des, // Empty this field
          cost_center_to: $scope.applicantDetails.pr_details.pr_div_des, // Empty this field
          salary_from: $scope.basicPay, // Empty this field
          salary_to:  $scope.basicPay, // Empty this field
          
    
          // Approver
    
          dept_head_approved_by:$scope.applicantDetails.pr_details.recommender,
          hr_reviewed_by:$scope.applicantDetails.pr_details.noter,
          vp_finance_approved_by:$scope.applicantDetails.pr_details.approver,
          type:'NEW HIRE',
          requested_by:$scope.applicantDetails[0].pos_lvl >8?'N/A':$scope.applicantDetails.pr_details.div_head,
          status:$scope.applicantDetails[0].pos_lvl >8?'0':'5',
          remarks:$scope.remarks,
          employment_type:$scope.applicantDetails.pr_details.pr_emp_type,
          is_temp:'0',
          userName:$scope.userName,
            
        }
			  
     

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
            // var date = new Date( $scope.empDetails.emp_hdate);
        
            // // Manually format the date
            // var options = { year: 'numeric', month: 'long', day: '2-digit' };
            // $scope.formattedDate = date.toLocaleDateString('en-US', options).toUpperCase();
        
            //   adminFactory.insertPma($scope.empDetails.type,$scope.empDetails.emp_hdate,'PROBATIONARY AS' + ' '+ $scope.empDetails.post_desc_to + ' ' + $scope.formattedDate ,$scope.empDetails.emp_code).then(function(result){
      
                adminFactory.getApplicantListFA($scope.userID).then(function(result) {
                  console.log(result.data);
                  $scope.appList = result.data;
                  // Hide loading overlay
                  $scope.disableButton = false;
                  // Show success message
                  bootbox.alert("PMA form has been successfully submitted for processing!");
                }).catch(function(error) {
                  $scope.disableButton = false;
                  console.error('Error refreshing applicant list:', error);
                });
  
        
            //   });
        
            }).catch(function(error) {
              $scope.disableButton = false;
              console.error('Error inserting PMA form:', error);
              bootbox.alert("An error occurred while processing. Please try again.");
            });
      
      }).catch(function(error) {
        $scope.disableButton = false;
        console.error('Error getting PMA form number:', error);
        bootbox.alert("An error occurred while getting form number. Please try again.");
      });
    
        
  
  
  }

});