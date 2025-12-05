
// app.controller('regularizationController', function($scope, $rootScope, authService, adminFactory, $http, $compile) {  

    
//  $scope.time = moment().format();

//  $userLName = authService.authentication.userLName;
//  $userFName = authService.authentication.userFName;
//  $scope.user_code = authService.authentication.userAccount;
//  $scope.disableID = true;
//  $scope.currentView = 1;

//       $scope.search = [
//         {
//             status : 'All',
//             status_code : ''
//         },
        
//         {
//             status : 'New Application',
//             status_code : '0'
//         },
//         {
//             status : 'Department Approved',
//             status_code : '1'},
//         {
//             status : 'HR Reviewed',
//             status_code : '2'
//         },
//         { 
//             status : 'VP-Finance Approved',
//             status_code : '3'
//         },
//         { 
//             status : 'Disapproved',
//             status_code : '4'
//         },
//     ]
//     $scope.selectedStatus = '';

//  init();

//  function init() {
    
  
//    $scope.time = moment().format();
//    adminFactory.getPmaFormList("REGULARIZATION",$scope.user_code).then(function(result) {
            

//             $scope.formList = result.data;
//             console.log(result);

//    })

//         adminFactory.getBranch().then(function(result) {
//      $scope.branch_list = result.data;
//             console.log($scope.branch_list);
//    })
//         adminFactory.getAllPositions().then(function(result) {
//      $scope.position_list = result.data;
//             console.log("positionList",$scope.position_list);
//    })

//         adminFactory.getAllPositionsLvl().then(function(result) {
//             $scope.position_level = result.data;
//             console.log($scope.position_level,"position level list");
//         })
    

    
    

//  }

//     $scope.viewDetails = function(appDetails){

//         console.log(appDetails,"details");

//         $scope.empDetails = appDetails;
//         $scope.approvalSteps = getStepper( $scope.empDetails);
//         $scope.empDetails.effectivity_date = new Date($scope.empDetails.effectivity_date);
        
//     var tplCrop = `<fieldset>
//                <div class="">
//                      <div ng-if="empDetails['status'] !='4'" >
//                         <ul class="step-wizard-list">
//                             <li ng-repeat="step in approvalSteps" class="step-wizard-item" ng-class="step.status">
//                              <div style="display: inline-block;">
//                                 <div>
//                                     <!-- Circle with number inside -->
//                                     <span class="progress-count" ng-class="{'pending': step.status === 'pending', 'current': step.status === 'current', 'completed': step.status === 'completed'}">
//                                     {{ step.stepNumber }}
//                                     </span>
//                                 </div>
//                                 <div style="display: inline-block; ">
//                                     <div>  
//                                         <span class="progress-label" style="font-weight:bold;">{{step.statusLabel }}</span>
//                                     </div>

//                                     <div>
//                                         <span class="progress-date">{{step.date || '' }}</span>
//                                     </div>
//                                 </div>
//                              </div>
//                             </li>
//                         </ul>
//                     </div>
//                     <br>
            
//                 <!-- ID No and Company -->
//                 <div class="row mb-3" style="display: flex; align-items: center;">
//                   <div class="col-xs-12 col-sm-6 col-md-6">
//                     <label for="idNo">ID No.:</label>
//                     <input type="text" id="idNo" class="form-control input-sm" ng-model="empDetails.emp_code" readonly>
//                   </div>
//                   <!-- Separator ⏵ -->
//                   <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
                      
//                   </div>
//                   <div class="col-xs-12 col-sm-6 col-md-6">
//                     <label for="company">Company:</label>
//                     <input type="text" id="company" class="form-control input-sm" ng-model="empDetails.emp_company" readonly>
//                   </div>
//                 </div>
//                 <br>
//                 <!-- First Name, Middle Name, Last Name -->
//                 <div class="row mb-3" style="display: flex; align-items: center;">
//                   <div class="col-xs-6 col-sm-6 col-md-6">
//                     <label for="firstName">Employee Name:</label>
//                     <input type="text" id="firstName" class="form-control input-sm" ng-model="empDetails.emp_fname + ' ' + empDetails.emp_mid + ' ' + empDetails.emp_lname" readonly>
//                   </div>
//                     <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
                      
//                     </div>
//                 <div class="col-xs-6 col-sm-6 col-md-6">
//                     <label for="firstName">PMA Ref:</label>
//                     <input type="text" id="firstName" class="form-control input-sm" ng-model="empDetails.form_ref" readonly>
//                   </div>
//                 </div>
//               <br><br>


//                    <!-- Position, Rank, Job Level, Department, Division, and Branch -->
//                    <div class="row mb-3" style="display: flex; align-items: center;">
//                   <div class="col-xs-12 col-sm-6 col-md-6">
//                       <label for="positionFrom">Position Title (From):</label>
//                       <select class="form-control input-sm" 
//                               ng-model="empDetails.emp_position" 
//                               ng-change="changePosTitle(empDetails.emp_position,'from')"  
//                               id="positionFrom" disabled>
//                           <optgroup ng-repeat="(compIndex, comp) in position_list" label="{{comp.comp_prefix}}">
//                               <option ng-repeat="(posIndex, pos) in comp.positions" 
//                                       value="{{pos.id}}" 
//                                       ng-selected="pos.id == empDetails.emp_position">
//                                   {{ pos.Post_title }}
//                               </option>
//                           </optgroup>
//                       </select>
//                   </div>
              
//                   <!-- Separator ⏵ -->
//                   <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
//                       ⏵
//                   </div>
              
//                   <div class="col-xs-12 col-sm-6 col-md-6">
//                       <label for="positionTo">Position Title (To):</label>
//                       <select class="form-control input-sm" 
//                               ng-model="empDetails.emp_position_to" 
//                               ng-change="changePosTitle(empDetails.emp_position_to,'to')"  
//                               id="positionTo" disabled>
//                           <optgroup ng-repeat="(compIndex, comp) in position_list" label="{{comp.comp_prefix}}">
//                               <option ng-repeat="(posIndex, pos) in comp.positions" 
//                                       value="{{pos.id}}" 
//                                       ng-selected="pos.id == empDetails.emp_position_to">
//                                   {{ pos.Post_title }}
//                               </option>
//                           </optgroup>
//                       </select>
//                   </div>
//               </div>
                

//               <div class="row mb-3" style="display: flex; align-items: center;">
//                   <div class="col-xs-12 col-sm-6 col-md-6">
//                     <label for="departmentFrom">Department (From):</label>
//                     <input type="text" id="departmentFrom" class="form-control input-sm" ng-model="empDetails.dept_des" readonly>
//                   </div>
//                      <!-- Separator ⏵ -->
//                   <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
//                       ⏵
//                   </div>
//                   <div class="col-xs-12 col-sm-6 col-md-6">
//                     <label for="departmentTo">Department (To):</label>
//                     <input type="text" id="departmentTo" class="form-control input-sm" ng-model="empDetails.dept_des_to" readonly>
//                     </div>
//                 </div>
              
//               <div class="row mb-3" style="display: flex; align-items: center;">
//                   <div class="col-xs-12 col-sm-6 col-md-6">
//                     <label for="divisionFrom">Division (From):</label>
//                     <input type="text" id="divisionFrom" class="form-control input-sm" ng-model="empDetails.div_des" readonly>
//                   </div>
//                   <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
//                     ⏵
//                   </div>
//                   <div class="col-xs-12 col-sm-6 col-md-6">
//                     <label for="divisionTo">Division (To):</label>
//                     <input type="text" id="divisionTo" class="form-control input-sm" ng-model="empDetails.div_des_to" readonly>
//                   </div>
//               </div>

//               <div class="row mb-3" style="display: flex; align-items: center;">
//                 <div class="col-xs-12 col-sm-6 col-md-6">
//                     <label for="sectionFrom">Section (From):</label>
//                     <input type="text" id="sectionFrom" class="form-control input-sm" ng-model="empDetails.sect_des" readonly>
//                 </div>
//                 <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
//                     ⏵
//                 </div>
//                   <div class="col-xs-12 col-sm-6 col-md-6">
//                     <label for="sectionto">Section (To):</label>
//                     <input type="text" id="sectionto" class="form-control input-sm" ng-model="empDetails._des_to" readonly>
//                   </div>
//               </div>
              
              
//               <div class="row mb-3" style="display: flex; align-items: center;">
//                   <div class="col-xs-12 col-sm-6 col-md-6">
//                     <label for="jobLevelFrom">Job Level (From):</label>
//                     <select class="form-control input-sm" ng-model="empDetails.position_lvl" id="position_lvl" ng-change="changePosLvl(empDetails.position_lvl,'from')" disabled>
//                       <option ng-repeat="comp in position_level" 
//                               value="{{comp.level_code}}" 
//                               ng-selected="comp.level_code == empDetails.position_lvl">
//                         {{comp.level_code}} {{comp.level_des}}
//                       </option>
//                     </select>
//                   </div>
//                   <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
//                     ⏵
//                   </div>
//                   <div class="col-xs-12 col-sm-6 col-md-6">
//                     <label for="jobLevelTo">Job Level (To):</label>
//                     <select class="form-control input-sm" ng-change="changePosLvl(empDetails.position_lvl_to,'to')"ng-model="empDetails.position_lvl_to" id="position_lvl_to"  disabled>
//                       <option ng-repeat="comp in position_level" 
//                               value="{{comp.level_code}}" 
//                               ng-selected="comp.level_code == empDetails.position_lvl_to">
//                         {{comp.level_code}} {{comp.level_des}}
//                       </option>
//                     </select>
//                   </div>
//               </div>

                
//             <div class="row mb-3" style="display: flex; align-items: center;">
//                   <div class="col-xs-12 col-sm-6 col-md-6">
//                     <label for="rankFrom">Rank (From):</label>
//                     <input type="text" id="rankTo" class="form-control input-sm" ng-model="empDetails.rank" readonly>
//                   </div>
//                   <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
//                     ⏵
//                   </div>
//                   <div class="col-xs-12 col-sm-6 col-md-6">
//                     <label for="rankTo">Rank (To):</label>
//                     <input type="text" id="rankTo" class="form-control input-sm" ng-model="empDetails.rank_to" readonly>
//                   </div>
//             </div>
              
                
              
//             <div class="row mb-3" style="display: flex; align-items: center;">
//                   <div class="col-xs-12 col-sm-6 col-md-6">
//                     <label for="branchFrom">Location (From):</label>
//                     <select class="form-control input-sm" ng-model="empDetails.branch_name" disabled >
//                         <option ng-repeat="branch in branch_list" value="{{branch.branch_code}}">
//                             {{branch.branch_code}} - {{branch.branch_name}}
//                         </option>
//                     </select>
//                   </div>
//                   <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
//                     ⏵
//                   </div>
//                   <div class="col-xs-12 col-sm-6 col-md-6">
//                     <label for="branchFrom">Location (to):</label>
//                     <select class="form-control input-sm" ng-model="empDetails.branch_name" disabled >
//                         <option ng-repeat="branch in branch_list" value="{{branch.branch_code}}">
//                             {{branch.branch_code}} - {{branch.branch_name}}
//                         </option>
//                     </select>
//                   </div>
//             </div>
              
//             <div class="row mb-3" style="display: flex; align-items: center;">
//                   <div class="col-xs-12 col-sm-6 col-md-6">
//                     <label for="assignedProjectFrom">Assigned to Project (From):</label>
//                     <select class="form-control input-sm" ng-model = "empDetails.proj_assigned" disabled >
//                       <option value="YES">YES</option>
//                       <option value="NO">NO</option>
//                     </select>
//                   </div>
//                   <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
//                     ⏵
//                   </div>
//                   <div class="col-xs-12 col-sm-6 col-md-6">
//                     <label for="assignedProjectTo">Assigned to Project (To):</label>
//                     <select class="form-control input-sm" ng-model = "empDetails.proj_assigned_to" disabled >
//                       <option value="YES">YES</option>
//                       <option value="NO">NO</option>
//                     </select>
//                   </div>
//             </div>
              
//             <div class="row mb-3" style="display: flex; align-items: center;">
//                   <div class="col-xs-12 col-sm-6 col-md-6">
//                     <label for="underProbationFrom">Under Probation (From):</label>
//                     <select class="form-control input-sm" ng-model = "empDetails.emp_probi" disabled >
//                        <option value="YES">YES</option>
//                       <option value="NO">NO</option>
//                     </select>
//                   </div>
//                   <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
//                     ⏵
//                   </div>
//                 <div class="col-xs-12 col-sm-6 col-md-6">
//                     <label for="underProbationTo">Under Probation (To):</label>
//                     <select class="form-control input-sm" ng-model = "empDetails.emp_probi_to" disabled >
//                     <option value="YES">YES</option>    
//                       <option value="NO">NO</option>
//                     </select>
//                   </div>
//             </div>
              
//             <div class="row mb-3" style="display: flex; align-items: center;">
//                   <div class="col-xs-12 col-sm-6 col-md-6">
//                     <label for="projectNameFrom">Project Name (From):</label>
//                     <input type="text" id="projectNameFrom" class="form-control input-sm" ng-model="empDetails.proj_name" readonly>
//                   </div>
//                   <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
//                     ⏵
//                   </div>
//                   <div class="col-xs-12 col-sm-6 col-md-6">
//                     <label for="projectNameTo">Project Name (To):</label>
//                     <input type="text" id="projectNameTo" class="form-control input-sm" ng-model="empDetails.proj_name_to" readonly>
//                   </div>
//             </div>
              
//             <div class="row mb-3" style="display: flex; align-items: center;">
//                   <div class="col-xs-12 col-sm-6 col-md-6">
//                     <label for="employmentStatusFrom">Employment Status (From):</label>
//                     <input type="text" id="employmentStatusFrom" class="form-control input-sm" ng-model="empDetails.emp_status" readonly>
//                   </div>
//                   <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
//                     ⏵
//                   </div>
//                   <div class="col-xs-12 col-sm-6 col-md-6">
//                     <label for="employmentStatusTo">Employment Status (To):</label>
//                     <input type="text" id="employmentStatusTo" class="form-control input-sm" ng-model="empDetails.emp_status_to" readonly>
//                   </div>
//               </div>
//             <!--<div class="row mb-3" style="display: flex; align-items: center;">
//                 <div class="col-xs-12 col-sm-6 col-md-6">
//                     <label for="costCenterFrom">Cost Center (From):</label>
//                     <input type="text" id="costCenter" class="form-control input-sm" ng-model="empDetails.cost_center_from" readonly>
//                 </div>
//                 <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
//                   ⏵
//                 </div>
//                 <div class="col-xs-12 col-sm-6 col-md-6">
//                     <label for="costCenterTo">Cost Center (To):</label>
//                     <input type="text" id="costCenter" class="form-control input-sm" ng-model="empDetails.cost_center_to" readonly>
//                 </div>
//             </div>-->

//               <!-- Add more fields following the same structure -->
//               <div class="row mb-3" style="display: flex; align-items: center;">
//                     <div class="col-xs-12 col-sm-6 col-md-6">
//                       <label for="salaryFrom">Salary (From):</label>
//                       <input type="text" id="salaryFrom" class="form-control input-sm" ng-model="empDetails.salary_from | number:2" readonly>
//                     </div>
//                     <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
//                       ⏵
//                     </div>
//                     <div class="col-xs-12 col-sm-6 col-md-6">
//                       <label for="salaryTo">Salary (To):</label>
//                       <input type="text" id="salaryTo" class="form-control input-sm" ng-model="empDetails.salary_to | number:2" readonly>
//                     </div>
//               </div>
//               <div class="row mb-3" style="display: flex; align-items: center;">
//                     <div class="col-xs-12 col-sm-6 col-md-6">
//                       <label for="dateHired">Date Hired:</label>
//                       <input type="text" id="dateHired" class="form-control input-sm" ng-model="empDetails.emp_hdate" readonly>
//                     </div>
//                     <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
                      
//                     </div>
//                     <div class="col-xs-12 col-sm-6 col-md-6">
//                       <label for="dateOfEffectivity">Date of Effectivity:</label>
//                       <input type="date"   id="dateOfEffectivity" class="form-control input-sm" ng-model="empDetails.effectivity_date" readonly>
//                     </div>
//                 </div>

             
                  
//               <div class="row mb-3" style="display: flex; align-items: center;">
//                     <div class="col-xs-12 col-sm-6 col-md-6">
//                       <label for="pmesRating">PMES Rating:</label>
//                       <input type="text"   id="dateOfEffectivity" class="form-control input-sm" ng-model="empDetails.pmes" readonly>
//                     </div>
//                    <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
                      
//                     </div>
                   

//                 <!-- Date Applied -->
//                 <div class="col-xs-12 col-sm-6 col-md-6">
//                    <!--  <label for="pmesRating">Date Applied:</label>
//                     <input type="text" id="salaryTo" class="form-control input-sm" ng-model="empDetails.date_created" readonly>-->
//                 </div>
//                 </div>

//               <br>
//               <br>
//             </div>
//             </fieldset>`;
//   var template = angular.element(tplCrop);
//   var linkFn = $compile(template);
//   var html = linkFn($scope);
//   bootbox.dialog({
//     message: html,
//     title:"PERSONNEL MOVEMENT ADVICE - REGULARIZATION",
//     className: "large-dialog", 
//     buttons: {
//       close: {
//         label: "Close",
//         className: "btn btn-secondary",
//         callback: function() {
//           // This will close the dialog when the close button is clicked
//           bootbox.hideAll();
//         }
//       }
//     }
//   });
//     }  

    
    
    
    
    

  
// })
// app.controller('transferController', function($scope, $state,$rootScope, authService, adminFactory, $http, $compile) {  

    
//  $scope.time = moment().format();

//  $userLName = authService.authentication.userLName;
//  $userFName = authService.authentication.userFName;
//  $scope.user_code = authService.authentication.userAccount;
//  $scope.disableID = true;
//  $scope.currentView = 1;
//     $scope.search = [
//         {
//             status : 'All',
//             status_code : ''
//         },
//         {
//             status : 'New Application',
//             status_code : '0'
//         },
//         {
//             status : 'Department Approved',
//             status_code : '1'},
//         {
//             status : 'HR Reviewed',
//             status_code : '2'
//         },
//         { 
//             status : 'VP-Finance Approved',
//             status_code : '3'
//         },
//         { 
//             status : 'Disapproved',
//             status_code : '4'
//         },
//     ]
//     $scope.selectedStatus = '';


//  init();

//  function init() {
    
  
//    $scope.time = moment().format();
//    adminFactory.getPmaFormList("TRANSFER",$scope.user_code).then(function(result) {
            

//             $scope.formList = result.data;
//             console.log(result);

//    })

//         adminFactory.getBranch().then(function(result) {
//      $scope.branch_list = result.data;
//             console.log($scope.branch_list);
//    })
//         adminFactory.getAllPositions().then(function(result) {
//      $scope.position_list = result.data;
//             console.log("positionList",$scope.position_list);
//    })

//         adminFactory.getAllPositionsLvl().then(function(result) {
//             $scope.position_level = result.data;
//             console.log($scope.position_level,"position level list");
//         })
    

    
    

//  } 

   

//     $scope.viewDetails = function(appDetails){

//         console.log(appDetails,"details");

//         $scope.empDetails = appDetails;
//         $scope.approvalSteps = getStepper( $scope.empDetails);
//         $scope.empDetails.effectivity_date = new Date($scope.empDetails.effectivity_date);
        
//     var tplCrop = `<fieldset>
//                <div class="">
//                      <div ng-if="empDetails['status'] !='4'" >
//                         <ul class="step-wizard-list">
//                             <li ng-repeat="step in approvalSteps" class="step-wizard-item" ng-class="step.status">
//                              <div style="display: inline-block;">
//                                 <div>
//                                     <!-- Circle with number inside -->
//                                     <span class="progress-count" ng-class="{'pending': step.status === 'pending', 'current': step.status === 'current', 'completed': step.status === 'completed'}">
//                                     {{ step.stepNumber }}
//                                     </span>
//                                 </div>
//                                 <div style="display: inline-block; ">
//                                     <div>  
//                                         <span class="progress-label" style="font-weight:bold;">{{step.statusLabel }}</span>
//                                     </div>

//                                     <div>
//                                         <span class="progress-date">{{step.date || '' }}</span>
//                                     </div>
//                                 </div>
//                              </div>
//                             </li>
//                         </ul>
//                     </div>
//                     <br>
            
//                   <!-- ID No and Company -->
//                 <div class="row mb-3" style="display: flex; align-items: center;">
//                   <div class="col-xs-12 col-sm-6 col-md-6">
//                     <label for="idNo">ID No.:</label>
//                     <input type="text" id="idNo" class="form-control input-sm" ng-model="empDetails.emp_code" readonly>
//                   </div>
//                   <!-- Separator ⏵ -->
//                   <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
                      
//                   </div>
//                   <div class="col-xs-12 col-sm-6 col-md-6">
//                     <label for="company">Company:</label>
//                     <input type="text" id="company" class="form-control input-sm" ng-model="empDetails.emp_company" readonly>
//                   </div>
//                 </div>
//                 <br>
//                 <!-- First Name, Middle Name, Last Name -->
//                 <div class="row mb-3" style="display: flex; align-items: center;">
//                   <div class="col-xs-6 col-sm-6 col-md-6">
//                     <label for="firstName">Employee Name:</label>
//                     <input type="text" id="firstName" class="form-control input-sm" ng-model="empDetails.emp_fname + ' ' + empDetails.emp_mid + ' ' + empDetails.emp_lname" readonly>
//                   </div>
//                     <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
                      
//                     </div>
//                 <div class="col-xs-6 col-sm-6 col-md-6">
//                     <label for="firstName">PMA Ref:</label>
//                     <input type="text" id="firstName" class="form-control input-sm" ng-model="empDetails.form_ref" readonly>
//                   </div>
//                 </div>
//               <br><br>



//                    <!-- Position, Rank, Job Level, Department, Division, and Branch -->
//                    <div class="row mb-3" style="display: flex; align-items: center;">
//                   <div class="col-xs-12 col-sm-6 col-md-6">
//                       <label for="positionFrom">Position Title (From):</label>
//                       <select class="form-control input-sm" 
//                               ng-model="empDetails.emp_position" 
//                               ng-change="changePosTitle(empDetails.emp_position,'from')"  
//                               id="positionFrom" disabled>
//                           <optgroup ng-repeat="(compIndex, comp) in position_list" label="{{comp.comp_prefix}}">
//                               <option ng-repeat="(posIndex, pos) in comp.positions" 
//                                       value="{{pos.id}}" 
//                                       ng-selected="pos.id == empDetails.emp_position">
//                                   {{ pos.Post_title }}
//                               </option>
//                           </optgroup>
//                       </select>
//                   </div>
              
//                   <!-- Separator ⏵ -->
//                   <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
//                       ⏵
//                   </div>
              
//                   <div class="col-xs-12 col-sm-6 col-md-6">
//                       <label for="positionTo">Position Title (To):</label>
//                       <select class="form-control input-sm" 
//                               ng-model="empDetails.emp_position_to" 
//                               ng-change="changePosTitle(empDetails.emp_position_to,'to')"  
//                               id="positionTo" disabled>
//                           <optgroup ng-repeat="(compIndex, comp) in position_list" label="{{comp.comp_prefix}}">
//                               <option ng-repeat="(posIndex, pos) in comp.positions" 
//                                       value="{{pos.id}}" 
//                                       ng-selected="pos.id == empDetails.emp_position_to">
//                                   {{ pos.Post_title }}
//                               </option>
//                           </optgroup>
//                       </select>
//                   </div>
//               </div>
                

//               <div class="row mb-3" style="display: flex; align-items: center;">
//                   <div class="col-xs-12 col-sm-6 col-md-6">
//                     <label for="departmentFrom">Department (From):</label>
//                     <input type="text" id="departmentFrom" class="form-control input-sm" ng-model="empDetails.dept_des" readonly>
//                   </div>
//                      <!-- Separator ⏵ -->
//                   <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
//                       ⏵
//                   </div>
//                   <div class="col-xs-12 col-sm-6 col-md-6">
//                     <label for="departmentTo">Department (To):</label>
//                     <input type="text" id="departmentTo" class="form-control input-sm" ng-model="empDetails.dept_des_to" readonly>
//                     </div>
//                 </div>
              
//               <div class="row mb-3" style="display: flex; align-items: center;">
//                   <div class="col-xs-12 col-sm-6 col-md-6">
//                     <label for="divisionFrom">Division (From):</label>
//                     <input type="text" id="divisionFrom" class="form-control input-sm" ng-model="empDetails.div_des" readonly>
//                   </div>
//                   <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
//                     ⏵
//                   </div>
//                   <div class="col-xs-12 col-sm-6 col-md-6">
//                     <label for="divisionTo">Division (To):</label>
//                     <input type="text" id="divisionTo" class="form-control input-sm" ng-model="empDetails.div_des_to" readonly>
//                   </div>
//               </div>

//               <div class="row mb-3" style="display: flex; align-items: center;">
//                 <div class="col-xs-12 col-sm-6 col-md-6">
//                     <label for="sectionFrom">Section (From):</label>
//                     <input type="text" id="sectionFrom" class="form-control input-sm" ng-model="empDetails.sect_des" readonly>
//                 </div>
//                 <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
//                     ⏵
//                 </div>
//                   <div class="col-xs-12 col-sm-6 col-md-6">
//                     <label for="sectionto">Section (To):</label>
//                     <input type="text" id="sectionto" class="form-control input-sm" ng-model="empDetails._des_to" readonly>
//                   </div>
//               </div>
              
              
//               <div class="row mb-3" style="display: flex; align-items: center;">
//                   <div class="col-xs-12 col-sm-6 col-md-6">
//                     <label for="jobLevelFrom">Job Level (From):</label>
//                     <select class="form-control input-sm" ng-model="empDetails.position_lvl" id="position_lvl" ng-change="changePosLvl(empDetails.position_lvl,'from')" disabled>
//                       <option ng-repeat="comp in position_level" 
//                               value="{{comp.level_code}}" 
//                               ng-selected="comp.level_code == empDetails.position_lvl">
//                         {{comp.level_code}} {{comp.level_des}}
//                       </option>
//                     </select>
//                   </div>
//                   <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
//                     ⏵
//                   </div>
//                   <div class="col-xs-12 col-sm-6 col-md-6">
//                     <label for="jobLevelTo">Job Level (To):</label>
//                     <select class="form-control input-sm" ng-change="changePosLvl(empDetails.position_lvl_to,'to')"ng-model="empDetails.position_lvl_to" id="position_lvl_to"  disabled>
//                       <option ng-repeat="comp in position_level" 
//                               value="{{comp.level_code}}" 
//                               ng-selected="comp.level_code == empDetails.position_lvl_to">
//                         {{comp.level_code}} {{comp.level_des}}
//                       </option>
//                     </select>
//                   </div>
//               </div>

                
//             <div class="row mb-3" style="display: flex; align-items: center;">
//                   <div class="col-xs-12 col-sm-6 col-md-6">
//                     <label for="rankFrom">Rank (From):</label>
//                     <input type="text" id="rankTo" class="form-control input-sm" ng-model="empDetails.rank" readonly>
//                   </div>
//                   <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
//                     ⏵
//                   </div>
//                   <div class="col-xs-12 col-sm-6 col-md-6">
//                     <label for="rankTo">Rank (To):</label>
//                     <input type="text" id="rankTo" class="form-control input-sm" ng-model="empDetails.rank_to" readonly>
//                   </div>
//             </div>
              
                
              
//             <div class="row mb-3" style="display: flex; align-items: center;">
//                   <div class="col-xs-12 col-sm-6 col-md-6">
//                     <label for="branchFrom">Location (From):</label>
//                     <select class="form-control input-sm" ng-model="empDetails.branch_name" disabled >
//                         <option ng-repeat="branch in branch_list" value="{{branch.branch_code}}">
//                             {{branch.branch_code}} - {{branch.branch_name}}
//                         </option>
//                     </select>
//                   </div>
//                   <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
//                     ⏵
//                   </div>
//                   <div class="col-xs-12 col-sm-6 col-md-6">
//                     <label for="branchFrom">Location (to):</label>
//                     <select class="form-control input-sm" ng-model="empDetails.branch_name" disabled >
//                         <option ng-repeat="branch in branch_list" value="{{branch.branch_code}}">
//                             {{branch.branch_code}} - {{branch.branch_name}}
//                         </option>
//                     </select>
//                   </div>
//             </div>
              
//             <div class="row mb-3" style="display: flex; align-items: center;">
//                   <div class="col-xs-12 col-sm-6 col-md-6">
//                     <label for="assignedProjectFrom">Assigned to Project (From):</label>
//                     <select class="form-control input-sm" ng-model = "empDetails.proj_assigned" disabled >
//                       <option value="YES">YES</option>
//                       <option value="NO">NO</option>
//                     </select>
//                   </div>
//                   <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
//                     ⏵
//                   </div>
//                   <div class="col-xs-12 col-sm-6 col-md-6">
//                     <label for="assignedProjectTo">Assigned to Project (To):</label>
//                     <select class="form-control input-sm" ng-model = "empDetails.proj_assigned_to" disabled >
//                       <option value="YES">YES</option>
//                       <option value="NO">NO</option>
//                     </select>
//                   </div>
//             </div>
              
//             <div class="row mb-3" style="display: flex; align-items: center;">
//                   <div class="col-xs-12 col-sm-6 col-md-6">
//                     <label for="underProbationFrom">Under Probation (From):</label>
//                     <select class="form-control input-sm" ng-model = "empDetails.emp_probi" disabled >
//                        <option value="YES">YES</option>
//                       <option value="NO">NO</option>
//                     </select>
//                   </div>
//                   <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
//                     ⏵
//                   </div>
//                 <div class="col-xs-12 col-sm-6 col-md-6">
//                     <label for="underProbationTo">Under Probation (To):</label>
//                     <select class="form-control input-sm" ng-model = "empDetails.emp_probi_to" disabled >
//                     <option value="YES">YES</option>    
//                       <option value="NO">NO</option>
//                     </select>
//                   </div>
//             </div>
              
//             <div class="row mb-3" style="display: flex; align-items: center;">
//                   <div class="col-xs-12 col-sm-6 col-md-6">
//                     <label for="projectNameFrom">Project Name (From):</label>
//                     <input type="text" id="projectNameFrom" class="form-control input-sm" ng-model="empDetails.proj_name" readonly>
//                   </div>
//                   <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
//                     ⏵
//                   </div>
//                   <div class="col-xs-12 col-sm-6 col-md-6">
//                     <label for="projectNameTo">Project Name (To):</label>
//                     <input type="text" id="projectNameTo" class="form-control input-sm" ng-model="empDetails.proj_name_to" readonly>
//                   </div>
//             </div>
              
//             <div class="row mb-3" style="display: flex; align-items: center;">
//                   <div class="col-xs-12 col-sm-6 col-md-6">
//                     <label for="employmentStatusFrom">Employment Status (From):</label>
//                     <input type="text" id="employmentStatusFrom" class="form-control input-sm" ng-model="empDetails.emp_status" readonly>
//                   </div>
//                   <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
//                     ⏵
//                   </div>
//                   <div class="col-xs-12 col-sm-6 col-md-6">
//                     <label for="employmentStatusTo">Employment Status (To):</label>
//                     <input type="text" id="employmentStatusTo" class="form-control input-sm" ng-model="empDetails.emp_status_to" readonly>
//                   </div>
//               </div>

//               <!--
//             <div class="row mb-3" style="display: flex; align-items: center;">
//                 <div class="col-xs-12 col-sm-6 col-md-6">
//                     <label for="costCenterFrom">Cost Center (From):</label>
//                     <input type="text" id="costCenter" class="form-control input-sm" ng-model="empDetails.cost_center_from" readonly>
//                 </div>
//                 <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
//                   ⏵
//                 </div>
//                 <div class="col-xs-12 col-sm-6 col-md-6">
//                     <label for="costCenterTo">Cost Center (To):</label>
//                     <input type="text" id="costCenter" class="form-control input-sm" ng-model="empDetails.cost_center_to" readonly>
//                 </div>
//             </div>
//             -->

//               <!-- Add more fields following the same structure -->
//               <div class="row mb-3" style="display: flex; align-items: center;">
//                     <div class="col-xs-12 col-sm-6 col-md-6">
//                       <label for="salaryFrom">Salary (From):</label>
//                       <input type="text" id="salaryFrom" class="form-control input-sm" ng-model="empDetails.salary_from | number:2" readonly>
//                     </div>
//                     <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
//                       ⏵
//                     </div>
//                     <div class="col-xs-12 col-sm-6 col-md-6">
//                       <label for="salaryTo">Salary (To):</label>
//                       <input type="text" id="salaryTo" class="form-control input-sm" ng-model="empDetails.salary_to | number:2" readonly>
//                     </div>
//               </div>
//               <div class="row mb-3" style="display: flex; align-items: center;">
//                     <div class="col-xs-12 col-sm-6 col-md-6">
//                       <label for="dateHired">Date Hired:</label>
//                       <input type="text" id="dateHired" class="form-control input-sm" ng-model="empDetails.emp_hdate" readonly>
//                     </div>
//                     <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
                      
//                     </div>
//                     <div class="col-xs-12 col-sm-6 col-md-6">
//                       <label for="dateOfEffectivity">Date of Effectivity:</label>
//                       <input type="date"   id="dateOfEffectivity" class="form-control input-sm" ng-model="empDetails.effectivity_date"readonly >
//                     </div>
//                 </div>

             
                  
//               <!--<div class="row mb-3" style="display: flex; align-items: center;">
//                     <div class="col-xs-12 col-sm-6 col-md-6">
//                       <label for="pmesRating">Date Applied:</label>
//                     <input type="text" id="salaryTo" class="form-control input-sm" ng-model="empDetails.date_created" readonly>
//                     </div>
//                    <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
                      
//                     </div> -->
                   
              
              

//                 <!-- Date Applied -->
//                 <div class="col-xs-12 col-sm-6 col-md-6">
                   
//                 </div>
//                 </div>

//               <br>
//               <br>
//             </div>
//             </fieldset>`;
//   var template = angular.element(tplCrop);
//   var linkFn = $compile(template);
//   var html = linkFn($scope);
//   bootbox.dialog({
//     message: html,
//     title:"PERSONNEL MOVEMENT ADVICE - TRANSFER",
//     className: "large-dialog", 
//     buttons: {
//       close: {
//         label: "Close",
//         className: "btn btn-secondary",
//         callback: function() {
//           // This will close the dialog when the close button is clicked
//           bootbox.hideAll();
//         }
//       }
//     }
//   });
//     }  

    
    
    
    
    

  
// })

app.controller('regularizationFormController', function($scope, $compile, $filter, $http, $state, adminFactory, authService, cfpLoadingBar){
  $scope.showDetails = false;
  $scope.userID = authService.authentication.userAccount;
  $scope.userName = authService.authentication.userFName + " " + authService.authentication.userLName;
  displayDetails($scope.userID);
  $scope.crtname;
  $scope.saveOTStatus = "A";
  $scope.submitOTStatus = "FA";
  $scope.today = "";
  //$scope.today = moment().format("YYYY-MM-DD");
  $scope.gg;
  $scope.rtable = authService.authentication.rtable;
  $scope.rno = authService.authentication.rno;

  $scope.getPmesLabel = function (pmesList) {
    if (!pmesList) return '';

    const reviewTypeMap = {
        'A': 'Annual',
        'SA': 'Semi-Annual'
    };

    let reviewType = reviewTypeMap[pmesList.review_type] || pmesList.review_type_others || '' ;

    return `${reviewType}(${pmesList.period_from}-${pmesList.period_to}: ${pmesList.weighted_score} - ${pmesList.adjectival} ${pmesList.purpose})`;
};

  
$scope.user_code = authService.authentication.userAccount;

  $scope.today = function() {
      var today = new Date();
      var dd = String(today.getDate()).padStart(2, '0');
      var mm = String(today.getMonth() + 1).padStart(2, '0'); // January is 0!
      var yyyy = today.getFullYear();

      today = yyyy + '-' + mm + '-' + dd; // Format as YYYY-MM-DD
      return today;
  };
  

  init();

  function init(){
      adminFactory.getBranch().then(function(result) {
    $scope.branch_list = result.data;
          console.log($scope.branch_list);
  })
      adminFactory.getAllPositions().then(function(result) {
    $scope.position_list = result.data;
          console.log("positionList",$scope.position_list);
  })
  }
  function displayDetails(userID){
    adminFactory.getEmployeeList(userID)
      .then(function(results){
        $scope.emp = results.data[0];
        $scope.crtname = $scope.emp.emp_fname + ' ' + $scope.emp.emp_lname;
      })
   }

  $scope.date = $filter('date')(new Date(), 'shortDate');
  
  $scope.applications = [];
  $scope.otApps = [];

  employeeList($scope.rtable, $scope.rno, $scope.userID);

  function employeeList(table, rno, userID) {

      adminFactory.getAllPma(table, rno, userID).success(function(apps) {

          console.log(apps)
          // Filter the applications array
          $scope.applications = apps.filter(function(app) {
              // app.emp_probi
              return  app.emp_probi == 'YES' ; // Include only those where emp_probi is not "NO"
          });
      
          console.log($scope.applications, "Filtered Applications");
          console.log(apps, "Original Applications");
      });
      
  };



  $scope.sort = function(keyname){
      $scope.sortKey = keyname;   //set the sortKey to the param passed
      $scope.reverse = !$scope.reverse; //if true make it false and vice versa
  }

  // /*$scope.currentHOur = moment().format('HH:00');*/
  // $scope.currentHOur = new Date(moment().format('YYYY-MM-DD') + "T" + moment().format("HH") + ':00');
  // console.log($scope.currentHOur);

  $scope.empDetails = [];

  adminFactory.getAllPositionsLvl().then(function(result) {
      $scope.position_level = result.data;
      console.log($scope.position_level,"position level list");
  })


  function selectLvlPos(lvlCode){
          
      const selectedRank = $scope.position_level.find(posLvl => posLvl.level_code === lvlCode);
      if (selectedRank) {
         return selectedRank.rank.toUpperCase();
      }    

  }

  $scope.addEmployee = function(app){
    $scope.app = app;
    adminFactory.getEmpDetailsFromPayroll($scope.app.emp_code, "payroll_new","pma").success(function(apps) {
      
      $scope.pmes = apps.pmaPmes;
      
   
     


      // Populate $scope.empDetails with the specific fields based on the HTML ng-model bindings
      $scope.empDetails = {
          form_num : $scope.formNum,
          form_ref : $scope.formRef,
          emp_code: apps.comp201.emp_code, // For ng-model="empDetails.emp_code"
          emp_company: apps.comp201.emp_company, // For ng-model="empDetails.emp_company"
          emp_fname: apps.comp201.emp_fname, // For ng-model="empDetails.emp_fname"
          emp_mid: apps.comp201.emp_mid, // For ng-model="empDetails.emp_mid"
          emp_lname: apps.comp201.emp_lname, // For ng-model="empDetails.emp_lname"
          emp_suffix: apps.comp201.emp_suffix, // For ng-model="empDetails.emp_lname"
          emp_position: apps.branch.post_id, // For ng-model="empDetails.emp_position"
          emp_position_des: apps.branch.post_id,
          post_desc: apps.branch.post_des , // For ng-model="empDetails.post_desc"
          rank: selectLvlPos(apps.comp201.position_lvl),
          position_lvl: apps.comp201.position_lvl, // For ng-model="empDetails.position_lvl"
          branch_name: apps.comp201.emp_branch, // For ng-model="empDetails.branch_name"
          proj_assigned: apps.comp201.proj_assigned || 'NO', // For ng-model="empDetails.proj_assigned"
          emp_probi: 'YES', // For ng-model="empDetails.emp_probi"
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
          post_desc_to: apps.branch.post_des, // Duplicate with post_desc
          rank_to: selectLvlPos(apps.comp201.position_lvl),
          position_lvl_to: apps.comp201.position_lvl, // Duplicate with position_lvl
          branch_name_to: apps.comp201.emp_branch, // Duplicate with branch_name
          proj_assigned_to: apps.comp201.proj_assigned || 'NO', // Duplicate with proj_assigned
          proj_name_to: apps.comp201.proj_name, // Duplicate with proj_name
          emp_status_to: apps.comp201.emp_status, // Duplicate with emp_status
          dept_des_to: apps.branch.dept_des,
          div_des_to: apps.branch.div_des,
          sect_des_to: apps.branch.sect_des,
          dept_des_id_to: apps.branch.dept_des_id,
          div_des_id_to: apps.branch.div_des_id,
          sect_des_id_to: apps.branch.sect_des_id,
          emp_probi_to:'NO',

          // Emptying specific fields
          effectivity_date: new Date($scope.today()), // Empty this field
          pmes: '', // Empty this field
          cost_center_from: '', // Empty this field
          cost_center_to: '', // Empty this field
          salary_from: apps.salary.basic_pay, // Empty this field
          salary_to: '', // Empty this field

          // Approver

          dept_head_approved_by:apps.branch.recommender,
          hr_reviewed_by:apps.branch.noter,
          vp_finance_approved_by:apps.branch.approver,
          type:'REGULARIZATION',
          requested_by: $scope.user_code,
          status:'0',
          remarks:'',
          employment_type:apps.comp201.emp_type,
          is_temp : '0',
      };
  
      console.log($scope.empDetails, "Filtered Details");
      console.log(apps, "Details");
  });
  



  $scope.showDetails = true;

  }




  $scope.changePosLvl = function(lvlCode,type) {
      
     const selectedRank = $scope.position_level.find(posLvl => posLvl.level_code === lvlCode);
     if (selectedRank) {
      if(type=='from'){
          $scope.empDetails.rank = selectedRank.rank.toUpperCase();
      }else{
          $scope.empDetails.rank_to = selectedRank.rank.toUpperCase();
      }
     } 

  }

  $scope.changePosTitle = function (selectedPositionId,type) {
    
      adminFactory.getPositionTitleById(selectedPositionId).then(function(result) {
          $scope.selectedPositionData = result.data;

          if(type == 'from'){
              $scope.empDetails.dept_des =  $scope.selectedPositionData.dept_des ;
              $scope.empDetails.div_des = $scope.selectedPositionData.div_des; 
              $scope.empDetails.sect_des = $scope.selectedPositionData.sect_des; 
              $scope.empDetails.dept_des_id =  $scope.selectedPositionData.dept_id ;
              $scope.empDetails.div_des_id = $scope.selectedPositionData.div_id; 
              $scope.empDetails.sect_des_id = $scope.selectedPositionData.sect_id; 
              $scope.empDetails.post_desc = $scope.selectedPositionData.Post_title; 

          }else{
              $scope.empDetails.dept_des_to =  $scope.selectedPositionData.dept_des;
              $scope.empDetails.div_des_to = $scope.selectedPositionData.div_des; 
              $scope.empDetails.sect_des_to = $scope.selectedPositionData.sect_des ;
              $scope.empDetails.dept_des_id_to =  $scope.selectedPositionData.dept_id;
              $scope.empDetails.div_des_id_to = $scope.selectedPositionData.div_id;
              $scope.empDetails.sect_des_id_to = $scope.selectedPositionData.sect_id;
              $scope.empDetails.post_desc_to = $scope.selectedPositionData.Post_title; 
          }
  
        
          
      })
  };
  
  


  $scope.closeDetails = function(){
      $scope.showDetails = false;
  }

  $scope.submitForm = function() {


          // Show confirmation dialog
          bootbox.confirm({
              message: "Are you sure you want to submit the application?",
              buttons: {
                  confirm: {
                      label: 'Yes',
                      className: 'btn-primary'
                  },
                  cancel: {
                      label: 'No',
                      className: 'btn-default'
                  }
              },
              callback: function (result) {
                  if (result) {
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
                          $scope.empDetails.remarks = $scope.empDetails.pmes;

                          console.log($scope.empDetails);
                          
                          // Submit the form
                          adminFactory.insertPmaForm($scope.empDetails)
                              .then(function(results) {
                                  Notification.show("The application has been successfully submitted!");
                                  cfpLoadingBar.complete();
                                  $state.go('pma-applications');
                              })
                              .catch(function(error) {
                                  Notification.show("There was an error submitting the application.");
                              });
                      });
                  }
                  
              }
          }); 
     
  }
  
  
  



  



});

app.controller('transferTempFormController', function($scope, $compile, $filter, $http, $state, adminFactory, authService, cfpLoadingBar){
$scope.showDetails = false;
$scope.userID = authService.authentication.userAccount;
$scope.userName = authService.authentication.userFName + " " + authService.authentication.userLName;
displayDetails($scope.userID);
$scope.crtname;
$scope.saveOTStatus = "A";
$scope.submitOTStatus = "FA";
$scope.today = "";


//$scope.today = moment().format("YYYY-MM-DD");
$scope.gg;
$scope.rtable = authService.authentication.rtable;
$scope.rno = authService.authentication.rno;
$scope.empDetails = {}

$scope.user_code = authService.authentication.userAccount;

$scope.today = function() {
    var today = new Date();
    var dd = String(today.getDate()).padStart(2, '0');
    var mm = String(today.getMonth() + 1).padStart(2, '0'); // January is 0!
    var yyyy = today.getFullYear();

    today = yyyy + '-' + mm + '-' + dd; // Format as YYYY-MM-DD
    return today;
};


init();

function init(){
  
    adminFactory.getBranch().then(function(result) {
      $scope.branch_list = result.data;
            console.log($scope.branch_list);
    })
    adminFactory.getAllPositions().then(function(result) {
      $scope.position_list = result.data;
            console.log("positionList",$scope.position_list);
    })

    adminFactory.getCompanies().then(function(result) {
      $scope.company_list = result.data;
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

}
function displayDetails(userID){
  adminFactory.getEmployeeList(userID)
    .then(function(results){
      $scope.emp = results.data[0];
      $scope.crtname = $scope.emp.emp_fname + ' ' + $scope.emp.emp_lname;
    })
 }
$scope.date = $filter('date')(new Date(), 'shortDate');

$scope.applications = [];
$scope.otApps = [];

employeeList($scope.rtable, $scope.rno, $scope.userID);

function employeeList(table, rno, userID) {

      adminFactory.getAllPma2(table, rno, userID, 'all').success(function(apps) {
        $scope.applications = apps;
      
    });
    
};

$scope.enableProject = function(){
        
  $scope.empDetails.proj_name_to = "";
 console.log("Test", $scope.empDetails.proj_name_to)
}

$scope.sort = function(keyname){
    $scope.sortKey = keyname;   //set the sortKey to the param passed
    $scope.reverse = !$scope.reverse; //if true make it false and vice versa
}

// /*$scope.currentHOur = moment().format('HH:00');*/
// $scope.currentHOur = new Date(moment().format('YYYY-MM-DD') + "T" + moment().format("HH") + ':00');
// console.log($scope.currentHOur);

$scope.empDetails = [];

adminFactory.getAllPositionsLvl().then(function(result) {
    $scope.position_level = result.data;
    console.log($scope.position_level,"position level list");
})


function selectLvlPos(lvlCode){
        
    const selectedRank = $scope.position_level.find(posLvl => posLvl.level_code === lvlCode);
    if (selectedRank) {
       return selectedRank.rank.toUpperCase();
    }    

}

$scope.addEmployee = function(app){
  $scope.app = app;
  adminFactory.getEmpDetailsFromPayroll($scope.app.emp_code, "payroll_new","pma").success(function(apps) {
    
    $scope.pmes = apps.pmes;

    console.log($scope.apps,"apps");


    // Populate $scope.empDetails with the specific fields based on the HTML ng-model bindings
    $scope.empDetails = {
        emp_code: apps.comp201.emp_code, // For ng-model="empDetails.emp_code"
        emp_company: apps.comp201.emp_company, // For ng-model="empDetails.emp_company"
        emp_fname: apps.comp201.emp_fname, // For ng-model="empDetails.emp_fname"
        emp_mid: apps.comp201.emp_mid, // For ng-model="empDetails.emp_mid"
        emp_lname: apps.comp201.emp_lname, // For ng-model="empDetails.emp_lname"
        emp_suffix: apps.comp201.emp_suffix, // For ng-model="empDetails.emp_lname"
        emp_position: apps.branch.post_id, // For ng-model="empDetails.emp_position"
        post_desc: apps.branch.post_des , // For ng-model="empDetails.post_desc"
        rank: selectLvlPos(apps.comp201.position_lvl),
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
        rank_to: selectLvlPos(apps.comp201.position_lvl),
        position_lvl_to: apps.comp201.position_lvl, // Duplicate with position_lvl
        branch_name_to: apps.comp201.emp_branch, // Duplicate with branch_name
        proj_assigned_to: apps.comp201.proj_assigned || 'NO' , // Duplicate with proj_assigned
        proj_name_to: apps.comp201.proj_name, // Duplicate with proj_name
        emp_status_to: apps.comp201.emp_status, // Duplicate with emp_status
        dept_des_to: apps.branch.dept_des,
        div_des_to: apps.branch.div_des,
        sect_des_to: apps.branch.sect_des,
        dept_des_id_to: apps.branch.dept_des_id,
        div_des_id_to: apps.branch.div_des_id,
        sect_des_id_to: apps.branch.sect_des_id,
        emp_probi_to:'NO',

        // Emptying specific fields
        effectivity_date: new Date($scope.today()), // Empty this field
        pmes: '', // Empty this field
        cost_center_from: '', // Empty this field
        cost_center_to: '', // Empty this field
        salary_from: apps.salary.basic_pay, // Empty this field
        salary_to: apps.salary.basic_pay, // Empty this field

        // Approver

        dept_head_approved_by:apps.branch.recommender,
        hr_reviewed_by:apps.branch.noter,
        vp_finance_approved_by:apps.branch.approver,
        type:'TRANSFER',
        requested_by: $scope.user_code,
        status:'0',
        remarks:'',
        employment_type:apps.comp201.emp_type,
        is_temp : '1',

    };

    console.log($scope.empDetails, "Filtered Details");
    console.log(apps, "Details");
});




$scope.showDetails = true;

}

$scope.changeTransfer = function (type, selectedId) {
  let selectedName = ''; // Store the name dynamically

  if (type == 'div') {
      // Find the division name
      angular.forEach($scope.division_list, function (comp) {
          angular.forEach(comp.divisions, function (division) {
              if (division.id == selectedId) {
                  selectedName = division.di_name;
              }
          });
      });

      // Store the selected values
      $scope.empDetails.div_des_id_to = selectedId;
      $scope.empDetails.div_des_to = selectedName;

  } else if (type == 'sect') {
      // Find the section name
      angular.forEach($scope.section_list, function (comp) {
          angular.forEach(comp.sections, function (section) {
              if (section.id == selectedId) {
                  selectedName = section.sect_name;
              }
          });
      });

      // Store the selected values
      $scope.empDetails.sect_des_id_to = selectedId;
      $scope.empDetails.sect_des_to = selectedName;

  } else if (type == 'dept') {
      // Find the department name
      angular.forEach($scope.department_list, function (comp) {
          angular.forEach(comp.departments, function (department) {
              if (department.id == selectedId) {
                  selectedName = department.d_name;
              }
          });
      });

      // Store the selected values
      $scope.empDetails.dept_des_id_to = selectedId;
      $scope.empDetails.dept_des_to = selectedName;
  } else if (type == 'post') {
    // Find the department name
    angular.forEach($scope.position_list, function (comp) {
      angular.forEach(comp.positions, function (pos) {
        if (pos.id == selectedId) {
            selectedName = pos.Post_title;
        }
    });
    });

    // Store the selected values
    $scope.empDetails.emp_position_to = selectedId;
    $scope.empDetails.post_desc_to = selectedName;
}

  // Debugging
  console.log("Selected ID:", selectedId);
  console.log("Selected Name:", selectedName);
};



$scope.changePosLvl = function(lvlCode,type) {
      
const selectedRank = $scope.position_level.find(posLvl => posLvl.level_code === lvlCode);
if (selectedRank) {
 if(type=='from'){
     $scope.empDetails.rank = selectedRank.rank.toUpperCase();
 }else{
     $scope.empDetails.rank_to = selectedRank.rank.toUpperCase();
 }
} 

}

// $scope.changePosTitle = function (selectedPositionId,type) {
  
//     adminFactory.getPositionTitleById(selectedPositionId).then(function(result) {
//         $scope.selectedPositionData = result.data;

//         if(type == 'from'){
//             $scope.empDetails.dept_des =  $scope.selectedPositionData.dept_des ;
//             $scope.empDetails.div_des = $scope.selectedPositionData.div_des; 
//             $scope.empDetails.sect_des = $scope.selectedPositionData.sect_des; 
//             $scope.empDetails.dept_des_id =  $scope.selectedPositionData.dept_id ;
//             $scope.empDetails.div_des_id = $scope.selectedPositionData.div_id; 
//             $scope.empDetails.sect_des_id = $scope.selectedPositionData.sect_id; 
//             $scope.empDetails.post_desc = $scope.selectedPositionData.Post_title; 

//         }else{
//             $scope.empDetails.dept_des_to =  $scope.selectedPositionData.dept_des;
//             $scope.empDetails.div_des_to = $scope.selectedPositionData.div_des; 
//             $scope.empDetails.sect_des_to = $scope.selectedPositionData.sect_des ;
//             $scope.empDetails.dept_des_id_to =  $scope.selectedPositionData.dept_id;
//             $scope.empDetails.div_des_id_to = $scope.selectedPositionData.div_id;
//             $scope.empDetails.sect_des_id_to = $scope.selectedPositionData.sect_id;
//             $scope.empDetails.post_desc_to = $scope.selectedPositionData.Post_title; 
//         }

      
        
//     })
// };




$scope.closeDetails = function(){
    $scope.showDetails = false;
}

$scope.submitForm = function() {


    // Show confirmation dialog
    bootbox.confirm({
        message: "Are you sure you want to submit the application?",
        buttons: {
            confirm: {
                label: 'Yes',
                className: 'btn-primary'
            },
            cancel: {
                label: 'No',
                className: 'btn-default'
            }
        },
        callback: function (result) {
            if (result) {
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
                    
                    // Submit the form
                    adminFactory.insertPmaForm($scope.empDetails)
                        .then(function(results) {
                            Notification.show("The application has been successfully submitted!");
                            cfpLoadingBar.complete();
                            $state.go('pma-applications');
                        })
                        .catch(function(error) {
                            Notification.show("There was an error submitting the application.");
                        });
                });
            }
            
        }
    }); 

}



});

app.controller('transferFormController', function($scope, $compile, $filter, $http, $state, adminFactory, authService, cfpLoadingBar){
$scope.showDetails = false;
$scope.userID = authService.authentication.userAccount;
$scope.userName = authService.authentication.userFName + " " + authService.authentication.userLName;
displayDetails($scope.userID);
$scope.crtname;
$scope.saveOTStatus = "A";
$scope.submitOTStatus = "FA";
$scope.today = "";
//$scope.today = moment().format("YYYY-MM-DD");
$scope.gg;
$scope.rtable = authService.authentication.rtable;
$scope.rno = authService.authentication.rno;
$scope.empDetails = {}

$scope.user_code = authService.authentication.userAccount;

$scope.today = function() {
    var today = new Date();
    var dd = String(today.getDate()).padStart(2, '0');
    var mm = String(today.getMonth() + 1).padStart(2, '0'); // January is 0!
    var yyyy = today.getFullYear();

    today = yyyy + '-' + mm + '-' + dd; // Format as YYYY-MM-DD
    return today;
};


init();

function init(){
  
    adminFactory.getBranch().then(function(result) {
      $scope.branch_list = result.data;
            console.log($scope.branch_list);
    })
    adminFactory.getAllPositions().then(function(result) {
      $scope.position_list = result.data;
            console.log("positionList",$scope.position_list);
    })

    adminFactory.getCompanies().then(function(result) {
      $scope.company_list = result.data;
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

}
function displayDetails(userID){
  adminFactory.getEmployeeList(userID)
    .then(function(results){
      $scope.emp = results.data[0];
      $scope.crtname = $scope.emp.emp_fname + ' ' + $scope.emp.emp_lname;
    })
 }
$scope.date = $filter('date')(new Date(), 'shortDate');

$scope.applications = [];
$scope.otApps = [];

employeeList($scope.rtable, $scope.rno, $scope.userID);

function employeeList(table, rno, userID) {

      adminFactory.getAllPma2(table, rno, userID, 'all').success(function(apps) {
        $scope.applications = apps;
      
    });
    
};

$scope.enableProject = function(){
        
  $scope.empDetails.proj_name_to = "";
 console.log("Test", $scope.empDetails.proj_name_to)
}

$scope.sort = function(keyname){
    $scope.sortKey = keyname;   //set the sortKey to the param passed
    $scope.reverse = !$scope.reverse; //if true make it false and vice versa
}

// /*$scope.currentHOur = moment().format('HH:00');*/
// $scope.currentHOur = new Date(moment().format('YYYY-MM-DD') + "T" + moment().format("HH") + ':00');
// console.log($scope.currentHOur);

$scope.empDetails = [];

adminFactory.getAllPositionsLvl().then(function(result) {
    $scope.position_level = result.data;
    console.log($scope.position_level,"position level list");
})


function selectLvlPos(lvlCode){
        
    const selectedRank = $scope.position_level.find(posLvl => posLvl.level_code === lvlCode);
    if (selectedRank) {
       return selectedRank.rank.toUpperCase();
    }    

}

$scope.addEmployee = function(app){
  $scope.app = app;
  adminFactory.getEmpDetailsFromPayroll($scope.app.emp_code, "payroll_new","pma").success(function(apps) {
    
    $scope.pmes = apps.pmes;

    console.log($scope.apps,"apps");


    // Populate $scope.empDetails with the specific fields based on the HTML ng-model bindings
    $scope.empDetails = {
        emp_code: apps.comp201.emp_code, // For ng-model="empDetails.emp_code"
        emp_company: apps.comp201.emp_company, // For ng-model="empDetails.emp_company"
        emp_fname: apps.comp201.emp_fname, // For ng-model="empDetails.emp_fname"
        emp_mid: apps.comp201.emp_mid, // For ng-model="empDetails.emp_mid"
        emp_lname: apps.comp201.emp_lname, // For ng-model="empDetails.emp_lname"
        emp_suffix: apps.comp201.emp_suffix, // For ng-model="empDetails.emp_lname"
        emp_position: apps.branch.post_id, // For ng-model="empDetails.emp_position"
        post_desc: apps.branch.post_des , // For ng-model="empDetails.post_desc"
        rank: selectLvlPos(apps.comp201.position_lvl),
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
        rank_to: selectLvlPos(apps.comp201.position_lvl),
        position_lvl_to: apps.comp201.position_lvl, // Duplicate with position_lvl
        branch_name_to: apps.comp201.emp_branch, // Duplicate with branch_name
        proj_assigned_to: apps.comp201.proj_assigned || 'NO' , // Duplicate with proj_assigned
        proj_name_to: apps.comp201.proj_name, // Duplicate with proj_name
        emp_status_to: apps.comp201.emp_status, // Duplicate with emp_status
        dept_des_to: apps.branch.dept_des,
        div_des_to: apps.branch.div_des,
        sect_des_to: apps.branch.sect_des,
        dept_des_id_to: apps.branch.dept_des_id,
        div_des_id_to: apps.branch.div_des_id,
        sect_des_id_to: apps.branch.sect_des_id,
        emp_probi_to:'NO',

        // Emptying specific fields
        effectivity_date: new Date($scope.today()), // Empty this field
        pmes: '', // Empty this field
        cost_center_from: '', // Empty this field
        cost_center_to: '', // Empty this field
        salary_from: apps.salary.basic_pay, // Empty this field
        salary_to: apps.salary.basic_pay, // Empty this field

        // Approver

        dept_head_approved_by:apps.branch.recommender,
        hr_reviewed_by:apps.branch.noter,
        vp_finance_approved_by:apps.branch.approver,
        type:'TRANSFER',
        requested_by: $scope.user_code,
        status:'0',
        remarks:'',
        employment_type:apps.comp201.emp_type,
        is_temp : '0',

    };

    console.log($scope.empDetails, "Filtered Details");
    console.log(apps, "Details");
});




$scope.showDetails = true;

}

$scope.changeTransfer = function (type, selectedId) {
  let selectedName = ''; // Store the name dynamically

  if (type == 'div') {
      // Find the division name
      angular.forEach($scope.division_list, function (comp) {
          angular.forEach(comp.divisions, function (division) {
              if (division.id == selectedId) {
                  selectedName = division.di_name;
              }
          });
      });

      // Store the selected values
      $scope.empDetails.div_des_id_to = selectedId;
      $scope.empDetails.div_des_to = selectedName;

  } else if (type == 'sect') {
      // Find the section name
      angular.forEach($scope.section_list, function (comp) {
          angular.forEach(comp.sections, function (section) {
              if (section.id == selectedId) {
                  selectedName = section.sect_name;
              }
          });
      });

      // Store the selected values
      $scope.empDetails.sect_des_id_to = selectedId;
      $scope.empDetails.sect_des_to = selectedName;

  } else if (type == 'dept') {
      // Find the department name
      angular.forEach($scope.department_list, function (comp) {
          angular.forEach(comp.departments, function (department) {
              if (department.id == selectedId) {
                  selectedName = department.d_name;
              }
          });
      });

      // Store the selected values
      $scope.empDetails.dept_des_id_to = selectedId;
      $scope.empDetails.dept_des_to = selectedName;
  } else if (type == 'post') {
    // Find the department name
    angular.forEach($scope.position_list, function (comp) {
      angular.forEach(comp.positions, function (pos) {
        if (pos.id == selectedId) {
            selectedName = pos.Post_title;
        }
    });
    });

    // Store the selected values
    $scope.empDetails.emp_position_to = selectedId;
    $scope.empDetails.post_desc_to = selectedName;
}

  // Debugging
  console.log("Selected ID:", selectedId);
  console.log("Selected Name:", selectedName);
};



$scope.changePosLvl = function(lvlCode,type) {
      
const selectedRank = $scope.position_level.find(posLvl => posLvl.level_code === lvlCode);
if (selectedRank) {
 if(type=='from'){
     $scope.empDetails.rank = selectedRank.rank.toUpperCase();
 }else{
     $scope.empDetails.rank_to = selectedRank.rank.toUpperCase();
 }
} 

}

// $scope.changePosTitle = function (selectedPositionId,type) {
  
//     adminFactory.getPositionTitleById(selectedPositionId).then(function(result) {
//         $scope.selectedPositionData = result.data;

//         if(type == 'from'){
//             $scope.empDetails.dept_des =  $scope.selectedPositionData.dept_des ;
//             $scope.empDetails.div_des = $scope.selectedPositionData.div_des; 
//             $scope.empDetails.sect_des = $scope.selectedPositionData.sect_des; 
//             $scope.empDetails.dept_des_id =  $scope.selectedPositionData.dept_id ;
//             $scope.empDetails.div_des_id = $scope.selectedPositionData.div_id; 
//             $scope.empDetails.sect_des_id = $scope.selectedPositionData.sect_id; 
//             $scope.empDetails.post_desc = $scope.selectedPositionData.Post_title; 

//         }else{
//             $scope.empDetails.dept_des_to =  $scope.selectedPositionData.dept_des;
//             $scope.empDetails.div_des_to = $scope.selectedPositionData.div_des; 
//             $scope.empDetails.sect_des_to = $scope.selectedPositionData.sect_des ;
//             $scope.empDetails.dept_des_id_to =  $scope.selectedPositionData.dept_id;
//             $scope.empDetails.div_des_id_to = $scope.selectedPositionData.div_id;
//             $scope.empDetails.sect_des_id_to = $scope.selectedPositionData.sect_id;
//             $scope.empDetails.post_desc_to = $scope.selectedPositionData.Post_title; 
//         }

      
        
//     })
// };




$scope.closeDetails = function(){
    $scope.showDetails = false;
}

$scope.submitForm = function() {


    // Show confirmation dialog
    bootbox.confirm({
        message: "Are you sure you want to submit the application?",
        buttons: {
            confirm: {
                label: 'Yes',
                className: 'btn-primary'
            },
            cancel: {
                label: 'No',
                className: 'btn-default'
            }
        },
        callback: function (result) {
            if (result) {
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
                    
                    // Submit the form
                    adminFactory.insertPmaForm($scope.empDetails)
                        .then(function(results) {
                            Notification.show("The application has been successfully submitted!");
                            cfpLoadingBar.complete();
                            $state.go('pma-applications');
                        })
                        .catch(function(error) {
                            Notification.show("There was an error submitting the application.");
                        });
                });
            }
            
        }
    }); 

}
});


app.filter('unique', function () {
  return function (items, field) {
    if (!items || !field) return items;

    const seen = new Set();
    const uniqueItems = [];

    items.forEach(item => {
      const val = item[field];
      if (val && !seen.has(val)) {
        seen.add(val);
        uniqueItems.push(item);
      }
    });

    // Sort alphabetically by the field
    uniqueItems.sort((a, b) => {
      const valA = (a[field] || '').toString().toLowerCase();
      const valB = (b[field] || '').toString().toLowerCase();
      return valA.localeCompare(valB);
    });

    return uniqueItems;
  };
});



app.controller('changeOfTitleFormController', function($scope, $compile, $filter, $http, $state, adminFactory, authService, cfpLoadingBar){

$scope.showDetails = false;
$scope.userID = authService.authentication.userAccount;
$scope.userName = authService.authentication.userFName + " " + authService.authentication.userLName;
displayDetails($scope.userID);
$scope.crtname;
$scope.saveOTStatus = "A";
$scope.submitOTStatus = "FA";
$scope.today = "";
//$scope.today = moment().format("YYYY-MM-DD");
$scope.gg;
$scope.rtable = authService.authentication.rtable;
$scope.rno = authService.authentication.rno;
$scope.empDetails = {}

$scope.user_code = authService.authentication.userAccount;


$scope.today = function() {
    var today = new Date();
    var dd = String(today.getDate()).padStart(2, '0');
    var mm = String(today.getMonth() + 1).padStart(2, '0'); // January is 0!
    var yyyy = today.getFullYear();

    today = yyyy + '-' + mm + '-' + dd; // Format as YYYY-MM-DD
    return today;
};


init();

function init(){
  
    adminFactory.getBranch().then(function(result) {
      $scope.branch_list = result.data;
            console.log($scope.branch_list);
    })
    adminFactory.getAllPositions().then(function(result) {
      $scope.position_list = result.data;
            console.log("positionList",$scope.position_list);
    })

   

    adminFactory.getCompanies().then(function(result) {
      $scope.company_list = result.data;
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

}
function displayDetails(userID){
  adminFactory.getEmployeeList(userID)
    .then(function(results){
      $scope.emp = results.data[0];
      $scope.crtname = $scope.emp.emp_fname + ' ' + $scope.emp.emp_lname;
    })
 }


$scope.openPositionModal = function(){
      $('#positionModal').modal('show');
}

$scope.selectPosition = function(item) {
  console.log("Selected Position:", item);

  $scope.changePosTitle(item.id,"to")
  $scope.empDetails.emp_position_to = item.id;
  
  $('#positionModal').modal('hide'); // Optional: close the modal after selection
};

$scope.filterByHierarchy = function(item) {
  if ($scope.selectedCompany !== 'ALL' && item.comp_name !== $scope.selectedCompany) return false;
  if ($scope.selectedDepartment !== 'ALL' && item.dept_name !== $scope.selectedDepartment) return false;
  if ($scope.selectedDivision !== 'ALL' && item.div_name !== $scope.selectedDivision) return false;
  if ($scope.selectedSection !== 'ALL' && item.sect_name !== $scope.selectedSection) return false;
  return true;
};




$scope.date = $filter('date')(new Date(), 'shortDate');

$scope.applications = [];
$scope.otApps = [];

employeeList($scope.rtable, $scope.rno, $scope.userID);

function employeeList(table, rno, userID) {

    adminFactory.getAllPma2(table, rno, userID,'all').success(function(apps) {
        $scope.applications = apps;
    });
    
};

$scope.enableProject = function(){
        
  $scope.empDetails.proj_name_to = "";
 console.log("Test", $scope.empDetails.proj_name_to)
}

$scope.sort = function(keyname){
    $scope.sortKey = keyname;   //set the sortKey to the param passed
    $scope.reverse = !$scope.reverse; //if true make it false and vice versa
}

// /*$scope.currentHOur = moment().format('HH:00');*/
// $scope.currentHOur = new Date(moment().format('YYYY-MM-DD') + "T" + moment().format("HH") + ':00');
// console.log($scope.currentHOur);

$scope.empDetails = [];

adminFactory.getAllPositionsLvl().then(function(result) {
    $scope.position_level = result.data;
    console.log($scope.position_level,"position level list");
})


function selectLvlPos(lvlCode){
        
    const selectedRank = $scope.position_level.find(posLvl => posLvl.level_code === lvlCode);
    if (selectedRank) {
       return selectedRank.rank.toUpperCase();
    }    

}

$scope.addEmployee = function(app){
  $scope.app = app;
 
  adminFactory.getEmpDetailsFromPayroll($scope.app.emp_code, "payroll_new","pma").success(function(apps) {
    
    $scope.pmes = apps.pmes;
    console.log($scope.apps,"apps");
    $scope.selectedCompany = apps.branch.comp_des; 
    $scope.selectedDepartment = apps.branch.dept_des;
    $scope.selectedDivision = 'ALL';
    $scope.selectedSection = 'ALL';
    
       //filter select positions...
    adminFactory.getAllPositions3().then(function(result) {
      $scope.position_list3 = result.data;


      console.log( $scope.selectedCompany, "selectedCompany");
      console.log( $scope.selectedDepartment, "selectedDepartment");
        

        $scope.position_list3 = $scope.position_list3.filter(item =>
          item.comp_name === apps.branch.comp_des 
          // &&
          // item.dept_name === apps.branch.dept_des
        ); // Populate $scope.empDetails with the specific fields based on the HTML ng-model bindings
    });
    

    $scope.empDetails = {
        emp_code: apps.comp201.emp_code, // For ng-model="empDetails.emp_code"
        emp_company: apps.comp201.emp_company, // For ng-model="empDetails.emp_company"
        emp_fname: apps.comp201.emp_fname, // For ng-model="empDetails.emp_fname"
        emp_mid: apps.comp201.emp_mid, // For ng-model="empDetails.emp_mid"
        emp_lname: apps.comp201.emp_lname, // For ng-model="empDetails.emp_lname"
        emp_suffix: apps.comp201.emp_suffix, // For ng-model="empDetails.emp_lname"
        emp_position: apps.branch.post_id, // For ng-model="empDetails.emp_position"
        post_desc: apps.branch.post_des , // For ng-model="empDetails.post_desc"
        rank: selectLvlPos(apps.comp201.position_lvl),
        position_lvl: apps.comp201.position_lvl, // For ng-model="empDetails.position_lvl"
        branch_name: apps.comp201.emp_branch, // For ng-model="empDetails.branch_name"
        proj_assigned: apps.comp201.proj_assigned || 'NO', // For ng-model="empDetails.proj_assigned"
        emp_probi: apps.comp201.emp_probi , // For ng-model="empDetails.emp_probi"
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
        rank_to: selectLvlPos(apps.comp201.position_lvl),
        position_lvl_to: apps.comp201.position_lvl, // Duplicate with position_lvl
        branch_name_to: apps.comp201.emp_branch, // Duplicate with branch_name
        proj_assigned_to: apps.comp201.proj_assigned || 'NO' , // Duplicate with proj_assigned
        proj_name_to: apps.comp201.proj_name, // Duplicate with proj_name
        emp_status_to: apps.comp201.emp_status, // Duplicate with emp_status
        dept_des_to: apps.branch.dept_des,
        div_des_to: apps.branch.div_des,
        sect_des_to: apps.branch.sect_des,
        dept_des_id_to: apps.branch.dept_des_id,
        div_des_id_to: apps.branch.div_des_id,
        sect_des_id_to: apps.branch.sect_des_id,
        emp_probi_to:'NO',

        // Emptying specific fields
        effectivity_date: new Date($scope.today()), // Empty this field
        pmes: '', // Empty this field
        cost_center_from: '', // Empty this field
        cost_center_to: '', // Empty this field
        salary_from: apps.salary.basic_pay, // Empty this field
        salary_to:'', // Empty this field

        // Approver

        dept_head_approved_by:apps.branch.recommender,
        hr_reviewed_by:apps.branch.noter,
        vp_finance_approved_by:apps.branch.approver,
        type:'CHANGE OF TITLE',
        requested_by: $scope.user_code,
        status:'0',
        remarks:'',
        employment_type:apps.comp201.emp_type,
        is_temp : '0',

    };

    console.log($scope.empDetails, "Filtered Details");
    console.log(apps, "Details");
});




$scope.showDetails = true;

}

$scope.changeTransfer = function (type, selectedId) {
  let selectedName = ''; // Store the name dynamically

  if (type == 'div') {
      // Find the division name
      angular.forEach($scope.division_list, function (comp) {
          angular.forEach(comp.divisions, function (division) {
              if (division.id == selectedId) {
                  selectedName = division.di_name;
              }
          });
      });

      // Store the selected values
      $scope.empDetails.div_des_id_to = selectedId;
      $scope.empDetails.div_des_to = selectedName;

  } else if (type == 'sect') {
      // Find the section name
      angular.forEach($scope.section_list, function (comp) {
          angular.forEach(comp.sections, function (section) {
              if (section.id == selectedId) {
                  selectedName = section.sect_name;
              }
          });
      });

      // Store the selected values
      $scope.empDetails.sect_des_id_to = selectedId;
      $scope.empDetails.sect_des_to = selectedName;

  } else if (type == 'dept') {
      // Find the department name
      angular.forEach($scope.department_list, function (comp) {
          angular.forEach(comp.departments, function (department) {
              if (department.id == selectedId) {
                  selectedName = department.d_name;
              }
          });
      });

      // Store the selected values
      $scope.empDetails.dept_des_id_to = selectedId;
      $scope.empDetails.dept_des_to = selectedName;
  } else if (type == 'post') {
    // Find the department name
    angular.forEach($scope.position_list, function (comp) {
      angular.forEach(comp.positions, function (pos) {
        if (pos.id == selectedId) {
            selectedName = pos.Post_title;
        }
    });
    });

    // Store the selected values
    $scope.empDetails.emp_position_to = selectedId;
    $scope.empDetails.post_desc_to = selectedName;
}

  // Debugging
  console.log("Selected ID:", selectedId);
  console.log("Selected Name:", selectedName);
};



$scope.changePosLvl = function(lvlCode,type) {
      
const selectedRank = $scope.position_level.find(posLvl => posLvl.level_code === lvlCode);
if (selectedRank) {
 if(type=='from'){
     $scope.empDetails.rank = selectedRank.rank.toUpperCase();
 }else{
     $scope.empDetails.rank_to = selectedRank.rank.toUpperCase();
 }
} 

}

$scope.changePosTitle = function (selectedPositionId,type) {
  
    adminFactory.getPositionTitleById(selectedPositionId).then(function(result) {
        $scope.selectedPositionData = result.data;

        if(type == 'from'){
            $scope.empDetails.dept_des =  $scope.selectedPositionData.dept_des ;
            $scope.empDetails.div_des = $scope.selectedPositionData.div_des; 
            $scope.empDetails.sect_des = $scope.selectedPositionData.sect_des; 
            $scope.empDetails.dept_des_id =  $scope.selectedPositionData.dept_id ;
            $scope.empDetails.div_des_id = $scope.selectedPositionData.div_id; 
            $scope.empDetails.sect_des_id = $scope.selectedPositionData.sect_id; 
            $scope.empDetails.post_desc = $scope.selectedPositionData.Post_title; 

        }else{
            $scope.empDetails.dept_des_to =  $scope.selectedPositionData.dept_des;
            $scope.empDetails.div_des_to = $scope.selectedPositionData.div_des; 
            $scope.empDetails.sect_des_to = $scope.selectedPositionData.sect_des ;
            $scope.empDetails.dept_des_id_to =  $scope.selectedPositionData.dept_id;
            $scope.empDetails.div_des_id_to = $scope.selectedPositionData.div_id;
            $scope.empDetails.sect_des_id_to = $scope.selectedPositionData.sect_id;
            $scope.empDetails.post_desc_to = $scope.selectedPositionData.Post_title; 
        }

      
        
    })
};




$scope.closeDetails = function(){
    $scope.showDetails = false;
}

$scope.submitForm = function() {


    // Show confirmation dialog
    bootbox.confirm({
        message: "Are you sure you want to submit the application?",
        buttons: {
            confirm: {
                label: 'Yes',
                className: 'btn-primary'
            },
            cancel: {
                label: 'No',
                className: 'btn-default'
            }
        },
        callback: function (result) {
          if($scope.empDetails.salary_to != ''){
            if (result) {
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
                    
                    // Submit the form
                    adminFactory.insertPmaForm($scope.empDetails)
                        .then(function(results) {
                            Notification.show("The application has been successfully submitted!");
                            cfpLoadingBar.complete();
                            $state.go('pma-applications');
                        })
                        .catch(function(error) {
                            Notification.show("There was an error submitting the application.");
                        });
                });
            }
          }else{
            Notification.show("Salary is Required!");
            
          }
            
        }
    }); 

}










});

app.controller('promotionFormController', function($scope, $compile, $filter, $http, $state, adminFactory, authService, cfpLoadingBar){
$scope.showDetails = false;
$scope.userID = authService.authentication.userAccount;
$scope.userName = authService.authentication.userFName + " " + authService.authentication.userLName;
displayDetails($scope.userID);
$scope.crtname;
$scope.saveOTStatus = "A";
$scope.submitOTStatus = "FA";
$scope.today = "";
//$scope.today = moment().format("YYYY-MM-DD");
$scope.gg;
$scope.rtable = authService.authentication.rtable;
$scope.rno = authService.authentication.rno;
$scope.empDetails = {}

$scope.user_code = authService.authentication.userAccount;

$scope.today = function() {
    var today = new Date();
    var dd = String(today.getDate()).padStart(2, '0');
    var mm = String(today.getMonth() + 1).padStart(2, '0'); // January is 0!
    var yyyy = today.getFullYear();

    today = yyyy + '-' + mm + '-' + dd; // Format as YYYY-MM-DD
    return today;
};


init();

function init(){
  
    adminFactory.getBranch().then(function(result) {
      $scope.branch_list = result.data;
            console.log($scope.branch_list);
    })
    adminFactory.getAllPositions().then(function(result) {
      $scope.position_list = result.data;
            console.log("positionList",$scope.position_list);
    })

    adminFactory.getCompanies().then(function(result) {
      $scope.company_list = result.data;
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
}


function displayDetails(userID){
  adminFactory.getEmployeeList(userID)
    .then(function(results){
      $scope.emp = results.data[0];
      $scope.crtname = $scope.emp.emp_fname + ' ' + $scope.emp.emp_lname;
    })
 }
$scope.date = $filter('date')(new Date(), 'shortDate');

$scope.applications = [];
$scope.otApps = [];

employeeList($scope.rtable, $scope.rno, $scope.userID);

function employeeList(table, rno, userID) {

    adminFactory.getAllPma(table, rno, userID).success(function(apps) {
        $scope.applications = apps;
      
    });
    
};

$scope.enableProject = function(){
        
  $scope.empDetails.proj_name_to = "";
 console.log("Test", $scope.empDetails.proj_name_to)
}

$scope.sort = function(keyname){
    $scope.sortKey = keyname;   //set the sortKey to the param passed
    $scope.reverse = !$scope.reverse; //if true make it false and vice versa
}

// /*$scope.currentHOur = moment().format('HH:00');*/
// $scope.currentHOur = new Date(moment().format('YYYY-MM-DD') + "T" + moment().format("HH") + ':00');
// console.log($scope.currentHOur);

$scope.empDetails = [];

adminFactory.getAllPositionsLvl().then(function(result) {
    $scope.position_level = result.data;
    console.log($scope.position_level,"position level list");
})


function selectLvlPos(lvlCode){
        
    const selectedRank = $scope.position_level.find(posLvl => posLvl.level_code === lvlCode);
    if (selectedRank) {
       return selectedRank.rank.toUpperCase();
    }    

}

$scope.openPositionModal = function(){
      $('#positionModal').modal('show');
}

$scope.selectPosition = function(item) {
  console.log("Selected Position:", item);

  $scope.changePosTitle(item.id,"to")
  $scope.empDetails.emp_position_to = item.id;

  $scope.selectedCompany = 'ALL';
  $scope.selectedDepartment = 'ALL';
  $scope.selectedDivision = 'ALL';
  $scope.selectedSection = 'ALL';
  
  $('#positionModal').modal('hide'); // Optional: close the modal after selection
};

$scope.filterByHierarchy = function(item) {
  if ($scope.selectedCompany !== 'ALL' && item.comp_name !== $scope.selectedCompany) return false;
  if ($scope.selectedDepartment !== 'ALL' && item.dept_name !== $scope.selectedDepartment) return false;
  if ($scope.selectedDivision !== 'ALL' && item.div_name !== $scope.selectedDivision) return false;
  if ($scope.selectedSection !== 'ALL' && item.sect_name !== $scope.selectedSection) return false;
  return true;
};

$scope.addEmployee = function(app){
  $scope.app = app;
  adminFactory.getEmpDetailsFromPayroll($scope.app.emp_code, "payroll_new","pma").success(function(apps) {
    
    
    $scope.pmes = apps.pmes;
    console.log($scope.apps,"apps");
    $scope.selectedCompany = apps.branch.comp_des; 
    $scope.selectedDepartment = apps.branch.dept_des;
    $scope.selectedDivision = 'ALL';
    $scope.selectedSection = 'ALL';
    
       //filter select positions...
    adminFactory.getAllPositions3().then(function(result) {
      $scope.position_list3 = result.data;


      console.log( $scope.selectedCompany, "selectedCompany");
      console.log( $scope.selectedDepartment, "selectedDepartment");
        

        $scope.position_list3 = $scope.position_list3.filter(item =>
          item.comp_name === apps.branch.comp_des &&
          item.dept_name === apps.branch.dept_des
        ); // Populate $scope.empDetails with the specific fields based on the HTML ng-model bindings
    });
    


    // Populate $scope.empDetails with the specific fields based on the HTML ng-model bindings
    $scope.empDetails = {
        emp_code: apps.comp201.emp_code, // For ng-model="empDetails.emp_code"
        emp_company: apps.comp201.emp_company, // For ng-model="empDetails.emp_company"
        emp_fname: apps.comp201.emp_fname, // For ng-model="empDetails.emp_fname"
        emp_mid: apps.comp201.emp_mid, // For ng-model="empDetails.emp_mid"
        emp_lname: apps.comp201.emp_lname, // For ng-model="empDetails.emp_lname"
        emp_suffix: apps.comp201.emp_suffix, // For ng-model="empDetails.emp_lname"
        emp_position: apps.branch.post_id, // For ng-model="empDetails.emp_position"
        post_desc: apps.branch.post_des , // For ng-model="empDetails.post_desc"
        rank: selectLvlPos(apps.comp201.position_lvl),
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
        rank_to: selectLvlPos(apps.comp201.position_lvl),
        position_lvl_to: apps.comp201.position_lvl, // Duplicate with position_lvl
        branch_name_to: apps.comp201.emp_branch, // Duplicate with branch_name
        proj_assigned_to: apps.comp201.proj_assigned || 'NO' , // Duplicate with proj_assigned
        proj_name_to: apps.comp201.proj_name, // Duplicate with proj_name
        emp_status_to: apps.comp201.emp_status, // Duplicate with emp_status
        dept_des_to: apps.branch.dept_des,
        div_des_to: apps.branch.div_des,
        sect_des_to: apps.branch.sect_des,
        dept_des_id_to: apps.branch.dept_des_id,
        div_des_id_to: apps.branch.div_des_id,
        sect_des_id_to: apps.branch.sect_des_id,
        emp_probi_to:'NO',

        // Emptying specific fields
        effectivity_date: new Date($scope.today()), // Empty this field
        pmes: '', // Empty this field
        cost_center_from: '', // Empty this field
        cost_center_to: '', // Empty this field
        salary_from: apps.salary.basic_pay, // Empty this field
        salary_to: '', // Empty this field

        // Approver

        dept_head_approved_by:apps.branch.recommender,
        hr_reviewed_by:apps.branch.noter,
        vp_finance_approved_by:apps.branch.approver,
        type:'PROMOTION',
        requested_by: $scope.user_code,
        status:'0',
        remarks:'',
        employment_type:apps.comp201.emp_type,
        is_temp : '0',

    };

    console.log($scope.empDetails, "Filtered Details");
    console.log(apps, "Details");
});




$scope.showDetails = true;

}

$scope.changeTransfer = function (type, selectedId) {
  let selectedName = ''; // Store the name dynamically

  if (type == 'div') {
      // Find the division name
      angular.forEach($scope.division_list, function (comp) {
          angular.forEach(comp.divisions, function (division) {
              if (division.id == selectedId) {
                  selectedName = division.di_name;
              }
          });
      });

      // Store the selected values
      $scope.empDetails.div_des_id_to = selectedId;
      $scope.empDetails.div_des_to = selectedName;

  } else if (type == 'sect') {
      // Find the section name
      angular.forEach($scope.section_list, function (comp) {
          angular.forEach(comp.sections, function (section) {
              if (section.id == selectedId) {
                  selectedName = section.sect_name;
              }
          });
      });

      // Store the selected values
      $scope.empDetails.sect_des_id_to = selectedId;
      $scope.empDetails.sect_des_to = selectedName;

  } else if (type == 'dept') {
      // Find the department name
      angular.forEach($scope.department_list, function (comp) {
          angular.forEach(comp.departments, function (department) {
              if (department.id == selectedId) {
                  selectedName = department.d_name;
              }
          });
      });

      // Store the selected values
      $scope.empDetails.dept_des_id_to = selectedId;
      $scope.empDetails.dept_des_to = selectedName;
  } else if (type == 'post') {
    // Find the department name
    angular.forEach($scope.position_list, function (comp) {
      angular.forEach(comp.positions, function (pos) {
        if (pos.id == selectedId) {
            selectedName = pos.Post_title;
        }
    });
    });

    // Store the selected values
    $scope.empDetails.emp_position_to = selectedId;
    $scope.empDetails.post_desc_to = selectedName;
}

  // Debugging
  console.log("Selected ID:", selectedId);
  console.log("Selected Name:", selectedName);
};



$scope.changePosLvl = function(lvlCode,type) {
      
const selectedRank = $scope.position_level.find(posLvl => posLvl.level_code === lvlCode);
if (selectedRank) {
 if(type=='from'){
     $scope.empDetails.rank = selectedRank.rank.toUpperCase();
 }else{
     $scope.empDetails.rank_to = selectedRank.rank.toUpperCase();
 }
} 

}

$scope.changePosTitle = function (selectedPositionId,type) {
  
    adminFactory.getPositionTitleById(selectedPositionId).then(function(result) {
        $scope.selectedPositionData = result.data;

        if(type == 'from'){
            $scope.empDetails.dept_des =  $scope.selectedPositionData.dept_des ;
            $scope.empDetails.div_des = $scope.selectedPositionData.div_des; 
            $scope.empDetails.sect_des = $scope.selectedPositionData.sect_des; 
            $scope.empDetails.dept_des_id =  $scope.selectedPositionData.dept_id ;
            $scope.empDetails.div_des_id = $scope.selectedPositionData.div_id; 
            $scope.empDetails.sect_des_id = $scope.selectedPositionData.sect_id; 
            $scope.empDetails.post_desc = $scope.selectedPositionData.Post_title; 

        }else{
            $scope.empDetails.dept_des_to =  $scope.selectedPositionData.dept_des;
            $scope.empDetails.div_des_to = $scope.selectedPositionData.div_des; 
            $scope.empDetails.sect_des_to = $scope.selectedPositionData.sect_des ;
            $scope.empDetails.dept_des_id_to =  $scope.selectedPositionData.dept_id;
            $scope.empDetails.div_des_id_to = $scope.selectedPositionData.div_id;
            $scope.empDetails.sect_des_id_to = $scope.selectedPositionData.sect_id;
            $scope.empDetails.post_desc_to = $scope.selectedPositionData.Post_title; 
        }

      
        
    })
};




$scope.closeDetails = function(){
    $scope.showDetails = false;
}

$scope.submitForm = function() {


    // Show confirmation dialog
    bootbox.confirm({
        message: "Are you sure you want to submit the application?",
        buttons: {
            confirm: {
                label: 'Yes',
                className: 'btn-primary'
            },
            cancel: {
                label: 'No',
                className: 'btn-default'
            }
        },
        callback: function (result) {

          if($scope.empDetails.salary_to != ''){
            if (result) {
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
                  
                  // Submit the form
                  adminFactory.insertPmaForm($scope.empDetails)
                      .then(function(results) {
                          Notification.show("The application has been successfully submitted!");
                          cfpLoadingBar.complete();
                          $state.go('pma-applications');
                      })
                      .catch(function(error) {
                          Notification.show("There was an error submitting the application.");
                      });
              });
          }
          }else{
            Notification.show("Salary is Required!");
          }
            
            
        }
    }); 

}










});
app.controller('promotionProbiFormController', function($scope, $compile, $filter, $http, $state, adminFactory, authService, cfpLoadingBar){
$scope.showDetails = false;
$scope.userID = authService.authentication.userAccount;
$scope.userName = authService.authentication.userFName + " " + authService.authentication.userLName;
displayDetails($scope.userID);
$scope.crtname;
$scope.saveOTStatus = "A";
$scope.submitOTStatus = "FA";
$scope.today = "";
//$scope.today = moment().format("YYYY-MM-DD");
$scope.gg;
$scope.rtable = authService.authentication.rtable;
$scope.rno = authService.authentication.rno;
$scope.empDetails = {}

$scope.user_code = authService.authentication.userAccount;

$scope.today = function() {
    var today = new Date();
    var dd = String(today.getDate()).padStart(2, '0');
    var mm = String(today.getMonth() + 1).padStart(2, '0'); // January is 0!
    var yyyy = today.getFullYear();

    today = yyyy + '-' + mm + '-' + dd; // Format as YYYY-MM-DD
    return today;
};


init();

function init(){
  
    adminFactory.getBranch().then(function(result) {
      $scope.branch_list = result.data;
            console.log($scope.branch_list);
    })
    adminFactory.getAllPositions().then(function(result) {
      $scope.position_list = result.data;
            console.log("positionList",$scope.position_list);
    })

    adminFactory.getCompanies().then(function(result) {
      $scope.company_list = result.data;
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

}
function displayDetails(userID){
  adminFactory.getEmployeeList(userID)
    .then(function(results){
      $scope.emp = results.data[0];
      $scope.crtname = $scope.emp.emp_fname + ' ' + $scope.emp.emp_lname;
    })
 }
$scope.date = $filter('date')(new Date(), 'shortDate');

$scope.applications = [];
$scope.otApps = [];

employeeList($scope.rtable, $scope.rno, $scope.userID);

function employeeList(table, rno, userID) {

    adminFactory.getAllPma(table, rno, userID).success(function(apps) {
        $scope.applications = apps;
      
    });
    
};

$scope.enableProject = function(){
        
  $scope.empDetails.proj_name_to = "";
 console.log("Test", $scope.empDetails.proj_name_to)
}

$scope.sort = function(keyname){
    $scope.sortKey = keyname;   //set the sortKey to the param passed
    $scope.reverse = !$scope.reverse; //if true make it false and vice versa
}

// /*$scope.currentHOur = moment().format('HH:00');*/
// $scope.currentHOur = new Date(moment().format('YYYY-MM-DD') + "T" + moment().format("HH") + ':00');
// console.log($scope.currentHOur);

$scope.empDetails = [];

adminFactory.getAllPositionsLvl().then(function(result) {
    $scope.position_level = result.data;
    console.log($scope.position_level,"position level list");
})


function selectLvlPos(lvlCode){
        
    const selectedRank = $scope.position_level.find(posLvl => posLvl.level_code === lvlCode);
    if (selectedRank) {
       return selectedRank.rank.toUpperCase();
    }    

}



$scope.openPositionModal = function(){
      $('#positionModal').modal('show');
}

$scope.selectPosition = function(item) {
  console.log("Selected Position:", item);

  $scope.changePosTitle(item.id,"to")
  $scope.empDetails.emp_position_to = item.id;

  $scope.selectedCompany = 'ALL';
  $scope.selectedDepartment = 'ALL';
  $scope.selectedDivision = 'ALL';
  $scope.selectedSection = 'ALL';
  
  $('#positionModal').modal('hide'); // Optional: close the modal after selection
};

$scope.filterByHierarchy = function(item) {
  if ($scope.selectedCompany !== 'ALL' && item.comp_name !== $scope.selectedCompany) return false;
  if ($scope.selectedDepartment !== 'ALL' && item.dept_name !== $scope.selectedDepartment) return false;
  if ($scope.selectedDivision !== 'ALL' && item.div_name !== $scope.selectedDivision) return false;
  if ($scope.selectedSection !== 'ALL' && item.sect_name !== $scope.selectedSection) return false;
  return true;
};


$scope.addEmployee = function(app){
  $scope.app = app;
  adminFactory.getEmpDetailsFromPayroll($scope.app.emp_code, "payroll_new","pma").success(function(apps) {
    
    
    $scope.pmes = apps.pmes;
    console.log($scope.apps,"apps");
    $scope.selectedCompany = apps.branch.comp_des; 
    $scope.selectedDepartment = apps.branch.dept_des;
    $scope.selectedDivision = 'ALL';
    $scope.selectedSection = 'ALL';
    
       //filter select positions...
    adminFactory.getAllPositions3().then(function(result) {
      $scope.position_list3 = result.data;


      console.log( $scope.selectedCompany, "selectedCompany");
      console.log( $scope.selectedDepartment, "selectedDepartment");
        

        $scope.position_list3 = $scope.position_list3.filter(item =>
          item.comp_name === apps.branch.comp_des &&
          item.dept_name === apps.branch.dept_des
        ); // Populate $scope.empDetails with the specific fields based on the HTML ng-model bindings
    });
    


    // Populate $scope.empDetails with the specific fields based on the HTML ng-model bindings
    $scope.empDetails = {
        emp_code: apps.comp201.emp_code, // For ng-model="empDetails.emp_code"
        emp_company: apps.comp201.emp_company, // For ng-model="empDetails.emp_company"
        emp_fname: apps.comp201.emp_fname, // For ng-model="empDetails.emp_fname"
        emp_mid: apps.comp201.emp_mid, // For ng-model="empDetails.emp_mid"
        emp_lname: apps.comp201.emp_lname, // For ng-model="empDetails.emp_lname"
        emp_suffix: apps.comp201.emp_suffix, // For ng-model="empDetails.emp_lname"
        emp_position: apps.branch.post_id, // For ng-model="empDetails.emp_position"
        post_desc: apps.branch.post_des , // For ng-model="empDetails.post_desc"
        rank: selectLvlPos(apps.comp201.position_lvl),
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
        rank_to: selectLvlPos(apps.comp201.position_lvl),
        position_lvl_to: apps.comp201.position_lvl, // Duplicate with position_lvl
        branch_name_to: apps.comp201.emp_branch, // Duplicate with branch_name
        proj_assigned_to: apps.comp201.proj_assigned || 'NO' , // Duplicate with proj_assigned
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
        effectivity_date: new Date($scope.today()), // Empty this field
        pmes: '', // Empty this field
        cost_center_from: '', // Empty this field
        cost_center_to: '', // Empty this field
        salary_from: apps.salary.basic_pay, // Empty this field
        salary_to: apps.salary.basic_pay, // Empty this field

        // Approver

        dept_head_approved_by:apps.branch.recommender,
        hr_reviewed_by:apps.branch.noter,
        vp_finance_approved_by:apps.branch.approver,
        type:'PROMOTION',
        requested_by: $scope.user_code,
        status:'0',
        remarks:'',
        employment_type:apps.comp201.emp_type,
        is_temp : '1',

    };

    console.log($scope.empDetails, "Filtered Details");
    console.log(apps, "Details");
});




$scope.showDetails = true;

}

$scope.changeTransfer = function (type, selectedId) {
  let selectedName = ''; // Store the name dynamically

  if (type == 'div') {
      // Find the division name
      angular.forEach($scope.division_list, function (comp) {
          angular.forEach(comp.divisions, function (division) {
              if (division.id == selectedId) {
                  selectedName = division.di_name;
              }
          });
      });

      // Store the selected values
      $scope.empDetails.div_des_id_to = selectedId;
      $scope.empDetails.div_des_to = selectedName;

  } else if (type == 'sect') {
      // Find the section name
      angular.forEach($scope.section_list, function (comp) {
          angular.forEach(comp.sections, function (section) {
              if (section.id == selectedId) {
                  selectedName = section.sect_name;
              }
          });
      });

      // Store the selected values
      $scope.empDetails.sect_des_id_to = selectedId;
      $scope.empDetails.sect_des_to = selectedName;

  } else if (type == 'dept') {
      // Find the department name
      angular.forEach($scope.department_list, function (comp) {
          angular.forEach(comp.departments, function (department) {
              if (department.id == selectedId) {
                  selectedName = department.d_name;
              }
          });
      });

      // Store the selected values
      $scope.empDetails.dept_des_id_to = selectedId;
      $scope.empDetails.dept_des_to = selectedName;
  } else if (type == 'post') {
    // Find the department name
    angular.forEach($scope.position_list, function (comp) {
      angular.forEach(comp.positions, function (pos) {
        if (pos.id == selectedId) {
            selectedName = pos.Post_title;
        }
    });
    });

    // Store the selected values
    $scope.empDetails.emp_position_to = selectedId;
    $scope.empDetails.post_desc_to = selectedName;
}

  // Debugging
  console.log("Selected ID:", selectedId);
  console.log("Selected Name:", selectedName);
};



$scope.changePosLvl = function(lvlCode,type) {
      
const selectedRank = $scope.position_level.find(posLvl => posLvl.level_code === lvlCode);
if (selectedRank) {
 if(type=='from'){
     $scope.empDetails.rank = selectedRank.rank.toUpperCase();
 }else{
     $scope.empDetails.rank_to = selectedRank.rank.toUpperCase();
 }
} 

}

$scope.changePosTitle = function (selectedPositionId,type) {
  
    adminFactory.getPositionTitleById(selectedPositionId).then(function(result) {
        $scope.selectedPositionData = result.data;

        if(type == 'from'){
            $scope.empDetails.dept_des =  $scope.selectedPositionData.dept_des ;
            $scope.empDetails.div_des = $scope.selectedPositionData.div_des; 
            $scope.empDetails.sect_des = $scope.selectedPositionData.sect_des; 
            $scope.empDetails.dept_des_id =  $scope.selectedPositionData.dept_id ;
            $scope.empDetails.div_des_id = $scope.selectedPositionData.div_id; 
            $scope.empDetails.sect_des_id = $scope.selectedPositionData.sect_id; 
            $scope.empDetails.post_desc = $scope.selectedPositionData.Post_title; 

        }else{
            $scope.empDetails.dept_des_to =  $scope.selectedPositionData.dept_des;
            $scope.empDetails.div_des_to = $scope.selectedPositionData.div_des; 
            $scope.empDetails.sect_des_to = $scope.selectedPositionData.sect_des ;
            $scope.empDetails.dept_des_id_to =  $scope.selectedPositionData.dept_id;
            $scope.empDetails.div_des_id_to = $scope.selectedPositionData.div_id;
            $scope.empDetails.sect_des_id_to = $scope.selectedPositionData.sect_id;
            $scope.empDetails.post_desc_to = $scope.selectedPositionData.Post_title; 
        }

      
        
    })
};




$scope.closeDetails = function(){
    $scope.showDetails = false;
}

$scope.submitForm = function() {


    // Show confirmation dialog
    bootbox.confirm({
        message: "Are you sure you want to submit the application?",
        buttons: {
            confirm: {
                label: 'Yes',
                className: 'btn-primary'
            },
            cancel: {
                label: 'No',
                className: 'btn-default'
            }
        },
        callback: function (result) {
            if (result) {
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
                    
                    // Submit the form
                    adminFactory.insertPmaForm($scope.empDetails)
                        .then(function(results) {
                            Notification.show("The application has been successfully submitted!");
                            cfpLoadingBar.complete();
                            $state.go('pma-applications');
                        })
                        .catch(function(error) {
                            Notification.show("There was an error submitting the application.");
                        });
                });
            }
            
        }
    }); 

}










});

app.controller('reclassificationFormController', function($scope, $compile, $filter, $http, $state, adminFactory, authService, cfpLoadingBar){
$scope.showDetails = false;
$scope.userID = authService.authentication.userAccount;
$scope.userName = authService.authentication.userFName + " " + authService.authentication.userLName;
displayDetails($scope.userID);
$scope.crtname;
$scope.saveOTStatus = "A";
$scope.submitOTStatus = "FA";
$scope.today = "";
//$scope.today = moment().format("YYYY-MM-DD");
$scope.gg;
$scope.rtable = authService.authentication.rtable;
$scope.rno = authService.authentication.rno;
$scope.empDetails = {}

$scope.user_code = authService.authentication.userAccount;

$scope.today = function() {
    var today = new Date();
    var dd = String(today.getDate()).padStart(2, '0');
    var mm = String(today.getMonth() + 1).padStart(2, '0'); // January is 0!
    var yyyy = today.getFullYear();

    today = yyyy + '-' + mm + '-' + dd; // Format as YYYY-MM-DD
    return today;
};


init();

function init(){
  
    adminFactory.getBranch().then(function(result) {
      $scope.branch_list = result.data;
            console.log($scope.branch_list);
    })
    adminFactory.getAllPositions().then(function(result) {
      $scope.position_list = result.data;
            console.log("positionList",$scope.position_list);
    })

    adminFactory.getCompanies().then(function(result) {
      $scope.company_list = result.data;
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

}
function displayDetails(userID){
  adminFactory.getEmployeeList(userID)
    .then(function(results){
      $scope.emp = results.data[0];
      $scope.crtname = $scope.emp.emp_fname + ' ' + $scope.emp.emp_lname;
    })
 }
$scope.date = $filter('date')(new Date(), 'shortDate');

$scope.applications = [];
$scope.otApps = [];

employeeList($scope.rtable, $scope.rno, $scope.userID);

function employeeList(table, rno, userID) {

    adminFactory.getAllPma(table, rno, userID).success(function(apps) {
        $scope.applications = apps;
      
    });
    
};

$scope.enableProject = function(){
        
  $scope.empDetails.proj_name_to = "";
 console.log("Test", $scope.empDetails.proj_name_to)
}

$scope.sort = function(keyname){
    $scope.sortKey = keyname;   //set the sortKey to the param passed
    $scope.reverse = !$scope.reverse; //if true make it false and vice versa
}

// /*$scope.currentHOur = moment().format('HH:00');*/
// $scope.currentHOur = new Date(moment().format('YYYY-MM-DD') + "T" + moment().format("HH") + ':00');
// console.log($scope.currentHOur);

$scope.empDetails = [];

adminFactory.getAllPositionsLvl().then(function(result) {
    $scope.position_level = result.data;
    console.log($scope.position_level,"position level list");
})


function selectLvlPos(lvlCode){
        
    const selectedRank = $scope.position_level.find(posLvl => posLvl.level_code === lvlCode);
    if (selectedRank) {
       return selectedRank.rank.toUpperCase();
    }    

}


$scope.openPositionModal = function(){
      $('#positionModal').modal('show');
}

$scope.selectPosition = function(item) {
  console.log("Selected Position:", item);

  $scope.changePosTitle(item.id,"to")
  $scope.empDetails.emp_position_to = item.id;

  $scope.selectedCompany = 'ALL';
  $scope.selectedDepartment = 'ALL';
  $scope.selectedDivision = 'ALL';
  $scope.selectedSection = 'ALL';
  
  $('#positionModal').modal('hide'); // Optional: close the modal after selection
};

$scope.filterByHierarchy = function(item) {
  if ($scope.selectedCompany !== 'ALL' && item.comp_name !== $scope.selectedCompany) return false;
  if ($scope.selectedDepartment !== 'ALL' && item.dept_name !== $scope.selectedDepartment) return false;
  if ($scope.selectedDivision !== 'ALL' && item.div_name !== $scope.selectedDivision) return false;
  if ($scope.selectedSection !== 'ALL' && item.sect_name !== $scope.selectedSection) return false;
  return true;
};

$scope.addEmployee = function(app){
  $scope.app = app;
  adminFactory.getEmpDetailsFromPayroll($scope.app.emp_code, "payroll_new","pma").success(function(apps) {
    
    $scope.pmes = apps.pmes;

    console.log($scope.apps,"apps");

    $scope.selectedCompany = apps.branch.comp_des; 
    $scope.selectedDepartment = apps.branch.dept_des;
    $scope.selectedDivision = 'ALL';
    $scope.selectedSection = 'ALL';
    
       //filter select positions...
    adminFactory.getAllPositions3().then(function(result) {
      $scope.position_list3 = result.data;


      console.log( $scope.selectedCompany, "selectedCompany");
      console.log( $scope.selectedDepartment, "selectedDepartment");
        

        $scope.position_list3 = $scope.position_list3.filter(item =>
          item.comp_name === apps.branch.comp_des &&
          item.dept_name === apps.branch.dept_des
        ); // Populate $scope.empDetails with the specific fields based on the HTML ng-model bindings
    });


    // Populate $scope.empDetails with the specific fields based on the HTML ng-model bindings
    $scope.empDetails = {
        emp_code: apps.comp201.emp_code, // For ng-model="empDetails.emp_code"
        emp_company: apps.comp201.emp_company, // For ng-model="empDetails.emp_company"
        emp_fname: apps.comp201.emp_fname, // For ng-model="empDetails.emp_fname"
        emp_mid: apps.comp201.emp_mid, // For ng-model="empDetails.emp_mid"
        emp_lname: apps.comp201.emp_lname, // For ng-model="empDetails.emp_lname"
        emp_suffix: apps.comp201.emp_suffix, // For ng-model="empDetails.emp_lname"
        emp_position: apps.branch.post_id, // For ng-model="empDetails.emp_position"
        post_desc: apps.branch.post_des , // For ng-model="empDetails.post_desc"
        rank: selectLvlPos(apps.comp201.position_lvl),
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
        rank_to: selectLvlPos(apps.comp201.position_lvl),
        position_lvl_to: apps.comp201.position_lvl, // Duplicate with position_lvl
        branch_name_to: apps.comp201.emp_branch, // Duplicate with branch_name
        proj_assigned_to: apps.comp201.proj_assigned || 'NO' , // Duplicate with proj_assigned
        proj_name_to: apps.comp201.proj_name, // Duplicate with proj_name
        emp_status_to: apps.comp201.emp_status, // Duplicate with emp_status
        dept_des_to: apps.branch.dept_des,
        div_des_to: apps.branch.div_des,
        sect_des_to: apps.branch.sect_des,
        dept_des_id_to: apps.branch.dept_des_id,
        div_des_id_to: apps.branch.div_des_id,
        sect_des_id_to: apps.branch.sect_des_id,
        emp_probi_to:'NO',

        // Emptying specific fields
        effectivity_date: new Date($scope.today()), // Empty this field
        pmes: '', // Empty this field
        cost_center_from: '', // Empty this field
        cost_center_to: '', // Empty this field
        salary_from: apps.salary.basic_pay, // Empty this field
        salary_to: apps.salary.basic_pay, // Empty this field

        // Approver

        dept_head_approved_by:apps.branch.recommender,
        hr_reviewed_by:apps.branch.noter,
        vp_finance_approved_by:apps.branch.approver,
        type:'RECLASSIFICATION',
        requested_by: $scope.user_code,
        status:'0',
        remarks:'',
        employment_type:apps.comp201.emp_type,
        is_temp : '0',

    };

    console.log($scope.empDetails, "Filtered Details");
    console.log(apps, "Details");
});




$scope.showDetails = true;

}

$scope.changeTransfer = function (type, selectedId) {
  let selectedName = ''; // Store the name dynamically

  if (type == 'div') {
      // Find the division name
      angular.forEach($scope.division_list, function (comp) {
          angular.forEach(comp.divisions, function (division) {
              if (division.id == selectedId) {
                  selectedName = division.di_name;
              }
          });
      });

      // Store the selected values
      $scope.empDetails.div_des_id_to = selectedId;
      $scope.empDetails.div_des_to = selectedName;

  } else if (type == 'sect') {
      // Find the section name
      angular.forEach($scope.section_list, function (comp) {
          angular.forEach(comp.sections, function (section) {
              if (section.id == selectedId) {
                  selectedName = section.sect_name;
              }
          });
      });

      // Store the selected values
      $scope.empDetails.sect_des_id_to = selectedId;
      $scope.empDetails.sect_des_to = selectedName;

  } else if (type == 'dept') {
      // Find the department name
      angular.forEach($scope.department_list, function (comp) {
          angular.forEach(comp.departments, function (department) {
              if (department.id == selectedId) {
                  selectedName = department.d_name;
              }
          });
      });

      // Store the selected values
      $scope.empDetails.dept_des_id_to = selectedId;
      $scope.empDetails.dept_des_to = selectedName;
  } else if (type == 'post') {
    // Find the department name
    angular.forEach($scope.position_list, function (comp) {
      angular.forEach(comp.positions, function (pos) {
        if (pos.id == selectedId) {
            selectedName = pos.Post_title;
        }
    });
    });

    // Store the selected values
    $scope.empDetails.emp_position_to = selectedId;
    $scope.empDetails.post_desc_to = selectedName;
}

  // Debugging
  console.log("Selected ID:", selectedId);
  console.log("Selected Name:", selectedName);
};



$scope.changePosLvl = function(lvlCode,type) {
      
const selectedRank = $scope.position_level.find(posLvl => posLvl.level_code === lvlCode);
if (selectedRank) {
 if(type=='from'){
     $scope.empDetails.rank = selectedRank.rank.toUpperCase();
 }else{
     $scope.empDetails.rank_to = selectedRank.rank.toUpperCase();
 }
} 

}

$scope.changePosTitle = function (selectedPositionId,type) {
  
    adminFactory.getPositionTitleById(selectedPositionId).then(function(result) {
        $scope.selectedPositionData = result.data;

        if(type == 'from'){
            $scope.empDetails.dept_des =  $scope.selectedPositionData.dept_des ;
            $scope.empDetails.div_des = $scope.selectedPositionData.div_des; 
            $scope.empDetails.sect_des = $scope.selectedPositionData.sect_des; 
            $scope.empDetails.dept_des_id =  $scope.selectedPositionData.dept_id ;
            $scope.empDetails.div_des_id = $scope.selectedPositionData.div_id; 
            $scope.empDetails.sect_des_id = $scope.selectedPositionData.sect_id; 
            $scope.empDetails.post_desc = $scope.selectedPositionData.Post_title; 

        }else{
            $scope.empDetails.dept_des_to =  $scope.selectedPositionData.dept_des;
            $scope.empDetails.div_des_to = $scope.selectedPositionData.div_des; 
            $scope.empDetails.sect_des_to = $scope.selectedPositionData.sect_des ;
            $scope.empDetails.dept_des_id_to =  $scope.selectedPositionData.dept_id;
            $scope.empDetails.div_des_id_to = $scope.selectedPositionData.div_id;
            $scope.empDetails.sect_des_id_to = $scope.selectedPositionData.sect_id;
            $scope.empDetails.post_desc_to = $scope.selectedPositionData.Post_title; 
        }

      
        
    })
};




$scope.closeDetails = function(){
    $scope.showDetails = false;
}

$scope.submitForm = function() {


    // Show confirmation dialog
    bootbox.confirm({
        message: "Are you sure you want to submit the application?",
        buttons: {
            confirm: {
                label: 'Yes',
                className: 'btn-primary'
            },
            cancel: {
                label: 'No',
                className: 'btn-default'
            }
        },
        callback: function (result) {
            if (result) {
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
                    
                    // Submit the form
                    adminFactory.insertPmaForm($scope.empDetails)
                        .then(function(results) {
                            Notification.show("The application has been successfully submitted!");
                            cfpLoadingBar.complete();
                            $state.go('pma-applications');
                        })
                        .catch(function(error) {
                            Notification.show("There was an error submitting the application.");
                        });
                });
            }
            
        }
    }); 

}










});

app.controller('salaryAdjustmentFormController', function($scope, $compile, $filter, $http, $state, adminFactory, authService, cfpLoadingBar){
$scope.showDetails = false;
$scope.userID = authService.authentication.userAccount;
$scope.userName = authService.authentication.userFName + " " + authService.authentication.userLName;
displayDetails($scope.userID);
$scope.crtname;
$scope.saveOTStatus = "A";
$scope.submitOTStatus = "FA";
$scope.today = "";
//$scope.today = moment().format("YYYY-MM-DD");
$scope.gg;
$scope.rtable = authService.authentication.rtable;
$scope.rno = authService.authentication.rno;



$scope.user_code = authService.authentication.userAccount;

$scope.today = function() {
    var today = new Date();
    var dd = String(today.getDate()).padStart(2, '0');
    var mm = String(today.getMonth() + 1).padStart(2, '0'); // January is 0!
    var yyyy = today.getFullYear();

    today = yyyy + '-' + mm + '-' + dd; // Format as YYYY-MM-DD
    return today;
};


init();

function init(){
    adminFactory.getBranch().then(function(result) {
  $scope.branch_list = result.data;
        console.log($scope.branch_list);
})
    adminFactory.getAllPositions().then(function(result) {
  $scope.position_list = result.data;
        console.log("positionList",$scope.position_list);
})
}
function displayDetails(userID){
  adminFactory.getEmployeeList(userID)
    .then(function(results){
      $scope.emp = results.data[0];
      $scope.crtname = $scope.emp.emp_fname + ' ' + $scope.emp.emp_lname;
    })
 }

$scope.date = $filter('date')(new Date(), 'shortDate');

$scope.applications = [];
$scope.otApps = [];

employeeList($scope.rtable, $scope.rno, $scope.userID);

function employeeList(table, rno, userID) {

 adminFactory.getAllPma2(table, rno, userID, '').success(function(apps) {
    $scope.applications = apps;
});
    
};



$scope.sort = function(keyname){
    $scope.sortKey = keyname;   //set the sortKey to the param passed
    $scope.reverse = !$scope.reverse; //if true make it false and vice versa
}

// /*$scope.currentHOur = moment().format('HH:00');*/
// $scope.currentHOur = new Date(moment().format('YYYY-MM-DD') + "T" + moment().format("HH") + ':00');
// console.log($scope.currentHOur);

$scope.empDetails = [];

adminFactory.getAllPositionsLvl().then(function(result) {
    $scope.position_level = result.data;
    console.log($scope.position_level,"position level list");
})


function selectLvlPos(lvlCode){
        
    const selectedRank = $scope.position_level.find(posLvl => posLvl.level_code === lvlCode);
    if (selectedRank) {
       return selectedRank.rank.toUpperCase();
    }    

}

$scope.addEmployee = function(app){
  $scope.app = app;
  adminFactory.getEmpDetailsFromPayroll($scope.app.emp_code, "payroll_new","pma").success(function(apps) {

    $scope.pmes = apps.pmes;
    console.log($scope.apps,"apps");
    $scope.selectedCompany = apps.branch.comp_des; 
    $scope.selectedDepartment = apps.branch.dept_des;
    $scope.selectedDivision = 'ALL';
    $scope.selectedSection = 'ALL';
    
    //filter select positions...
    adminFactory.getAllPositions3().then(function(result) {
      $scope.position_list3 = result.data;


      console.log( $scope.selectedCompany, "selectedCompany");
      console.log( $scope.selectedDepartment, "selectedDepartment");
        

        $scope.position_list3 = $scope.position_list3.filter(item =>
          item.comp_name === apps.branch.comp_des &&
          item.dept_name === apps.branch.dept_des
        ); // Populate $scope.empDetails with the specific fields based on the HTML ng-model bindings
    });
    
    // adminFactory.getAllPositions3().then(function(result) {
    //   $scope.position_list3 = result.data;
    //   if($scope.rno != '64'){
    //     $scope.position_list3 = $scope.position_list3.filter(item =>
    //       item.comp_name === apps.comp201.emp_company &&
    //       item.dept_id === apps.branch.dept_des_id
    //     ); // Populate $scope.empDetails with the specific fields based on the HTML ng-model bindings
      
    //   }
      
    // });

    // Populate $scope.empDetails with the specific fields based on the HTML ng-model bindings
    $scope.empDetails = {
        form_num : $scope.formNum,
        form_ref : $scope.formRef,
        emp_code: apps.comp201.emp_code, // For ng-model="empDetails.emp_code"
        emp_company: apps.comp201.emp_company, // For ng-model="empDetails.emp_company"
        emp_fname: apps.comp201.emp_fname, // For ng-model="empDetails.emp_fname"
        emp_mid: apps.comp201.emp_mid, // For ng-model="empDetails.emp_mid"
        emp_lname: apps.comp201.emp_lname, // For ng-model="empDetails.emp_lname"
        emp_suffix: apps.comp201.emp_suffix, // For ng-model="empDetails.emp_lname"
        emp_position: apps.branch.post_id, // For ng-model="empDetails.emp_position"
        emp_position_des: apps.branch.post_id,
        post_desc: apps.branch.post_des , // For ng-model="empDetails.post_desc"
        rank: selectLvlPos(apps.comp201.position_lvl),
        position_lvl: apps.comp201.position_lvl, // For ng-model="empDetails.position_lvl"
        branch_name: apps.comp201.emp_branch, // For ng-model="empDetails.branch_name"
        proj_assigned: apps.comp201.proj_assigned || 'NO', // For ng-model="empDetails.proj_assigned"
        emp_probi: apps.comp201.emp_probi, // For ng-model="empDetails.emp_probi"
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
        post_desc_to: apps.branch.post_des, // Duplicate with post_desc
        rank_to: selectLvlPos(apps.comp201.position_lvl),
        position_lvl_to: apps.comp201.position_lvl, // Duplicate with position_lvl
        branch_name_to: apps.comp201.emp_branch, // Duplicate with branch_name
        proj_assigned_to: apps.comp201.proj_assigned || 'NO', // Duplicate with proj_assigned
        proj_name_to: apps.comp201.proj_name, // Duplicate with proj_name
        emp_status_to: apps.comp201.emp_status, // Duplicate with emp_status
        dept_des_to: apps.branch.dept_des,
        div_des_to: apps.branch.div_des,
        sect_des_to: apps.branch.sect_des,
        dept_des_id_to: apps.branch.dept_des_id,
        div_des_id_to: apps.branch.div_des_id,
        sect_des_id_to: apps.branch.sect_des_id,
        emp_probi_to:apps.comp201.emp_probi,

        // Emptying specific fields
        effectivity_date: new Date($scope.today()), // Empty this field
        pmes: '', // Empty this field
        cost_center_from: '', // Empty this field
        cost_center_to: '', // Empty this field
        salary_from: apps.salary.basic_pay, // Empty this field
        salary_to: '', // Empty this field

        // Approver

        dept_head_approved_by:apps.branch.recommender,
        hr_reviewed_by:apps.branch.noter,
        vp_finance_approved_by:apps.branch.approver,
        type:'SALARY ADJUSTMENT',
        requested_by: $scope.user_code,
        status:'0',
        remarks:'',
        employment_type:apps.comp201.emp_type,
        is_temp : '0',
    };

    console.log($scope.empDetails, "Filtered Details");
    console.log(apps, "Details");
});




$scope.showDetails = true;

}




$scope.changePosLvl = function(lvlCode,type) {
    
   const selectedRank = $scope.position_level.find(posLvl => posLvl.level_code === lvlCode);
   if (selectedRank) {
    if(type=='from'){
        $scope.empDetails.rank = selectedRank.rank.toUpperCase();
    }else{
        $scope.empDetails.rank_to = selectedRank.rank.toUpperCase();
    }
   } 

}

$scope.changePosTitle = function (selectedPositionId,type) {
  
    adminFactory.getPositionTitleById(selectedPositionId).then(function(result) {
        $scope.selectedPositionData = result.data;

        if(type == 'from'){
            $scope.empDetails.dept_des =  $scope.selectedPositionData.dept_des ;
            $scope.empDetails.div_des = $scope.selectedPositionData.div_des; 
            $scope.empDetails.sect_des = $scope.selectedPositionData.sect_des; 
            $scope.empDetails.dept_des_id =  $scope.selectedPositionData.dept_id ;
            $scope.empDetails.div_des_id = $scope.selectedPositionData.div_id; 
            $scope.empDetails.sect_des_id = $scope.selectedPositionData.sect_id; 
            $scope.empDetails.post_desc = $scope.selectedPositionData.Post_title; 

        }else{
            $scope.empDetails.dept_des_to =  $scope.selectedPositionData.dept_des;
            $scope.empDetails.div_des_to = $scope.selectedPositionData.div_des; 
            $scope.empDetails.sect_des_to = $scope.selectedPositionData.sect_des ;
            $scope.empDetails.dept_des_id_to =  $scope.selectedPositionData.dept_id;
            $scope.empDetails.div_des_id_to = $scope.selectedPositionData.div_id;
            $scope.empDetails.sect_des_id_to = $scope.selectedPositionData.sect_id;
            $scope.empDetails.post_desc_to = $scope.selectedPositionData.Post_title; 
        }

      
        
    })
};




$scope.closeDetails = function(){
    $scope.showDetails = false;
}

$scope.submitForm = function() {


        // Show confirmation dialog
        bootbox.confirm({
            message: "Are you sure you want to submit the application?",
            buttons: {
                confirm: {
                    label: 'Yes',
                    className: 'btn-primary'
                },
                cancel: {
                    label: 'No',
                    className: 'btn-default'
                }
            },
            callback: function (result) {
                if (result) {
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
                        $scope.empDetails.remarks = $scope.empDetails.pmes;
                        
                        // Submit the form
                        adminFactory.insertPmaForm($scope.empDetails)
                            .then(function(results) {
                                Notification.show("The application has been successfully submitted!");
                                cfpLoadingBar.complete();
                                $state.go('pma-applications');
                            })
                            .catch(function(error) {
                                Notification.show("There was an error submitting the application.");
                            });
                    });
                }
                
            }
        }); 
   
}










});



app.controller('applicationsController', function($scope, $rootScope, authService, adminFactory, $http, $compile,$state) {  

  
$scope.time = moment().format();

$userLName = authService.authentication.userLName;
$userFName = authService.authentication.userFName;
$scope.user_code = authService.authentication.userAccount;
$scope.disableID = true;
$scope.currentView = 1;

    $scope.search = [
      {
          status : 'All',
          status_code : ''
      },
      
      {
          status : 'New Application',
          status_code : '0'
      },
      {
          status : 'Department Approved',
          status_code : '1'},
      {
          status : 'HR Reviewed',
          status_code : '2'
      },
      { 
          status : 'VP-Finance Approved',
          status_code : '3'
      },
      { 
          status : 'Disapproved',
          status_code : '4'
      },
  ]
  
  $scope.selectedStatus = '';


  $scope.filterType = [
      {
          type : 'All',
          type_code : ''
      },
      
      {
          type : 'Regularization',
          type_code : 'REGULARIZATION'
      },
      {
          type : 'Transfer',
          type_code : 'TRANSFER'}, 
      { 
          type : 'Change of Title',
          type_code : 'CHANGE OF TITLE'
      },
      {
          type : 'Promotion',
          type_code : 'PROMOTION'
      },
     
      { 
          type : 'Reclassification',
          type_code : 'RECLASSIFICATION'
      },
      { 
          type : 'Salary Adjustment',
          type_code : 'SALARY ADJUSTMENT'
      },
  ]
  $scope.selectedType = '';

init();

function init() {
  

    $scope.time = moment().format();
    adminFactory.getPmaFormList("APPLICATIONS",$scope.user_code).then(function(result) {
            

            $scope.formList = result.data;
            console.log(result);

    })

    adminFactory.getBranch().then(function(result) {
      $scope.branch_list = result.data;
            console.log($scope.branch_list);
    })
    adminFactory.getAllPositions().then(function(result) {
        $scope.position_list = result.data;
        console.log("positionList",$scope.position_list);
    })

    adminFactory.getAllPositionsLvl().then(function(result) {
        $scope.position_level = result.data;
        console.log($scope.position_level,"position level list");
    })
}

$scope.enableProject = function(){

  $empDetails.proj_name_to = "";

}

$scope.selectTransfer = function(){
  bootbox.dialog({
    title: "Is the transfer Temporary or Permanent?",
    message: "Please select the type of transfer.",
    buttons: {
        temporary: {
            label: "Temporary",
            className: "btn-warning",
            callback: function() {
                // Navigate to the temporary transfer route
                $scope.$apply(function() {
                  bootbox.hideAll();
                    $state.go('pma-transfer-form-temp'); 
                    
                });
            }
        },
        permanent: {
            label: "Permanent",
            className: "btn-success",
            callback: function() {
                // Navigate to the permanent transfer route
                $scope.$apply(function() {
                    bootbox.hideAll();
                    $state.go('pma-transfer-form'); 
                });
            }
        },
        cancel: {
            label: "Cancel",
            className: "btn-secondary",
            callback: function() {
              bootbox.hideAll();

                // Do nothing, just close the dialog
            }
        }
    }
});

}

$scope.selectPromotion = function(){
  bootbox.dialog({
    title: "Is this Promotion for Probationary or for Confirmation?",
    message: "Please select the type of Promotion.",
    buttons: {
        temporary: {
            label: "Probationary",
            className: "btn-warning",
            callback: function() {
                // Navigate to the temporary transfer route
                $scope.$apply(function() {
                  bootbox.hideAll();
                    $state.go('pma-promotion-probationary-form'); 
                    
                });
            }
        },
        permanent: {
            label: "Confirmation",
            className: "btn-success",
            callback: function() {
                // Navigate to the permanent transfer route
                $scope.$apply(function() {
                    bootbox.hideAll();
                    $state.go('pma-promotion-form'); 
                });
            }
        },
        cancel: {
            label: "Cancel",
            className: "btn-secondary",
            callback: function() {
              bootbox.hideAll();

                // Do nothing, just close the dialog
            }
        }
    }
});

}


//newcode 
$rootScope.showPMList = function () {
  const bootSize = "small"; // Set modal size

  // Template for Personal Movement with hover effect
  const tplCrop = `
      <fieldset style="padding: 10px;">
          <div style="margin-bottom: 10px;">
              <label style="font-size: 16px; font-weight: bold; margin-bottom: 10px; display: block;">Select Personnel Movement:</label>
          </div>
          <div style="display: flex; flex-direction: column; gap: 10px;">
              <div ng-if="authentication.rtable == 'div_code' || authentication.rtable == 'dept_code'" 
                   style="padding: 10px; border: 1px solid #ccc; border-radius: 5px; background-color: #f9f9f9; cursor: pointer; transition: background-color 0.3s, color 0.3s;" 
                   onmouseover="this.style.backgroundColor='#2875c7'; this.style.color='#fff';" 
                   onmouseout="this.style.backgroundColor='#f9f9f9'; this.style.color='#000';" 
                   ng-click="navigateToAndClose('pma-regularization-form')">
                  Regularization
              </div>
      <div ng-if="authentication.rtable == 'div_code' || authentication.rtable == 'dept_code'" 
        style="padding: 10px; border: 1px solid #ccc; border-radius: 5px; background-color: #f9f9f9; cursor: pointer; transition: background-color 0.3s, color 0.3s;" 
        onmouseover="this.style.backgroundColor='#2875c7'; this.style.color='#fff';" 
        onmouseout="this.style.backgroundColor='#f9f9f9'; this.style.color='#000';" 
        ng-click="selectTransfer()">
        Transfer
      </div>
      <div ng-if="authentication.rtable == 'div_code' || authentication.rtable == 'dept_code'" 
        style="padding: 10px; border: 1px solid #ccc; border-radius: 5px; background-color: #f9f9f9; cursor: pointer; transition: background-color 0.3s, color 0.3s;" 
        onmouseover="this.style.backgroundColor='#2875c7'; this.style.color='#fff';" 
        onmouseout="this.style.backgroundColor='#f9f9f9'; this.style.color='#000';" 
        ng-click="navigateToAndClose('pma-change-of-title-form')">
        Change of Title
      </div>
      <div ng-if="authentication.rtable == 'div_code' || authentication.rtable == 'dept_code'" 
          style="padding: 10px; border: 1px solid #ccc; border-radius: 5px; background-color: #f9f9f9; cursor: pointer; transition: background-color 0.3s, color 0.3s;" 
          onmouseover="this.style.backgroundColor='#2875c7'; this.style.color='#fff';" 
          onmouseout="this.style.backgroundColor='#f9f9f9'; this.style.color='#000';" 
          ng-click="selectPromotion()">
          Promotion
      </div>
      <div ng-if="authentication.rtable == 'div_code' || authentication.rtable == 'dept_code'" 
        style="padding: 10px; border: 1px solid #ccc; border-radius: 5px; background-color: #f9f9f9; cursor: pointer; transition: background-color 0.3s, color 0.3s;" 
        onmouseover="this.style.backgroundColor='#2875c7'; this.style.color='#fff';" 
        onmouseout="this.style.backgroundColor='#f9f9f9'; this.style.color='#000';" 
        ng-click="navigateToAndClose('pma-reclassification-form')">
        Reclassification
      </div>

            
    <div ng-if="authentication.rtable == 'div_code' || authentication.rtable == 'dept_code'" 
      style="padding: 10px; border: 1px solid #ccc; border-radius: 5px; background-color: #f9f9f9; cursor: pointer; transition: background-color 0.3s, color 0.3s;" 
      onmouseover="this.style.backgroundColor='#2875c7'; this.style.color='#fff';" 
      onmouseout="this.style.backgroundColor='#f9f9f9'; this.style.color='#000';" 
      ng-click="navigateToAndClose('pma-salary-adjustment-form')">
      Salary Adjustments
    </div>


      </fieldset>`;




  //tobe added 
//    <div ng-if="authentication.rtable == 'div_code' || authentication.rtable == 'dept_code'" 
//    style="padding: 10px; border: 1px solid #ccc; border-radius: 5px; background-color: #f9f9f9; cursor: pointer; transition: background-color 0.3s, color 0.3s;" 
//    onmouseover="this.style.backgroundColor='#2875c7'; this.style.color='#fff';" 
//    onmouseout="this.style.backgroundColor='#f9f9f9'; this.style.color='#000';" 
//    ng-click="navigateToAndClose('pma-applications-transfer')">
//     Transfer
//    </div>
//    <div ng-if="authentication.rtable == 'div_code' || authentication.rtable == 'dept_code'" 
//    style="padding: 10px; border: 1px solid #ccc; border-radius: 5px; background-color: #f9f9f9; cursor: pointer; transition: background-color 0.3s, color 0.3s;" 
//    onmouseover="this.style.backgroundColor='#2875c7'; this.style.color='#fff';" 
//    onmouseout="this.style.backgroundColor='#f9f9f9'; this.style.color='#000';" 
//    ng-click="navigateToAndClose('')">
//     Change of Title
//    </div>
//    <div ng-if="authentication.rtable == 'div_code' || authentication.rtable == 'dept_code'" 
//    style="padding: 10px; border: 1px solid #ccc; border-radius: 5px; background-color: #f9f9f9; cursor: pointer; transition: background-color 0.3s, color 0.3s;" 
//    onmouseover="this.style.backgroundColor='#2875c7'; this.style.color='#fff';" 
//    onmouseout="this.style.backgroundColor='#f9f9f9'; this.style.color='#000';" 
//    ng-click="navigateToAndClose('')">
//     Promotion
//    </div>
//    <div ng-if="authentication.rtable == 'div_code' || authentication.rtable == 'dept_code'" 
//    style="padding: 10px; border: 1px solid #ccc; border-radius: 5px; background-color: #f9f9f9; cursor: pointer; transition: background-color 0.3s, color 0.3s;" 
//    onmouseover="this.style.backgroundColor='#2875c7'; this.style.color='#fff';" 
//    onmouseout="this.style.backgroundColor='#f9f9f9'; this.style.color='#000';" 
//    ng-click="navigateToAndClose('')">
//     Reclassification
//    </div>
//    <div ng-if="authentication.rtable == 'div_code' || authentication.rtable == 'dept_code'" 
//    style="padding: 10px; border: 1px solid #ccc; border-radius: 5px; background-color: #f9f9f9; cursor: pointer; transition: background-color 0.3s, color 0.3s;" 
//    onmouseover="this.style.backgroundColor='#2875c7'; this.style.color='#fff';" 
//    onmouseout="this.style.backgroundColor='#f9f9f9'; this.style.color='#000';" 
//    ng-click="navigateToAndClose('')">
//     Salary Adjustments
//    </div>
//    <div ng-if="authentication.rtable == 'div_code' || authentication.rtable == 'dept_code'" 
//    style="padding: 10px; border: 1px solid #ccc; border-radius: 5px; background-color: #f9f9f9; cursor: pointer; transition: background-color 0.3s, color 0.3s;" 
//    onmouseover="this.style.backgroundColor='#2875c7'; this.style.color='#fff';" 
//    onmouseout="this.style.backgroundColor='#f9f9f9'; this.style.color='#000';" 
//    ng-click="navigateToAndClose('')">
//     Resignation
//    </div>

  
  // Compile the template and link it with the current scope
  const template = angular.element(tplCrop);
  const linkFn = $compile(template);
  const html = linkFn(this);
  
  // Use Bootbox to display the dialog with the compiled HTML content
  const dialog = bootbox.dialog({
      message: html,
      size: bootSize,
      onEscape: true,
  });

  // Function to close the dialog after clicking a menu item
  this.navigateToAndClose = function (route) {
      if (route) {
          dialog.modal('hide');
          $state.go(route); // Navigate using ui-router
        
      }
      // Close the dialog
      dialog.modal('hide');
  };
};
//end code


$scope.viewDetails = function(appDetails){

      console.log(appDetails,"details");

      $scope.empDetails = appDetails;
      $scope.approvalSteps = getStepper( $scope.empDetails);
      $scope.empDetails.effectivity_date = new Date($scope.empDetails.effectivity_date);
      $scope.fullName = $scope.empDetails.emp_fname + ' ' + 
      ($scope.empDetails.emp_mid ? $scope.empDetails.emp_mid + ' ' : '') + 
      $scope.empDetails.emp_lname + 
      (['N/A', 'n/a', 'NA', 'na', ''].includes($scope.empDetails.emp_suffix) ? '' : ' ' + $scope.empDetails.emp_suffix);

  var tplCrop = `<fieldset>
             <div class="">
                   <div ng-if="empDetails['status'] !='5'" >
                      <ul class="step-wizard-list">
                          <li ng-repeat="step in approvalSteps" class="step-wizard-item" ng-class="step.status">
                           <div style="display: inline-block;">
                              <div>
                                  <!-- Circle with number inside -->
                                  <span class="progress-count" ng-class="{'pending': step.status === 'pending', 'current': step.status === 'current', 'completed': step.status === 'completed'}">
                                  {{ step.stepNumber }}
                                  </span>
                              </div>
                              <div style="display: inline-block; ">
                                  <div>  
                                      <span class="progress-label" style="font-weight:bold;">{{step.statusLabel }}</span>
                                  </div>

                                  <div>
                                      <span class="progress-date">{{step.approver || '' }}</span>
                                      <br>
                                      <span class="progress-date">{{step.date || '' }}</span>
                                  </div>
                              </div>
                           </div>
                          </li>
                      </ul>
                  </div>
                 
                  <p ng-if="empDetails.status =='4'"> <strong style="color:red;">Reason for Disapproval: </strong> {{empDetails.remarks}} <br> </p>
                  <br>
                  
          
              <!-- ID No and Company -->
              <div class="row mb-3" style="display: flex; align-items: center;">
                <div class="col-xs-12 col-sm-6 col-md-6">
                  <label for="idNo">ID No.:</label>
                  <input type="text" id="idNo" class="form-control input-sm" ng-model="empDetails.emp_code" readonly>
                </div>
                <!-- Separator ⏵ -->
                <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
                    
                </div>
                <div class="col-xs-12 col-sm-6 col-md-6">
                  <label for="company">Company:</label>
                  <input type="text" id="company" class="form-control input-sm" ng-model="empDetails.emp_company" readonly>
                </div>
              </div>
              <br>
              <!-- First Name, Middle Name, Last Name -->
              <div class="row mb-3" style="display: flex; align-items: center;">
                <div class="col-xs-6 col-sm-6 col-md-6">
                  <label for="firstName">Employee Name:</label>
                  <input type="text" id="firstName" class="form-control input-sm" ng-model="fullName" readonly>
                </div>
                  <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
                    
                  </div>
              <div class="col-xs-6 col-sm-6 col-md-6">
                  <label for="firstName">PMA Ref:</label>
                  <input type="text" id="firstName" class="form-control input-sm" ng-model="empDetails.form_ref" readonly>
                </div>
              </div>
            <br><br>


                 <!-- Position, Rank, Job Level, Department, Division, and Branch -->
                 <div class="row mb-3" style="display: flex; align-items: center;">
                <div class="col-xs-12 col-sm-6 col-md-6">
                    <label for="positionFrom">Position Title (From):</label>
                    <select class="form-control input-sm" 
                            ng-model="empDetails.emp_position" 
                            ng-change="changePosTitle(empDetails.emp_position,'from')"  
                            id="positionFrom" disabled>
                        <optgroup ng-repeat="(compIndex, comp) in position_list" label="{{comp.comp_prefix}}">
                            <option ng-repeat="(posIndex, pos) in comp.positions" 
                                    value="{{pos.id}}" 
                                    ng-selected="pos.id == empDetails.emp_position">
                                {{ pos.Post_title }}
                            </option>
                        </optgroup>
                    </select>
                </div>
            
                <!-- Separator ⏵ -->
                <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
                    ⏵
                </div>
            
                <div class="col-xs-12 col-sm-6 col-md-6">
                    <label for="positionTo">Position Title (To):</label>
                    <select class="form-control input-sm" 
                            ng-model="empDetails.emp_position_to" 
                            ng-change="changePosTitle(empDetails.emp_position_to,'to')"  
                            id="positionTo" disabled>
                        <optgroup ng-repeat="(compIndex, comp) in position_list" label="{{comp.comp_prefix}}">
                            <option ng-repeat="(posIndex, pos) in comp.positions" 
                                    value="{{pos.id}}" 
                                    ng-selected="pos.id == empDetails.emp_position_to">
                                {{ pos.Post_title }}
                            </option>
                        </optgroup>
                    </select>
                </div>
            </div>
              

            <div class="row mb-3" style="display: flex; align-items: center;">
                <div class="col-xs-12 col-sm-6 col-md-6">
                  <label for="departmentFrom">Department (From):</label>
                  <input type="text" id="departmentFrom" class="form-control input-sm" ng-model="empDetails.dept_des" readonly>
                </div>
                   <!-- Separator ⏵ -->
                <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
                    ⏵
                </div>
                <div class="col-xs-12 col-sm-6 col-md-6">
                  <label for="departmentTo">Department (To):</label>
                  <input type="text" id="departmentTo" class="form-control input-sm" ng-model="empDetails.dept_des_to" readonly>
                  </div>
              </div>
            
            <div class="row mb-3" style="display: flex; align-items: center;">
                <div class="col-xs-12 col-sm-6 col-md-6">
                  <label for="divisionFrom">Division (From):</label>
                  <input type="text" id="divisionFrom" class="form-control input-sm" ng-model="empDetails.div_des" readonly>
                </div>
                <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
                  ⏵
                </div>
                <div class="col-xs-12 col-sm-6 col-md-6">
                  <label for="divisionTo">Division (To):</label>
                  <input type="text" id="divisionTo" class="form-control input-sm" ng-model="empDetails.div_des_to" readonly>
                </div>
            </div>

            <div class="row mb-3" style="display: flex; align-items: center;">
              <div class="col-xs-12 col-sm-6 col-md-6">
                  <label for="sectionFrom">Section (From):</label>
                  <input type="text" id="sectionFrom" class="form-control input-sm" ng-model="empDetails.sect_des" readonly>
              </div>
              <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
                  ⏵
              </div>
                <div class="col-xs-12 col-sm-6 col-md-6">
                  <label for="sectionto">Section (To):</label>
                  <input type="text" id="sectionto" class="form-control input-sm" ng-model="empDetails.sect_des_to" readonly>
                </div>
            </div>
            
            
            <div class="row mb-3" style="display: flex; align-items: center;">
                <div class="col-xs-12 col-sm-6 col-md-6">
                  <label for="jobLevelFrom">Job Level (From):</label>
                  <select class="form-control input-sm" ng-model="empDetails.position_lvl" id="position_lvl" ng-change="changePosLvl(empDetails.position_lvl,'from')" disabled>
                    <option ng-repeat="comp in position_level" 
                            value="{{comp.level_code}}" 
                            ng-selected="comp.level_code == empDetails.position_lvl">
                      {{comp.level_code}} {{comp.level_des}}
                    </option>
                  </select>
                </div>
                <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
                  ⏵
                </div>
                <div class="col-xs-12 col-sm-6 col-md-6">
                  <label for="jobLevelTo">Job Level (To):</label>
                  <select class="form-control input-sm" ng-change="changePosLvl(empDetails.position_lvl_to,'to')"ng-model="empDetails.position_lvl_to" id="position_lvl_to"  disabled>
                    <option ng-repeat="comp in position_level" 
                            value="{{comp.level_code}}" 
                            ng-selected="comp.level_code == empDetails.position_lvl_to">
                      {{comp.level_code}} {{comp.level_des}}
                    </option>
                  </select>
                </div>
            </div>

              
          <div class="row mb-3" style="display: flex; align-items: center;">
                <div class="col-xs-12 col-sm-6 col-md-6">
                  <label for="rankFrom">Rank (From):</label>
                  <input type="text" id="rankTo" class="form-control input-sm" ng-model="empDetails.rank" readonly>
                </div>
                <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
                  ⏵
                </div>
                <div class="col-xs-12 col-sm-6 col-md-6">
                  <label for="rankTo">Rank (To):</label>
                  <input type="text" id="rankTo" class="form-control input-sm" ng-model="empDetails.rank_to" readonly>
                </div>
          </div>
            
              
            
          <div class="row mb-3" style="display: flex; align-items: center;">
                <div class="col-xs-12 col-sm-6 col-md-6">
                  <label for="branchFrom">Location (From):</label>
                  <select class="form-control input-sm" ng-model="empDetails.branch_name" disabled >
                      <option ng-repeat="branch in branch_list" value="{{branch.branch_code}}" ng-selected="branch.branch_code == empDetails.branch_name">
                          {{branch.branch_code}} - {{branch.branch_name}}
                      </option>
                  </select>
                </div>
                <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
                  ⏵
                </div>
                <div class="col-xs-12 col-sm-6 col-md-6">
                  <label for="branchFrom">Location (to):</label>
                  <select class="form-control input-sm" ng-model="empDetails.branch_name" disabled >
                      <option ng-repeat="branch in branch_list" value="{{branch.branch_code}}" ng-selected="branch.branch_code == empDetails.branch_name_to">
                          {{branch.branch_code}} - {{branch.branch_name}}
                      </option>
                  </select>
                </div>
          </div>
            
          <div class="row mb-3" style="display: flex; align-items: center;">
                <div class="col-xs-12 col-sm-6 col-md-6">
                  <label for="assignedProjectFrom">Assigned to Project (From):</label>
                  <select class="form-control input-sm" ng-model = "empDetails.proj_assigned" disabled >
                    <option value="YES">YES</option>
                    <option value="NO">NO</option>
                  </select>
                </div>
                <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
                  ⏵
                </div>
                <div class="col-xs-12 col-sm-6 col-md-6">
                  <label for="assignedProjectTo">Assigned to Project (To):</label>
                  <select class="form-control input-sm" ng-model = "empDetails.proj_assigned_to" disabled >
                    <option value="YES">YES</option>
                    <option value="NO">NO</option>
                  </select>
                </div>
          </div>
            
          <div class="row mb-3" style="display: flex; align-items: center;">
                <div class="col-xs-12 col-sm-6 col-md-6">
                  <label for="underProbationFrom">Under Probation (From):</label>
                  <select class="form-control input-sm" ng-model = "empDetails.emp_probi" disabled >
                     <option value="YES">YES</option>
                    <option value="NO">NO</option>
                  </select>
                </div>
                <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
                  ⏵
                </div>
              <div class="col-xs-12 col-sm-6 col-md-6">
                  <label for="underProbationTo">Under Probation (To):</label>
                  <select class="form-control input-sm" ng-model = "empDetails.emp_probi_to" disabled >
                  <option value="YES">YES</option>    
                    <option value="NO">NO</option>
                  </select>
                </div>
          </div>
            
          <div class="row mb-3" style="display: flex; align-items: center;">
                <div class="col-xs-12 col-sm-6 col-md-6">
                  <label for="projectNameFrom">Project Name (From):</label>
                  <input type="text" id="projectNameFrom" class="form-control input-sm" ng-model="empDetails.proj_name" readonly>
                </div>
                <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
                  ⏵
                </div>
                <div class="col-xs-12 col-sm-6 col-md-6">
                  <label for="projectNameTo">Project Name (To):</label>
                  <input type="text" id="projectNameTo" class="form-control input-sm" ng-model="empDetails.proj_name_to" readonly>
                </div>
          </div>
            
          <div class="row mb-3" style="display: flex; align-items: center;">
                <div class="col-xs-12 col-sm-6 col-md-6">
                  <label for="employmentStatusFrom">Employment Status (From):</label>
                  <input type="text" id="employmentStatusFrom" class="form-control input-sm" ng-model="empDetails.emp_status" readonly>
                </div>
                <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
                  ⏵
                </div>
                <div class="col-xs-12 col-sm-6 col-md-6">
                  <label for="employmentStatusTo">Employment Status (To):</label>
                  <input type="text" id="employmentStatusTo" class="form-control input-sm" ng-model="empDetails.emp_status_to" readonly>
                </div>
            </div>
          <!--<div class="row mb-3" style="display: flex; align-items: center;">
              <div class="col-xs-12 col-sm-6 col-md-6">
                  <label for="costCenterFrom">Cost Center (From):</label>
                  <input type="text" id="costCenter" class="form-control input-sm" ng-model="empDetails.cost_center_from" readonly>
              </div>
              <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
                ⏵
              </div>
              <div class="col-xs-12 col-sm-6 col-md-6">
                  <label for="costCenterTo">Cost Center (To):</label>
                  <input type="text" id="costCenter" class="form-control input-sm" ng-model="empDetails.cost_center_to" readonly>
              </div>
          </div>-->

            <!-- Add more fields following the same structure -->
            <div class="row mb-3" style="display: flex; align-items: center;">
                  <div class="col-xs-12 col-sm-6 col-md-6">
                    <label for="salaryFrom">Salary (From):</label>
                    <input type="text" id="salaryFrom" class="form-control input-sm" ng-if="empDetails.position_lvl < 7" ng-model="empDetails.salary_from | number:2" readonly>

                    <input type="text" id="salaryFrom" class="form-control input-sm" ng-if="empDetails.position_lvl > 6 " value='CONFIDENTIAL' readonly>

                  </div>
                  
                  <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
                    ⏵
                  </div>
                  <div class="col-xs-12 col-sm-6 col-md-6">
                    <label for="salaryTo">Salary (To):</label>
                     <!-- Show CONFIDENTIAL if not RECLASSIFICATION or not PROMOTION with is_temp 1 AND position_lvl > 8 -->
                     
                      <!-- CONFIDENTIAL: only if position > 8 and (RECLASSIFICATION or temp PROMOTION) -->
                      <input type="text"
                            id="salaryTo"
                            class="form-control input-sm"
                            value="CONFIDENTIAL"
                            readonly
                            ng-if="empDetails.position_lvl > 6 &&
                                    (empDetails.type == 'RECLASSIFICATION' ||
                                    (empDetails.type == 'PROMOTION' && empDetails.is_temp == '1'))">

                      <!-- SHOW SALARY: all other cases -->
                      <input type="text"
                            id="salaryTo"
                            class="form-control input-sm"
                            ng-model="empDetails.salary_to"
                            ng-if="empDetails.position_lvl <= 8 ||
                                    empDetails.type == 'CHANGE OF TITLE' ||
                                    empDetails.type == 'SALARY ADJUSTMENT' ||
                                    (empDetails.type == 'PROMOTION' && empDetails.is_temp == '0') ||
                                    (empDetails.position_lvl > 6 &&
                                    empDetails.type != 'RECLASSIFICATION' &&
                                    !(empDetails.type == 'PROMOTION' && empDetails.is_temp == '1'))"
                            ng-bind="empDetails.salary_to | number:2"
                            readonly>
                
                  </div>
            </div>
            <div class="row mb-3" style="display: flex; align-items: center;">
                  <div class="col-xs-12 col-sm-6 col-md-6">
                    <label for="dateHired">Date Hired:</label>
                    <input type="text" id="dateHired" class="form-control input-sm" ng-model="empDetails.emp_hdate" readonly>
                  </div>
                  <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
                    
                  </div>
                  <div class="col-xs-12 col-sm-6 col-md-6">
                    <label for="dateOfEffectivity">Date of Effectivity:</label>
                    <input type="date"   id="dateOfEffectivity" class="form-control input-sm" ng-model="empDetails.effectivity_date" readonly>
                  </div>
              </div>

            <div  ng-if="empDetails.type == 'REGULARIZATION'" class="row mb-3" style="display: flex; align-items: center;">
                  <div class="col-xs-12 col-sm-6 col-md-6">
                    <label for="pmesRating">PMES Rating:</label>
                    <input type="text"   id="dateOfEffectivity" class="form-control input-sm" ng-model="empDetails.pmes" readonly>
                  </div>
                 <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
                    
                  </div>
                 

              <!-- Date Applied -->
              <div class="col-xs-12 col-sm-6 col-md-6">
                 <!--  <label for="pmesRating">Date Applied:</label>
                  <input type="text" id="salaryTo" class="form-control input-sm" ng-model="empDetails.date_created" readonly>-->
              </div>
              </div>

            <br>
            <br>
          </div>
          </fieldset>`;
var template = angular.element(tplCrop);
var linkFn = $compile(template);
var html = linkFn($scope);
bootbox.dialog({
  message: html,
   title: "PERSONNEL MOVEMENT ADVICE - " + $scope.empDetails['type'] + " "+ (($scope.empDetails['is_temp'] =='1' && $scope.empDetails['type']== 'TRANSFER')?'( TEMPORARY )':($scope.empDetails['is_temp'] =='1' && $scope.empDetails['type']== 'PROMOTION')?'( Probationary )':'')  ,
  className: "large-dialog", 
  buttons: {
    close: {
      label: "Close",
      className: "btn btn-secondary",
      callback: function() {
        // This will close the dialog when the close button is clicked
        bootbox.hideAll();
      }
    }
  }
});
  }  


})


app.controller('approvalsController', function($scope, $rootScope, authService, adminFactory, $http, $compile,cfpLoadingBar) {  

  
$scope.time = moment().format();

$scope.dateNow = new Date(moment().format("YYYY-MM-DD"));

$userLName = authService.authentication.userLName;
$userFName = authService.authentication.userFName;
$scope.user_code = authService.authentication.userAccount;
$scope.disableID = true;
$scope.currentView = 1;
$empDetails = {};

$scope.pmaMessage = ';'
$scope.branchName = '';
$scope.branchNameTo = '';
$scope.disableButton = false;
  
      
  // $scope.dateToday = '10/10/1994';
  // $scope.search = [
  //     {
  //         status : 'All Approvals',
  //         status_code : ''
  //     },
  //     {
  //         status : 'New Application',
  //         status_code : '0'
  //     },
  //     {
  //         status : 'Department Approved',
  //         status_code : '1'},
  //     {
  //         status : 'HR Reviewed',
  //         status_code : '2'
  //     },
  //     { 
  //         status : 'VP-Finance Approved',
  //         status_code : '3'
  //     },
  //     { 
  //         status : 'Disapproved',
  //         status_code : '4'
  //     },
  // ]
  // $scope.selectedStatus = '';

init();

function init() {
  

  $scope.time = moment().format();

      getApprovals();
      adminFactory.getBranch().then(function(result) {
    $scope.branch_list = result.data;
          console.log($scope.branch_list);
  })
      adminFactory.getAllPositions().then(function(result) {
    $scope.position_list = result.data;
          console.log("positionList",$scope.position_list);
  })
      adminFactory.getAllPositionsLvl().then(function(result) {
          $scope.position_level = result.data;
          console.log($scope.position_level,"position level list");
      })
  

      adminFactory.getCompanies().then(function(result) {
        $scope.company_list = result.data;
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
  

}

function getApprovals(){

adminFactory.getPmaFormList("APPROVALS",$scope.user_code).then(function(result) {
        
        $scope.formList = result.data;
        console.log(result);

})



}
function reformatDate(string) {
      return new Date(moment(string).format("YYYY-MM-DD"));
}


function submitPma (){
     
 
          $scope.disableButton = true;
          bootbox.hideAll();
        
          if ($scope.empDetails['status'] == '0') {
              $scope.empDetails['dept_head_approved_date'] = $scope.today();
              $scope.empDetails['status'] = '1';
              $scope.notifMessage = "The application has been approved!";
              updatePmaForm();
          } else if ($scope.empDetails['status'] == '1') {
              $scope.empDetails['hr_reviewed_date'] = $scope.today();
              $scope.empDetails['status'] = '2';
              $scope.notifMessage = "The application has been reviewed!";
              updatePmaForm();
          } else if ($scope.empDetails['status'] == '2') {
              $scope.empDetails['vp_finance_approved_date'] = $scope.today();
              $scope.empDetails['status'] = '3';
              $scope.notifMessage = "The application has been approved!";
              updatePmaForm();
          }else if ($scope.empDetails['status'] == '5') {
            $scope.empDetails['div_head_approved_date'] = $scope.today();
            $scope.empDetails['status'] = '0';
            $scope.notifMessage = "The application has been approved!";
            updatePmaForm();
          }
          
    
           
}

function updatePmaForm(){

  if($scope.empDetails['status'] === '3'){
    const selectedRank = $scope.position_level.find(posLvl => posLvl.level_code === $scope.empDetails.position_lvl);
    $scope.lvlDes = selectedRank.level_des;


    const selectedRankTo = $scope.position_level.find(posLvl => posLvl.level_code === $scope.empDetails.position_lvl_to);
    $scope.lvlDesTo = selectedRankTo.level_des;


    const selectedBranch = $scope.branch_list.find(branch => branch.branch_code === $scope.empDetails.branch_name);
    if (selectedBranch) {
      $scope.branchName= selectedBranch.branch_name;
    }

    const selectedBranchTo = $scope.branch_list.find(branch => branch.branch_code === $scope.empDetails.branch_name_to);
    if (selectedBranch) {
      $scope.branchNameTo= selectedBranchTo.branch_name;
      
    }
    var date = new Date( $scope.empDetails.effectivity_date);

    // Manually format the date
    var options = { year: 'numeric', month: 'long', day: '2-digit' };
    $scope.formattedDate = date.toLocaleDateString('en-US', options).toUpperCase();


    if($scope.empDetails.type == 'REGULARIZATION' ){

      $scope.pmaMessage ='CONFIRMATION AS' + ' '+ $scope.empDetails.post_desc_to + ' ' + $scope.formattedDate ;


      
      sendPMA($scope.empDetails.type, $scope.empDetails.effectivity_date,$scope.pmaMessage.toUpperCase() ,$scope.empDetails.emp_code)

    }else if ($scope.empDetails.type == 'TRANSFER' && $scope.empDetails.is_temp =='0'){
     

      $scope.pmaMessage = 'Transfer ';
      let changes = [];

      // Check and add department transfer
      if ($scope.empDetails.dept_des !== $scope.empDetails.dept_des_to) {
          changes.push('Department From: ' + $scope.empDetails.dept_des + ' To: ' + $scope.empDetails.dept_des_to);
      }

      // Check and add division transfer
      if ($scope.empDetails.div_des !== $scope.empDetails.div_des_to) {
          changes.push('Division From: ' + $scope.empDetails.div_des + ' To: ' + $scope.empDetails.div_des_to);
      }

      // Check and add section transfer
      if ($scope.empDetails.sect_des !== $scope.empDetails.sect_des_to) {
        changes.push('Section from: ' + $scope.empDetails.sect_des + ' To: ' + ($scope.empDetails.sect_des_to?$scope.empDetails.sect_des_to:''));
      }

      if ($scope.empDetails.position_lvl !== $scope.empDetails.position_lvl_to) {
        changes.push('Position Level From: ' + $scope.lvlDes + ' To: ' + $scope.lvlDesTo);
     }

     if ($scope.empDetails.post_desc !== $scope.empDetails.post_desc_to) {
      changes.push('Position Title From: ' + $scope.empDetails.post_desc + ' To: ' + $scope.empDetails.post_desc_to);
    }


      // Check and add branch transfer
      if ($scope.branchName !== $scope.branchNameTo) {
          changes.push('Location From: ' + $scope.branchName + ' To: ' + $scope.branchNameTo);
      }

      // Check and add project transfer
      if ($scope.empDetails.proj_name !== $scope.empDetails.proj_name_to) {
          changes.push('Project Name from: ' + $scope.empDetails.proj_name + ' To: ' + $scope.empDetails.proj_name_to);
      }

      // Append changes if any
      if (changes.length > 0) {
          $scope.pmaMessage += changes.join(', ') + '.';
      }

      // Add effective date
      $scope.pmaMessage += ' Effective: ' + $scope.formattedDate;
      
      sendPMA($scope.empDetails.type, $scope.empDetails.effectivity_date,$scope.pmaMessage.toUpperCase() ,$scope.empDetails.emp_code)


    }else if ($scope.empDetails.type == 'TRANSFER' && $scope.empDetails.is_temp=='1'){
     


      $scope.pmaMessage = 'Temporary Transfer ';

              let changes = [];

              // Check and add department transfer
              if ($scope.empDetails.dept_des !== $scope.empDetails.dept_des_to) {
                  changes.push('Department From: ' + $scope.empDetails.dept_des + ' To: ' + $scope.empDetails.dept_des_to);
              }

              // Check and add division transfer
              if ($scope.empDetails.div_des !== $scope.empDetails.div_des_to) {
                  changes.push('Division From: ' + $scope.empDetails.div_des + ' To: ' + $scope.empDetails.div_des_to);
              }

              // Check and add section transfer
              if ($scope.empDetails.sect_des !== $scope.empDetails.sect_des_to) {
                changes.push('Section from: ' + $scope.empDetails.sect_des + ' To: ' + ($scope.empDetails.sect_des_to?$scope.empDetails.sect_des_to:''));
              }

              if ($scope.empDetails.position_lvl !== $scope.empDetails.position_lvl_to) {
                changes.push('Position Level From: ' + $scope.lvlDes + ' To: ' + $scope.lvlDesTo);
             }

             if ($scope.empDetails.post_desc !== $scope.empDetails.post_desc_to) {
              changes.push('Position Title From: ' + $scope.empDetails.post_desc + ' To: ' + $scope.empDetails.post_desc_to);
            }


              // Check and add branch transfer
              if ($scope.branchName !== $scope.branchNameTo) {
                  changes.push('Location From: ' + $scope.branchName + ' To: ' + $scope.branchNameTo);
              }

              // Check and add project transfer
              if ($scope.empDetails.proj_name !== $scope.empDetails.proj_name_to) {
                  changes.push('Project Name from: ' + $scope.empDetails.proj_name + ' To: ' + $scope.empDetails.proj_name_to);
              }

              // Append changes if any
              if (changes.length > 0) {
                  $scope.pmaMessage += changes.join(', ') + '.';
              }

              // Add effective date
              $scope.pmaMessage += ' Effective: ' + $scope.formattedDate;
              
              sendPMA($scope.empDetails.type, $scope.empDetails.effectivity_date,$scope.pmaMessage.toUpperCase() ,$scope.empDetails.emp_code)


    }else if ($scope.empDetails.type == 'CHANGE OF TITLE'){
     

      $scope.pmaMessage = 'CHANGE OF TITLE ';

      let changes = [];

      // Check and add department transfer
      if ($scope.empDetails.dept_des !== $scope.empDetails.dept_des_to) {
          changes.push('Department From: ' + $scope.empDetails.dept_des + ' To: ' + $scope.empDetails.dept_des_to);
      }

      // Check and add division transfer
      if ($scope.empDetails.div_des !== $scope.empDetails.div_des_to) {
          changes.push('Division From: ' + $scope.empDetails.div_des + ' To: ' + $scope.empDetails.div_des_to);
      }

      // Check and add section transfer
      if ($scope.empDetails.sect_des !== $scope.empDetails.sect_des_to) {
        changes.push('Section from: ' + $scope.empDetails.sect_des + ' To: ' + ($scope.empDetails.sect_des_to?$scope.empDetails.sect_des_to:''));
      }

      if ($scope.empDetails.position_lvl !== $scope.empDetails.position_lvl_to) {
        changes.push('Position Level From: ' + $scope.lvlDes + ' To: ' + $scope.lvlDesTo);
     }

     if ($scope.empDetails.post_desc !== $scope.empDetails.post_desc_to) {
      changes.push('Position Title From: ' + $scope.empDetails.post_desc + ' To: ' + $scope.empDetails.post_desc_to);
    }


      // Check and add branch transfer
      if ($scope.branchName !== $scope.branchNameTo) {
          changes.push('Location From: ' + $scope.branchName + ' To: ' + $scope.branchNameTo);
      }

      // Check and add project transfer
      if ($scope.empDetails.proj_name !== $scope.empDetails.proj_name_to) {
          changes.push('Project Name from: ' + $scope.empDetails.proj_name + ' To: ' + $scope.empDetails.proj_name_to);
      }

      // Append changes if any
      if (changes.length > 0) {
          $scope.pmaMessage += changes.join(', ') + '.';
      }

      // Add effective date
      $scope.pmaMessage += ' Effective: ' + $scope.formattedDate;
      
      sendPMA($scope.empDetails.type, $scope.empDetails.effectivity_date,$scope.pmaMessage.toUpperCase() ,$scope.empDetails.emp_code)


    }else if ($scope.empDetails.type == 'PROMOTION'){

    

      if($scope.empDetails.is_temp =='0'){
        
          $scope.pmaMessage = 'PROMOTION ';
      }else{
          
          $scope.pmaMessage = 'PROBATIONARY PROMOTION ';
      }

      let changes = [];

      // Check and add department transfer
      if ($scope.empDetails.dept_des !== $scope.empDetails.dept_des_to) {
          changes.push('Department From: ' + $scope.empDetails.dept_des + ' To: ' + $scope.empDetails.dept_des_to);
      }

      // Check and add division transfer
      if ($scope.empDetails.div_des !== $scope.empDetails.div_des_to) {
          changes.push('Division From: ' + $scope.empDetails.div_des + ' To: ' + $scope.empDetails.div_des_to);
      }

      // Check and add section transfer
      if ($scope.empDetails.sect_des !== $scope.empDetails.sect_des_to) {
        changes.push('Section from: ' + $scope.empDetails.sect_des + ' To: ' + ($scope.empDetails.sect_des_to?$scope.empDetails.sect_des_to:''));
      }

      if ($scope.empDetails.position_lvl !== $scope.empDetails.position_lvl_to) {
        changes.push('Position Level From: ' + $scope.lvlDes + ' To: ' + $scope.lvlDesTo);
     }

     if ($scope.empDetails.post_desc !== $scope.empDetails.post_desc_to) {
      changes.push('Position Title From: ' + $scope.empDetails.post_desc + ' To: ' + $scope.empDetails.post_desc_to);
    }


      // Check and add branch transfer
      if ($scope.branchName !== $scope.branchNameTo) {
          changes.push('Location From: ' + $scope.branchName + ' To: ' + $scope.branchNameTo);
      }

      // Check and add project transfer
      if ($scope.empDetails.proj_name !== $scope.empDetails.proj_name_to) {
          changes.push('Project Name from: ' + $scope.empDetails.proj_name + ' To: ' + $scope.empDetails.proj_name_to);
      }

      // Append changes if any
      if (changes.length > 0) {
          $scope.pmaMessage += changes.join(', ') + '.';
      }

      // Add effective date
      $scope.pmaMessage += ' Effective: ' + $scope.formattedDate;
      sendPMA($scope.empDetails.type, $scope.empDetails.effectivity_date,$scope.pmaMessage.toUpperCase() ,$scope.empDetails.emp_code)

    }else if ($scope.empDetails.type == 'RECLASSIFICATION'){
      $scope.pmaMessage = 'RECLASSIFICATION ';

      let changes = [];

      // Check and add department transfer
      if ($scope.empDetails.dept_des !== $scope.empDetails.dept_des_to) {
          changes.push('Department From: ' + $scope.empDetails.dept_des + ' To: ' + $scope.empDetails.dept_des_to);
      }

      // Check and add division transfer
      if ($scope.empDetails.div_des !== $scope.empDetails.div_des_to) {
          changes.push('Division From: ' + $scope.empDetails.div_des + ' To: ' + $scope.empDetails.div_des_to);
      }

      // Check and add section transfer
      if ($scope.empDetails.sect_des !== $scope.empDetails.sect_des_to) {
        changes.push('Section from: ' + $scope.empDetails.sect_des + ' To: ' + ($scope.empDetails.sect_des_to?$scope.empDetails.sect_des_to:''));
      }

      if ($scope.empDetails.position_lvl !== $scope.empDetails.position_lvl_to) {
        changes.push('Position Level From: ' + $scope.lvlDes + ' To: ' + $scope.lvlDesTo);
     }

     if ($scope.empDetails.post_desc !== $scope.empDetails.post_desc_to) {
      changes.push('Position Title From: ' + $scope.empDetails.post_desc + ' To: ' + $scope.empDetails.post_desc_to);
    }

      // Check and add branch transfer
      if ($scope.branchName !== $scope.branchNameTo) {
          changes.push('Location From: ' + $scope.branchName + ' To: ' + $scope.branchNameTo);
      }

      // Check and add project transfer
      if ($scope.empDetails.proj_name !== $scope.empDetails.proj_name_to) {
          changes.push('Project Name from: ' + $scope.empDetails.proj_name + ' To: ' + $scope.empDetails.proj_name_to);
      }

      // Append changes if any
      if (changes.length > 0) {
          $scope.pmaMessage += changes.join(', ') + '.';
      }

      // Add effective date
      $scope.pmaMessage += ' Effective: ' + $scope.formattedDate;
      
      sendPMA($scope.empDetails.type, $scope.empDetails.effectivity_date,$scope.pmaMessage.toUpperCase() ,$scope.empDetails.emp_code)

    }else if ($scope.empDetails.type == 'SALARY ADJUSTMENT'){
      $scope.pmaMessage = 'SALARY ADJUSTMENT';

      let changes = [];

      // Check and add department transfer
      if ($scope.empDetails.dept_des !== $scope.empDetails.dept_des_to) {
          changes.push('Department From: ' + $scope.empDetails.dept_des + ' To: ' + $scope.empDetails.dept_des_to);
      }

      // Check and add division transfer
      if ($scope.empDetails.div_des !== $scope.empDetails.div_des_to) {
          changes.push('Division From: ' + $scope.empDetails.div_des + ' To: ' + $scope.empDetails.div_des_to);
      }

      // Check and add section transfer
      if ($scope.empDetails.sect_des !== $scope.empDetails.sect_des_to) {
        changes.push('Section from: ' + $scope.empDetails.sect_des + ' To: ' + ($scope.empDetails.sect_des_to?$scope.empDetails.sect_des_to:''));
      }

      if ($scope.empDetails.position_lvl !== $scope.empDetails.position_lvl_to) {
        changes.push('Position Level From: ' + $scope.lvlDes + ' To: ' + $scope.lvlDesTo);
     }

     if ($scope.empDetails.post_desc !== $scope.empDetails.post_desc_to) {
      changes.push('Position Title From: ' + $scope.empDetails.post_desc + ' To: ' + $scope.empDetails.post_desc_to);
    }

      // Check and add branch transfer
      if ($scope.branchName !== $scope.branchNameTo) {
          changes.push('Location From: ' + $scope.branchName + ' To: ' + $scope.branchNameTo);
      }

      // Check and add project transfer
      if ($scope.empDetails.proj_name !== $scope.empDetails.proj_name_to) {
          changes.push('Project Name from: ' + $scope.empDetails.proj_name + ' To: ' + $scope.empDetails.proj_name_to);
      }

      // Append changes if any
      if (changes.length > 0) {
          $scope.pmaMessage += changes.join(', ') + '.';
      }

      // Add effective date
      $scope.pmaMessage += ' Effective: ' + $scope.formattedDate;
      
      sendPMA($scope.empDetails.type, $scope.empDetails.effectivity_date,$scope.pmaMessage.toUpperCase() ,$scope.empDetails.emp_code)

    }else if ($scope.empDetails.type == 'NEW HIRE'){
      $scope.hireApp = {};
      adminFactory.getApplicantDetails($scope.empDetails['emp_code']).then(function(result) {
        $scope.applicantDetails = result.data;
        $scope.searchPR= result.data[0].pr_no;
        $scope.selectedPosition = result.data[0].pr_position_des;
        $scope.pr_details = result.data.pr_details;
      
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
        $scope.inserted_by = result.data[0].inserted_by;
  
        console.log( $scope.basicPay,"test basic pay");
        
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
  
  
        console.log($scope.hireApp,"applicant details");
  
      
        adminFactory.saveApplicantToEmployeeRecord($scope.hireApp,$scope.empDetails['post_desc'], $scope. empDetails['pos_lvl'], $scope.empDetails['emp_hdate'],  $scope.empDetails['salary_from'], $scope.empDetails['remarks'], $scope.inserted_by, $scope.dateNow).then(function(result) {
                        $scope.empDetails['emp_code'] = result.data.emp_code;
                     
                        var date = new Date( $scope.empDetails.emp_hdate);

                        // Manually format the date
                        var options = { year: 'numeric', month: 'long', day: '2-digit' };
                        $scope.formattedDate = date.toLocaleDateString('en-US', options).toUpperCase();

                        $scope.pmaMessage ='PROBATIONARY AS' + ' '+ $scope.empDetails.post_desc_to + ' ' + $scope.formattedDate;
         
                        sendPMA($scope.empDetails.type, $scope.empDetails.effectivity_date,$scope.pmaMessage.toUpperCase() ,$scope.empDetails.emp_code)
                      

        })
  })

}





  }else{
    adminFactory.updatePmaForm($scope.empDetails)
    .then(function () {
        cfpLoadingBar.start();
        Notification.show($scope.notifMessage);
        getApprovals();
        bootbox.hideAll();
        cfpLoadingBar.complete();
        $scope.disableButton = false;

    })
    .catch(function () {
        Notification.show("There was an error submitting the application.");
    });

  }

     
  
}


function sendPMA(type,edate,msg,empCode){

  adminFactory.insertPma(type,edate,msg,empCode).then(function(result){
       
    adminFactory.updatePmaForm($scope.empDetails)
    .then(function () {
        cfpLoadingBar.start();
        Notification.show($scope.notifMessage);
        getApprovals();
        bootbox.hideAll();
        cfpLoadingBar.complete();
        $scope.disableButton = false;
       

    })
    .catch(function () {
        Notification.show("There was an error submitting the application.");
    });
 




});

}


$scope.changePosTitle = function (selectedPositionId,type) {
  
  console.log("test");
  adminFactory.getPositionTitleById(selectedPositionId).then(function(result) {
      $scope.selectedPositionData = result.data;
      console.log("test");

      if(type == 'from'){
          $scope.empDetails.dept_des =  $scope.selectedPositionData.dept_des ;
          $scope.empDetails.div_des = $scope.selectedPositionData.div_des; 
          $scope.empDetails.sect_des = $scope.selectedPositionData.sect_des; 
          $scope.empDetails.dept_des_id =  $scope.selectedPositionData.dept_id ;
          $scope.empDetails.div_des_id = $scope.selectedPositionData.div_id; 
          $scope.empDetails.sect_des_id = $scope.selectedPositionData.sect_id; 
          $scope.empDetails.post_desc = $scope.selectedPositionData.Post_title; 

      }else{
          $scope.empDetails.dept_des_to =  $scope.selectedPositionData.dept_des;
          $scope.empDetails.div_des_to = $scope.selectedPositionData.div_des; 
          $scope.empDetails.sect_des_to = $scope.selectedPositionData.sect_des ;
          $scope.empDetails.dept_des_id_to =  $scope.selectedPositionData.dept_id;
          $scope.empDetails.div_des_id_to = $scope.selectedPositionData.div_id;
          $scope.empDetails.sect_des_id_to = $scope.selectedPositionData.sect_id;
          $scope.empDetails.post_desc_to = $scope.selectedPositionData.Post_title; 
      }

    
      
  })
};

$scope.changePosLvl = function(lvlCode,type) {
      
const selectedRank = $scope.position_level.find(posLvl => posLvl.level_code === lvlCode);
console.log(selectedRank);
if (selectedRank) {
 if(type=='from'){
     $scope.empDetails.rank = selectedRank.rank.toUpperCase();
 }else{
     $scope.empDetails.rank_to = selectedRank.rank.toUpperCase();
 }
} 

}



$scope.enableProject = function(){
    $scope.empDetails.proj_name_to = ""
}

$scope.openPositionModal = function(){
      $('#positionModal').modal('show');
}

$scope.selectPosition = function(item) {
  console.log("Selected Position:", item);
  $scope.changePosTitle(item.id,"to")
  $scope.empDetails.emp_position_to = item.id;
  $('#positionModal').modal('hide'); // Optional: close the modal after selection
};

$scope.filterByHierarchy = function(item) {
  if ($scope.selectedCompany !== 'ALL' && item.comp_name !== $scope.selectedCompany) return false;
  if ($scope.selectedDepartment !== 'ALL' && item.dept_name !== $scope.selectedDepartment) return false;
  if ($scope.selectedDivision !== 'ALL' && item.div_name !== $scope.selectedDivision) return false;
  if ($scope.selectedSection !== 'ALL' && item.sect_name !== $scope.selectedSection) return false;
  return true;
};

  $scope.viewDetails = function(appDetails){

      
      // $scope.empDetails.salary_to = parseFloat($scope.empDetails.salary_to).toFixed(2);
      console.log(appDetails,"details");  

      $scope.empDetails = appDetails;
      $scope.empDetails['userCode']= $scope.user_code;

      // Keep both fields - don't replace, just add the new ones
      // empDetails.allowance = original allowance from PMA form
      // empDetails.allowance_from = current allowance from payroll database
      // empDetails.is_taxable = original is_taxable from PMA form  
      // empDetails.is_taxable_from = current is_taxable from payroll database

      console.log($scope.user_code,"testing lang", $scope.empDetails.vp_finance_approved_by
      );
      
    
      $scope.approvalSteps = getStepper( $scope.empDetails);
      console.log("steps",$scope.approvalSteps);

      
      $scope.fullName = $scope.empDetails.emp_fname + ' ' + 
                ($scope.empDetails.emp_mid ? $scope.empDetails.emp_mid + ' ' : '') + 
                $scope.empDetails.emp_lname + 
                (['N/A', 'n/a', 'NA', 'na', ''].includes($scope.empDetails.emp_suffix) ? '' : ' ' + $scope.empDetails.emp_suffix);

      $scope.selectedCompany = $scope.empDetails['emp_company']; 
      $scope.selectedDepartment = $scope.empDetails['dept_des_to'];
      $scope.selectedDivision = 'ALL';
      $scope.selectedSection = 'ALL';
      
        //filter select positions...
      adminFactory.getAllPositions3().then(function(result) {
        $scope.position_list3 = result.data;


        console.log( $scope.selectedCompany, "selectedCompany");
        console.log( $scope.selectedDepartment, "selectedDepartment");
          

          $scope.position_list3 = $scope.position_list3.filter(item =>
            item.comp_name ===  $scope.empDetails['emp_company'] &&
            item.dept_name ===  $scope.empDetails['dept_des_to']
          ); // Populate $scope.empDetails with the specific fields based on the HTML ng-model bindings
      });
      
      // const date = new Date( $scope.empDetails['effectivity_date']);
      // const formattedDate = `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`;
      // $scope.empDetails['effectivity_date'] = '2025-10-10';
    
      if($scope.empDetails['type'] == 'NEW HIRE'){
        // Convert dates for proper display in date inputs
        $scope.empDetails.effectivity_date = new Date($scope.empDetails.effectivity_date);
        $scope.empDetails.emp_hdate = new Date($scope.empDetails.emp_hdate);
        
        var tplCrop = `
        <div style="max-height: 68vh; overflow-y: auto; overflow-x: hidden; padding-right: 10px;">
          <fieldset style="min-width: 100%; box-sizing: border-box;">
              <div class="">
                   <div ng-if="empDetails['status'] !='4'" >
                      <ul class="step-wizard-list">
                          <li ng-repeat="step in approvalSteps" class="step-wizard-item" ng-class="step.status">
                           <div style="display: inline-block;">
                              <div>
                                  <!-- Circle with  number inside -->
                                  <span class="progress-count" ng-class="{'pending': step.status === 'pending', 'current': step.status === 'current', 'completed': step.status === 'completed'}">
                                  {{ step.stepNumber }}
                                  </span>
                              </div>
                              <div style="display: inline-block; ">
                                  <div>  
                                      <span class="progress-label" style="font-weight:bold;">{{step.statusLabel }}</span>
                                  </div>

                                  <span class="progress-date">{{step.approver || '' }}</span>
                                      <br>
                                  <span class="progress-date">{{step.date || '' }}</span>
                              </div>
                           </div>
                          </li>
                      </ul>
                  </div>
                  <br>
                  
                 <!-- ID No and Company -->
              <div class="row mb-3">
                <div class="col-xs-12 col-sm-6">
                  <label for="idNo">ID No.:</label>
                  <input type="text" id="idNo" class="form-control input-sm" ng-model="empDetails.emp_code" readonly>
                </div>
                <div class="col-xs-12 col-sm-6">
                  <label for="company">Company:</label>
                  <input type="text" id="company" class="form-control input-sm" ng-model="empDetails.emp_company" readonly>
                </div>
              </div>
              <br>
              <!-- Employee Name and PMA Ref -->
              <div class="row mb-3">
                <div class="col-xs-12 col-sm-6">
                  <label for="firstName">Employee Name:</label>
                  <input type="text" id="firstName" class="form-control input-sm" ng-model="fullName" readonly>
                </div>
                <div class="col-xs-12 col-sm-6">
                  <label for="pmaRef">PMA Ref:</label>
                  <input type="text" id="pmaRef" class="form-control input-sm" ng-model="empDetails.form_ref" readonly>
                </div>
              </div>
              <br>
              <!-- Position Title -->
             
              <br>
              <!-- Department and Division -->
              <div class="row mb-3">
                <div class="col-xs-12 col-sm-6">
                  <label for="departmentFrom">Department:</label>
                  <input type="text" id="departmentFrom" class="form-control input-sm" ng-model="empDetails.dept_des" readonly>
                </div>
                <div class="col-xs-12 col-sm-6">
                  <label for="divisionFrom">Division:</label>
                  <input type="text" id="divisionFrom" class="form-control input-sm" ng-model="empDetails.div_des" readonly>
                </div>
              </div>
              
              <!-- Section and Job Level -->
              <div class="row mb-3">
                <div class="col-xs-12 col-sm-6">
                  <label for="sectionFrom">Section:</label>
                  <input type="text" id="sectionFrom" class="form-control input-sm" ng-model="empDetails.sect_des" readonly>
                </div>
                <div class="col-xs-12 col-sm-6">
                    <label for="positionFrom">Position Title:</label>
                    <select class="form-control input-sm" 
                            ng-model="empDetails.emp_position" 
                            ng-change="changePosTitle(empDetails.emp_position,'from')"  
                            id="positionFrom" disabled>
                        <optgroup ng-repeat="(compIndex, comp) in position_list" label="{{comp.comp_prefix}}">
                            <option ng-repeat="(posIndex, pos) in comp.positions" 
                                    value="{{pos.id}}" 
                                    ng-selected="pos.id == empDetails.emp_position">
                                {{ pos.Post_title }}
                            </option>
                        </optgroup>
                    </select>
                </div>
              
              </div>
              
              <!-- Rank and Location -->
              <div class="row mb-3">
                <div class="col-xs-12 col-sm-6">
                  <label for="rankFrom">Rank:</label>
                  <input type="text" id="rankFrom" class="form-control input-sm" ng-model="empDetails.rank" readonly>
                </div>
                  <div class="col-xs-12 col-sm-6">
                  <label for="jobLevelFrom">Job Level:</label>
                  <select class="form-control input-sm" ng-model="empDetails.position_lvl" id="position_lvl" ng-change="changePosLvl(empDetails.position_lvl,'from')" disabled>
                    <option ng-repeat="comp in position_level" 
                            value="{{comp.level_code}}" 
                            ng-selected="comp.level_code == empDetails.position_lvl">
                      {{comp.level_code}} {{comp.level_des}}
                    </option>
                  </select>
                </div>
                
              </div>
             
              <!-- Assigned to Project and Project Name -->
              <div class="row mb-3">
                <div class="col-xs-12 col-sm-6">
                  <label for="assignedProjectFrom">Assigned to Project:</label>
                  <select class="form-control input-sm" ng-model="empDetails.proj_assigned" disabled>
                    <option value="YES">YES</option>
                    <option value="NO">NO</option>
                  </select>
                </div>
                <div class="col-xs-12 col-sm-6">
                  <label for="projectNameFrom">Project Name:</label>
                  <input type="text" id="projectNameFrom" class="form-control input-sm" ng-model="empDetails.proj_name" readonly>
                </div>
              </div>
             
              <!-- Under Probation and Employment Status -->
              <div class="row mb-3">
                <div class="col-xs-12 col-sm-6">
                  <label for="underProbationFrom">Under Probation:</label>
                  <select class="form-control input-sm" ng-model="empDetails.emp_probi" disabled>
                     <option value="YES">YES</option>
                    <option value="NO">NO</option>
                  </select>
                </div>
               
                <div class="col-xs-12 col-sm-6">
                  <label for="branchFrom">Location:</label>
                  <select class="form-control input-sm" ng-model="empDetails.branch_name" disabled>
                      <option ng-repeat="branch in branch_list" value="{{branch.branch_code}}"  ng-selected="branch.branch_code == empDetails.branch_name">
                          {{branch.branch_code}} - {{branch.branch_name}}
                      </option>
                  </select>
                </div>
              </div>
            
              <!-- Salary and Dates -->
              <div class="row mb-3">
               
                <div class="col-xs-12 col-sm-6">
                  <label for="dateHired">Date Hired:</label>
                  <input type="date" ng-if="empDetails.status == '1'" id="dateHired" class="form-control input-sm" ng-model="empDetails.emp_hdate">
                  <input type="text" ng-if="empDetails.status != '1'" id="dateHired" class="form-control input-sm" value="{{empDetails.emp_hdate | date:'MM/dd/yyyy'}}" readonly>
                </div>
                <div class="col-xs-12 col-sm-6">
                  <label for="dateOfEffectivity">Date of Effectivity:</label>
                  <input type="date" ng-if="empDetails.status == '1'" id="dateOfEffectivity" class="form-control input-sm" ng-model="empDetails.effectivity_date">
                  <input type="text" ng-if="empDetails.status != '1'" id="dateOfEffectivity" class="form-control input-sm" value="{{empDetails.effectivity_date | date:'MM/dd/yyyy'}}" readonly>
                </div>
              </div>
              <br>
              <div class="row mb-3">
              <div class="col-xs-12 col-sm-6">
                  <label for="salaryFrom">Salary:</label>
                   <input type="number" ng-if="empDetails.position_lvl < 7 " id="salaryFrom" class="form-control input-sm" ng-model="empDetails.salary_from"  >

                    <input type="text" ng-if="(empDetails.position_lvl > 6 && (empDetails.userCode == empDetails.vp_finance_approved_by))"  id="salaryFrom" class="form-control input-sm" ng-model="empDetails.salary_from | number:2 " readonly>

                  <input type="text" id="salaryFrom" class="form-control input-sm" ng-if="(empDetails.position_lvl > 6 && (empDetails.userCode != empDetails.vp_finance_approved_by))" value='CONFIDENTIAL' readonly>
                </div>
                <div class="col-xs-12 col-sm-6">
                <div class="row mb-3" style="display: flex; align-items: center;" ng-if="empDetails.status == '2'">
            <div class="col-xs-12 col-sm-6 col-md-6">
              <label for="allowance">Allowance:</label>
              <input type="number" id="Allowance" class="form-control input-sm" ng-model="empDetails.allowance" >
            </div>
            <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
              
            </div>
           <div class="col-xs-12 col-sm-6 col-md-6">
              <label for="isTaxable">Allowance Taxable:</label><br>
              <label style="position: relative; display: inline-block; width: 50px; height: 24px; margin-top: 5px;">
                <input type="checkbox"
                      id="isTaxable"
                      ng-model="empDetails.is_taxable"
                      ng-true-value="1"
                      ng-false-value="0"
                      style="opacity: 0; width: 0; height: 0;">
                
                <span style="
                  position: absolute;
                  cursor: pointer;
                  top: 0;
                  left: 0;
                  right: 0;
                  bottom: 0;
                  border-radius: 24px;
                  transition: 0.4s;"
                  ng-style="{
                    'background-color': empDetails.is_taxable == 1 ? '#17a8c5' : '#ccc'
                  }">
                  
                  <span style="
                    position: absolute;
                    height: 18px;
                    width: 18px;
                    left: 3px;
                    bottom: 3px;
                    background-color: white;
                    transition: 0.4s;
                    border-radius: 50%;"
                    ng-style="{
                      'transform': empDetails.is_taxable == 1 ? 'translateX(26px)' : 'translateX(0px)'
                    }">
                  </span>
                </span>
              </label>
            </div>
      </div>
                </div>
                 
                 
              </div>
               <br>
                <br>
              </div>
              </div>
              </fieldset>`;
      }else{
        $scope.empDetails.effectivity_date = new Date($scope.empDetails.effectivity_date);
        $scope.empDetails.emp_hdate = new Date($scope.empDetails.emp_hdate);
        var tplCrop = `
        <div style="max-height: 68vh; overflow-y: auto; overflow-x: hidden; padding-right: 10px;">
  <fieldset style="min-width: 100%; box-sizing: border-box;">

        <div class="">
             <div ng-if="empDetails['status'] !='4'" >
                <ul class="step-wizard-list">
                    <li ng-repeat="step in approvalSteps" class="step-wizard-item" ng-class="step.status">
                     <div style="display: inline-block;">
                        <div>
                            <!-- Circle with number inside -->
                            <span class="progress-count" ng-class="{'pending': step.status === 'pending', 'current': step.status === 'current', 'completed': step.status === 'completed'}">
                            {{ step.stepNumber }}
                            </span>
                        </div>
                        <div style="display: inline-block; ">
                            <div>  
                                <span class="progress-label" style="font-weight:bold;">{{step.statusLabel }}</span>
                            </div>

                            <span class="progress-date">{{step.approver || '' }}</span>
                                <br>
                            <span class="progress-date">{{step.date || '' }}</span>
                        </div>
                     </div>
                    </li>
                </ul>
            </div>
            <br>
            
           <!-- ID No and Company -->
        <div class="row mb-3" style="display: flex; align-items: center;">
          <div class="col-xs-12 col-sm-6 col-md-6">
            <label for="idNo">ID No.:</label>
            <input type="text" id="idNo" class="form-control input-sm" ng-model="empDetails.emp_code" readonly>
          </div>
          <!-- Separator ⏵ -->
          <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
              
          </div>
          <div class="col-xs-12 col-sm-6 col-md-6">
            <label for="company">Company:</label>
            <input type="text" id="company" class="form-control input-sm" ng-model="empDetails.emp_company" readonly>
          </div>
        </div>
        <br>
        <!-- First Name, Middle Name, Last Name -->
        <div class="row mb-3" style="display: flex; align-items: center;">
          <div class="col-xs-6 col-sm-6 col-md-6">
            <label for="firstName">Employee Name:</label>
          <input type="text" id="firstName" class="form-control input-sm" ng-model="fullName" readonly>
          </div>
            <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
              
            </div>
        <div class="col-xs-6 col-sm-6 col-md-6">
            <label for="firstName">PMA Ref:</label>
            <input type="text" id="firstName" class="form-control input-sm" ng-model="empDetails.form_ref" readonly>
          </div>
        </div>
      <br><br>
              <!-- Position, Rank, Job Level, Department, Division, and Branch -->
           <div class="row mb-3" style="display: flex; align-items: center;">
          <div class="col-xs-12 col-sm-6 col-md-6">
              <label for="positionFrom">Position Title (From):</label>
              <select class="form-control input-sm" 
                      ng-model="empDetails.emp_position" 
                      ng-change="changePosTitle(empDetails.emp_position,'from')"  
                      id="positionFrom" disabled>
                  <optgroup ng-repeat="(compIndex, comp) in position_list" label="{{comp.comp_prefix}}">
                      <option ng-repeat="(posIndex, pos) in comp.positions" 
                              value="{{pos.id}}" 
                              ng-selected="pos.id == empDetails.emp_position">
                          {{ pos.Post_title }}
                      </option>
                  </optgroup>
              </select>
             
          </div>
      
          <!-- Separator ⏵ -->
          <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
              ⏵
          </div>
      <div class="col-xs-12 col-sm-6 col-md-6">
                      <label for="positionTo">Position Title (To):</label>
                     <style>
                      .select-position-link {
                        color: #6c757d; /* Neutral gray */
                        cursor: pointer;
                        margin-left: 10px;
                        transition: color 0.2s ease;
                        font-weight: 500;
                      }

                      .select-position-link:hover {
                        color: #343a40; /* Darker gray for hover */
                        text-decoration: underline;
                        font-weight: 500;
                      }
                    </style>

                    <span 
                      ng-click="openPositionModal()" 
                      class="select-position-link">
                      Select Position Title...
                    </span>


                      <select class="form-control input-sm" 
                              ng-model="empDetails.emp_position_to" 
                              ng-change="changePosTitle(empDetails.emp_position_to,'to')"  
                              id="positionTo" disabled>
                          <optgroup ng-repeat="(compIndex, comp) in position_list" label="{{comp.comp_prefix}}">
                              <option ng-repeat="(posIndex, pos) in comp.positions" 
                                      value="{{pos.id}}" 
                                      ng-selected="pos.id == empDetails.emp_position_to">
                                  {{ pos.Post_title }}
                              </option>
                          </optgroup>
                      </select>
                  </div>
      </div>
        

      <div class="row mb-3" style="display: flex; align-items: center;">
          <div class="col-xs-12 col-sm-6 col-md-6">
            <label for="departmentFrom">Department (From):</label>
            <input type="text" id="departmentFrom" class="form-control input-sm" ng-model="empDetails.dept_des" readonly>
          </div>
             <!-- Separator ⏵ -->
          <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
              ⏵
          </div>
      <div class="col-xs-12 col-sm-6 col-md-6">
            <label for="departmentTo">Department (To):</label>
              <select ng-disabled = "(empDetails.is_temp == '0') || (empDetails.is_temp == '1' && empDetails.status != '0') " class="form-control input-sm" 
                    ng-model="empDetails.dept_des_id_to" 
                    id="dept_code" 
                    ng-change="changeTransfer('dept', empDetails.dept_des_id_to)">
                <optgroup ng-repeat="comp3 in department_list" label="{{comp3.comp_prefix}}">
                    <option ng-repeat="department in comp3.departments" 
                            value="{{department.id}}" 
                            ng-selected="department.id == empDetails.dept_des_id_to">
                        {{ department.d_name }}
                    </option>
                </optgroup>
            </select>
           
          </div>
        </div>
      
      <div class="row mb-3" style="display: flex; align-items: center;">
          <div class="col-xs-12 col-sm-6 col-md-6">
            <label for="divisionFrom">Division (From):</label>
            <input type="text" id="divisionFrom" class="form-control input-sm" ng-model="empDetails.div_des" readonly>
          </div>
          <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
            ⏵
          </div>
          <div class="col-xs-12 col-sm-6 col-md-6">
            <label for="divisionTo">Division (To):</label>
           
            <select ng-disabled = "(empDetails.is_temp == '0') || (empDetails.is_temp == '1' && empDetails.status != '0') "  class="form-control input-sm" ng-model="empDetails.div_des_id_to" id="dv_head" ng-change="changeTransfer('div',empDetails.div_des_id_to)" >
                <optgroup ng-repeat="comp4 in division_list" label="{{comp4.comp_prefix}}">
                    <option ng-repeat="division in comp4.divisions" value="{{division.id}}" ng-selected="division.id == empDetails.div_des_id_to">{{ division.di_name}}</option>
                </optgroup>
            </select>
          </div>
      </div>

      <div class="row mb-3" style="display: flex; align-items: center;">
        <div class="col-xs-12 col-sm-6 col-md-6">
            <label for="sectionFrom">Section (From):</label>
            <input  type="text" id="sectionFrom" class="form-control input-sm" ng-model="empDetails.sect_des" readonly>
        </div>
        <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
            ⏵
        </div>
          <div class="col-xs-12 col-sm-6 col-md-6">
            <label  for="sectionto">Section (To):</label>
           
             <select ng-disabled = "(empDetails.is_temp == '0') || (empDetails.is_temp == '1' && empDetails.status != '0') " class="form-control input-sm" ng-model="empDetails.sect_des_id_to"  id="se_head" ng-change="changeTransfer('sect',empDetails.sect_des_id_to)" >
                <optgroup ng-repeat="comp5 in section_list" label="{{comp5.comp_prefix}}">
                    <option ng-repeat="section in comp5.sections" value="{{section.id}}" ng-selected="section.id == empDetails.sect_des_id_to">{{ section.sect_name}}</option>
                </optgroup>
            </select>
          </div>
      </div>
      
      
      <div class="row mb-3" style="display: flex; align-items: center;">
          <div class="col-xs-12 col-sm-6 col-md-6">
            <label for="jobLevelFrom">Job Level (From):</label>
            <select class="form-control input-sm" ng-model="empDetails.position_lvl" id="position_lvl" ng-change="changePosLvl(empDetails.position_lvl,'from')" disabled>
              <option ng-repeat="comp in position_level" 
                      value="{{comp.level_code}}" 
                      ng-selected="comp.level_code == empDetails.position_lvl">
                {{comp.level_code}} {{comp.level_des}}
              </option>
            </select>
          </div>
          <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
            ⏵
          </div>
          <div class="col-xs-12 col-sm-6 col-md-6">
            <label for="jobLevelTo">Job Level (To):</label>
            <select class="form-control input-sm" ng-change="changePosLvl(empDetails.position_lvl_to,'to')"ng-model="empDetails.position_lvl_to" id="position_lvl_to"  ng-disabled="!( ['PROMOTION', 'RECLASSIFICATION', 'CHANGE OF TITLE'].includes(empDetails.type) && empDetails.status == '0' )">
              <option ng-repeat="comp in position_level" 
                      value="{{comp.level_code}}" 
                      ng-selected="comp.level_code == empDetails.position_lvl_to">
                {{comp.level_code}} {{comp.level_des}}
              </option>
            </select>
          </div>
      </div>

        
    <div class="row mb-3" style="display: flex; align-items: center;">
          <div class="col-xs-12 col-sm-6 col-md-6">
            <label for="rankFrom">Rank (From):</label>
            <input type="text" id="rankTo" class="form-control input-sm" ng-model="empDetails.rank" readonly>
          </div>
          <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
            ⏵
          </div>
          <div class="col-xs-12 col-sm-6 col-md-6">
            <label for="rankTo">Rank (To):</label>
            <input type="text" id="rankTo" class="form-control input-sm" ng-model="empDetails.rank_to" readonly>
          </div>
    </div>
      
        
      
    <div class="row mb-3" style="display: flex; align-items: center;">
          <div class="col-xs-12 col-sm-6 col-md-6">
            <label for="branchFrom">Location (From):</label>
            <select class="form-control input-sm" ng-model="empDetails.branch_name" disabled >
                <option ng-repeat="branch in branch_list" value="{{branch.branch_code}}"  ng-selected="branch.branch_code == empDetails.branch_name">
                    {{branch.branch_code}} - {{branch.branch_name}}
                </option>
            </select>
          </div>
          <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
            ⏵
          </div>
          <div class="col-xs-12 col-sm-6 col-md-6">
            <label for="branchFrom">Location (to):</label>
            <select class="form-control input-sm" ng-model="empDetails.branch_name_to" ng-disabled="!((empDetails.type=='REGULARIZATION' || empDetails.type=='SALARY ADJUSTMENT'|| empDetails.type =='TRANSFER' )  && empDetails.status =='0')">
                <option ng-repeat="branch in branch_list" value="{{branch.branch_code}}"  ng-selected="branch.branch_code == empDetails.branch_name_to">
                    {{branch.branch_code}} - {{branch.branch_name}}
                </option>
            </select>
          </div>
    </div>
      
    <div class="row mb-3" style="display: flex; align-items: center;">
          <div class="col-xs-12 col-sm-6 col-md-6">
            <label for="assignedProjectFrom">Assigned to Project (From):</label>
            <select class="form-control input-sm" ng-model = "empDetails.proj_assigned" disabled >
              <option value="YES">YES</option>
              <option value="NO">NO</option>
            </select>
          </div>
          <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
            ⏵
          </div>
          <div class="col-xs-12 col-sm-6 col-md-6">
            <label for="assignedProjectTo">Assigned to Project (To):</label>
            <select ng-change="enableProject()" ng-disabled="!( 
              (['CHANGE OF TITLE'].includes(empDetails.type) && empDetails.status == '0') || 
              (empDetails.type == 'TRANSFER' && empDetails.is_temp == '1' && empDetails.status == '0'))"
            class="form-control input-sm" ng-model = "empDetails.proj_assigned_to" >
              <option value="YES">YES</option>
              <option value="NO">NO</option>  
            </select>
          </div>
    </div>

      
    <div class="row mb-3" style="display: flex; align-items: center;">
          <div class="col-xs-12 col-sm-6 col-md-6">
            <label for="projectNameFrom">Project Name (From):</label>
            <input type="text" id="projectNameFrom" class="form-control input-sm" ng-model="empDetails.proj_name" readonly>
          </div>
          <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
            ⏵
          </div>
          <div class="col-xs-12 col-sm-6 col-md-6">
            <label for="projectNameTo">Project Name (To):</label>
            <input type="text" id="projectNameTo" class="form-control input-sm" ng-model="empDetails.proj_name_to" ng-readonly="!( 
              (['CHANGE OF TITLE'].includes(empDetails.type) && empDetails.status == '0') || 
              (empDetails.type == 'TRANSFER' && empDetails.is_temp == '1' && empDetails.status == '0') 
          )">
          </div>
    </div>
      
    <div class="row mb-3" style="display: flex; align-items: center;">
          <div class="col-xs-12 col-sm-6 col-md-6">
            <label for="underProbationFrom">Under Probation (From):</label>
            <select class="form-control input-sm" ng-model = "empDetails.emp_probi" disabled >
               <option value="YES">YES</option>
              <option value="NO">NO</option>
            </select>
          </div>
          <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
            ⏵
          </div>
        <div class="col-xs-12 col-sm-6 col-md-6">
            <label for="underProbationTo">Under Probation (To):</label>
            <select class="form-control input-sm" ng-model = "empDetails.emp_probi_to" disabled >
            <option value="YES">YES</option>    
              <option value="NO">NO</option>
            </select>
          </div>
    </div>
    
      
    <div class="row mb-3" style="display: flex; align-items: center;">
          <div class="col-xs-12 col-sm-6 col-md-6">
            <label for="employmentStatusFrom">Employment Status (From):</label>
            <input type="text" id="employmentStatusFrom" class="form-control input-sm" ng-model="empDetails.emp_status" readonly>
          </div>
          <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
            ⏵
          </div>
          <div class="col-xs-12 col-sm-6 col-md-6">
            <label for="employmentStatusTo">Employment Status (To):</label>
            <input type="text" id="employmentStatusTo" class="form-control input-sm" ng-model="empDetails.emp_status_to" readonly>
          </div>
      </div>
     <!--<div class="row mb-3" style="display: flex; align-items: center;">
        <div class="col-xs-12 col-sm-6 col-md-6">
            <label for="costCenterFrom">Cost Center (From):</label>
            <input type="text" id="costCenter" class="form-control input-sm" ng-model="empDetails.cost_center_from" readonly>
        </div>
        <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
          ⏵
        </div>
        <div class="col-xs-12 col-sm-6 col-md-6">
            <label for="costCenterTo">Cost Center (To):</label>
            <input type="text" id="costCenter" class="form-control input-sm" ng-model="empDetails.cost_center_to" readonly>
        </div>
    </div>-->

       <!-- Add more fields following the same structure -->
      <div class="row mb-3" style="display: flex; align-items: center;">
            <div class="col-xs-12 col-sm-6 col-md-6">
              <label for="salaryFrom">Salary (From):</label>
              <input type="text" id="salaryFrom" class="form-control input-sm" ng-if="(empDetails.position_lvl > 6 && (empDetails.userCode != empDetails.vp_finance_approved_by) )" value='CONFIDENTIAL' readonly>

              <input type="text" ng-if="(empDetails.position_lvl > 6 && (empDetails.userCode == empDetails.vp_finance_approved_by))"  id="salaryFrom" class="form-control input-sm" ng-model="empDetails.salary_from | number:2 " readonly>


              <input type="text" ng-if="empDetails.position_lvl < 7 "  id="salaryFrom" class="form-control input-sm" ng-model="empDetails.salary_from | number:2 " readonly>
            </div>
            <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
              ⏵
            </div>
            <div class="col-xs-12 col-sm-6 col-md-6">
              <label for="salaryTo">Salary (To):</label>
               <input type="text" id="salaryTo" class="form-control input-sm" ng-if="(empDetails.position_lvl > 6 && (empDetails.userCode != empDetails.vp_finance_approved_by))"  value='CONFIDENTIAL' readonly>

                <input type="text" ng-if="(empDetails.position_lvl > 6 && (empDetails.userCode == empDetails.vp_finance_approved_by))"  id="salaryFrom" class="form-control input-sm" ng-model="empDetails.salary_to | number:2 " >

               <input type="text"    
                id="salaryTo" 
                class="form-control input-sm" 
                ng-model="empDetails.salary_to | number:2"  
                ng-if="empDetails.position_lvl < 7 && (
                        (empDetails.type == 'PROMOTION' && empDetails.is_temp == '1') || 
                        !((empDetails.type == 'REGULARIZATION' || empDetails.type == 'PROMOTION' || 
                        empDetails.type == 'SALARY ADJUSTMENT' || empDetails.type == 'CHANGE OF TITLE') && 
                        (empDetails.status == '0' || empDetails.status == '2')))"  readonly>

              <input type="text"    
                id="salaryTo" 
                class="form-control input-sm" 
                ng-model="empDetails.salary_to "  
                ng-if="empDetails.position_lvl < 7 && !(
                      (empDetails.type == 'PROMOTION' && empDetails.is_temp == '1') || 
                      !((empDetails.type == 'REGULARIZATION' || empDetails.type == 'PROMOTION' || 
                      empDetails.type == 'SALARY ADJUSTMENT' || empDetails.type == 'CHANGE OF TITLE') && 
                      (empDetails.status == '0' || empDetails.status == '2')))" >
              
            </div>
      </div>
      <div class="row mb-3" style="display: flex; align-items: center;" ng-if="empDetails.status == '2'">
            <div class="col-xs-12 col-sm-6 col-md-6">
              <label for="allowanceFrom">Allowance (From):</label>
              <input type="text" id="allowanceFrom" class="form-control input-sm" ng-model="empDetails.allowance_from | number:2" readonly>
            </div>
            <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
              ⏵
            </div>
            <div class="col-xs-12 col-sm-6 col-md-6">
              <label for="allowanceTo">Allowance (To):</label>
              <input type="number" id="allowanceTo" class="form-control input-sm" ng-model="empDetails.allowance" >
            </div>
      </div>
      <div class="row mb-3" style="display: flex; align-items: center;" ng-if="empDetails.status == '2'">
            <div class="col-xs-12 col-sm-6 col-md-6">
              <label for="isTaxableFrom">Allowance Taxable (From):</label><br>
              <label style="position: relative; display: inline-block; width: 50px; height: 24px; margin-top: 5px;">
                <input type="checkbox"
                      id="isTaxableFrom"
                      ng-model="empDetails.is_taxable_from"
                      ng-true-value="1"
                      ng-false-value="0"
                      style="opacity: 0; width: 0; height: 0;"
                      disabled>
                
                <span style="
                  position: absolute;
                  cursor: pointer;
                  top: 0;
                  left: 0;
                  right: 0;
                  bottom: 0;
                  border-radius: 24px;
                  transition: 0.4s;"
                  ng-style="{
                    'background-color': empDetails.is_taxable_from == 1 ? '#17a8c5' : '#ccc'
                  }">
                  
                  <span style="
                    position: absolute;
                    height: 18px;
                    width: 18px;
                    left: 3px;
                    bottom: 3px;
                    background-color: white;
                    transition: 0.4s;
                    border-radius: 50%;"
                    ng-style="{
                      'transform': empDetails.is_taxable_from == 1 ? 'translateX(26px)' : 'translateX(0px)'
                    }">
                  </span>
                </span>
              </label>
            </div>
            <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
              ⏵
            </div>
           <div class="col-xs-12 col-sm-6 col-md-6">
              <label for="isTaxableTo">Allowance Taxable (To):</label><br>
              <label style="position: relative; display: inline-block; width: 50px; height: 24px; margin-top: 5px;">
                <input type="checkbox"
                      id="isTaxableTo"
                      ng-model="empDetails.is_taxable"
                      ng-true-value="1"
                      ng-false-value="0"
                      style="opacity: 0; width: 0; height: 0;">
                
                <span style="
                  position: absolute;
                  cursor: pointer;
                  top: 0;
                  left: 0;
                  right: 0;
                  bottom: 0;
                  border-radius: 24px;
                  transition: 0.4s;"
                  ng-style="{
                    'background-color': empDetails.is_taxable == 1 ? '#17a8c5' : '#ccc'
                  }">
                  
                  <span style="
                    position: absolute;
                    height: 18px;
                    width: 18px;
                    left: 3px;
                    bottom: 3px;
                    background-color: white;
                    transition: 0.4s;
                    border-radius: 50%;"
                    ng-style="{
                      'transform': empDetails.is_taxable == 1 ? 'translateX(26px)' : 'translateX(0px)'
                    }">
                  </span>
                </span>
              </label>
            </div>
      </div>
      <div class="row mb-3" style="display: flex; align-items: center;">
            <div class="col-xs-12 col-sm-6 col-md-6">
              <label for="dateHired">Date Hired:</label>
              <input type="date" id="dateHired" class="form-control input-sm" ng-model="empDetails.emp_hdate" readonly>
            </div>
            <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
              
            </div>
            <div class="col-xs-12 col-sm-6 col-md-6">
              <label for="dateOfEffectivity">Date of Effectivity:</label>
              <input type="date"   id="dateOfEffectivity" class="form-control input-sm" ng-model="empDetails.effectivity_date" ng-readonly ="empDetails.status != '0'">
            </div>
      </div>

          
      <div ng-if="empDetails.type =='REGULARIZATION'" class="row mb-3" style="display: flex; align-items: center;">
            <div class="col-xs-12 col-sm-6 col-md-6">
              <label for="pmesRating">PMES Rating:</label>
              <input type="text"   id="pmesRating" class="form-control input-sm" ng-model="empDetails.pmes" readonly>
            </div>
           <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
              
            </div>
        <!-- Date Applied -->
        <div class="col-xs-12 col-sm-6 col-md-6">
           <!--  <label for="pmesRating">Date Applied:</label>
            <input type="text" id="salaryTo" class="form-control input-sm" ng-model="empDetails.date_created" readonly>
            -->
        </div>
        </div>
           
        <br>
        <br>
        </div>

                
        <!-- Modal -->
        <div class="modal fade" id="positionModal" tabindex="-1" role="dialog" aria-labelledby="positionModalLabel">
          <div class="modal-dialog" role="document" style="width: 800px; max-width: 95%;">
            <div class="modal-content" style="font-size: 12px; padding: 10px;">

              <!-- Modal Header -->
              <div class="modal-header" style="padding: 8px 12px;">
                <h4 class="modal-title" id="positionModalLabel" style="font-size: 20px; font-weight: bold; margin: 0;">Select Position Title</h4>
                <button type="button" class="close" data-dismiss="modal" aria-label="Close" style="font-size: 25px; padding: 0 8px; margin-top: -4px;">&times;</button>
              </div>

       


        </fieldset>
        </div>`;
      }
              
              var template = angular.element(tplCrop);
              var linkFn = $compile(template);
              var html = linkFn($scope);
             
              bootbox.dialog({
                  message: html,
                  title: "PERSONNEL MOVEMENT ADVICE - " + $scope.empDetails['type'] + " "+  (($scope.empDetails['is_temp'] =='1' && $scope.empDetails['type']== 'TRANSFER')?'( TEMPORARY )':($scope.empDetails['is_temp'] =='1' && $scope.empDetails['type']== 'PROMOTION')?'( Probationary )':'')   ,
                  className: "large-dialog",
                  autofocus:false,
                  onEscape: true, // Allow closing on Escape key press
                  onShow: function () {
                      // Prevent autofocus on the first input
                      var firstInput = $('input, textarea, select').first();
                      if (firstInput.length) {
                          firstInput.blur(); // Blur the first input to prevent autofocus
                      }
                  },
                  
                  buttons: {
                      ...(($scope.empDetails.status == '0') &&{
                          cancel: {
                            label: "Approve",
                            className: "btn-primary",
              
                          callback: function () {
                              // Confirmation before final approval
                              bootbox.confirm({
                                  message: "Are you sure you want to approve the application?",
                                  buttons: {
                                      confirm: {
                                          label: 'Yes',
                                          className: 'btn-primary'
                                      },
                                      cancel: {
                                          label: 'No',
                                          className: 'btn-default'
                                      }
                                  },
                                  callback: function (result) {
                                      if(result){
                                          submitPma();
                                      }else{
                                          bootbox.hideAll();
                                      }
                                     
                                  }
                              });
              
                              return false; // Prevent main dialog from closing
                          }
                      }}),
                      ...(($scope.empDetails.status == '5') &&{
                        approve: {
                          label: "Approve",
                          className: "btn-primary",
            
                        callback: function () {
                            // Confirmation before final approval
                            bootbox.confirm({
                                message: "Are you sure you want to approve the application?",
                                buttons: {
                                    confirm: {
                                        label: 'Yes',
                                        className: 'btn-primary'
                                    },
                                    cancel: {
                                        label: 'No',
                                        className: 'btn-default'
                                    }
                                },
                                callback: function (result) {
                                    if(result){
                                        submitPma();
                                    }else{
                                        bootbox.hideAll();
                                    }
                                   
                                }
                            });
            
                            return false; // Prevent main dialog from closing
                        }
                    }}),
                      ...(($scope.empDetails.status == '1') && {
                          cancel: {
                              label: "Reviewed",
                              className: "btn-customPrimary",
                      
                              callback: function () {
                                  // Step 1: Show confirmation first
                                  bootbox.confirm({
                                      message: "Are you sure you want to review the application?",
                                      buttons: {
                                          confirm: {
                                              label: 'Yes',
                                              className: 'btn-primary'
                                          },
                                          cancel: {
                                              label: 'No',
                                              className: 'btn-default'
                                          }
                                      },
                                      callback: function (result) {
                                          if (result) {
                                              // Step 2: If confirmed, ask for remarks
                                              bootbox.prompt({
                                                  title: "Please enter remarks before proceeding:",
                                                  inputType: "textarea",
                                                  value: $scope.empDetails.remarks || "", // Set initial value to existing remarks
                                                  callback: function (remarks) {
                                                      if (remarks === null) {
                                                          // User clicked Cancel, just close the prompt without showing the error
                                                          bootbox.hideAll();
                                                          return;
                                                      }
                                              
                                                      if (remarks.trim() !== "") {
                                                          $scope.empDetails.remarks = remarks; // Store remarks
                                                          submitPma();
                                                      } else {
                                                          // If user didn't enter remarks, show error but don't close
                                                          Notification.show("Remarks are required to proceed.");
                                                      }
                                                  }
                                              });
                                              
                                          } else {
                                              bootbox.hideAll();
                                          }
                                      }
                                  });
                      
                                  return false; // Prevent main dialog from closing immediately
                              }
                          }
                      }),
                       ...(($scope.empDetails.status == '2') &&{
                          cancel: {
                            label: "Approve",
                            className: "btn-primary",
              
                          callback: function () {
                        
                              // Confirmation before final approval
                              bootbox.confirm({
                                  message: "Are you sure you want to Approve the application?",
                                  buttons: {
                                      confirm: {
                                          label: 'Yes',
                                          className: 'btn-primary'
                                      },
                                      cancel: {
                                          label: 'No',
                                          className: 'btn-default'
                                      }
                                  },
                                  callback: function (result) {
                                      if (result) {

                                         submitPma();
                                      }else{
                                          bootbox.hideAll();
                                      }
                                  }
                              });
              
                              return false; // Prevent main dialog from closing
                          }
                      }}),
                      disapprove: {
                          autofocus: false,
                          label: "Disapprove",
                          className: "btn-customDanger",
                          callback: function () {
                              // Step 1: Ask for confirmation
                              bootbox.confirm({
                                  message: "Are you sure you want to disapprove the application?",
                                  buttons: {
                                      confirm: {
                                          label: 'Yes',
                                          className: 'btn-primary'
                                      },
                                      cancel: {
                                          label: 'No',
                                          className: 'btn-default'
                                      }
                                  },
                                  callback: function (result) {
                                      if (result) {
                                          // Step 2: Ask for remarks if confirmed
                                          bootbox.prompt({
                                              title: "Please enter remarks before disapproving:",
                                              inputType: "textarea",
                                              callback: function (remarks) {


                                                  if (remarks === null) {
                                                      // User clicked Cancel, just close the prompt
                                                      bootbox.hideAll();
                                                      return;
                                                  }
                      
                                                  if (remarks.trim() !== "") {
                                                      $scope.disableButton = true;
                                                      bootbox.hideAll();
                                                      $scope.$apply(function () {
                                                          $scope.empDetails.remarks = remarks; // Store remarks
                                                          $scope.empDetails['status'] = '4';
                                                          $scope.empDetails['disapproved_by'] = $scope.user_code ;
                                                          $scope.empDetails['disapproved_date'] = $scope.today();
                                                          $scope.notifMessage = "The application has been disapproved!";
                                                      });
                      
                                                      // Step 3: Proceed with disapproval
                                                      adminFactory.updatePmaForm($scope.empDetails)
                                                          .then(function () {
                                                              console.log("Disapproved:", $scope.empDetails);
                                                              cfpLoadingBar.start();
                                                              Notification.show("The application has been disapproved!");
                                                              getApprovals();
                                                              bootbox.hideAll();
                                                              cfpLoadingBar.complete();
                                                              $scope.disableButton = true;
                                                          })
                                                          .catch(function () {
                                                              Notification.show("There was an error submitting the application.");
                                                          });
                                                  } else {
                                                      // If remarks are empty, show error but don't close
                                                      Notification.show("Remarks are required to proceed.");
                                                  }
                                              }
                                          });
                                      } else {
                                          bootbox.hideAll();
                                      }
                                  }
                              });
                      
                              return false; // Prevent main dialog from closing immediately
                          }
                      },
                      
                      close: {
                          autofocus: true,
                          label: "Close",
                          className: "btn btn-secondary",
                          callback: function () {
                              console.log("Dialog closed");
                              bootbox.hideAll();
                          }
                      }
                  }
              });
              
              
  }  


  // $scope.getAllForms = function (selectedStatus){
  //     console.log(selectedStatus,"status");

  //         adminFactory.getPmaFormList(selectedStatus,$scope.user_code).then(function(result) {
          
  //             $scope.formList = result.data;
  //             console.log(result);
  
  //         })
     
  // }
  
  
  $scope.today = function() {
      var today = new Date();
      var dd = String(today.getDate()).padStart(2, '0');
      var mm = String(today.getMonth() + 1).padStart(2, '0'); // January is 0!
      var yyyy = today.getFullYear();

      today = yyyy + '-' + mm + '-' + dd; // Format as YYYY-MM-DD
      return today;
  };
  

})

function getStepper(empDetails){
  
if (empDetails.status == '4') {
  // NEW HIRE has 4 approval steps (includes Division Head)
  if (empDetails.type == 'NEW HIRE') {
    let approvalStepsMap = {
        '4': [
            { stepNumber: 1, status: 'pending', statusLabel: 'For Division Head Approval', date: null, approver: null },
            { stepNumber: 2, status: 'pending', statusLabel: 'For Department Head Approval', date: null, approver: null },
            { stepNumber: 3, status: 'pending', statusLabel: 'For HR Review', date: null, approver: null },
            { stepNumber: 4, status: 'pending', statusLabel: 'For VP-Finance Approval', date: null, approver: null }
        ]
    };

    // Check who disapproved - NEW HIRE includes Division Head
    if (empDetails.disapproved_by == empDetails.div_head_approved_by) {
        approvalStepsMap['4'][0] = { stepNumber: 1, status: 'disapproved', statusLabel: 'Division Head Disapproved', date: empDetails.disapproved_date, approver: empDetails.requester_name ? empDetails.requester_name : 'N/A' };
    } else if (empDetails.disapproved_by == empDetails.dept_head_approved_by) {
        approvalStepsMap['4'][0] = { stepNumber: 1, status: 'completed', statusLabel: 'Division Head Approved', date: empDetails.div_head_approved_date, approver: empDetails.requester_name ? empDetails.requester_name : 'N/A' };
        approvalStepsMap['4'][1] = { stepNumber: 2, status: 'disapproved', statusLabel: 'Department Head Disapproved', date: empDetails.disapproved_date, approver: empDetails.dept_head_name };
    } else if (empDetails.disapproved_by == empDetails.hr_reviewed_by) {
        approvalStepsMap['4'][0] = { stepNumber: 1, status: 'completed', statusLabel: 'Division Head Approved', date: empDetails.div_head_approved_date, approver: empDetails.requester_name ? empDetails.requester_name : 'N/A' };
        approvalStepsMap['4'][1] = { stepNumber: 2, status: 'completed', statusLabel: 'Department Head Approved', date: empDetails.dept_head_approved_date, approver: empDetails.dept_head_name };
        approvalStepsMap['4'][2] = { stepNumber: 3, status: 'disapproved', statusLabel: 'HR Disapproved', date: empDetails.disapproved_date, approver: empDetails.hr_name };
    } else if (empDetails.disapproved_by == empDetails.vp_finance_approved_by) {
        approvalStepsMap['4'][0] = { stepNumber: 1, status: 'completed', statusLabel: 'Division Head Approved', date: empDetails.div_head_approved_date, approver: empDetails.requester_name ? empDetails.requester_name : 'N/A' };
        approvalStepsMap['4'][1] = { stepNumber: 2, status: 'completed', statusLabel: 'Department Head Approved', date: empDetails.dept_head_approved_date, approver: empDetails.dept_head_name };
        approvalStepsMap['4'][2] = { stepNumber: 3, status: 'completed', statusLabel: 'HR Reviewed', date: empDetails.hr_reviewed_date, approver: empDetails.hr_name };
        approvalStepsMap['4'][3] = { stepNumber: 4, status: 'disapproved', statusLabel: 'VP-Finance Disapproved', date: empDetails.disapproved_date, approver: empDetails.vp_name };
    }

    return approvalStepsMap[empDetails['status']];
  } else {
    // Regular disapproval flow (3 steps for other types like REGULARIZATION, TRANSFER, etc.)
    let approvalStepsMap = {
        '4': [
            { stepNumber: 1, status: 'pending', statusLabel: 'For Department Head Approval', date: null, approver: null },
            { stepNumber: 2, status: 'pending', statusLabel: 'For HR Review', date: null, approver: null },
            { stepNumber: 3, status: 'pending', statusLabel: 'For VP-Finance Approval', date: null, approver: null }
        ]
    };

    if (empDetails.disapproved_by == empDetails.dept_head_approved_by) {
        approvalStepsMap['4'][0] = { stepNumber: 1, status: 'disapproved', statusLabel: 'Department Head Disapproved', date: empDetails.disapproved_date, approver: empDetails.dept_head_name };
    } else if (empDetails.disapproved_by == empDetails.hr_reviewed_by) {
        approvalStepsMap['4'][0] = { stepNumber: 1, status: 'completed', statusLabel: 'Department Head Approved', date: empDetails.dept_head_approved_date, approver: empDetails.dept_head_name };
        approvalStepsMap['4'][1] = { stepNumber: 2, status: 'disapproved', statusLabel: 'HR Disapproved', date: empDetails.disapproved_date, approver: empDetails.hr_name };
    } else if (empDetails.disapproved_by == empDetails.vp_finance_approved_by) {
        approvalStepsMap['4'][0] = { stepNumber: 1, status: 'completed', statusLabel: 'Department Head Approved', date: empDetails.dept_head_approved_date, approver: empDetails.dept_head_name };
        approvalStepsMap['4'][1] = { stepNumber: 2, status: 'completed', statusLabel: 'HR Reviewed', date: empDetails.hr_reviewed_date, approver: empDetails.hr_name };
        approvalStepsMap['4'][2] = { stepNumber: 3, status: 'disapproved', statusLabel: 'VP-Finance Disapproved', date: empDetails.disapproved_date, approver: empDetails.vp_name };
    }

    return approvalStepsMap[empDetails['status']];
  }
}else if (empDetails.type == 'NEW HIRE') {
const approvalStepsMap = {
  '5': [
    { stepNumber: 1, status: 'current', statusLabel: 'For Division Head Approval', date: null, approver: null },
    { stepNumber: 2, status: 'pending', statusLabel: 'For Department Head Approval', date: null, approver: null },
    { stepNumber: 3, status: 'pending', statusLabel: 'For HR Review', date: null, approver: null },
    { stepNumber: 4, status: 'pending', statusLabel: 'For VP-Finance Approval', date: null, approver: null }
  ],
  '0': [
    { stepNumber: 1, status: 'completed', statusLabel: 'Division Head Approved', date: empDetails['div_head_approved_date'], approver: empDetails['requester_name']?empDetails['requester_name']:'N/A' },
    { stepNumber: 2, status: 'current', statusLabel: 'For Department Head Approval', date: null, approver: null },
    { stepNumber: 3, status: 'pending', statusLabel: 'For HR Review', date: null, approver: null },
    { stepNumber: 4, status: 'pending', statusLabel: 'For VP-Finance Approval', date: null, approver: null }
  ],
  '1': [
    { stepNumber: 1, status: 'completed', statusLabel: 'Division Head Approved', date: empDetails['div_head_approved_date'],  approver: empDetails['requester_name']?empDetails['requester_name']:'N/A' },
    { stepNumber: 2, status: 'completed', statusLabel: 'Department Head Approved', date: empDetails['dept_head_approved_date'], approver: empDetails['dept_head_name'] },
    { stepNumber: 3, status: 'current', statusLabel: 'For HR Review', date: null, approver: null },
    { stepNumber: 4, status: 'pending', statusLabel: 'For VP-Finance Approval', date: null, approver: null }
  ],
  '2': [
    { stepNumber: 1, status: 'completed', statusLabel: 'Division Head Approved', date: empDetails['div_head_approved_date'], approver: empDetails['requester_name']?empDetails['requester_name']:'N/A' },
    { stepNumber: 2, status: 'completed', statusLabel: 'Department Head Approved', date: empDetails['dept_head_approved_date'], approver: empDetails['dept_head_name'] },
    { stepNumber: 3, status: 'completed', statusLabel: 'HR Reviewed', date: empDetails['hr_reviewed_date'], approver: empDetails['hr_name'] },
    { stepNumber: 4, status: 'current', statusLabel: 'For VP-Finance Approval', date: null, approver: null }
  ],
  '3': [
    { stepNumber: 1, status: 'completed', statusLabel: 'Division Head Approved', date: empDetails['div_head_approved_date'], approver: empDetails['requester_name']?empDetails['requester_name']:'N/A' },
    { stepNumber: 2, status: 'completed', statusLabel: 'Department Head Approved', date: empDetails['dept_head_approved_date'], approver: empDetails['dept_head_name'] },
    { stepNumber: 3, status: 'completed', statusLabel: 'HR Reviewed', date: empDetails['hr_reviewed_date'], approver: empDetails['hr_name'] },
    { stepNumber: 4, status: 'completed', statusLabel: 'VP-Finance Approved', date: empDetails['vp_finance_approved_date'], approver: empDetails['vp_name'] }
  ]
};
return approvalStepsMap[empDetails['status']];
}

else{
  const approvalStepsMap = {
    '0': [
        { stepNumber: 1, status: 'current', statusLabel: 'For Department Head Approval', date: null, approver: null },
        { stepNumber: 2, status: 'pending', statusLabel: 'For HR Review', date: null, approver: null },
        { stepNumber: 3, status: 'pending', statusLabel: 'For VP-Finance Approval', date: null, approver: null }
    ],
    '1': [
        { stepNumber: 1, status: 'completed', statusLabel: 'Department Head Approved', date: empDetails['dept_head_approved_date'], approver: empDetails['dept_head_name'] },
        { stepNumber: 2, status: 'current', statusLabel: 'For HR Review', date: null, approver: null },
        { stepNumber: 3, status: 'pending', statusLabel: 'For VP-Finance Approval', date: null, approver: null }
    ],
    '2': [
        { stepNumber: 1, status: 'completed', statusLabel: 'Department Head Approved', date: empDetails['dept_head_approved_date'], approver: empDetails['dept_head_name'] },
        { stepNumber: 2, status: 'completed', statusLabel: 'HR Reviewed', date: empDetails['hr_reviewed_date'], approver: empDetails['hr_name'] },
        { stepNumber: 3, status: 'current', statusLabel: 'For VP-Finance Approval', date: null, approver: null }
    ],
    '3': [
        { stepNumber: 1, status: 'completed', statusLabel: 'Department Head Approved', date: empDetails['dept_head_approved_date'], approver: empDetails['dept_head_name'] },
        { stepNumber: 2, status: 'completed', statusLabel: 'HR Reviewed', date: empDetails['hr_reviewed_date'], approver: empDetails['hr_name'] },
        { stepNumber: 3, status: 'completed', statusLabel: 'VP-Finance Approved', date: empDetails['vp_finance_approved_date'], approver: empDetails['vp_name'] }
    ],
};

  return approvalStepsMap[empDetails['status']];
  
}

 
 
  
}
