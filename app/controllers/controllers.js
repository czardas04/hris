app.directive("calendar", function(adminFactory, authService, $rootScope) { 
  return {
    restrict: "E",
    templateUrl: "app/partials/calendar.html",
    scope: {
      selected: "="
    },
    link: function(scope) {
      scope.selected = _removeTime(scope.selected || moment());
      scope.month = scope.selected.clone();
      scope.test = "WOW";
      var start = scope.selected.clone();
      start.date(1);
      _removeTime(start.day(0));


      _buildMonth(scope, start, scope.month);

      scope.select = function(day) {
        scope.selected = day.date;
        $a = moment(day.date._d).format('YYYY-MM-DD');
        $userID = authService.authentication.userAccount;
        $userLName = authService.authentication.userLName;
        //alert($userLName);
        adminFactory.getSchedule($userID, $a).then(function(results) {
          console.log(results);
          /*$schedLenght = results.data.length - 1;
          $x = 0;
          $rootScope.schedules = [];
          while($schedLenght >= $x){
            $rootScope.schedules.push({title : results.data[$x]['e_remarks'], details : results.data[$x]['e_room_des'] + " at " + results.data[$x]['e_time_f'] + " to " + results.data[$x]['e_time_t']});
            $x++;
          }
          $rootScope.sheduleLength = $rootScope.schedules.length;
          console.log($rootScope.sheduleLength);*/
          $rootScope.schedules = results.data;
          $rootScope.sheduleLength = $rootScope.schedules.length;
        })
        adminFactory.getAttendanceLogDay($userID, $a, $userLName).then(function(results) {
          $rootScope.attendanceLogs = results.data;
        })

        //console.log($a);
      };

      scope.next = function() {
        var next = scope.month.clone();
        _removeTime(next.month(next.month() + 1).date(1));
        scope.month.month(scope.month.month() + 1);
        _buildMonth(scope, next, scope.month);
      };

      scope.previous = function() {
        var previous = scope.month.clone();
        _removeTime(previous.month(previous.month() - 1).date(1));
        scope.month.month(scope.month.month() - 1);
        _buildMonth(scope, previous, scope.month);
      };
    }
  };

  function _removeTime(date) {
    return date.day(0).hour(0).minute(0).second(0).millisecond(0);
  }

  function _buildMonth(scope, start, month) {
    scope.weeks = [];
    var done = false,
      date = start.clone(),
      monthIndex = date.month(),
      count = 0;
    while (!done) {
      scope.weeks.push({
        days: _buildWeek(date.clone(), month)
      });
      date.add(1, "w");
      done = count++ > 2 && monthIndex !== date.month();
      monthIndex = date.month();
    }
  }

  function _buildWeek(date, month) {
    var days = [];
    for (var i = 0; i < 7; i++) {
      days.push({
        name: date.format("dd").substring(0, 1),
        number: date.date(),
        isCurrentMonth: date.month() === month.month(),
        isToday: date.isSame(new Date(), "day"),
        date: date
      });
      date = date.clone();
      date.add(1, "d");
    }
    return days;
  }
});


$(function() {
  Notification.init({
    "selector": ".bb-alert"
  });
});

var Notification = (function() {
  "use strict";

  var elem,
    hideHandler,
    that = {};

  that.init = function(options) {
    elem = $(options.selector);
    elem.delay(0).fadeOut();
  };

  that.show = function(text) {
    clearTimeout(hideHandler);

    elem.find("span").html(text);
    elem.delay(50).fadeIn().delay(1000).fadeOut();
  };

  return that;
}());



app.directive('autoComplete', function($timeout) {
  return function(scope, iElement, iAttrs) {
    iElement.autocomplete({
      source: scope[iAttrs.uiItems],
      select: function() {
        $timeout(function() {
          iElement.trigger('input');
        }, 0);
      }
    });
  };
});

app.controller('mainController', function($scope, $state, $location, $rootScope, authService, adminFactory, $compile, cfpLoadingBar, localStorageService) {

})

app.controller('homeController', function($scope, $state, $location, $rootScope, authService, adminFactory, $compile, cfpLoadingBar, localStorageService) {
  $rootScope.currentRoute = $location.url();
  app_userID = null;
  $rootScope.schedules = "";
  $rootScope.attendanceLogs = [];
  $scope.day = moment();
  $scope.numApprovals = [];
  $scope.announcements = [];
  $scope.userID = authService.authentication.userAccount;
  $scope.isHr = authService.authentication.isHr;
  $scope.caLiqApprovals = 0;
  $rootScope.notifications = [];
  $rootScope.activeNotifications = [];
  $scope.myTeam = [];
  displayDetails($scope.userID);
  $scope.rtable = authService.authentication.rtable;
  $scope.rno = authService.authentication.rno;
  $scope.isHiring = authService.authentication.isHiring;
 

  $scope.position = authService.authentication.position;

  console.log(authService.authentication);
  init();

  function init() {
    $a = moment().format('YYYY-MM-DD');
    console.log($a);
    $userID = authService.authentication.userAccount;
    $userLName = authService.authentication.userLName;
    adminFactory.getCompany(authService.authentication.compID).then(function(results) {
      company = results.data[0].comp_prefix;
      console.log(company);
      localStorageService.set('selectedComp', company);
    })
    adminFactory.getSchedule($userID, $a).then(function(results) {
      console.log(results);
      /*$schedLenght = results.data.length - 1;
      $x = 0;
      $rootScope.schedules = [];
      while($schedLenght >= $x){
        $rootScope.schedules.push({title : results.data[$x]['e_remarks'], details : results.data[$x]['e_room_des'] + " at " + results.data[$x]['e_time_f'] + " to " + results.data[$x]['e_time_t']});
        $x++;
      }
      $rootScope.sheduleLength = $rootScope.schedules.length;
      console.log($rootScope.sheduleLength);*/
      $rootScope.schedules = results.data;
      // scope.schedules.emp_bday = new Date(moment($scope.schedules.emp_bday).format('YYYY-MM-DD'));
      console.log($scope.schedules);
      // console.log($scope.schedules.emp_bday);
      $rootScope.sheduleLength = $rootScope.schedules.length;
    })
    adminFactory.getAttendanceLog($userID, $userLName).then(function(results) {
      $rootScope.attendanceLogs = results.data;
      console.log($rootScope.attendanceLogs);
    })
    adminFactory.getAnnouncements().then(function(result) {
      $scope.announcements = result.data;
      console.log($scope.announcements);
    })
    if ($userID == '97-099' || $userID == '86-010' || $userID == '95-015') {
      adminFactory.countCaLiqApprovals($userID).then(function(result) {
        console.log(result);
        $scope.caLiqApprovals = result.data.total;
      })
    }
    if ($scope.position == 'dvh' || $scope.position == 'dh') {
      adminFactory.getEmpForEvaluation($userID).then(function(result) { 
        console.log(result.data, "Fetched Notifications"); // Debugging log
    
        // Initialize activeNotifications array
        $rootScope.notifications = result.data || []; 
        $rootScope.alertNotif = result.data || []; 
        $rootScope.activeNotifications = []; 
    
        // Filter only unread notifications (flag == "N")
        for (let i = 0; i < $rootScope.notifications.length; i++) {
            if ($rootScope.notifications[i].flag === "N") {
                $rootScope.activeNotifications.push($rootScope.notifications[i]);
            }
        }
    
        console.log($rootScope.activeNotifications, "Active Notifications");
    
        // Show the first notification if available
        $scope.showApplicationAlert = $rootScope.alertNotif.length > 0;
    
        // Function to close the current alert and move to the next
        $scope.closeAlert = function() {
            if ($rootScope.alertNotif.length > 0) {
                $rootScope.alertNotif.shift(); // Remove the first notification
            }
            
            // Show next notification if available
            $scope.showApplicationAlert = $rootScope.alertNotif.length > 0;
        };
    });
    
    } else {
      adminFactory.getMyNotif($userID).then(function(result) {
        for (i = 0; result.data.length > i; i++) {
          if (result.data[i].flag == "N") {
            $rootScope.activeNotifications.push(result.data[i]);
          }
        }
      })
    }
    console.error('test');
    if ($scope.isHr) {
      adminFactory.getResignedEmployees($userID).then(function(result) {
        console.log(result.data);
        for (i = 0; result.data.length > i; i++) {

          //result.data[i].message = 'Un-tagged as resigned';
          result.data[i].type = 'RESIGNED';
          result.data[i].flag = 'N';
          if (result.data[i].flag == "N") {
            $rootScope.activeNotifications.push(result.data[i]);
          }
        }
      })
    }

    if ($scope.position != 'rnkNfile') {
      $plus = moment();
      $minus = moment();
      //$minus.subtract(30, "days")
      minus30 = moment().format('YYYY-MM-DD');
      plus30 = moment($plus, "DD-MM-YYYY").add(30, 'days').format('YYYY-MM-DD');
      console.log(minus30, plus30);
      adminFactory.getMyTeamApplications(minus30, plus30, $userID).then(function(result) {
        console.log(result);
        $scope.myTeam = [];
        for (var i = result.data.length - 1; i >= 0; i--) {
          if (result.data[i].app_type == "APPOINTMENT") {
            reason = titleCase(result.data[i].emp_name) + " is scheduled for " + titleCase(result.data[i].reason) + " on " + result.data[i].fdate + " " + result.data[i].ftime + " - " + result.data[i].tdate + " " + result.data[i].ttime + " in " + result.data[i].room_desc;
            $scope.myTeam.push({
              emp_code: result.data[i].emp_code,
              app_type: "APPOINTMENT",
              reason: reason
            });
          } else {
            $scope.myTeam.push(result.data[i]);
          }

        }
        console.log($scope.myTeam);
      })
    }



  }

  function titleCase(str) {
    var splitStr = str.toLowerCase().split(' ');
    for (var i = 0; i < splitStr.length; i++) {
      splitStr[i] = splitStr[i].charAt(0).toUpperCase() + splitStr[i].substring(1);
    }
    return splitStr.join(' ');
  }


  $scope.openCaLiq = function() {
    appKey = "p@ssw0rd";
    if ($scope.emp.emp_code == '97-099') {
      un = CryptoJS.AES.encrypt('O97-099', appKey);
      pw = CryptoJS.AES.encrypt('rojiry', appKey);
    } else if ($scope.emp.emp_code == '86-010') {
      un = CryptoJS.AES.encrypt('86-010', appKey);
      pw = CryptoJS.AES.encrypt('ERIN12', appKey);
    } else if ($scope.emp.emp_code == '95-015') {
      un = CryptoJS.AES.encrypt('95-015', appKey);
      pw = CryptoJS.AES.encrypt('980101', appKey);
    }

    bootbox.confirm("This action will transfer you to the CA/Liquidation Approval Tool. This temporary link was created for your convenience and will be removed when FMS is fully migrated to a web-based platform.", function(ans) {
      if (ans) {
        window.open('http://hris.aspacphils.com.ph/ca/#/login?username=' + hexEncode(un.toString()) + '&pw=' + hexEncode(pw.toString()), '_blank');
      }
    })
  }

  function hexEncode(string) {
    var hex, i;

    var result = "";
    for (i = 0; i < string.length; i++) {
      hex = string.charCodeAt(i).toString(16);
      result += ("000" + hex).slice(-4);
    }

    return result
  }


  $scope.reloadLogs = function() {
    $userID = authService.authentication.userAccount;
    $userLName = authService.authentication.userLName;
    adminFactory.getAttendanceLog($userID, $userLName).then(function(results) {
      $rootScope.attendanceLogs = results.data;
    })
  }

  function displayDetails(userID) {
    cfpLoadingBar.start();
    adminFactory.getEmployeeList(userID).then(function(results) {
      $scope.emp = results.data[0];
      cfpLoadingBar.complete();
    })
  }
  countApprovals($scope.userID, $scope.rtable,  $scope.isHiring, $scope.rno, $scope.position);

  function countApprovals(empid, rtable, isHiring, rno, position) {
    adminFactory.getNumberOfPendingApplications(empid, rtable, isHiring, rno, position).then(function(results) {
		console.log(results.data,"tommy r table",$scope.rtable );
      $scope.numApprovals = results.data[0];
      start_date = moment();
      fdate = start_date.subtract(90, "days");
      fdate = fdate.format("YYYY-MM-DD");
      tdate = moment().format("YYYY-MM-DD");
      if ($scope.rtable == "div_code" || $scope.rtable == "dept_code" || $scope.rtable =="company_code"  ) {
        adminFactory.countPendingActualOT(fdate, tdate, empid, rtable, rno).then(function(res) {
          $scope.numApprovals.countActual = res.data;
          $scope.numApprovals.totalApproval = parseInt($scope.numApprovals.totalApproval) + parseInt($scope.numApprovals.countActual);
        });
      }
      
      // Get training approvals count - sum of all training-related approvals
      var masterPlanCount = 0;
      var trainingPlanCount = 0;
      var enrollmentCount = 0;
      var trainingRequestCount = 0;
      var accountabilityCount = 0;
      
      // Get Master Training Plans count
      adminFactory.getTrainingPlansForApproval(empid).then(function(result) {
        if (result.data && result.data.status === 'success' && result.data.data) {
          masterPlanCount = result.data.data.length;
        }
        
        // Get Training Plan Divisions count
        return adminFactory.getTrainingPlanDivForApproval(empid);
      }).then(function(result) {
        if (result.data && result.data.status === 'success' && result.data.data) {
          // Count only submitted plans (status='S')
          trainingPlanCount = result.data.data.filter(function(plan) {
            return plan.status === 'S';
          }).length;
        }
        
        // Get Training Requests count
        return adminFactory.getTrainingRequestsForApproval(empid);
      }).then(function(result) {
        console.log('Training requests response:', result);
        if (result.data && Array.isArray(result.data)) {
          // Count requests where user is the current approver
          trainingRequestCount = result.data.filter(function(request) {
            return ((request.status === 'R' && request.endorsed_by === empid) ||
                    (request.status === 'E' && request.approved_by === empid));
          }).length;
          console.log('Training requests for approval:', trainingRequestCount, 'out of', result.data.length, 'total');
        }
        
        // Get Training Enrollments count (when API is ready)
        // For now, set to 0
        enrollmentCount = 0;
        
        // Get Training Accountability count
        return adminFactory.countAccountabilityForApproval(empid);
      }).then(function(result) {
        console.log('Accountability count response:', result);
        if (result.data && result.data.count !== undefined) {
          accountabilityCount = parseInt(result.data.count);
        }
        
        // Calculate total training approvals
        $scope.numApprovals.countTraining = masterPlanCount + trainingPlanCount + trainingRequestCount + enrollmentCount + accountabilityCount;
        $scope.numApprovals.totalApproval = parseInt($scope.numApprovals.totalApproval || 0) + parseInt($scope.numApprovals.countTraining);
        
        console.log('Training Approvals Count:', {
          masterPlans: masterPlanCount,
          trainingPlans: trainingPlanCount,
          trainingRequests: trainingRequestCount,
          enrollments: enrollmentCount,
          accountabilities: accountabilityCount,
          total: $scope.numApprovals.countTraining
        });
      }).catch(function(error) {
        console.error('Error loading training approvals count:', error);
        $scope.numApprovals.countTraining = 0;
      });
    })

  };
  adminFactory.getDepartment($scope.rtable, $scope.rno).then(function(result) {
    var myDeprt = result.data;
    $scope.myDept = myDeprt.replace('"', '');
  })

  $scope.pendingApplications = function() {
    if ($scope.rtable == "div_code" || $scope.rtable == "dept_code" || $scope.rtable == "company_code") {
      $scope.pmesStat = "FA";
      bootSize = "medium";
      var tplCrop = `<fieldset>
                        <br/>
                        <div class="row">
                          <div class="col-sm-3">
                            <img src="contents/images/cws.png" title="Application Change of Work Schedule" ui-sref="applications-CWS" style="cursor: pointer;" width="75%"/><span class="badge2">` + $scope.numApprovals.countAppCWS + `</span>
                          </div>
                          <div class="col-sm-3">
                            <img src="contents/images/leave.png" title="Application Leave of Absence" ui-sref="applications-LOA" style="cursor: pointer;" width="75%"/><span class="badge2">` + $scope.numApprovals.countAppLeave + `</span>
                          </div>
                          <div class="col-sm-3">
                            <img src="contents/images/ob.png" title="Application Offical Business" ui-sref="applications-OB" style="cursor: pointer;" width="75%"/><span class="badge2">` + $scope.numApprovals.countAppOB + `</span>
                          </div>
                          <div class="col-sm-3">
                            <img src="contents/images/ot.png" title="Application Over Time" ui-sref="applications-OT" style="cursor: pointer;" width="75%"/><span class="badge2">` + $scope.numApprovals.countAppOT + `</span>
                          </div>
                          <div class="col-sm-3">
                            <img src="contents/images/pr.png" title="Application Personnel Requisition" ui-sref="application-personnel-requisition" style="cursor: pointer;" width="75%"/><span class="badge2">` + $scope.numApprovals.countAppPR + `</span>
                          </div>
                          <div class="col-sm-3">
                            <img src="contents/images/pmes-profile.png" title="Application PMES-Profile" ui-sref="pmes-profile({status: pmesStat})" style="cursor: pointer;" width="75%"/><span class="badge2">` + $scope.numApprovals.countAppProfile + `</span>
                          </div>
                          <div class="col-sm-3">
                            <img src="contents/images/pmes-evaluation.png" title="Application PMES-Evaluation" ui-sref="pmes-evaluation({status: pmesStat})" style="cursor: pointer;" width="75%"/><span class="badge2">` + $scope.numApprovals.countAppEval + `</span>
                          </div>
                          <div class="col-sm-3">
                            <img src="contents/images/suspension.png" title="Application Suspension" ui-sref="applications-SS" style="cursor: pointer;" width="75%"/><span class="badge2">` + $scope.numApprovals.countAppSuspension + `</span>
                          </div>
                          <div class="col-sm-3">
                            <img src="contents/images/pma.png" title="Application PMA" ui-sref="pma-applications" style="cursor: pointer;" width="75%"/><span class="badge2">` + $scope.numApprovals.countAppPma + `</span>
                          </div>
                        </div>
                        <br/>
                      </fieldset>`;
    } else {
      $scope.pmesStat = "X";
      bootSize = "large";
      var tplCrop = `<fieldset><div class="row">
                          <div title="Application Change of Work Schedule" class="col-xs-2 col-sm-2 col-md-2" align="center" ui-sref="applications-CWS" style="cursor: pointer;"><img src="contents/images/cws.png" width="75%"/><span class="badge2">` + $scope.numApprovals.countAppCWS + `</span></div>
                          <div title="Application Leave of Absence"  class="col-xs-2 col-sm-2 col-md-2" align="center" ui-sref="applications-LOA" style="cursor: pointer;"><img src="contents/images/leave.png" width="70%"/><span class="badge2">` + $scope.numApprovals.countAppLeave + `</span></div>
                          <div title="Application Offical Business" class="col-xs-2 col-sm-2 col-md-2" align="center" ui-sref="applications-OB" style="cursor: pointer;"><img src="contents/images/ob.png" width="65%"/><span class="badge2">` + $scope.numApprovals.countAppOB + `</span></div>
                          <div title="Application Over Time"  class="col-xs-2 col-sm-2 col-md-2" align="center" ui-sref="applications-OT" style="cursor: pointer;"><img src="contents/images/ot.png" width="65%"/><span class="badge2">` + $scope.numApprovals.countAppOT + `</span></div>
                          <div ng-if="rtable == 'sect_code'" title="Application PMES-Profile" class="col-xs-2 col-sm-2 col-md-2" align="center" ui-sref="pmes-profile({status: 'FA'})" style="cursor: pointer;"><img src="contents/images/pmes-profile.png" width="75%"/><span class="badge2">` + $scope.numApprovals.countAppProfile + `</span></div>
                          <div title="Application PMES-Evaluation" class="col-xs-2 col-sm-2 col-md-2" align="center" ui-sref="pmes-evaluation({status: pmesStat})" style="cursor: pointer;"><img src="contents/images/pmes-evaluation.png" width="75%"/><span class="badge2">` + $scope.numApprovals.countAppEval + `</span></div>
                      </div></fieldset>`;
    }

    var template = angular.element(tplCrop);
    var linkFn = $compile(template);
    var html = linkFn($scope);

    bootbox.dialog({
      message: html,
      size: bootSize,
      onEscape: true
    });

  }

  $scope.pendingApprovals = function() {
    $scope.div_codeA = "div_code";
    $scope.dept_codeA = "dept_code";
    bootSize = "large";
    $scope.pmesStat = "FMA";
    
    if ($scope.isHiring == true) {
      bootSize = "medium";

      var tplCrop = `
                <fieldset>
                <br/>
                  <div class="row">
                    <div class="col-sm-3">
                      <img style="cursor: pointer;" title="Approvals Change of Work Schedule" ui-sref="approvals-CWS" src="contents/images/cws.png" width="75%"/><span class="badge2">` + $scope.numApprovals.countCWS + `</span>
                    </div>
                    <div class="col-sm-3">
                      <img style="cursor: pointer;" title="Approvals Leave of Absence" ui-sref="approvals-LOA" src="contents/images/leave.png" width="75%"/><span class="badge2">` + $scope.numApprovals.countLeave + `</span>
                    </div>
                    <div class="col-sm-3">
                      <img style="cursor: pointer;" title="Approvals Offical Business" ui-sref="approvals-OB" src="contents/images/ob.png" width="75%"/><span class="badge2">` + $scope.numApprovals.countOB + `</span>
                    </div>
                    <div class="col-sm-3">
                      <img style="cursor: pointer;" title="Approvals Over Time" ui-sref="approvals-OT" src="contents/images/ot.png" width="75%"/><span class="badge2">` + $scope.numApprovals.countOT + `</span>
                    </div>
                    <div class="col-sm-3" ng-if="authentication.position == 'dh'|| authentication.position == 'ch'|| authentication.rtable == div_codeA || authentication.rtable == dept_codeA">
                      <img style="cursor: pointer;" title="Approvals Actual OT" ui-sref="approvals-OT-submit" src="contents/images/actual-ot.png" width="75%"/><span class="badge2" style="font-size: 11px;">` + $scope.numApprovals.countActual + `</span>
                    </div>
                    <div class="col-sm-3" title="Approvals Personnel Requisition" ui-sref="approvals-PR">
                      <img style="cursor: pointer;" src="contents/images/pr.png" width="75%"/><span class="badge2">` + $scope.numApprovals.countPR + `</span>
                    </div>
                    <div class="col-sm-3">
                      <img style="cursor: pointer;" title="Approvals PMES-Profile" ui-sref="pmes-profile({status: pmesStat})" src="contents/images/pmes-profile.png" width="75%"/><span class="badge2">` + $scope.numApprovals.countProfile + `</span>
                    </div>
                    <div class="col-sm-3">
                      <img style="cursor: pointer;" title="Approvals PMES-Evaluation" ui-sref="pmes-evaluation({status: pmesStat})" src="contents/images/pmes-evaluation.png" width="75%"/><span class="badge2">` + $scope.numApprovals.countEval + `</span>
                    </div>
                    <div class="col-sm-3">
                      <img style="cursor: pointer;" title="Suspension" ui-sref="approvals-SUS" src="contents/images/suspension.png" width="75%"/><span class="badge2">` + $scope.numApprovals.countSuspension + `</span>
                    </div>
                   <div class="col-sm-3">
                      <img src="contents/images/salary.png" title="Approvals SALARY " ui-sref="approvals-SA" style="cursor: pointer;" width="75%"/><span class="badge2">` + $scope.numApprovals.countHiring + `</span>
                    </div>
                    <div class="col-sm-3">
                      <img src="contents/images/pma.png" title="Approval PMA" ui-sref="pma-approvals" style="cursor: pointer;" width="75%"/><span class="badge2">` + $scope.numApprovals.countPMA + `</span>
                    </div>
                    <div class="col-sm-3" title="Training Approvals" ng-click="goToTrainingApprovals()" style="cursor: pointer;">
                      <div style="text-align: center; margin-top: 10px;">
                        <i class="fa fa-graduation-cap fa-4x" style="color:#2875C7;"></i><span class="badge2">` + ($scope.numApprovals.countTraining || 0) + `</span>
                        <p style="margin-top: 3px; margin-bottom: 0; font-size: 15px; margin-left: -19px;"><strong><font color="#2875C7">Training</font></strong></p>
                      </div>
                    </div>
                  </div>
                <br/>
                </fieldset>
          `;
    } 
    else if ($scope.rtable == "div_code" || $scope.rtable == "dept_code" || $scope.rtable == "company_code") {
      bootSize = "medium";

      var tplCrop = `
                <fieldset>
                <br/>
                  <div class="row">
                    <div class="col-sm-3">
                      <img style="cursor: pointer;" title="Approvals Change of Work Schedule" ui-sref="approvals-CWS" src="contents/images/cws.png" width="75%"/><span class="badge2">` + $scope.numApprovals.countCWS + `</span>
                    </div>
                    <div class="col-sm-3">
                      <img style="cursor: pointer;" title="Approvals Leave of Absence" ui-sref="approvals-LOA" src="contents/images/leave.png" width="75%"/><span class="badge2">` + $scope.numApprovals.countLeave + `</span>
                    </div>
                    <div class="col-sm-3">
                      <img style="cursor: pointer;" title="Approvals Offical Business" ui-sref="approvals-OB" src="contents/images/ob.png" width="75%"/><span class="badge2">` + $scope.numApprovals.countOB + `</span>
                    </div>
                    <div class="col-sm-3">
                      <img style="cursor: pointer;" title="Approvals Over Time" ui-sref="approvals-OT" src="contents/images/ot.png" width="75%"/><span class="badge2">` + $scope.numApprovals.countOT + `</span>
                    </div>
                    <div class="col-sm-3" ng-if="authentication.position == 'dh'|| authentication.position == 'ch'|| authentication.rtable == div_codeA || authentication.rtable == dept_codeA">
                      <img style="cursor: pointer;" title="Approvals Actual OT" ui-sref="approvals-OT-submit" src="contents/images/actual-ot.png" width="75%"/><span class="badge2" style="font-size: 11px;">` + $scope.numApprovals.countActual + `</span>
                    </div>
                    <div class="col-sm-3" title="Approvals Personnel Requisition" ui-sref="approvals-PR">
                      <img style="cursor: pointer;" src="contents/images/pr.png" width="75%"/><span class="badge2">` + $scope.numApprovals.countPR + `</span>
                    </div>
                    <div class="col-sm-3">
                      <img style="cursor: pointer;" title="Approvals PMES-Profile" ui-sref="pmes-profile({status: pmesStat})" src="contents/images/pmes-profile.png" width="75%"/><span class="badge2">` + $scope.numApprovals.countProfile + `</span>
                    </div>
                    <div class="col-sm-3">
                      <img style="cursor: pointer;" title="Approvals PMES-Evaluation" ui-sref="pmes-evaluation({status: pmesStat})" src="contents/images/pmes-evaluation.png" width="75%"/><span class="badge2">` + $scope.numApprovals.countEval + `</span>
                    </div>
                    <div class="col-sm-3">
                      <img style="cursor: pointer;" title="Suspension" ui-sref="approvals-SUS" src="contents/images/suspension.png" width="75%"/><span class="badge2">` + $scope.numApprovals.countSuspension + `</span>
                    </div>
                    <div class="col-sm-3">
                      <img src="contents/images/pma.png" title="Approval PMA" ui-sref="pma-approvals" style="cursor: pointer;" width="75%"/><span class="badge2">` + $scope.numApprovals.countPMA + `</span>
                    </div>
                     <div class="col-sm-3" title="Training Approvals" ng-click="goToTrainingApprovals()" style="cursor: pointer;">
                      <div style="text-align: center; margin-top: 10px;">
                        <i class="fa fa-graduation-cap fa-4x" style="color:#2875C7;"></i><span class="badge2">` + ($scope.numApprovals.countTraining || 0) + `</span>
                        <p style="margin-top: 3px; margin-bottom: 0; font-size: 15px; margin-left: -19px;"><strong><font color="#2875C7">Training</font></strong></p>
                      </div>
                    </div>
                  </div>
                <br/>
                </fieldset>
          `;
    } 
     
    else {
      bootSize = "medium";
      var tplCrop = '<fieldset><div class="col-md-12 no-padding">' +
        '<div title="Approvals Change of Work Schedule" class="col-xs-3 col-sm-3 col-md-3" align="center" ui-sref="approvals-CWS" style="cursor: pointer;"><img src="contents/images/cws.png" width="75%"/><span class="badge2">' + $scope.numApprovals.countCWS + '</span></div>' +
        '<div title="Approvals Leave of Absence"  class="col-xs-3 col-sm-3 col-md-3" align="center" ui-sref="approvals-LOA" style="cursor: pointer;"><img src="contents/images/leave.png" width="70%"/><span class="badge2">' + $scope.numApprovals.countLeave + '</span></div>' +
        '<div title="Approvals Offical Business" class="col-xs-3 col-sm-3 col-md-3" align="center" ui-sref="approvals-OB" style="cursor: pointer;"><img src="contents/images/ob.png" width="65%"/><span class="badge2">' + $scope.numApprovals.countOB + '</span></div>' +
        '<div title="Approvals Over Time" class="col-xs-3 col-sm-3 col-md-3" align="center" ui-sref="approvals-OT" style="cursor: pointer;"><img src="contents/images/ot.png" width="65%"/><span class="badge2">' + $scope.numApprovals.countOT + '</span></div>' +
     
        '</div></fieldset>';
    }

    var template = angular.element(tplCrop);
    var linkFn = $compile(template);
    var html = linkFn($scope);

    bootbox.dialog({
      message: html,
      size: bootSize,
      onEscape: true,
      
    });

  }

  $scope.goToTrainingApprovals = function() {
    bootbox.hideAll();
    $state.go('approvals-training');
  }

  $scope.formAnnouncement = function() {
    var tplCrop = '<fieldset><form ng-submit="addNewAnnouncement(title, description, eventDate, photo)"><div class="col-md-12">Title: <input type="text" ng-model="title" class="form-control input-sm" ng-model="title" required/>' +
      'Description: <textarea ng-model="description" class="form-control input-sm" ng-model="description" required></textarea>' +
      'Date of Event <input type="date" class="form-control input-sm" ng-model="eventDate" required/>' +
      'Browse one(1) photo (* .jpg) <br/><input type="file" accept="image/jpeg" class="form-control input-sm" ng-model="photo"/></div>' +
      '<input type="submit" value="Add" class="btn btn-primary"/></form></fieldset>';
    var template = angular.element(tplCrop);
    var linkFn = $compile(template);
    var html = linkFn($scope);

    bootbox.dialog({
      message: html,
      title: "Add New Announcement",
      size: "medium",
      buttons: {
        yes: {
          label: "Close",
          className: "btn btn-primary",
          callback: function() {
            return true;
          }
        }
      }
    });
  }

  $scope.addNewAnnouncement = function(title, description, eventDate, photo) {
    console.log(photo);
  }

  $scope.goToEvaluation = function(fPeriod, tPeriod) {
    var url = $state.href('pmes-new-evaluation', {
      review_type: 1,
      period_from: fPeriod,
      period_to: tPeriod
    });
    window.open(url, '_blank');
  }


  ///////////////////////CALENDAR/////////////////////////////////
  //tmsFactory.getBookingHeader().then(function(result){
  $scope.myTeam = [{
    index: 0,
    details: "",
    title: "TEST",
    start: "2020-01-28 13:00",
    end: "2020-01-28 15:00",
    className: "bg-primary"
  }];
  ! function($) {
    "use strict";
    var CalendarApp = function() {
      this.$body = $("body")
      this.$calendar = $('#calendar'),
        this.$event = ('#calendar-events div.calendar-events'),
        this.$categoryForm = $('#add-new-event form'),
        this.$extEvents = $('#calendar-events'),
        this.$modal = $('#my-event'),
        this.$saveCategoryBtn = $('.save-category'),
        this.$calendarObj = null
    };

  }


  /*CalendarApp.prototype.init = function() {
      var date = new Date();
      var d = date.getDate();
      var m = date.getMonth();
      var y = date.getFullYear();
      var form = '';
      var today = new Date($.now());

      var $this = this;
      $this.$calendarObj = $this.$calendar.fullCalendar({
          slotDuration: '00:30:00',
          minTime: '06:00:00',
          maxTime: '24:00:00',  
          defaultView: 'agendaDay',  
          handleWindowResize: true,   
           
          header: {
              left: 'prev,next today',
              center: 'title',
              right: 'month,agendaWeek,agendaDay'
          },
          events: $scope.myTeam,
          editable: false,
          droppable: true, // this allows things to be dropped onto the calendar !!!
          eventLimit: true, // allow "more" link when too many events
          selectable: true,
          drop: function(date) { $this.onDrop($(this), date); },
          select: function (start, end, allDay) { $this.onSelect(start, end, allDay); },
          eventClick: function(calEvent, jsEvent, view) { $this.onEventClick(calEvent, jsEvent, view); }

      });

      //on new event
      this.$saveCategoryBtn.on('click', function(){
          var categoryName = $this.$categoryForm.find("input[name='category-name']").val();
          var categoryColor = $this.$categoryForm.find("select[name='category-color']").val();
          if (categoryName !== null && categoryName.length != 0) {
              $this.$extEvents.append('<div class="calendar-events" data-class="bg-' + categoryColor + '" style="position: relative;"><i class="fa fa-circle text-' + categoryColor + '"></i>' + categoryName + '</div>')
              $this.enableDrag();
          }

      });
  }

  $.CalendarApp = new CalendarApp, $.CalendarApp.Constructor = CalendarApp*/

  /*!function($) {
        "use strict";

        var CalendarApp = function() {
            this.$body = $("body")
            this.$calendar = $('#calendar'),
            this.$event = ('#calendar-events div.calendar-events'),
            this.$categoryForm = $('#add-new-event form'),
            this.$extEvents = $('#calendar-events'),
            this.$modal = $('#my-event'),
            this.$saveCategoryBtn = $('.save-category'),
            this.$calendarObj = null
        };

        CalendarApp.prototype.onDrop = function (eventObj, date) { 
          alert("drop?");
            var $this = this;
                // retrieve the dropped element's stored Event Object
                var originalEventObject = eventObj.data('eventObject');
                var $categoryClass = eventObj.attr('data-class');
                // we need to copy it, so that multiple events don't have a reference to the same object
                var copiedEventObject = $.extend({}, originalEventObject);
                // assign it the date that was reported
                copiedEventObject.start = date;
                if ($categoryClass)
                    copiedEventObject['className'] = [$categoryClass];
                // render the event on the calendar
                $this.$calendar.fullCalendar('renderEvent', copiedEventObject, true);
                // is the "remove after drop" checkbox checked?
                if ($('#drop-remove').is(':checked')) {
                    // if so, remove the element from the "Draggable Events" list
                    eventObj.remove();
                }
        },
        CalendarApp.prototype.onEventClick =  function (calEvent, jsEvent, view) {
          console.log(calEvent);
        },
        CalendarApp.prototype.onSelect = function (start, end, allDay) {
          //bootbox.alert("hello");
        },
        CalendarApp.prototype.enableDrag = function() {

            //init events
            $(this.$event).each(function () {
                // create an Event Object (http://arshaw.com/fullcalendar/docs/event_data/Event_Object/)
                // it doesn't need to have a start or end
                var eventObject = {
                    title: $.trim($(this).text()) // use the element's text as the event title
                };
                // store the Event Object in the DOM element so we can get to it later
                $(this).data('eventObject', eventObject);
                // make the event draggable using jQuery UI
                $(this).draggable({
                    zIndex: 999,
                    revert: true,      // will cause the event to go back to its
                    revertDuration: 0  //  original position after the drag
                });
            });
        }
        CalendarApp.prototype.init = function() {
            var date = new Date();
            var d = date.getDate();
            var m = date.getMonth();
            var y = date.getFullYear();
            var form = '';
            var today = new Date($.now());

            var $this = this;
            $this.$calendarObj = $this.$calendar.fullCalendar({
                slotDuration: '00:30:00',
                minTime: '06:00:00',
                maxTime: '24:00:00',  
                defaultView: 'agendaDay',  
                handleWindowResize: true,   
                 
                header: {
                    left: 'prev,next today',
                    center: 'title',
                    right: 'month,agendaWeek,agendaDay'
                },
                events: $scope.myTeam,
                editable: false,
                droppable: true, // this allows things to be dropped onto the calendar !!!
                eventLimit: true, // allow "more" link when too many events
                selectable: true,
                drop: function(date) { $this.onDrop($(this), date); },
                select: function (start, end, allDay) { $this.onSelect(start, end, allDay); },
                eventClick: function(calEvent, jsEvent, view) { $this.onEventClick(calEvent, jsEvent, view); }

            });

            //on new event
            this.$saveCategoryBtn.on('click', function(){
                var categoryName = $this.$categoryForm.find("input[name='category-name']").val();
                var categoryColor = $this.$categoryForm.find("select[name='category-color']").val();
                if (categoryName !== null && categoryName.length != 0) {
                    $this.$extEvents.append('<div class="calendar-events" data-class="bg-' + categoryColor + '" style="position: relative;"><i class="fa fa-circle text-' + categoryColor + '"></i>' + categoryName + '</div>')
                    $this.enableDrag();
                }

            });
        },

       //init CalendarApp
        $.CalendarApp = new CalendarApp, $.CalendarApp.Constructor = CalendarApp
        
    }(window.jQuery),

    //initializing CalendarApp
    function($) {
        "use strict";
        $.CalendarApp.init()
    }(window.jQuery);*/
  //})
});

/*app.controller('approvalController',function($scope, $http, adminFactory){
     otApp();
    function otApp() {
    adminFactory.getAppOT().success(function(apps) {
        $scope.applications = apps;
    })
    };
    
    $scope.sort = function(keyname){
        $scope.sortKey = keyname;
        $scope.reverse = !$scope.reverse;
    }
});*/

/*app.controller('trainingController',function($scope, $http){
    $scope.users = [];
    $http.get("mockJson/mock.json").success(function(response){ 
        $scope.users = response;
    });
    
    $scope.sort = function(keyname){
        $scope.sortKey = keyname;
        $scope.reverse = !$scope.reverse;
    }
});*/

var app_userID = null;
var company = null;

app.controller('empinfoController', function($scope, $location, adminFactory, authService, $compile, $rootScope, $state, localStorageService, Excel, $timeout) {

  if (app_userID == null) {
    app_userID = authService.authentication.userAccount;

  }


  $scope.userID = app_userID;
  console.log($scope.userID);
  $scope.rtable = authService.authentication.rtable;
  $scope.rno = authService.authentication.rno;
  $scope.position = authService.authentication.position;


 

  $scope.isActive = function(viewLocation) {
    return viewLocation == $location.path();
  };
  $scope.userID = authService.authentication.userAccount;

  $scope.family_members = [];

  $scope.educAttains = [];

  $scope.empRecord = [];

  $scope.certAttains = [];

  $scope.a = "";
  $scope.subTab = 'training';

  init();

  function init() {
    adminFactory.getCompany(authService.authentication.compID).then(function(results) {
      company = results.data[0].comp_prefix;
      if (!localStorageService.get('selectedComp')) {
        localStorageService.set('selectedComp', company);
      } else {
        $scope.company = localStorageService.get('selectedComp');
      }
      displayDetails(app_userID, company);
    })
    $scope.today = moment().format("YYYY-MM-DD");
    $scope.fDate = $scope.today;
    $scope.tDate = $scope.today;
    $scope.appType = "none";
  }

  $scope.searchBox = function(a) {
    $scope.a = a;
  }

  $scope.emps = function() {
    $scope.search = $scope.a;

    if (authService.authentication.isHr == true || authService.authentication.position == 'ch' || authService.authentication.isPayroll == true) {
      $rtable = 'company_code';
      $rno = 9;
    } else {
      /*$rtable = $scope.rtable;
      $rno = $scope.rno;*/
      /*adminFactory.getDeptAssigned($scope.userID).then(function(result){
        console.log(result.data);
      })*/
    }

    $scope.listHumans = [];
    if (authService.authentication.isHr == true || authService.authentication.position == 'ch' || authService.authentication.isPayroll == true) {
      adminFactory.getEmployeesCompany().then(function(results) {
        console.log(results);
        $scope.listHumans = results.data;
        var tplCrop = '<fieldset><div class="col-xs-12 col-sm-5"><div class="inner-addon right-addon"><i class="glyphicon glyphicon-search"></i><input type="text" class="form-control input-sm" ng-model="search" placeholder="Keyword"/></div></div><div style="width: 100%; height: 60%; overflow-y: scroll;">' +
          '<div class="col-xs-12 col-sm-12"><br/><table class="table table-striped table-hover" >' +
          '<tr ng-repeat="hum in listHumans|filter:search" style="cursor: pointer;" title="Click to select {{ hum.emp_fname }}" ng-click="selectedHuman(hum.emp_code, hum.emp_fname, hum.company)"><td>{{ hum.emp_code2 }}</td><td>{{ hum.emp_fname + " " + hum.emp_lname }}</td>' +
          '</tr></table></div></div></fieldset>';
        var template = angular.element(tplCrop);
        var linkFn = $compile(template);
        var html = linkFn($scope);

        bootbox.dialog({
          message: html,
          title: "HRIS+",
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
    } else {
      adminFactory.getMyEmployeeList2($scope.userID).then(function(results) {
        $scope.listHumans = results.data;
        var tplCrop = '<fieldset><div class="col-xs-12 col-sm-5"><div class="inner-addon right-addon"><i class="glyphicon glyphicon-search"></i><input type="text" class="form-control input-sm" ng-model="search" placeholder="Keyword"/></div></div><div style="width: 100%; height: 60%; overflow-y: scroll;">' +
          '<div class="col-xs-12 col-sm-12"><br/><table class="table table-striped table-hover" >' +
          '<tr ng-repeat="hum in listHumans|filter:search" style="cursor: pointer;" title="Click to select {{ hum.emp_name }}" ng-click="selectedHuman(hum.emp_code, hum.emp_name, hum.company)"><td>{{ hum.emp_code }}</td><td>{{ hum.emp_name }}</td>' +
          '</tr></table></div></div></fieldset>';
        var template = angular.element(tplCrop);
        var linkFn = $compile(template);
        var html = linkFn($scope);

        bootbox.dialog({
          message: html,
          title: "HRIS+",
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
  }

  $scope.retrieveApplication = function(appType, fdate, tdate) {

    if (appType != 'none') {
      console.log(appType, fdate, tdate, app_userID);
      adminFactory.retrieveApplication(appType, fdate, tdate, app_userID).then(function(results) {
         console.log(results);
        $scope.appList = results.data;
        if (appType == "dtr") {

          $scope.leaveRemarks = [];
          $x = 0;
          p = "";
          o = "";
          while ($scope.appList.length > $x) {
            p = $scope.appList[$x].dtr_date;

            getOBRemarks(app_userID, $scope.appList[$x].dtr_date, $x);
            o = $scope.appList[$x].dtr_date;
            $x++;
          }
          getLeaveRemarks(app_userID, fdate, tdate);


        }
      })
    } else {
      bootbox.alert("Select type of application!");
    }

  }

  function getOBRemarks(app_userID, dtr_date, $x) {
    adminFactory.getOBRemarks(app_userID, dtr_date).then(function(result) {
      if (result.data.replace('"', '') != "") {
        $scope.appList[$x].remarks = "OB: " + result.data;
      }
    })
  }

  function getLeaveRemarks(app_userID, fdate, tdate) {
    adminFactory.getLeaveRemarks(app_userID, fdate, tdate).then(function(result) {
      $scope.leaveRemarks = result.data;
      $x = 0;
      while ($scope.leaveRemarks.length > $x) {
        console.log($x);
        $index = getIndexOfK($scope.appList, $scope.leaveRemarks[$x].lv_date);
        if ($index) {
          $scope.appList[$index].remarks = $scope.leaveRemarks[$x].lv_reason;
        } else {
          $scope.appList.push({
            dtr_code: app_userID,
            dtr_date: $scope.leaveRemarks[$x].lv_date,
            dtr_time: '-',
            dtr_mode: '-',
            remarks: $scope.leaveRemarks[$x].lv_reason,
            dtr_name: $scope.appList[0].dtr_name
          });
        }
        $x++;
      }

      $scope.appList.sort(function(a, b) {
        return moment.utc(a.dtr_date).diff(moment.utc(b.dtr_date))
      });
    })

  }

  function getIndexOfK(myArray, k) {
    for (var i = 0; i < myArray.length; i++) {
      if (myArray[i].dtr_date === k) {
        return i;
      }
    }
  }

  $scope.exportExcel = function(datas) {

    var exportHref = Excel.tableToExcel(datas, 'Attendance Logs');
    $timeout(function() {
      var link = document.createElement('a');
      link.download = "Attendance Logs.xls";
      link.href = exportHref;
      link.click();
      //location.href = exportHref;
    }, 100);
  }

  $scope.exportExcelOB = function(datas) {
    var exportHref = Excel.tableToExcel(datas, 'OB Report');
    $timeout(function() {
      var link = document.createElement('a');
      link.download = "OB Report.xls";
      link.href = exportHref;
      link.click();
      //location.href = exportHref;
    }, 100);
  }

  $scope.appTypeChange = function() {
    $scope.appList = "";
  }

  $scope.selectedHuman = function(empcode, empname, company) {

    //alert(empcode);
    $scope.search = empname;
    $scope.selected = empname;


    app_userID = empcode;
    localStorageService.set('selectedComp', company);
    displayDetails(empcode);
    console.log(localStorageService.get('selectedComp'));
    $scope.company = localStorageService.get('selectedComp');
    $state.reload();
    $scope.userID = empcode;
    bootbox.hideAll();

  }

  function displayDetails(userID) {
    company = localStorageService.get('selectedComp');
    console.log(userID, company);
    $scope.userID = userID;
    adminFactory.getEmpDetailsFromPayroll($scope.userID, '').then(function(result) {
      console.log(result); 

      $scope.emp = result.data.comp201;
      $scope.emp_code = result.data.comp201.emp_code;
      $scope.empSched = result.data.work_schedule;
      $scope.personal = result.data.emp201;
      $scope.empDisciplinary = result.data.da;
      $scope.family_members = result.data.dependents;
      $scope.certAttains = result.data.licenses;
      $scope.pmaList = result.data.pma;
      $scope.pmesList = result.data.pmes;
      $scope.empAward = result.data.award;
      $scope.empHistory = result.data.work_experience;
      $scope.educAttains = result.data.educational_background;
      $scope.training = result.data.training;
      $scope.salary = result.data.salary;

      $scope.preTraining = result.data.preTraining;
      $scope.preAward = result.data.preAward;
      // console.log(result.data.salary);
       $scope.personal.emp_bday = new Date(moment($scope.personal.emp_bday).format('YYYY-MM-DD'));
      
        date = $scope.personal.emp_bday;
        date = moment(date).format("YYYY-MM-DD");
        console.log(date);
        console.log(moment().diff(date, 'years'));
        $scope.personal.emp_age = moment().diff(date, 'years');
        // console.log($scope.employee_record.personal_record.emp_age);
        
      /*
      adminFactory.getEmpAppliedLeaves($scope.emp_code).then(function(result5) {
        console.log(result5.data);
        $scope.totalEL = result5.data.totalEL;
        $scope.totalMAT = result5.data.totalMAT;
        $scope.totalPAT = result5.data.totalPAT;
        $scope.totalSL = result5.data.totalSL;
        $scope.totalVL = result5.data.totalVL;
        
        $scope.total_vl = parseFloat($scope.totalEL) + parseFloat($scope.totalVL);
        $scope.total_sl = parseFloat($scope.totalSL); 
        
        $scope.emp_vl = parseFloat($scope.emp.prev_vl) - $scope.total_vl;
        $scope.emp_sl = parseFloat($scope.emp.prev_sl) - $scope.total_sl;
      

      })

          adminFactory.getVLCredits($scope.emp_code).then(function(result4){
            console.log(result4.data);


          })
      */

     
      x = 0;
      if ($scope.personal.emp_marital_status == "SINGLE") {
        $scope.personal.emp_marital_status = "SINGLE";
      } else if ($scope.personal.emp_marital_status == "MARRIED") {
        $scope.personal.emp_marital_status = "MARRIED";
      } else if ($scope.personal.emp_marital_status == "DIVORCED") {
        $scope.personal.emp_marital_status = "DIVORCED";
      }
      if ($scope.personal.emp_gender == 'MALE') {
        $scope.personal.emp_gender = "MALE";
      } else if ($scope.personal.emp_gender == 'FEMALE') {
        $scope.personal.emp_gender = "FEMALE";
      }
      console.log($scope.emp);
    })
    adminFactory.getEmpRecord($scope.userID).then(function(result) {
      console.log(result.data);
      $scope.employee_record = result.data[0];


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
			adminFactory.getLeaveCredits($scope.employee_record.emp_code, dateToday,$scope.dbName ).then(function(result4){
				$scope.payrollLeavesList = result4.data;
			})

      $scope.employee_record.emp_photo = $scope.employee_record.emp_code;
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
    })      
  }

  $scope.dispEmployees = function(event, idnum) {
    var msg = "";
    var template = "";
    if (event.charCode == 13) {
      adminFactory.getEmployeeList(idnum).then(function(results) {
        if (results.data.length == 0) {
          msg = "<h3>No Result Found - " + idnum + "</h3>";
        } else {
          msg = "<fieldset><div class='col-xs-12 col-sm-12 col-md-12'><h3>1 Result found! - " + idnum + "</h3></div>" +
            "<div class='col-xs-12 col-sm-12 col-md-12'><br/><img class='round_img' src='contents/images/employees/" + idnum + ".jpg' width='10%' height='8%'/> &nbsp <a href='#'>" + results.data[0].given_name + " " + results.data[0].sur_name + "</a>" +
            "</div></fieldset>";
        }

        bootbox.dialog({
          animate: true,
          message: msg,
          title: "HRIS+",
          buttons: {
            close: {
              label: "Close",
              className: "btn btn-primary btn-sm",
              callback: function() {
                return true;
              }
            }
          }

        });
      })
    }
  }


  ///////////////////////////////// UPDATE 201 //////////////////////////////////////////


  $scope.updateAccount = function() {
    $scope.bankAccount = $scope.empRecord.Bank_account_no;
    $scope.tin = $scope.empRecord.tax_id;
    $scope.sss = $scope.empRecord.sss_number;
    $scope.pagibig = $scope.empRecord.pagibig_number;
    $scope.philhealth = $scope.empRecord.Ph_number;

    var tplCrop = '<fieldset><div class="col-sm-12">' +
      '<div class="col-sm-4" align="right">Bank Account No.</div><div class="col-sm-8"><input type="text" class="form-control input-sm" ng-model="bankAccount"/><br/></div>' +
      '<div class="col-sm-4" align="right">TIN No.</div><div class="col-sm-8"><input type="text" class="form-control input-sm" ng-model="tin"/><br/></div>' +
      '<div class="col-sm-4" align="right">SSS No.</div><div class="col-sm-8"><input type="text" class="form-control input-sm" ng-model="sss"/><br/></div>' +
      '<div class="col-sm-4" align="right">Pag-ibig No.</div><div class="col-sm-8"><input type="text" class="form-control input-sm" ng-model="pagibig"/><br/></div>' +
      '<div class="col-sm-4" align="right">Philhealth No.</div><div class="col-sm-8"><input type="text" class="form-control input-sm" ng-model="philhealth"/><br/></div>' +
      '</div></fieldset>';
    var template = angular.element(tplCrop);
    var linkFn = $compile(template);
    var html = linkFn($scope);

    bootbox.dialog({
      message: html,
      title: "HRIS+",
      buttons: {
        yes: {
          label: "Save",
          className: "btn btn-primary",
          callback: function() {
            Notification.show("Successfuly Updated!");
            init();
            return true;
          }
        }
      }
    });
  }

  $scope.updateFamily = function() {
    console.log($scope.family_members);

    var tplCrop = '<fieldset><div class="col-sm-12">' +
      '<table class="table">' +
      '<thead>' +
      '<th>Name</th>' +
      '<th>Birthday</th>' +
      '<th>Age</th>' +
      '<th>Occupation</th>' +
      '<th>Contact No.</th>' +
      '<th>Relationship</th>' +
      '<th>Address</th>' +
      '<th>Dependent</th>' +
      '</thead>' +
      '<tr ng-repeat="member in family_members">' +
      '<td><input type="text" class="form-control input-sm"/>{{ member.mem_name }}</td>' +
      '<td>{{ member.mem_bday }}</td>' +
      '<td>{{ member.mem_age }}</td>' +
      '<td>{{ member.mem_occupation }}</td>' +
      '<td>{{ member.mem_contact }}</td>' +
      '<td>{{ member.mem_relation }}</td>' +
      '<td>{{ member.mem_address }}</td>' +
      '<td>{{ member.mem_dependent }}</td>' +
      '</tr></table>'
    '</div></fieldset>';
    var template = angular.element(tplCrop);
    var linkFn = $compile(template);
    var html = linkFn($scope);

    bootbox.dialog({
      message: html,
      title: "HRIS+",
      size: "large",
      buttons: {
        yes: {
          label: "Save",
          className: "btn btn-primary",
          callback: function() {
            Notification.show("Successfuly Updated!");
            init();
            return true;
          }
        }
      }
    });
  }

  $scope.updatePersonal = function() {
    $scope.cstatusList = [{
      id: "SINGLE",
      value: "SINGLE"
    }, {
      id: "MARRIED",
      value: "MARRIED"
    }];
    $scope.bloodList = [{
      id: "O+",
      value: "O+"
    }, {
      id: "O-",
      value: "O-"
    }, {
      id: "A+",
      value: "A+"
    }, {
      id: "A-",
      value: "A-"
    }, {
      id: "B+",
      value: "B+"
    }, {
      id: "B-",
      value: "B-"
    }, {
      id: "AB+",
      value: "AB+"
    }, {
      id: "AB-",
      value: "AB-"
    }];
    $scope.uEmpCode = $scope.empRecord.Bank_account_no;
    $scope.uLName = $scope.empRecord.tax_id;
    $scope.uFName = $scope.empRecord.sss_number;
    $scope.uMName = $scope.empRecord.pagibig_number;
    $scope.u = $scope.empRecord.Ph_number;

    var tplCrop = '<fieldset><div class="col-sm-12">' +
      '<div class="col-sm-4">First Name <input type="text" class="form-control input-sm" ng-model="uFName"/></div><div class="col-sm-4">Middle Name <input type="text" class="form-control input-sm" ng-model="uMName"/></div><div class="col-sm-4">Last Name <input type="text" class="form-control input-sm" ng-model="uLName"/></div>' +
      '<div class="col-sm-4">Age <input type="number" class="form-control input-sm" ng-model="uFName"/></div><div class="col-sm-4">Birthday <input type="date" class="form-control input-sm" ng-model="uMName"/></div><div class="col-sm-4">Birth Place <input type="text" class="form-control input-sm" ng-model="uLName"/></div>' +
      '<div class="col-sm-4">Civil Status <select ng-model="a" ng-options="c.id as c.value for c in cstatusList" class="form-control input-sm"></select></div><div class="col-sm-4">Religion <input type="text" class="form-control input-sm" ng-model="uMName"/></div><div class="col-sm-4">Nationality <input type="text" class="form-control input-sm" ng-model="uLName"/></div>' +
      '<div class="col-sm-2">Height(cm) <input type="number" class="form-control input-sm" ng-model="uFName"/></div><div class="col-sm-2">Weight(lbs) <input type="number" class="form-control input-sm" ng-model="uMName"/></div><div class="col-sm-2">Blood Type<select ng-model="b" ng-options="c.id as c.value for c in bloodList" class="form-control input-sm"></select></div><div class="col-sm-2">Tel No.<input type="text" class="form-control input-sm" ng-model="uLName"/></div><div class="col-sm-2">Cell No.<input type="text" class="form-control input-sm" ng-model="uLName"/></div><div class="col-sm-2">Email Add.<input type="text" class="form-control input-sm" ng-model="uLName"/></div>' +
      '<div class="col-sm-12">Permanent Address <input type="text" class="form-control input-sm"/></div>' +
      '<div class="col-sm-12">Provincial Address <input type="text" class="form-control input-sm"/></div>' +
      '<div class="col-sm-12">In Case of Emergency Please Call</div>' +
      '<div class="col-sm-4">Name <input type="text" class="form-control input-sm"/></div><div class="col-sm-4">Relationship <input type="text" class="form-control input-sm"/></div><div class="col-sm-4">Contact Number <input type="text" class="form-control input-sm"/></div>' +
      '<div class="col-sm-12">Address <input type="text" class="form-control input-sm"/></div>' +
      '</div></fieldset>';
    var template = angular.element(tplCrop);
    var linkFn = $compile(template);
    var html = linkFn($scope);

    bootbox.dialog({
      message: html,
      title: "HRIS+",
      size: "large",
      buttons: {
        yes: {
          label: "Save",
          className: "btn btn-primary",
          callback: function() {
            Notification.show("Successfuly Updated!");
            init();
            return true;
          }
        }
      }
    });
  }

});


app.controller('loginController', function($scope, $http, $log, adminFactory, authService, $location, $state, cfpLoadingBar, Idle, $rootScope) {



  init();

  function init() {
    
    $rootScope.currentRoute = $location.url();
    cfpLoadingBar.start();
    cfpLoadingBar.complete();
  

 
  }




  var loginData = [];
  $scope.user;
  
  
  $scope.doLogin = function(user) {

    
    adminFactory.doLogin(user.user_code, user.user_password).then(function(results) {

     
      
        console.log(results);
        cfpLoadingBar.start();
        var response = [];
        response = results.data;
    
        $log.log(response);
        if (response.status == "success") {
          $rootScope.currentRoute = $location.url();
          $scope.$apply();
        
          if (user.user_code.toUpperCase() != 'GUEST') {

              
            console.log(results);
            loginData = {
              'userAccount': response.empcode,
              'userType': response.usertype,
              'userLName': response.surname,
              'userFName': response.givenname,
              'userMName': response.middlename,
              'position': response.position,
              'rtable': response.rtable,
              'rno': response.rno,
              'isExcepted': response.exception,
              'compID': response.compID,
              'web_dtr_access': response.web_dtr_access,
              'isHead':response.isHead,
              'isCompanyHead': response.isCompanyHead,
              'isDepartmentHead': response.isDepartmentHead,
              'isDivisionHead': response.isDivisionHead,
              'isSectionHead': response.isSectionHead
            };

            
        
            console.log("API Response:", response);
            console.log(loginData,"details of employee");
            console.log("Head Flags from API:", {
              isCompanyHead: response.isCompanyHead,
              isDepartmentHead: response.isDepartmentHead, 
              isDivisionHead: response.isDivisionHead,
              isSectionHead: response.isSectionHead
            });
            //alert(response.message, function() { return true; });

            var objAgent = navigator.userAgent;
            var objOffsetName, objOffsetVersion, ix; // In Chrome 

            if ((objOffsetVersion = objAgent.indexOf("Chrome")) != -1) {
              console.log("Chrome");
              bootbox.dialog({
                message: "<div>" + response.message + "</div>",
                buttons: {
                  yes: {
                    label: "Close",
                    className: "btn btn-primary",
                    callback: function() {
                      cfpLoadingBar.complete();
                      return true;
                    }
                  }
                }

              });

              authService.login(loginData);
              Idle.watch();
              console.log("user Account " + authService.authentication.userAccount);
              // Broadcast authentication changed event to reload notifications
              $rootScope.$broadcast('authenticationChanged');
              $location.path("/home");
            } else if ((objOffsetVersion = objAgent.indexOf("Safari")) != -1) {
              console.log("Safari");

              bootbox.dialog({
                message: "<div>" + response.message + "</div>",
                buttons: {
                  yes: {
                    label: "Close",
                    className: "btn btn-primary",
                    callback: function() {
                      cfpLoadingBar.complete();
                      return true;
                    }
                  }
                }


              });

              authService.login(loginData);

              console.log("user Account " + authService.authentication.userAccount);
              // Broadcast authentication changed event to reload notifications
              $rootScope.$broadcast('authenticationChanged');
              $location.path("/home");


            } else {
              bootbox.dialog({
                message: '<div align="center">You are not using the recommended browser<br/>Please use the Google Chrome browser <img src="contents/images/chrome.jpg" width="5%"/></div>',
                closeButton: false

              })
            }

          } else {
            loginData = {
              'userAccount': response.empcode,
              'isGuest': true
            };

            authService.login(loginData);
            // Broadcast authentication changed event
            $rootScope.$broadcast('authenticationChanged');
            $state.go('guest-AppEmp.personalData');
            console.log("dapat dito");

            console.log(authService.authentication.isAuth);
            //bootbox.alert(response.message);

          }


        } else {

          bootbox.dialog({
            message: "<div>" + response.message + "</div>",
            size: "small",
            buttons: {
              yes: {
                label: "Close",
                className: "btn btn-primary",
                callback: function() {
                  cfpLoadingBar.complete();
                  return true;
                }
              }
            }

          });
        }





    });
  };

  adminFactory.validateLeaves().then(function(result){

    
    console.log(result.data);
  })
})


app.controller('navBarController', function($scope, $location, $log, authService, $state, adminFactory, $timeout, $document, $compile, $window, $rootScope) {
  ($document).on("keydown", function(event) {
    if (document.activeElement === document.body || document.activeElement === document.body.parentElement) {
      if (event.keyCode === 32 || event.keyCode === 8) {
        event.preventDefault();
      }
    }
  });

  $scope.userID = authService.authentication.userAccount;
  $scope.userName = authService.authentication.userFName + " " + authService.authentication.userLName;

  authData = authService.authentication;

  function checkBrowser() {
    var objAgent = navigator.userAgent;
    var objOffsetName, objOffsetVersion, ix; // In Chrome 
    if (authData.isAuth) {
      if ((objOffsetVersion = objAgent.indexOf("Chrome")) != -1) {
        console.log("Chrome");
      } else if ((objOffsetVersion = objAgent.indexOf("Safari")) != -1) {
        console.log("Safari");
      } else if (authData.userAccount.toUpperCase() == 'GUEST') {
        console.log("Allow GUEST");
      } else {
        bootbox.dialog({
          message: '<div align="center">You are not using the recommended browser<br/>Please use the Google Chrome browser <img src="contents/images/chrome.jpg" width="5%"/></div>',
          closeButton: false
        })
      }
    }
  }
  init();

  function init() {
    authService.fillAuthData();
    $scope.authentication = authService.authentication;
    $scope.userID = authService.authentication.userAccount;
    $scope.position = authService.authentication.position;
    $scope.isHr = authService.authentication.isHr;
    
    // Initialize activeNotifications if not already set
    if (!$rootScope.activeNotifications) {
      $rootScope.activeNotifications = [];
    }
    
    // Load PMES notifications
    loadPMESNotifications();
    
    // Load accountability notification counts - January 20, 2026
    loadAccountabilityNotifications();
  };
  
  // Load PMES notifications
  function loadPMESNotifications() {
    var userID = authService.authentication.userAccount;
    var position = authService.authentication.position;
    var isHr = authService.authentication.isHr;
    
    // Clear existing notifications
    $rootScope.activeNotifications = [];
    
    if (position == 'dvh' || position == 'dh') {
      adminFactory.getEmpForEvaluation(userID).then(function(result) {
        $rootScope.notifications = result.data || [];
        
        // Filter only unread notifications (flag == "N")
        for (var i = 0; i < $rootScope.notifications.length; i++) {
          if ($rootScope.notifications[i].flag === "N") {
            $rootScope.activeNotifications.push($rootScope.notifications[i]);
          }
        }
        
        console.log($rootScope.activeNotifications, "Active PMES Notifications");
      });
    } else {
      adminFactory.getMyNotif(userID).then(function(result) {
        for (var i = 0; i < result.data.length; i++) {
          if (result.data[i].flag == "N") {
            $rootScope.activeNotifications.push(result.data[i]);
          }
        }
      });
    }
    
    if (isHr) {
      adminFactory.getResignedEmployees(userID).then(function(result) {
        for (var i = 0; i < result.data.length; i++) {
          result.data[i].type = 'RESIGNED';
          result.data[i].flag = 'N';
          if (result.data[i].flag == "N") {
            $rootScope.activeNotifications.push(result.data[i]);
          }
        }
      });
    }
  }
  
  // Load accountability notification counts
  function loadAccountabilityNotifications() {
    if($scope.authentication.isAuth && $scope.authentication.userAccount) {
      adminFactory.getAccountabilityNotificationCounts($scope.authentication.userAccount).then(function(response) {
        if(response.data && response.data.status === 'success') {
          $scope.accountabilityNotifications = {
            myAccountability: response.data.my_accountability_count,
            myPersonnelAccountability: response.data.my_personnel_accountability_count,
            forEvaluation: response.data.for_evaluation_count,
            total: response.data.total_count
          };
        } else {
          $scope.accountabilityNotifications = {
            myAccountability: 0,
            myPersonnelAccountability: 0,
            forEvaluation: 0,
            total: 0
          };
        }
      }).catch(function(error) {
        console.error('Error loading accountability notifications:', error);
        $scope.accountabilityNotifications = {
          myAccountability: 0,
          myPersonnelAccountability: 0,
          forEvaluation: 0,
          total: 0
        };
      });
    }
  }
  
  // Listen for notification refresh events
  $rootScope.$on('refreshAccountabilityNotifications', function() {
    console.log('Refreshing accountability notifications...');
    loadAccountabilityNotifications();
  });
  
  // Listen for PMES notification refresh events
  $rootScope.$on('refreshPMESNotifications', function() {
    console.log('Refreshing PMES notifications...');
    loadPMESNotifications();
  });
  
  // Listen for authentication changes (login/logout)
  $rootScope.$on('authenticationChanged', function() {
    console.log('Authentication changed, reloading notifications...');
    init();
  });
  
  // Navigate to accountability plan list
  $scope.goToAccountability = function() {
    $state.go('accountability-plan-list');
  };

  $scope.tickInterval = 1000;

  var tick = function() {
    $scope.clock = Date.now();
    $timeout(tick, $scope.tickInterval);
  }
  $timeout(tick, $scope.tickInterval);
  $scope.viewLocation = $location.path();

  $scope.getClass = function(path) {
    if ($location.path().substr(0, path.length) == path) {
      return true
    } else {
      return false;
    }
  };

  $scope.notifFlag = function(id, index) {
    console.log(id);
    bootbox.confirm("Are you sure that you have accomplished this activity? Continuing will remove this reminder.", function(ans) {
      if (ans) {
        adminFactory.updateNotif(id).then(function(result) {
          console.log(result);
          // Broadcast event to refresh PMES notifications
          $rootScope.$broadcast('refreshPMESNotifications');
        })
      }
    })
  }

  $scope.logOutConfirmation = function($scope) {

    bootbox.dialog({
      message: 'Log Out?',
      size: "small",
      buttons: {
        yes: {
          label: "Yes",
          className: "btn btn-primary",
          callback: function() {
            console.log("yes");
            authService.logOut();
            $state.go('login');
          }
        },
        no: {
          label: "No",
          className: "btn btn-primary",
          callback: function() {
            console.log("no");

          }
        }
      }

    });
  }

  $scope.redirect = function() {

    adminFactory.idntfyRedirect($scope.userID).then(function(results) {

      $x = results.data;
      console.log($x);
      if ($x == "") {
        bootbox.alert("BLANK");
      } else {
        bootbox.alert("FILL");
      }
    })


  }

  $scope.changePass = function() {
    $scope.userID = authService.authentication.userAccount;
    console.log($scope.userID);
    $scope.pass = "";
    $scope.rpass = "";
    $scope.blank = "";
    $scope.curPass = "";

    var tplCrop = '<fieldset>Input current password <br/><input type="password" ng-model="curPass" class="form-control input-sm"/></fieldset>';
    var template = angular.element(tplCrop);
    var linkFn = $compile(template);
    var html = linkFn($scope);

    bootbox.dialog({
      message: html,
      title: "Change Password",
      size: "small",
      buttons: {
        yes1: {
          label: "Done",
          className: "btn btn-primary",
          callback: function() {
            console.log($scope.curPass, $scope.userID);
            adminFactory.checkPass($scope.curPass, $scope.userID).then(function(results) {
              console.log(results);
              $scope.curPass = "";
              $a = results.data;

              if ($a == true) {
                changePass2();
              } else {
                bootbox.alert("Invalid Password");
                //$state.reload();
              }


            })

          }
        }
      }
    });

  }

  function changePass2() {
    var tplCrop = '<fieldset><table width="100%"><tr><td>New Password <input ng-model="pass" type="password" class="form-control input-sm"/></td></tr><tr><td>Re-type Password ' +
      '<input ng-model="rpass" type="password" class="form-control input-sm"/></td></tr></table><div ng-if="pass != rpass">Password not match!</div><div align="right"><br/><input type="button" ng-click="passwordChange(rpass)" class="btn btn-primary" value="Done" ng-disabled="pass != rpass || (pass==blank && rpass==blank)"/></div></fieldset>';
    var template = angular.element(tplCrop);
    var linkFn = $compile(template);
    var html = linkFn($scope);

    bootbox.dialog({
      message: html,
      title: "Change Password",
      size: "small"
    });
  }

  $scope.passwordChange = function(pass) {
    bootbox.hideAll();
    adminFactory.changePass(pass, $scope.userID).then(function(results) {
      $scope.pass = "";
      $scope.rpass = "";
      bootbox.alert("" + results.data);
      authService.logOut();
      $state.go('login');
    })
  }

  $scope.goToWebDTR = function() {
    // adminFactory.getCompany(authService.authentication.compID).then(function(result) {
    //   $window.open('https://hris.aspacphils.com.ph/web_dtr/#/' + result.data[0].comp_prefix.toLowerCase(), '_blank');
    // })
     adminFactory.getCompany(authService.authentication.compID).then(function(result) {
      $window.open('https://webdtr.aspacphils.com.ph:4443/web_dtr/#/' + result.data[0].comp_prefix.toLowerCase(), '_blank');
    })
  }

  $rootScope.convertDate = function(date) {
    if (date) {
      return moment(date).format("YYYY-MM-DD");
    }
  }

  $rootScope.convertTime = function(time) {
    if (time) {
      return moment(time).format("HH:mm");
    }
  }

  $rootScope.addActivity = function(emp_code, activity, remarks){
    adminFactory.addActivity(emp_code, activity, remarks).then(function(result){
      console.log(result);
    })
  }

  /*$scope.notifNavigate = function(notif){
    console.log(notif);
    if(notif.type == "PMES-DISCUSS"){
      var url = $state.href("pmes-new-evaluation", { id: 51 });
      window.open(url, "");
    }
  }*/
});



app.directive('resize', function($window) {
  return function(scope, element) {
    var w = angular.element($window);
    scope.getWindowDimensions = function() {
      return {
        'h': 1,
        'w': 1
      };
    };
    scope.$watch(scope.getWindowDimensions, function(newValue, oldValue) {
      scope.windowHeight = newValue.h;
      scope.windowWidth = newValue.w;

      scope.style = function() {
        return {
          'height': 10 + 'px',
          'width': 10 + 'px'
        };
      };

    }, true);

    w.bind('resize', function() {
      scope.$apply();
    });
  }
})