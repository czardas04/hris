///////////////////////////////OB APPLICATION////////////////////////////////////////////////////////////////

app.controller('OBApplicationController', function($scope, $filter, $state, adminFactory, authService, cfpLoadingBar) {
  $scope.userName = authService.authentication.userFName + " " + authService.authentication.userLName;
  $scope.userID = authService.authentication.userAccount;
  $scope.date = $filter('date')(new Date(), 'shortDate');
  $scope.employees = [];
  $scope.obApps = [];

  displayDetails($scope.userID);
  empRecord($scope.userID);


  $scope.statusForApproval = "FA";
  $scope.statusActive = "A";

  $scope.rtable = authService.authentication.rtable;
  $scope.rno = authService.authentication.rno;

  $scope.currentHOur = new Date(moment().format('YYYY-MM-DD') + "T" + moment().format("HH") + ':00'); 
  console.log($scope.currentHOur);
  /*
  $scope.search = [{
    statusType: "'A'",
    value: "Active"
  }, {
    statusType: "'FA'",
    value: "For-Approval"
  }, {
    statusType: "'X','D'",
    value: "Approved"
  }, {
    statusType: "'C'",
    value: "Cancelled"
  }];
  */

  $scope.search = [{
    statusType: "'A'",
    value: "Active"
  }, {
    statusType: "'FA'",
    value: "For-Approval"
  }, {
    statusType: "'X'",
    value: "Approved"
  }, {
    statusType: "'D'",
    value: "Disapproved"
  }, {
    statusType: "'C'",
    value: "Cancelled"
  }];
;

  getDate();

  function getDate() {
    adminFactory.getDateToday().then(function(result) {
      date = result.data.replace('"', '');
      $scope.today = new Date(moment(date).format("YYYY-MM-DD"));
      console.log($scope.today);
      $scope.fdate = $scope.today;
      $scope.tdate = $scope.today;

      if (authService.authentication.isAdmin == true) {
        $scope.except = new Date('2019-01-01');
      } else {
        $scope.except = $scope.today;
      }
    })
  }

  $scope.search.statusType = "'FA'";

  displayOB($scope.userID, $scope.search.statusType);

  function displayOB(userID, status) {
    cfpLoadingBar.start();
    adminFactory.getAppOB(userID, status).then(function(results) {
      $scope.obApps = results.data;
      console.log(results.data);
      cfpLoadingBar.complete();
    })
  }

  function displayDetails(userID) {
    adminFactory.getEmployeeList(userID)
      .then(function(results) {
        $scope.emp = results.data[0];
        $scope.crtname = $scope.emp.emp_fname + ' ' + $scope.emp.emp_lname;

      })
  }

  getReporting();

  function getReporting() {
    adminFactory.getReporting($scope.userID).then(function(results) {
      console.log(results.data[0]);
      $scope.approvers = results.data[0];
      $scope.approver = $scope.approvers[3].rid;
      console.log($scope.approver);

    })
  }

  $scope.filt = function(userID, status) {

    displayOB(userID, status);
  }

  employeeList($scope.rtable, $scope.rno, $scope.userID);

  function employeeList(table, rno, userID) {

    adminFactory.getMyEmployeeList(table, rno, userID).success(function(apps) {
      $scope.applications = apps;
      console.log(apps,"emplist");
    })
  };

  function empRecord(userID) {
    adminFactory.getEmpRecord(userID).success(function(results) {
      $scope.deptcode = results[0].dept_code;
      $scope.divcode = results[0].div_code;
      $scope.department = results[0].dept_des;
      console.log($scope.department);
    })
  }


  obSingleApp();

  function obSingleApp() {
    adminFactory.getDateToday().then(function(result) {

      date = result.data.replace('"', '');
      $scope.today = new Date(moment(date).format("YYYY-MM-DD"));

      if (authService.authentication.isAuth && authService.authentication.position == 'rnkNfile') {
        $scope.employees.push({
          name: $scope.userName,
          empcode: $scope.userID,
          fdate: $scope.fdate,
          ftime: $scope.currentHOur,
          tdate: $scope.tdate,
          ttime: $scope.currentHOur,
          destination: "",
          purpose: ""
        });
        $scope.empLength = $scope.employees.length;
        console.log($scope.today);
      }
    })
  }

  $scope.insert = function() {
    $scope.employees.push({
      name: $scope.userName,
      empcode: $scope.userID,
      fdate: $scope.fdate,
      ftime: $scope.currentHOur,
      tdate: $scope.tdate,
      ttime: $scope.currentHOur,
      destination: "",
      purpose: ""
    });
    $scope.empLength = $scope.employees.length;
  }

  $scope.addEmployee = function(app) {
    $scope.app = app;
    $scope.employees.push({
      name: $scope.app.emp_name,
      empcode: $scope.app.emp_code,
      fdate: $scope.fdate,
      ftime: $scope.currentHOur,
      tdate: $scope.tdate,
      ttime: $scope.currentHOur,
      destination: "",
      purpose: ""

    });
    $scope.empLength = $scope.employees.length;
  }



  $scope.removeEmployee = function(index) {
    $scope.employees.splice(index, 1);
    $scope.empLength = $scope.employees.length;
  }

  $scope.submitOB = function(cid, cname, cdate, department, deptcode, divcode, employees, status, approver) {
    cdate = moment(cdate).format('YYYY-MM-DD');
    console.log(cid, cname, cdate, department, deptcode, divcode, employees, status, approver);
    $allow = false;
    $noDays = "";
    console.log(employees);
    $emp2 = employees;
    $employeesLenght = employees.length - 1;

    while ($employeesLenght >= 0) {

      $start = moment(employees[$employeesLenght].fdate);
      $end = moment(employees[$employeesLenght].tdate);
      $emp2[$employeesLenght].fdate = moment(employees[$employeesLenght].fdate).format("YYYY-MM-DD");
      $emp2[$employeesLenght].tdate = moment(employees[$employeesLenght].tdate).format("YYYY-MM-DD");

      $destination = employees[$employeesLenght].destination;
      $purpose = employees[$employeesLenght].purpose;

      $noDays = $start.diff($scope.today, 'days') + 1;
      $diff2date = $end.diff($start, 'days') + 1;
      if (($noDays <= 0 || $diff2date <= 0) && authService.authentication.isAdmin == false) {
        $employeesLenght = 0;
        bootbox.alert("Invalid input date");
      } else if (!$destination || ($destination == "") || !$purpose || ($purpose == "")) {
        $employeesLenght = 0;
        bootbox.alert("Fill up the required fields");
      } else {
        $allow = true;
      }

      $employeesLenght--;
    }

    if ($allow == true) {
      $y = 0;
      while ($emp2.length > $y) {
        $emp2[$y].ftime = moment(employees[$y].ftime).format("HH:mm");
        $emp2[$y].ttime = moment(employees[$y].ttime).format("HH:mm");
        $y++;
      }
      console.log(cid, cname, cdate, department, deptcode, divcode, $emp2, status, approver);
      adminFactory.addOB(cid, cname, cdate, department, deptcode, divcode, employees, status, approver).then(function(response) {
        $scope.result = response;
        if (status == 'A') {
          msg = "You have successfully saved your OB application form!";
        } else {
          msg = "You have successfully submitted your OB application form!";
        }
        bootbox.dialog({
          message: msg,
          title: "HRIS+",
          buttons: {
            yes: {
              label: "Okay",
              className: "btn btn-primary btn-sm",
              callback: function() {
                $subject = "HRIS+ OB: Request for Approval";
                $link = "http://hris.aspacphils.com.ph/hris-plus-version-2.0/#/approvals/official-business";
                adminFactory.sendEmail($subject, cname, approver, '', $link).success(function(res) {
                  console.log(res);
                }).error(function() {
                  console.log("error");
                });
                $state.go("applications-OB");
                return true;
              }
            }
          }
        });
        console.log($scope.result);
      });
    }


  }

  $scope.showDetails = function(headID, cby, cid, cdate, hstatus, refno) {
    cdate = moment(cdate).format('YYYY-MM-DD');
    console.log(refno);
    adminFactory.dispOB(headID).then(function(results) {
      $scope.obdet = results.data;
      console.log($scope.obdet);

      $numOfEmp = $scope.obdet.length - 1;
      $disp = "";
      while ($numOfEmp != -1) {

        status = $scope.obdet[$numOfEmp].status;
        if (status == 'X') {
          status = 'Approved';
        } else if (status == 'FA') {
          status = 'For-Approval';
        } else if (status == 'D') {
          status = 'Disapproved';
        } else if (status == 'A') {
          status = 'Active';
        } else if (status == 'C') {
          status = 'Cancelled';
        }


        $crr = "<tr><td>" + $scope.obdet[$numOfEmp].empname + "</td><td>" + $scope.obdet[$numOfEmp].fdate + "</td><td>" + $scope.obdet[$numOfEmp].ftime + "</td><td>" + $scope.obdet[$numOfEmp].tdate + "</td><td>" + $scope.obdet[$numOfEmp].ttime + "</td><td>" + $scope.obdet[$numOfEmp].destination + "</td><td>" + $scope.obdet[$numOfEmp].purpose + "</td><td>" + status + "</td><td>" + $scope.obdet[$numOfEmp].remarks +
          "</td></tr>";
        $disp = $disp + $crr;
        $numOfEmp--;
      }

      if (hstatus == "A" || hstatus == "FA") {
        bootbox.dialog({
          size: "large",
          message: '<fieldset><div align="center"><h5><strong>Official Business</strong></h5></div>' +
            '<div class="col-xs-6 col-sm-6 col-md-6">Requested by <input type="text" class="form-control input-sm" value="' + cby + '" readonly/></div>' +
            '<div class="col-xs-6 col-sm-6 col-md-6">Date Created<input type="date" class="form-control input-sm" value="' + cdate + '" readonly/></div>' +
            '<div class="col-xs-12 col-sm-12 col-md-12"><br/></div>' +
            '<table class="table table-striped table-hover"><tr><td rowspan="2">Name</td><td colspan="2">From</td><td colspan="2">To</td><td rowspan="2">Destination</td><td rowspan="2">Purpose</td><td rowspan="2">Status</td><td rowspan="2">Remarks</td></tr>' +
            '<tr><td>Date</td><td>Time</td><td>Date</td><td>Time</td></tr>' + $disp + '</table>' +
            '</fieldset>',
          animate: true,
          title: "HRIS+",
          buttons: {
            // submit: {
            //   label: "Submit for Approval",
            //   className: "btn btn-primary",
            //   callback: function() {
            //     statusCode = 'FA';
            //     adminFactory.getDateToday().then(function(res) {
            //       startDate = moment($scope.obdet[0].fdate);
            //       endDate = moment(res.data);
            //       diff = endDate.diff(startDate, 'days')
            //       if (diff <= 0) {
            //         adminFactory.updateOB(headID, statusCode).then(function(results) {
            //           msg = "You have successfully submitted your OB application form!";
            //           CallBootBox(msg);
            //           displayOB($scope.userID);
            //         })
            //       } else {
            //         bootbox.hideAll();
            //         bootbox.alert("Your application can not be submitted because the OB date indicated has already passed.");
            //       }
            //     })

            //     return true;
            //   }
            // },
            cancel: {
              label: "Cancel Application",
              className: "btn btn-primary",
              callback: function() {
                statusCode = 'C';
                adminFactory.updateOB(headID, statusCode).then(function(results) {
                  msg = "You have succesfully cancelled your OB application form!";
                  CallBootBox(msg);
                  displayOB($scope.userID);
                })
                return true;
              }
            }
          }
        });
      } else if (hstatus == 'CL') {
        adminFactory.getOBseries(headID).then(function(results2) {

          $scope.appBy = results2.data[0]['ob_approved_by'];
          $scope.appDate = results2.data[0]['ob_approved_date'];
          $scope.appDept = results2.data[0]['ob_approved_dept'];

          console.log(results2);
          console.log("refno is  -> " + refno);

          bootbox.dialog({
            size: "large",
            message: '<fieldset><div align="center"><h5><strong>Official Business</strong></h5></div>' +
              '<div class="col-xs-6 col-sm-6 col-md-6">Requested by <input type="text" class="form-control input-sm" value="' + cby + '" readonly/></div>' +
              '<div class="col-xs-6 col-sm-6 col-md-6">Date Created<input type="date" class="form-control input-sm" value="' + cdate + '" readonly/></div>' +
              '<div class="col-xs-12 col-sm-12 col-md-12"><br/></div>' +
              '<table class="table table-striped table-hover"><tr><td rowspan="2">Name</td><td colspan="2">From</td><td colspan="2">To</td><td rowspan="2">Destination</td><td rowspan="2">Purpose</td><td rowspan="2">Status</td><td rowspan="2">Remarks</td></tr>' +
              '<tr><td>Date</td><td>Time</td><td>Date</td><td>Time</td></tr>' + $disp + '</table>' +
              '</fieldset>',
            animate: true,
            title: "HRIS+",
            buttons: {
              print: {
                label: "Print",
                className: "btn btn-primary",
                callback: function() {
                  newWin = window.open("");
                  newWin.document.write("<html><head><style>table, th, td {border: 1px solid black; border-collapse: collapse; font-size: 90%;} </style></head>" +
                    "<body><div align='center'><h4>OFFICIAL BUSINESS</h4></div><div align='right'>Reference Number: <u>" + refno + "</u></div><table style='width:100%'><thead><th>Employee Name</th><th colspan='2'>" +
                    "From</th><th colspan='2'>To</th><th>Destination</th><th>Purpose</th><th>Status</th><th>Remarks</th></thead><thead><th></th><th>Date</th>" +
                    "<th>Time</th><th>Date</th><th>Time</th><th></th><th></th><th></th><th></th></thead>" + $disp + "</table><br/>" +
                    "<div><hr/>Approved by: <br/><br/><br/>" + $scope.appBy + "<br/> " + $scope.appDept + "<br/> Date Approved: " + $scope.appDate + "</div></body></html>");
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
          size: "large",
          message: '<fieldset><div align="center"><h5><strong>Official Business</strong></h5></div>' +
            '<div class="col-xs-6 col-sm-6 col-md-6">Requested by <input type="text" class="form-control input-sm" value="' + cby + '" readonly/></div>' +
            '<div class="col-xs-6 col-sm-6 col-md-6">Date Applied<input type="date" class="form-control input-sm" value="' + cdate + '" readonly/></div>' +
            '<div class="col-xs-12 col-sm-12 col-md-12"><br/></div>' +
            '<table class="table table-striped table-hover"><tr><td rowspan="2">Name</td><td colspan="2">From</td><td colspan="2">To</td><td rowspan="2">Destination</td><td rowspan="2">Purpose</td><td rowspan="2">Status</td><td rowspan="2">Remarks</td></tr>' +
            '<tr><td>Date</td><td>Time</td><td>Date</td><td>Time</td></tr>' + $disp + '</table>' +
            '</fieldset>',
          animate: true,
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


});


///////////////////////////////OB APPROVAL////////////////////////////////////////////////////////////////

app.controller('obApprovalController', function($scope, $compile, $state, adminFactory, authService, cfpLoadingBar) {
  $scope.userID = authService.authentication.userAccount;
  $scope.userName = authService.authentication.userFName + " " + authService.authentication.userMName + " " + authService.authentication.userLName;
  $scope.holidays = [];
  $scope.today = "";
  $scope.rtable = authService.authentication.rtable;
  $scope.rno = authService.authentication.rno;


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
    $scope.search = [{
      statusType: "FA",
      value: "For-Approval"
    }, {
      statusType: "CL",
      value: "Closed"
    }];

    adminFactory.getDepartment($scope.rtable, $scope.rno).then(function(result) {
      var myDeprt = result.data;
      $scope.myDept = myDeprt.replace('"', '');
      console.log($scope.myDept);
    })

    $scope.search.statusType = 'FA';
    displayApprovals($scope.search.statusType, $scope.rtable, $scope.rno, $scope.userID);

    $plus = moment();
    $minus = moment();
    minus30 = moment($minus.subtract(30, "days")).format('YYYY-MM-DD');
    plus30 = moment($plus, "DD-MM-YYYY").add(30, 'days').format('YYYY-MM-DD');
    console.log(minus30);
    console.log(plus30);
    getAllHoliday(minus30, plus30);
    getDate();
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

  $scope.cancelApp = function(appid) {

    adminFactory.cancelOB(appid).then(function(results) {
      console.log(results);
    })
    displayApprovals($scope.search.statusType, $scope.rtable, $scope.rno, $scope.userID);

  }

  function getAllHoliday($from, $to) {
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

    // return false;

    $start = moment(date);
    $end = moment(today);
    $noDays = $start.diff($end, 'days');
    x = 0;
    currday = moment($start).format('DD.MM.YYYY');
    res = false;
    while ($noDays < 0) {
      currday = moment(currday, "DD-MM-YYYY").add('days', 1);
      /*if((moment(currday).format("dddd") != "Sunday")){
        if(!getIndexOfK($scope.holidays, moment(currday).format("YYYY-MM-DD"))){
          console.log(moment(currday).format("YYYY-MM-DD") + " - is not SATURDAY/SUNDAY OR HOLIDAY, so plus 1");
          x++;
        }
      }*/
      d = moment(currday).format("dddd");
      if ((d == "Saturday") || (d == "Sunday")) {

      } else {
        if (!getIndexOfK($scope.holidays, moment(currday).format("YYYY-MM-DD"))) {
          console.log(moment(currday).format("YYYY-MM-DD") + " - is not SATURDAY/SUNDAY OR HOLIDAY, so plus 1");
          x++;
        }
      }
      $noDays++;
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

  function displayApprovals(status, rtable, rno, userID) {
    cfpLoadingBar.start();
    adminFactory.getOBApprovals(status, rtable, rno, userID).then(function(results1) {
      $scope.ob_approvals = results1.data;
      console.log($scope.ob_approvals);
      cfpLoadingBar.complete();
    })
  }

  $scope.selection = [];

  $scope.toggleSelection = function toggleSelection(id) {
    var idx = $scope.selection.indexOf(id);
    if (idx > -1) {
      $scope.selection.splice(idx, 1);
    } else {
      $scope.selection.push(id);
    }
    console.log($scope.selection);
  };

  $scope.dispGrp = "";

  $scope.showGroup = function(ids) {
    $scope.ob_details = [];
    adminFactory.showOBGroup(ids).then(function(results) {
      $scope.ob_details = results.data;
      console.log(results.data);

      $scope.ot_details = results.data;
      var tplCrop = `<table class='table'>
                        <tr>
                          <th rowspan='2'>Name</th>
                          <th colspan='2'>From</th>
                          <th colspan='2'>To</th>
                          <th rowspan='2'>Destination</th>
                          <th rowspan='2'>Purpose</th>
                          <th rowspan='2'>Status</th>
                          <th rowspan='2'>Remarks</th>
                          <th></th>
                        </tr>
                        <tr>
                          <th>Date</th>
                          <th>Time</th>
                          <th>Date</th>
                          <th>Time</th>
                        </tr>
                        <tr ng-repeat='ob in ob_details'>
                          <td>{{ ob.ob_emp_name }}</td>
                          <td>{{ ob.ob_from_date }}</td>
                          <td>{{ ob.ob_from_time }}</td>
                          <td>{{ ob.ob_to_date }}</td>
                          <td>{{ ob.ob_to_time }}</td>
                          <td style="max-width: 150px; word-wrap: break-word;">{{ ob.ob_destination }}</td>
                          <td style="max-width: 120px; word-wrap: break-word;">{{ ob.ob_purpose }}</td>
                          <td>
                            <select class='form-control input-sm' ng-model="ob.ob_status" ng-disabled="ob.ob_auth_block == 'Y'">
                              <option value='FA'>For-Approval</option>
                              <option value='X'>Approve</option>
                              <option value='D'>Disapprove</option>
                            </select>
                          </td>
                          <td>
                            <input type='text' class='form-control input-sm' ng-model="ob.ob_remarks" ng-disabled="ob.ob_auth_block == 'Y'" />
                          </td>
                          <td>
                            <i class="fa fa-exclamation-triangle" style="color: red; cursor: pointer;" ng-show="ob.ob_auth_block == 'Y'" title="OB Approval is Blocked"></i>
                          </td>
                        </tr>`;
      var template = angular.element(tplCrop);
      var linkFn = $compile(template);
      var html = linkFn($scope);

      bootbox.dialog({
        message: html,
        title: "HRIS+",
        size: "large",
        buttons: {
          save: {
            label: "Proceed",
            className: "btn btn-primary",
            callback: function() {
              actOB($scope.ob_details, $scope.userID, $scope.userName, $scope.myDept);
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

    $scope.dispGrp = "";
  }

  function actOB(ob_details, userID, userName, dept) {
    console.log(ob_details, userID, userName, dept);
    $x = 0;
    $passedOB = [];
    $failedOB = [];
    while (ob_details.length > $x) {
      console.log($scope.today, ob_details[$x]);
      if (ob_details[$x].ob_status == 'X') {
        if (countDurationDay($scope.today, ob_details[$x].ob_crt_date, 1)) {
          $failedOB.push(ob_details[$x]);
        } else {
          $passedOB.push(ob_details[$x]);
        }
      } else if (ob_details[$x].ob_status == 'D') {
        $passedOB.push(ob_details[$x]);
      }
      $x++;
    }
    console.log($failedOB, $passedOB);
    adminFactory.actionOB($passedOB, $failedOB, userID, userName, dept).then(function(result) {
      console.log(result);
      if ($failedOB.length > 0) {
        $scope.failedOB = [];
        $scope.failedOB = $failedOB;

        var tplCrop = `<fieldset>
                        <div>
                          <h4><strong>HRIS+ OB Submission has been blocked!</strong></h4>
                          <div ng-repeat="fOB in failedOB">
                            OB Applicant: <strong>{{ fOB.ob_emp_name }}</strong><br/>
                            OB Date/Time: <strong>{{ fOB.ob_from_date }} {{ fOB.ob_from_time }} to {{ fOB.ob_to_date }} {{ fOB.ob_to_time }}</strong><br/>
                            OB Destination: <strong>{{ fOB.ob_destination }}</strong><br/>
                            OB Purpose: <strong>{{ fOB.ob_purpose }}</strong><br/>
                          </div>
                          <br/>
                          The OB approval by <strong>` + authService.authentication.userFName + ` ` + authService.authentication.userLName + `</strong> 
                          for the above item/s has exceeded one (1) working day and has been blocked. To unblock the authorization, send a request memo 
                          to your Division/ Department Head with an explanation why the authorization of the above OB exceeded 1 working day. <br/>
                        <div>
                      </fieldset>`;

        var template = angular.element(tplCrop);
        var linkFn = $compile(template);
        var html = linkFn($scope);

        bootbox.dialog({
          message: html
        });

      } else {
        bootbox.alert("Saved!");
      }
      displayApprovals("FA", $scope.rtable, $scope.rno, $scope.userID);
      $scope.selection = [];
    })

  }
  $scope.showDetailsHist = function(id, cby, cdate, status) {
    adminFactory.getOBDetailsHist(id).then(function(results) {
      $scope.ob_details = results.data;
      console.log($scope.ot_details);
      $testL = $scope.ob_details.length - 1;
      $numOfEmp = $scope.ob_details.length - 1;
      $x = $scope.ob_details.length - 1;
      $disp = "";
      $hdr = $scope.ob_details[0].ob_hdr_id;
      console.log($hdr);
      $obid = [];
      while ($numOfEmp != -1) {
        if ($scope.ob_details[$numOfEmp].ob_status == 'FA') {
          ob_status = "For-Approval";
        } else if ($scope.ob_details[$numOfEmp].ob_status == 'X') {
          ob_status = "Approved";
        } else if ($scope.ob_details[$numOfEmp].ob_status == 'D') {
          ob_status = "Disapproved";
        }
        $crr = "<tr><td>" + $scope.ob_details[$numOfEmp].ob_emp_name + "</td><td>" + $scope.ob_details[$numOfEmp].ob_from_date + "</td><td>" + $scope.ob_details[$numOfEmp].ob_from_time + "</td><td>" + $scope.ob_details[$numOfEmp].ob_to_date + "</td><td>" + $scope.ob_details[$numOfEmp].ob_to_time + "</td><td>" + $scope.ob_details[$numOfEmp].ob_destination + "</td><td>" + $scope.ob_details[$numOfEmp].ob_purpose + "</td><td>" + ob_status + "</td><td>" + $scope.ob_details[$numOfEmp].ob_remarks + "</td></tr>";
        $obid.push($scope.ob_details[$numOfEmp].ob_id);
        $disp = $disp + $crr;
        $numOfEmp--;
      }


      bootbox.dialog({
        animate: true,
        size: "large",
        message: '<fieldset><div align="center"><h5><strong>Official Business Closed Application</strong></h5></div>' +
          '<div class="col-xs-6 col-sm-6 col-md-6">Requested by <input type="text" class="form-control input-sm" value="' + cby + '" readonly/></div>' +
          '<div class="col-xs-6 col-sm-6 col-md-6">Date Applied<input type="date" class="form-control input-sm" value="' + cdate + '" readonly/></div>' +
          '<div class="col-xs-12 col-sm-12 col-md-12"><br/></div>' +
          '<table class="table"><tr><td rowspan="2">Name</td><td colspan="2">From</td><td colspan="2">To</td><td rowspan="2">Destination</td><td rowspan="2">Purpose</td><td rowspan="2">Status</td><td rowspan="2">Remarks</td></tr>' +
          '<tr><td>Date</td><td>Time</td><td>Date</td><td>Time</td></tr>' + $disp + '</table>' +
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
    })
  }

  $scope.showDetails = function(id, cby, cdate, status) {
    adminFactory.getOBDetails(id).then(function(results) {
      $scope.ob_details = results.data;

      if (status == 'FA') {

        var tplCrop = `<fieldset>
                      <div align="center">
                        <h5><strong>Official Business Request for Approval</strong></h5>
                      </div>
                      <div class="col-xs-6 col-sm-6 col-md-6">Requested by <input type="text" class="form-control input-sm" value="` + cby + `" readonly/></div>
                      <div class="col-xs-6 col-sm-6 col-md-6">Date Applied<input type="date" class="form-control input-sm" value="` + cdate + `" readonly/></div>
                      <div class="col-xs-12 col-sm-12 col-md-12"><br/></div>
                      <table class="table">
                        <tr>
                          <td rowspan="2">Name</td>
                          <td colspan="2">From</td>
                          <td colspan="2">To</td>
                          <td rowspan="2">Destination</td>
                          <td rowspan="2">Purpose</td>
                          <td rowspan="2">Status</td>
                          <td rowspan="2">Remarks</td>
                          <td></td>
                        </tr>
                        <tr>
                          <td>Date</td>
                          <td>Time</td>
                          <td>Date</td>
                          <td>Time</td>
                        </tr>
                        <tr ng-repeat="ob in ob_details">
                          <td>{{ ob.ob_emp_name }}</td>
                          <td>{{ ob.ob_from_date }}</td>
                          <td>{{ ob.ob_from_time }}</td>
                          <td>{{ ob.ob_to_date }}</td>
                          <td>{{ ob.ob_to_time }}</td>
                          <td style="max-width: 150px; word-wrap: break-word;">{{ ob.ob_destination }}</td>
                          <td style="max-width: 120px; word-wrap: break-word;">{{ ob.ob_purpose }}</td>
                          <td>
                            <select class="form-control input-sm" ng-model="ob.ob_status" ng-disabled="ob.ob_auth_block == 'Y'">
                              <option value='FA'>For-Approval</option>
                              <option value='X'>Approve</option>
                              <option value='D'>Disapprove</option>
                            </select>
                          </td>
                          <td>
                            <input type="text" class='form-control input-sm' ng-model="ob.ob_remarks" ng-disabled="ob.ob_auth_block == 'Y'" />
                          </td>
                          <td>
                            <i class="fa fa-exclamation-triangle" style="color: red; cursor: pointer;" ng-show="ob.ob_auth_block == 'Y'" title="OB Approval is Blocked"></i>
                          </td>
                        </tr>
                      </table>
                      </fieldset>`;

        var template = angular.element(tplCrop);
        var linkFn = $compile(template);
        var html = linkFn($scope);

        bootbox.dialog({
          animate: true,
          size: "large",
          message: html,
          title: "HRIS+",
          buttons: {
            save: {
              label: "Proceed",
              className: "btn btn-primary",
              callback: function() {
                actOB($scope.ob_details, $scope.userID, $scope.userName, $scope.myDept);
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
      } else {
        while ($numOfEmp != -1) {
          if ($scope.ot_details[$numOfEmp].ot_status == 'X') {
            status = 'APPROVED';
          } else if ($scope.ot_details[$numOfEmp].ot_status == 'D') {
            status = 'DISAPPROVED';
          } else if ($scope.ot_details[$numOfEmp].ot_status == 'FA') {
            status = 'FOR-APPROVAL';
          }

          $crr = "<tr><td>" + $scope.ot_details[$numOfEmp].ot_emp_name + "</td><td>" + $scope.ot_details[$numOfEmp].ot_fdate + "</td><td>" + $scope.ot_details[$numOfEmp].ot_ftime + "</td><td>" + $scope.ot_details[$numOfEmp].ot_tdate + "</td><td>" + $scope.ot_details[$numOfEmp].ot_ttime + "</td><td>" + $scope.ot_details[$numOfEmp].ot_purpose + "</td><td>" + status + "</td><td>" + $scope.ot_details[$numOfEmp].ot_remarks + "</td></tr>";
          $otid.push($scope.ot_details[$numOfEmp].ot_id);
          $disp = $disp + $crr;
          $numOfEmp--;
        }
        bootbox.dialog({
          animate: true,
          size: "large",
          message: '<fieldset><div align="center"><h5><strong>Over Time Request for Approval</strong></h5></div>' +
            '<div class="col-xs-6 col-sm-6 col-md-6">Requested by <input type="text" class="form-control input-sm" value="' + cby + '" readonly/></div>' +
            '<div class="col-xs-6 col-sm-6 col-md-6">Date Applied<input type="date" class="form-control input-sm" value="' + cdate + '" readonly/></div>' +
            '<div class="col-xs-12 col-sm-12 col-md-12"><br/></div>' +
            '<table class="table table-striped table-hover"><tr><td rowspan="2">Name</td><td colspan="2">From</td><td colspan="2">To</td><td rowspan="2">Purpose</td><td rowspan="2">Status</td><td rowspan="2">Remarks</td></tr>' +
            '<tr><td>Date</td><td>Time</td><td>Date</td><td>Time</td></tr>' + $disp + '</table>' +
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
  }


})