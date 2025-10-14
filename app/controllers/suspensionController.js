app.controller('suspensionApplicationController', function($scope, $http, $filter, $state, adminFactory, authService, cfpLoadingBar, $compile) {
  $scope.leaveStat = 'FA';
  $scope.leave = [];
  $scope.emp_creator = authService.authentication.userAccount;
  $scope.userID = authService.authentication.userAccount;
  $scope.userName = authService.authentication.userFName + " " + authService.authentication.userLName;
  $scope.date = $filter('date')(new Date(), 'shortDate');
  $scope.noDays = 0;
  $scope.leave_types = [];
  $scope.statusActive = "A";
  $scope.statusForApproval = "FA";
  $scope.brkDays = [];
  $scope.workSched;
  $scope.strt = $scope.brkDays.length;
  $scope.uploadfiles = [];
  $scope.holidays = [];
  $today = moment().format("YYYY-MM-DD");
  $scope.remainingBal = "";
  $scope.vlCategory = "";
  $scope.from = new Date($today);
  $scope.to = new Date($today);
  $scope.btnShow = 0;
  $scope.rtable = authService.authentication.rtable;
  $scope.rno = authService.authentication.rno;
  $scope.position = authService.authentication.position;
  $scope.myEmps = [];
  $scope.leaveEmp = 0;
  $scope.applyOther = false;
  $scope.selfApprover = [
    { rid: $scope.userID, rName: $scope.userName }
  ];

  $scope.qwe;

  $scope.search = [{
    statusType: "FA",
    value: "For-Approval"
  }, {
    statusType: "A",
    value: "Active"
  }, {
    statusType: "X",
    value: "Approved"
  }, {
    statusType: "C",
    value: "Cancelled"
  }, {
    statusType: "D",
    value: "Disapproved"
  }];

  $scope.search.statusType = 'FA';
  $scope.daysHasLoaded = false;
  init();

  function init() {
    getDate();
    getReporting();
    $plus = moment();
    $minus = moment();
    minus100 = moment($minus.subtract(100, "days")).format('YYYY-MM-DD');
    plus100 = moment($plus, "DD-MM-YYYY").add(100, 'days').format('YYYY-MM-DD');

    console.log(minus100);
    console.log(plus100);
    getAllHoliday(minus100, plus100);
    if($scope.position != "rnkNfile"){
      employeeList($scope.rtable, $scope.rno, $scope.userID);
    }
  }

  function employeeList(table, rno, userID) {
    adminFactory.getMyEmployeeList(table, rno, userID).success(function(apps) {
      for (var i = apps.length - 1; i >= 0; i--) {
        // console.log(apps[i].emp_code);
        if(apps[i].emp_code != userID){
          $scope.myEmps.push(apps[i]);
        }
      }
      // console.log(apps);
    })
  };

  function getDate() {
    adminFactory.getDateToday().then(function(result) {
      $scope.today = result.data.substring(1, 11);
    })
  }

  function getAllHoliday($from, $to) {
    console.log($from, $to);
    adminFactory.getAllHoliday($scope.userID, $from, $to).then(function(result) {
      console.log(result);
      x = 0;
      while (result.data.length > x) {
        console.log(result.data[x].holiday_date);
        $scope.holidays.push(result.data[x].holiday_date);
        x++;
      }
      console.log($scope.holidays);
    })
  }

  $scope.filt = function(emp_creator, status) {
    displaySUS(emp_creator, status);
  }


  function getReporting() {
    adminFactory.getReporting($scope.userID).then(function(results) {
      console.log(results.data[0]);
      $scope.approvers = results.data[0];
      $scope.approver = $scope.approvers[0].rid;

    })
  }

  function uploadLeaveFiles(leave_id) {
    x = 0;
    while ($scope.uploadfiles.length > x) {
      file_name = leave_id + "_" + $scope.uploadfiles[x].name;
      adminFactory.uploadLeaveFile($scope.uploadfiles[x]._file, file_name, $scope.userID, leave_id).then(function(result) {
        console.log(result);
      })
      x++;
    }
  }

  function countDiffDays(start, end){
    console.log(start, end);
    start = moment(start);
    end = moment(end);
    val = start.diff(end, 'days');

    return val;
  }

  $scope.daysBrkdown = function(start, end, ltype) {
    $scope.daysHasLoaded = false;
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
        } else if (ltype == "SUS") {
          colmn = bal.data[0].sus_leave;
        }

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
              $scope.daysHasLoaded = true;
            })

            $scope.btnShow = 1;
            $scope.isBrkdown = true;
          } else {
            $scope.noDays = 0;
            msg = "Invalid Input Date. Ending date must be after the Starting date";
            CallBootBox(msg);
          }


      })

    } else {
      $scope.noDays = 0;
      msg = "Fill up the required fields!";
      CallBootBox(msg);
    }


  }


  function CallBootBox(msg) {
    bootbox.dialog({
      message: msg,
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

  // displayLeaveType();
  // $scope.type = "VL";
  // console.log(displayLeaveType);

  function displayLeaveType() {
    adminFactory.getLeaveType()
      .then(function(results) {
        $scope.leave_types = results.data;
        console.log($scope.leave_types);
      })
  }

  // displayLOA($scope.userID, $scope.search.statusType);
  displaySUS($scope.emp_creator, $scope.search.statusType);
  // console.log(displaySUS);

  function displaySUS(emp_creator, status) {
    cfpLoadingBar.start();
    adminFactory.getAppSuspension(emp_creator, status).then(function(apps) {
      console.log(apps);
        $scope.applications = apps.data;
        console.log($scope.applications);
        cfpLoadingBar.complete();
      })
  }

  empRecord($scope.userID);

  function empRecord(userID) {
    adminFactory.getEmpRecord(userID).success(function(results) {
      $scope.deptcode = results[0].dept_code;
      $scope.divcode = results[0].div_code;
      $scope.department = results[0].div_des;
      $scope.workSched = results[0].Work_sched;
    })
  }

  $scope.addSuspension = function(emp_creator, empcode, empname, cdate, empdiv, type, fdate, tdate, days, reason, deptcode, divcode, status, brkDays, act, prevBal, approver) {
    console.log(approver);
    console.log($scope.leaveEmp);
    console.log($scope.myEmps[$scope.leaveEmp]);

    if($scope.applyOther){
      empcode = $scope.myEmps[$scope.leaveEmp].emp_code;
      empname = $scope.myEmps[$scope.leaveEmp].emp_name;
      if($scope.position == 'dh'){
        approver = $scope.userID;
      }
    }
    console.log(emp_creator, empcode, empname, cdate, empdiv, type, fdate, tdate, days, reason, deptcode, divcode, status, brkDays, act, approver);
    cdate = moment(cdate).format("YYYY-MM-DD");
    fdate = moment(fdate).format("YYYY-MM-DD");
    tdate = moment(tdate).format("YYYY-MM-DD");

    console.log(emp_creator, empcode, empname, cdate, empdiv, type, fdate, tdate, days, reason, deptcode, divcode, status, brkDays, act, approver);
    //verify leave balance here
    adminFactory.getLeaveBalance($scope.userID).then(function(bal) {
      msg = act + type + " Application for Approval?";
        bootbox.dialog({
          message: msg,
          title: "HRIS+",
          buttons: {
            cancel: {
              label: "Cancel",
              className: "btn btn-primary btn-sm",
              callback: function() {
                return true;
              }
            },
            cntn: {
              label: "Continue",
              className: "btn btn-primary btn-sm",
              callback: function() {
                adminFactory.addSuspension(emp_creator, empcode, empname, cdate, empdiv, type, fdate, tdate, days, reason, status, deptcode, divcode, brkDays, approver, $scope.vlCategory).then(function(results) {
                  console.log(results.data);
                  uploadLeaveFiles(parseInt(results.data.leave_id));
                  $response = results.data.message;
                  bootbox.dialog({
                    message: $response,
                    title: "HRIS+",
                    buttons: {
                      yes: {
                        label: "Okay",
                        className: "btn btn-primary btn-sm",
                        callback: function() {
                          if (status == "FA") {
                            $subject = "HRIS+ Suspension: Request for Approval";
                            $link = "http://hris.aspacphils.com.ph/hris-plus-version-2.0/#/approvals/suspension";
                            adminFactory.sendEmail($subject, empname, approver, reason, $link).success(function(res) {
                              console.log(res);
                            }).error(function() {
                              console.log("error");
                            });
                          }
                          $state.go('applications-SS');
                          return true;
                        }
                      }
                    }
                  });
                });
                return true;
              }
            }
          }
        });
    
    })
  }

  function dispNotEnough(ltype, ldays, bal) {
    bootbox.dialog({
      message: "Insufficient " + ltype + " balances <br/>You are attempting " + ldays + " day/s of leave <br/>Remaining " + ltype + " is " + bal + "<br/> Continue?",
      title: "HRIS+",
      buttons: {
        no: {
          label: "No",
          className: "btn btn-primary btn-sm",
          callback: function() {
            return true;
          }
        },
        yes: {
          label: "Yes, continue",
          className: "btn btn-primary btn-sm",
          callback: function() {
            return true;
          }
        }
      }
    });
  }

  $scope.dispLeaveBalances = function() {
    adminFactory.getLeaveBalance($scope.userID).then(function(bal) {
      $scope.leaveType = bal.data[0];

      bootbox.dialog({
        message: "<h3>Leave Balances</h3><table class='table'>" +
          "<thead><th>Leave Type</th><th>Remaining Balances</th></thead>" +
          "<tr><td>Sick Leave</td><td>" + $scope.leaveType.s_leave + "</td></tr>" +
          "<tr><td>Vacation Leave</td><td>" + $scope.leaveType.v_leave + "</td></tr>" +
          "<tr><td>Emergency Leave</td><td>" + $scope.leaveType.e_leave + "</td></tr>" +
          "<tr><td>Medical OB-Gyne Leave</td><td>" + $scope.leaveType.ob_gyne_leave + "</td></tr>" +
          "<tr><td>Solo Parent Leave</td><td>" + $scope.leaveType.solo_leave + "</td></tr>" +
          "<tr><td>Special Leave (Others)</td><td>" + $scope.leaveType.vov_leave + "</td></tr>" +
          "<tr><td>Suspension (Others)</td><td>" + $scope.leaveType.sus_leave + "</td></tr>" +
          "</table>",
        title: "HRIS+",
        buttons: {
          yes: {
            label: "Close",
            className: "btn btn-primary btn-sm",
            callback: function() {
              return true;
            }
          }
        }
      });
    });
  }

  $scope.dispApproval = function(susID, status, refno) {
    console.log(susID,status,refno);
    adminFactory.getSuspensionApplicationDetails(susID).then(function(result) {
      console.log(result);
      $scope.sus_det = result.data[0];
      $scope.sus_det.ss_status = $scope.statusDesc($scope.sus_det.ss_status);
      console.log($scope.sus_det);
      console.log($scope.sus_det.ss_status);
       adminFactory.getEmpRecord($scope.sus_det.ss_emp_code).then(function(result2) {
        $scope.sus_det.emp_division = result2.data[0].div_des;

        adminFactory.getSuspensionDaysBrkdwn(susID).then(function(result3) {
          console.log(result3);
          $scope.suspensionDaysBrkdwn = result3.data;

          adminFactory.getSuspensionAttachments(susID).then(function(result4) {
            console.log(result4);
            $scope.attachments = result4.data;

            template = "";
            $scope.susSeries = [];
            if ($scope.sus_det.ss_status == "APPROVED") {
              adminFactory.getSUSseries($scope.sus_det.sus_ref_no_b).then(function(result5) {
                console.log(result5);
                $scope.susSeries = result5.data[0];
              })
            }
            template = `
              <div class="container-fluid">
                <div align="center">
                  <h5><strong>Suspension Application</strong></h5>
                </div>
                <div class="row">
                  <div class="col-xs-12 col-md-3">
                    ID<input type="text" class="form-control input-sm" ng-model="sus_det.ss_emp_code" readonly/>
                  </div>
                  <div class="col-xs-12 col-md-6">
                    Name<input type="text" class="form-control input-sm" ng-model="sus_det.ss_emp_name" readonly/>
                  </div>
                  <div class="col-xs-12 col-md-3">
                    Date<input type="text" class="form-control input-sm" ng-model="sus_det.ss_crt_date" readonly/>
                  </div>
                </div>
                <div class="row">
                  <div class="col-xs-12 col-md-4">
                    Division<input type="text" class="form-control input-sm" ng-model="sus_det.emp_division" readonly/>
                  </div>
                  <div class="col-xs-12 col-md-4">
                    Status<input type="text" class="form-control input-sm" ng-model="sus_det.ss_status" readonly/>
                  </div>
                  <div class="col-xs-12 col-md-4">
                    Application Type<input type="text" class="form-control input-sm" ng-model="sus_det.ss_type" readonly/>
                  </div>
                </div>
                <div class="row">
                  <div class="col-xs-12 col-md-5">
                    Date From<input type="text" class="form-control input-sm" ng-model="sus_det.ss_fdate" readonly/>
                  </div>
                  <div class="col-xs-12 col-md-5">
                    Date To<input type="text" class="form-control input-sm" ng-model="sus_det.ss_tdate" readonly/>
                  </div>
                  <div class="col-xs-12 col-md-2">
                    Days<input type="text" class="form-control input-sm" ng-model="sus_det.ss_days" readonly/>
                  </div>
                </div>
                <div class="row">
                  <div class="col-md-12">
                  Reason:
                    <textarea class="form-control input-sm" ng-model="sus_det.ss_reason" readonly></textarea>
                  </div>
                </div>
                <div class="row">
                  <div class="col-md-12">
                  Remarks:
                    <textarea class="form-control input-sm" ng-model="sus_det.ss_remarks" readonly></textarea>
                  </div>
                </div>
                <div class="row">
                  <div class="col-md-12">
                    <h4>Suspension Days Breakdown</h4>
                    <table class="table">
                      <thead>
                        <th>Date</th>
                        <th>Day</th>
                        <th>Day Type</th>
                        <th>With Pay</th>
                      </thead>
                      <tr ng-repeat="brk in suspensionDaysBrkdwn">
                        <td>{{ brk.ss_date }}</td>
                        <td>{{ brk.ss_day }}</td>
                        <td>
                          <p ng-if="brk.ss_count == 1">Whole Day</p>
                          <p ng-if="brk.ss_count == .5">Half Day</p>
                          <p ng-if="brk.ss_count == 0">Not Applicable</p>
                        </td>
                        <td>{{ brk.ss_pay }}</td>
                      </tr>
                    </table>
                  </div>
                </div>
                <div class="row" ng-if="attachments.length != 0">
                  <div class="col-md-12">
                    <h4>Attachments</h4>
                    <x ng-repeat="att in attachments" style="font-size: 12px;">
                      <a target="_blank" href="contents/files/leave-files/{{sus_det.ss_emp_code}}/{{att.file_name}}">{{att.file_name}}</a><br/>
                    </x>
                  </div>
                </div>
                <div class="row" ng-if="sus_det.ss_status == 'X'">
                  <div class="col-md-12">
                    Approved by: {{ susSeries.loa_approved_by}}  -  {{ susSeries.loa_approved_date }}
                  </div>
                </div>
              </div>
            `;
            template = angular.element(template);
            linkFn = $compile(template);
            html = linkFn($scope);
            if ($scope.sus_det.ss_status == 'ACTIVE') {
              bootbox.dialog({
                message: html,
                buttons: {
                  submit: {
                    label: "Submit for Approval",
                    className: "btn btn-primary",
                    callback: function() {
                      
                      adminFactory.updateSuspension($scope.sus_det.ss_id, $scope.sus_det.ss_fdate, $scope.sus_det.ss_tdate, $scope.sus_det.ss_days, "FA", $scope.sus_det.ss_reason).then(function(results) {
                        console.log(results);
                        /*$subject = "HRIS+ LOA: Request for Approval";
                        $link = "http://hris.aspacphils.com.ph/hris-plus-version-2.0/#/approvals/leave-of-absence";
                        adminFactory.sendEmail($subject, $scope.leave_det.lv_emp_name, $scope.leave_det.approver, $scope.leave_det.lv_reason, $link).success(function(res){
                          console.log(res);
                        }).error(function(){
                          console.log("error");
                        });*/
                        displaySUS($scope.emp_creator);
                        message = "You have successfuly submitted your application! ";
                        CallBootBox(message);
                      })

                    }
                  },
                  close: {
                    label: "Close",
                    className: "btn btn-danger",
                    callback: function() {
                      return true;
                    }
                  }
                }
              })
            } else if ($scope.sus_det.ss_status == 'APPROVED') {
              bootbox.dialog({
                message: html,
                buttons: {
                  submit: {
                    label: "Print",
                    className: "btn btn-primary",
                    callback: function() {
                      brkLnght = $scope.suspensionDaysBrkdwn.length - 1;
                      $scope.ssBrkdwn = "";
                      while (brkLnght >= 0) {
                        if ($scope.suspensionDaysBrkdwn[brkLnght].ss_day == 'Saturday' || $scope.suspensionDaysBrkdwn[brkLnght].ss_day == 'Sunday') {
                          labelColor = "text-success";
                        } else {
                          labelColor = "text-primary";
                        }
                        if ($scope.suspensionDaysBrkdwn[brkLnght].ss_count == 1) {
                          ssCount = "Whole Day";
                        } else if ($scope.suspensionDaysBrkdwn[brkLnght].ss_count == 0.5) {
                          ssCount = "Half Day";
                        } else {
                          ssCount = "Not Applicable";
                        }

                        if ($scope.suspensionDaysBrkdwn[brkLnght].ss_status == 'X') {
                          $stat = "Approved";
                        } else if ($scope.suspensionDaysBrkdwn[brkLnght].ss_status == 'D') {
                          $stat = "Disapproved";
                        } else if ($scope.suspensionDaysBrkdwn[brkLnght].ss_status == 'C') {
                          $stat = "Cancelled";
                        } else {
                          $stat = "For Approval";
                        }

                        $scope.ssBrkdwn = "<tr><td>" + $scope.suspensionDaysBrkdwn[brkLnght].ss_date + "</td><td><span class='" + labelColor + "'>" + $scope.suspensionDaysBrkdwn[brkLnght].ss_day + " </span></td><td>" + ssCount + "</td><td>" + $scope.suspensionDaysBrkdwn[brkLnght].ss_pay + "</td><td>" + $stat + "</td></tr>" + $scope.ssBrkdwn;

                        brkLnght--;
                      }
                      newWin = window.open("");
                      /*
                      newWin.document.write("<html><head><style>table, th, td {border: 1px solid black; border-collapse: collapse; }</style>" +
                        "</head><body><div><div align='center'><h3><strong>SUSPENSION</strong></h3>" +
                        "</div><div align='right'>Date applied: " + $scope.sus_det.ss_crt_date + "</div>Employee ID: &nbsp &nbsp &nbsp" + $scope.userID + "<br/>Employee name: &nbsp" +
                        $scope.userName + " <br/> Division: &nbsp &nbsp &nbsp &nbsp &nbsp &nbsp &nbsp" + $scope.sus_det.emp_division + "<br/>Leave Type: &nbsp &nbsp &nbsp &nbsp " + $scope.sus_det.ss_type +
                        " <br/>Number of days: &nbsp" + $scope.sus_det.ss_days + "<br/>From <u>" + $scope.sus_det.ss_fdate + "</u> to <u>" + $scope.sus_det.ss_tdate + "</u><br/><br/>" +
                        "<div align='right'>Reference Number: <u>" + refno + "</u></div><table width='100%'><thead bgcolor='#E4E4E4'><th>Date</th><th>Day</th><th>Leave Type</th><th>With Pay</th><th>Status</th></strong></thead>" + $scope.ssBrkdwn + "</table><br/" +
                        "<br/>Reason: &nbsp " + $scope.sus_det.ss_reason + "<br/> <br/>Remarks: " + $scope.sus_det.ss_remarks + "<br/><br/><br/>" +
                        "<hr/>Approved by: <br/><br/><br/>" + $scope.susSeries.loa_approved_by + "<br/>" + $scope.susSeries.loa_approved_dept + "<br/> Date Approved:" + $scope.susSeries.loa_approved_date + "</body></html>");
                      */
                      newWin.document.write("<html><head><style>table, th, td {border: 1px solid black; border-collapse: collapse; }</style>" +
                      "</head><body><div><div align='center'><h3><strong>SUSPENSION</strong></h3>" +
                      "</div><div align='right'>Date applied: " + $scope.sus_det.ss_crt_date + "</div>Employee ID: &nbsp &nbsp &nbsp" + $scope.sus_det.ss_emp_code + "<br/>Employee name: &nbsp" +
                      $scope.sus_det.ss_emp_name + " <br/> Division: &nbsp &nbsp &nbsp &nbsp &nbsp &nbsp &nbsp" + $scope.sus_det.emp_division + "<br/>Leave Type: &nbsp &nbsp &nbsp &nbsp " + $scope.sus_det.ss_type +
                      " <br/>Number of days: &nbsp" + $scope.sus_det.ss_days + "<br/>From <u>" + $scope.sus_det.ss_fdate + "</u> to <u>" + $scope.sus_det.ss_tdate + "</u><br/><br/>" +
                      "<div align='right'>Reference Number: <u>" + susID + "</u></div><table width='100%'><thead bgcolor='#E4E4E4'><th>Date</th><th>Day</th><th>Leave Type</th><th>With Pay</th><th>Status</th></strong></thead>" + $scope.ssBrkdwn + "</table><br/" +
                      "<br/>Reason: &nbsp " + $scope.sus_det.ss_reason + "<br/> <br/>Remarks: " + $scope.sus_det.ss_remarks + "<br/><br/><br/>" + "</body></html>");

                      newWin.print();
                      newWin.close();
                      return true;
                    }
                  },
                  close: {
                    label: "Close",
                    className: "btn btn-danger",
                    callback: function() {
                      return true;
                    }
                  }
                }
              })
            } else {
              bootbox.dialog({
                message: html,
                buttons: {
                  close: {
                    label: "Close",
                    className: "btn btn-danger",
                    callback: function() {
                      return true;
                    }
                  }
                }
              })
            }
          })
        })
      });
    })
  }
  $scope.statusDesc = function(status) {
    desc = "";
    if (status == 'X') {
      desc = 'APPROVED';
    } else if (status == 'FA') {
      desc = 'FOR-APPROVAL';
    } else if (status == 'D') {
      desc = 'DISAPPROVED';
    } else if (status == 'A') {
      desc = 'ACTIVE';
    } else if (status == 'C') {
      desc = 'CANCELLED';
    } else {
      desc = "";
    }
    return desc;
  }

});


app.controller('suspensionApprovalController', function($scope, $state, $compile, adminFactory, authService, cfpLoadingBar) {
  $scope.holidays = [];
  $scope.today = "";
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

    $scope.userID = authService.authentication.userAccount;
    $scope.userName = authService.authentication.userFName + " " + authService.authentication.userMName + " " + authService.authentication.userLName;

    $scope.rtable = authService.authentication.rtable;
    $scope.rno = authService.authentication.rno;

    $scope.cwsStatus = 'FA';

    displayApprovals($scope.rtable, $scope.rno, $scope.userID);

    adminFactory.getDepartment($scope.rtable, $scope.rno).then(function(result) {
      var myDeprt = result.data;
      $scope.myDept = myDeprt.replace('"', '');
    })

    getDate();

    $plus = moment();
    $minus = moment();
    minus30 = moment($minus.subtract(30, "days")).format('YYYY-MM-DD');
    plus30 = moment($plus, "DD-MM-YYYY").add(30, 'days').format('YYYY-MM-DD');

    console.log(minus30);
    console.log(plus30);
    getAllHoliday(minus30, plus30);
  };

  function getDate() {
    adminFactory.getDateToday().then(function(result) {
      date = result.data.replace('"', '');
      $scope.today = new Date(moment(date).format("YYYY-MM-DD"));

      if (authService.authentication.isAdmin == true) {
        $scope.except = new Date('2019-01-01');
      } else {
        $scope.except = $scope.today;
      }
    })

  }

  function getAllHoliday($from, $to) {
    console.log($from, $to);
    adminFactory.getAllHoliday($scope.userID, $from, $to).then(function(result) {
      console.log(result);
      x = 0;
      while (result.data.length > x) {
        console.log(result.data[x].holiday_date);
        $scope.holidays.push(result.data[x].holiday_date);
        x++;
      }
      console.log($scope.holidays);
    })
  }

  function countDurationDay(today, date, daysAllowed) {
    $start = moment(date);
    $end = moment(today);
    $noDays = $start.diff($end, 'days');
    console.log($noDays);
    x = 0;
    currday = moment($start).format('DD.MM.YYYY');
    res = false;
    while ($noDays != 0) {
      currday = moment(currday, "DD-MM-YYYY").add('days', 1);
      d = moment(currday).format("dddd");
      if ((d == "Saturday") || (d == "Sunday")) {

      } else {
        if (!getIndexOfK($scope.holidays, moment(currday).format("YYYY-MM-DD"))) {
          console.log(moment(currday).format("YYYY-MM-DD") + " - is not SATURDAY/SUNDAY OR HOLIDAY, so plus 1");
          if ($noDays > 0) {
            x--;
          } else {
            x++;
          }
        }
      }

      if ($noDays > 0) {
        $noDays--;
      } else {
        $noDays++;
      }
    }
    console.log("DIFFERENCE BETWEEN " + moment($start).format("YYYY-MM-DD") + " AND " + moment($end).format("YYYY-MM-DD") + " = " + x);
    if (x > daysAllowed) {
      res = true;
    }
    console.log("BLOCKING IS " + res);
    return res;
  }

  function getIndexOfK(arr, k) {
    for (var i = 0; i < arr.length; i++) {
      var index = arr[i].indexOf(k);
      if (index > -1) {
        return [i, index];
      }
    }
  }

  $scope.cancelApp = function(appid) {
    adminFactory.getSuspensionApplicationDetails(appid).then(function(results) {
      $scope.sus_det = results.data[0];
      reason = $scope.sus_det.sus_reason;
      approve(appid, "", "", "C", "", "", $scope.userID, $scope.userName, $scope.myDept, "", reason);
    })
  }

  $scope.sort = function(keyname) {
    $scope.sortKey = keyname; //set the sortKey to the param passed
    $scope.reverse = !$scope.reverse; //if true make it false and vice versa
  }

  function displayApprovals(rtable, rno, userID) {
    cfpLoadingBar.start();
    adminFactory.getSuspensionApprovals(rtable, rno, userID).then(function(results) {
      $scope.suspension_approvals = results.data;
      console.log(results.data);
      cfpLoadingBar.complete();
    })
  }

  function approve(susID, susDays, susType, status, remarks, userID, userName, dept, rqstrID, det, reason, susDetails) {
    console.log(susID, susDays, susType, status, remarks, userID, userName, dept, rqstrID, det, reason, susDetails);

    if (status == 'X') {
      names = `Suspension Applicant: <strong>` + susDetails.ss_emp_name + `</strong><br/>
                Suspension Date: <strong>` + susDetails.ss_fdate + ` ` + susDetails.ss_fdate + `</strong><br/>
                Suspension Type: <strong>` + susDetails.sus_description + `</strong><br/>
                Suspension Reason: <strong>` + susDetails.ss_reason + `</strong><br/>`;
        // adminFactory.approveSuspensionApplication(leaveID, leaveDays, leaveType, status, remarks, userID, userName, dept, rqstrID, det, reason).then(function(results) {
        adminFactory.approveSuspensionApplication(susID, susDays, susType, status, remarks, userID, userName, dept, rqstrID, det, reason).then(function(results) {
          console.log(results);
          bootbox.alert(results.data);
          displayApprovals($scope.rtable, $scope.rno, $scope.userID);
        });
     

    } else {
      //Cancellation here
      bootbox.confirm("Are you sure you want to cancel this Suspension Application?", function(ans) {
        if (ans) {
          adminFactory.approveSuspensionApplication(susID, susDays, susType, status, remarks, userID, userName, dept, rqstrID, det, reason).then(function(results) {
            console.log(results);
            bootbox.alert(results.data);
            displayApprovals($scope.rtable, $scope.rno, $scope.userID);
          });
        }
      })
    }
  }
  
  function disapprove(susID, remarks) {
    adminFactory.disapproveSuspensionApplication(susID, remarks).then(function(results) {
      $scope.response = results.data;
      console.log($scope.response);

      bootbox.dialog({
        message: "You have successfuly disapproved the Suspension Application Request!",
        title: "HRIS+",
        buttons: {
          yes: {
            label: "Okay",
            className: "btn btn-primary btn-sm",
            callback: function() {
              displayApprovals($scope.rtable, $scope.rno, $scope.userID);
              return true;
            }
          }
        }

      });

    })
  }



  $scope.dispApproval = function(susID, hdrstatus) {
    adminFactory.getSuspensionApplicationDetails(susID).then(function(results) {
      $scope.sus_det = results.data[0];
      status = $scope.sus_det.ss_status;
      hdrID = $scope.sus_det.ss_id;
      $scope.appliedLeaves = [];
      adminFactory.getAppliedLeaves($scope.sus_det.ss_emp_code).then(function(result2) {
        $scope.appliedLeaves = result2.data;
        $scope.leaveList = [];
        $scope.ssDet = false;
        if (status == 'X') {
          status = 'APPROVED';
        } else if (status == 'FA') {
          status = 'FOR-APPROVAL';
        } else if (status == 'D') {
          status = 'DISAPPROVED';
        } else if (status == 'A') {
          status = 'ACTIVE';
        } else {
          status = 'CANCELLED';
        }
        console.log($scope.sus_det);

        adminFactory.getEmployeeList($scope.sus_det.ss_emp_code).then(function(results) {
          $scope.emp = results.data[0].emp_name;

          adminFactory.getEmpRecord($scope.sus_det.ss_emp_code).then(function(results) {
            $scope.emp_division = results.data[0].div_des;

            adminFactory.getSuspensionDaysBrkdwn(hdrID).then(function(results) {
              $scope.suspensionDaysBrkdwn = results.data;
              console.log($scope.suspensionDaysBrkdwn);
              brkLnght = $scope.suspensionDaysBrkdwn.length - 1;
              $scope.ssBrkdwn = "";
              while (brkLnght >= 0) {
                $payDisable = "";
                if ($scope.suspensionDaysBrkdwn[brkLnght].ss_day == 'Saturday' || $scope.suspensionDaysBrkdwn[brkLnght].ss_day == 'Sunday') {
                  labelColor = "text-danger";
                } else {
                  labelColor = "text-primary";
                }
                if ($scope.suspensionDaysBrkdwn[brkLnght].ss_count == 1) {
                  ssCount = "Whole Day";
                } else if ($scope.suspensionDaysBrkdwn[brkLnght].ss_count == 0.5) {
                  ssCount = "Half Day";
                } else {
                  ssCount = "Not Applicable";
                  $payDisable = "disabled";
                }
                $noPay = "";
                if ($scope.suspensionDaysBrkdwn[brkLnght].ss_pay == 'N') {
                  $noPay = "selected";
                }

                if (hdrstatus == 'FA') {
                  $scope.ssBrkdwn = "<tr><td><input id='dStatus" + brkLnght + "' type='checkbox' checked/></td><td>" + $scope.suspensionDaysBrkdwn[brkLnght].ss_date + "</td><td><span class='" + labelColor + "'>" + $scope.suspensionDaysBrkdwn[brkLnght].ss_day + " </span></td><td>" + ssCount + "</td><td><select class='form-control input-sm' id='pCondition" + brkLnght + "'><option value='Y' " + $payDisable + ">YES</option><option value='N' " + $noPay + " readonly>NO</option></select></td></tr>" + $scope.ssBrkdwn;
                } else {
                  $detStatus = "";
                  if ($scope.suspensionDaysBrkdwn[brkLnght].ss_status == 'X') {
                    $detStatus = "checked";
                  }
                  $scope.ssBrkdwn = "<tr><td><input id='dStatus" + brkLnght + "' type='checkbox' " + $detStatus + " disabled/></td><td>" + $scope.suspensionDaysBrkdwn[brkLnght].ss_date + "</td><td><span class='" + labelColor + "'>" + $scope.suspensionDaysBrkdwn[brkLnght].ss_day + " </span></td><td>" + ssCount + "</td><td><select class='form-control input-sm' id='pCondition" + brkLnght + "' disabled><option value='Y' " + $payDisable + ">YES</option><option value='N' " + $noPay + ">NO</option></select></td></tr>" + $scope.ssBrkdwn;
                }
                brkLnght--;
              }
              adminFactory.getSuspensionAttachments(susID).then(function(result) {
                $scope.attachments = result.data;
                console.log($scope.attachments);
                if (hdrstatus == 'FA') {
                  var tplCrop = `<fieldset>
                            <div class="row">
                              <div class="col-md-6" align="center">
                                <h5><strong>Suspension Request for Approval</strong></h5>
                                <div class="col-xs-4 col-sm-2 col-md-4">ID<input type="text" class="form-control input-sm" value=` + $scope.sus_det.ss_emp_code + ` readonly/></div>
                                <div class="col-xs-4 col-sm-2 col-md-8">Name<input type="text" class="form-control input-sm" value="` + $scope.emp + `" readonly/> </div>
                                <div class="col-xs-4 col-sm-2 col-md-6">Division<input type="text" class="form-control input-sm" value="` + $scope.emp_division + `"readonly/> </div>
                                <div class="col-xs-4 col-sm-2 col-md-6">Status<input type="text" class="form-control input-sm" value=` + status + ` readonly/> </div>
                                <div class="col-xs-4 col-sm-2 col-md-6">Application Type<input type="text" class="form-control input-sm" value="SUSPENSION" readonly/> </div>
                                <div class="col-xs-12 col-sm-12 col-md-6">Days<input type="text" class="form-control input-sm" id="days" value="` + $scope.sus_det.ss_days + `" placeholder="00.00" readonly/></div>
                                <div class="col-xs-12 col-sm-12 col-md-6">Date From<input type="date" class="form-control input-sm" id="dateFrom" value="` + $scope.sus_det.ss_fdate + `" readonly></div>
                                <div class="col-xs-12 col-sm-12 col-md-6">Date To<input type="date" class="form-control input-sm" id="dateTo" value="` + $scope.sus_det.ss_tdate + `" readonly></div>
                                <div class="col-xs-12 col-sm-12 col-md-12">Reason/s<textarea class="form-control input-sm" rows="2" id="reason" readonly>` + $scope.sus_det.ss_reason + `</textarea></div>
                                <div class="col-xs-4 col-sm-2 col-md-12">Remarks/s<textarea id="remarks" name="remarks" class="form-control input-sm" rows="2"></textarea></div>
                                <br/>
                               
                              </div>
                              <div class="col-md-6" align="center">
                                <h5><strong>Suspension Days Breakdown</strong></h5>
                                  <div style="width: 100%; height: 300px; overflow-y: scroll;">
                                    <table class="table table-striped table-hover" style="font-size: 12px;">
                                      <thead><th></th><th>Date</th><th>Day</th><th>Day Type </th><th>With Pay</th></thead>` + $scope.ssBrkdwn + `
                                    </table>
                                  </div>
                                  <div align="left" style="font-size: 12px;" ng-if="attachments.length != 0">
                                    <h6><strong>Attachments:</strong></h6>
                                    <a ng-repeat="att in attachments" target="_blank" href="contents/files/leave-files/{{sus_det.ss_emp_code}}/{{att.file_name}}">
                                      {{ att.file_name }} <br/>
                                    </a>
                                  </div>
                              </div>
                            
                            </div>
                          </fieldset>`;

                  var template = angular.element(tplCrop);
                  var linkFn = $compile(template);
                  var html = linkFn($scope);

                  var buttons = {
                    disaprv: {
                      label: "Disapprove",
                      className: "btn btn-danger",
                      callback: function() {
                        var remarks = $('#remarks').val();
                        var pCondition = $('#pCondition').val();
                        disapprove($scope.sus_det.ss_id, remarks);
                        return true;
                      }
                    },
                  }
                  if ($scope.sus_det.ss_block != 'Y') {
                    buttons.aprv = {
                      label: "Approve",
                      className: "btn btn-primary",
                      callback: function() {
                        var remarks = $('#remarks').val();

                        brkLnght = $scope.suspensionDaysBrkdwn.length - 1;
                        x = 0;
                        $det = [];
                        while (brkLnght >= x) {
                          var pCondition = $('#pCondition' + x + '').val();
                          ss = "D";
                          if ($('#dStatus' + x + '').is(":checked")) {
                            ss = "X";
                          }
                          $det.push({
                            'pay': pCondition,
                            'status': ss
                          });

                          x++;
                        }
                        console.log($det);
                        var status = "X";
                        approve($scope.sus_det.ss_id, $scope.sus_det.ss_days, $scope.sus_det.ss_type, status, remarks, $scope.userID, $scope.userName, $scope.myDept, $scope.sus_det.ss_emp_code, $det, $scope.sus_det.ss_reason, $scope.sus_det);

                        return true;
                      }
                    }
                  }

                  bootbox.dialog({
                    message: html,
                    title: "HRIS+",
                    size: "large",
                    buttons: buttons

                  });
                } else {

                  bootbox.dialog({
                    message: '<fieldset><div align="center"><h5><strong>Suspension Application</strong></h5></div>' +
                      '<div class="col-xs-4 col-sm-2 col-md-2">ID<input type="text" class="form-control input-sm" value=' + $scope.sus_det.ss_emp_code + ' readonly/> </div>' +
                      '<div class="col-xs-4 col-sm-2 col-md-4">Name<input type="text" class="form-control input-sm" value="' + $scope.emp + '" readonly/> </div>' +
                      '<div class="col-xs-4 col-sm-2 col-md-6">Date<input type="text" class="form-control input-sm" value="' + $scope.sus_det.ss_crt_date + '" readonly/> </div>' +
                      '<div class="col-xs-4 col-sm-2 col-md-6">Division<input type="text" class="form-control input-sm" value="' + $scope.emp_division + '"readonly/> </div>' +
                      '<div class="col-xs-4 col-sm-2 col-md-6">Status<input type="text" class="form-control input-sm" value=' + status + ' readonly/> </div>' +
                      '<div class="col-xs-4 col-sm-2 col-md-6">Application Type<input type="text" class="form-control input-sm" value="' + $scope.sus_det.sus_description + '" readonly/> </div>' +
                      '<div class="col-xs-4 col-sm-2 col-md-12"></div><div class="col-xs-12 col-sm-12 col-md-5">Date From<input type="date" class="form-control input-sm" id="dateFrom" value="' + $scope.sus_det.ss_fdate + '" readonly></div>' +
                      '<div class="col-xs-12 col-sm-12 col-md-5">Date To<input type="date" class="form-control input-sm" id="dateTo" value="' + $scope.sus_det.ss_tdate + '" readonly></div><div class="col-xs-12 col-sm-12 col-md-2">Days<input type="text" class="form-control input-sm" id="days" value="' + $scope.sus_det.ss_days + '" placeholder="00.00" readonly/></div></div>' +
                      '<div class="col-xs-12 col-sm-12 col-md-12">Reason/s<textarea class="form-control input-sm" rows="2" id="reason" readonly>' + $scope.sus_det.ss_reason + '</textarea></div>' +
                      '<div class="col-xs-4 col-sm-2 col-md-12">Remarks/s<textarea id="remarks" name="remarks" class="form-control input-sm" rows="2" readonly>' + $scope.sus_det.ss_remarks + '</textarea></div>' +
                      '<div class="col-xs-12 col-sm-12 col-md-12"><h4>Suspension Days Breakdown</h4><div style="width: 100%; height: 20%; overflow-y: scroll;"><table class="table table-striped table-hover">' +
                      '<thead><th></th><th>Date</th><th>Day</th><th>Application Type </th></thead>' + $scope.ssBrkdwn + '</table></div></div>' +
                      '</fieldset>',
                    title: "HRIS+",
                    buttons: {
                      close: {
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
            })
          })
        })
      })
    })
  }

  $scope.susDet = function(type) {
    if (type == '') {
      if ($scope.ssDet == true) {
        $scope.ssDet = false;
      } else {
        $scope.ssDet = true;
      }
    } else if (type == 'SUS') {
      $scope.leaveList = $scope.appliedLeaves.susList;
    }

  }

});