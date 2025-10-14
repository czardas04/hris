// app.controller('prApplication', function($scope, authService, adminFactory, $state, $stateParams, $location, cfpLoadingBar, $compile) {
//   $scope.posDescription = $stateParams.posDes;
//   $scope.posID = $stateParams.posID;
//   $scope.cand = $stateParams.cand;

//   $scope.applicantName = $stateParams.name;
//   $scope.applicantID = $stateParams.id;
//   $scope.positionID = $stateParams.posID2;
//   $scope.positionDescription = $stateParams.posDes;

//   console.log("prApplication");
//   $scope.userID = authService.authentication.userAccount;
//   $scope.userName = authService.authentication.userFName + " " + authService.authentication.userLName;
//   $scope.compID = authService.authentication.compID;
//   $scope.position = authData.position;
//   $scope.approverLabel = "";
//   $scope.prStatus = "";
//   console.log($scope.compID);
//   $scope.pr = [];

//   init();

//   function init() {

//     var authData = [];
//     authService.fillAuthData();
//     authData = authService.authentication;
//     if (authData.isAuth && (authData.position != 'rnkNfile')) {
//       //Allow 
//     } else {
//       bootbox.alert("You are not Authorized to access the page!", function() {
//         return true;
//       });
//       $state.go('home');
//     }

//     $scope.search = [{
//       statusType: "N",
//       value: "New Application"
//     }, {
//       statusType: "DPR",
//       value: "Recommended by Division Head"
//     }, {
//       statusType: "R",
//       value: "Approved"
//       // value: "For Final Approval"
//     }, {
//       statusType: "X",
//       value: "Received"
//       // value: "Approved"
//     }, {
//       statusType: "D",
//       value: "Disapproved"
//     }, {
//       statusType: "A",
//       value: "Active"
//     }, {
//       statusType: "C",
//       value: "Cancelled"
//     }];
//     $scope.search.statusType = "N";
//     getDate();
//     //getReporting();
//     dispPR();
	
// 	getPRapprover($scope.position, $scope.userID);
//   };
  
//   function getPRapprover(positionLevel, userID){
	  
// 	  adminFactory.getPRApprover(positionLevel, userID).then(function(result){
// 		  if(positionLevel == "sh"){
// 			  $scope.approverLabel = "Recommendation for Division Head: " + result.data["approver_name"];
// 			  $scope.approver = result.data["approver_id"];
// 			  $scope.prStatus = "N";
// 		  }else if(positionLevel == "dvh"){
//         $scope.approverLabel = "For Approval of Dept-Head: " + result.data["approver_name"];
// 			  $scope.approver = userID;
// 			  $scope.prStatus = "DPR";
// 		  }else{
// 			  //$scope.approverLabel = "For receiving of (HR-OD): " + result.data["approver_name"];
//         $scope.approverLabel = "For receiving of HR-OD: " + result.data["approver_name"];
// 			  $scope.approver = userID;
// 			  //$scope.prStatus = "DPR";
//         $scope.prStatus = "DPR";
// 		  }
// 		  console.log($scope.approverLabel, $scope.approver, $scope.prStatus);
// 	  });
	  
	  
//   }

//   function getDate() {
//     adminFactory.getDateToday().then(function(result) {
//       date = result.data.replace('"', '');
//       $scope.today = new Date(moment(date).format("YYYY-MM-DD"));
//       //$scope.today = result.data.substring(1, 11);
//       console.log($scope.today);
//     });

//     adminFactory.getEmpRecord($scope.userID).then(function(results) {

//       $scope.empRecord = results.data[0];
//       $scope.divDes = $scope.empRecord['div_des'];
//       $scope.deptDes = $scope.empRecord['dept_des'];
//       $scope.divID = $scope.empRecord['div_code'];
//       $scope.deptID = $scope.empRecord['dept_code'];

//       adminFactory.getPositions($scope.deptID).then(function(result) {
//         console.log(result.data);
//         posLngth = result.data.length - 1;
//         x = 0;
//         $position = [];
//         while (posLngth >= x) {
//           $position.push({
//             posID: result.data[x]['id'],
//             posDes: result.data[x]['Post_title']
//           });
//           x++;
//         }
//         // $scope.pr = {
//         //   divID: $scope.divID,
//         //   division: $scope.divDes,
//         //   deptID: $scope.deptID,
//         //   department: $scope.deptDes,
//         //   position: $position,
//         //   dateNeeded: $scope.today,
//         //   posID: result.data[0]['id'],
//         //   status: "PB",
//         //   statusOthers: "",
//         //   noRequired: 1,
//         //   ageRange: "",
//         //   sex: "Male",
//         //   reason: "Replacement for Resigned Employee",
//         //   reasonRemarks: "",
//         //   educ1: "",
//         //   educ2: "",
//         //   educ3: "",
//         //   exp1: "",
//         //   exp2: "",
//         //   exp3: "",
//         //   license1: "",
//         //   license2: "",
//         //   license3: "",
//         //   skill1: "",
//         //   skill2: "",
//         //   skill3: "",
//         //   char1: "",
//         //   char2: "",
//         //   char3: ""
//         // };

//         $scope.pr = {
//           divID: $scope.divID,
//           division: $scope.divDes,
//           deptID: $scope.deptID,
//           department: $scope.deptDes,
//           position: $position,
//           dateNeeded: $scope.today,
//           posID: result.data[0]['id'],
//           status: "R",
//           statusOthers: "",
//           noRequired: 1,
//           ageRange: "",
//           sex: "Male",
//           reason: "Replacement for Resigned Employee",
//           reasonRemarks: "",
//           eType:"REGULAR",
//           assignedToProj:"NO",
//           projName:"",
//           underProbi:"NO",
//           educ1: "",
//           educ2: "",
//           educ3: "",
//           exp1: "",
//           exp2: "",
//           exp3: "",
//           license1: "",
//           license2: "",
//           license3: "",
//           skill1: "",
//           skill2: "",
//           skill3: "",
//           char1: "",
//           char2: "",
//           char3: ""
//         };
//         console.log($scope.pr);
//       })
//     })
//   }

//   $scope.viewPositions = function() {
//     var tplCrop = `<fieldset>
//                     <input type="text" class="form-control input-sm" ng-model="posSearch" placeholder="Search here..."/>
//                     <br/>
//                     <div style="width: 100%; height: 60%; overflow-y: scroll;">
//                       <table class="table table-hover" style="font-size: 12px;">
//                         <tr>
//                           <td><strong>POSITION TITLE</strong></td>
//                         </tr>
//                         <tr ng-repeat="pos in pr.position| filter: posSearch" style="cursor: pointer;" title="Select Position" ng-click="selectPos(pos.posID)">
//                           <td>{{ pos.posDes }}</td>
//                         </tr>
//                       </table>
//                     </div>
//                   </fieldset>`;
//     var template = angular.element(tplCrop);
//     var linkFn = $compile(template);
//     var html = linkFn($scope);

//     bootbox.dialog({
//       message: html,
//       title: "HRIS+: Personnel Requisition"
//     });
//   }

//   $scope.selectPos = function(id) {
//     $scope.pr.posID = id;
//     $scope.positionSpecs(id);
//     bootbox.hideAll();
//   }

//   function getReporting() {
//     adminFactory.getReporting($scope.userID).then(function(results) {
//       console.log(results.data[0]);
//       $scope.approvers = results.data[0];
//       $scope.approver = $scope.approvers[0].rid;

//     })
//   }

//   function checkNull(text) {
//     if (text == null) {
//       return "";
//     } else {
//       return text;
//     }
//   }
//   $scope.positionSpecs = function(id) {
//     console.log(id);
//     adminFactory.getposSpecs(id).then(function(results) {

//       console.log(results);

//       $scope.pr.educ1 = checkNull(results.data.educ1);
//       $scope.pr.educ2 = checkNull(results.data.educ2);
//       $scope.pr.educ3 = checkNull(results.data.educ3);
//       $scope.pr.exp1 = checkNull(results.data.work1);
//       $scope.pr.exp2 = checkNull(results.data.work2);
//       $scope.pr.exp3 = checkNull(results.data.work3);
//       $scope.pr.license1 = checkNull(results.data.license1);
//       $scope.pr.license2 = checkNull(results.data.license2);
//       $scope.pr.license3 = "";
//       $scope.pr.skill1 = checkNull(results.data.skills1);
//       $scope.pr.skill2 = checkNull(results.data.skills2);
//       $scope.pr.skill3 = checkNull(results.data.skills3);
//       $scope.pr.char1 = checkNull(results.data.personal1);
//       $scope.pr.char2 = checkNull(results.data.personal2);
//       $scope.pr.char3 = checkNull(results.data.personal3);

//       console.log($scope.pr);
//     })
//   }

//   $scope.i1 = [{
//     color: 'ffff'
//   }, {
//     color: 'ffff'
//   }, {
//     color: 'ffff'
//   }, {
//     color: 'ffff'
//   }, {
//     color: 'ffff'
//   }];
//   $scope.i2 = [{
//     color: 'ffff'
//   }, {
//     color: 'ffff'
//   }, {
//     color: 'ffff'
//   }, {
//     color: 'ffff'
//   }, {
//     color: 'ffff'
//   }];
//   $scope.i3 = [{
//     color: 'ffff'
//   }, {
//     color: 'ffff'
//   }, {
//     color: 'ffff'
//   }, {
//     color: 'ffff'
//   }, {
//     color: 'ffff'
//   }];
//   $scope.i4 = [{
//     color: 'ffff'
//   }, {
//     color: 'ffff'
//   }, {
//     color: 'ffff'
//   }, {
//     color: 'ffff'
//   }, {
//     color: 'ffff'
//   }];
//   $scope.i5 = [{
//     color: 'ffff'
//   }, {
//     color: 'ffff'
//   }, {
//     color: 'ffff'
//   }, {
//     color: 'ffff'
//   }, {
//     color: 'ffff'
//   }];
//   $scope.i6 = [{
//     color: 'ffff'
//   }, {
//     color: 'ffff'
//   }, {
//     color: 'ffff'
//   }, {
//     color: 'ffff'
//   }, {
//     color: 'ffff'
//   }];
//   $scope.i7 = [{
//     color: 'ffff'
//   }, {
//     color: 'ffff'
//   }, {
//     color: 'ffff'
//   }, {
//     color: 'ffff'
//   }, {
//     color: 'ffff'
//   }];
//   $scope.i8 = [{
//     color: 'ffff'
//   }, {
//     color: 'ffff'
//   }, {
//     color: 'ffff'
//   }, {
//     color: 'ffff'
//   }, {
//     color: 'ffff'
//   }];
//   $scope.i9 = [{
//     color: 'ffff'
//   }, {
//     color: 'ffff'
//   }, {
//     color: 'ffff'
//   }, {
//     color: 'ffff'
//   }, {
//     color: 'ffff'
//   }];
//   $scope.i10 = [{
//     color: 'ffff'
//   }, {
//     color: 'ffff'
//   }, {
//     color: 'ffff'
//   }, {
//     color: 'ffff'
//   }, {
//     color: 'ffff'
//   }];
//   $scope.i11 = [{
//     color: 'ffff'
//   }, {
//     color: 'ffff'
//   }, {
//     color: 'ffff'
//   }, {
//     color: 'ffff'
//   }, {
//     color: 'ffff'
//   }];
//   $scope.i12 = [{
//     color: 'ffff'
//   }, {
//     color: 'ffff'
//   }, {
//     color: 'ffff'
//   }, {
//     color: 'ffff'
//   }, {
//     color: 'ffff'
//   }];
//   $scope.i13 = [{
//     color: 'ffff'
//   }, {
//     color: 'ffff'
//   }, {
//     color: 'ffff'
//   }, {
//     color: 'ffff'
//   }, {
//     color: 'ffff'
//   }];
//   $scope.i14 = [{
//     color: 'ffff'
//   }];
//   $scope.feedback = {
//     q1: '',
//     q2: '',
//     q3: '',
//     q4: '',
//     q5: '',
//     q6: '',
//     q7: '',
//     q8: '',
//     q9: '',
//     q10: '',
//     q11: '',
//     q12: '',
//     q13: '',
//     q14: ''
//   };
//   $scope.vAccDate = '';
//   $scope.vDes = '';
//   $scope.profLicense = '';
//   $scope.nonProfLicense = '';
//   $scope.studentLicense = '';
//   $scope.remarksLicense = '';
//   $scope.remarksInterview = '';
//   $scope.reco = 'R';
//   $scope.startDate = '';
//   $scope.salary = '00.00';

//   $scope.selected = function(num, item, des) {
//     $scope.color = "d9d9d9";
//     //$scope.i1 = {c1: 'ffff', c2: 'ffff', c3: 'ffff', c4: 'ffff', c5: 'ffff'};
//     console.log($scope.feedback);
//     $x = 0;
//     while (4 >= $x) {
//       //console.log($scope.i1);
//       if ($x == num) {
//         if (item == 1) {
//           $scope.i1 = [{
//             color: 'ffff'
//           }, {
//             color: 'ffff'
//           }, {
//             color: 'ffff'
//           }, {
//             color: 'ffff'
//           }, {
//             color: 'ffff'
//           }];
//           $scope.i1[$x].color = "ccffcc";
//           $scope.feedback.q1 = des;
//         }
//         if (item == 2) {
//           $scope.i2 = [{
//             color: 'ffff'
//           }, {
//             color: 'ffff'
//           }, {
//             color: 'ffff'
//           }, {
//             color: 'ffff'
//           }, {
//             color: 'ffff'
//           }];
//           $scope.i2[$x].color = "ccffcc";
//           $scope.feedback.q2 = des;
//         }
//         if (item == 3) {
//           $scope.i3 = [{
//             color: 'ffff'
//           }, {
//             color: 'ffff'
//           }, {
//             color: 'ffff'
//           }, {
//             color: 'ffff'
//           }, {
//             color: 'ffff'
//           }];
//           $scope.i3[$x].color = "ccffcc";
//           $scope.feedback.q3 = des;
//         }
//         if (item == 4) {
//           $scope.i4 = [{
//             color: 'ffff'
//           }, {
//             color: 'ffff'
//           }, {
//             color: 'ffff'
//           }, {
//             color: 'ffff'
//           }, {
//             color: 'ffff'
//           }];
//           $scope.i4[$x].color = "ccffcc";
//           $scope.feedback.q4 = des;
//         }
//         if (item == 5) {
//           $scope.i5 = [{
//             color: 'ffff'
//           }, {
//             color: 'ffff'
//           }, {
//             color: 'ffff'
//           }, {
//             color: 'ffff'
//           }, {
//             color: 'ffff'
//           }];
//           $scope.i5[$x].color = "ccffcc";
//           $scope.feedback.q5 = des;
//         }
//         if (item == 6) {
//           $scope.i6 = [{
//             color: 'ffff'
//           }, {
//             color: 'ffff'
//           }, {
//             color: 'ffff'
//           }, {
//             color: 'ffff'
//           }, {
//             color: 'ffff'
//           }];
//           $scope.i6[$x].color = "ccffcc";
//           $scope.feedback.q6 = des;
//         }
//         if (item == 7) {
//           $scope.i7 = [{
//             color: 'ffff'
//           }, {
//             color: 'ffff'
//           }, {
//             color: 'ffff'
//           }, {
//             color: 'ffff'
//           }, {
//             color: 'ffff'
//           }];
//           $scope.i7[$x].color = "ccffcc";
//           $scope.feedback.q7 = des;
//         }
//         if (item == 8) {
//           $scope.i8 = [{
//             color: 'ffff'
//           }, {
//             color: 'ffff'
//           }, {
//             color: 'ffff'
//           }, {
//             color: 'ffff'
//           }, {
//             color: 'ffff'
//           }];
//           $scope.i8[$x].color = "ccffcc";
//           $scope.feedback.q8 = des;
//         }
//         if (item == 9) {
//           $scope.i9 = [{
//             color: 'ffff'
//           }, {
//             color: 'ffff'
//           }, {
//             color: 'ffff'
//           }, {
//             color: 'ffff'
//           }, {
//             color: 'ffff'
//           }];
//           $scope.i9[$x].color = "ccffcc";
//           $scope.feedback.q9 = des;
//         }
//         if (item == 10) {
//           $scope.i10 = [{
//             color: 'ffff'
//           }, {
//             color: 'ffff'
//           }, {
//             color: 'ffff'
//           }, {
//             color: 'ffff'
//           }, {
//             color: 'ffff'
//           }];
//           $scope.i10[$x].color = "ccffcc";
//           $scope.feedback.q10 = des;
//         }
//         if (item == 11) {
//           $scope.i11 = [{
//             color: 'ffff'
//           }, {
//             color: 'ffff'
//           }, {
//             color: 'ffff'
//           }, {
//             color: 'ffff'
//           }, {
//             color: 'ffff'
//           }];
//           $scope.i11[$x].color = "ccffcc";
//           $scope.feedback.q11 = des;
//         }
//         if (item == 12) {
//           $scope.i12 = [{
//             color: 'ffff'
//           }, {
//             color: 'ffff'
//           }, {
//             color: 'ffff'
//           }, {
//             color: 'ffff'
//           }, {
//             color: 'ffff'
//           }];
//           $scope.i12[$x].color = "ccffcc";
//           $scope.feedback.q12 = des;
//         }
//         if (item == 13) {
//           $scope.i13 = [{
//             color: 'ffff'
//           }, {
//             color: 'ffff'
//           }, {
//             color: 'ffff'
//           }, {
//             color: 'ffff'
//           }, {
//             color: 'ffff'
//           }];
//           $scope.i13[$x].color = "ccffcc";
//           $scope.feedback.q13 = des;
//         }
//         if (item == 14) {

//           if ($scope.i14[0].color != "ccffcc") {
//             $scope.i14[0].color = "ccffcc";
//             $scope.feedback.q14 = des;
//           } else {
//             $scope.i14[0].color = "ffff";
//             $scope.feedback.q14 = "";
//           }


//         }


//       }
//       $x++;
//     }
//     console.log($scope.i14[0].color);

//   }

//   $scope.submitInterview = function(date, salary) {
//     //$scope.vAccDate, vDes, profLicense, nonProfLicense, studentLicense, remarksLicense
//     console.log(date);

//     adminFactory.submitInterview($scope.applicantID, $scope.applicantName, $scope.positionID, $scope.positionDescription, $scope.feedback, $scope.vAccDate, $scope.vDes, $scope.profLicense, $scope.nonProfLicense, $scope.studentLicense, $scope.remarksLicense, $scope.remarksInterview, $scope.reco, date, salary, $scope.userName, $scope.userID).then(function(results) {
//       console.log(results.data);
//       if (results.data = '"success"') {
//         bootbox.alert("Done");
//       } else {
//         bootbox.alert("Something wrong");
//       }
//     })
//     //console.log($scope.positionID);
//   }

//   $scope.interview = function(appID, name, posID, posDes) {
//     //$state.go('application-personnel-requisition-candidates', {'posID' : id, 'posDes' : des, 'cand' : results.data});
//     console.log(posID);
//     $state.go('application-interview-form', {
//       'id': appID,
//       'name': name,
//       'posID2': posID,
//       'posDes': posDes
//     });


//   }

//   $scope.submitPR = function(pr, status, approver) {
// 	console.log(pr, status, approver);
//     console.log(pr.noRequired);
//     //bootbox.alert("Please Wait . . . . ");

//     bootbox.dialog({
//       message: "Please Wait . . . . ",
//       closeButton: false
//     });

//     console.log("DONE");
//     pr.dateNeeded = moment(pr.dateNeeded).format("YYYY-MM-DD");
//     console.log(pr, $scope.userID, $scope.userName, status, approver)
//     adminFactory.submitPR(pr, $scope.userID, $scope.userName, status, approver).then(function(result) {
//       console.log(result);
//       if (status == 'A') {
//         msg = "Saved!";
//       } else {
//         msg = " " + result.data;
//         adminFactory.emailPR($scope.userName, pr.posID, pr.noRequired, approver, status).success(function(res) {
//           console.log(res);
//           bootbox.alert(" " + res);
//         }).error(function() {
//           console.log("error");
//         });
//       }
//       bootbox.hideAll();
//       bootbox.alert(" " + msg);
//       $state.go("application-personnel-requisition");
//     })
//   }

//   function dispPR() {
//     cfpLoadingBar.start();
//     adminFactory.getPR($scope.userID, $scope.search.statusType).then(function(result) {
//       $scope.prApps = result.data;
//       console.log(result);
//       cfpLoadingBar.complete();
//     })
//   }
//   $scope.statusChange = function(status) {
//     cfpLoadingBar.start();
//     adminFactory.getPR($scope.userID, status).then(function(result) {
//       $scope.prApps = result.data;
//       console.log(result);
//       cfpLoadingBar.complete();
//     })
//   }

//   function nullCheck($val) {
//     if ($val) {
//       return $val;
//     } else {
//       return '';
//     }
//   }
//   $scope.dispDetails = function(id) {
//     console.log(id);
//     adminFactory.prDetails(id).then(function(results) {
//       console.log(results.data);
//       $det = results.data[0];
//       if ($det['pr_emp_status'] == 'C') {
//         $status = 'Casual';
//       } else if ($det['pr_emp_status'] == 'PB') {
//         $status = 'Probationary';
//       } else if ($det['pr_emp_status'] == 'PR') {
//         $status = 'Project';
//       } else if ($det['pr_emp_status'] == 'PT') {
//         $status = 'Part-Time';
//       } else if ($det['pr_emp_status'] == 'A') {
//         $status = 'Agency';
//       }else if ($det['pr_emp_status'] == 'R') {
//         $status = 'Regular/Contractual';
//       } else {
//         $status = 'Others';
//       }
//       if ($det['pr_status'] != 'N' && $det['pr_status'] != 'A') {
//         bootbox.dialog({
//           animate: true,
//           size: "large",
//           message: '<fieldset><div><h4><img src="contents/images/' + $det['pr_comp_id'] + '.png" /> &nbsp &nbsp PERSONNEL REQUISITION</h4></div><div class="col-xs-12 col-sm-12 col-md-2"><h5>PR ID </h5><input type="text" class="form-control input-sm" value="' + $det['id'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-4"><h5>Requisitioning Division </h5><input type="text" class="form-control input-sm" value="' + $det['pr_div_des'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-6"><h5>Requisitioning Department </h5><input type="text" class="form-control input-sm" value="' + $det['pr_dept_des'] + '" readonly/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-6"><h5>Position Title </h5><input type="text" class="form-control input-sm" value="' + $det['pr_position_des'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Status </h5><input type="text" class="form-control input-sm" value="' + $status + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>If others </h5><input type="text" class="form-control input-sm" value="' + $det['pr_emp_oth_status'] + '" readonly/></div>' +

            
//             '<div class="col-xs-12 col-sm-12 col-md-3"><h5>Employment Type </h5><input type="text" class="form-control input-sm" value="' + $det['pr_emp_type'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Under Probation </h5><input type="text" class="form-control input-sm" value="' + $det['pr_under_probi'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Assigned To Project</h5><input type="text" class="form-control input-sm" value="' + $det['pr_ass_to_proj'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Project Name </h5><input type="text" class="form-control input-sm" value="' + $det['pr_proj_name'] + '" readonly/></div>' +

            
//             '<div class="col-xs-12 col-sm-12 col-md-3"><h5>Date Needed </h5><input type="text" class="form-control input-sm" value="' + $det['pr_date_need'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>No. Required </h5><input type="text" class="form-control input-sm" value="' + $det['pr_num_rqrd'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Age Range </h5><input type="text" class="form-control input-sm" value="' + $det['pr_age_range'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Sex </h5><input type="text" class="form-control input-sm" value="' + $det['pr_sex'] + '" readonly/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-12"><h5>Reason for Request</h5><input type="text" class="form-control input-sm" value="' + $det['pr_reason_rqst'] + '" readonly/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-12"><h5></h5><input type="text" class="form-control input-sm" value="' + $det['pr_reason_rqst_dtl'] + '" readonly/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-12"><br/></div><div class="page-header"><h4>Job Specification</h4></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-2"><h5>EDUCATION</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_educ1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_educ2'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_educ3'] + '" readonly/><br/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-2"><h5>WORK EXPERIENCE</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_wrk_exp1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_wrk_exp2'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_wrk_exp3'] + '" readonly/><br/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-2"><h5>LICENSING REQUIREMENTS</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_licensing_req1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_licensing_req2'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_licensing_req3'] + '" readonly/><br/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-2"><h5>SKILLS/ABILITIES</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_skills'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_skills_1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_skills_2'] + '" readonly/><br/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-2"><h5>PERSONAL CHARACTERISTICS</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_personal_char'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_personal_char_1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_personal_char_2'] + '" readonly/></div>' +
//             '</fieldset>',
//           title: "HRIS+",
//           buttons: {
//             print: {
//               label: "Print",
//               className: "btn btn-primary",
//               callback: function() {
//                 newWin = window.open("");
//                 newWin.document.write('<html><head><style>table, th, td { border-collapse: collapse; font-size: 90%;} </style></head>' +
//                   '<body><div><img src="contents/images/' + $det['pr_comp_id'] + '.png" /> &nbsp &nbsp PERSONNEL REQUISITION</div><br/><table width="100%" border="1"><tr style="height:30px"><td width="30%" >PR ID: ' + $det['id'] + '</td><td width="40%">Requisitioning Division: ' + $det['pr_div_des'] + '</td><td width="50%" colspan="2">Requisitioning Department: ' + $det['pr_dept_des'] + '</td></tr>' +
//                   '<tr style="height:30px"><td width="30%" colspan="2">Position Title: ' + $det['pr_position_des'] + '</td><td width="50%" colspan="2">Status: ' + $status + '&nbsp &nbsp' + $det['pr_emp_oth_status'] + '</td></tr>' +
//                   '<tr style="height:30px"><td width="25%">Date Needed: ' + $det['pr_date_need'] + '</td><td width="25%">Number Required: ' + $det['pr_num_rqrd'] + '</td><td width="25%">Age Range: ' + $det['pr_age_range'] + '</td><td width="25%">Sex: ' + $det['pr_sex'] + '</td></tr>' +
//                   '<tr><td width="100%" colspan="4">Reason for Request: <br/> &nbsp &nbsp &nbsp &nbsp &nbsp &nbsp' + $det['pr_reason_rqst'] + ' <br/> &nbsp &nbsp &nbsp &nbsp &nbsp &nbsp &nbsp &nbsp &nbsp &nbsp' + $det['pr_reason_rqst_dtl'] + ' &nbsp</td></tr>' +
//                   '<tr><td width="100%" colspan="4"><br/>JOB SPECIFICATION <br/><br/><table width="100%" border="0" style="font-size:15px">' +
//                   '<tr><td width="35%">EDUCATION</td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_educ1']) + '<br/> </td><td width="3%"></td></tr>' +
//                   '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_educ2']) + '<br/> </td><td width="3%"></td></tr>' +
//                   '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_educ3']) + '<br/> </td><td width="3%"></td></tr>' +
//                   '<tr><td width="35%"><br/>WORK EXPERIENCE</td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;"><br/>' + nullCheck($det['pr_wrk_exp1']) + '<br/> </td><td width="3%"></td></tr>' +
//                   '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_wrk_exp2']) + '<br/> </td><td width="3%"></td></tr>' +
//                   '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_wrk_exp3']) + '<br/> </td><td width="3%"></td></tr>' +
//                   '<tr><td width="35%"><br/>LICENSING REQUIREMENTS</td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;"><br/>' + nullCheck($det['pr_licensing_req1']) + '<br/> </td><td width="3%"></td></tr>' +
//                   '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_licensing_req2']) + '<br/> </td><td width="3%"></td></tr>' +
//                   '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_licensing_req3']) + '<br/> </td><td width="3%"></td></tr>' +
//                   '<tr><td width="35%"><br/>SKILLS/ABILITIES</td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;"><br/>' + nullCheck($det['pr_skills']) + '<br/> </td><td width="3%"></td></tr>' +
//                   '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_skills_1']) + '<br/> </td><td width="3%"></td></tr>' +
//                   '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_skills_2']) + '<br/> </td><td width="3%"></td></tr>' +
//                   '<tr><td width="35%"><br/>PERSONAL CHARACTERISTICS</td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;"><br/>' + nullCheck($det['pr_personal_char']) + '<br/> </td><td width="3%"></td></tr>' +
//                   '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_personal_char_1']) + '<br/> </td><td width="3%"></td></tr>' +
//                   '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_personal_char_2']) + '<br/> </td><td width="3%"></td></tr>' +
//                   '</table><br/><br/></td></tr>' +
//                   '<tr><td colspan="4"><table width="100%" style="font-size:15px; height:70px" ><tr><td align="right"><br/>Requested by: </td><td align="center"><br/><u>&nbsp &nbsp &nbsp ' + $det['pr_req_by'] + ' &nbsp &nbsp &nbsp </u><br/> Signature Over Printed Name</td><td align="right"><br/>Recommended by: </td><td align="center"><br/><u>&nbsp &nbsp &nbsp ' + $det['pr_rcmd_by'] + ' &nbsp &nbsp &nbsp </u><br/> Signature Over Printed Name</td></tr></table></td></tr>' +
//                   '<tr><td colspan="4" align="center"><br/>FOR HR USE ONLY <table width="100%" style="font-size:15px"><tr><td align="center"><br/>Date: ___________________</td><td align="center"><br/>Recommending Approval <br/><br/> _______________________ <br/> OD - HR Manager <br/> Signature Over Printed Name </td><td align="center"><br/>Approved by <br/><br/> _______________________ <br/> Department Head <br/> Signature Over Printed Name </td></tr>' +
//                   '<tr><td colspan="3" align="right" style="font-size:10px;""><br/>Form No. HRM-006(Rev. 2, effective 20 February 2006)</td></tr></table></td></tr></table>' +
//                   '</body></html>');
//                 newWin.print();
//                 newWin.close();
//                 return true;
//               }
//             },
//             close: {
//               label: "Close",
//               className: "btn btn-primary",
//               callback: function() {

//                 return true;
//               }
//             }
//           }
//         });
//       } else if ($det['pr_status'] == 'A') {
//         bootbox.dialog({
//           animate: true,
//           size: "large",
//           message: '<fieldset><div><h4><img src="contents/images/' + $det['pr_comp_id'] + '.png" /> &nbsp &nbsp PERSONNEL REQUISITION</h4></div><div class="col-xs-12 col-sm-12 col-md-2"><h5>PR ID </h5><input type="text" class="form-control input-sm" value="' + $det['id'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-4"><h5>Requisitioning Division </h5><input type="text" class="form-control input-sm" value="' + $det['pr_div_des'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-6"><h5>Requisitioning Department </h5><input type="text" class="form-control input-sm" value="' + $det['pr_dept_des'] + '" readonly/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-6"><h5>Position Title </h5><input type="text" class="form-control input-sm" value="' + $det['pr_position_des'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Status </h5><input type="text" class="form-control input-sm" value="' + $status + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>If others </h5><input type="text" class="form-control input-sm" value="' + $det['pr_emp_oth_status'] + '" readonly/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-3"><h5>Date Needed </h5><input type="text" class="form-control input-sm" value="' + $det['pr_date_need'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>No. Required </h5><input type="text" class="form-control input-sm" value="' + $det['pr_num_rqrd'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Age Range </h5><input type="text" class="form-control input-sm" value="' + $det['pr_age_range'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Sex </h5><input type="text" class="form-control input-sm" value="' + $det['pr_sex'] + '" readonly/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-12"><h5>Reason for Request</h5><input type="text" class="form-control input-sm" value="' + $det['pr_reason_rqst'] + '" readonly/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-12"><h5></h5><input type="text" class="form-control input-sm" value="' + $det['pr_reason_rqst_dtl'] + '" readonly/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-12"><br/></div><div class="page-header"><h4>Job Specification</h4></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-2"><h5>EDUCATION</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_educ1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_educ2'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_educ3'] + '" readonly/><br/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-2"><h5>WORK EXPERIENCE</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_wrk_exp1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_wrk_exp2'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_wrk_exp3'] + '" readonly/><br/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-2"><h5>LICENSING REQUIREMENTS</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_licensing_req1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_licensing_req2'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_licensing_req3'] + '" readonly/><br/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-2"><h5>SKILLS/ABILITIES</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_skills'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_skills_1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_skills_2'] + '" readonly/><br/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-2"><h5>PERSONAL CHARACTERISTICS</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_personal_char'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_personal_char_1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_personal_char_2'] + '" readonly/></div>' +
//             '</fieldset>',
//           title: "HRIS+",
//           buttons: {
//             submit: {
//               label: "Submit",
//               className: "btn btn-primary",
//               callback: function() {
//                 adminFactory.activeToSubmitPR(id, 'N').then(function(results) {
//                   bootbox.alert("" + results.data);
//                   dispPR();
//                 });
//                 return true;
//               }
//             },
//             cancel: {
//               label: "Cancel Request",
//               className: "btn btn-danger",
//               callback: function() {
//                 bootbox.confirm("Are you sure you want to cancel this application?", function(result) {
//                   if (result == true) {
//                     adminFactory.activeToSubmitPR(id, 'C').then(function(results) {
//                       bootbox.alert("" + results.data);
//                       dispPR();
//                     });
//                     console.log("Cancelled !");
//                   }
//                 })
//                 return true;
//               }
//             }

//           }
//         });
//       } else {
//         bootbox.dialog({
//           animate: true,
//           size: "large",
//           message: '<fieldset><div><h4><img src="contents/images/' + $det['pr_comp_id'] + '.png" /> &nbsp &nbsp PERSONNEL REQUISITION</h4></div><div class="col-xs-12 col-sm-12 col-md-2"><h5>PR ID </h5><input type="text" class="form-control input-sm" value="' + $det['id'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-4"><h5>Requisitioning Division </h5><input type="text" class="form-control input-sm" value="' + $det['pr_div_des'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-6"><h5>Requisitioning Department </h5><input type="text" class="form-control input-sm" value="' + $det['pr_dept_des'] + '" readonly/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-6"><h5>Position Title </h5><input type="text" class="form-control input-sm" value="' + $det['pr_position_des'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Status </h5><input type="text" class="form-control input-sm" value="' + $status + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>If others </h5><input type="text" class="form-control input-sm" value="' + $det['pr_emp_oth_status'] + '" readonly/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-3"><h5>Date Needed </h5><input type="text" class="form-control input-sm" value="' + $det['pr_date_need'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>No. Required </h5><input type="text" class="form-control input-sm" value="' + $det['pr_num_rqrd'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Age Range </h5><input type="text" class="form-control input-sm" value="' + $det['pr_age_range'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Sex </h5><input type="text" class="form-control input-sm" value="' + $det['pr_sex'] + '" readonly/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-12"><h5>Reason for Request</h5><input type="text" class="form-control input-sm" value="' + $det['pr_reason_rqst'] + '" readonly/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-12"><h5></h5><input type="text" class="form-control input-sm" value="' + $det['pr_reason_rqst_dtl'] + '" readonly/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-12"><br/></div><div class="page-header"><h4>Job Specification</h4></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-2"><h5>EDUCATION</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_educ1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_educ2'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_educ3'] + '" readonly/><br/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-2"><h5>WORK EXPERIENCE</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_wrk_exp1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_wrk_exp2'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_wrk_exp3'] + '" readonly/><br/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-2"><h5>LICENSING REQUIREMENTS</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_licensing_req1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_licensing_req2'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_licensing_req3'] + '" readonly/><br/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-2"><h5>SKILLS/ABILITIES</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_skills'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_skills_1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_skills_2'] + '" readonly/><br/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-2"><h5>PERSONAL CHARACTERISTICS</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_personal_char'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_personal_char_1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_personal_char_2'] + '" readonly/></div>' +
//             '</fieldset>',
//           title: "HRIS+",
//           buttons: {
//             submit: {
//               label: "Close",
//               className: "btn btn-primary",
//               callback: function() {

//                 return true;
//               }
//             }

//           }
//         });



//       }

//     })
//   }

//   $scope.prLog = function(id) {
//     adminFactory.getPRLog(id).then(function(results) {

//       $logLenght = results.data.length - 1;
//       x = 0;
//       $disp = "";
//       while ($logLenght >= x) {
//         $disp = $disp + "<tr><td>" + results.data[x]['pr_date_updated'] + "</td><td>" + results.data[x]['pr_update_by'] + "</td>" + "<td>" + results.data[x]['pr_history'] + "</td></tr>"
//         x++;
//       }

//       bootbox.dialog({
//         message: "<fieldset><table class='table'><tr><td>Date Updated</td><td>Updated by</td><td>History</td></tr>" +
//           $disp + "</table></fieldset>",
//         title: "HRIS+",
//         size: "large",
//         buttons: {
//           yes: {
//             label: "Okay",
//             className: "btn btn-primary btn-sm",
//             callback: function() {

//               return true;
//             }
//           }
//         }
//       });



//     })
//   }

//   $scope.pos = function(id, des) {
//     $scope.posID = id;
//     $scope.posDescription = des;
//     console.log($scope.posID);
//     adminFactory.prApplicants(id).then(function(results) {
//       console.log(results.data);
//       if (results.data.length != 0) {
//         $state.go('application-personnel-requisition-candidates', {
//           'posID': id,
//           'posDes': des,
//           'cand': results.data
//         });

//       } else {
//         bootbox.alert("No available candidate for this position");
//       }


//     })
//   }


//   $scope.viewCandidate = function(appID, lname, fname, mname, age, dob, status, sex, religion, drive, phone, email, address) {

//     adminFactory.applicantDetails(appID).then(function(results) {
//       console.log(results);

//       $scope.data3 = "<tr><td colspan='4'>No Data</td></tr>";
//       $data3Length = results.data.data3.length - 1;
//       $x = 0;
//       if ($data3Length > 0) {
//         $scope.data3 = "";
//         while ($data3Length >= $x) {
//           $scope.data3 = $scope.data3 + '<tr><td>' + results.data.data3[$x]['app_edu_level'] + '</td><td>' + results.data.data3[$x]['app_edu_name'] + '</td><td>' + results.data.data3[$x]['app_grad_year'] + '</td><td>' + results.data.data3[$x]['app_course'] + '</td></tr>';
//           $x++;
//         }
//       }

//       $scope.data4 = "<tr><td colspan='2'>No Data</td></tr>";
//       $data4Length = results.data.data4.length - 1;
//       $x = 0;
//       if ($data4Length > 0) {
//         while ($data4Length >= $x) {
//           $scope.data4 = $scope.data4 + '<tr><td>' + results.data.data4[$x]['app_awards_des'] + '</td><td>' + results.data.data4[$x]['app_year'] + '</td></tr>';
//           $x++;
//         }
//       }

//       $scope.data5 = "<tr><td colspan='4'>No Data</td></tr>";
//       $data5Length = results.data.data5.length - 1;
//       $x = 0;
//       if ($data5Length > 0) {
//         $scope.data5 = "";
//         while ($data5Length >= $x) {
//           $scope.data5 = $scope.data5 + '<tr><td>' + results.data.data5[$x]['app_exam_des'] + '</td><td>' + results.data.data5[$x]['app_rating'] + '</td><td>' + results.data.data5[$x]['app_exam_date'] + '</td><td>' + results.data.data5[$x]['app_exam_place'] + '</td><tr>';
//           $x++;
//         }
//       }


//       $scope.data7 = "<tr><td colspan='5'>No Data</td></tr>";
//       $data7Length = results.data.data7.length - 1;
//       $x = 0;
//       if ($data7Length > 0) {
//         $scope.data7 = "";
//         while ($data7Length >= $x) {
//           $scope.data7 = $scope.data7 + '<tr><td>' + results.data.data7[$x]['app_emp_name'] + '</td><td>' + results.data.data7[$x]['app_last_post'] + '</td><td>' + results.data.data7[$x]['app_employ_f'] + ' to ' + results.data.data7[$x]['app_employ_t'] + '</td><td>' + results.data.data7[$x]['app_salary'] + '</td><td>' + results.data.data7[$x]['app_responsibility'] + '</td></tr>';
//           $x++;
//         }
//       }


//       $scope.data8 = "<tr><td colspan='4'>No Data</td></tr>";
//       $data8Length = results.data.data8.length - 1;
//       $x = 0;
//       if ($data8Length > 0) {
//         $scope.data8 = "";
//         while ($data8Length >= $x) {
//           $scope.data8 = $scope.data8 + '<tr><td>' + results.data.data8[$x]['app_title'] + '</td><td>' + results.data.data8[$x]['app_conducted_by'] + '</td><td>' + results.data.data8[$x]['app_date'] + '</td><td>' + results.data.data8[$x]['app_where'] + '</td></tr>';
//           $x++;
//         }
//       }

//       $scope.data9 = "<tr><td colspan='3'>No Data</td></tr>";
//       $data9Length = results.data.data9.length - 1;
//       $x = 0;
//       if ($data9Length > 0) {
//         $scope.data9 = "";
//         while ($data9Length >= $x) {
//           $scope.data9 = $scope.data9 + '<tr><td>' + results.data.data9[$x]['app_ref_name'] + '</td><td>' + results.data.data9[$x]['app_ref_add'] + ' / ' + results.data.data9[$x]['app_ref_contact'] + '</td><td>' + results.data.data9[$x]['app_designation'] + '</td></tr>';
//           $x++;
//         }
//       }

//       $scope.appLog = "<tr><td colspan = '3'>No Data</td></tr>";
//       adminFactory.getAppLog(appID).then(function(appLog) {
//         $appLog = appLog.data.length - 1;
//         $isTentative = false;
//         if ($appLog >= 0) {
//           $x = 0;
//           $scope.appLog = "";

//           while ($appLog >= $x) {
//             if (appLog.data[$x]['e_status'] == 'X') {
//               $logstatus = 'Confirmed';
//             } else {
//               $logstatus = 'Tentative';
//               $isTentative = true;
//             }
//             $scope.appLog = $scope.appLog + "<tr><td>" + appLog.data[$x]['data_created'] + "</td><td>" + appLog.data[$x]['e_remarks'] + "</td><td>Dated from " + appLog.data[$x]['e_date_f'] + " " + appLog.data[$x]['e_time_f'] + " to " + appLog.data[$x]['e_date_t'] + " " + appLog.data[$x]['e_time_t'] + " at " + appLog.data[$x]['e_room_des'] + "</td><td>" + $logstatus + "</td></tr>";
//             $x++;
//           }
//           console.log($scope.appLog);
//         }



//         bootbox.dialog({
//           message: "<fieldset><div class='col-md-12'>" +
//             "<div class='col-xs-12 col-sm-12 col-md-2'><img src='contents/images/applicants/" + appID + ".png' width='100px' height='90px'/></div>" +
//             "<div class='col-xs-12 col-sm-12 col-md-10'><div style='width: 100%; height: 60%; overflow-y: scroll;'><table class='table' width='100%'><tr style='background-color:#d9d9d9'><td colspan='4'>Personal Data</td></tr><tr><td width='15%'>Name :</td><td colspan='3'>" + fname + " " + mname + " " + lname + "</td></tr>" +
//             "<tr><td width='15%'>Age :</td><td width='35%'>" + age + "</td><td width='15%'>DOB :</td><td width='35%'>" + dob + "</td></tr>" +
//             "<tr><td width='15%'>Status :</td><td width='35%'>" + status + "</td><td width='15%'>Sex :</td><td width='35%'>" + sex + "</td></tr>" +
//             "<tr><td width='15%'>Religion :</td><td width='35%'>" + religion + "</td><td width='25%'>Driver's Lic.:</td><td width='20%'>" + drive + "</td></tr>" +
//             "<tr><td width='15%'>Phone :</td><td width='35%'>" + phone + "</td><td width='15%'>Email :</td><td width='35%'>" + email + "</td></tr>" +
//             "<tr><td width='15%'>Address :</td><td colspan='3'>" + address + "</td></tr></table>" +
//             "<table class='table'><tr style='background-color:#d9d9d9'><td colspan='4'>Educational Background</td></tr>" +
//             "<tr><th></th><th>Name of School / University</th><th>Year</th><th>Course</th></tr>" +
//             $scope.data3 + "</table>" +
//             "<table class='table'><tr style='background-color:#d9d9d9'><td colspan='2'>Scholarships / Awards</td></tr>" +
//             "<tr><th>Name of Scholarship / Awards</th><th>Year Recieved</th></tr>" +
//             $scope.data4 + "</table>" +
//             "<table class='table'><tr style='background-color:#d9d9d9'><td colspan='4'>Licensing Examination/s Taken</td></tr>" +
//             "<tr><th>Name of Examination</th><th>Rating</th><th>Date</th><th>Place</th></tr>" +
//             $scope.data5 + "</table>" +
//             "<table class='table' width='100%'><tr style='background-color:#d9d9d9'><td colspan='2'>Personality Traits</td></tr>" +
//             "<tr><td width='20%'>Strength</td><td>" + results.data.data6[0]['app_strength_a'] + "</td></tr>" +
//             "<tr><td width='20%'>Weaknesses</td><td>" + results.data.data6[0]['app_weakness_a'] + "</td></tr></table>" +
//             "<table class='table' width='100%'><tr style='background-color:#d9d9d9'><td>Additional Information</td></tr>" +
//             "<tr><td>Separated from a company with a cause : " + results.data.data6[0]['app_comp_sep'] + "</td></tr><tr><td>" + results.data.data6[0]['app_comp_sep_dtl'] + "</td></tr></table>" +
//             "<table class='table' width='100%'><tr style='background-color:#d9d9d9'><td>Driving Information</td></tr>" +
//             "<tr><td>Years of driving experience : " + results.data.data6[0]['app_drive_year'] + "</td></tr><tr><td>Involved in vehicular accident : " + results.data.data6[0]['app_drive_accident'] + "</td></tr><tr><td>" + results.data.data6[0]['app_drive_accident_dtl'] + "</td></tr></table>" +
//             "<table class='table' width='100%'><tr style='background-color:#d9d9d9'><td colspan='5'>Working Experience</td></tr>" +
//             "<tr><th>Employer's Name</th><th>Last Position Held</th><th>Date Employed</th><th>Last Salary Held</th><th>Responsibilities</th></tr>" +
//             $scope.data7 + "</table>" +
//             "<table class='table'><tr style='background-color:#d9d9d9'><td colspan='4'>Trainings Attended</td></tr>" +
//             "<tr><th>Title</th><th>Conducted by</th><th>Date</th><th>Where Held</th></tr>" +
//             $scope.data8 + "</table>" +
//             "<table class='table'><tr style='background-color:#d9d9d9'><td colspan='4'>Personal References</td></tr>" +
//             "<tr><th>Name</th><th>Address / Phone No. </th><th>Designation</th></tr>" +
//             $scope.data9 + "</table>" +
//             "</table></div></div>" +
//             "<table class='table'><tr style='background-color:#d9d9d9'><td colspan ='4'>Applicant Log</td></tr><tr><td>Date Update</td><td>Remarks</td><td>Details</td><td>Status</td></tr>" + $scope.appLog + "</table></div></fieldset>",
//           title: "Applicant # " + appID,
//           size: "large",
//           buttons: {
//             //if applicant is initialy scheduled by the HR
//             a: {
//               label: "Confirm Interview Schedule",
//               className: "btn btn-primary",
//               callback: function() {
//                 if ($isTentative == true) {
//                   adminFactory.updateEPlanner(appID).then(function(eplanner) {
//                     console.log(eplanner);
//                     bootbox.alert("Interview Schedule successfuly confirmed!");
//                   })
//                 } else {
//                   bootbox.alert("Nothing to Confirm");
//                 }
//                 return true;
//               }
//             },
//             //if applicant is initialy scheduled by the HR
//             /*c: {
//               label: "Change Interview Schedule",
//               className: "btn btn-danger btn-sm",
//               callback: function() {

//                 return true;
//               }
//             },*/

//           }
//         });
//       })
//     })
//   }
// })


// app.controller('prApprovalController', function($scope, $state, authService, adminFactory, cfpLoadingBar) {

//   $scope.userID = authService.authentication.userAccount;
//   $scope.userName = authService.authentication.userFName + " " + authService.authentication.userMName + " " + authService.authentication.userLName;
//   $scope.compID = authService.authentication.compID;
//   console.log($scope.compID);
//   $scope.rtable = authService.authentication.rtable;
//   $scope.rno = authService.authentication.rno;

//   $scope.search = [{
//     statusType: "N",
//     value: "New Application"
//   }, {
//     statusType: "DPR",
//     value: "Recommended by Division Head"
//   }, {
//     statusType: "R",
//     value: "Approved"
//     //value: "For Final Approval"
//   }, {
//     statusType: "X",
//     value: "Received"
//     //value: "Approved"
//   }, {
//     statusType: "D",
//     value: "Disapproved"
//   }, {
//     statusType: "CL",
//     value: "Closed"
//   }];

//   $scope.search.statusType = "N";

//   init();

//   function init() {

//     var authData = [];
//     authService.fillAuthData();
//     authData = authService.authentication;
//     if (authData.isAuth && (authData.position != 'rnkNfile')) {
//       //Allow 
//     } else {
//       bootbox.alert("You are not Authorized to access the page!", function() {
//         return true;
//       });
//       $state.go('home');
//     }
//   };


//   getPR($scope.search.statusType);
  
//   function getPR(status) {
//     cfpLoadingBar.start();
//     $isPres = false;
//     if (authService.authentication.position == 'dh') {
//   		$scope.search.statusType = "DPR";
// 		  status = "DPR";
//       //$isPres = true;
//     }
//     console.log(status);
//     adminFactory.getPRApproval($scope.userID, $scope.rtable, $scope.rno, status, $isPres).then(function(results) {
//       $scope.pr_approvals = results.data;
//       console.log(results);
//       cfpLoadingBar.complete();
//     })
//   }
//   $scope.statusChange = function(status) {
//     cfpLoadingBar.start();
//     $isPres = false;
//     /*if (authService.authentication.position == 'dh') {
//   		$scope.search.statusType = "R";
//   		status = "R";
//       //$isPres = true;
//     }*/
//     adminFactory.getPRApproval($scope.userID, $scope.rtable, $scope.rno, status, $isPres).then(function(results) {
//       $scope.pr_approvals = results.data;
//       console.log(results);
//       cfpLoadingBar.complete();
//     })
//   }

//   $scope.cancelApp = function(id) {
//     adminFactory.updatePR(id, 'C', $scope.userName, $scope.userID).then(function(results) {
//       console.log(results);
//       getPR($scope.search.statusType);
//     })
//   }

//   $scope.dispDetails = function(id, status) {
//     console.log(id);
//     adminFactory.prDetails(id).then(function(results) {
//       console.log(results.data,"tommy");
//       $det = results.data[0];
//       if ($det['pr_emp_status'] == 'C') {
//         $Status = 'Casual';
//       } else if ($det['pr_emp_status'] == 'PB') {
//         $Status = 'Probationary';
//       } else if ($det['pr_emp_status'] == 'PR') {
//         $Status = 'Project';
//       } else if ($det['pr_emp_status'] == 'PT') {
//         $Status = 'Part-Time';
//       } else if ($det['pr_emp_status'] == 'A') {
//         $Status = 'Agency';
//       }else if ($det['pr_emp_status'] == 'R') {
//         $Status = 'Regular/Contractual';
//       } else {
//         $Status = 'Others';
//       }

//       console.log( $scope.position);
//       $scope.isConfirmed = $det['is_confirmed'];

     
//       $scope.divID =  $det['pr_div'];
//       $scope.deptID = $det['pr_dept'];
//       $scope.sectID = null;
//       if($det['pr_status']=='N'){
//         $scope.position = 'sh';
//       }else if($det['pr_status']=='DPR'){
//         $scope.position = 'dvh';
//       }else {
//         $scope.position = 'hr';
//       }
      
//       if($det['pr_emp_status'] != 'R'){
//         $det['pr_emp_type'] = "N/A";
//         $det['pr_ass_to_proj'] = "N/A";
//         $det['pr_proj_name'] = "N/A";
//         $det['pr_under_probi'] = "N/A";
//       }
  
//       adminFactory.getPRApprover($scope.position,  $scope.userID,$scope.compID, $scope.deptID, $scope.divID, $scope.sectID,$scope.isConfirmed ).then(function(result){
//         $scope.approver = result.data["approver_id"];
//         $scope.approverAlt = result.data["approver_id_alt"];
//         $scope.bothApprover = result.data["both_approver"];
        
//         console.log("tommy",status)
      
//       console.log("test10",$scope.userID,$scope.approver,$scope.position)
    
//       if (status == 'N' && ( ($scope.userID == $scope.approver && $scope.isConfirmed != 1) || ($scope.userID == $scope.approverAlt && $scope.isConfirmed != 2))) {
        
//         $scope.bothApprover = result.data["both_approver"];
//         console.log("isConfirmed",  $scope.isConfirmed,$scope.bothApprover);

//         if($scope.bothApprover == '1'){
//             $scope.isConfirmed = 3;
//             $status = 'DPR';
//         }else if($scope.bothApprover == '0' && $scope.isConfirmed == null){
//           if($scope.approver == $scope.userID){
//               $scope.isConfirmed = 1;
//               $status = 'N';
//           }else if($scope.approverAlt == $scope.userID){
//               $scope.isConfirmed = 2;
//               $status = 'N';

//           }

//         }else if($scope.bothApprover == '0' && $scope.isConfirmed == '1'){
//               $scope.isConfirmed = 3;
//               $status = 'DPR';
//         }else if($scope.bothApprover == '0' && $scope.isConfirmed == '2'){
//               $scope.isConfirmed = 3;
//               $status = 'DPR';
//         }

      

//         // console.log(id, $status, $scope.userName, $scope.userID,$scope.isConfirmed, "ito yung isesend");

//         bootbox.dialog({
//           animate: true,
//           size: "large",
//           message: '<fieldset><div><h4><img src="contents/images/' + $det['pr_comp_id'] + '.png" /> &nbsp &nbsp PERSONNEL REQUISITIONs</h4></div><div class="col-xs-12 col-sm-12 col-md-2"><h5>PR ID </h5><input type="text" class="form-control input-sm" value="' + $det['id'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-4"><h5>Requisitioning Division </h5><input type="text" class="form-control input-sm" value="' + $det['pr_div_des'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-6"><h5>Requisitioning Department </h5><input type="text" class="form-control input-sm" value="' + $det['pr_dept_des'] + '" readonly/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-6"><h5>Position Title </h5><input type="text" class="form-control input-sm" value="' + $det['pr_position_des'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Status </h5><input type="text" class="form-control input-sm" value="' + $Status + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>If others </h5><input type="text" class="form-control input-sm" value="' + $det['pr_emp_oth_status'] + '" readonly/></div>' +

//             '<div class="col-xs-12 col-sm-12 col-md-3"><h5>Employment Type </h5><input type="text" class="form-control input-sm" value="' + $det['pr_emp_type'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Under Probation </h5><input type="text" class="form-control input-sm" value="' + $det['pr_under_probi'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Assigned To Project</h5><input type="text" class="form-control input-sm" value="' + $det['pr_ass_to_proj'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Project Name </h5><input type="text" class="form-control input-sm" value="' + $det['pr_proj_name'] + '" readonly/></div>' +

//             '<div class="col-xs-12 col-sm-12 col-md-3"><h5>Date Needed </h5><input type="text" class="form-control input-sm" value="' + $det['pr_date_need'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>No. Required </h5><input type="text" class="form-control input-sm" value="' + $det['pr_num_rqrd'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Age Range </h5><input type="text" class="form-control input-sm" value="' + $det['pr_age_range'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Sex </h5><input type="text" class="form-control input-sm" value="' + $det['pr_sex'] + '" readonly/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-3"><h5>Date Needed </h5><input type="text" class="form-control input-sm" value="' + $det['pr_date_need'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>No. Required </h5><input type="text" class="form-control input-sm" value="' + $det['pr_num_rqrd'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Age Range </h5><input type="text" class="form-control input-sm" value="' + $det['pr_age_range'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Sex </h5><input type="text" class="form-control input-sm" value="' + $det['pr_sex'] + '" readonly/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-3"><h5>Date Needed </h5><input type="text" class="form-control input-sm" value="' + $det['pr_date_need'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>No. Required </h5><input type="text" class="form-control input-sm" value="' + $det['pr_num_rqrd'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Age Range </h5><input type="text" class="form-control input-sm" value="' + $det['pr_age_range'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Sex </h5><input type="text" class="form-control input-sm" value="' + $det['pr_sex'] + '" readonly/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-12"><h5>Reason for Request</h5><input type="text" class="form-control input-sm" value="' + $det['pr_reason_rqst'] + '" readonly/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-12"><h5></h5><input type="text" class="form-control input-sm" value="' + $det['pr_reason_rqst_dtl'] + '" readonly/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-12"><br/></div><div class="page-header"><h4>Job Specification</h4></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-2"><h5>EDUCATION</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_educ1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_educ2'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_educ3'] + '" readonly/><br/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-2"><h5>WORK EXPERIENCE</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_wrk_exp1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_wrk_exp2'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_wrk_exp3'] + '" readonly/><br/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-2"><h5>LICENSING REQUIREMENTS</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_licensing_req1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_licensing_req2'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_licensing_req3'] + '" readonly/><br/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-2"><h5>SKILLS/ABILITIES</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_skills'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_skills_1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_skills_2'] + '" readonly/><br/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-2"><h5>PERSONAL CHARACTERISTICS</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_personal_char'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_personal_char_1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_personal_char_2'] + '" readonly/></div>' +
//             '</fieldset>',
//           title: "HRIS+",
//           buttons: {
//             approve: {
//               label: "Recommend",
//               className: "btn btn-primary",
//               callback: function() {

//                 // $status = "DPR";
// 				        console.log($det);
//                 adminFactory.updatePR(id, $status, $scope.userName, $scope.userID,$scope.isConfirmed).then(function(results) {
// 					// adminFactory.emailPR($scope.userName, $det.pr_position_id, $det['pr_num_rqrd'], "", $status).success(function(res) {
// 					//   console.log(res);
// 					// }).error(function() {
// 					//   console.log("error");
// 					// });
//                   bootbox.alert("You have successfuly Recommended the PR Application");
//                   getPR($scope.search.statusType);
//                 })
//                 return true;
//               }
//             },
//             disapprove: {
//               label: "Disapprove",
//               className: "btn btn-danger",
//               callback: function() {
//                 $status = "D";
//                 adminFactory.updatePR(id, $status, $scope.userName, $scope.userID,4).then(function(results) {
//                   bootbox.alert("You have successfuly disapprove PR Application");
//                   getPR($scope.search.statusType);
//                 })
//                 return true;
//               }
//             }
//           }
//         });
//       } else if ( (status == 'DPR' ) &&  ( ($scope.userID == $scope.approver && $scope.isConfirmed != 1) || ($scope.userID == $scope.approverAlt && $scope.isConfirmed != 2))) {

//         $scope.bothApprover = result.data["both_approver"];
//         console.log("isConfirmed",  $scope.isConfirmed,$scope.bothApprover);

//         if($scope.bothApprover == '1'){
//             $scope.isConfirmed = 3;
//             $status = 'R';
//         }else if($scope.bothApprover == '0' && $scope.isConfirmed == null){
//           if($scope.approver == $scope.userID){
//               $scope.isConfirmed = 1;
//               $status = 'DPR';
//           }else if($scope.approverAlt == $scope.userID){
//               $scope.isConfirmed = 2;
//               $status = 'DPR';

//           }

//         }else if($scope.bothApprover == '0' && $scope.isConfirmed == '1'){
//               $scope.isConfirmed = 3;
//               $status = 'R';
//         }else if($scope.bothApprover == '0' && $scope.isConfirmed == '2'){
//               $scope.isConfirmed = 3;
//               $status = 'R';
//         }

        

//         // console.log(id, $status, $scope.userName, $scope.userID,$scope.isConfirmed, "ito yung isesend");
//         bootbox.dialog({
//           animate: true,
//           size: "large",
//           message: '<fieldset><div><h4><img src="contents/images/' + $det['pr_comp_id'] + '.png" /> &nbsp &nbsp PERSONNEL REQUISITION</h4></div><div class="col-xs-12 col-sm-12 col-md-2"><h5>PR ID </h5><input type="text" class="form-control input-sm" value="' + $det['id'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-4"><h5>Requisitioning Division </h5><input type="text" class="form-control input-sm" value="' + $det['pr_div_des'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-6"><h5>Requisitioning Department </h5><input type="text" class="form-control input-sm" value="' + $det['pr_dept_des'] + '" readonly/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-6"><h5>Position Title </h5><input type="text" class="form-control input-sm" value="' + $det['pr_position_des'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Status </h5><input type="text" class="form-control input-sm" value="' + $Status + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>If others </h5><input type="text" class="form-control input-sm" value="' + $det['pr_emp_oth_status'] + '" readonly/></div>' +
            
//             '<div class="col-xs-12 col-sm-12 col-md-3"><h5>Employment Type </h5><input type="text" class="form-control input-sm" value="' + $det['pr_emp_type'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Under Probation </h5><input type="text" class="form-control input-sm" value="' + $det['pr_under_probi'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Assigned To Project</h5><input type="text" class="form-control input-sm" value="' + $det['pr_ass_to_proj'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Project Name </h5><input type="text" class="form-control input-sm" value="' + $det['pr_proj_name'] + '" readonly/></div>' +

//             '<div class="col-xs-12 col-sm-12 col-md-3"><h5>Date Needed </h5><input type="text" class="form-control input-sm" value="' + $det['pr_date_need'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>No. Required </h5><input type="text" class="form-control input-sm" value="' + $det['pr_num_rqrd'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Age Range </h5><input type="text" class="form-control input-sm" value="' + $det['pr_age_range'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Sex </h5><input type="text" class="form-control input-sm" value="' + $det['pr_sex'] + '" readonly/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-12"><h5>Reason for Request</h5><input type="text" class="form-control input-sm" value="' + $det['pr_reason_rqst'] + '" readonly/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-12"><h5></h5><input type="text" class="form-control input-sm" value="' + $det['pr_reason_rqst_dtl'] + '" readonly/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-12"><br/></div><div class="page-header"><h4>Job Specification</h4></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-2"><h5>EDUCATION</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_educ1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_educ2'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_educ3'] + '" readonly/><br/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-2"><h5>WORK EXPERIENCE</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_wrk_exp1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_wrk_exp2'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_wrk_exp3'] + '" readonly/><br/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-2"><h5>LICENSING REQUIREMENTS</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_licensing_req1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_licensing_req2'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_licensing_req3'] + '" readonly/><br/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-2"><h5>SKILLS/ABILITIES</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_skills'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_skills_1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_skills_2'] + '" readonly/><br/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-2"><h5>PERSONAL CHARACTERISTICS</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_personal_char'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_personal_char_1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_personal_char_2'] + '" readonly/></div>' +
//             '</fieldset>',
//           title: "HRIS+",
//           buttons: {
//             approve: {
//               label: "Approve",
//               className: "btn btn-primary",
//               callback: function() {
//                 // $status = "R";
//                 adminFactory.updatePR(id, $status, $scope.userName, $scope.userID,$scope.isConfirmed).then(function(results) {
//                   bootbox.alert("You have successfuly Approved PR Application");
//                   getPR($scope.search.statusType);
//                 })
//                 return true;
//               }
//             },
//             disapprove: {
//               label: "Disapprove",
//               className: "btn btn-danger",
//               callback: function() {
//                 $status = "D";
//                 adminFactory.updatePR(id, $status, $scope.userName, $scope.userID,4).then(function(results) {
//                   bootbox.alert("You have successfuly disapprove PR Application");
//                   getPR($scope.search.statusType);
//                 })
//                 return true;
//               }
//             }
//           }
//         });
//       } else {
            
//         $scope.bothApprover = result.data["both_approver"];
//         console.log("isConfirmed",  $scope.isConfirmed,$scope.bothApprover);

//         if($scope.bothApprover == '1'){
//             $scope.isConfirmed = 3;
//         }else if($scope.bothApprover == '0' && $scope.isConfirmed == null){
//           if($scope.approver == $scope.userID){
//               $scope.isConfirmed = 1;
//               $status = 'N';
//           }else if($scope.approverAlt == $scope.userID){
//               $scope.isConfirmed = 2;
//               $status = 'N';

//           }

//         }else if($scope.bothApprover == '0' && $scope.isConfirmed == '1'){
//               $scope.isConfirmed = 3;
//               $status = 'DPR';
//         }else if($scope.bothApprover == '0' && $scope.isConfirmed == '2'){
//               $scope.isConfirmed = 3;
//               $status = 'DPR';
//         }
//         // console.log(id, $status, $scope.userName, $scope.userID,$scope.isConfirmed, "ito yung isesend");
//         bootbox.dialog({
//           animate: true,
//           size: "large",
//           message: '<fieldset><div><h4><img src="contents/images/' + $det['pr_comp_id'] + '.png" /> &nbsp &nbsp PERSONNEL REQUISITION</h4></div><div class="col-xs-12 col-sm-12 col-md-2"><h5>PR ID </h5><input type="text" class="form-control input-sm" value="' + $det['id'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-4"><h5>Requisitioning Division </h5><input type="text" class="form-control input-sm" value="' + $det['pr_div_des'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-6"><h5>Requisitioning Department </h5><input type="text" class="form-control input-sm" value="' + $det['pr_dept_des'] + '" readonly/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-6"><h5>Position Title </h5><input type="text" class="form-control input-sm" value="' + $det['pr_position_des'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Status </h5><input type="text" class="form-control input-sm" value="' + $Status + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>If others </h5><input type="text" class="form-control input-sm" value="' + $det['pr_emp_oth_status'] + '" readonly/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-3"><h5>Employment Type </h5><input type="text" class="form-control input-sm" value="' + $det['pr_emp_type'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Under Probation </h5><input type="text" class="form-control input-sm" value="' + $det['pr_under_probi'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Assigned To Project</h5><input type="text" class="form-control input-sm" value="' + $det['pr_ass_to_proj'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Project Name </h5><input type="text" class="form-control input-sm" value="' + $det['pr_proj_name'] + '" readonly/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-3"><h5>Date Needed </h5><input type="text" class="form-control input-sm" value="' + $det['pr_date_need'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>No. Required </h5><input type="text" class="form-control input-sm" value="' + $det['pr_num_rqrd'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Age Range </h5><input type="text" class="form-control input-sm" value="' + $det['pr_age_range'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Sex </h5><input type="text" class="form-control input-sm" value="' + $det['pr_sex'] + '" readonly/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-12"><h5>Reason for Request</h5><input type="text" class="form-control input-sm" value="' + $det['pr_reason_rqst'] + '" readonly/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-12"><h5></h5><input type="text" class="form-control input-sm" value="' + $det['pr_reason_rqst_dtl'] + '" readonly/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-12"><br/></div><div class="page-header"><h4>Job Specification</h4></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-2"><h5>EDUCATION</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_educ1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_educ2'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_educ3'] + '" readonly/><br/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-2"><h5>WORK EXPERIENCE</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_wrk_exp1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_wrk_exp2'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_wrk_exp3'] + '" readonly/><br/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-2"><h5>LICENSING REQUIREMENTS</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_licensing_req1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_licensing_req2'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_licensing_req3'] + '" readonly/><br/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-2"><h5>SKILLS/ABILITIES</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_skills'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_skills_1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_skills_2'] + '" readonly/><br/></div>' +
//             '<div class="col-xs-12 col-sm-12 col-md-2"><h5>PERSONAL CHARACTERISTICS</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_personal_char'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_personal_char_1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_personal_char_2'] + '" readonly/></div>' +
            
//             '</fieldset>',
//           title: "HRIS+",
//           buttons: {
//             approve: {
//               label: "Close",
//               className: "btn btn-primary",
//               callback: function() {

//                 return true;
//               }
//             }
//           }
//         });
//       }

//     });

//     })
//   }
// })


app.controller('prApplication', function($scope, authService, adminFactory, $state, $stateParams, $location, cfpLoadingBar, $compile) {
  $scope.posDescription = $stateParams.posDes;
  $scope.posID = $stateParams.posID;
  $scope.cand = $stateParams.cand;

  $scope.applicantName = $stateParams.name;
  $scope.applicantID = $stateParams.id;
  $scope.positionID = $stateParams.posID2;
  $scope.positionDescription = $stateParams.posDes;

  console.log("prApplication");
  $scope.userID = authService.authentication.userAccount;
  $scope.userName = authService.authentication.userFName + " " + authService.authentication.userLName;
  $scope.compID = authService.authentication.compID;
  $scope.position = authData.position;
  $scope.approverLabel = "";
  $scope.prStatus = "";
  console.log($scope.compID);
  $scope.branch_list = []
 


  init();

  function init() {

      // $scope.selectedPosition_desc = "PLEASE SELECT POSITION TITLE";
    adminFactory.getBranch().then(function(result) {
      $scope.branch_list = result.data;
      console.log($scope.branch_list);
    })

    var authData = [];
    authService.fillAuthData();
    authData = authService.authentication;
    if (authData.isAuth && (authData.position != 'rnkNfile')) {
      //Allow 
    } else {
      bootbox.alert("You are not Authorized to access the page!", function() {
        return true;
      });
      $state.go('home');
    }


    $scope.search = [{
      statusType: "N",
      value: "New Application"
    },{
      statusType: "DPR",
      value: "Recommended by Division Head"
    }, {
      statusType: "R",
      value: "Approved"
      // value: "For Final Approval"
    }, {
      statusType: "X",
      value: "Received"
      // value: "Approved"
    }, {
      statusType: "D",
      value: "Disapproved"
    }, {
      statusType: "A",
      value: "Active"
    }, {
      statusType: "C",
      value: "Cancelled"
    }];
    $scope.search.statusType = "N";
    getDate();
    //getReporting();
    dispPR();
	
	getPRapprover($scope.position, $scope.userID,$scope.compID);
  };


  //new code .... 

  
  function getPRapprover(positionLevel, userID,compID){



	  
	  // adminFactory.getPRApprover(positionLevel, userID).then(function(result){
		//   if(positionLevel == "sh"){
		// 	  $scope.approverLabel = "Recommendation for Division Head: " + result.data["approver_name"];
		// 	  $scope.approver = result.data["approver_id"];
		// 	  $scope.prStatus = "N";
		//   }else if(positionLevel == "dvh"){
    //     $scope.approverLabel = "For Approval of Dept-Head: " + result.data["approver_name"];
		// 	  $scope.approver = userID;
		// 	  $scope.prStatus = "DPR";
		//   }else{
		// 	  //$scope.approverLabel = "For receiving of (HRA): " + result.data["approver_name"];
    //     $scope.approverLabel = "For receiving of HRA: " + result.data["approver_name"];
		// 	  $scope.approver = userID;
		// 	  //$scope.prStatus = "DPR";
    //     $scope.prStatus = "DPR";
		//   }
		//   console.log($scope.approverLabel, $scope.approver, $scope.prStatus);
	  // });
  

    adminFactory.getEmpRecord($scope.userID).then(function(results) {

      $scope.empRecord = results.data[0];
      $scope.divID = $scope.empRecord['div_code'];
      $scope.deptID = $scope.empRecord['dept_code'];
      $scope.sectID = $scope.empRecord['sect_code'];

      console.log( $scope.empRecord);
      console.log(positionLevel,$scope.divID,$scope.deptID,$scope.sectID);


      adminFactory.getPRApprover(positionLevel, userID, compID, $scope.deptID, $scope.divID, $scope.sectID).then(function(result){
        if(positionLevel == "sh"){
          $scope.approverName = result.data["approver_name"];
          $scope.approverNameAlt = result.data["approver_name_alt"];
          $scope.bothApprover = result.data["both_approver"];

          if($scope.bothApprover== '0' && result.data["approver_name_alt"] !="") { 
            $scope.approverLabel = "Recommendation for Division Head: ";
            $scope.approverLabelAlt = "Recommendation for Alternate Division Head: ";
          
          }else if($scope.bothApprover=='1' && result.data["approver_name_alt"] !=""){
            $scope.approverLabel = "Recommendation for Division Head: ";
            $scope.approverLabelAlt = "Recommendation for Alternate Division Head: ";
       
          }else{
            $scope.approverLabel = "Recommendation for Division Head: ";
          }
        
          $scope.approver = result.data["approver_id"];
          $scope.approver_alt = result.data["approver_id_alt"];
          $scope.prStatus = "N";
        }else if(positionLevel == "dvh"){
          $scope.approverName = result.data["approver_name"];
          $scope.approverNameAlt = result.data["approver_name_alt"];
          $scope.bothApprover = result.data["both_approver"];

          if($scope.bothApprover== '0' && result.data["approver_name_alt"] !="") { 
            
            $scope.approverLabel = "For Approval of Dept-Head:  ";
            $scope.approverLabelAlt = "For Approval of Alternate Dept-Head:  ";
          
          }else if($scope.bothApprover=='1' && result.data["approver_name_alt"] !=""){
            $scope.approverLabel = "For Approval of Dept-Head:  ";
            $scope.approverLabelAlt = "For Approval of Alternate Dept-Head: ";
       
          }else{
            $scope.approverLabel = "For Approval of Dept-Head: ";
          }
        
          $scope.approver = result.data["approver_id"];
          $scope.approver_alt = result.data["approver_id_alt"];
          $scope.prStatus = "DPR";
        }else{
          //$scope.approverLabel = "For receiving of (HRA): " + result.data["approver_name"];

          $scope.approverName = result.data["approver_name"];
          $scope.approverNameAlt = result.data["approver_name_alt"];
          $scope.bothApprover = result.data["both_approver"];

          if($scope.bothApprover== '0' && result.data["approver_name_alt"] !="") { 
            $scope.approverLabel = "For receiving of HRA: ";
            $scope.approverLabelAlt = "For receiving of Alternate HRA: ";
          
          }else if($scope.bothApprover=='1' && result.data["approver_name_alt"] !=""){
            $scope.approverLabel = "For receiving of HRA: ";
            $scope.approverLabelAlt = "For receiving of Alternate HRA: ";
          
          }else{
            $scope.approverLabel = "For receiving of Alternate HRA: ";
          }
          $scope.approver = result.data["approver_id"];
          $scope.approver_alt = result.data["approver_id_alt"];
        
          //$scope.prStatus = "DPR";
          $scope.prStatus = "R";
        }
        console.log("testkapprover",$scope.approverLabel, $scope.approver, $scope.prStatus);
      });
    

    });
  
	  
	  
  }

  function getDate() {
    adminFactory.getDateToday().then(function(result) {
      date = result.data.replace('"', '');
      $scope.today = new Date(moment(date).format("YYYY-MM-DD"));
      //$scope.today = result.data.substring(1, 11);
      console.log($scope.today);
    });

    adminFactory.getEmpRecord($scope.userID).then(function(results) {

      $scope.empRecord = results.data[0];
      $scope.divDes = $scope.empRecord['div_des'];
      $scope.deptDes = $scope.empRecord['dept_des'];
      $scope.divID = $scope.empRecord['div_code'];
      $scope.deptID = $scope.empRecord['dept_code'];
      $scope.compID = $scope.empRecord['comp_code'];
      $scope.sectID = $scope.empRecord['sect_code'];

      

      adminFactory.getPositions($scope.deptID).then(function(result) {
        console.log(result.data,"getting position list");
        posLngth = result.data.length - 1;
        x = 0;
        $position = [];
        while (posLngth >= x) {
          $position.push({
            posID: result.data[x]['id'],
            posDes: result.data[x]['Post_title'],
            posSectID: result.data[x]['sect_id'],
            posDivID: result.data[x]['div_id'],
            posDeptID: result.data[x]['dept_id'],
            posCompID: result.data[x]['comp_id'],
            posSectName: result.data[x]['sect_name'],
            posDivName: result.data[x]['div_name'],
            posDeptName: result.data[x]['dept_name'],
            postCompName: result.data[x]['comp_name']
          });
          x++;
        }
        $scope.pr = {
          divID: $scope.divID,
          division: $scope.divDes,
          deptID: $scope.deptID,
          department: $scope.deptDes,
          position: $position,
          dateNeeded: $scope.today,
          empBranch : '01',
          posID: result.data[0]['id'],
          posDes: result.data[0]['Post_title'],
          posSectID: result.data[0]['sect_id'],
          posDivID: result.data[0]['div_id'],
          posDeptID: result.data[0]['dept_id'],
          posCompID: result.data[0]['comp_id'],
          posSectName: result.data[0]['sect_name'],
          posDivName: result.data[0]['div_name'],
          posDeptName: result.data[0]['dept_name'],
          posCompName: result.data[0]['comp_name'],
          status: "R",
          statusOthers: "",
          noRequired: 1,
          ageRange: "",
          sex: "Male",
          reason: "Replacement for Resigned Employee",
          reasonRemarks: "",
          eType:"REGULAR",
          assignedToProj:"NO",
          projName:"",
          underProbi:"YES",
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
          char3: ""
        };

        console.log($scope.pr);
      })
    })
  }

  $scope.viewPositions = function() {
    var tplCrop = `<fieldset>
                    <input type="text" class="form-control input-sm" ng-model="posSearch" placeholder="Search here..."/>
                    <br/>
                    <div style="width: 100%; height: 60%; overflow-y: scroll;">
                      <table class="table table-hover" style="font-size: 12px;">
                        <tr>
                          <td><strong>POSITION TITLE</strong></td>
                        </tr>
                        <tr ng-repeat="pos in pr.position| filter: posSearch" style="cursor: pointer;" title="Select Position" ng-click="selectPos(pos.posID,pos)">
                          <td>{{ pos.posDes }}</td>
                        </tr>
                      </table>
                    </div>
                  </fieldset>`;
    var template = angular.element(tplCrop);
    var linkFn = $compile(template);
    var html = linkFn($scope);

    bootbox.dialog({
      message: html,
      title: "HRIS+: Personnel Requisition"
    });
  }

  $scope.selectPos = function(id,data) {

    // console.log("Selected Position Data",data);
    $scope.pr.posID = id;
    $scope.positionSpecs(id,data);
    bootbox.hideAll();
  }

  function getReporting() {
    adminFactory.getReporting($scope.userID).then(function(results) {
      console.log(results.data[0]);
      $scope.approvers = results.data[0];
      $scope.approver = $scope.approvers[0].rid;

    })
  }

  function checkNull(text) {
    if (text == null) {
      return "";
    } else {
      return text;
    }
  }

  $scope.getSelectedPosition = function(posID) {
    return $scope.pr.position.find(function(item) {
      return item.posID === posID;
    });
  };
  
  $scope.positionSpecs = function(id, data) {
    if (!data) {
      console.warn("No data found for selected position.");
      return;
    }
    
    console.log("Selected Position ID:", id);
    console.log("Selected Position Data:", data);
    
    $scope.pr.posID = data.posID;
    $scope.pr.posDeptID = data.posDeptID;
    $scope.pr.posDeptName = data.posDeptName;
    $scope.pr.posDes = data.posDes;
    $scope.pr.posDivID = data.posDivID;
    $scope.pr.posDivName = data.posDivName;
    $scope.pr.posSectID = data.posSectID;
    $scope.pr.posSectName = data.posSectName;

    adminFactory.getposSpecs(id).then(function(results) {

      console.log(results);

      $scope.pr.educ1 = checkNull(results.data.educ1);
      $scope.pr.educ2 = checkNull(results.data.educ2);
      $scope.pr.educ3 = checkNull(results.data.educ3);
      $scope.pr.exp1 = checkNull(results.data.work1);
      $scope.pr.exp2 = checkNull(results.data.work2);
      $scope.pr.exp3 = checkNull(results.data.work3);
      $scope.pr.license1 = checkNull(results.data.license1);
      $scope.pr.license2 = checkNull(results.data.license2);
      $scope.pr.license3 = "";
      $scope.pr.skill1 = checkNull(results.data.skills1);
      $scope.pr.skill2 = checkNull(results.data.skills2);
      $scope.pr.skill3 = checkNull(results.data.skills3);
      $scope.pr.char1 = checkNull(results.data.personal1);
      $scope.pr.char2 = checkNull(results.data.personal2);
      $scope.pr.char3 = checkNull(results.data.personal3);

      console.log($scope.pr);
    })
  }

  $scope.i1 = [{
    color: 'ffff'
  }, {
    color: 'ffff'
  }, {
    color: 'ffff'
  }, {
    color: 'ffff'
  }, {
    color: 'ffff'
  }];
  $scope.i2 = [{
    color: 'ffff'
  }, {
    color: 'ffff'
  }, {
    color: 'ffff'
  }, {
    color: 'ffff'
  }, {
    color: 'ffff'
  }];
  $scope.i3 = [{
    color: 'ffff'
  }, {
    color: 'ffff'
  }, {
    color: 'ffff'
  }, {
    color: 'ffff'
  }, {
    color: 'ffff'
  }];
  $scope.i4 = [{
    color: 'ffff'
  }, {
    color: 'ffff'
  }, {
    color: 'ffff'
  }, {
    color: 'ffff'
  }, {
    color: 'ffff'
  }];
  $scope.i5 = [{
    color: 'ffff'
  }, {
    color: 'ffff'
  }, {
    color: 'ffff'
  }, {
    color: 'ffff'
  }, {
    color: 'ffff'
  }];
  $scope.i6 = [{
    color: 'ffff'
  }, {
    color: 'ffff'
  }, {
    color: 'ffff'
  }, {
    color: 'ffff'
  }, {
    color: 'ffff'
  }];
  $scope.i7 = [{
    color: 'ffff'
  }, {
    color: 'ffff'
  }, {
    color: 'ffff'
  }, {
    color: 'ffff'
  }, {
    color: 'ffff'
  }];
  $scope.i8 = [{
    color: 'ffff'
  }, {
    color: 'ffff'
  }, {
    color: 'ffff'
  }, {
    color: 'ffff'
  }, {
    color: 'ffff'
  }];
  $scope.i9 = [{
    color: 'ffff'
  }, {
    color: 'ffff'
  }, {
    color: 'ffff'
  }, {
    color: 'ffff'
  }, {
    color: 'ffff'
  }];
  $scope.i10 = [{
    color: 'ffff'
  }, {
    color: 'ffff'
  }, {
    color: 'ffff'
  }, {
    color: 'ffff'
  }, {
    color: 'ffff'
  }];
  $scope.i11 = [{
    color: 'ffff'
  }, {
    color: 'ffff'
  }, {
    color: 'ffff'
  }, {
    color: 'ffff'
  }, {
    color: 'ffff'
  }];
  $scope.i12 = [{
    color: 'ffff'
  }, {
    color: 'ffff'
  }, {
    color: 'ffff'
  }, {
    color: 'ffff'
  }, {
    color: 'ffff'
  }];
  $scope.i13 = [{
    color: 'ffff'
  }, {
    color: 'ffff'
  }, {
    color: 'ffff'
  }, {
    color: 'ffff'
  }, {
    color: 'ffff'
  }];
  $scope.i14 = [{
    color: 'ffff'
  }];
  $scope.feedback = {
    q1: '',
    q2: '',
    q3: '',
    q4: '',
    q5: '',
    q6: '',
    q7: '',
    q8: '',
    q9: '',
    q10: '',
    q11: '',
    q12: '',
    q13: '',
    q14: ''
  };
  $scope.vAccDate = '';
  $scope.vDes = '';
  $scope.profLicense = '';
  $scope.nonProfLicense = '';
  $scope.studentLicense = '';
  $scope.remarksLicense = '';
  $scope.remarksInterview = '';
  $scope.reco = 'R';
  $scope.startDate = '';
  $scope.salary = '00.00';

  $scope.selected = function(num, item, des) {
    $scope.color = "d9d9d9";
    //$scope.i1 = {c1: 'ffff', c2: 'ffff', c3: 'ffff', c4: 'ffff', c5: 'ffff'};
    console.log($scope.feedback);
    $x = 0;
    while (4 >= $x) {
      //console.log($scope.i1);
      if ($x == num) {
        if (item == 1) {
          $scope.i1 = [{
            color: 'ffff'
          }, {
            color: 'ffff'
          }, {
            color: 'ffff'
          }, {
            color: 'ffff'
          }, {
            color: 'ffff'
          }];
          $scope.i1[$x].color = "ccffcc";
          $scope.feedback.q1 = des;
        }
        if (item == 2) {
          $scope.i2 = [{
            color: 'ffff'
          }, {
            color: 'ffff'
          }, {
            color: 'ffff'
          }, {
            color: 'ffff'
          }, {
            color: 'ffff'
          }];
          $scope.i2[$x].color = "ccffcc";
          $scope.feedback.q2 = des;
        }
        if (item == 3) {
          $scope.i3 = [{
            color: 'ffff'
          }, {
            color: 'ffff'
          }, {
            color: 'ffff'
          }, {
            color: 'ffff'
          }, {
            color: 'ffff'
          }];
          $scope.i3[$x].color = "ccffcc";
          $scope.feedback.q3 = des;
        }
        if (item == 4) {
          $scope.i4 = [{
            color: 'ffff'
          }, {
            color: 'ffff'
          }, {
            color: 'ffff'
          }, {
            color: 'ffff'
          }, {
            color: 'ffff'
          }];
          $scope.i4[$x].color = "ccffcc";
          $scope.feedback.q4 = des;
        }
        if (item == 5) {
          $scope.i5 = [{
            color: 'ffff'
          }, {
            color: 'ffff'
          }, {
            color: 'ffff'
          }, {
            color: 'ffff'
          }, {
            color: 'ffff'
          }];
          $scope.i5[$x].color = "ccffcc";
          $scope.feedback.q5 = des;
        }
        if (item == 6) {
          $scope.i6 = [{
            color: 'ffff'
          }, {
            color: 'ffff'
          }, {
            color: 'ffff'
          }, {
            color: 'ffff'
          }, {
            color: 'ffff'
          }];
          $scope.i6[$x].color = "ccffcc";
          $scope.feedback.q6 = des;
        }
        if (item == 7) {
          $scope.i7 = [{
            color: 'ffff'
          }, {
            color: 'ffff'
          }, {
            color: 'ffff'
          }, {
            color: 'ffff'
          }, {
            color: 'ffff'
          }];
          $scope.i7[$x].color = "ccffcc";
          $scope.feedback.q7 = des;
        }
        if (item == 8) {
          $scope.i8 = [{
            color: 'ffff'
          }, {
            color: 'ffff'
          }, {
            color: 'ffff'
          }, {
            color: 'ffff'
          }, {
            color: 'ffff'
          }];
          $scope.i8[$x].color = "ccffcc";
          $scope.feedback.q8 = des;
        }
        if (item == 9) {
          $scope.i9 = [{
            color: 'ffff'
          }, {
            color: 'ffff'
          }, {
            color: 'ffff'
          }, {
            color: 'ffff'
          }, {
            color: 'ffff'
          }];
          $scope.i9[$x].color = "ccffcc";
          $scope.feedback.q9 = des;
        }
        if (item == 10) {
          $scope.i10 = [{
            color: 'ffff'
          }, {
            color: 'ffff'
          }, {
            color: 'ffff'
          }, {
            color: 'ffff'
          }, {
            color: 'ffff'
          }];
          $scope.i10[$x].color = "ccffcc";
          $scope.feedback.q10 = des;
        }
        if (item == 11) {
          $scope.i11 = [{
            color: 'ffff'
          }, {
            color: 'ffff'
          }, {
            color: 'ffff'
          }, {
            color: 'ffff'
          }, {
            color: 'ffff'
          }];
          $scope.i11[$x].color = "ccffcc";
          $scope.feedback.q11 = des;
        }
        if (item == 12) {
          $scope.i12 = [{
            color: 'ffff'
          }, {
            color: 'ffff'
          }, {
            color: 'ffff'
          }, {
            color: 'ffff'
          }, {
            color: 'ffff'
          }];
          $scope.i12[$x].color = "ccffcc";
          $scope.feedback.q12 = des;
        }
        if (item == 13) {
          $scope.i13 = [{
            color: 'ffff'
          }, {
            color: 'ffff'
          }, {
            color: 'ffff'
          }, {
            color: 'ffff'
          }, {
            color: 'ffff'
          }];
          $scope.i13[$x].color = "ccffcc";
          $scope.feedback.q13 = des;
        }
        if (item == 14) {

          if ($scope.i14[0].color != "ccffcc") {
            $scope.i14[0].color = "ccffcc";
            $scope.feedback.q14 = des;
          } else {
            $scope.i14[0].color = "ffff";
            $scope.feedback.q14 = "";
          }


        }


      }
      $x++;
    }
    console.log($scope.i14[0].color);

  }

  $scope.submitInterview = function(date, salary) {
    //$scope.vAccDate, vDes, profLicense, nonProfLicense, studentLicense, remarksLicense
    console.log(date);

    adminFactory.submitInterview($scope.applicantID, $scope.applicantName, $scope.positionID, $scope.positionDescription, $scope.feedback, $scope.vAccDate, $scope.vDes, $scope.profLicense, $scope.nonProfLicense, $scope.studentLicense, $scope.remarksLicense, $scope.remarksInterview, $scope.reco, date, salary, $scope.userName, $scope.userID).then(function(results) {
      console.log(results.data);
      if (results.data = '"success"') {
        bootbox.alert("Done");
      } else {
        bootbox.alert("Something wrong");
      }
    })
    //console.log($scope.positionID);
  }


  

  $scope.interview = function(appID, name, posID, posDes) {
    //$state.go('application-personnel-requisition-candidates', {'posID' : id, 'posDes' : des, 'cand' : results.data});
    console.log(posID);
    $state.go('application-interview-form', {
      'id': appID,
      'name': name,
      'posID2': posID,
      'posDes': posDes
    });


  }

  $scope.submitPR = function(pr, status, approver) {
	console.log(pr, status, approver);
    console.log(pr.noRequired);
    bootbox.alert("Please Wait . . . . ");

    bootbox.dialog({
      message: "Please Wait . . . . ",
      closeButton: false
    });

    console.log("DONE");
    pr.dateNeeded = moment(pr.dateNeeded).format("YYYY-MM-DD");
    console.log(pr, $scope.userID, $scope.userName, status, approver,"datassss")
    adminFactory.submitPR(pr, $scope.userID, $scope.userName, status, approver).then(function(result) {
      console.log(result);
      if (status == 'A') {
        msg = "Saved!";
      } else {
        msg = " " + result.data;
        adminFactory.emailPR($scope.userName, pr.posID, pr.noRequired, approver, status).success(function(res) {
          console.log(res);
          bootbox.alert(" " + res);
        }).error(function() {
          console.log("error");
        });
      }
      bootbox.hideAll();
      bootbox.alert(" " + msg);
      $state.go("application-personnel-requisition");
    })
  }

  function dispPR() {
    cfpLoadingBar.start();
    adminFactory.getPR($scope.userID, $scope.search.statusType).then(function(result) {
      $scope.prApps = result.data;
      console.log(result,"tests");
      cfpLoadingBar.complete();
    })
  }
  $scope.statusChange = function(status) {
    cfpLoadingBar.start();
    adminFactory.getPR($scope.userID, status).then(function(result) {
      $scope.prApps = result.data;
     
      console.log(result,"test2");
      cfpLoadingBar.complete();
    })
  }

  function nullCheck($val) {
    if ($val) {
      return $val;
    } else {
      return '';
    }
  }
  $scope.dispDetails = function(id) {
    console.log(id);
    adminFactory.prDetails(id).then(function(results) {
      console.log(results.data);
      $det = results.data[0];
      if ($det['pr_emp_status'] == 'C') {
        $status = 'Casual';
      } else if ($det['pr_emp_status'] == 'PB') {
        $status = 'Probationary';
      } else if ($det['pr_emp_status'] == 'PR') {
        $status = 'Project';
      } else if ($det['pr_emp_status'] == 'PT') {
        $status = 'Part-Time';
      } else if ($det['pr_emp_status'] == 'A') {
        $status = 'Agency';
      }else if ($det['pr_emp_status'] == 'R') {
        $status = 'Regular/Contractual';
      } else {
        $status = 'Others';
      }
      

      const selectedBranch = $scope.branch_list.find(branch => branch.branch_code === $det['branch_id']);
      if (selectedBranch) {
        $scope.pr.branchCode = selectedBranch.branch_code;
        $scope.pr.branchName = selectedBranch.branch_name;
        console.log("Selected Branch Code:", selectedBranch.branch_code);
        console.log("Selected Branch Name:", selectedBranch.branch_name);
      } else {
        console.log("Branch not found");
      }

      if($det['sect_name']== null){
        $det['sect_name'] = ''
      }
      if($det['pr_div_des']== null){
        $det['pr_div_des'] = ''
      }
      if($scope.pr.branchName== null){
        $scope.branchName = ''
      }
      if($scope.pr.branchCode== null){
        $scope.pr.branchCode = ''
      }

     if($det['pr_emp_status'] != 'R'){
        $det['pr_emp_type'] = "N/A";
        $det['pr_ass_to_proj'] = "N/A";
        $det['pr_proj_name'] = "N/A";
        $det['pr_under_probi'] = "N/A";
      }



      // if ($det['pr_status'] != 'N' && $det['pr_status'] != 'A') {
      if ($det['pr_status'] != 'A') {
        bootbox.dialog({
          animate: true,
          size: "large",
          message: '<fieldset><div><h4><img src="contents/images/' + $det['pr_comp_id'] + '.png" /> &nbsp &nbsp PERSONNEL REQUISITION</h4></div><div class="col-xs-12 col-sm-12 col-md-2"><h5>PR ID </h5><input type="text" class="form-control input-sm" value="' + $det['id'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-4"><h5>Requisitioning Division </h5><input type="text" class="form-control input-sm" value="' + $det['pr_div_des'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-6"><h5>Requisitioning Department </h5><input type="text" class="form-control input-sm" value="' + $det['pr_dept_des'] + '" readonly/></div>' +
            '<div class="col-xs-12 col-sm-12 col-md-6"><h5>Position Title </h5><input type="text" class="form-control input-sm" value="' + $det['pr_position_des'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Status </h5><input type="text" class="form-control input-sm" value="' + $status + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>If others </h5><input type="text" class="form-control input-sm" value="' + $det['pr_emp_oth_status'] + '" readonly/></div>' +

            '<div class="col-xs-12 col-sm-12 col-md-3"><h5>Department</h5><input type="text" class="form-control input-sm" value="' + $det['pr_dept_des'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Division</h5><input type="text" class="form-control input-sm" value="' + $det['pr_div_des'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Section</h5><input type="text" class="form-control input-sm" value="' + $det['sect_name'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"> <h5>Branch</h5> ' + 
            '<input type="text" class="form-control input-sm" value="' +   $scope.pr.branchCode +' ' + $scope.pr.branchName + '" readonly/></div>' +
            
            '<div class="col-xs-12 col-sm-12 col-md-3"><h5>Employment Type </h5><input type="text" class="form-control input-sm" value="' + $det['pr_emp_type'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Under Probation </h5><input type="text" class="form-control input-sm" value="' + $det['pr_under_probi'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Assigned To Project</h5><input type="text" class="form-control input-sm" value="' + $det['pr_ass_to_proj'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Project Name </h5><input type="text" class="form-control input-sm" value="' + $det['pr_proj_name'] + '" readonly/></div>' +


            '<div class="col-xs-12 col-sm-12 col-md-3"><h5>Date Needed </h5><input type="text" class="form-control input-sm" value="' + $det['pr_date_need'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>No. Required </h5><input type="text" class="form-control input-sm" value="' + $det['pr_num_rqrd'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Age Range </h5><input type="text" class="form-control input-sm" value="' + $det['pr_age_range'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Sex </h5><input type="text" class="form-control input-sm" value="' + $det['pr_sex'] + '" readonly/></div>' +
            '<div class="col-xs-12 col-sm-12 col-md-12"><h5>Reason for Request</h5><input type="text" class="form-control input-sm" value="' + $det['pr_reason_rqst'] + '" readonly/></div>' +
            '<div class="col-xs-12 col-sm-12 col-md-12"><h5></h5><input type="text" class="form-control input-sm" value="' + $det['pr_reason_rqst_dtl'] + '" readonly/></div>' +
            '<div class="col-xs-12 col-sm-12 col-md-12"><br/></div><div class="page-header"><h4>Job Specification</h4></div>' +
            '<div class="col-xs-12 col-sm-12 col-md-2"><h5>EDUCATION</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_educ1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_educ2'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_educ3'] + '" readonly/><br/></div>' +
            '<div class="col-xs-12 col-sm-12 col-md-2"><h5>WORK EXPERIENCE</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_wrk_exp1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_wrk_exp2'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_wrk_exp3'] + '" readonly/><br/></div>' +
            '<div class="col-xs-12 col-sm-12 col-md-2"><h5>LICENSING REQUIREMENTS</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_licensing_req1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_licensing_req2'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_licensing_req3'] + '" readonly/><br/></div>' +
            '<div class="col-xs-12 col-sm-12 col-md-2"><h5>SKILLS/ABILITIES</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_skills'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_skills_1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_skills_2'] + '" readonly/><br/></div>' +
            '<div class="col-xs-12 col-sm-12 col-md-2"><h5>PERSONAL CHARACTERISTICS</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_personal_char'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_personal_char_1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_personal_char_2'] + '" readonly/></div>' +
            '</fieldset>',
          title: "HRIS+",
          buttons: {
            // print: {
            //   label: "Print",
            //   className: "btn btn-primary",
            //   callback: function() {
            //     newWin = window.open("");
            //     newWin.document.write('<html><head><style>table, th, td { border-collapse: collapse; font-size: 90%;} </style></head>' +
            //       '<body><div><img src="contents/images/' + $det['pr_comp_id'] + '.png" /> &nbsp &nbsp PERSONNEL REQUISITION</div><br/><table width="100%" border="1"><tr style="height:30px"><td width="30%" >PR ID: ' + $det['id'] + '</td><td width="40%">Requisitioning Division: ' + $det['pr_div_des'] + '</td><td width="50%" colspan="2">Requisitioning Department: ' + $det['pr_dept_des'] + '</td></tr>' +
            //       '<tr style="height:30px"><td width="30%" colspan="2">Position Title: ' + $det['pr_position_des'] + '</td><td width="50%" colspan="2">Status: ' + $status + '&nbsp &nbsp' + $det['pr_emp_oth_status'] + '</td></tr>' +
            //       '<tr style="height:30px"><td width="25%">Date Needed: ' + $det['pr_date_need'] + '</td><td width="25%">Number Required: ' + $det['pr_num_rqrd'] + '</td><td width="25%">Age Range: ' + $det['pr_age_range'] + '</td><td width="25%">Sex: ' + $det['pr_sex'] + '</td></tr>' +
            //       '<tr><td width="100%" colspan="4">Reason for Request: <br/> &nbsp &nbsp &nbsp &nbsp &nbsp &nbsp' + $det['pr_reason_rqst'] + ' <br/> &nbsp &nbsp &nbsp &nbsp &nbsp &nbsp &nbsp &nbsp &nbsp &nbsp' + $det['pr_reason_rqst_dtl'] + ' &nbsp</td></tr>' +
            //       '<tr><td width="100%" colspan="4"><br/>JOB SPECIFICATION <br/><br/><table width="100%" border="0" style="font-size:15px">' +
            //       '<tr><td width="35%">EDUCATION</td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_educ1']) + '<br/> </td><td width="3%"></td></tr>' +
            //       '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_educ2']) + '<br/> </td><td width="3%"></td></tr>' +
            //       '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_educ3']) + '<br/> </td><td width="3%"></td></tr>' +
            //       '<tr><td width="35%"><br/>WORK EXPERIENCE</td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;"><br/>' + nullCheck($det['pr_wrk_exp1']) + '<br/> </td><td width="3%"></td></tr>' +
            //       '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_wrk_exp2']) + '<br/> </td><td width="3%"></td></tr>' +
            //       '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_wrk_exp3']) + '<br/> </td><td width="3%"></td></tr>' +
            //       '<tr><td width="35%"><br/>LICENSING REQUIREMENTS</td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;"><br/>' + nullCheck($det['pr_licensing_req1']) + '<br/> </td><td width="3%"></td></tr>' +
            //       '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_licensing_req2']) + '<br/> </td><td width="3%"></td></tr>' +
            //       '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_licensing_req3']) + '<br/> </td><td width="3%"></td></tr>' +
            //       '<tr><td width="35%"><br/>SKILLS/ABILITIES</td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;"><br/>' + nullCheck($det['pr_skills']) + '<br/> </td><td width="3%"></td></tr>' +
            //       '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_skills_1']) + '<br/> </td><td width="3%"></td></tr>' +
            //       '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_skills_2']) + '<br/> </td><td width="3%"></td></tr>' +
            //       '<tr><td width="35%"><br/>PERSONAL CHARACTERISTICS</td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;"><br/>' + nullCheck($det['pr_personal_char']) + '<br/> </td><td width="3%"></td></tr>' +
            //       '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_personal_char_1']) + '<br/> </td><td width="3%"></td></tr>' +
            //       '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_personal_char_2']) + '<br/> </td><td width="3%"></td></tr>' +
            //       '</table><br/><br/></td></tr>' +
            //       '<tr><td colspan="4"><table width="100%" style="font-size:15px; height:70px" ><tr><td align="right"><br/>Requested by: </td><td align="center"><br/><u>&nbsp &nbsp &nbsp ' + $det['pr_req_by'] + ' &nbsp &nbsp &nbsp </u><br/> Signature Over Printed Name</td><td align="right"><br/>Recommended by: </td><td align="center"><br/><u>&nbsp &nbsp &nbsp ' + $det['pr_rcmd_by'] + ' &nbsp &nbsp &nbsp </u><br/> Signature Over Printed Name</td></tr></table></td></tr>' +
            //       '<tr><td colspan="4" align="center"><br/>FOR HR USE ONLY <table width="100%" style="font-size:15px"><tr><td align="center"><br/>Date: ___________________</td><td align="center"><br/>Recommending Approval <br/><br/> _______________________ <br/> OD - HR Manager <br/> Signature Over Printed Name </td><td align="center"><br/>Approved by <br/><br/> _______________________ <br/> Department Head <br/> Signature Over Printed Name </td></tr>' +
            //       '<tr><td colspan="3" align="right" style="font-size:10px;""><br/>Form No. HRM-006(Rev. 2, effective 20 February 2006)</td></tr></table></td></tr></table>' +
            //       '</body></html>');
            //     newWin.print();
            //     newWin.close();
            //     return true;
            //   }
            // },
            close: {
              label: "Close",
              className: "btn btn-primary",
              callback: function() {

                return true;
              }
            }
          }
        });
      } else if ($det['pr_status'] == 'A') {
        bootbox.dialog({
          animate: true,
          size: "large",
          message: '<fieldset><div><h4><img src="contents/images/' + $det['pr_comp_id'] + '.png" /> &nbsp &nbsp PERSONNEL REQUISITION</h4></div><div class="col-xs-12 col-sm-12 col-md-2"><h5>PR ID </h5><input type="text" class="form-control input-sm" value="' + $det['id'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-4"><h5>Requisitioning Division </h5><input type="text" class="form-control input-sm" value="' + $det['pr_div_des'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-6"><h5>Requisitioning Department </h5><input type="text" class="form-control input-sm" value="' + $det['pr_dept_des'] + '" readonly/></div>' +
            '<div class="col-xs-12 col-sm-12 col-md-6"><h5>Position Title </h5><input type="text" class="form-control input-sm" value="' + $det['pr_position_des'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Status </h5><input type="text" class="form-control input-sm" value="' + $status + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>If others </h5><input type="text" class="form-control input-sm" value="' + $det['pr_emp_oth_status'] + '" readonly/></div>' +
            '<div class="col-xs-12 col-sm-12 col-md-3"><h5>Date Needed </h5><input type="text" class="form-control input-sm" value="' + $det['pr_date_need'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>No. Required </h5><input type="text" class="form-control input-sm" value="' + $det['pr_num_rqrd'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Age Range </h5><input type="text" class="form-control input-sm" value="' + $det['pr_age_range'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Sex </h5><input type="text" class="form-control input-sm" value="' + $det['pr_sex'] + '" readonly/></div>' +
            '<div class="col-xs-12 col-sm-12 col-md-12"><h5>Reason for Request</h5><input type="text" class="form-control input-sm" value="' + $det['pr_reason_rqst'] + '" readonly/></div>' +
            '<div class="col-xs-12 col-sm-12 col-md-12"><h5></h5><input type="text" class="form-control input-sm" value="' + $det['pr_reason_rqst_dtl'] + '" readonly/></div>' +
            '<div class="col-xs-12 col-sm-12 col-md-12"><br/></div><div class="page-header"><h4>Job Specification</h4></div>' +
            '<div class="col-xs-12 col-sm-12 col-md-2"><h5>EDUCATION</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_educ1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_educ2'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_educ3'] + '" readonly/><br/></div>' +
            '<div class="col-xs-12 col-sm-12 col-md-2"><h5>WORK EXPERIENCE</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_wrk_exp1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_wrk_exp2'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_wrk_exp3'] + '" readonly/><br/></div>' +
            '<div class="col-xs-12 col-sm-12 col-md-2"><h5>LICENSING REQUIREMENTS</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_licensing_req1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_licensing_req2'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_licensing_req3'] + '" readonly/><br/></div>' +
            '<div class="col-xs-12 col-sm-12 col-md-2"><h5>SKILLS/ABILITIES</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_skills'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_skills_1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_skills_2'] + '" readonly/><br/></div>' +
            '<div class="col-xs-12 col-sm-12 col-md-2"><h5>PERSONAL CHARACTERISTICS</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_personal_char'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_personal_char_1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_personal_char_2'] + '" readonly/></div>' +
            '</fieldset>',
          title: "HRIS+",
          buttons: {
            submit: {
              label: "Submit",
              className: "btn btn-primary",
              callback: function() {
                adminFactory.activeToSubmitPR(id, 'N').then(function(results) {
                  bootbox.alert("" + results.data);
                  dispPR();
                });
                return true;
              }
            },
            cancel: {
              label: "Cancel Request",
              className: "btn btn-danger",
              callback: function() {
                bootbox.confirm("Are you sure you want to cancel this application?", function(result) {
                  if (result == true) {
                    adminFactory.activeToSubmitPR(id, 'C').then(function(results) {
                      bootbox.alert("" + results.data);
                      dispPR();
                    });
                    console.log("Cancelled !");
                  }
                })
                return true;
              }
            }

          }
        });
      } else {
        bootbox.dialog({
          animate: true,
          size: "large",
          message: '<fieldset><div><h4><img src="contents/images/' + $det['pr_comp_id'] + '.png" /> &nbsp &nbsp PERSONNEL REQUISITION</h4></div><div class="col-xs-12 col-sm-12 col-md-2"><h5>PR ID </h5><input type="text" class="form-control input-sm" value="' + $det['id'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-4"><h5>Requisitioning Division </h5><input type="text" class="form-control input-sm" value="' + $det['pr_div_des'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-6"><h5>Requisitioning Department </h5><input type="text" class="form-control input-sm" value="' + $det['pr_dept_des'] + '" readonly/></div>' +
            '<div class="col-xs-12 col-sm-12 col-md-6"><h5>Position Title </h5><input type="text" class="form-control input-sm" value="' + $det['pr_position_des'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Status </h5><input type="text" class="form-control input-sm" value="' + $status + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>If others </h5><input type="text" class="form-control input-sm" value="' + $det['pr_emp_oth_status'] + '" readonly/></div>' +
            '<div class="col-xs-12 col-sm-12 col-md-3"><h5>Date Needed </h5><input type="text" class="form-control input-sm" value="' + $det['pr_date_need'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>No. Required </h5><input type="text" class="form-control input-sm" value="' + $det['pr_num_rqrd'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Age Range </h5><input type="text" class="form-control input-sm" value="' + $det['pr_age_range'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Sex </h5><input type="text" class="form-control input-sm" value="' + $det['pr_sex'] + '" readonly/></div>' +
            '<div class="col-xs-12 col-sm-12 col-md-12"><h5>Reason for Request</h5><input type="text" class="form-control input-sm" value="' + $det['pr_reason_rqst'] + '" readonly/></div>' +
            '<div class="col-xs-12 col-sm-12 col-md-12"><h5></h5><input type="text" class="form-control input-sm" value="' + $det['pr_reason_rqst_dtl'] + '" readonly/></div>' +
            '<div class="col-xs-12 col-sm-12 col-md-12"><br/></div><div class="page-header"><h4>Job Specification</h4></div>' +
            '<div class="col-xs-12 col-sm-12 col-md-2"><h5>EDUCATION</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_educ1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_educ2'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_educ3'] + '" readonly/><br/></div>' +
            '<div class="col-xs-12 col-sm-12 col-md-2"><h5>WORK EXPERIENCE</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_wrk_exp1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_wrk_exp2'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_wrk_exp3'] + '" readonly/><br/></div>' +
            '<div class="col-xs-12 col-sm-12 col-md-2"><h5>LICENSING REQUIREMENTS</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_licensing_req1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_licensing_req2'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_licensing_req3'] + '" readonly/><br/></div>' +
            '<div class="col-xs-12 col-sm-12 col-md-2"><h5>SKILLS/ABILITIES</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_skills'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_skills_1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_skills_2'] + '" readonly/><br/></div>' +
            '<div class="col-xs-12 col-sm-12 col-md-2"><h5>PERSONAL CHARACTERISTICS</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_personal_char'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_personal_char_1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_personal_char_2'] + '" readonly/></div>' +
            '</fieldset>',
          title: "HRIS+",
          buttons: {
            submit: {
              label: "Close",
              className: "btn btn-primary",
              callback: function() {

                return true;
              }
            }

          }
        });



      }

    })
  }

  $scope.prLog = function(id) {
    adminFactory.getPRLog(id).then(function(results) {

      $logLenght = results.data.length - 1;
      x = 0;
      $disp = "";
      while ($logLenght >= x) {
        $disp = $disp + "<tr><td>" + results.data[x]['pr_date_updated'] + "</td><td>" + results.data[x]['pr_update_by'] + "</td>" + "<td>" + results.data[x]['pr_history'] + "</td></tr>"
        x++;
      }

      bootbox.dialog({
        message: "<fieldset><table class='table'><tr><td>Date Updated</td><td>Updated by</td><td>History</td></tr>" +
          $disp + "</table></fieldset>",
        title: "HRIS+",
        size: "large",
        buttons: {
          yes: {
            label: "Okay",
            className: "btn btn-primary btn-sm",
            callback: function() {

              return true;
            }
          }
        }
      });



    })
  }

  $scope.pos = function(id, des) {
    $scope.posID = id;
    $scope.posDescription = des;
    console.log($scope.posID);
    adminFactory.prApplicants(id).then(function(results) {
      console.log(results.data,"prapplicants");
      if (results.data.length != 0) {
        $state.go('application-personnel-requisition-candidates', {
          'posID': id,
          'posDes': des,
          'cand': results.data
        });

      } else {
        bootbox.alert("No available candidate for this position");
      }


    })
  }


  $scope.viewCandidate = function(appID, lname, fname, mname, age, dob, status, sex, religion, drive, phone, email, address) {

    adminFactory.applicantDetails(appID).then(function(results) {
      console.log(results);

      $scope.data3 = "<tr><td colspan='4'>No Data</td></tr>";
      $data3Length = results.data.data3.length - 1;
      $x = 0;
      if ($data3Length > 0) {
        $scope.data3 = "";
        while ($data3Length >= $x) {
          $scope.data3 = $scope.data3 + '<tr><td>' + results.data.data3[$x]['app_edu_level'] + '</td><td>' + results.data.data3[$x]['app_edu_name'] + '</td><td>' + results.data.data3[$x]['app_grad_year'] + '</td><td>' + results.data.data3[$x]['app_course'] + '</td></tr>';
          $x++;
        }
      }

      $scope.data4 = "<tr><td colspan='2'>No Data</td></tr>";
      $data4Length = results.data.data4.length - 1;
      $x = 0;
      if ($data4Length > 0) {
        while ($data4Length >= $x) {
          $scope.data4 = $scope.data4 + '<tr><td>' + results.data.data4[$x]['app_awards_des'] + '</td><td>' + results.data.data4[$x]['app_year'] + '</td></tr>';
          $x++;
        }
      }

      $scope.data5 = "<tr><td colspan='4'>No Data</td></tr>";
      $data5Length = results.data.data5.length - 1;
      $x = 0;
      if ($data5Length > 0) {
        $scope.data5 = "";
        while ($data5Length >= $x) {
          $scope.data5 = $scope.data5 + '<tr><td>' + results.data.data5[$x]['app_exam_des'] + '</td><td>' + results.data.data5[$x]['app_rating'] + '</td><td>' + results.data.data5[$x]['app_exam_date'] + '</td><td>' + results.data.data5[$x]['app_exam_place'] + '</td><tr>';
          $x++;
        }
      }


      $scope.data7 = "<tr><td colspan='5'>No Data</td></tr>";
      $data7Length = results.data.data7.length - 1;
      $x = 0;
      if ($data7Length > 0) {
        $scope.data7 = "";
        while ($data7Length >= $x) {
          $scope.data7 = $scope.data7 + '<tr><td>' + results.data.data7[$x]['app_emp_name'] + '</td><td>' + results.data.data7[$x]['app_last_post'] + '</td><td>' + results.data.data7[$x]['app_employ_f'] + ' to ' + results.data.data7[$x]['app_employ_t'] + '</td><td>' + results.data.data7[$x]['app_salary'] + '</td><td>' + results.data.data7[$x]['app_responsibility'] + '</td></tr>';
          $x++;
        }
      }


      $scope.data8 = "<tr><td colspan='4'>No Data</td></tr>";
      $data8Length = results.data.data8.length - 1;
      $x = 0;
      if ($data8Length > 0) {
        $scope.data8 = "";
        while ($data8Length >= $x) {
          $scope.data8 = $scope.data8 + '<tr><td>' + results.data.data8[$x]['app_title'] + '</td><td>' + results.data.data8[$x]['app_conducted_by'] + '</td><td>' + results.data.data8[$x]['app_date'] + '</td><td>' + results.data.data8[$x]['app_where'] + '</td></tr>';
          $x++;
        }
      }

      $scope.data9 = "<tr><td colspan='3'>No Data</td></tr>";
      $data9Length = results.data.data9.length - 1;
      $x = 0;
      if ($data9Length > 0) {
        $scope.data9 = "";
        while ($data9Length >= $x) {
          $scope.data9 = $scope.data9 + '<tr><td>' + results.data.data9[$x]['app_ref_name'] + '</td><td>' + results.data.data9[$x]['app_ref_add'] + ' / ' + results.data.data9[$x]['app_ref_contact'] + '</td><td>' + results.data.data9[$x]['app_designation'] + '</td></tr>';
          $x++;
        }
      }

      $scope.appLog = "<tr><td colspan = '3'>No Data</td></tr>";
      adminFactory.getAppLog(appID).then(function(appLog) {
        $appLog = appLog.data.length - 1;
        $isTentative = false;
        if ($appLog >= 0) {
          $x = 0;
          $scope.appLog = "";

          while ($appLog >= $x) {
            if (appLog.data[$x]['e_status'] == 'X') {
              $logstatus = 'Confirmed';
            } else {
              $logstatus = 'Tentative';
              $isTentative = true;
            }
            $scope.appLog = $scope.appLog + "<tr><td>" + appLog.data[$x]['data_created'] + "</td><td>" + appLog.data[$x]['e_remarks'] + "</td><td>Dated from " + appLog.data[$x]['e_date_f'] + " " + appLog.data[$x]['e_time_f'] + " to " + appLog.data[$x]['e_date_t'] + " " + appLog.data[$x]['e_time_t'] + " at " + appLog.data[$x]['e_room_des'] + "</td><td>" + $logstatus + "</td></tr>";
            $x++;
          }
          console.log($scope.appLog);
        }



        bootbox.dialog({
          message: "<fieldset><div class='col-md-12'>" +
            "<div class='col-xs-12 col-sm-12 col-md-2'><img src='contents/images/applicants/" + appID + ".png' width='100px' height='90px'/></div>" +
            "<div class='col-xs-12 col-sm-12 col-md-10'><div style='width: 100%; height: 60%; overflow-y: scroll;'><table class='table' width='100%'><tr style='background-color:#d9d9d9'><td colspan='4'>Personal Data</td></tr><tr><td width='15%'>Name :</td><td colspan='3'>" + fname + " " + mname + " " + lname + "</td></tr>" +
            "<tr><td width='15%'>Age :</td><td width='35%'>" + age + "</td><td width='15%'>DOB :</td><td width='35%'>" + dob + "</td></tr>" +
            "<tr><td width='15%'>Status :</td><td width='35%'>" + status + "</td><td width='15%'>Sex :</td><td width='35%'>" + sex + "</td></tr>" +
            "<tr><td width='15%'>Religion :</td><td width='35%'>" + religion + "</td><td width='25%'>Driver's Lic.:</td><td width='20%'>" + drive + "</td></tr>" +
            "<tr><td width='15%'>Phone :</td><td width='35%'>" + phone + "</td><td width='15%'>Email :</td><td width='35%'>" + email + "</td></tr>" +
            "<tr><td width='15%'>Address :</td><td colspan='3'>" + address + "</td></tr></table>" +
            "<table class='table'><tr style='background-color:#d9d9d9'><td colspan='4'>Educational Background</td></tr>" +
            "<tr><th></th><th>Name of School / University</th><th>Year</th><th>Course</th></tr>" +
            $scope.data3 + "</table>" +
            "<table class='table'><tr style='background-color:#d9d9d9'><td colspan='2'>Scholarships / Awards</td></tr>" +
            "<tr><th>Name of Scholarship / Awards</th><th>Year Recieved</th></tr>" +
            $scope.data4 + "</table>" +
            "<table class='table'><tr style='background-color:#d9d9d9'><td colspan='4'>Licensing Examination/s Taken</td></tr>" +
            "<tr><th>Name of Examination</th><th>Rating</th><th>Date</th><th>Place</th></tr>" +
            $scope.data5 + "</table>" +
            "<table class='table' width='100%'><tr style='background-color:#d9d9d9'><td colspan='2'>Personality Traits</td></tr>" +
            "<tr><td width='20%'>Strength</td><td>" + results.data.data6[0]['app_strength_a'] + "</td></tr>" +
            "<tr><td width='20%'>Weaknesses</td><td>" + results.data.data6[0]['app_weakness_a'] + "</td></tr></table>" +
            "<table class='table' width='100%'><tr style='background-color:#d9d9d9'><td>Additional Information</td></tr>" +
            "<tr><td>Separated from a company with a cause : " + results.data.data6[0]['app_comp_sep'] + "</td></tr><tr><td>" + results.data.data6[0]['app_comp_sep_dtl'] + "</td></tr></table>" +
            "<table class='table' width='100%'><tr style='background-color:#d9d9d9'><td>Driving Information</td></tr>" +
            "<tr><td>Years of driving experience : " + results.data.data6[0]['app_drive_year'] + "</td></tr><tr><td>Involved in vehicular accident : " + results.data.data6[0]['app_drive_accident'] + "</td></tr><tr><td>" + results.data.data6[0]['app_drive_accident_dtl'] + "</td></tr></table>" +
            "<table class='table' width='100%'><tr style='background-color:#d9d9d9'><td colspan='5'>Working Experience</td></tr>" +
            "<tr><th>Employer's Name</th><th>Last Position Held</th><th>Date Employed</th><th>Last Salary Held</th><th>Responsibilities</th></tr>" +
            $scope.data7 + "</table>" +
            "<table class='table'><tr style='background-color:#d9d9d9'><td colspan='4'>Trainings Attended</td></tr>" +
            "<tr><th>Title</th><th>Conducted by</th><th>Date</th><th>Where Held</th></tr>" +
            $scope.data8 + "</table>" +
            "<table class='table'><tr style='background-color:#d9d9d9'><td colspan='4'>Personal References</td></tr>" +
            "<tr><th>Name</th><th>Address / Phone No. </th><th>Designation</th></tr>" +
            $scope.data9 + "</table>" +
            "</table></div></div>" +
            "<table class='table'><tr style='background-color:#d9d9d9'><td colspan ='4'>Applicant Log</td></tr><tr><td>Date Update</td><td>Remarks</td><td>Details</td><td>Status</td></tr>" + $scope.appLog + "</table></div></fieldset>",
          title: "Applicant # " + appID,
          size: "large",
          buttons: {
            //if applicant is initialy scheduled by the HR
            a: {
              label: "Confirm Interview Schedule",
              className: "btn btn-primary",
              callback: function() {
                if ($isTentative == true) {
                  adminFactory.updateEPlanner(appID).then(function(eplanner) {
                    console.log(eplanner);
                    bootbox.alert("Interview Schedule successfuly confirmed!");
                  })
                } else {
                  bootbox.alert("Nothing to Confirm");
                }
                return true;
              }
            },
            //if applicant is initialy scheduled by the HR
            /*c: {
              label: "Change Interview Schedule",
              className: "btn btn-danger btn-sm",
              callback: function() {

                return true;
              }
            },*/

          }
        });
      })
    })
  }
})


app.controller('prApprovalController', function($scope, $state, authService, adminFactory, cfpLoadingBar,$stateParams,) {

  $scope.posDescription = $stateParams.posDes;
  $scope.posID = $stateParams.posID;
  $scope.cand = $stateParams.cand;

  $scope.applicantName = $stateParams.name;
  $scope.applicantID = $stateParams.id;
  $scope.positionID = $stateParams.posID2;
  $scope.positionDescription = $stateParams.posDes;

 
  $scope.userID = authService.authentication.userAccount;
  $scope.userName = authService.authentication.userFName + " " + authService.authentication.userMName + " " + authService.authentication.userLName;
  $scope.compID = authService.authentication.compID;
  console.log($scope.compID);
  $scope.rtable = authService.authentication.rtable;
  $scope.rno = authService.authentication.rno;
  $scope.branch_list=[];


  var authData = [];
  authService.fillAuthData();
  authData = authService.authentication;
  $scope.position = authData.position;

  $scope.search = [ {
    statusType: "F",
    value: "All Approvals"
  },{
    statusType: "N",
    value: "New Application"
  }, {
    statusType: "DPR",
    value: "Recommended by Division Head"
  }, {
    statusType: "R",
    value: "Approved"
    //value: "For Final Approval"
  }, {
    statusType: "X",
    value: "Received"
    //value: "Approved"
  }, {
    statusType: "D",
    value: "Disapproved"
  }, {
    statusType: "CL",
    value: "Closed"
  }];

  $scope.search.statusType = "F";

  init();

  function init() {

    var authData = [];
    authService.fillAuthData();
    authData = authService.authentication;
    if (authData.isAuth && (authData.position != 'rnkNfile')) {
      //Allow 
    } else {
      bootbox.alert("You are not Authorized to access the page!", function() {
        return true;
      });
      $state.go('home');
    }

    
    adminFactory.getBranch().then(function(result) {
      $scope.branch_list = result.data;
      console.log($scope.branch_list);
    })

   
  };

  getPR($scope.search.statusType,"statustype");
  
  function getPR(status) {
    console.log("status type",status);
    cfpLoadingBar.start();
    $isPres = false;
    // if (authService.authentication.position == 'dh') {
  	// 	$scope.search.statusType = "DPR";
		//   status = "DPR";
    //   //$isPres = true;
    // }
    console.log($scope.rno,$scope.rtable,"testmore");
    adminFactory.getPRApproval($scope.userID, $scope.rtable, $scope.rno, status, $isPres).then(function(results) {
      $scope.pr_approvals = results.data;
      console.log(results);
      cfpLoadingBar.complete();
    })
  }

 

  $scope.cancelApp = function(id) {
    adminFactory.updatePR(id, 'C', $scope.userName, $scope.userID,"").then(function(results) {
      console.log(results);
      getPR($scope.search.statusType);
    })
  }


 $scope.dispDetails = function(id, app) {
      $det = app;

      console.log("details",$det);
      if ($det['pr_emp_status'] == 'C') {
        $Status = 'Casual';
      } else if ($det['pr_emp_status'] == 'PB') {
        $Status = 'Probationary';
      } else if ($det['pr_emp_status'] == 'PR') {
        $Status = 'Project';
      } else if ($det['pr_emp_status'] == 'PT') {
        $Status = 'Part-Time';
      } else if ($det['pr_emp_status'] == 'A') {
        $Status = 'Agency';
      }else if ($det['pr_emp_status'] == 'R') {
        $Status = 'Regular/Contractual';
      } else {
        $Status = 'Others';
      }

      
     
      $scope.divID =  $det['pr_div'];
      $scope.deptID = $det['pr_dept'];
      $scope.sectID = null;
      if($det['pr_status']=='N'){
        $scope.position = 'sh';
      }else if($det['pr_status']=='DPR'){
        $scope.position = 'dvh';
      }else {
        $scope.position = 'hr';
      }
      
      if($det['pr_emp_status'] != 'R'){
        $det['pr_emp_type'] = "N/A";
        $det['pr_ass_to_proj'] = "N/A";
        $det['pr_proj_name'] = "N/A";
        $det['pr_under_probi'] = "N/A";
      } 


      const selectedBranch = $scope.branch_list.find(branch => branch.branch_code === $det['branch_id']);
      if (selectedBranch) {
        $scope.branchCode = selectedBranch.branch_code;
        $scope.branchName = selectedBranch.branch_name;
        console.log("Selected Branch Code:", selectedBranch.branch_code);
        console.log("Selected Branch Name:", selectedBranch.branch_name);
      } else {
        console.log("Branch not found");
      }

      if($det['sect_name']== null){
        $det['sect_name'] = ''
      }
      if($det['pr_div_des']== null){
        $det['pr_div_des'] = ''
      }
      if($scope.branchName== null){
        $scope.branchName = ''
      }
      if($scope.branchCode== null){
        $scope.branchCode = ''
      }


      bootbox.dialog({
        animate: true,
        size: "large",
        message: '<fieldset><div><h4><img src="contents/images/' + $det['pr_comp_id'] + '.png" /> &nbsp &nbsp PERSONNEL REQUISITION</h4></div><div class="col-xs-12 col-sm-12 col-md-2"><h5>PR ID </h5><input type="text" class="form-control input-sm" value="' + $det['id'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-4"><h5>Requisitioning Division </h5><input type="text" class="form-control input-sm" value="' + $det['pr_div_des'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-6"><h5>Requisitioning Department </h5><input type="text" class="form-control input-sm" value="' + $det['pr_dept_des'] + '" readonly/></div>' +
          '<div class="col-xs-12 col-sm-12 col-md-6"><h5>Position Title </h5><input type="text" class="form-control input-sm" value="' + $det['pr_position_des'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Status </h5><input type="text" class="form-control input-sm" value="' + $Status + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>If others </h5><input type="text" class="form-control input-sm" value="' + $det['pr_emp_oth_status'] + '" readonly/></div>' +

          
          '<div class="col-xs-12 col-sm-12 col-md-3"><h5>Department</h5><input type="text" class="form-control input-sm" value="' + $det['pr_dept_des'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Division</h5><input type="text" class="form-control input-sm" value="' + $det['pr_div_des'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Section</h5><input type="text" class="form-control input-sm" value="' + $det['sect_name'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"> <h5>Branch</h5> ' + 
          '<input type="text" class="form-control input-sm" value="' +   $scope.branchCode +' ' + $scope.branchName + '" readonly/></div>' +
          
          
          '<div class="col-xs-12 col-sm-12 col-md-3"><h5>Employment Type </h5><input type="text" class="form-control input-sm" value="' + $det['pr_emp_type'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Under Probation </h5><input type="text" class="form-control input-sm" value="' + $det['pr_under_probi'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Assigned To Project</h5><input type="text" class="form-control input-sm" value="' + $det['pr_ass_to_proj'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Project Name </h5><input type="text" class="form-control input-sm" value="' + $det['pr_proj_name'] + '" readonly/></div>' +


          '<div class="col-xs-12 col-sm-12 col-md-3"><h5>Date Needed </h5><input type="text" class="form-control input-sm" value="' + $det['pr_date_need'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>No. Required </h5><input type="text" class="form-control input-sm" value="' + $det['pr_num_rqrd'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Age Range </h5><input type="text" class="form-control input-sm" value="' + $det['pr_age_range'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Sex </h5><input type="text" class="form-control input-sm" value="' + $det['pr_sex'] + '" readonly/></div>' +
          '<div class="col-xs-12 col-sm-12 col-md-12"><h5>Reason for Request</h5><input type="text" class="form-control input-sm" value="' + $det['pr_reason_rqst'] + '" readonly/></div>' +
          '<div class="col-xs-12 col-sm-12 col-md-12"><h5></h5><input type="text" class="form-control input-sm" value="' + $det['pr_reason_rqst_dtl'] + '" readonly/></div>' +
          '<div class="col-xs-12 col-sm-12 col-md-12"><br/></div><div class="page-header"><h4>Job Specification</h4></div>' +
          '<div class="col-xs-12 col-sm-12 col-md-2"><h5>EDUCATION</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_educ1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_educ2'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_educ3'] + '" readonly/><br/></div>' +
          '<div class="col-xs-12 col-sm-12 col-md-2"><h5>WORK EXPERIENCE</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_wrk_exp1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_wrk_exp2'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_wrk_exp3'] + '" readonly/><br/></div>' +
          '<div class="col-xs-12 col-sm-12 col-md-2"><h5>LICENSING REQUIREMENTS</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_licensing_req1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_licensing_req2'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_licensing_req3'] + '" readonly/><br/></div>' +
          '<div class="col-xs-12 col-sm-12 col-md-2"><h5>SKILLS/ABILITIES</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_skills'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_skills_1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_skills_2'] + '" readonly/><br/></div>' +
          '<div class="col-xs-12 col-sm-12 col-md-2"><h5>PERSONAL CHARACTERISTICS</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_personal_char'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_personal_char_1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_personal_char_2'] + '" readonly/></div>' +
          '</fieldset>',
        title: "HRIS+",
        buttons: {
          ...(($det['pr_status']=='N' && $det['approver_id']== $scope.userID && ($det['is_confirmed']=='2' || $det['is_confirmed']== '0')|| ($det['pr_status']=='N' && $det['approver_alt_id']== $scope.userID && ($det['is_confirmed']=='1' || $det['is_confirmed']== '0')) ) &&{
            recommend: {
              label: "Recommend",
              className: "btn-primary",
              callback: function () {
               

                 $scope.bothApprover = $det["both_approver"];
                 $scope.isConfirmed = $det['is_confirmed'];
                 console.log("isConfirmed",  $scope.isConfirmed,$scope.bothApprover);
         
                 if($scope.bothApprover == '1'){
                     $scope.isConfirmed = 'null';
                     $scope.prStatus = 'DPR';
                 }else if($scope.bothApprover == '0' && $scope.isConfirmed == null){
                   if($det['approver_id'] == $scope.userID){
                       $scope.isConfirmed = 1;
                       $scope.prStatus = 'N';
                   }else if($det['approver_alt_id'] == $scope.userID){
                       $scope.isConfirmed = 2;
                       $scope.prStatus = 'N';
                   }
         
                 }else if($scope.bothApprover == '0' && $scope.isConfirmed == '1'){
                       $scope.isConfirmed = 'null';
                       $scope.prStatus = 'DPR';
                 }else if($scope.bothApprover == '0' && $scope.isConfirmed == '2'){
                       $scope.isConfirmed = 'null';
                       $scope.prStatus= 'DPR';
                 }

                 console.log("test pr payload",id,  $scope.prStatus, $scope.userName, $scope.userID,$scope.isConfirmed,)
             
              adminFactory.updatePR(id,  $scope.prStatus, $scope.userName, $scope.userID,$scope.isConfirmed).then(function(results) {
              adminFactory.emailPR($scope.userName, $det.pr_position_id, $det['pr_num_rqrd'], "", $status).success(function(res) {
                console.log(res);
              }).error(function() {
                console.log("error");
              });
                bootbox.alert("You have successfuly Recommended the PR Application");
                getPR($scope.search.statusType);
              })
              return true;
              }
            }
          }),
          ...(($det['pr_status']=='DPR' && $det['approver_id']== $scope.userID && ($det['is_confirmed']=='2' || $det['is_confirmed']== '0')|| ($det['pr_status']=='DPR' && $det['approver_alt_id']== $scope.userID && ($det['is_confirmed']=='1' || $det['is_confirmed']== '0')) ) &&{
            approve: {
              label: "Approve",
              className: "btn-primary",
              callback: function () {
               

                $scope.bothApprover = $det["both_approver"];
                $scope.isConfirmed = $det['is_confirmed'];
                console.log("isConfirmed",  $scope.isConfirmed,$scope.bothApprover);
        
                if($scope.bothApprover == '1'){
                    $scope.isConfirmed = 'null';
                    $scope.prStatus = 'R';
                }else if($scope.bothApprover == '0' && $scope.isConfirmed == '0'){
                  if($det['approver_id'] == $scope.userID){
                      $scope.isConfirmed = 1;
                      $scope.prStatus = 'DPR';
                  }else if($det['approver_alt_id'] == $scope.userID){
                      $scope.isConfirmed = 2;
                      $scope.prStatus = 'DPR';
                  }
        
                }else if($scope.bothApprover == '0' && $scope.isConfirmed == '1'){
                      $scope.isConfirmed = 'null';
                      $scope.prStatus = 'R';
                }else if($scope.bothApprover == '0' && $scope.isConfirmed == '2'){
                      $scope.isConfirmed = 'null';
                      $scope.prStatus= 'R';
                }

                console.log("test pr payload",id,  $scope.prStatus, $scope.userName, $scope.userID,$scope.isConfirmed,)
            
             adminFactory.updatePR(id,  $scope.prStatus, $scope.userName, $scope.userID,$scope.isConfirmed).then(function(results) {
             adminFactory.emailPR($scope.userName, $det.pr_position_id, $det['pr_num_rqrd'], "", $status).success(function(res) {
               console.log(res);
             }).error(function() {
               console.log("error");
             });
               bootbox.alert("You have successfuly Approved the PR Application");
               getPR($scope.search.statusType);
             })
             return true;
             }
            }
          }),
          ...(($det['pr_status']=='R' && $det['approver_id']== $scope.userID && ($det['is_confirmed']=='2' || $det['is_confirmed']== '0')|| ($det['pr_status']=='R' && $det['approver_alt_id']== $scope.userID && ($det['is_confirmed']=='1' || $det['is_confirmed']== '0')) ) &&{
            cancel: {
              label: "Receive",
              className: "btn-primary",
              callback: function () {
               

                $scope.bothApprover = $det["both_approver"];
                $scope.isConfirmed = $det['is_confirmed'];
                console.log("isConfirmed",  $scope.isConfirmed,$scope.bothApprover);
        
                if($scope.bothApprover == '1'){
                    $scope.isConfirmed = 'null';
                    $scope.prStatus = 'X';
                }else if($scope.bothApprover == '0' && $scope.isConfirmed == '0'){
                  if($det['approver_id'] == $scope.userID){
                      $scope.isConfirmed = 1;
                      $scope.prStatus = 'R';
                  }else if($det['approver_alt_id'] == $scope.userID){
                      $scope.isConfirmed = 2;
                      $scope.prStatus = 'R';
                  }
        
                }else if($scope.bothApprover == '0' && $scope.isConfirmed == '1'){
                      $scope.isConfirmed = 'null';
                      $scope.prStatus = 'X';
                }else if($scope.bothApprover == '0' && $scope.isConfirmed == '2'){
                      $scope.isConfirmed = 'null';
                      $scope.prStatus= 'X';
                }

                console.log("test pr payload",id,  $scope.prStatus, $scope.userName, $scope.userID,$scope.isConfirmed,)
            
             adminFactory.updatePR(id,  $scope.prStatus, $scope.userName, $scope.userID,$scope.isConfirmed).then(function(results) {
             adminFactory.emailPR($scope.userName, $det.pr_position_id, $det['pr_num_rqrd'], "", $status).success(function(res) {
               console.log(res);
             }).error(function() {
               console.log("error");
             });
               bootbox.alert("You have successfuly Recommended the PR Application");
               getPR($scope.search.statusType);
             })
             return true;
             }
            }
          }),
          disapprove: {
            label: "Disapprove",
            className: "btn btn-danger",
            callback: function() {
              $status = "D";
              adminFactory.updatePR(id, $status, $scope.userName, $scope.userID,4).then(function(results) {
                bootbox.alert("You have successfuly disapproved PR Application");
                getPR($scope.search.statusType);
              })
              return true;
            }
          },
          // print: {
          //   label: "Print",
          //   className: "btn btn-primary",
          //   callback: function() {
          //     newWin = window.open("");
          //     newWin.document.write('<html><head><style>table, th, td { border-collapse: collapse; font-size: 90%;} </style></head>' +
          //       '<body><div><img src="contents/images/' + $det['pr_comp_id'] + '.png" /> &nbsp &nbsp PERSONNEL REQUISITION</div><br/><table width="100%" border="1"><tr style="height:30px"><td width="30%" >PR ID: ' + $det['id'] + '</td><td width="40%">Requisitioning Division: ' + $det['pr_div_des'] + '</td><td width="50%" colspan="2">Requisitioning Department: ' + $det['pr_dept_des'] + '</td></tr>' +
          //       '<tr style="height:30px"><td width="30%" colspan="2">Position Title: ' + $det['pr_position_des'] + '</td><td width="50%" colspan="2">Status: ' + $status + '&nbsp &nbsp' + $det['pr_emp_oth_status'] + '</td></tr>' +
          //       '<tr style="height:30px"><td width="25%">Date Needed: ' + $det['pr_date_need'] + '</td><td width="25%">Number Required: ' + $det['pr_num_rqrd'] + '</td><td width="25%">Age Range: ' + $det['pr_age_range'] + '</td><td width="25%">Sex: ' + $det['pr_sex'] + '</td></tr>' +
          //       '<tr><td width="100%" colspan="4">Reason for Request: <br/> &nbsp &nbsp &nbsp &nbsp &nbsp &nbsp' + $det['pr_reason_rqst'] + ' <br/> &nbsp &nbsp &nbsp &nbsp &nbsp &nbsp &nbsp &nbsp &nbsp &nbsp' + $det['pr_reason_rqst_dtl'] + ' &nbsp</td></tr>' +
          //       '<tr><td width="100%" colspan="4"><br/>JOB SPECIFICATION <br/><br/><table width="100%" border="0" style="font-size:15px">' +
          //       '<tr><td width="35%">EDUCATION</td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_educ1']) + '<br/> </td><td width="3%"></td></tr>' +
          //       '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_educ2']) + '<br/> </td><td width="3%"></td></tr>' +
          //       '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_educ3']) + '<br/> </td><td width="3%"></td></tr>' +
          //       '<tr><td width="35%"><br/>WORK EXPERIENCE</td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;"><br/>' + nullCheck($det['pr_wrk_exp1']) + '<br/> </td><td width="3%"></td></tr>' +
          //       '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_wrk_exp2']) + '<br/> </td><td width="3%"></td></tr>' +
          //       '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_wrk_exp3']) + '<br/> </td><td width="3%"></td></tr>' +
          //       '<tr><td width="35%"><br/>LICENSING REQUIREMENTS</td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;"><br/>' + nullCheck($det['pr_licensing_req1']) + '<br/> </td><td width="3%"></td></tr>' +
          //       '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_licensing_req2']) + '<br/> </td><td width="3%"></td></tr>' +
          //       '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_licensing_req3']) + '<br/> </td><td width="3%"></td></tr>' +
          //       '<tr><td width="35%"><br/>SKILLS/ABILITIES</td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;"><br/>' + nullCheck($det['pr_skills']) + '<br/> </td><td width="3%"></td></tr>' +
          //       '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_skills_1']) + '<br/> </td><td width="3%"></td></tr>' +
          //       '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_skills_2']) + '<br/> </td><td width="3%"></td></tr>' +
          //       '<tr><td width="35%"><br/>PERSONAL CHARACTERISTICS</td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;"><br/>' + nullCheck($det['pr_personal_char']) + '<br/> </td><td width="3%"></td></tr>' +
          //       '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_personal_char_1']) + '<br/> </td><td width="3%"></td></tr>' +
          //       '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_personal_char_2']) + '<br/> </td><td width="3%"></td></tr>' +
          //       '</table><br/><br/></td></tr>' +
          //       '<tr><td colspan="4"><table width="100%" style="font-size:15px; height:70px" ><tr><td align="right"><br/>Requested by: </td><td align="center"><br/><u>&nbsp &nbsp &nbsp ' + $det['pr_req_by'] + ' &nbsp &nbsp &nbsp </u><br/> Signature Over Printed Name</td><td align="right"><br/>Recommended by: </td><td align="center"><br/><u>&nbsp &nbsp &nbsp ' + $det['pr_rcmd_by'] + ' &nbsp &nbsp &nbsp </u><br/> Signature Over Printed Name</td></tr></table></td></tr>' +
          //       '<tr><td colspan="4" align="center"><br/>FOR HR USE ONLY <table width="100%" style="font-size:15px"><tr><td align="center"><br/>Date: ___________________</td><td align="center"><br/>Recommending Approval <br/><br/> _______________________ <br/> OD - HR Manager <br/> Signature Over Printed Name </td><td align="center"><br/>Approved by <br/><br/> _______________________ <br/> Department Head <br/> Signature Over Printed Name </td></tr>' +
          //       '<tr><td colspan="3" align="right" style="font-size:10px;""><br/>Form No. HRM-006(Rev. 2, effective 20 February 2006)</td></tr></table></td></tr></table>' +
          //       '</body></html>');
          //     newWin.print();
          //     newWin.close();
          //     return true;
          //   }
          // },
        }
      });
  
    //   adminFactory.getPRApprover($scope.position, $scope.userID,$scope.compID, $scope.deptID, $scope.divID, $scope.sectID,$scope.isConfirmed ).then(function(result){
    //     $scope.approver = result.data["approver_id"];
    //     $scope.approverAlt = result.data["approver_id_alt"];
    //     $scope.bothApprover = result.data["both_approver"];
        
    //     console.log("tommy",status)
      
    //   console.log("test10",$scope.userID,$scope.approver,$scope.position)
    
    //   if (status == 'N' && ( ($scope.userID == $scope.approver && $scope.isConfirmed != 1) || ($scope.userID == $scope.approverAlt && $scope.isConfirmed != 2))) {
        
    //     $scope.bothApprover = result.data["both_approver"];
    //     console.log("isConfirmed",  $scope.isConfirmed,$scope.bothApprover);

    //     if($scope.bothApprover == '1'){
    //         $scope.isConfirmed = 3;
    //         $status = 'DPR';
    //     }else if($scope.bothApprover == '0' && $scope.isConfirmed == null){
    //       if($scope.approver == $scope.userID){
    //           $scope.isConfirmed = 1;
    //           $status = 'N';
    //       }else if($scope.approverAlt == $scope.userID){
    //           $scope.isConfirmed = 2;
    //           $status = 'N';

    //       }

    //     }else if($scope.bothApprover == '0' && $scope.isConfirmed == '1'){
    //           $scope.isConfirmed = 3;
    //           $status = 'DPR';
    //     }else if($scope.bothApprover == '0' && $scope.isConfirmed == '2'){
    //           $scope.isConfirmed = 3;
    //           $status = 'DPR';
    //     }

      

    //     // console.log(id, $status, $scope.userName, $scope.userID,$scope.isConfirmed, "ito yung isesend");

    //     bootbox.dialog({
    //       animate: true,
    //       size: "large",
    //       message: '<fieldset><div><h4><img src="contents/images/' + $det['pr_comp_id'] + '.png" /> &nbsp &nbsp PERSONNEL REQUISITIONs</h4></div><div class="col-xs-12 col-sm-12 col-md-2"><h5>PR ID </h5><input type="text" class="form-control input-sm" value="' + $det['id'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-4"><h5>Requisitioning Division </h5><input type="text" class="form-control input-sm" value="' + $det['pr_div_des'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-6"><h5>Requisitioning Department </h5><input type="text" class="form-control input-sm" value="' + $det['pr_dept_des'] + '" readonly/></div>' +
    //         '<div class="col-xs-12 col-sm-12 col-md-6"><h5>Position Title </h5><input type="text" class="form-control input-sm" value="' + $det['pr_position_des'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Status </h5><input type="text" class="form-control input-sm" value="' + $Status + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>If others </h5><input type="text" class="form-control input-sm" value="' + $det['pr_emp_oth_status'] + '" readonly/></div>' +

    //         '<div class="col-xs-12 col-sm-12 col-md-3"><h5>Employment Type </h5><input type="text" class="form-control input-sm" value="' + $det['pr_emp_type'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Under Probation </h5><input type="text" class="form-control input-sm" value="' + $det['pr_under_probi'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Assigned To Project</h5><input type="text" class="form-control input-sm" value="' + $det['pr_ass_to_proj'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Project Name </h5><input type="text" class="form-control input-sm" value="' + $det['pr_proj_name'] + '" readonly/></div>' +

    //         '<div class="col-xs-12 col-sm-12 col-md-3"><h5>Date Needed </h5><input type="text" class="form-control input-sm" value="' + $det['pr_date_need'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>No. Required </h5><input type="text" class="form-control input-sm" value="' + $det['pr_num_rqrd'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Age Range </h5><input type="text" class="form-control input-sm" value="' + $det['pr_age_range'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Sex </h5><input type="text" class="form-control input-sm" value="' + $det['pr_sex'] + '" readonly/></div>' +
    //         '<div class="col-xs-12 col-sm-12 col-md-3"><h5>Date Needed </h5><input type="text" class="form-control input-sm" value="' + $det['pr_date_need'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>No. Required </h5><input type="text" class="form-control input-sm" value="' + $det['pr_num_rqrd'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Age Range </h5><input type="text" class="form-control input-sm" value="' + $det['pr_age_range'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Sex </h5><input type="text" class="form-control input-sm" value="' + $det['pr_sex'] + '" readonly/></div>' +
    //         '<div class="col-xs-12 col-sm-12 col-md-3"><h5>Date Needed </h5><input type="text" class="form-control input-sm" value="' + $det['pr_date_need'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>No. Required </h5><input type="text" class="form-control input-sm" value="' + $det['pr_num_rqrd'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Age Range </h5><input type="text" class="form-control input-sm" value="' + $det['pr_age_range'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Sex </h5><input type="text" class="form-control input-sm" value="' + $det['pr_sex'] + '" readonly/></div>' +
    //         '<div class="col-xs-12 col-sm-12 col-md-12"><h5>Reason for Request</h5><input type="text" class="form-control input-sm" value="' + $det['pr_reason_rqst'] + '" readonly/></div>' +
    //         '<div class="col-xs-12 col-sm-12 col-md-12"><h5></h5><input type="text" class="form-control input-sm" value="' + $det['pr_reason_rqst_dtl'] + '" readonly/></div>' +
    //         '<div class="col-xs-12 col-sm-12 col-md-12"><br/></div><div class="page-header"><h4>Job Specification</h4></div>' +
    //         '<div class="col-xs-12 col-sm-12 col-md-2"><h5>EDUCATION</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_educ1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_educ2'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_educ3'] + '" readonly/><br/></div>' +
    //         '<div class="col-xs-12 col-sm-12 col-md-2"><h5>WORK EXPERIENCE</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_wrk_exp1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_wrk_exp2'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_wrk_exp3'] + '" readonly/><br/></div>' +
    //         '<div class="col-xs-12 col-sm-12 col-md-2"><h5>LICENSING REQUIREMENTS</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_licensing_req1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_licensing_req2'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_licensing_req3'] + '" readonly/><br/></div>' +
    //         '<div class="col-xs-12 col-sm-12 col-md-2"><h5>SKILLS/ABILITIES</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_skills'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_skills_1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_skills_2'] + '" readonly/><br/></div>' +
    //         '<div class="col-xs-12 col-sm-12 col-md-2"><h5>PERSONAL CHARACTERISTICS</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_personal_char'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_personal_char_1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_personal_char_2'] + '" readonly/></div>' +
    //         '</fieldset>',
    //       title: "HRIS+",
    //       buttons: {
    //         approve: {
    //           label: "Recommend",
    //           className: "btn btn-primary",
    //           callback: function() {

    //             // $status = "DPR";
		// 		        console.log($det);
    //             adminFactory.updatePR(id, $status, $scope.userName, $scope.userID,$scope.isConfirmed).then(function(results) {
		// 			// adminFactory.emailPR($scope.userName, $det.pr_position_id, $det['pr_num_rqrd'], "", $status).success(function(res) {
		// 			//   console.log(res);
		// 			// }).error(function() {
		// 			//   console.log("error");
		// 			// });
    //               bootbox.alert("You have successfuly Recommended the PR Application");
    //               getPR($scope.search.statusType);
    //             })
    //             return true;
    //           }
    //         },
    //         disapprove: {
    //           label: "Disapprove",
    //           className: "btn btn-danger",
    //           callback: function() {
    //             $status = "D";
    //             adminFactory.updatePR(id, $status, $scope.userName, $scope.userID,4).then(function(results) {
    //               bootbox.alert("You have successfuly disapprove PR Application");
    //               getPR($scope.search.statusType);
    //             })
    //             return true;
    //           }
    //         }
    //       }
    //     });
    //   } else if ( (status == 'DPR' ) &&  ( ($scope.userID == $scope.approver && $scope.isConfirmed != 1) || ($scope.userID == $scope.approverAlt && $scope.isConfirmed != 2))) {

    //     $scope.bothApprover = result.data["both_approver"];
    //     console.log("isConfirmed",  $scope.isConfirmed,$scope.bothApprover);

    //     if($scope.bothApprover == '1'){
    //         $scope.isConfirmed = 3;
    //         $status = 'R';
    //     }else if($scope.bothApprover == '0' && $scope.isConfirmed == null){
    //       if($scope.approver == $scope.userID){
    //           $scope.isConfirmed = 1;
    //           $status = 'DPR';
    //       }else if($scope.approverAlt == $scope.userID){
    //           $scope.isConfirmed = 2;
    //           $status = 'DPR';

    //       }

    //     }else if($scope.bothApprover == '0' && $scope.isConfirmed == '1'){
    //           $scope.isConfirmed = 3;
    //           $status = 'R';
    //     }else if($scope.bothApprover == '0' && $scope.isConfirmed == '2'){
    //           $scope.isConfirmed = 3;
    //           $status = 'R';
    //     }

        

    //     // console.log(id, $status, $scope.userName, $scope.userID,$scope.isConfirmed, "ito yung isesend");
    //     bootbox.dialog({
    //       animate: true,
    //       size: "large",
    //       message: '<fieldset><div><h4><img src="contents/images/' + $det['pr_comp_id'] + '.png" /> &nbsp &nbsp PERSONNEL REQUISITION</h4></div><div class="col-xs-12 col-sm-12 col-md-2"><h5>PR ID </h5><input type="text" class="form-control input-sm" value="' + $det['id'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-4"><h5>Requisitioning Division </h5><input type="text" class="form-control input-sm" value="' + $det['pr_div_des'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-6"><h5>Requisitioning Department </h5><input type="text" class="form-control input-sm" value="' + $det['pr_dept_des'] + '" readonly/></div>' +
    //         '<div class="col-xs-12 col-sm-12 col-md-6"><h5>Position Title </h5><input type="text" class="form-control input-sm" value="' + $det['pr_position_des'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Status </h5><input type="text" class="form-control input-sm" value="' + $Status + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>If others </h5><input type="text" class="form-control input-sm" value="' + $det['pr_emp_oth_status'] + '" readonly/></div>' +
            
    //         '<div class="col-xs-12 col-sm-12 col-md-3"><h5>Employment Type </h5><input type="text" class="form-control input-sm" value="' + $det['pr_emp_type'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Under Probation </h5><input type="text" class="form-control input-sm" value="' + $det['pr_under_probi'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Assigned To Project</h5><input type="text" class="form-control input-sm" value="' + $det['pr_ass_to_proj'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Project Name </h5><input type="text" class="form-control input-sm" value="' + $det['pr_proj_name'] + '" readonly/></div>' +

    //         '<div class="col-xs-12 col-sm-12 col-md-3"><h5>Date Needed </h5><input type="text" class="form-control input-sm" value="' + $det['pr_date_need'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>No. Required </h5><input type="text" class="form-control input-sm" value="' + $det['pr_num_rqrd'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Age Range </h5><input type="text" class="form-control input-sm" value="' + $det['pr_age_range'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Sex </h5><input type="text" class="form-control input-sm" value="' + $det['pr_sex'] + '" readonly/></div>' +
    //         '<div class="col-xs-12 col-sm-12 col-md-12"><h5>Reason for Request</h5><input type="text" class="form-control input-sm" value="' + $det['pr_reason_rqst'] + '" readonly/></div>' +
    //         '<div class="col-xs-12 col-sm-12 col-md-12"><h5></h5><input type="text" class="form-control input-sm" value="' + $det['pr_reason_rqst_dtl'] + '" readonly/></div>' +
    //         '<div class="col-xs-12 col-sm-12 col-md-12"><br/></div><div class="page-header"><h4>Job Specification</h4></div>' +
    //         '<div class="col-xs-12 col-sm-12 col-md-2"><h5>EDUCATION</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_educ1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_educ2'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_educ3'] + '" readonly/><br/></div>' +
    //         '<div class="col-xs-12 col-sm-12 col-md-2"><h5>WORK EXPERIENCE</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_wrk_exp1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_wrk_exp2'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_wrk_exp3'] + '" readonly/><br/></div>' +
    //         '<div class="col-xs-12 col-sm-12 col-md-2"><h5>LICENSING REQUIREMENTS</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_licensing_req1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_licensing_req2'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_licensing_req3'] + '" readonly/><br/></div>' +
    //         '<div class="col-xs-12 col-sm-12 col-md-2"><h5>SKILLS/ABILITIES</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_skills'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_skills_1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_skills_2'] + '" readonly/><br/></div>' +
    //         '<div class="col-xs-12 col-sm-12 col-md-2"><h5>PERSONAL CHARACTERISTICS</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_personal_char'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_personal_char_1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_personal_char_2'] + '" readonly/></div>' +
    //         '</fieldset>',
    //       title: "HRIS+",
    //       buttons: {
    //         approve: {
    //           label: "Approve",
    //           className: "btn btn-primary",
    //           callback: function() {
    //             // $status = "R";
    //             adminFactory.updatePR(id, $status, $scope.userName, $scope.userID,$scope.isConfirmed).then(function(results) {
    //               bootbox.alert("You have successfuly Approved PR Application");
    //               getPR($scope.search.statusType);
    //             })
    //             return true;
    //           }
    //         },
    //         disapprove: {
    //           label: "Disapprove",
    //           className: "btn btn-danger",
    //           callback: function() {
    //             $status = "D";
    //             adminFactory.updatePR(id, $status, $scope.userName, $scope.userID,4).then(function(results) {
    //               bootbox.alert("You have successfuly disapprove PR Application");
    //               getPR($scope.search.statusType);
    //             })
    //             return true;
    //           }
    //         }
    //       }
    //     });
    //   } else {
            
    //     $scope.bothApprover = result.data["both_approver"];
    //     console.log("isConfirmed",  $scope.isConfirmed,$scope.bothApprover);

    //     if($scope.bothApprover == '1'){
    //         $scope.isConfirmed = 3;
    //     }else if($scope.bothApprover == '0' && $scope.isConfirmed == null){
    //       if($scope.approver == $scope.userID){
    //           $scope.isConfirmed = 1;
    //           $status = 'N';
    //       }else if($scope.approverAlt == $scope.userID){
    //           $scope.isConfirmed = 2;
    //           $status = 'N';

    //       }

    //     }else if($scope.bothApprover == '0' && $scope.isConfirmed == '1'){
    //           $scope.isConfirmed = 3;
    //           $status = 'DPR';
    //     }else if($scope.bothApprover == '0' && $scope.isConfirmed == '2'){
    //           $scope.isConfirmed = 3;
    //           $status = 'DPR';
    //     }
    //     // console.log(id, $status, $scope.userName, $scope.userID,$scope.isConfirmed, "ito yung isesend");
    //     bootbox.dialog({
    //       animate: true,
    //       size: "large",
    //       message: '<fieldset><div><h4><img src="contents/images/' + $det['pr_comp_id'] + '.png" /> &nbsp &nbsp PERSONNEL REQUISITION</h4></div><div class="col-xs-12 col-sm-12 col-md-2"><h5>PR ID </h5><input type="text" class="form-control input-sm" value="' + $det['id'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-4"><h5>Requisitioning Division </h5><input type="text" class="form-control input-sm" value="' + $det['pr_div_des'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-6"><h5>Requisitioning Department </h5><input type="text" class="form-control input-sm" value="' + $det['pr_dept_des'] + '" readonly/></div>' +
    //         '<div class="col-xs-12 col-sm-12 col-md-6"><h5>Position Title </h5><input type="text" class="form-control input-sm" value="' + $det['pr_position_des'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Status </h5><input type="text" class="form-control input-sm" value="' + $Status + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>If others </h5><input type="text" class="form-control input-sm" value="' + $det['pr_emp_oth_status'] + '" readonly/></div>' +
    //         '<div class="col-xs-12 col-sm-12 col-md-3"><h5>Employment Type </h5><input type="text" class="form-control input-sm" value="' + $det['pr_emp_type'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Under Probation </h5><input type="text" class="form-control input-sm" value="' + $det['pr_under_probi'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Assigned To Project</h5><input type="text" class="form-control input-sm" value="' + $det['pr_ass_to_proj'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Project Name </h5><input type="text" class="form-control input-sm" value="' + $det['pr_proj_name'] + '" readonly/></div>' +
    //         '<div class="col-xs-12 col-sm-12 col-md-3"><h5>Date Needed </h5><input type="text" class="form-control input-sm" value="' + $det['pr_date_need'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>No. Required </h5><input type="text" class="form-control input-sm" value="' + $det['pr_num_rqrd'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Age Range </h5><input type="text" class="form-control input-sm" value="' + $det['pr_age_range'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Sex </h5><input type="text" class="form-control input-sm" value="' + $det['pr_sex'] + '" readonly/></div>' +
    //         '<div class="col-xs-12 col-sm-12 col-md-12"><h5>Reason for Request</h5><input type="text" class="form-control input-sm" value="' + $det['pr_reason_rqst'] + '" readonly/></div>' +
    //         '<div class="col-xs-12 col-sm-12 col-md-12"><h5></h5><input type="text" class="form-control input-sm" value="' + $det['pr_reason_rqst_dtl'] + '" readonly/></div>' +
    //         '<div class="col-xs-12 col-sm-12 col-md-12"><br/></div><div class="page-header"><h4>Job Specification</h4></div>' +
    //         '<div class="col-xs-12 col-sm-12 col-md-2"><h5>EDUCATION</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_educ1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_educ2'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_educ3'] + '" readonly/><br/></div>' +
    //         '<div class="col-xs-12 col-sm-12 col-md-2"><h5>WORK EXPERIENCE</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_wrk_exp1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_wrk_exp2'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_wrk_exp3'] + '" readonly/><br/></div>' +
    //         '<div class="col-xs-12 col-sm-12 col-md-2"><h5>LICENSING REQUIREMENTS</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_licensing_req1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_licensing_req2'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_licensing_req3'] + '" readonly/><br/></div>' +
    //         '<div class="col-xs-12 col-sm-12 col-md-2"><h5>SKILLS/ABILITIES</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_skills'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_skills_1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_skills_2'] + '" readonly/><br/></div>' +
    //         '<div class="col-xs-12 col-sm-12 col-md-2"><h5>PERSONAL CHARACTERISTICS</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="' + $det['pr_personal_char'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_personal_char_1'] + '" readonly/><br/><input type="text" class="form-control input-sm" value="' + $det['pr_personal_char_2'] + '" readonly/></div>' +
            
    //         '</fieldset>',
    //       title: "HRIS+",
    //       buttons: {
    //         approve: {
    //           label: "Close",
    //           className: "btn btn-primary",
    //           callback: function() {

    //             return true;
    //           }
    //         }
    //       }
    //     });
    //   }

    // });

    
  }
})