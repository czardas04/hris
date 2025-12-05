/////////////////////////////////CWS APPLICATION/////////////////////////////////////////////////////////////////

app.controller('CWSApplicationController', function($scope, $filter, authService, adminFactory, $state, cfpLoadingBar) {

  $scope.userID = authService.authentication.userAccount;
  $scope.userName = authService.authentication.userFName + " " + authService.authentication.userLName;
  $scope.date = $filter('date')(new Date(), 'shortDate');
  $scope.noDays = 0;
  $scope.statusActive = "A";
  $scope.statusForApproval = "FA";
  $scope.brkDays = [];
  $today = moment().format("YYYY-MM-DD");
  // $scope.except = moment(new Date('2022-01-01')).add(1,'d').format("YYYY-MM-DD");
  $scope.except1 = moment().add(1,'d').format("YYYY-MM-DD");
  console.log($scope.except1);

  $scope.rtable = authService.authentication.rtable;
  $scope.rno = authService.authentication.rno;
  $scope.position = authService.authentication.position;
  $scope.myEmps = [];
  $scope.cwsEmp = 0;
  $scope.applyOther = false;
  $scope.selfApprover = [
    { rid: $scope.userID, rName: $scope.userName }
  ];
  
  $scope.strt = $scope.brkDays.length;

  $scope.btnShow = 0;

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

  function init(){
    if($scope.position != "rnkNfile"){
      employeeList($scope.rtable, $scope.rno, $scope.userID);
    }
  }

  /*
  $scope.changeTime = function(id, all) {
    all.chTimeIn = "";
    all.chTimeOut = "";
    //console.log(all);

  }
  */

 $scope.changeTime = function(id, all) {
    all.chTimeIn = "";
    all.chTimeOut = "";
    console.log(all.remarks);
    if (all.remarks == 'OS' || all.remarks == 'RD') {
      all.chTimeIn = "00:00:00";
      all.chTimeOut = "00:00:00";
      all.editControl = true;
    } else {
      all.editControl = false;
    }
  }
  
  function employeeList(table, rno, userID) {
    adminFactory.getMyEmployeeList(table, rno, userID).success(function(apps) {
      for (var i = apps.length - 1; i >= 0; i--) {
        console.log(apps[i].emp_code);
        if(apps[i].emp_code != userID){
          $scope.myEmps.push(apps[i]);
        }
      }
      console.log(apps);
    })
  };

  getDate();

  function getDate() {
    adminFactory.getDateToday().then(function(result) {
      // date1 = result.data.replace('"', '');
      date = result.data.substring(1, 11);

      // console.log(date, "this is date", date1);
      $scope.today = new Date(moment(date).format("YYYY-MM-DD"));
      $scope.mindate = new Date(moment(date).add(1,'d').format("YYYY-MM-DD"));
      $scope.from = $scope.mindate;
      $scope.to = $scope.mindate;
      //$scope.except1 = $scope.today;
      $scope.except1 = $scope.mindate;
      /*
      if (authService.authentication.isAdmin == true) {
        $scope.except1 = new Date('2019-01-01');
      } else {
        $scope.except1 = $scope.today;
      }
      console.log($scope.except);
      */
    })
  }

  getReporting();

  function getReporting() {
    adminFactory.getReporting($scope.userID).then(function(results) {
      console.log(results);
      console.log(results.data[0][1]);
      $scope.approvers = results.data[0];
      $scope.approver = $scope.approvers[1].rid;

    })
  }

  $scope.daysBrkdown = function(start, end) {
    $scope.daysHasLoaded = false;
    console.log(start, end);

    $empCode = $scope.userID;
    if($scope.applyOther) {
      $empCode = $scope.myEmps[$scope.cwsEmp].emp_code;
    }

    $start = moment(start);
    $end = moment(end);
    $minDate = moment($scope.mindate);
    
    $dateToday = $scope.today;

    if( $minDate > $start || $end < $start ) {
      $invalidStart = true;  
    } else {
      $invalidStart = false;
    }

    console.log("Start ", $start.format('YYYY-MM-DD'), " is invalid ", $invalidStart);

    $scope.noDays = $end.diff($start, 'days') + 1;
    $today = moment();


    $crr = $scope.noDays;
    $crrDay = $start;

    //if (($scope.noDays <= 0 || $invalidStart) && authService.authentication.isAdmin == false) {
    if (($scope.noDays <= 0 || $invalidStart)) {
      msg = "Invalid input date!";
      CallBootBox(msg);
    } else {
      //adminFactory.getWorkSched($scope.workSched).then(function(results){
      //adminFactory.getWorkSched($scope.userID).then(function(results) {
      adminFactory.getWorkSched($empCode).then(function(results) {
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
            // offTimeIn: new Date(moment(results.data[schedLenght].time_in).format('HH:mm:ss')),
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

          $crrDay = moment($crrDay).add(1, 'days');
          $crr--;
          schedLenght++;

        }
        $scope.daysHasLoaded = true;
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



  empRecord($scope.userID);

  $scope.workSched;

  function empRecord(userID) {
    adminFactory.getEmpRecord(userID).success(function(results) {
      $scope.deptcode = results[0].dept_code;
      $scope.divcode = results[0].div_code;
      $scope.department = results[0].div_des;
      $scope.workSched = results[0].Work_sched;

      console.log($scope.workSched);
    })
  }
  $scope.cwsList = [];
  dispCWS($scope.userID, $scope.search.statusType);

  function dispCWS(userID, status) {
    cfpLoadingBar.start();
    adminFactory.getCWSList(userID, status).then(function(results) {
      console.log(results.data);
      $scope.cwsList = results.data;
      cfpLoadingBar.complete();
    })
  }

  $scope.filt = function(userID, status) {
    dispCWS(userID, status);
  }

  $scope.addCWSApp = function(crtid, crtname, crtdate, status, effFrom, effTo, details, deptcode, divcode, reason, approver) {
  
  if($scope.applyOther){
      crtid = $scope.myEmps[$scope.cwsEmp].emp_code;
      crtname = $scope.myEmps[$scope.cwsEmp].emp_name;
      if($scope.position == 'dvh' || $scope.position == 'dh'){
        approver = $scope.userID;
      }
    }
    console.log(crtid, crtname, crtdate, status, effFrom, effTo, details, deptcode, divcode, reason, approver);
    crtdate = moment(crtdate).format('YYYY-MM-DD');
    effFrom = moment(effFrom).format('YYYY-MM-DD');
    effTo = moment(effTo).format('YYYY-MM-DD');
    if (reason == null) {
      msg = "Fill up the required fields!";
      CallBootBox(msg);
    } else {
      if (status == "FA") {
        bootbox.dialog({
          message: "Submitting Change of Work Schedule for Approval <br/> Continue?",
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
                console.log(crtid, crtname, crtdate, status, effFrom, effTo, details, deptcode, divcode, reason, approver);
                adminFactory.addCWSApp(crtid, crtname, crtdate, status, effFrom, effTo, details, deptcode, divcode, reason, approver).then(function(results) {
                  console.log(results);
                  msg = results.data;
                  CallBootBox(msg);
                  $subject = "HRIS+ CWS: Request for Approval";
                  console.log($subject);
                  $link = "http://hris.aspacphils.com.ph/hris-plus-version-2.0/#/approvals/change-of-work-schedule";
                  adminFactory.sendEmail($subject, crtname, approver, reason, $link).success(function(res) {
                    console.log(res);
                  }).error(function() {
                    console.log("error");
                  });
                  $state.go('applications-CWS');
                })

                return true;

              }
            }

          }

        });
      } else {
        adminFactory.addCWSApp(crtid, crtname, crtdate, status, effFrom, effTo, details, deptcode, divcode, reason, approver).then(function(results) {
          console.log(results);
          msg = results.data;
          CallBootBox(msg);

          $state.go('applications-CWS');

        })

      }
    }

  }

  $scope.testAsync = function() {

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

  $scope.dispCWSDetails = function(id, status, refno, remarks) {
    adminFactory.getCWSDetail(id).then(function(results) {
      statFlag = status;
      console.log(results.data[0].details);
      x = 0;
      listCwsDet = "";
      if (results.data[0].cstatus == "FA") {
        status = "For-Approval";
      } else if (results.data[0].cstatus == "A") {
        status = "Active";
      } else if (results.data[0].cstatus == "C") {
        status = "Cancelled";
      } else if (results.data[0].cstatus == "D") {
        status = "Disapproved";
      } else if (results.data[0].cstatus == "X") {
        status = "Approved";
      }
      while (x != results.data[0].details.length) {
        if (results.data[0].details[x].cws_remarks == "RE") {
          remarks = "Regular";
        } else if (results.data[0].details[x].cws_remarks == "RD") {
          remarks = "Rest day";
        } else if (results.data[0].details[x].cws_remarks == "OS") {
          remarks = "Offsetting";
        }
        listCwsDet = listCwsDet + "<tr><td>" + results.data[0].details[x].cws_date + "</td><td>" + results.data[0].details[x].cws_day + "</td><td><input class='form-control input-sm' type='time' value='" + results.data[0].details[x].cws_off_in + "' readonly/></td><td><input class='form-control input-sm' type='time' value='" + results.data[0].details[x].cws_off_out + "' readonly/></td><td><input class='form-control input-sm' type='time' value='" + results.data[0].details[x].cws_change_in + "' readonly/></td><td><input class='form-control input-sm' type='time' value='" + results.data[0].details[x].cws_change_out + "' readonly/></td><td>" + remarks + "</td></tr>"
        x++;
      }
      if (results.data[0].cstatus == "A", results.data[0].cstatus == "FA") {

        bootbox.dialog({
          message: "<fieldset><div align='center'><h5><strong>Change of Work Schedule</strong></h5></div>" +
            "<div class='col-xs-6 col-sm-6 col-md-6'>Requested by<input type='text' class='form-control input-sm' value='" + results.data[0].cname + "' readonly/></div>" +
            "<div class='col-xs-6 col-sm-6 col-md-6'>Status<input type='text' class='form-control input-sm' value='" + status + "' readonly/></div>" +
            "<div class='col-xs-6 col-sm-6 col-md-6'>Date Applied<input type='text' class='form-control input-sm' value='" + results.data[0].cdate + "' readonly/></div><div class='col-xs-12 col-sm-12 col-md-12'></div>" +
            "<div class='col-xs-6 col-sm-6 col-md-6'>Effective From<input type='text' class='form-control input-sm' value='" + results.data[0].effFrom + "' readonly/></div>" +
            "<div class='col-xs-6 col-sm-6 col-md-6'>Effective To<input type='text' class='form-control input-sm' value='" + results.data[0].effTo + "' readonly/></div>" +
            "<div class='col-xs-12 col-sm-12 col-md-12'><h4>Change Schedule Breakdown</h4><div style='width: 100%; height: 35%; overflow-y: scroll;'><table class='table'><tr><td>Date</td><td>Day</td><td>Official Time In</td><td>Official Time Out</td><td>Change to Time In</td><td>Change to Time Out</td><td>Schedule Type</td></tr>" + listCwsDet + "</table></div></div>" +
            "<div class='col-xs-12 col-sm-12 col-md-12'>Reason<textarea row='3' class='form-control input-sm' readonly>" + results.data[0].reason + "</textarea></div></fieldset>",
          title: "HRIS+",
          size: "large",
          buttons: {
            // submit: {
            //   label: "Submit for Approval",
            //   className: "btn btn-primary",
            //   callback: function() {
            //     console.log(results.data[0].id);
            //     cwsStat = "FA";
            //     adminFactory.getDateToday().then(function(res) {
            //       startDate = moment(results.data[0].effFrom);
            //       endDate = moment(res.data);
            //       diff = endDate.diff(startDate, 'days')
            //       if (diff <= 0) {
            //         adminFactory.updateCWS(results.data[0].id, cwsStat).then(function(results) {
            //           dispCWS($scope.userID, statFlag);
            //           bootbox.hideAll();
            //           bootbox.alert("You have successfuly submitted your CWS Application for Approval!");
            //         })
            //       } else {
            //         bootbox.hideAll();
            //         bootbox.alert("Your application can not be submitted because the CWS date indicated has already passed.");
            //       }
            //     });
            //     return true;
            //   }
            // },
            close: {
              label: "Cancel Application",
              className: "btn btn-primary",
              callback: function() {
                cwsStat = "C";
                adminFactory.updateCWS(results.data[0].id, cwsStat).then(function(results) {
                  dispCWS($scope.userID, statFlag);
                  bootbox.dialog({
                    message: "You have successfuly cancelled your CWS Application!",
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
                })
                return true;
              }
            }
          }

        });
      } else if (results.data[0].cstatus == "X") {
        adminFactory.getCWSseries(refno).then(function(results2) {

          $scope.appBy = results2.data[0]['cws_approved_by'];
          $scope.appDate = results2.data[0]['cws_approved_date'];
          $scope.appDept = results2.data[0]['cws_approved_dept'];
          console.log($scope.appBy);


          bootbox.dialog({
            message: "<div><fieldset><div align='center'><h5><strong> Change of Work Schedule</strong></h5></div>" +
              "<div class='col-xs-6 col-sm-6 col-md-6'>Requested by<input type='text' class='form-control input-sm' value='" + results.data[0].cname + "' readonly/></div>" +
              "<div class='col-xs-6 col-sm-6 col-md-6'>Status<input type='text' class='form-control input-sm' value='" + status + "' readonly/></div>" +
              "<div class='col-xs-6 col-sm-6 col-md-6'>Date Applied<input type='text' class='form-control input-sm' value='" + results.data[0].cdate + "' readonly/></div><div class='col-xs-12 col-sm-12 col-md-12'></div>" +
              "<div class='col-xs-6 col-sm-6 col-md-6'>Effective From<input type='text' class='form-control input-sm' value='" + results.data[0].effFrom + "' readonly/></div>" +
              "<div class='col-xs-6 col-sm-6 col-md-6'>Effective To<input type='text' class='form-control input-sm' value='" + results.data[0].effTo + "' readonly/></div>" +
              "<div class='col-xs-12 col-sm-12 col-md-12'><h4>Change Schedule Breakdown</h4><div style='width: 100%; height: 35%; overflow-y: scroll;'><table class='table'><tr><td>Date</td><td>Day</td><td>Official Time In</td><td>Official Time Out</td><td>Change to Time In</td><td>Change to Time Out</td><td>Remarks</td></tr>" + listCwsDet + "</table></div></div>" +
              "<div class='col-xs-12 col-sm-12 col-md-12'>Reason<textarea row='3' class='form-control input-sm' readonly>" + results.data[0].reason + "</textarea></div>" +
              "<div class='col-xs-12 col-sm-12 col-md-12'>Remarks<textarea row='3' class='form-control input-sm' readonly>" + results.data[0].remarks + "</textarea></div></div>" +
              "<div class='col-xs-12 col-sm-12 col-md-12'><br/>Approved by: " + $scope.appBy + "<br/> Date Approved: " + $scope.appDate + "</div></fieldset>",
            title: "HRIS+",
            size: "large",
            buttons: {
              print: {
                label: "Print",
                className: "btn btn-primary",
                callback: function() {
                  newWin = window.open();
                  newWin.document.write("<html><head><style>table, th, td {border: 1px solid black; border-collapse: collapse; } input[type='time'] {  width: 100%;}</style>" +
                    "</head><body><div align='center'><h4><strong>" +
                    "<div>Change of Work Schedule</strong></h4></div><div align='right'>Date applied: " + results.data[0].cdate + "</div>Employee code:" +
                    "  &nbsp&nbsp  " + $scope.userID + "<br/>Employee name: &nbsp &nbsp" + results.data[0].cname + " <br/>Effective from <u>" +
                    results.data[0].effFrom + "</u> to <u>" + results.data[0].effTo + "</u><br/><div align = 'right'>Reference Number: <u>" + results.data[0].refno + "</u></div><table width='100%'><thead bgcolor='#E4E4E4'><th rowspan='2' align='center'>Date</th>" +
                    "<th rowspan='2' align='center'>Day</th><th colspan='2' align='center'>Official Time</th><th colspan='2' align='center'>Change to Time</th>" +
                    "<th rowspan='2' align='center'>Schedule Type</th></thead bgcolor='#E4E4E4'><th></th><th></th><th align='center'>IN</th><th align='center'>OUT</th>" +
                    "<th align='center'>IN</th><th align='center'>OUT</th><th></th></thead>" + listCwsDet + "</table> <br/>" +
                    "Reason :   &nbsp " + results.data[0].reason + "<br/><br/> Remarks: " + results.data[0].remarks +
                    "<br/><br/><br/><hr/>Approved by: <br/><br/><br/>" +
                    $scope.appBy + "<br/> " + $scope.appDept + " <br/> Date Approved: " + $scope.appDate + "</div></body></html>");
                  newWin.print();
                  newWin.close();
                  return true;
                }
              },
              close: {
                label: "Close",
                className: "btn btn-primary",
                callback: function() {

                  return true;
                }
              }
            }

          });
        })
      } else {
        bootbox.dialog({
          message: "<div id='@Model.form'><fieldset><div align='center'><h5><strong>Change of Work Schedule</strong></h5></div>" +
            "<div class='col-xs-6 col-sm-6 col-md-6'>Requested by<input type='text' class='form-control input-sm' value='" + results.data[0].cname + "' readonly/></div>" +
            "<div class='col-xs-6 col-sm-6 col-md-6'>Status<input type='text' class='form-control input-sm' value='" + status + "' readonly/></div>" +
            "<div class='col-xs-6 col-sm-6 col-md-6'>Date Applied<input type='text' class='form-control input-sm' value='" + results.data[0].cdate + "' readonly/></div><div class='col-xs-12 col-sm-12 col-md-12'></div>" +
            "<div class='col-xs-6 col-sm-6 col-md-6'>Effective From<input type='text' class='form-control input-sm' value='" + results.data[0].effFrom + "' readonly/></div>" +
            "<div class='col-xs-6 col-sm-6 col-md-6'>Effective To<input type='text' class='form-control input-sm' value='" + results.data[0].effTo + "' readonly/></div>" +
            "<div class='col-xs-12 col-sm-12 col-md-12'><h4>Change Schedule Breakdown</h4><div style='width: 100%; height: 35%; overflow-y: scroll;'><table class='table'><tr><td>Date</td><td>Day</td><td>Official Time In</td><td>Official Time Out</td><td>Change to Time In</td><td>Change to Time Out</td><td>Remarks</td></tr>" + listCwsDet + "</table></div></div>" +
            "<div class='col-xs-12 col-sm-12 col-md-12'>Reason<textarea row='3' class='form-control input-sm' readonly>" + results.data[0].reason + "</textarea></div>" +
            "<div class='col-xs-12 col-sm-12 col-md-12'>Remarks<textarea row='3' class='form-control input-sm' readonly>" + results.data[0].remarks + "</textarea></div></fieldset></div>",
          title: "HRIS+",
          size: "large",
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
  }
});

/////////////////////////////////CWS APPROVAL//////////////////////////////////////////////////////////////////

app.controller('CWSApprovalController', function($scope, $state, adminFactory, authService, cfpLoadingBar) {
  $scope.userID = authService.authentication.userAccount;
  $scope.userName = authService.authentication.userFName + " " + authService.authentication.userMName + " " + authService.authentication.userLName;

  $scope.rtable = authService.authentication.rtable;
  $scope.rno = authService.authentication.rno;
  $scope.holidays = [];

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

    adminFactory.getDepartment($scope.rtable, $scope.rno).then(function(result) {
      var myDeprt = result.data;
      $scope.myDept = myDeprt.replace('"', '');
      console.log($scope.myDept);
    })
    adminFactory.getDateToday().then(function(result) {
      date = result.data.replace('"', '');
      $scope.today = new Date(moment(date).format("YYYY-MM-DD"));
    })

    $plus = moment();
    $minus = moment();
    minus30 = moment($minus.subtract(30, "days")).format('YYYY-MM-DD');
    plus30 = moment($plus, "DD-MM-YYYY").add(30, 'days').format('YYYY-MM-DD');
    //console.log(date);
    console.log(minus30);
    console.log(plus30);
    getAllHoliday(minus30, plus30);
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

  $scope.cancelApp = function(appid) {
    bootbox.confirm("Are you sure you want to cancel CWS Application?", function(ans) {
      if (ans) {
        actionCWS(appid, "C", "", $scope.userID, $scope.userName, $scope.myDept);
      }
    })
  }

  $scope.cwsStatus = 'FA';

  dispCWSApprovals($scope.rtable, $scope.rno, $scope.userID);

  function dispCWSApprovals(rtable, rno, userID) {
    cfpLoadingBar.start();
    adminFactory.getCWSApprovals(rtable, rno, userID).then(function(results) {
      $scope.cwsApprovals = results.data;
      console.log($scope.cwsApprovals);
      cfpLoadingBar.complete();
    })
  }

  function countDurationDay(today, date) {

    // return false;

    $start = moment(date);
    $end = moment(today);

    $noDays = $start.diff($end, 'days');
    x = 0;
    currday = moment($start).format('DD.MM.YYYY');

    res = false;


    while ($noDays < 0) {
      currday = moment(currday, "DD-MM-YYYY").add('days', 1);
      d = moment(currday).format("dddd");
      if ((d == "Saturday") || (d == "Sunday")) {

      } else {
        if (!getIndexOfK($scope.holidays, moment(currday).format("YYYY-MM-DD"))) {
          console.log(moment(currday).format("YYYY-MM-DD") + " - is not SATURDAY/SUNDAY OR HOLIDAY, so plus 1");
          x++;
        }
      }
      /*if((moment(currday).format("dddd") != "Sunday")){
      if(!getIndexOfK($scope.holidays, moment(currday).format("YYYY-MM-DD"))){
        console.log(moment(currday).format("YYYY-MM-DD") + " - is not SATURDAY/SUNDAY OR HOLIDAY, so plus 1");
      x++;
    }
        
      }*/
      $noDays++;
    }
    console.log("DIFFERENCE BETWEEN " + moment($start).format("YYYY-MM-DD") + " AND " + moment($end).format("YYYY-MM-DD") + " = " + x);
    if (x > 1) {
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

  function actionCWS(id, status, remarks, userID, userName, dept, cwsData) {
    console.log(cwsData);
    //console.log(countDurationDay($scope.today, cwsData.cws_crt_date));
    if (status == 'C') {
      adminFactory.actionCWS(id, status, remarks, userID, userName, dept).then(function(results) {
        dispCWSApprovals($scope.rtable, $scope.rno, $scope.userID);
      })
    } else if (countDurationDay($scope.today, cwsData.cws_crt_date)) {
      console.log(cwsData);
      //$names = "OT Applicant: <strong>" + $scope.listSelection[q].ot_emp_name + "</strong><br/>OT Date: <strong>" + $scope.listSelection[q].ot_afdate + "</strong><br/>OT Time: <strong>" + $scope.listSelection[q].ot_aftime + "-" + $scope.listSelection[q].ot_attime + "</strong><br/><br/>" + $names;
      $names = `CWS Applicant:
                  <strong>` + cwsData.cname + `</strong><br/>
                CWS Date: 
                  <strong>` + cwsData.effFrom + ` - ` + cwsData.effTo + `</strong><br/>
                CWS Reason: 
                  <strong>` + cwsData.reason + `</strong><br/>`;
      bootbox.dialog({
        message: `<fieldset>
                    <div>
                      <h4><strong>HRIS+ CWS: Your CWS Submission was Blocked!</strong></h4>
                      ` + $names + ` <br/>
                      The CWS approval by <strong>` + authService.authentication.userFName + ` ` + authService.authentication.userLName + `</strong> 
                      for the above item/s has exceeded one (1) working day and submission 
                      has been blocked. To unblock the submission, send a request memo to your 
                      Department Head with an explanation why the approval of the above CWS 
                      exceeded 1 working day. <br/>
                    <div>
                  </fieldset>`
      });
      adminFactory.cwsBlock(cwsData, $names, authService.authentication.userAccount, authService.authentication.userFName + ' ' + authService.authentication.userLName).then(function(result) {
        console.log(result);
        dispCWSApprovals($scope.rtable, $scope.rno, $scope.userID);
      })
    } else {

      adminFactory.actionCWS(id, status, remarks, userID, userName, dept).then(function(results) {
        bootbox.alert(results.data);
        dispCWSApprovals($scope.rtable, $scope.rno, $scope.userID);
      })
    }
  }

  $scope.dispApproval = function(CWSID, status) {
    remarks = "";
    if (status == "FA") {
      adminFactory.getCWSDetail(CWSID).then(function(results) {
        console.log(results.data[0]);
        x = 0;
        listCwsDet = "";
        if (results.data[0].cstatus == "FA") {
          status = "For-Approval";
        } else if (results.data[0].cstatus == "A") {
          status = "Active";
        } else if (results.data[0].cstatus == "C") {
          status = "Cancelled";
        } else if (results.data[0].cstatus == "D") {
          status = "Disapproved";
        } else if (results.data[0].cstatus == "X") {
          status = "Approved";
        }
        while (x != results.data[0].details.length) {
          if (results.data[0].details[x].cws_remarks == "RE") {
            remarks = "Regular";
          } else if (results.data[0].details[x].cws_remarks == "RD") {
            remarks = "Rest day";
          } else if (results.data[0].details[x].cws_remarks == "OS") {
            remarks = "Offsetting";
          }
          listCwsDet = listCwsDet + "<tr><td>" + results.data[0].details[x].cws_date + "</td><td>" + results.data[0].details[x].cws_day + "</td><td><input class='form-control input-sm' type='time' value=" + results.data[0].details[x].cws_off_in + " readonly/></td><td><input class='form-control input-sm' type='time' value=" + results.data[0].details[x].cws_off_out + " readonly/></td><td><input class='form-control input-sm' type='time' value=" + results.data[0].details[x].cws_change_in + " readonly/></td><td><input class='form-control input-sm' type='time' value=" + results.data[0].details[x].cws_change_out + " readonly/></td><td>" + remarks + "</td></tr>"
          x++;
        }
        var buttons = {
          dsaprv: {
            label: "Disapprove",
            className: "btn btn-danger",
            callback: function() {
              var remarks = $('#remarks').val();
              status = 'D';
              actionCWS(CWSID, status, remarks, $scope.userID, $scope.userName, $scope.myDept, results.data[0]);
              dispCWSApprovals($scope.rtable, $scope.rno, $scope.userID);
              console.log(remarks);
              return true;
            }
          },
        };

        if (results.data[0].cws_block != 'Y') {
          buttons.aprv = {
            label: "Approve",
            className: "btn btn-primary",
            callback: function() {
              var remarks = $('#remarks').val();
              status = 'X';
              actionCWS(CWSID, status, remarks, $scope.userID, $scope.userName, $scope.myDept, results.data[0]);

              console.log(status);
              return true;
            }
          };
        }
        bootbox.dialog({
          message: "<fieldset><div align='center'><h5><strong>Change of Work Schedule Request for Approval</strong></h5></div>" +
            "<div class='col-xs-6 col-sm-6 col-md-6'>Requested by<input type='text' class='form-control input-sm' value='" + results.data[0].cname + "' readonly/></div>" +
            "<div class='col-xs-6 col-sm-6 col-md-6'>Status<input type='text' class='form-control input-sm' value='" + status + "' readonly/></div>" +
            "<div class='col-xs-6 col-sm-6 col-md-6'>Date Applied<input type='text' class='form-control input-sm' value='" + results.data[0].cdate + "' readonly/></div><div class='col-xs-12 col-sm-12 col-md-12'></div>" +
            "<div class='col-xs-6 col-sm-6 col-md-6'>Effective From<input type='text' class='form-control input-sm' value='" + results.data[0].effFrom + "' readonly/></div>" +
            "<div class='col-xs-6 col-sm-6 col-md-6'>Effective To<input type='text' class='form-control input-sm' value='" + results.data[0].effTo + "' readonly/></div>" +
            "<div class='col-xs-12 col-sm-12 col-md-12'><h4>Change Schedule Breakdown</h4><div style='width: 100%; height: 45%; overflow-y: scroll;'><table class='table'><tr><td>Date</td><td>Day</td><td>Official Time In</td><td>Official Time Out</td><td>Change to Time In</td><td>Change to Time Out</td><td>Remarks</td></tr>" + listCwsDet + "</table></div></div>" +
            "<div class='col-xs-12 col-sm-12 col-md-12'>Reason<textarea class='form-control input-sm'row='3' readonly>" + results.data[0].reason + "</textarea></div>" +
            "<div class='col-xs-12 col-sm-12 col-md-12'>Remarks<textarea class='form-control input-sm'row='3' id='remarks' name='remarks'></textarea></div></fieldset>",
          title: "HRIS+",
          size: "large",
          buttons: buttons

        });

      })
    } else {
      adminFactory.getCWSDetail(CWSID).then(function(results) {
        console.log(results.data[0].details);
        x = 0;
        listCwsDet = "";
        if (results.data[0].cstatus == "FA") {
          status = "For-Approval";
        } else if (results.data[0].cstatus == "A") {
          status = "Active";
        } else if (results.data[0].cstatus == "C") {
          status = "Cancelled";
        } else if (results.data[0].cstatus == "D") {
          status = "Disapproved";
        } else if (results.data[0].cstatus == "X") {
          status = "Approved";
        }
        while (x != results.data[0].details.length) {
          if (results.data[0].details[x].cws_remarks == "RE") {
            remarks = "Regular";
          } else if (results.data[0].details[x].cws_remarks == "RD") {
            remarks = "Rest day";
          } else if (results.data[0].details[x].cws_remarks == "OS") {
            remarks = "Offsetting";
          }
          listCwsDet = listCwsDet + "<tr><td>" + results.data[0].details[x].cws_date + "</td><td>" + results.data[0].details[x].cws_day + "</td><td><input class='form-control input-sm' type='time' value=" + results.data[0].details[x].cws_off_in + " readonly/></td><td><input class='form-control input-sm' type='time' value=" + results.data[0].details[x].cws_off_out + " readonly/></td><td><input class='form-control input-sm' type='time' value=" + results.data[0].details[x].cws_change_in + " readonly/></td><td><input class='form-control input-sm' type='time' value=" + results.data[0].details[x].cws_change_out + " readonly/></td><td>" + remarks + "</td></tr>"
          x++;
        }

        bootbox.dialog({
          message: "<fieldset><div align='center'><h5><strong>Change of Work Schedule Request for Approval</strong></h5></div>" +
            "<div class='col-xs-6 col-sm-6 col-md-6'>Requested by<input type='text' class='form-control input-sm' value='" + results.data[0].cname + "' readonly/></div>" +
            "<div class='col-xs-6 col-sm-6 col-md-6'>Status<input type='text' class='form-control input-sm' value='" + status + "' readonly/></div>" +
            "<div class='col-xs-6 col-sm-6 col-md-6'>Date Applied<input type='text' class='form-control input-sm' value='" + results.data[0].cdate + "' readonly/></div><div class='col-xs-12 col-sm-12 col-md-12'></div>" +
            "<div class='col-xs-6 col-sm-6 col-md-6'>Effective From<input type='text' class='form-control input-sm' value='" + results.data[0].effFrom + "' readonly/></div>" +
            "<div class='col-xs-6 col-sm-6 col-md-6'>Effective To<input type='text' class='form-control input-sm' value='" + results.data[0].effTo + "' readonly/></div>" +
            "<div class='col-xs-12 col-sm-12 col-md-12'><h4>Change Schedule Breakdown</h4><div style='width: 100%; height: 45%; overflow-y: scroll;'><table class='table'><tr><td>Date</td><td>Day</td><td>Official Time In</td><td>Official Time Out</td><td>Change to Time In</td><td>Change to Time Out</td><td>Remarks</td></tr>" + listCwsDet + "</table></div></div>" +
            "<div class='col-xs-12 col-sm-12 col-md-12'>Reason<textarea class='form-control input-sm'row='3' readonly>" + results.data[0].reason + "</textarea></div>" +
            "<div class='col-xs-12 col-sm-12 col-md-12'>Remarks<textarea class='form-control input-sm'row='3' readonly>" + results.data[0].remarks + "</textarea></div></fieldset>",
          title: "HRIS+",
          size: "large",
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

      })
    }
  }


})