app.controller('cwsReports', function($scope, $state, adminFactory, authService, cfpLoadingBar) {
  $scope.userID = authService.authentication.userAccount;
  $scope.userName = authService.authentication.userFName + " " + authService.authentication.userMName + " " + authService.authentication.userLName;
  $scope.rtable = authService.authentication.rtable;
  $scope.rno = authService.authentication.rno;
  $today = moment().format("YYYY-MM-DD");

  $scope.from = new Date($today);
  $scope.to = new Date($today);

  init();

  function init() {
    cfpLoadingBar.start();
    var authData = [];
    authService.fillAuthData();
    authData = authService.authentication;
    /*if (authData.isAuth && ((authData.position != 'rnkNfile' && authData.isHr)) || authData.isPayroll) {
        //Allow 
    }else{
      bootbox.alert("You are not Authorized to access the page!", function() { return true; });
      $state.go('home'); 
    }*/
    console.log(authData);
    if (authData.isAuth && (authData.isHr || authData.isPayroll || authData.isAdmin)) {
      //Allow 
    } else {
      bootbox.alert("You are not Authorized to access the page!", function() {
        return true;
      });
      $state.go('home');
    }

    adminFactory.getDepartment($scope.rtable, $scope.rno).then(function(result) {
      var myDeprt = result.data;
      $scope.myDept = myDeprt.substring(1, myDeprt.length - 1);
      console.log($scope.myDept);
      cfpLoadingBar.complete();
    })
  }

  $scope.search = [{
    statusType: "X",
    value: "Approved"
  }, {
    statusType: "D",
    value: "Disapproved"
  }, {
    statusType: "FA",
    value: "For-Approval"
  }];

  $scope.sort = function(keyname) {
    console.log(keyname);
    $scope.sortKey = keyname; //set the sortKey to the param passed
    $scope.reverse = !$scope.reverse; //if true make it false and vice versa
  }


  $scope.search.statusType = 'X';
  getEmpRecord($scope.userID);

  function getEmpRecord(userID) {
    $scope.departments = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.department = '0';
    $scope.divisions = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.division = '0';
    $scope.sections = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.section = '0';
    adminFactory.getEmpRecord(userID).then(function(results) {
      $scope.empRecord = results.data[0];

    })

  }

  $scope.filt = function(id) {
    cfpLoadingBar.start();
    $scope.departments = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.department = '0';
    $scope.divisions = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.division = '0';
    $scope.sections = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.section = '0';
    adminFactory.departmentList(id).then(function(result) {
      $dept = result.data;
      $deptLenght = result.data.length - 1;
      console.log($deptLenght);
      while ($deptLenght >= 0) {
        $scope.departments.push({
          'id': $dept[$deptLenght].id,
          'd_name': $dept[$deptLenght].d_name
        });
        $deptLenght--;
      }
      cfpLoadingBar.complete();
    })
  }

  $scope.filt2 = function(id) {
    cfpLoadingBar.start();
    $scope.divisions = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.division = '0';
    $scope.sections = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.section = '0';
    adminFactory.divisionList(id).then(function(result) {
      $div = result.data;
      $divLenght = result.data.length - 1;
      console.log($div);

      while ($divLenght >= 0) {
        $scope.divisions.push({
          'id': $div[$divLenght].id,
          'd_name': $div[$divLenght].di_name
        });
        $divLenght--;
      }
      cfpLoadingBar.complete();
    })
  }

  $scope.filt3 = function(id) {
    cfpLoadingBar.start();
    $scope.sections = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.section = '0';
    adminFactory.sectionList(id).then(function(result) {
      $sec = result.data;
      $secLenght = result.data.length - 1;
      console.log($sec);

      while ($secLenght >= 0) {
        $scope.sections.push({
          'id': $sec[$secLenght].id,
          'd_name': $sec[$secLenght].sect_name
        });
        $secLenght--;
      }
      cfpLoadingBar.complete();
    })
  }
  companyList();

  function companyList() {

    $scope.companies = [{
      'id': '0',
      'comp_name': 'All'
    }];
    $scope.company = '0';
    adminFactory.companyList().then(function(results) {
      $comp = results.data;
      $companyLenght = results.data.length - 1;
      while ($companyLenght >= 0) {
        $scope.companies.push({
          'id': $comp[$companyLenght].id,
          'comp_name': $comp[$companyLenght].comp_name
        });
        $companyLenght--;
      }
      console.log($scope.companies);
    })
  }
  $scope.isHaveData = 0;
  $scope.retrieve = function(from, to, status, sect, div, dept, comp) {
    cfpLoadingBar.start();
    $scope.sfrom = from;
    $scope.sto = to;
    $scope.sdept = dept;
    $scope.sstatus = status;
    $scope.scomp = comp;

    console.log(dept);
    adminFactory.cwsReports(from, to, status, sect, div, dept, comp).then(function(results) {
      $scope.cwsSummary = results.data;
      $scope.isHaveData = $scope.cwsSummary.length;
      console.log($scope.isHaveData);
      cfpLoadingBar.complete();
    })

  }

  $scope.printCWSReports = function(cwsSummary) {
    if ($scope.sstatus == 'X') {
      $status = "Approved";
    } else if ($scope.sstatus == 'D') {
      $status = "Disapproved";
    } else {
      $status = "For-Approval";
    }
    $thisComp = false;
    $cmpLenght = $scope.companies.length - 1;
    while ($thisComp != true) {
      if ($scope.companies[$cmpLenght].id == $scope.scomp) {
        $comp = $scope.companies[$cmpLenght].comp_name;
        $thisComp = true;
      }
      $cmpLenght--;
    }

    $thisDept = false;
    $deptLenght = $scope.departments.length - 1;
    while ($thisDept != true) {
      if ($scope.departments[$deptLenght].id == $scope.sdept) {
        $dept = $scope.departments[$deptLenght].d_name;
        console.log($dept);
        $thisDept = true;
      }
      $deptLenght--;
    }

    $dateRange = $scope.sfrom + " to " + $scope.sto;
    $resultsLenght = cwsSummary.length;
    $cwsSummaryLenght = cwsSummary.length - 1;

    console.log($cwsSummaryLenght);
    $cwsList = "";
    x = 0;
    while ($cwsSummaryLenght >= x) {
      $cwsList = $cwsList + "<tr><td>" + cwsSummary[x].cws_crt_date + "</td><td>" + cwsSummary[x].cws_crt_id + "</td><td>" + cwsSummary[x].cws_crt_name + "</td><td>" + cwsSummary[x].cws_eff_from + "</td><td>" + cwsSummary[x].cws_eff_to + "</td><td>" + cwsSummary[x].cws_reason + "</td><td>" + cwsSummary[x].cws_remarks + "</td></tr>";
      x++;
    }
    newWin = window.open("");
    newWin.document.write("<html><head><style>table, th, td {border-collapse: collapse; font-size:80%;} div { font-size:80%;}</style></head>" +
      "<body><div align='center'><h4>CHANGE OF WORK SCHEDULE SUMMARY</h4></div><br/><table><tr><td>Date Range </td><td>:</td><td>" + $dateRange + "</td></tr><tr><td>Company </td><td>:</td><td>" + $comp + "</td></tr><tr><td>Department </td><td>:</td><td>" + $dept + "</td></tr><tr><td>Status </td><td>:</td><td>" + $status + "</td></tr><tr><td>Total Results </td><td>:</td><td>" + $resultsLenght + "</td></tr></table><br/><table style='width:100%' border='1'><thead><th width='8%'>Date Applied</th><th width='2%'>" +
      "ID Number</th><th width='15%'>Name</th><th width='8%'>Date from</th><th width='8%'>Date to</th><th width='39%'>Reason</th><th width='20%'>Remarks</th></thead>" +
      $cwsList + "</table><br/>" +
      "</body></html>");
    newWin.print();
    newWin.close();
  }

  $scope.showDetails = function(id, refno, stat) {
    cfpLoadingBar.start();
    adminFactory.getCWSDetail(id).then(function(results) {
      console.log(results.data[0].details);
      cfpLoadingBar.complete();
      x = 0;
      listCwsDet = "";
      if (stat == 'X') {
        status = "Approved";
      } else if (stat == 'D') {
        status = "Disapproved";
      } else {
        status = "For-Approval";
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
      /*        adminFactory.getCWSseries(refno).then(function(results2){

                $scope.appBy = results2.data[0]['cws_approved_by'];
                $scope.appDate = results2.data[0]['cws_approved_date'];
                $scope.appDept = results2.data[0]['cws_approved_dept'];
                console.log($scope.appBy);
                  */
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
          "</fieldset>",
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

      //})


    })
  }
})

app.controller('leaveReports', function($scope, $state, adminFactory, authService, cfpLoadingBar) {
  $scope.userID = authService.authentication.userAccount;
  $scope.userName = authService.authentication.userFName + " " + authService.authentication.userMName + " " + authService.authentication.userLName;
  $scope.rtable = authService.authentication.rtable;
  $scope.rno = authService.authentication.rno;
  $today = moment().format("YYYY-MM-DD");

  $scope.from = $today;
  $scope.to = $today;

  init();

  function init() {
    cfpLoadingBar.start();
    var authData = [];
    authService.fillAuthData();
    authData = authService.authentication;
    /*if (authData.isAuth && ((authData.position != 'rnkNfile' && authData.isHr)) || authData.isPayroll) {
        //Allow 
    }else{
      bootbox.alert("You are not Authorized to access the page!", function() { return true; });
      $state.go('home'); 
    }*/
    if (authData.isAuth && (authData.isHr || authData.isPayroll || authData.isAdmin)) {
      //Allow 
    } else {
      bootbox.alert("You are not Authorized to access the page!", function() {
        return true;
      });
      $state.go('home');
    }

    adminFactory.getDepartment($scope.rtable, $scope.rno).then(function(result) {
      var myDeprt = result.data;
      $scope.myDept = myDeprt.substring(1, myDeprt.length - 1);
      console.log($scope.myDept);
      cfpLoadingBar.complete();
    })
  }

  $scope.search = [{
    statusType: "X",
    value: "Approved"
  }, {
    statusType: "D",
    value: "Disapproved"
  }, {
    statusType: "FA",
    value: "For-Approval"
  }];

  $scope.search.statusType = 'X';

  companyList();

  function companyList() {

    $scope.companies = [{
      'id': '0',
      'comp_name': 'All'
    }];
    $scope.company = '0';
    adminFactory.companyList().then(function(results) {
      $comp = results.data;
      $companyLenght = results.data.length - 1;
      while ($companyLenght >= 0) {
        $scope.companies.push({
          'id': $comp[$companyLenght].id,
          'comp_name': $comp[$companyLenght].comp_name
        });
        $companyLenght--;
      }
      console.log($scope.companies);
    })
  }

  getEmpRecord($scope.userID);

  function getEmpRecord(userID) {

    $scope.departments = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.department = '0';
    $scope.divisions = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.division = '0';
    $scope.sections = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.section = '0';
    adminFactory.getEmpRecord(userID).then(function(results) {
      $scope.empRecord = results.data[0];
    })

  }

  $scope.filt = function(id) {
    cfpLoadingBar.start();
    $scope.departments = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.department = '0';
    $scope.divisions = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.division = '0';
    $scope.sections = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.section = '0';
    adminFactory.departmentList(id).then(function(result) {
      $dept = result.data;
      $deptLenght = result.data.length - 1;
      console.log($deptLenght);
      while ($deptLenght >= 0) {
        $scope.departments.push({
          'id': $dept[$deptLenght].id,
          'd_name': $dept[$deptLenght].d_name
        });
        $deptLenght--;
      }
      cfpLoadingBar.complete();
    })
  }

  $scope.filt2 = function(id) {
    cfpLoadingBar.start();
    $scope.divisions = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.division = '0';
    $scope.sections = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.section = '0';
    adminFactory.divisionList(id).then(function(result) {
      $div = result.data;
      $divLenght = result.data.length - 1;
      console.log($div);

      while ($divLenght >= 0) {
        $scope.divisions.push({
          'id': $div[$divLenght].id,
          'd_name': $div[$divLenght].di_name
        });
        $divLenght--;
      }
      cfpLoadingBar.complete();
    })
  }

  $scope.filt3 = function(id) {
    cfpLoadingBar.start();
    $scope.sections = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.section = '0';
    adminFactory.sectionList(id).then(function(result) {
      $sec = result.data;
      $secLenght = result.data.length - 1;
      console.log($sec);

      while ($secLenght >= 0) {
        $scope.sections.push({
          'id': $sec[$secLenght].id,
          'd_name': $sec[$secLenght].sect_name
        });
        $secLenght--;
      }
      cfpLoadingBar.complete();
    })
  }

  $scope.isHaveData = 0;
  $scope.retrieve = function(from, to, status, sect, div, dept, comp) {
    cfpLoadingBar.start();
    $scope.sfrom = from;
    $scope.sto = to;
    $scope.sdept = dept;
    $scope.sstatus = status;
    $scope.scomp = comp;

    console.log(dept);
    adminFactory.leaveReports(from, to, status, sect, div, dept, comp).then(function(results) {
      $scope.leaveSummary = results.data;
      $scope.isHaveData = $scope.leaveSummary.length;
      console.log($scope.leaveSummary);
      cfpLoadingBar.complete();
    })

  }

  $scope.printLeaveReports = function(leaveSummary) {
    console.log(leaveSummary);

    if ($scope.sstatus == 'X') {
      $status = "Approved";
    } else if ($scope.sstatus == 'D') {
      $status = "Disapproved";
    } else {
      $status = "For-Approval";
    }

    $thisComp = false;
    $cmpLenght = $scope.companies.length - 1;
    while ($thisComp != true) {
      if ($scope.companies[$cmpLenght].id == $scope.scomp) {
        $comp = $scope.companies[$cmpLenght].comp_name;
        $thisComp = true;
      }
      $cmpLenght--;
    }

    $thisDept = false;
    $deptLenght = $scope.departments.length - 1;
    while ($thisDept != true) {
      if ($scope.departments[$deptLenght].id == $scope.sdept) {
        $dept = $scope.departments[$deptLenght].d_name;
        console.log($dept);
        $thisDept = true;
      }
      $deptLenght--;
    }

    $dateRange = $scope.sfrom + " to " + $scope.sto;
    $resultsLenght = leaveSummary.length;
    $leaveSummaryLenght = leaveSummary.length - 1;

    console.log($leaveSummaryLenght);
    $leaveList = "";
    x = 0;
    while ($leaveSummaryLenght >= x) {
      $leaveList = $leaveList + "<tr><td>" + leaveSummary[x].lv_crt_date + "</td><td>" + leaveSummary[x].lv_emp_code + "</td><td>" + leaveSummary[x].lv_emp_name + "</td><td>" + leaveSummary[x].leave_description + "</td><td>" + leaveSummary[x].lv_fdate + "</td><td>" + leaveSummary[x].lv_tdate + "</td><td>" + leaveSummary[x].lv_days + "</td><td>" + leaveSummary[x].lv_reason + "</td><td>" + leaveSummary[x].lv_remarks + "</td><td>" + leaveSummary[x].approved_date_time + "</td></tr>";
      x++;
    }
    newWin = window.open("");
    newWin.document.write("<html><head><style>table, th, td {border-collapse: collapse; font-size:80%;} div { font-size:80%;}</style></head>" +
      "<body><div align='center'><h4>LEAVE OF ABSENCE SUMMARY</h4></div><br/><table><tr><td>Date Range </td><td>:</td><td>" + $dateRange + "</td></tr><tr><td>Company </td><td>:</td><td>" + $comp + "</td></tr><tr><td>Department </td><td>:</td><td>" + $dept + "</td></tr><tr><td>Status </td><td>:</td><td>" + $status + "</td></tr><tr><td>Total Results </td><td>:</td><td>" + $resultsLenght + "</td></tr></table><br/><table style='width:100%' border='1'><thead><th width='8%'>Date Applied</th><th width='2%'>" +
      "ID Number</th><th width='15%'>Name</th><th>Leave Type</th><th width='8%'>Date from</th><th width='8%'>Date to</th><th>No. of Days</th><th width='29%'>Reason</th><th width='15%'>Remarks</th><th width='15%'>Date Approved</th></thead>" +
      $leaveList + "</table><br/>" +
      "</body></html>");
    newWin.print();
    newWin.close();
  }


  $scope.showDetails = function(hdrID, refno) {
    adminFactory.getLeaveApplicationDetails(hdrID).then(function(results) {
      $scope.leave_det = results.data[0];
      adminFactory.getLeaveDaysBrkdwn(hdrID).then(function(results) {
        $scope.leaveDaysBrkdwn = results.data;
        brkLnght = $scope.leaveDaysBrkdwn.length - 1;
        $scope.lvBrkdwn = "";
        while (brkLnght >= 0) {
          if ($scope.leaveDaysBrkdwn[brkLnght].lv_day == 'Saturday' || $scope.leaveDaysBrkdwn[brkLnght].lv_day == 'Sunday') {
            labelColor = "text-success";
          } else {
            labelColor = "text-primary";
          }
          if ($scope.leaveDaysBrkdwn[brkLnght].lv_count == 1) {
            lvCount = "Whole Day";
          } else if ($scope.leaveDaysBrkdwn[brkLnght].lv_count == 0.5) {
            lvCount = "Half Day";
          } else {
            lvCount = "Not Applicable";
          }

          if ($scope.leaveDaysBrkdwn[brkLnght].lv_status == 'X') {
            $stat = "Approved";
          } else if ($scope.leaveDaysBrkdwn[brkLnght].lv_status == 'D') {
            $stat = "Disapproved";
          } else {
            $stat = "For Approval";
          }

          $scope.lvBrkdwn = "<tr><td>" + $scope.leaveDaysBrkdwn[brkLnght].lv_date + "</td><td><span class='" + labelColor + "'>" + $scope.leaveDaysBrkdwn[brkLnght].lv_day + " </span></td><td>" + lvCount + "</td><td>" + $scope.leaveDaysBrkdwn[brkLnght].lv_pay + "</td><td>" + $stat + "</td></tr>" + $scope.lvBrkdwn;

          brkLnght--;
        }


        /*
                adminFactory.getLOAseries(refno).then(function(results2){
                    console.log(refno);
                    $scope.appBy = results2.data[0]['loa_approved_by'];
                    $scope.appDate = results2.data[0]['loa_approved_date'];
                    $scope.appDept = results2.data[0]['loa_approved_dept'];
                    console.log($scope.appBy);*/


        bootbox.dialog({
          message: '<fieldset><div align="center"><h5><strong>Leave of Absence Application</strong></h5></div>' +
            '<div class="col-xs-4 col-sm-2 col-md-2">ID<input type="text" class="form-control input-sm" value=' + $scope.leave_det.lv_emp_code + ' readonly/> </div>' +
            '<div class="col-xs-4 col-sm-2 col-md-4">Name<input type="text" class="form-control input-sm" value="' + $scope.leave_det.lv_emp_name + '" readonly/> </div>' +
            '<div class="col-xs-4 col-sm-2 col-md-6">Date<input type="text" class="form-control input-sm" value="' + $scope.leave_det.lv_crt_date + '" readonly/> </div>' +
            '<div class="col-xs-4 col-sm-2 col-md-6">Division<input type="text" class="form-control input-sm" value="' + $scope.leave_det.lv_emp_div + '"readonly/> </div>' +
            '<div class="col-xs-4 col-sm-2 col-md-6">Status<input type="text" class="form-control input-sm" value="' + $stat + '" readonly/> </div>' +
            '<div class="col-xs-4 col-sm-2 col-md-6">Leave Type<input type="text" class="form-control input-sm" value="' + $scope.leave_det.lv_type + '" readonly/> </div>' +
            '<div class="col-xs-4 col-sm-2 col-md-12"></div><div class="col-xs-12 col-sm-12 col-md-5">Date From<input type="text" class="form-control input-sm" id="dateFrom" value="' + $scope.leave_det.lv_fdate + '" readonly></div>' +
            '<div class="col-xs-12 col-sm-12 col-md-5">Date To<input type="text" class="form-control input-sm" id="dateTo" value="' + $scope.leave_det.lv_tdate + '" readonly></div><div class="col-xs-12 col-sm-12 col-md-2">Days<input type="text" class="form-control input-sm" id="days" value="' + $scope.leave_det.lv_days + '" readonly/></div></div>' +
            '<div class="col-xs-12 col-sm-12 col-md-12">Reason/s<textarea class="form-control input-sm" rows="2" id="reason" readonly>' + $scope.leave_det.lv_reason + '</textarea></div>' +
            '<div class="col-xs-12 col-sm-12 col-md-12">Remarks/s<textarea class="form-control input-sm" rows="2" readonly>' + $scope.leave_det.lv_remarks + '</textarea></div>' +
            '<div class="col-xs-12 col-sm-12 col-md-12"><h4>Leave Days Breakdown</h4><div style="width: 100%; height: 20%; overflow-y: scroll;"><table class="table table-striped table-hover">' +
            '<thead><th>Date</th><th>Day</th><th>Leave Type </th><th>With Pay </th></thead>' + $scope.lvBrkdwn + '</table></div></div>' +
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
        // })
      })
    })
  }



})

app.controller('suspensionReports', function($scope, $state, adminFactory, authService, cfpLoadingBar) {
  $scope.userID = authService.authentication.userAccount;
  $scope.userName = authService.authentication.userFName + " " + authService.authentication.userMName + " " + authService.authentication.userLName;
  $scope.rtable = authService.authentication.rtable;
  $scope.rno = authService.authentication.rno;
  $today = moment().format("YYYY-MM-DD");

  $scope.from = $today;
  $scope.to = $today;

  init();

  function init() {
    cfpLoadingBar.start();
    var authData = [];
    authService.fillAuthData();
    authData = authService.authentication;
    /*if (authData.isAuth && ((authData.position != 'rnkNfile' && authData.isHr)) || authData.isPayroll) {
        //Allow 
    }else{
      bootbox.alert("You are not Authorized to access the page!", function() { return true; });
      $state.go('home'); 
    }*/
    if (authData.isAuth && (authData.isHr || authData.isPayroll || authData.isAdmin)) {
      //Allow 
    } else {
      bootbox.alert("You are not Authorized to access the page!", function() {
        return true;
      });
      $state.go('home');
    }

    adminFactory.getDepartment($scope.rtable, $scope.rno).then(function(result) {
      var myDeprt = result.data;
      $scope.myDept = myDeprt.substring(1, myDeprt.length - 1);
      console.log($scope.myDept);
      cfpLoadingBar.complete();
    })
  }

  $scope.search = [{
    statusType: "X",
    value: "Approved"
  }, {
    statusType: "D",
    value: "Disapproved"
  }, {
    statusType: "FA",
    value: "For-Approval"
  }];

  $scope.search.statusType = 'X';

  companyList();

  function companyList() {

    $scope.companies = [{
      'id': '0',
      'comp_name': 'All'
    }];
    $scope.company = '0';
    adminFactory.companyList().then(function(results) {
      $comp = results.data;
      $companyLenght = results.data.length - 1;
      while ($companyLenght >= 0) {
        $scope.companies.push({
          'id': $comp[$companyLenght].id,
          'comp_name': $comp[$companyLenght].comp_name
        });
        $companyLenght--;
      }
      console.log($scope.companies);
    })
  }

  getEmpRecord($scope.userID);

  function getEmpRecord(userID) {

    $scope.departments = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.department = '0';
    $scope.divisions = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.division = '0';
    $scope.sections = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.section = '0';
    adminFactory.getEmpRecord(userID).then(function(results) {
      $scope.empRecord = results.data[0];
    })

  }

  $scope.filt = function(id) {
    cfpLoadingBar.start();
    $scope.departments = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.department = '0';
    $scope.divisions = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.division = '0';
    $scope.sections = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.section = '0';
    adminFactory.departmentList(id).then(function(result) {
      $dept = result.data;
      $deptLenght = result.data.length - 1;
      console.log($deptLenght);
      while ($deptLenght >= 0) {
        $scope.departments.push({
          'id': $dept[$deptLenght].id,
          'd_name': $dept[$deptLenght].d_name
        });
        $deptLenght--;
      }
      cfpLoadingBar.complete();
    })
  }

  $scope.filt2 = function(id) {
    cfpLoadingBar.start();
    $scope.divisions = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.division = '0';
    $scope.sections = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.section = '0';
    adminFactory.divisionList(id).then(function(result) {
      $div = result.data;
      $divLenght = result.data.length - 1;
      console.log($div);

      while ($divLenght >= 0) {
        $scope.divisions.push({
          'id': $div[$divLenght].id,
          'd_name': $div[$divLenght].di_name
        });
        $divLenght--;
      }
      cfpLoadingBar.complete();
    })
  }

  $scope.filt3 = function(id) {
    cfpLoadingBar.start();
    $scope.sections = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.section = '0';
    adminFactory.sectionList(id).then(function(result) {
      $sec = result.data;
      $secLenght = result.data.length - 1;
      console.log($sec);

      while ($secLenght >= 0) {
        $scope.sections.push({
          'id': $sec[$secLenght].id,
          'd_name': $sec[$secLenght].sect_name
        });
        $secLenght--;
      }
      cfpLoadingBar.complete();
    })
  }

  $scope.isHaveData = 0;
  $scope.retrieve = function(from, to, status, sect, div, dept, comp) {
    cfpLoadingBar.start();
    $scope.sfrom = from;
    $scope.sto = to;
    $scope.sdept = dept;
    $scope.sstatus = status;
    $scope.scomp = comp;

    console.log(dept);
    adminFactory.suspensionReports(from, to, status, sect, div, dept, comp).then(function(results) {
      $scope.suspensionSummary = results.data;
      $scope.isHaveData = $scope.suspensionSummary.length;
      console.log($scope.suspensionSummary);
      cfpLoadingBar.complete();
    })

  }

  $scope.printSuspensionReports = function(suspensionSummary) {
    console.log(suspensionSummary);

    if ($scope.sstatus == 'X') {
      $status = "Approved";
    } else if ($scope.sstatus == 'D') {
      $status = "Disapproved";
    } else {
      $status = "For-Approval";
    }

    $thisComp = false;
    $cmpLenght = $scope.companies.length - 1;
    while ($thisComp != true) {
      if ($scope.companies[$cmpLenght].id == $scope.scomp) {
        $comp = $scope.companies[$cmpLenght].comp_name;
        $thisComp = true;
      }
      $cmpLenght--;
    }

    $thisDept = false;
    $deptLenght = $scope.departments.length - 1;
    while ($thisDept != true) {
      if ($scope.departments[$deptLenght].id == $scope.sdept) {
        $dept = $scope.departments[$deptLenght].d_name;
        console.log($dept);
        $thisDept = true;
      }
      $deptLenght--;
    }

    $dateRange = $scope.sfrom + " to " + $scope.sto;
    $resultsLenght = suspensionSummary.length;
    $suspensionSummaryLenght = suspensionSummary.length - 1;

    console.log($suspensionSummaryLenght);
    $leaveList = "";
    x = 0;
    while ($suspensionSummaryLenght >= x) {
      $leaveList = $leaveList + "<tr><td>" + suspensionSummary[x].ss_crt_date + "</td><td>" + suspensionSummary[x].ss_emp_code + "</td><td>" + suspensionSummary[x].ss_emp_name + "</td><td>" + suspensionSummary[x].suspension_description + "</td><td>" + suspensionSummary[x].ss_fdate + "</td><td>" + suspensionSummary[x].ss_tdate + "</td><td>" + suspensionSummary[x].ss_days + "</td><td>" + suspensionSummary[x].ss_reason + "</td><td>" + suspensionSummary[x].ss_remarks + "</td><td>" + suspensionSummary[x].approved_date_time + "</td></tr>";
      x++;
    }
    newWin = window.open("");
    newWin.document.write("<html><head><style>table, th, td {border-collapse: collapse; font-size:80%;} div { font-size:80%;}</style></head>" +
      "<body><div align='center'><h4>SUSPENSION SUMMARY</h4></div><br/><table><tr><td>Date Range </td><td>:</td><td>" + $dateRange + "</td></tr><tr><td>Company </td><td>:</td><td>" + $comp + "</td></tr><tr><td>Department </td><td>:</td><td>" + $dept + "</td></tr><tr><td>Status </td><td>:</td><td>" + $status + "</td></tr><tr><td>Total Results </td><td>:</td><td>" + $resultsLenght + "</td></tr></table><br/><table style='width:100%' border='1'><thead><th width='8%'>Date Applied</th><th width='2%'>" +
      "ID Number</th><th width='15%'>Name</th><th>Leave Type</th><th width='8%'>Date from</th><th width='8%'>Date to</th><th>No. of Days</th><th width='29%'>Reason</th><th width='15%'>Remarks</th><th width='15%'>Date Approved</th></thead>" +
      $leaveList + "</table><br/>" +
      "</body></html>");
    newWin.print();
    newWin.close();
  }


 $scope.showDetails = function(hdrID, refno) {
    adminFactory.getSuspensionApplicationDetails(hdrID).then(function(results) {
      $scope.sus_det = results.data[0];
      adminFactory.getSuspensionDaysBrkdwn(hdrID).then(function(results) {
        $scope.suspensionDaysBrkdwn = results.data;
        console.log($scope.suspensionDaysBrkdwn);
        brkLnght = $scope.suspensionDaysBrkdwn.length - 1;
        $scope.lvBrkdwn = "";
        while (brkLnght >= 0) {
          if ($scope.suspensionDaysBrkdwn[brkLnght].ss_day == 'Saturday' || $scope.suspensionDaysBrkdwn[brkLnght].ss_day == 'Sunday') {
            labelColor = "text-success";
          } else {
            labelColor = "text-primary";
          }
          if ($scope.suspensionDaysBrkdwn[brkLnght].ss_count == 1) {
            lvCount = "Whole Day";
          } else if ($scope.suspensionDaysBrkdwn[brkLnght].ss_count == 0.5) {
            lvCount = "Half Day";
          } else {
            lvCount = "Not Applicable";
          }

          if ($scope.suspensionDaysBrkdwn[brkLnght].ss_status == 'FA') {
            $stat = "For Approval";
          } else if ($scope.suspensionDaysBrkdwn[brkLnght].ss_status == 'D') {
            $stat = "Disapproved";
          } else {
            $stat = "Approved";
          }

          $scope.lvBrkdwn = "<tr><td>" + $scope.suspensionDaysBrkdwn[brkLnght].ss_date + "</td><td><span class='" + labelColor + "'>" + $scope.suspensionDaysBrkdwn[brkLnght].ss_day + " </span></td><td>" + lvCount + "</td><td>" + $scope.suspensionDaysBrkdwn[brkLnght].ss_pay + "</td><td>" + $stat + "</td></tr>" + $scope.lvBrkdwn;

          brkLnght--;
        }
     
        bootbox.dialog({
          message: '<fieldset><div align="center"><h5><strong>Suspension Application</strong></h5></div>' +
            '<div class="col-xs-4 col-sm-2 col-md-2">ID<input type="text" class="form-control input-sm" value=' + $scope.sus_det.ss_emp_code + ' readonly/> </div>' +
            '<div class="col-xs-4 col-sm-2 col-md-4">Name<input type="text" class="form-control input-sm" value="' + $scope.sus_det.ss_emp_name + '" readonly/> </div>' +
            '<div class="col-xs-4 col-sm-2 col-md-6">Date<input type="text" class="form-control input-sm" value="' + $scope.sus_det.ss_crt_date + '" readonly/> </div>' +
            '<div class="col-xs-4 col-sm-2 col-md-6">Division<input type="text" class="form-control input-sm" value="' + $scope.sus_det.ss_emp_div + '"readonly/> </div>' +
            '<div class="col-xs-4 col-sm-2 col-md-6">Status<input type="text" class="form-control input-sm" value="' + $stat + '" readonly/> </div>' +
            '<div class="col-xs-4 col-sm-2 col-md-6">Leave Type<input type="text" class="form-control input-sm" value="' + $scope.sus_det.ss_type + '" readonly/> </div>' +
            '<div class="col-xs-4 col-sm-2 col-md-12"></div><div class="col-xs-12 col-sm-12 col-md-5">Date From<input type="text" class="form-control input-sm" id="dateFrom" value="' + $scope.sus_det.ss_fdate + '" readonly></div>' +
            '<div class="col-xs-12 col-sm-12 col-md-5">Date To<input type="text" class="form-control input-sm" id="dateTo" value="' + $scope.sus_det.ss_tdate + '" readonly></div><div class="col-xs-12 col-sm-12 col-md-2">Days<input type="text" class="form-control input-sm" id="days" value="' + $scope.sus_det.ss_days + '" readonly/></div></div>' +
            '<div class="col-xs-12 col-sm-12 col-md-12">Reason/s<textarea class="form-control input-sm" rows="2" id="reason" readonly>' + $scope.sus_det.ss_reason + '</textarea></div>' +
            '<div class="col-xs-12 col-sm-12 col-md-12">Remarks/s<textarea class="form-control input-sm" rows="2" readonly>' + $scope.sus_det.ss_remarks + '</textarea></div>' +
            '<div class="col-xs-12 col-sm-12 col-md-12"><h4>Suspension Days Breakdown</h4><div style="width: 100%; height: 20%; overflow-y: scroll;"><table class="table table-striped table-hover">' +
            '<thead><th>Date</th><th>Day</th><th>Leave Type </th><th>With Pay </th></thead>' + $scope.lvBrkdwn + '</table></div></div>' +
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
        // })
      })
    })
  }

})


app.controller('obReports', function($scope, $state, adminFactory, authService, cfpLoadingBar) {
  $scope.userID = authService.authentication.userAccount;
  $scope.userName = authService.authentication.userFName + " " + authService.authentication.userMName + " " + authService.authentication.userLName;
  $scope.rtable = authService.authentication.rtable;
  $scope.rno = authService.authentication.rno;
  $today = moment().format("YYYY-MM-DD");

  $scope.from = $today;
  $scope.to = $today;

  init();

  function init() {
    cfpLoadingBar.start();
    var authData = [];
    authService.fillAuthData();
    authData = authService.authentication;
    /*if (authData.isAuth && ((authData.position != 'rnkNfile' && authData.isHr)) || authData.isPayroll) {
        //Allow 
    }else{
      bootbox.alert("You are not Authorized to access the page!", function() { return true; });
      $state.go('home'); 
    }*/
    if (authData.isAuth && (authData.isHr || authData.isPayroll || authData.isAdmin)) {
      //Allow 
    } else {
      bootbox.alert("You are not Authorized to access the page!", function() {
        return true;
      });
      $state.go('home');
    }

    adminFactory.getDepartment($scope.rtable, $scope.rno).then(function(result) {
      var myDeprt = result.data;
      $scope.myDept = myDeprt.substring(1, myDeprt.length - 1);
      console.log($scope.myDept);
      cfpLoadingBar.complete();
    })
  }

  $scope.search = [{
    statusType: "X",
    value: "Approved"
  }, {
    statusType: "D",
    value: "Disapproved"
  }, {
    statusType: "FA",
    value: "For-Approval"
  }];

  $scope.search.statusType = 'X';
  getEmpRecord($scope.userID);

  function getEmpRecord(userID) {
    $scope.departments = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.department = '0';
    $scope.divisions = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.division = '0';
    $scope.sections = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.section = '0';
    adminFactory.getEmpRecord(userID).then(function(results) {
      $scope.empRecord = results.data[0];

    })

  }

  $scope.filt = function(id) {
    cfpLoadingBar.start();
    $scope.departments = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.department = '0';
    $scope.divisions = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.division = '0';
    $scope.sections = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.section = '0';
    adminFactory.departmentList(id).then(function(result) {
      $dept = result.data;
      $deptLenght = result.data.length - 1;
      console.log($deptLenght);
      while ($deptLenght >= 0) {
        $scope.departments.push({
          'id': $dept[$deptLenght].id,
          'd_name': $dept[$deptLenght].d_name
        });
        $deptLenght--;
      }
      cfpLoadingBar.complete();
    })
  }

  $scope.filt2 = function(id) {
    cfpLoadingBar.start();
    $scope.divisions = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.division = '0';
    $scope.sections = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.section = '0';
    adminFactory.divisionList(id).then(function(result) {
      $div = result.data;
      $divLenght = result.data.length - 1;
      console.log($div);

      while ($divLenght >= 0) {
        $scope.divisions.push({
          'id': $div[$divLenght].id,
          'd_name': $div[$divLenght].di_name
        });
        $divLenght--;
      }
      cfpLoadingBar.complete();
    })
  }

  $scope.filt3 = function(id) {
    cfpLoadingBar.start();
    $scope.sections = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.section = '0';
    adminFactory.sectionList(id).then(function(result) {
      $sec = result.data;
      $secLenght = result.data.length - 1;
      console.log($sec);

      while ($secLenght >= 0) {
        $scope.sections.push({
          'id': $sec[$secLenght].id,
          'd_name': $sec[$secLenght].sect_name
        });
        $secLenght--;
      }
      cfpLoadingBar.complete();
    })
  }
  companyList();

  function companyList() {

    $scope.companies = [{
      'id': '0',
      'comp_name': 'All'
    }];
    $scope.company = '0';
    adminFactory.companyList().then(function(results) {
      $comp = results.data;
      $companyLenght = results.data.length - 1;
      while ($companyLenght >= 0) {
        $scope.companies.push({
          'id': $comp[$companyLenght].id,
          'comp_name': $comp[$companyLenght].comp_name
        });
        $companyLenght--;
      }
      console.log($scope.companies);
    })
  }
  $scope.isHaveData = 0;
  $scope.retrieve = function(from, to, status, sect, div, dept, comp) {
    cfpLoadingBar.start();
    $scope.sfrom = from;
    $scope.sto = to;
    $scope.sdept = dept;
    $scope.sstatus = status;
    $scope.scomp = comp;

    console.log(dept);
    adminFactory.obReports(from, to, status, sect, div, dept, comp).then(function(results) {
      $scope.obSummary = results.data;
      $scope.isHaveData = $scope.obSummary.length;
      console.log(results);
      cfpLoadingBar.complete();
    })


  }



  $scope.printOBReports = function(obSummary) {
    $obList = "";
    console.log(obSummary);

    if ($scope.sstatus == 'X') {
      $status = "Approved";
    } else if ($scope.sstatus == 'D') {
      $status = "Disapproved";
    } else {
      $status = "For-Approval";
    }

    $thisComp = false;
    $cmpLenght = $scope.companies.length - 1;
    while ($thisComp != true) {
      if ($scope.companies[$cmpLenght].id == $scope.scomp) {
        $comp = $scope.companies[$cmpLenght].comp_name;
        $thisComp = true;
      }
      $cmpLenght--;
    }

    $thisDept = false;
    $deptLenght = $scope.departments.length - 1;
    while ($thisDept != true) {
      if ($scope.departments[$deptLenght].id == $scope.sdept) {
        $dept = $scope.departments[$deptLenght].d_name;
        console.log($dept);
        $thisDept = true;
      }
      $deptLenght--;
    }

    $dateRange = $scope.sfrom + " to " + $scope.sto;
    $resultsLenght = obSummary.length;
    $obSummaryLenght = obSummary.length - 1;

    console.log($obSummaryLenght);
    x = 0;

    while ($obSummaryLenght >= x) {
      $obList = $obList + "<tr><td>" + obSummary[x].ob_crt_date + "</td><td>" + obSummary[x].ob_emp_code + "</td><td>" + obSummary[x].ob_emp_name + "</td><td>" + obSummary[x].ob_from_date + "</td><td>" + obSummary[x].ob_from_time + "</td><td>" + obSummary[x].ob_to_date + "</td><td>" + obSummary[x].ob_to_time + "</td><td>" + obSummary[x].ob_destination + "</td><td>" + obSummary[x].ob_purpose + "</td><td>" + obSummary[x].ob_remarks + "</td></tr>";
      x++;
    }
    newWin = window.open("");
    newWin.document.write("<html><head><style>table, th, td {border-collapse: collapse; font-size:80%;} div { font-size:80%;}</style></head>" +
      "<body><div align='center'><h4>OFFICIAL BUSINESS SUMMARY</h4></div><br/><table><tr><td>Date Range </td><td>:</td><td>" + $dateRange + "</td></tr><tr><td>Company </td><td>:</td><td>" + $comp + "</td></tr><tr><td>Department </td><td>:</td><td>" + $dept + "</td></tr><tr><td>Status </td><td>:</td><td>" + $status + "</td></tr><tr><td>Total Results </td><td>:</td><td>" + $resultsLenght + "</td></tr></table><br/><table style='width:100%' border='1'><thead><th width='8%'>Date Applied</th><th width='2%'>" +
      "ID Number</th><th width='15%'>Name</th width='8%'><th>Date From</th><th width='5%'>Time</th><th width='8%'>Date to</th><th width='5%'>Time</th><th width='8%'>Destination</th><th width='20%'>Purpose</th><th width='10%'>Remarks</th></thead>" +
      $obList + "</table><br/>" +
      "</body></html>");
    newWin.print();
    newWin.close();
  }



})


app.controller('otReports', function($scope, $state, adminFactory, authService, cfpLoadingBar) {
  $scope.userID = authService.authentication.userAccount;
  $scope.userName = authService.authentication.userFName + " " + authService.authentication.userMName + " " + authService.authentication.userLName;
  $scope.rtable = authService.authentication.rtable;
  $scope.rno = authService.authentication.rno;
  $today = moment().format("YYYY-MM-DD");

  $scope.from = $today;
  $scope.to = $today;

  init();

  function init() {
    cfpLoadingBar.start();
    var authData = [];
    authService.fillAuthData();
    authData = authService.authentication;
    /* if (authData.isAuth && ((authData.position != 'rnkNfile' && authData.isHr)) || authData.isPayroll) {
         //Allow 
     }else{
       bootbox.alert("You are not Authorized to access the page!", function() { return true; });
       $state.go('home'); 
     }*/
    if (authData.isAuth && (authData.isHr || authData.isPayroll || authData.isAdmin)) {
      //Allow 
    } else {
      bootbox.alert("You are not Authorized to access the page!", function() {
        return true;
      });
      $state.go('home');
    }

    adminFactory.getDepartment($scope.rtable, $scope.rno).then(function(result) {
      var myDeprt = result.data;
      $scope.myDept = myDeprt.substring(1, myDeprt.length - 1);
      console.log($scope.myDept);
      cfpLoadingBar.complete();
    })
  }

  $scope.search = [{
    statusType: "X",
    value: "Approved"
  }, {
    statusType: "D",
    value: "Disapproved"
  }, {
    statusType: "FA",
    value: "For-Approval"
  }, {
    statusType: "S",
    value: "Submitted"
  }];

  $scope.search.statusType = 'X';
  getEmpRecord($scope.userID);

  function getEmpRecord(userID) {
    $scope.departments = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.department = '0';
    $scope.divisions = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.division = '0';
    $scope.sections = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.section = '0';
    adminFactory.getEmpRecord(userID).then(function(results) {
      $scope.empRecord = results.data[0];

    })

  }

  $scope.updateChange = function(id, table, col, val, idCol) {
    //console.log(id, table, col, val, idCol);
    //alert(id, table, col, val, idCol);
    adminFactory.updateChange(id, table, col, val, idCol).then(function(result) {
      console.log(result);
    })
  }

  $scope.filt = function(id) {
    cfpLoadingBar.start();
    $scope.departments = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.department = '0';
    $scope.divisions = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.division = '0';
    $scope.sections = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.section = '0';
    adminFactory.departmentList(id).then(function(result) {
      $dept = result.data;
      $deptLenght = result.data.length - 1;
      console.log($deptLenght);
      while ($deptLenght >= 0) {
        $scope.departments.push({
          'id': $dept[$deptLenght].id,
          'd_name': $dept[$deptLenght].d_name
        });
        $deptLenght--;
      }
      cfpLoadingBar.complete();
    })
  }

  $scope.filt2 = function(id) {
    cfpLoadingBar.start();
    $scope.divisions = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.division = '0';
    $scope.sections = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.section = '0';
    adminFactory.divisionList(id).then(function(result) {
      $div = result.data;
      $divLenght = result.data.length - 1;
      console.log($div);

      while ($divLenght >= 0) {
        $scope.divisions.push({
          'id': $div[$divLenght].id,
          'd_name': $div[$divLenght].di_name
        });
        $divLenght--;
      }
      cfpLoadingBar.complete();
    })
  }

  $scope.filt3 = function(id) {
    cfpLoadingBar.start();
    $scope.sections = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.section = '0';
    adminFactory.sectionList(id).then(function(result) {
      $sec = result.data;
      $secLenght = result.data.length - 1;
      console.log($sec);

      while ($secLenght >= 0) {
        $scope.sections.push({
          'id': $sec[$secLenght].id,
          'd_name': $sec[$secLenght].sect_name
        });
        $secLenght--;
      }
      cfpLoadingBar.complete();
    })
  }


  companyList();

  function companyList() {

    $scope.companies = [{
      'id': '0',
      'comp_name': 'All'
    }];
    $scope.company = '0';
    adminFactory.companyList().then(function(results) {
      $comp = results.data;
      $companyLenght = results.data.length - 1;
      while ($companyLenght >= 0) {
        $scope.companies.push({
          'id': $comp[$companyLenght].id,
          'comp_name': $comp[$companyLenght].comp_name
        });
        $companyLenght--;
      }
      console.log($scope.companies);
    })
  }
  $scope.isHaveData = 0;
  $scope.testa = ({
    bb: 'aa'
  });


  $scope.retrieve = function(from, to, status, sect, div, dept, comp) {
    cfpLoadingBar.start();
    $scope.sfrom = from;
    $scope.sto = to;
    $scope.sdept = dept;
    $scope.sstatus = status;
    $scope.scomp = comp;

    console.log("from : " + from + " to :" + to + " status : " + status + " section : " + sect + " division : " + div + " department : " + dept + " company :" + comp);
    adminFactory.otReports(from, to, status, sect, div, dept, comp).then(function(results) {
      $scope.otSummary = results.data;
      $scope.isHaveData = $scope.otSummary.length;
      console.log(results);
      cfpLoadingBar.complete();

    })

  }

  $scope.totalOTHours = function(fItems) {

    $scope.thours = 0;

    if (fItems) {
      fItemsLngth = fItems.length - 1;
      x = 0;
      while (fItemsLngth >= x) {
        $scope.thours += Number(fItems[x].ot_hours);
        x++;
      }
      return $scope.thours;
    } else {
      return 0;
    }


  }



  $scope.printOTReports = function(summary, status, filteredOT) {
    if ($scope.search.$ == '') {
      otSummary = summary;
    } else {
      otSummary = filteredOT;
    }
    $otList = "";
    console.log(otSummary);

    if ($scope.sstatus == 'X') {
      $status = "Approved";
    } else if ($scope.sstatus == 'D') {
      $status = "Disapproved";
    } else if ($scope.sstatus == 'S') {
      $status = "Submitted";
    } else {
      $status = "For-Approval";
    }

    $thisComp = false;
    $cmpLenght = $scope.companies.length - 1;
    while ($thisComp != true) {
      if ($scope.companies[$cmpLenght].id == $scope.scomp) {
        $comp = $scope.companies[$cmpLenght].comp_name;
        $thisComp = true;
      }
      $cmpLenght--;
    }

    $thisDept = false;
    $deptLenght = $scope.departments.length - 1;
    while ($thisDept != true) {
      if ($scope.departments[$deptLenght].id == $scope.sdept) {
        $dept = $scope.departments[$deptLenght].d_name;
        console.log($dept);
        $thisDept = true;
      }
      $deptLenght--;
    }

    $dateRange = $scope.sfrom + " to " + $scope.sto;
    $resultsLenght = otSummary.length;
    x = 0;
    $otSummaryLenght = otSummary.length - 1;

    console.log($otSummaryLenght);
    console.log("status " + status);
    if (status == 'S') {
      while ($otSummaryLenght >= x) {
        $otList = $otList + "<tr><td valign='top'>" + otSummary[x].ot_crt_date + "</td><td valign='top'>" + otSummary[x].ot_emp_code + "</td><td valign='top'>" + otSummary[x].ot_emp_name + "</td><td valign='top'>" + otSummary[x].ot_fdate + "</td><td valign='top'>" + otSummary[x].ot_ftime + "</td><td valign='top'>" + otSummary[x].ot_tdate + "</td><td valign='top'>" + otSummary[x].ot_ttime + "</td><td valign='top'>" + otSummary[x].ot_attime + "</td><td valign='top'>" + otSummary[x].ot_hours + "</td><td valign='top'>" + otSummary[x].ot_purpose + "</td><td valign='top'>" + otSummary[x].ot_remarks2 + "</td><td valign='top'>" + otSummary[x].ot_submitted_date_time + "</td></tr>";
        x++;
      }
      newWin = window.open("");
      newWin.document.write("<html><head><style>table, th, td {border-collapse: collapse; font-size:80%;} div { font-size:80%;}</style></head>" +
        "<body><div align='center'><h4>OVER TIME SUMMARY</h4></div><br/><table><tr><td>Date Range </td><td>:</td><td>" + $dateRange + "</td></tr><tr><td>Company </td><td>:</td><td>" + $comp + "</td></tr><tr><td>Department </td><td>:</td><td>" + $dept + "</td></tr><tr><td>Status </td><td>:</td><td>" + $status + "</td></tr><tr><td>Total Results </td><td>:</td><td>" + $resultsLenght + "</td></tr></table><br/><table style='width:100%' border='1'><thead><th width='8%'>Date Applied</th><th width='2%'>" +
        "ID Number</th><th width='15%'>Name</th width='8%'><th  width='8%'>Date From</th><th width='5%'>Time</th><th width='8%'>Date to</th><th width='5%'>Time</th><th width='5%'>Actual Out</th><th width='10%'>Hours</th><th width='10%'>Purpose</th><th width='10%'>Remarks</th><th width='10%'>Date Submitted</th></thead>" +
        $otList + "</table><br/>" +
        "</body></html>");

      newWin.print();
      newWin.close();
    } else {
      while ($otSummaryLenght >= x) {
        $otList = $otList + "<tr><td valign='top'>" + otSummary[x].ot_crt_date + "</td><td valign='top'>" + otSummary[x].ot_emp_code + "</td><td valign='top'>" + otSummary[x].ot_emp_name + "</td><td valign='top'>" + otSummary[x].ot_fdate + "</td><td valign='top'>" + otSummary[x].ot_ftime + "</td><td valign='top'>" + otSummary[x].ot_tdate + "</td><td valign='top'>" + otSummary[x].ot_ttime + "</td><td></td><td valign='top'>" + otSummary[x].ot_purpose + "</td><td valign='top'>" + otSummary[x].ot_remarks + "</td><td valign='top'>" + otSummary[x].ot_submitted_date_time + "</td></tr>";
        x++;
      }
      newWin = window.open("");
      newWin.document.write("<html><head><style>table, th, td {border-collapse: collapse; font-size:80%;} div { font-size:80%;}</style></head>" +
        "<body><div align='center'><h4>OVER TIME SUMMARY</h4></div><br/><table><tr><td>Date Range </td><td>:</td><td>" + $dateRange + "</td></tr><tr><td>Company </td><td>:</td><td>" + $comp + "</td></tr><tr><td>Department </td><td>:</td><td>" + $dept + "</td></tr><tr><td>Status </td><td>:</td><td>" + $status + "</td></tr><tr><td>Total Results </td><td>:</td><td>" + $resultsLenght + "</td></tr></table><br/><table style='width:100%' border='1'><thead><th width='8%'>Date Applied</th><th width='2%'>" +
        "ID Number</th><th width='15%'>Name</th width='8%'><th  width='8%'>Date From</th><th width='5%'>Time</th><th width='8%'>Date to</th><th width='5%'>Time</th><th width='10%'>Actual Out</th><th width='10%'>Purpose</th><th width='10%'>Remarks</th><th width='10%'>Date Submitted</th></thead>" +
        $otList + "</table><br/>" +
        "</body></html>");

      newWin.print();
      newWin.close();
    }
  }

  $scope.sendOTPayroll = function(emp_code, ot_hours, ot_date, payroll, index) {
    adminFactory.sendOTPayroll(emp_code, ot_hours, ot_date, payroll).then(function(result) {
      console.log(result);
      if (result.data == '"SUCCESS"') {
        $scope.otSummary[index].ot_payroll.inPayroll = 1;
        bootbox.alert("Successfuly send to payroll");
      }
    })
  }

})

// app.controller('prReports', function($scope, adminFactory, authService, cfpLoadingBar, $compile) {
//   console.log('prReports');
//   console.log(authService.authentication);
//   $scope.userID = authService.authentication.userAccount;
//   $scope.userName = authService.authentication.userFName + " " + authService.authentication.userMName + " " + authService.authentication.userLName;
//   $scope.compID = authService.authentication.compID;
//   $scope.userType = authService.authentication.userType;
//   console.log($scope.compID);
//   $scope.rtable = authService.authentication.rtable;
//   $scope.rno = authService.authentication.rno;
//   $scope.isHr = 'N';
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



//   $scope.search.statusType = "DPR";

//   getPR($scope.search.statusType);

//   function getPR(status) {
//     cfpLoadingBar.start();
//     adminFactory.getPRReports(status).then(function(results) {
//       $scope.pr_approvals = results.data;
//       console.log(results.data);
//       cfpLoadingBar.complete();
//     })
//   }

//   $scope.statusChange = function(status) {
//     cfpLoadingBar.start();
//     console.log(status);

//     adminFactory.getPRReports(status).then(function(results) {
//       $scope.pr_approvals = results.data;
//       console.log(results.data);
//       cfpLoadingBar.complete();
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
//   $scope.closePR = function(id) {
//     var confirmAction = confirm("Has this PR been fully accomplished? \nAre you sure you want to close the status of this PR?");
//     if (confirmAction) {
//       adminFactory.closePRApplication(id).then(function(result) {
//         console.log(result);
//         bootbox.hideAll();
//         getPR("X");
//       })
//     }
//   }

//   function nullCheck($val) {
//     if ($val == null || $val == 'null') {
//       return '';
//     } else {
//       return $val;
//     }
//   }

//   $scope.printPR = function($det, $status) {
//     newWin = window.open("");
//     newWin.document.write('<html><head><style>table, th, td { border-collapse: collapse; font-size: 90%;} </style></head>' +
//       '<body><div><img src="contents/images/' + $det['pr_comp_id'] + '.png" /> &nbsp &nbsp PERSONNEL REQUISITION</div><br/><table width="100%" border="1"><tr style="height:30px"><td width="30%" >PR ID: ' + $det['id'] + '</td><td width="40%">Requisitioning Division: ' + $det['pr_div_des'] + '</td><td width="50%" colspan="2">Requisitioning Department: ' + $det['pr_dept_des'] + '</td></tr>' +
//       '<tr style="height:30px"><td width="30%" colspan="2">Position Title: ' + $det['pr_position_des'] + '</td><td width="50%" colspan="2">Status: ' + $status + '&nbsp &nbsp' + $det['pr_emp_oth_status'].toUpperCase() + '</td></tr>' +

    
//       '<tr style="height:30px"><td width="25%">Employement Type: ' + $det['pr_emp_type'] + '</td><td width="25%">Under Probation: ' + $det['pr_under_probi'] + '</td><td width="20%">Assigned To Project: ' + $det['pr_ass_to_proj'] + '</td><td width="30%">Project Name: ' + $det['pr_proj_name'] + '</td></tr>' +


//       '<tr style="height:30px"><td width="25%">Date Needed: ' + $det['pr_date_need'] + '</td><td width="25%">Number Required: ' + $det['pr_num_rqrd'] + '</td><td width="20%">Age Range: ' + $det['pr_age_range'] + '</td><td width="30%">Sex: ' + $det['pr_sex'] + '</td></tr>' +
//       '<tr><td width="100%" colspan="4">Reason for Request: <br/> &nbsp &nbsp &nbsp &nbsp &nbsp &nbsp' + $det['pr_reason_rqst'] + ' <br/> &nbsp</td></tr>' +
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
//       '<tr><td colspan="4"><table width="100%" style="font-size:15px; height:70px" ><tr><td align="right"><br/>Requested by: </td><td align="center"><br/><u>&nbsp &nbsp &nbsp ' + $det['pr_req_by'] + ' &nbsp &nbsp &nbsp </u><br/> Signature Over Printed Name</td><td align="right"><br/>Recommended by: </td><td align="center"><br/><u>&nbsp &nbsp &nbsp ' + nullCheck($det['pr_rcmd_by']) + ' &nbsp &nbsp &nbsp </u><br/> Signature Over Printed Name</td></tr></table></td></tr>' +
//       '<tr><td colspan="4" align="center"><br/>FOR HR USE ONLY <table width="100%" style="font-size:15px"><tr><td align="center"><br/>Date: ___________________</td><td align="center"><br/>Recommending Approval <br/><br/> _______________________ <br/> OD - HR Manager <br/> Signature Over Printed Name </td><td align="center"><br/>Approved by <br/><br/> _______________________ <br/> Department Head <br/> Signature Over Printed Name </td></tr>' +
//       '<tr><td colspan="3" align="right" style="font-size:10px;""><br/>Form No. HRM-006(Rev. 2, effective 20 February 2006)</td></tr></table></td></tr></table>' +
//       '</body></html>');
//     newWin.print();
//     newWin.close();
//   }

//   $scope.receivePR = function(id) {
//     var confirmAction = confirm("Are you sure you want to receive this application?");
//     if (confirmAction) {
//       // $status = "X";
//       adminFactory.updatePR(id, $status, $scope.userName, $scope.userID,$scope.isConfirmed).then(function(results) {
//         console.log($scope.prDet.pr_req_by, $scope.prDet.pr_date_created, $scope.userName, $scope.userID, $scope.prDet.pr_position_des, $scope.prDet.pr_num_rqrd, $scope.compID, $scope.prDet.pr_req_id);
//         /*
//         adminFactory.emailPRForApproval($scope.prDet.pr_req_by, $scope.prDet.pr_date_created, $scope.userName, $scope.userID, $scope.prDet.pr_position_des, $scope.prDet.pr_num_rqrd, $scope.compID, $scope.prDet.pr_req_id).success(function(res) {
//           console.log(res);
//           bootbox.hideAll();
//           bootbox.alert(" " + res);
//           getPR($scope.search.statusType);
//         }).error(function() {
//           console.log("error");
//         });
//         */
//         bootbox.hideAll();
//         getPR($scope.search.statusType);

//       })
    
//       bootbox.alert("You have successfuly Receive this Application");
//       return true;
//     }
//   }

//   $scope.dispDetails = function(id, rqstr, rqstDate) {
//     console.log(id);
//     adminFactory.prDetails(id).then(function(results) {
//       $scope.prDet = results.data[0];
//       console.log(results.data[0]);
//       $det = results.data[0];
//       if ($det['pr_emp_status'] == 'C') {
//         $scope.prStatus = 'Casual';
//       } else if ($det['pr_emp_status'] == 'PB') {
//         $scope.prStatus = 'Probationary';
//       } else if ($det['pr_emp_status'] == 'PR') {
//         $scope.prStatus = 'Project';
//       } else if ($det['pr_emp_status'] == 'PT') {
//         $scope.prStatus = 'Part-Time';
//       } else if ($det['pr_emp_status'] == 'A') {
//         $scope.prStatus = 'Agency';
//       }else if ($det['pr_emp_status'] == 'R') {
//         $scope.prStatus = 'Regular/Contractual';
//       } else {
//         $scope.prStatus = 'Others';
//       }

//       $scope.divID =  $det['pr_div'];
//       $scope.deptID = $det['pr_dept'];
//       $scope.sectID = null;
//       if($det['pr_status']=='N'){
//         $scope.position = 'sh';
//       }else if($det['pr_status']=='DPR' ){
//         $scope.position = 'dvh';
//       }else {
//         $scope.position = 'hr';
//       }


//       console.log( $scope.position);
//       $scope.isConfirmed = $det['is_confirmed'];

//       $status = 'X';
  
//       adminFactory.getPRApprover($scope.position,  $scope.userID,$scope.compID, $scope.deptID, $scope.divID, $scope.sectID,$scope.isConfirmed ).then(function(result){
//         $scope.approver = result.data["approver_id"];
//         $scope.approverAlt = result.data["approver_id_alt"];
//         $scope.bothApprover = result.data["both_approver"];
        
//         console.log("tommy",status)
      
//       console.log("test10",$scope.userID,$scope.approver,$scope.approverAlt,$scope.position)
    
        
//         $scope.bothApprover = result.data["both_approver"];
//         console.log("isConfirmed",  $scope.isConfirmed,$scope.bothApprover);

//      if(   ($scope.userID == $scope.approver && $scope.isConfirmed != 1) || ($scope.userID == $scope.approverAlt && $scope.isConfirmed != 2)){

//             if($scope.bothApprover == '1'){
//                 $scope.isConfirmed = 3;
//                 $status = 'X';
//             }else if($scope.bothApprover == '0' && $scope.isConfirmed == null){
//                   if($scope.approver == $scope.userID){
//                       $scope.isConfirmed = 1;
//                       $status = 'R';
//                   }else if($scope.approverAlt == $scope.userID){
//                       $scope.isConfirmed = 2;
//                       $status = 'R';
//                   }

//             }else if($scope.bothApprover == '0' && $scope.isConfirmed == '1'){
//                   $scope.isConfirmed = 3;
//                   $status = 'X';
//             }else if($scope.bothApprover == '0' && $scope.isConfirmed == '2'){
//                   $scope.isConfirmed = 3;
//                   $status = 'X';
//             }
      
//       $scope.isHr = 'Y';
//       console.log($scope.userID,"==",$scope.approver,"approver");

//       console.log($scope.userID,"==",$scope.approverAlt,"altapprover");
//      }
//      console.log($scope.isHr,"isHr");
// 	    console.log(authService.authentication.isHr, $scope.prDet.pr_status);
//       console.log($scope.prDet);
//       console.log(id, $status, $scope.userName, $scope.userID,$scope.isConfirmed, "ito yung isesend");

//       if($det['pr_emp_status'] != 'R'){
//         $det['pr_emp_type'] = "N/A";
//         $det['pr_ass_to_proj'] = "N/A";
//         $det['pr_proj_name'] = "N/A";
//         $det['pr_under_probi'] = "N/A";
//       }

//       message = `<fieldset><div><h4><img src="contents/images/` + $det['pr_comp_id'] + `.png" /> &nbsp &nbsp PERSONNEL REQUISITION</h4></div><div class="col-xs-12 col-sm-12 col-md-2"><h5>PR ID </h5><input type="text" class="form-control input-sm" value="` + $det['id'] + `" readonly/></div><div class="col-xs-12 col-sm-12 col-md-4"><h5>Requisitioning Division</h5><input type="text" class="form-control input-sm" value="` + $det['pr_div_des'] + `" readonly/></div>
//       <div class="col-xs-12 col-sm-12 col-md-6"><h5>Requisitioning Department</h5><input type="text" class="form-control input-sm" value="` + $det['pr_dept_des'] + `" readonly/></div>
      
//         <div class="col-xs-12 col-sm-12 col-md-6"><h5>Position Title </h5><input type="text" class="form-control input-sm" value="` + $det['pr_position_des'] + `" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Status </h5><input type="text" class="form-control input-sm" value="` + $scope.prStatus + `" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>If others </h5><input type="text" class="form-control input-sm" value="` + $det['pr_emp_oth_status'] + `" readonly/></div>
//         <div class="col-xs-12 col-sm-12 col-md-3"><h5>Employment Type</h5><input type="text" class="form-control input-sm" value="` + $det['pr_emp_type'] + `" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Under Probation
//         </h5><input type="text" class="form-control input-sm" value="` + $det['pr_under_probi'] + `" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Assigned To Project </h5><input type="text" class="form-control input-sm" value="` + $det['pr_ass_to_proj'] + `" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Project Name </h5><input type="text" class="form-control input-sm" value="` + $det['pr_proj_name'] + `" readonly/></div> 
//         <div class="col-xs-12 col-sm-12 col-md-3"><h5>Date Needed </h5><input type="text" class="form-control input-sm" value="` + $det['pr_date_need'] + `" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>No. Required </h5><input type="text" class="form-control input-sm" value="` + $det['pr_num_rqrd'] + `" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Age Range </h5><input type="text" class="form-control input-sm" value="` + $det['pr_age_range'] + `" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Sex </h5><input type="text" class="form-control input-sm" value="` + $det['pr_sex'] + `" readonly/></div> 
//         <div class="col-xs-12 col-sm-12 col-md-12"><h5>Reason for Request</h5><input type="text" class="form-control input-sm" value="` + $det['pr_reason_rqst'] + `" readonly/></div>
//         <div class="col-xs-12 col-sm-12 col-md-12"><h5></h5><input type="text" class="form-control input-sm" value="` + $det['pr_reason_rqst_dtl'] + `" readonly/></div>
//         <div class="col-xs-12 col-sm-12 col-md-12"><br/></div><div class="page-header"><h4>Job Specification</h4></div>
//         <div class="col-xs-12 col-sm-12 col-md-2"><h5>EDUCATION</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="` + $det['pr_educ1'] + `" readonly/><br/><input type="text" class="form-control input-sm" value="` + $det['pr_educ2'] + `" readonly/><br/><input type="text" class="form-control input-sm" value="` + $det['pr_educ3'] + `" readonly/><br/></div>
//         <div class="col-xs-12 col-sm-12 col-md-2"><h5>WORK EXPERIENCE</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="` + $det['pr_wrk_exp1'] + `" readonly/><br/><input type="text" class="form-control input-sm" value="` + $det['pr_wrk_exp2'] + `" readonly/><br/><input type="text" class="form-control input-sm" value="` + $det['pr_wrk_exp3'] + `" readonly/><br/></div>
//         <div class="col-xs-12 col-sm-12 col-md-2"><h5>LICENSING REQUIREMENTS</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="` + $det['pr_licensing_req1'] + `" readonly/><br/><input type="text" class="form-control input-sm" value="` + $det['pr_licensing_req2'] + `" readonly/><br/><input type="text" class="form-control input-sm" value="` + $det['pr_licensing_req3'] + `" readonly/><br/></div>
//         <div class="col-xs-12 col-sm-12 col-md-2"><h5>SKILLS/ABILITIES</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="` + $det['pr_skills'] + `" readonly/><br/><input type="text" class="form-control input-sm" value="` + $det['pr_skills_1'] + `" readonly/><br/><input type="text" class="form-control input-sm" value="` + $det['pr_skills_2'] + `" readonly/><br/></div>
//         <div class="col-xs-12 col-sm-12 col-md-2"><h5>PERSONAL CHARACTERISTICS</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="` + $det['pr_personal_char'] + `" readonly/><br/><input type="text" class="form-control input-sm" value="` + $det['pr_personal_char_1'] + `" readonly/><br/><input type="text" class="form-control input-sm" value="` + $det['pr_personal_char_2'] + `" readonly/></div>
//         <div class="col-xs-12 col-sm-12 col-md-12" align="right"><br/></div>
//         <div class="col-xs-12 col-sm-12 col-md-12" align="right"><button class="btn btn-primary" ng-show=" isHr == 'Y' && prDet.pr_status == 'R'" ng-click="receivePR(prDet.id)">Receive</button> &nbsp; <button class="btn btn-primary" ng-click="printPR(prDet, prStatus)">Print</button> &nbsp; <button class="btn btn-danger" ng-if="prDet.pr_status == 'X' && (prDet.pr_emp_status == 'A' || prDet.pr_emp_status == 'OTH')" ng-click="closePR(prDet.id)">Close this PR</button></div>
//         </fieldset>`;
	
//       var template = angular.element(message);
//       var linkFn = $compile(template);
//       var html = linkFn($scope);

//       bootbox.dialog({
//         size: "large",
//         message: html
//       });


//       /*if($det['pr_status'] == 'DPR'){
//         bootbox.dialog({
//         animate: true,
//         size:"large",
//         message: '<fieldset><div><h4><img src="contents/images/' + $det['pr_comp_id'] + '.png" /> &nbsp &nbsp PERSONNEL REQUISITION</h4></div><div class="col-xs-12 col-sm-12 col-md-6"><h5>Requisitioning Division </h5><input type="text" class="form-control input-sm" value="' + $det['pr_div_des'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-6"><h5>Requisitioning Department </h5><input type="text" class="form-control input-sm" value="' + $det['pr_dept_des'] + '" readonly/></div>' + 
//         '<div class="col-xs-12 col-sm-12 col-md-6"><h5>Position Title </h5><input type="text" class="form-control input-sm" value="'+ $det['pr_position_des'] +'" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Status </h5><input type="text" class="form-control input-sm" value="'+ $status +'" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>If others </h5><input type="text" class="form-control input-sm" value="' + $det['pr_emp_oth_status'] + '" readonly/></div>' + 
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
//         title: "HRIS+",
//         buttons: {
//           recieved: {
//             label: "Recieved",
//             className: "btn btn-primary",
//             callback: function() {
//                 $status = "R";
//                 bootbox.confirm("Are you sure you want to recieve this application?", function(ans){
//                   if(ans == true){
//                     //console.log("Requestor: " + rqstr + ", Requestor Date: " + rqstDate + ", userName: " + $scope.userName + ", " + ", userID: " + $scope.userID + ", position Des: " + $det['pr_position_des'] + ", num required: " + $det['pr_num_rqrd'] + ", COMP ID: " + $det['pr_comp_id']);
//                     adminFactory.updatePR(id, $status, $scope.userName, $scope.userID).then(function(results){
//                       adminFactory.emailPRForApproval(rqstr, rqstDate, $scope.userName, $scope.userID, $det['pr_position_des'], $det['pr_num_rqrd'], $scope.compID).success(function(res){
//                         console.log(res);
//                         bootbox.alert(" " + res);
//                       }).error(function(){
//                         console.log("error");
//                       });
                    
//                     getPR($scope.search.statusType);
//                     })
//                   }
//                 })
                  
//                 return true;
//             }
//           },
//           print: {
//             label: "Print",
//             className: "btn btn-primary",
//             callback: function() {
//                 newWin= window.open("");
//                 newWin.document.write('<html><head><style>table, th, td { border-collapse: collapse; font-size: 90%;} </style></head>' + 
//                 '<body><div><img src="contents/images/' + $det['pr_comp_id'] + '.png" /> &nbsp &nbsp PERSONNEL REQUISITION</div><br/><table width="100%" border="1"><tr style="height:30px"><td width="50%" colspan="2">Requisitioning Division: ' + $det['pr_div_des'] + '</td><td width="50%" colspan="2">Requisitioning Department: ' + $det['pr_dept_des'] + '</td></tr>'+
//                 '<tr style="height:30px"><td width="50%" colspan="2">Position Title: ' + $det['pr_position_des'] + '</td><td width="50%" colspan="2">Status: ' + $status + '&nbsp &nbsp' + $det['pr_emp_oth_status'] + '</td></tr>'+
//                 '<tr style="height:30px"><td width="25%">Date Needed: ' + $det['pr_date_need'] + '</td><td width="25%">Number Required: ' + $det['pr_num_rqrd'] + '</td><td width="25%">Age Range: ' + $det['pr_age_range'] + '</td><td width="25%">Sex: ' + $det['pr_sex'] + '</td></tr>'+
//                 '<tr><td width="100%" colspan="4">Reason for Request: <br/> &nbsp &nbsp &nbsp &nbsp &nbsp &nbsp' + $det['pr_reason_rqst'] + ' <br/> &nbsp</td></tr>' +
//                 '<tr><td width="100%" colspan="4"><br/>JOB SPECIFICATION <br/><br/><table width="100%" border="0" style="font-size:15px">' + 
//                 '<tr><td width="35%">EDUCATION</td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_educ1']) + '<br/> </td><td width="3%"></td></tr>' +
//                 '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_educ2']) + '<br/> </td><td width="3%"></td></tr>' +
//                 '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_educ3']) + '<br/> </td><td width="3%"></td></tr>' +
//                 '<tr><td width="35%"><br/>WORK EXPERIENCE</td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;"><br/>' + nullCheck($det['pr_wrk_exp1']) + '<br/> </td><td width="3%"></td></tr>' +
//                 '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_wrk_exp2']) + '<br/> </td><td width="3%"></td></tr>' +
//                 '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_wrk_exp3']) + '<br/> </td><td width="3%"></td></tr>' +
//                 '<tr><td width="35%"><br/>LICENSING REQUIREMENTS</td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;"><br/>' + nullCheck($det['pr_licensing_req1']) + '<br/> </td><td width="3%"></td></tr>' +
//                 '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_licensing_req2']) + '<br/> </td><td width="3%"></td></tr>' +
//                 '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_licensing_req3']) + '<br/> </td><td width="3%"></td></tr>' +
//                 '<tr><td width="35%"><br/>SKILLS/ABILITIES</td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;"><br/>' + nullCheck($det['pr_skills']) + '<br/> </td><td width="3%"></td></tr>' +
//                 '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_skills_1']) + '<br/> </td><td width="3%"></td></tr>' +
//                 '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_skills_2']) + '<br/> </td><td width="3%"></td></tr>' +
//                 '<tr><td width="35%"><br/>PERSONAL CHARACTERISTICS</td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;"><br/>' + nullCheck($det['pr_personal_char']) + '<br/> </td><td width="3%"></td></tr>' +
//                 '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_personal_char_1']) + '<br/> </td><td width="3%"></td></tr>' +
//                 '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_personal_char_2']) + '<br/> </td><td width="3%"></td></tr>' +
//                 '</table><br/><br/></td></tr>' +
//                 '<tr><td colspan="4"><table width="100%" style="font-size:15px; height:70px" ><tr><td align="right"><br/>Requested by: </td><td align="center"><br/><u>&nbsp &nbsp &nbsp ' + $det['pr_req_by'] + ' &nbsp &nbsp &nbsp </u><br/> Signature Over Printed Name</td><td align="right"><br/>Recommended by: </td><td align="center"><br/><u>&nbsp &nbsp &nbsp ' + nullCheck($det['pr_rcmd_by']) + ' &nbsp &nbsp &nbsp </u><br/> Signature Over Printed Name</td></tr></table></td></tr>' +
//                 '<tr><td colspan="4" align="center"><br/>FOR HR USE ONLY <table width="100%" style="font-size:15px"><tr><td align="center"><br/>Date: ___________________</td><td align="center"><br/>Recommending Approval <br/><br/> _______________________ <br/> OD - HR Manager <br/> Signature Over Printed Name </td><td align="center"><br/>Approved by <br/><br/> _______________________ <br/> President <br/> Signature Over Printed Name </td></tr>' +
//                 '<tr><td colspan="3" align="right" style="font-size:10px;""><br/>Form No. HRM-006(Rev. 2, effective 20 February 2006)</td></tr></table></td></tr></table>' +
//                 '</body></html>');
//                 newWin.print();
//                 newWin.close();
//                 return true;
//             }
//           },
//           close: {
//             label: "Close",
//             className: "btn btn-primary",
//             callback: function() {
                
//                 return true;
//             }
//           }
//         }
//         });
//       }else{
//         bootbox.dialog({
//         animate: true,
//         size:"large",
//         message: '<fieldset><div><h4><img src="contents/images/' + $det['pr_comp_id'] + '.png" /> &nbsp &nbsp PERSONNEL REQUISITION</h4></div><div class="col-xs-12 col-sm-12 col-md-6"><h5>Requisitioning Division </h5><input type="text" class="form-control input-sm" value="' + $det['pr_div_des'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-6"><h5>Requisitioning Department </h5><input type="text" class="form-control input-sm" value="' + $det['pr_dept_des'] + '" readonly/></div>' + 
//         '<div class="col-xs-12 col-sm-12 col-md-6"><h5>Position Title </h5><input type="text" class="form-control input-sm" value="'+ $det['pr_position_des'] +'" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Status </h5><input type="text" class="form-control input-sm" value="'+ $status +'" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>If others </h5><input type="text" class="form-control input-sm" value="' + $det['pr_emp_oth_status'] + '" readonly/></div>' + 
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
//         title: "HRIS+",
//         buttons: {
//           print: {
//             label: "Print",
//             className: "btn btn-primary",
//             callback: function() {
//                 newWin= window.open("");
//                 newWin.document.write('<html><head><style>table, th, td { border-collapse: collapse; font-size: 90%;} </style></head>' + 
//                 '<body><div><img src="contents/images/' + nullCheck($scope.compID) + '.png" /> &nbsp &nbsp PERSONNEL REQUISITION</div><br/><table width="100%" border="1"><tr style="height:30px"><td width="50%" colspan="2">Requisitioning Division: ' + nullCheck($det['pr_div_des']) + '</td><td width="50%" colspan="2">Requisitioning Department: ' + nullCheck($det['pr_dept_des']) + '</td></tr>'+
//                 '<tr style="height:30px"><td width="50%" colspan="2">Position Title: ' + nullCheck($det['pr_position_des']) + '</td><td width="50%" colspan="2">Status: ' + $status + '&nbsp &nbsp' + nullCheck($det['pr_emp_oth_status']) + '</td></tr>'+
//                 '<tr style="height:30px"><td width="25%">Date Needed: ' + nullCheck($det['pr_date_need']) + '</td><td width="25%">Number Required: ' + nullCheck($det['pr_num_rqrd']) + '</td><td width="25%">Age Range: ' + nullCheck($det['pr_age_range']) + '</td><td width="25%">Sex: ' + nullCheck($det['pr_sex']) + '</td></tr>'+
//                 '<tr><td width="100%" colspan="4">Reason for Request: <br/> &nbsp &nbsp &nbsp &nbsp &nbsp &nbsp' + nullCheck($det['pr_reason_rqst']) + ' <br/> &nbsp</td></tr>' +
//                 '<tr><td width="100%" colspan="4"><br/>JOB SPECIFICATION <br/><br/><table width="100%" border="0" style="font-size:15px">' + 
//                 '<tr><td width="35%">EDUCATION</td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_educ1']) + '<br/> </td><td width="3%"></td></tr>' +
//                 '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_educ2']) + '<br/> </td><td width="3%"></td></tr>' +
//                 '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_educ3']) + '<br/> </td><td width="3%"></td></tr>' +
//                 '<tr><td width="35%"><br/>WORK EXPERIENCE</td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;"><br/>' + nullCheck($det['pr_wrk_exp1']) + '<br/> </td><td width="3%"></td></tr>' +
//                 '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_wrk_exp2']) + '<br/> </td><td width="3%"></td></tr>' +
//                 '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_wrk_exp3']) + '<br/> </td><td width="3%"></td></tr>' +
//                 '<tr><td width="35%"><br/>LICENSING REQUIREMENTS</td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;"><br/>' + nullCheck($det['pr_licensing_req1']) + '<br/> </td><td width="3%"></td></tr>' +
//                 '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_licensing_req2']) + '<br/> </td><td width="3%"></td></tr>' +
//                 '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_licensing_req3']) + '<br/> </td><td width="3%"></td></tr>' +
//                 '<tr><td width="35%"><br/>SKILLS/ABILITIES</td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;"><br/>' + nullCheck($det['pr_skills']) + '<br/> </td><td width="3%"></td></tr>' +
//                 '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_skills_1']) + '<br/> </td><td width="3%"></td></tr>' +
//                 '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_skills_2']) + '<br/> </td><td width="3%"></td></tr>' +
//                 '<tr><td width="35%"><br/>PERSONAL CHARACTERISTICS</td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;"><br/>' + nullCheck($det['pr_personal_char']) + '<br/> </td><td width="3%"></td></tr>' +
//                 '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_personal_char_1']) + '<br/> </td><td width="3%"></td></tr>' +
//                 '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_personal_char_2']) + '<br/> </td><td width="3%"></td></tr>' +
//                 '</table><br/><br/></td></tr>' +
//                 '<tr><td colspan="4"><table width="100%" style="font-size:15px; height:70px" ><tr><td align="right"><br/>Requested by: </td><td align="center"><br/><u>&nbsp &nbsp &nbsp ' + nullCheck($det['pr_req_by']) + ' &nbsp &nbsp &nbsp </u><br/> Signature Over Printed Name</td><td align="right"><br/>Recommended by: </td><td align="center"><br/><u>&nbsp &nbsp &nbsp ' + nullCheck($det['pr_rcmd_by']) + ' &nbsp &nbsp &nbsp </u><br/> Signature Over Printed Name</td></tr></table></td></tr>' +
//                 '<tr><td colspan="4" align="center"><br/>FOR HR USE ONLY <table width="100%" style="font-size:15px"><tr><td align="center"><br/>Date: ___________________</td><td align="center"><br/>Recommending Approval <br/><br/> _______________________ <br/> OD - HR Manager <br/> Signature Over Printed Name </td><td align="center"><br/>Approved by <br/><br/> _______________________ <br/> President <br/> Signature Over Printed Name </td></tr>' +
//                 '<tr><td colspan="3" align="right" style="font-size:10px;""><br/>Form No. HRM-006(Rev. 2, effective 20 February 2006)</td></tr></table></td></tr></table>' +
//                 '</body></html>');
//                 newWin.print();
//                 newWin.close();
//                 return true;
//             }
//           },
//           close: {
//             label: "Close",
//             className: "btn btn-primary",
//             callback: function() {
                
//                 return true;
//             }
//           },
//           closePR: {
//             label: "Close this PR",
//             className: "btn btn-danger",
//             callback: function() {
//                 $scope.closePR(id);
//                 return true;
//             }
//           }
//         }
//         });
//       }
//       */
//     });
    
//   });
//   }


// })


//update in Pr


app.controller('prReports', function($scope, adminFactory, authService, cfpLoadingBar, $compile) {
  console.log('prReports');
  $today = moment().format("YYYY-MM-DD");
  console.log(authService.authentication);
  $scope.userID = authService.authentication.userAccount;
  $scope.userName = authService.authentication.userFName + " " + authService.authentication.userMName + " " + authService.authentication.userLName;
  $scope.compID = authService.authentication.compID;
  $scope.userType = authService.authentication.userType;
  console.log($scope.compID);
  $scope.rtable = authService.authentication.rtable;
  $scope.rno = authService.authentication.rno;
  $scope.isHr = 'N';

  $scope.branch_list = [];
  $scope.search = [{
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



  $scope.search.statusType = "DPR";

  getPR($scope.search.statusType);

  function getPR(status) {
    cfpLoadingBar.start();
    adminFactory.getPRReports(status).then(function(results) {
      $scope.pr_approvals = results.data;
      console.log(results.data);
      cfpLoadingBar.complete();
    })
  }

  

  $scope.statusChange = function(status) {
    cfpLoadingBar.start();
    console.log(status);

    adminFactory.getPRReports(status).then(function(results) {
      $scope.pr_approvals = results.data;
      console.log(results.data);
      cfpLoadingBar.complete();
    })
  }

  $scope.prLog = function(id) {
    adminFactory.getPRLog(id).then(function(results) {

      $logLenght = results.data.length - 1;
      x = 0;
      $disp = "";
      while ($logLenght >= x) {
        $disp = $disp + "<tr><td>" + results.data[x]['pr_date_updated'] + "</td><td>" + results.data[x]['pr_update_by'] + "</td>" + "<td style='white-space: pre-line;'>" + results.data[x]['pr_history'] + "</td></tr>"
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
  $scope.closePR = function(id) {
    var confirmAction = confirm("Has this PR been fully accomplished? \nAre you sure you want to close the status of this PR?");
    if (confirmAction) {
      adminFactory.closePRApplication(id).then(function(result) {
        console.log(result);
        bootbox.hideAll();
        getPR("X");
      })
    }
  }

  function nullCheck($val) {
    if ($val == null || $val == 'null') {
      return '';
    } else {
      return $val;
    }
  }

  $scope.printPR = function($det, $status) {
    newWin = window.open("");
    newWin.document.write('<html><head><style>table, th, td { border-collapse: collapse; font-size: 90%;} </style></head>' +
      '<body style="font-size:14px;"><div style="text-align: center;"><img style="margin-bottom:5px; width:100px;" src="contents/images/' + $det['pr_comp_id'] + '.png" /><br>'+
      '<h4 style="margin: 0;">ASPAC INTERNATIONAL, INC.</h4><h5 style="margin: 0;">HR & ADMIN DIVISION</h5> <br>'+
      '<h4 style="margin-top: -10px; ">PERSONNEL REQUISITION</h4> </div>'+
      
      'Please accomplish in two (2) copies<table width="100%" border="1"><tr style="height:30px"><td width="30%" >PR ID: ' + $det['id'] + '</td><td width="40%">Requisitioning Division: ' + $det['pr_div_des'] + '</td><td width="50%" colspan="2">Requisitioning Department: ' + $det['pr_dept_des'] + '</td></tr>' +
      '<tr style="height:30px"><td width="30%" colspan="2">Position Title: ' + $det['pr_position_des'] + '</td><td width="50%" colspan="2">Status: ' + $status + '&nbsp &nbsp' + $det['pr_emp_oth_status'].toUpperCase() + '</td></tr>' +
      
      
      '<tr style="height:30px"><td width="25%">Department: ' + $det['pr_dept_des'] + '</td><td width="25%">Division: ' + $det['pr_dept_des'] + '</td><td width="20%">Section: ' + $det['sect_name'] + '</td><td width="30%">Location: ' + $scope.branchCode +' ' + $scope.branchName +  '</td></tr>' +
    
      '<tr style="height:30px"><td width="25%">Employement Type: ' + $det['pr_emp_type'] + '</td><td width="25%">Under Probation: ' + $det['pr_under_probi'] + '</td><td width="20%">Assigned To Project: ' + $det['pr_ass_to_proj'] + '</td><td width="30%">Project Name: ' + $det['pr_proj_name'] + '</td></tr>' +


      '<tr style="height:30px"><td width="25%">Date Needed: ' + $det['pr_date_need'] + '</td><td width="25%">Number Required: ' + $det['pr_num_rqrd'] + '</td><td width="20%">Age Range: ' + $det['pr_age_range'] + '</td><td width="30%">Sex: ' + $det['pr_sex'] + '</td></tr>' +
      '<tr><td width="100%" colspan="4">Reason for Request: <br/> &nbsp &nbsp &nbsp &nbsp &nbsp &nbsp' + $det['pr_reason_rqst'] + ' <br/> &nbsp</td></tr>' +
      '<tr><td width="100%" colspan="4"><br/><strong style="font-size:14px">JOB SPECIFICATION</strong><br/><br/><table width="100%" border="0" style="font-size:14px">' +
      '<tr><td width="35%">EDUCATION</td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_educ1']) + '<br/> </td><td width="3%"></td></tr>' +
      '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_educ2']) + '<br/> </td><td width="3%"></td></tr>' +
      '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_educ3']) + '<br/> </td><td width="3%"></td></tr>' +
      '<tr><td width="35%"><br/>WORK EXPERIENCE</td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;"><br/>' + nullCheck($det['pr_wrk_exp1']) + '<br/> </td><td width="3%"></td></tr>' +
      '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_wrk_exp2']) + '<br/> </td><td width="3%"></td></tr>' +
      '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_wrk_exp3']) + '<br/> </td><td width="3%"></td></tr>' +
      '<tr><td width="35%"><br/>LICENSING REQUIREMENTS</td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;"><br/>' + nullCheck($det['pr_licensing_req1']) + '<br/> </td><td width="3%"></td></tr>' +
      '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_licensing_req2']) + '<br/> </td><td width="3%"></td></tr>' +
      '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_licensing_req3']) + '<br/> </td><td width="3%"></td></tr>' +
      '<tr><td width="35%"><br/>SKILLS/ABILITIES</td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;"><br/>' + nullCheck($det['pr_skills']) + '<br/> </td><td width="3%"></td></tr>' +
      '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_skills_1']) + '<br/> </td><td width="3%"></td></tr>' +
      '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_skills_2']) + '<br/> </td><td width="3%"></td></tr>' +
      '<tr><td width="35%"><br/>PERSONAL CHARACTERISTICS</td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;"><br/>' + nullCheck($det['pr_personal_char']) + '<br/> </td><td width="3%"></td></tr>' +
      '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_personal_char_1']) + '<br/> </td><td width="3%"></td></tr>' +
      '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_personal_char_2']) + '<br/> </td><td width="3%"></td></tr>' +
      '</table><br/><br/>For new positions, please state in detail all the duties to be performed by the hiree for the vacancy on a separate sheet for job evaluation purposes.</td></tr> ' +
      '<tr><td colspan="4"><table width="100%" style="font-size:14px; height:70px" ><tr><td align="right"><br/>Requested by: </td><td align="center"><br/><u style="font-size:12px;"> ' + $det['pr_req_by'] + ' - ' +  nullCheck($det['pr_date_created']) +'  </u><br/> Signature Over Printed Name</td><td align="right"><br/>Recommended by: </td><td align="center"><br/><u style="font-size:12px;">  ' + nullCheck($det['pr_rcmd_by']) + ' - ' +  nullCheck($det['pr_rcmd_date']) +'  </u><br/> Signature Over Printed Name</td></tr></table></td></tr>' +
      '<tr><td colspan="4" align="center"><br/>FOR HR USE ONLY <table width="100%" style="font-size:14px"><tr><td align="center"><br/>Date:<u style="font-size:12px;">  ' + $today + '  </u></td><td align="center"><br/>Recommending Approval <br/><br/> <u style="font-size:12px;">  ' + nullCheck($det['pr_recv_by']) +' - ' +  nullCheck($det['pr_recv_date']) + '  </u><br/> OD - HR Manager <br/> Signature Over Printed Name </td><td align="center"><br/>Approved by <br/><br/> <u style="font-size:12px;">  ' + nullCheck($det['pr_approved_by_name']) + ' - ' +  nullCheck($det['pr_approve_date']) +'  </u><br/> Department Head <br/> Signature Over Printed Name </td></tr>' +
      '</table></td></tr></table><div colspan="3" align="right" style="font-size:10px;padding-right: 20px;"><br/><br>Form No. HRM-006(Rev. 2, effective 20 February 2006)</div>' +
      '</body></html>');
    newWin.print();
    newWin.close();
  }

  $scope.receivePR = function(id) {
    var confirmAction = confirm("Are you sure you want to receive this application?");
    if (confirmAction) {
      // $status = "X";
      adminFactory.updatePR(id, $status, $scope.userName, $scope.userID,$scope.isConfirmed).then(function(results) {
        console.log($scope.prDet.pr_req_by, $scope.prDet.pr_date_created, $scope.userName, $scope.userID, $scope.prDet.pr_position_des, $scope.prDet.pr_num_rqrd, $scope.compID, $scope.prDet.pr_req_id);
        /*
        adminFactory.emailPRForApproval($scope.prDet.pr_req_by, $scope.prDet.pr_date_created, $scope.userName, $scope.userID, $scope.prDet.pr_position_des, $scope.prDet.pr_num_rqrd, $scope.compID, $scope.prDet.pr_req_id).success(function(res) {
          console.log(res);
          bootbox.hideAll();
          bootbox.alert(" " + res);
          getPR($scope.search.statusType);
        }).error(function() {
          console.log("error");
        });
        */
        bootbox.hideAll();
        getPR($scope.search.statusType);

      })
    
      bootbox.alert("You have successfuly Receive this Application");
      return true;
    }
  }

  $scope.dispDetails = function(id, rqstr, rqstDate) {
    console.log(id);
    adminFactory.prDetails(id).then(function(results) {
      $scope.prDet = results.data[0];
      console.log(results.data[0]);
      $det = results.data[0];
      if ($det['pr_emp_status'] == 'C') {
        $scope.prStatus = 'Casual';
      } else if ($det['pr_emp_status'] == 'PB') {
        $scope.prStatus = 'Probationary';
      } else if ($det['pr_emp_status'] == 'PR') {
        $scope.prStatus = 'Project';
      } else if ($det['pr_emp_status'] == 'PT') {
        $scope.prStatus = 'Part-Time';
      } else if ($det['pr_emp_status'] == 'A') {
        $scope.prStatus = 'Agency';
      }else if ($det['pr_emp_status'] == 'R') {
        $scope.prStatus = 'Regular/Contractual';
      } else {
        $scope.prStatus = 'Others';
      }

      $scope.divID =  $det['pr_div'];
      $scope.deptID = $det['pr_dept'];
      $scope.sectID = null;
      if($det['pr_status']=='N'){
        $scope.position = 'sh';
      }else if($det['pr_status']=='DPR' ){
        $scope.position = 'dvh';
      }else {
        $scope.position = 'hr';
      }


      console.log( $scope.position);
      $scope.isConfirmed = $det['is_confirmed'];

      $status = 'X';
  
      adminFactory.getPRApprover($scope.position,  $scope.userID,$scope.compID, $scope.deptID, $scope.divID, $scope.sectID,$scope.isConfirmed ).then(function(result){
        $scope.approver = result.data["approver_id"];
        $scope.approverAlt = result.data["approver_id_alt"];
        $scope.bothApprover = result.data["both_approver"];
        
        console.log("tommy",status)
      
      console.log("test10",$scope.userID,$scope.approver,$scope.approverAlt,$scope.position)
    
        
        $scope.bothApprover = result.data["both_approver"];
        console.log("isConfirmed",  $scope.isConfirmed,$scope.bothApprover);

     if(   ($scope.userID == $scope.approver && $scope.isConfirmed != 1) || ($scope.userID == $scope.approverAlt && $scope.isConfirmed != 2)){

            if($scope.bothApprover == '1'){
                $scope.isConfirmed = 3;
                $status = 'X';
            }else if($scope.bothApprover == '0' && $scope.isConfirmed == 0){
                  if($scope.approver == $scope.userID){
                      $scope.isConfirmed = 1;
                      $status = 'R';
                  }else if($scope.approverAlt == $scope.userID){
                      $scope.isConfirmed = 2;
                      $status = 'R';
                  }

            }else if($scope.bothApprover == '0' && $scope.isConfirmed == '1'){
                  $scope.isConfirmed = 3;
                  $status = 'X';
            }else if($scope.bothApprover == '0' && $scope.isConfirmed == '2'){
                  $scope.isConfirmed = 3;
                  $status = 'X';
            }
      
      $scope.isHr = 'Y';
      console.log($scope.userID,"==",$scope.approver,"approver");

      console.log($scope.userID,"==",$scope.approverAlt,"altapprover");
     }
     console.log($scope.isHr,"isHr");
	    console.log(authService.authentication.isHr, $scope.prDet.pr_status);
      console.log($scope.prDet);
      console.log(id, $status, $scope.userName, $scope.userID,$scope.isConfirmed, "ito yung isesend");

      if($det['pr_emp_status'] != 'R'){
        $det['pr_emp_type'] = "N/A";
        $det['pr_ass_to_proj'] = "N/A";
        $det['pr_proj_name'] = "N/A";
        $det['pr_under_probi'] = "N/A";
      }

      adminFactory.getBranch().then(function(result) {
        $scope.branch_list = result.data;
        console.log($scope.branch_list);
      })
  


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


      message = `<fieldset><div><h4><img src="contents/images/` + $det['pr_comp_id'] + `.png" /> &nbsp &nbsp PERSONNEL REQUISITION</h4></div><div class="col-xs-12 col-sm-12 col-md-2"><h5>PR ID </h5><input type="text" class="form-control input-sm" value="` + $det['id'] + `" readonly/></div><div class="col-xs-12 col-sm-12 col-md-4"><h5>Requisitioning Division</h5><input type="text" class="form-control input-sm" value="` + $det['pr_div_des'] + `" readonly/></div>
      <div class="col-xs-12 col-sm-12 col-md-6"><h5>Requisitioning Department</h5><input type="text" class="form-control input-sm" value="` + $det['pr_dept_des'] + `" readonly/></div>
      
        <div class="col-xs-12 col-sm-12 col-md-6"><h5>Position Title </h5><input type="text" class="form-control input-sm" value="` + $det['pr_position_des'] + `" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Status </h5><input type="text" class="form-control input-sm" value="` + $scope.prStatus + `" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>If others </h5><input type="text" class="form-control input-sm" value="` + $det['pr_emp_oth_status'] + `" readonly/></div>


        <div class="col-xs-12 col-sm-12 col-md-3"><h5>Department</h5><input type="text" class="form-control input-sm" value="` + $det['pr_dept_des'] + `" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Division
        </h5><input type="text" class="form-control input-sm" value="` + $det['pr_div_des'] + `" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Section</h5><input type="text" class="form-control input-sm" value="` + $det['sect_name'] + `" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Location </h5><input type="text" class="form-control input-sm" value="` + $scope.branchCode +' ' + $scope.branchName + `" readonly/></div> 

        
        <div class="col-xs-12 col-sm-12 col-md-3"><h5>Employment Type</h5><input type="text" class="form-control input-sm" value="` + $det['pr_emp_type'] + `" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Under Probation
        </h5><input type="text" class="form-control input-sm" value="` + $det['pr_under_probi'] + `" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Assigned To Project </h5><input type="text" class="form-control input-sm" value="` + $det['pr_ass_to_proj'] + `" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Project Name </h5><input type="text" class="form-control input-sm" value="` + $det['pr_proj_name'] + `" readonly/></div> 


        <div class="col-xs-12 col-sm-12 col-md-3"><h5>Date Needed </h5><input type="text" class="form-control input-sm" value="` + $det['pr_date_need'] + `" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>No. Required </h5><input type="text" class="form-control input-sm" value="` + $det['pr_num_rqrd'] + `" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Age Range </h5><input type="text" class="form-control input-sm" value="` + $det['pr_age_range'] + `" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Sex </h5><input type="text" class="form-control input-sm" value="` + $det['pr_sex'] + `" readonly/></div> 
        <div class="col-xs-12 col-sm-12 col-md-12"><h5>Reason for Request</h5><input type="text" class="form-control input-sm" value="` + $det['pr_reason_rqst'] + `" readonly/></div>
        <div class="col-xs-12 col-sm-12 col-md-12"><h5></h5><input type="text" class="form-control input-sm" value="` + $det['pr_reason_rqst_dtl'] + `" readonly/></div>
        <div class="col-xs-12 col-sm-12 col-md-12"><br/></div><div class="page-header"><h5>Job Specification</h5></div>
        <div class="col-xs-12 col-sm-12 col-md-2"><h5>EDUCATION</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="` + $det['pr_educ1'] + `" readonly/><br/><input type="text" class="form-control input-sm" value="` + $det['pr_educ2'] + `" readonly/><br/><input type="text" class="form-control input-sm" value="` + $det['pr_educ3'] + `" readonly/><br/></div>
        <div class="col-xs-12 col-sm-12 col-md-2"><h5>WORK EXPERIENCE</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="` + $det['pr_wrk_exp1'] + `" readonly/><br/><input type="text" class="form-control input-sm" value="` + $det['pr_wrk_exp2'] + `" readonly/><br/><input type="text" class="form-control input-sm" value="` + $det['pr_wrk_exp3'] + `" readonly/><br/></div>
        <div class="col-xs-12 col-sm-12 col-md-2"><h5>LICENSING REQUIREMENTS</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="` + $det['pr_licensing_req1'] + `" readonly/><br/><input type="text" class="form-control input-sm" value="` + $det['pr_licensing_req2'] + `" readonly/><br/><input type="text" class="form-control input-sm" value="` + $det['pr_licensing_req3'] + `" readonly/><br/></div>
        <div class="col-xs-12 col-sm-12 col-md-2"><h5>SKILLS/ABILITIES</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="` + $det['pr_skills'] + `" readonly/><br/><input type="text" class="form-control input-sm" value="` + $det['pr_skills_1'] + `" readonly/><br/><input type="text" class="form-control input-sm" value="` + $det['pr_skills_2'] + `" readonly/><br/></div>
        <div class="col-xs-12 col-sm-12 col-md-2"><h5>PERSONAL CHARACTERISTICS</h5></div><div class="col-xs-12 col-sm-12 col-md-10"><input type="text" class="form-control input-sm" value="` + $det['pr_personal_char'] + `" readonly/><br/><input type="text" class="form-control input-sm" value="` + $det['pr_personal_char_1'] + `" readonly/><br/><input type="text" class="form-control input-sm" value="` + $det['pr_personal_char_2'] + `" readonly/></div>
        <div class="col-xs-12 col-sm-12 col-md-12" align="right"><br/></div>
        <div class="col-xs-12 col-sm-12 col-md-12" align="right">
        <button class="btn btn-primary" ng-if="prDet.pr_status == 'X'" ng-click="printPR(prDet, prStatus)">Print</button> &nbsp; <button class="btn btn-danger" ng-if="prDet.pr_status == 'X' && (prDet.pr_emp_status == 'A' || prDet.pr_emp_status == 'OTH')" ng-click="closePR(prDet.id)">Close this PR</button></div>
        </fieldset>`;
	
      var template = angular.element(message);
      var linkFn = $compile(template);
      var html = linkFn($scope);

      bootbox.dialog({
        size: "large",
        message: html
      });

    // <button class="btn btn-primary" ng-show=" isHr == 'Y' && prDet.pr_status == 'R'" ng-click="receivePR(prDet.id)">Receive</button> &nbsp; 



      /*if($det['pr_status'] == 'DPR'){
        bootbox.dialog({
        animate: true,
        size:"large",
        message: '<fieldset><div><h4><img src="contents/images/' + $det['pr_comp_id'] + '.png" /> &nbsp &nbsp PERSONNEL REQUISITION</h4></div><div class="col-xs-12 col-sm-12 col-md-6"><h5>Requisitioning Division </h5><input type="text" class="form-control input-sm" value="' + $det['pr_div_des'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-6"><h5>Requisitioning Department </h5><input type="text" class="form-control input-sm" value="' + $det['pr_dept_des'] + '" readonly/></div>' + 
        '<div class="col-xs-12 col-sm-12 col-md-6"><h5>Position Title </h5><input type="text" class="form-control input-sm" value="'+ $det['pr_position_des'] +'" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Status </h5><input type="text" class="form-control input-sm" value="'+ $status +'" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>If others </h5><input type="text" class="form-control input-sm" value="' + $det['pr_emp_oth_status'] + '" readonly/></div>' + 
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
          recieved: {
            label: "Recieved",
            className: "btn btn-primary",
            callback: function() {
                $status = "R";
                bootbox.confirm("Are you sure you want to recieve this application?", function(ans){
                  if(ans == true){
                    //console.log("Requestor: " + rqstr + ", Requestor Date: " + rqstDate + ", userName: " + $scope.userName + ", " + ", userID: " + $scope.userID + ", position Des: " + $det['pr_position_des'] + ", num required: " + $det['pr_num_rqrd'] + ", COMP ID: " + $det['pr_comp_id']);
                    adminFactory.updatePR(id, $status, $scope.userName, $scope.userID).then(function(results){
                      adminFactory.emailPRForApproval(rqstr, rqstDate, $scope.userName, $scope.userID, $det['pr_position_des'], $det['pr_num_rqrd'], $scope.compID).success(function(res){
                        console.log(res);
                        bootbox.alert(" " + res);
                      }).error(function(){
                        console.log("error");
                      });
                    
                    getPR($scope.search.statusType);
                    })
                  }
                })
                  
                return true;
            }
          },
          print: {
            label: "Print",
            className: "btn btn-primary",
            callback: function() {
                newWin= window.open("");
                newWin.document.write('<html><head><style>table, th, td { border-collapse: collapse; font-size: 90%;} </style></head>' + 
                '<body><div><img src="contents/images/' + $det['pr_comp_id'] + '.png" /> &nbsp &nbsp PERSONNEL REQUISITION</div><br/><table width="100%" border="1"><tr style="height:30px"><td width="50%" colspan="2">Requisitioning Division: ' + $det['pr_div_des'] + '</td><td width="50%" colspan="2">Requisitioning Department: ' + $det['pr_dept_des'] + '</td></tr>'+
                '<tr style="height:30px"><td width="50%" colspan="2">Position Title: ' + $det['pr_position_des'] + '</td><td width="50%" colspan="2">Status: ' + $status + '&nbsp &nbsp' + $det['pr_emp_oth_status'] + '</td></tr>'+
                '<tr style="height:30px"><td width="25%">Date Needed: ' + $det['pr_date_need'] + '</td><td width="25%">Number Required: ' + $det['pr_num_rqrd'] + '</td><td width="25%">Age Range: ' + $det['pr_age_range'] + '</td><td width="25%">Sex: ' + $det['pr_sex'] + '</td></tr>'+
                '<tr><td width="100%" colspan="4">Reason for Request: <br/> &nbsp &nbsp &nbsp &nbsp &nbsp &nbsp' + $det['pr_reason_rqst'] + ' <br/> &nbsp</td></tr>' +
                '<tr><td width="100%" colspan="4"><br/>JOB SPECIFICATION <br/><br/><table width="100%" border="0" style="font-size:15px">' + 
                '<tr><td width="35%">EDUCATION</td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_educ1']) + '<br/> </td><td width="3%"></td></tr>' +
                '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_educ2']) + '<br/> </td><td width="3%"></td></tr>' +
                '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_educ3']) + '<br/> </td><td width="3%"></td></tr>' +
                '<tr><td width="35%"><br/>WORK EXPERIENCE</td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;"><br/>' + nullCheck($det['pr_wrk_exp1']) + '<br/> </td><td width="3%"></td></tr>' +
                '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_wrk_exp2']) + '<br/> </td><td width="3%"></td></tr>' +
                '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_wrk_exp3']) + '<br/> </td><td width="3%"></td></tr>' +
                '<tr><td width="35%"><br/>LICENSING REQUIREMENTS</td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;"><br/>' + nullCheck($det['pr_licensing_req1']) + '<br/> </td><td width="3%"></td></tr>' +
                '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_licensing_req2']) + '<br/> </td><td width="3%"></td></tr>' +
                '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_licensing_req3']) + '<br/> </td><td width="3%"></td></tr>' +
                '<tr><td width="35%"><br/>SKILLS/ABILITIES</td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;"><br/>' + nullCheck($det['pr_skills']) + '<br/> </td><td width="3%"></td></tr>' +
                '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_skills_1']) + '<br/> </td><td width="3%"></td></tr>' +
                '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_skills_2']) + '<br/> </td><td width="3%"></td></tr>' +
                '<tr><td width="35%"><br/>PERSONAL CHARACTERISTICS</td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;"><br/>' + nullCheck($det['pr_personal_char']) + '<br/> </td><td width="3%"></td></tr>' +
                '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_personal_char_1']) + '<br/> </td><td width="3%"></td></tr>' +
                '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_personal_char_2']) + '<br/> </td><td width="3%"></td></tr>' +
                '</table><br/><br/></td></tr>' +
                '<tr><td colspan="4"><table width="100%" style="font-size:15px; height:70px" ><tr><td align="right"><br/>Requested by: </td><td align="center"><br/><u>&nbsp &nbsp &nbsp ' + $det['pr_req_by'] + ' &nbsp &nbsp &nbsp </u><br/> Signature Over Printed Name</td><td align="right"><br/>Recommended by: </td><td align="center"><br/><u>&nbsp &nbsp &nbsp ' + nullCheck($det['pr_rcmd_by']) + ' &nbsp &nbsp &nbsp </u><br/> Signature Over Printed Name</td></tr></table></td></tr>' +
                '<tr><td colspan="4" align="center"><br/>FOR HR USE ONLY <table width="100%" style="font-size:15px"><tr><td align="center"><br/>Date: ___________________</td><td align="center"><br/>Recommending Approval <br/><br/> _______________________ <br/> OD - HR Manager <br/> Signature Over Printed Name </td><td align="center"><br/>Approved by <br/><br/> _______________________ <br/> President <br/> Signature Over Printed Name </td></tr>' +
                '<tr><td colspan="3" align="right" style="font-size:10px;""><br/>Form No. HRM-006(Rev. 2, effective 20 February 2006)</td></tr></table></td></tr></table>' +
                '</body></html>');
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
      }else{
        bootbox.dialog({
        animate: true,
        size:"large",
        message: '<fieldset><div><h4><img src="contents/images/' + $det['pr_comp_id'] + '.png" /> &nbsp &nbsp PERSONNEL REQUISITION</h4></div><div class="col-xs-12 col-sm-12 col-md-6"><h5>Requisitioning Division </h5><input type="text" class="form-control input-sm" value="' + $det['pr_div_des'] + '" readonly/></div><div class="col-xs-12 col-sm-12 col-md-6"><h5>Requisitioning Department </h5><input type="text" class="form-control input-sm" value="' + $det['pr_dept_des'] + '" readonly/></div>' + 
        '<div class="col-xs-12 col-sm-12 col-md-6"><h5>Position Title </h5><input type="text" class="form-control input-sm" value="'+ $det['pr_position_des'] +'" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>Status </h5><input type="text" class="form-control input-sm" value="'+ $status +'" readonly/></div><div class="col-xs-12 col-sm-12 col-md-3"><h5>If others </h5><input type="text" class="form-control input-sm" value="' + $det['pr_emp_oth_status'] + '" readonly/></div>' + 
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
          print: {
            label: "Print",
            className: "btn btn-primary",
            callback: function() {
                newWin= window.open("");
                newWin.document.write('<html><head><style>table, th, td { border-collapse: collapse; font-size: 90%;} </style></head>' + 
                '<body><div><img src="contents/images/' + nullCheck($scope.compID) + '.png" /> &nbsp &nbsp PERSONNEL REQUISITION</div><br/><table width="100%" border="1"><tr style="height:30px"><td width="50%" colspan="2">Requisitioning Division: ' + nullCheck($det['pr_div_des']) + '</td><td width="50%" colspan="2">Requisitioning Department: ' + nullCheck($det['pr_dept_des']) + '</td></tr>'+
                '<tr style="height:30px"><td width="50%" colspan="2">Position Title: ' + nullCheck($det['pr_position_des']) + '</td><td width="50%" colspan="2">Status: ' + $status + '&nbsp &nbsp' + nullCheck($det['pr_emp_oth_status']) + '</td></tr>'+
                '<tr style="height:30px"><td width="25%">Date Needed: ' + nullCheck($det['pr_date_need']) + '</td><td width="25%">Number Required: ' + nullCheck($det['pr_num_rqrd']) + '</td><td width="25%">Age Range: ' + nullCheck($det['pr_age_range']) + '</td><td width="25%">Sex: ' + nullCheck($det['pr_sex']) + '</td></tr>'+
                '<tr><td width="100%" colspan="4">Reason for Request: <br/> &nbsp &nbsp &nbsp &nbsp &nbsp &nbsp' + nullCheck($det['pr_reason_rqst']) + ' <br/> &nbsp</td></tr>' +
                '<tr><td width="100%" colspan="4"><br/>JOB SPECIFICATION <br/><br/><table width="100%" border="0" style="font-size:15px">' + 
                '<tr><td width="35%">EDUCATION</td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_educ1']) + '<br/> </td><td width="3%"></td></tr>' +
                '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_educ2']) + '<br/> </td><td width="3%"></td></tr>' +
                '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_educ3']) + '<br/> </td><td width="3%"></td></tr>' +
                '<tr><td width="35%"><br/>WORK EXPERIENCE</td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;"><br/>' + nullCheck($det['pr_wrk_exp1']) + '<br/> </td><td width="3%"></td></tr>' +
                '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_wrk_exp2']) + '<br/> </td><td width="3%"></td></tr>' +
                '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_wrk_exp3']) + '<br/> </td><td width="3%"></td></tr>' +
                '<tr><td width="35%"><br/>LICENSING REQUIREMENTS</td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;"><br/>' + nullCheck($det['pr_licensing_req1']) + '<br/> </td><td width="3%"></td></tr>' +
                '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_licensing_req2']) + '<br/> </td><td width="3%"></td></tr>' +
                '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_licensing_req3']) + '<br/> </td><td width="3%"></td></tr>' +
                '<tr><td width="35%"><br/>SKILLS/ABILITIES</td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;"><br/>' + nullCheck($det['pr_skills']) + '<br/> </td><td width="3%"></td></tr>' +
                '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_skills_1']) + '<br/> </td><td width="3%"></td></tr>' +
                '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_skills_2']) + '<br/> </td><td width="3%"></td></tr>' +
                '<tr><td width="35%"><br/>PERSONAL CHARACTERISTICS</td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;"><br/>' + nullCheck($det['pr_personal_char']) + '<br/> </td><td width="3%"></td></tr>' +
                '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_personal_char_1']) + '<br/> </td><td width="3%"></td></tr>' +
                '<tr><td width="35%"></td><td width="62%" style ="border-bottom: 1px solid #000; padding: 0px 7px;">' + nullCheck($det['pr_personal_char_2']) + '<br/> </td><td width="3%"></td></tr>' +
                '</table><br/><br/></td></tr>' +
                '<tr><td colspan="4"><table width="100%" style="font-size:15px; height:70px" ><tr><td align="right"><br/>Requested by: </td><td align="center"><br/><u>&nbsp &nbsp &nbsp ' + nullCheck($det['pr_req_by']) + ' &nbsp &nbsp &nbsp </u><br/> Signature Over Printed Name</td><td align="right"><br/>Recommended by: </td><td align="center"><br/><u>&nbsp &nbsp &nbsp ' + nullCheck($det['pr_rcmd_by']) + ' &nbsp &nbsp &nbsp </u><br/> Signature Over Printed Name</td></tr></table></td></tr>' +
                '<tr><td colspan="4" align="center"><br/>FOR HR USE ONLY <table width="100%" style="font-size:15px"><tr><td align="center"><br/>Date: ___________________</td><td align="center"><br/>Recommending Approval <br/><br/> _______________________ <br/> OD - HR Manager <br/> Signature Over Printed Name </td><td align="center"><br/>Approved by <br/><br/> _______________________ <br/> President <br/> Signature Over Printed Name </td></tr>' +
                '<tr><td colspan="3" align="right" style="font-size:10px;""><br/>Form No. HRM-006(Rev. 2, effective 20 February 2006)</td></tr></table></td></tr></table>' +
                '</body></html>');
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
          },
          closePR: {
            label: "Close this PR",
            className: "btn btn-danger",
            callback: function() {
                $scope.closePR(id);
                return true;
            }
          }
        }
        });
      }
      */
    });
    
  });
  }


})



app.controller("absentReports", function($scope, $rootScope, adminFactory) {

  $scope.absentSummary = [];
  $scope.from = new Date();
  $scope.to = new Date();

  $scope.retrieveAbsent = function(from, to, company) {
    from = moment(from).format("YYYY-MM-DD");
    to = moment(to).format("YYYY-MM-DD");
    console.log(from, to, company);
    adminFactory.getAbsentSummary(from, to, company).then(function(result) {
      $scope.absentSummary = result.data;
    })
  }

  $scope.printAbsReports = function(items) {
    console.log(items);
    x = 0;
    $list = "";
    while (items.length > x) {
      $list = $list + "<tr><td>" + items[x].leave_date + "</td><td>" + items[x].emp_code + "</td><td>" + items[x].emp_name + "</td><td>" + items[x].leave_day_no + "</td><td>" + items[x].leave_remarks + "</td><td>" + items[x].with_pay + "</td></tr>";
      x++;
    }
    newWin = window.open("");
    newWin.document.write("<html><head><style>table, th, td {border-collapse: collapse; font-size:80%;} div { font-size:100%;}</style></head>" +
      "<body><div align='center'><h4>ABSENT SUMMARY REPORT </h4> Date From " + $scope.from + " to " + $scope.to + "<br/><br/>" +
      "<table class='table' width='100%' border='1'><tr><td><strong>Date</strong></td><td><strong>ID No</strong></td><td><strong>Name</strong></td><td><strong>Leave Days</strong></td><td><strong>Remarks</strong></td><td><strong>With Pay</strong></td></tr><tr>" + $list + "</tr></table><br/>" +
      "</div></body></html>");
    newWin.print();
    newWin.close();
  }
})



app.controller("pmesReports", function($scope, $rootScope, adminFactory, $compile, authService, Excel, $timeout) {

  $today = moment().format("YYYY-MM-DD");
  $scope.ePmesList = [];
  $scope.companies = [];
  $scope.position_titles = [];
  $scope.bell = false;
  $scope.pie = false;
  $scope.search = {
    reportType: 0,
    employee: [],
    company: 0,
    department: 0,
    division: 0,
    review_type: 'A',
    adjectival: 'OUTSTANDING',
    remarks: 'PASSED',
    period_from: $today,
    period_to: $today,
    evaluated_by: [],
    approved_by: [],
    filter: 0
  };

  $scope.aspacDept = [];
  $scope.sliDept = [];
  $scope.alkDept = [];
  $scope.awliDept = [];

  $scope.aspacDiv = [];
  $scope.sliDiv = [];
  $scope.alkDiv = [];
  $scope.awliDiv = [];

  $scope.aspacPos = [];
  $scope.sliPos = [];
  $scope.alkPos = [];
  $scope.awliPos = [];

  $scope.filters = [{
    id: 0,
    value: "Employee"
  }, {
    id: 1,
    value: "Position Title"
  }, {
    id: 2,
    value: "Company"
  }, {
    id: 3,
    value: "Department"
  }, {
    id: 4,
    value: "Division"
  }, {
    id: 5,
    value: "Type of Review"
  }, {
    id: 6,
    value: "Adjectival Rating"
  }, {
    id: 7,
    value: "Evaluated by"
  }, {
    id: 8,
    value: "Approved by"
  }, {
    id: 9,
    value: "Remarks"
  }, {
    id: 10,
    value: "Status"
  }];
  $scope.reportTypes = [];

  init();

  function init() {
    $scope.search.status = "ALL";
    companyList();
    console.log(authService.authentication.isHr);
    if (authService.authentication.isHr || authService.authentication.position == 'ch' || authService.authentication.userType == 'payroll' || authService.authentication.isAdmin) {
      $scope.reportTypes = [{
        id: 0,
        value: "ePMES Summary Report"
      }, {
        id: 1,
        value: "PMES Competency Summary Report"
      }, ];
      console.log($scope.reportTypes);
      adminFactory.getMyEmployees("").then(function(result) {
        console.log(result.data);
        $scope.employees = result.data;
      })
    } else {
      $scope.reportTypes = [{
        id: 1,
        value: "PMES Competency Summary Report"
      }, ];
      $scope.filters = [{
        id: 0,
        value: "Employee"
      }, {
        id: 1,
        value: "Position Title"
      }, {
        id: 4,
        value: "Division"
      }, {
        id: 5,
        value: "Type of Review"
      }, {
        id: 10,
        value: "Status"
      }];
      console.log($scope.reportTypes);
      $scope.search.reportType = 1;
      console.log("here " + $scope.search.reportType);
      adminFactory.getMyEmployees(authService.authentication.userAccount).then(function(result) {
        console.log(result.data);
        $scope.employees = result.data;
      })
    }

    adminFactory.getEvaluators().then(function(result) {
      $scope.evaluators = result.data;
    })
    adminFactory.getPMESApprovers().then(function(result) {
      $scope.pmesApprovers = result.data;
    })
    adminFactory.getPositionTitles().then(function(result) {

      x = 0;
      while (result.data.length > x) {
        if (result.data[x].comp_prefix == 'ASPAC') {
          $scope.aspacPos.push({
            id: result.data[x].position_id,
            position_name: result.data[x].position_name
          });
        } else if (result.data[x].comp_prefix == 'SUPERHAWK') {
          $scope.sliPos.push({
            id: result.data[x].position_id,
            position_name: result.data[x].position_name
          });
        } else if (result.data[x].comp_prefix == 'ALKHEMY') {
          $scope.alkPos.push({
            id: result.data[x].position_id,
            position_name: result.data[x].position_name
          });
        } else if (result.data[x].comp_prefix == 'AWLI') {
          $scope.awliPos.push({
            id: result.data[x].position_id,
            position_name: result.data[x].position_name
          });
        }
        x++;
      }
    })
    adminFactory.getDivisionList2().then(function(result) {
      //$scope.divisions = result.data;
      x = 0;
      while (result.data.length > x) {
        if (result.data[x].comp_prefix == 'ASPAC') {
          $scope.aspacDiv.push({
            id: result.data[x].id,
            dept_name: result.data[x].dept_name
          });
        } else if (result.data[x].comp_prefix == 'SUPERHAWK') {
          $scope.sliDiv.push({
            id: result.data[x].id,
            dept_name: result.data[x].dept_name
          });
        } else if (result.data[x].comp_prefix == 'ALKHEMY') {
          $scope.alkDiv.push({
            id: result.data[x].id,
            dept_name: result.data[x].dept_name
          });
        } else if (result.data[x].comp_prefix == 'AWLI') {
          $scope.awliDiv.push({
            id: result.data[x].id,
            dept_name: result.data[x].dept_name
          });
        }
        x++;
      }
    })
    /*adminFactory.getDepartmentList(authService.authentication.rtable, authService.authentication.rno, 0).then(function(result){
       $scope.departments = result.data;
    })*/
    adminFactory.getDepartmentList2().then(function(result) {
      //$scope.departments = result.data;
      //console.log($scope.divisions);
      x = 0;
      while (result.data.length > x) {
        if (result.data[x].comp_prefix == 'ASPAC') {
          $scope.aspacDept.push({
            id: result.data[x].id,
            dept_name: result.data[x].dept_name
          });
        } else if (result.data[x].comp_prefix == 'SUPERHAWK') {
          $scope.sliDept.push({
            id: result.data[x].id,
            dept_name: result.data[x].dept_name
          });
        } else if (result.data[x].comp_prefix == 'ALKHEMY') {
          $scope.alkDept.push({
            id: result.data[x].id,
            dept_name: result.data[x].dept_name
          });
        } else if (result.data[x].comp_prefix == 'AWLI') {
          $scope.awliDept.push({
            id: result.data[x].id,
            dept_name: result.data[x].dept_name
          });
        }
        x++;
      }

    })
    $scope.ePmesList = [];

  }

  $scope.closeModal = function() {
    bootbox.hideAll();
  }

  $scope.showFilter = function() {
    var tplCrop = `
      <script type="text/ng-template" id="customTemplate.html">
        <a>
            <img ng-src="contents/images/employees/{{match.model.emp_code}}.jpg" on-error-src="contents/images/face.jpg" width="50">
            <span bind-html-unsafe="match.label | typeaheadHighlight:query" style="color: black;"></span>
        </a>
      </script>
      <fieldset>
        <div class="col-md-12">
          <strong>Report Type:</strong>
          <select class="form-control" ng-model="search.reportType">
            <option value="0">ePMES Summary Report</option>
            <option value="1">PMES Competency Summary Report</option>
          </select>
        </div>
        <div class="col-md-12">
          <strong>Employee:</strong>
          <input type="text" class="form-control" ng-model="search.employee" typeahead="emp as emp.emp_name2 for emp in employees | filter:{emp_name2:$viewValue}" typeahead-template-url="customTemplate.html" typeahead-editable="false"/>
        </div>
        <div class="col-md-4">
          <strong>Company:</strong>
          <select class="form-control input-sm" ng-change="filt(search.company)" ng-model="search.company" ng-options="c.id as c.comp_name for c in companies"></select>
        </div>
        <div class="col-md-4">
          <strong>Department:</strong>
          <select class="form-control input-sm" ng-model="search.department" ng-model="search.department" ng-change="filt2(search.department)" ng-options="c.id as c.d_name for c in departments"></select>
        </div>
        <div class="col-md-4">
          <strong>Division:</strong>
          <select class="form-control input-sm" ng-model="search.division" ng-options="c.id as c.d_name for c in divisions"></select>
        </div>
        <div class="col-md-4">
          <strong>Type of Review:</strong>
          <select class="form-control input-sm" ng-model="search.review_type">
            <option value="1">Annual</option>
            <option value="0">Semi-Annual</option>
          </select>
        </div>
        <div class="col-md-4">
          <strong>Adjectival Rating:</strong>
          <select class="form-control input-sm" ng-model="search.adjectival">
            <option value="0">OUTSTANDING</option>
            <option value="1">VERY-SATISFACTORY</option>
            <option value="2">SATISFACTORY</option>
            <option value="3">UNSATISFACTORY</option>
            <option value="4">POOR</option>
          </select>
        </div>
        <div class="col-md-4">
          <strong>Remarks:</strong>
          <select class="form-control input-sm" ng-model="search.remarks">
            <option value="0">PASSED</option>
            <option value="1">FAILED</option>
          </select>
        </div>
        <div class="col-md-6">
          <strong>Rating Period:</strong>
          <input type="date" date-format class="form-control" ng-model="search.period_from"/>
        </div>
        <div class="col-md-6">
          <br/>
          <input type="date" date-format class="form-control" ng-model="search.period_to"/>
        </div>
        <div class="col-md-6">
          <strong>Evaluated by:</strong>
          <input type="text" class="form-control" ng-model="search.evaluated_by" typeahead="emp as emp.emp_name2 for emp in evaluators | filter:{emp_name2:$viewValue}" typeahead-template-url="customTemplate.html" typeahead-editable="false"/>
        </div>
        <div class="col-md-6">
          <strong>Approved by:</strong>
          <input type="text" class="form-control" ng-model="search.approved_by" typeahead="emp as emp.emp_name2 for emp in pmesApprovers | filter:{emp_name2:$viewValue}" typeahead-template-url="customTemplate.html" typeahead-editable="false"/>
        </div>
        <div class="col-md-12" align="right">
          <br/>
          <button class="btn btn-danger" ng-click="closeModal()">Cancel</button>
          <button class="btn btn-primary" ng-click="generateReport(search)">Search</button>
        </div>
      </fieldset>`;

    var template = angular.element(tplCrop);
    var linkFn = $compile(template);
    var html = linkFn($scope);

    bootbox.dialog({
      message: html
    });
  }

  function companyList() {

    $scope.companies = [];
    $scope.company = '0';
    adminFactory.companyList().then(function(results) {
      $comp = results.data;
      $companyLenght = results.data.length - 1;
      while ($companyLenght >= 0) {
        $scope.companies.push({
          'id': $comp[$companyLenght].id,
          'comp_name': $comp[$companyLenght].comp_name
        });
        $companyLenght--;
      }
      console.log($scope.companies);
    })
  }

  /*$scope.filt = function(id){
    console.log(id);
    $scope.departments = [{'id': '0', 'd_name': 'All'}];
    $scope.search.department = 0;
    $scope.divisions = [{'id': '0', 'd_name': 'All'}];
    $scope.search.division = 0;

  adminFactory.departmentList(id).then(function(result){
        $dept = result.data;
        $deptLenght = result.data.length - 1;
        console.log(result);
        while($deptLenght >= 0){
          $scope.departments.push({
            'id': $dept[$deptLenght].id,
            'd_name': $dept[$deptLenght].d_name
          });
          $deptLenght--;
        }
      })
  }

  $scope.filt2 = function(id){
    console.log(id);
    $scope.divisions = [{'id': '0', 'd_name': 'All'}];
    $scope.search.division = 0;
    adminFactory.divisionList(id).then(function(result){
        $div = result.data;
        $divLenght = result.data.length - 1;
        console.log(result);

        while($divLenght >= 0){
          $scope.divisions.push({
            'id': $div[$divLenght].id,
            'd_name': $div[$divLenght].di_name
          });
          $divLenght--;
        }
      })
  }*/

  function generateBellChart(data) {
    x = 0;
    labels = ['POOR', 'UNSATISFACTORY', 'SATISFACTORY', 'VERY-SATISFACTORY', 'OUTSTANDING'];
    values = [];

    while (data.length > x) {
      values.push(data[x].distribution.toFixed(2));
      x++;
    }
    presets = window.chartColors;
    utils = Samples.utils;
    if (window.myBell) {
      window.myBell.config.data.labels = labels;
      window.myBell.config.data.datasets[0].data = values;
      window.myBell.update();
    } else {
      $scope.bell = true;
      var ctx = document.getElementById('bellChart').getContext('2d');
      Chart.defaults.scale.ticks.beginAtZero = true;
      window.myBell = new Chart(ctx, {
        type: 'line',
        data: {
          labels: labels,
          datasets: [{
            label: 'Ratings',
            /*backgroundColor: presets.blue,*/
            borderColor: presets.blue,
            data: values
          }]
        },
        options: {
          responsive: true,
          legend: {
            position: 'bottom',
          },
          title: {
            display: true,
            text: "Bell Curve Chart (Ratings)"
          }
        }
      });
    }

  }

  function generateBarChart(os, vs, s, us, p) {
    x = 0;
    labels = ['POOR', 'UNSATISFACTORY', 'SATISFACTORY', 'VERY-SATISFACTORY', 'OUTSTANDING'];
    values = [os, vs, s, us, p];

    presets = window.chartColors;
    utils = Samples.utils;
    if (window.myBar) {
      window.myBar.config.data.datasets[0].data = values;
      window.myBar.update();
    } else {
      var ctx = document.getElementById('barChart').getContext('2d');
      Chart.defaults.scale.ticks.beginAtZero = true;
      window.myBar = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: labels,
          datasets: [{
            label: 'Employees',
            backgroundColor: [
              window.chartColors.red,
              window.chartColors.orange,
              window.chartColors.yellow,
              window.chartColors.green,
              window.chartColors.blue
            ],
            data: values
          }]
        },
        options: {
          responsive: true,
          legend: {
            display: false,
            position: 'top',
          },
          title: {
            display: true,
            text: "Bar Chart (Employee Ratings)"
          }
        }
      });
    }

  }

  function generatePieChart(os, vs, s, us, p) {
    if (window.myPie) {
      window.myPie.config.data.datasets[0].data = [os, vs, s, us, p];
      window.myPie.update();
    } else {
      $scope.pie = true;
      var config = {
        type: 'pie',
        data: {
          datasets: [{
            data: [os, vs, s, us, p],
            backgroundColor: [
              window.chartColors.blue,
              window.chartColors.green,
              window.chartColors.yellow,
              window.chartColors.orange,
              window.chartColors.red,
            ],
            label: 'Dataset 1'
          }],
          labels: [
            'OUTSTANDING',
            'VERY-SATISFACTORY',
            'SATISFACTORY',
            'UNSATISFACTORY',
            'POOR'
          ]
        },
        options: {
          responsive: true,
          title: {
            display: true,
            text: "Pie Chart (Adjectival Ratings)"
          }
        }
      };

      var ctx = document.getElementById('pieChart').getContext('2d');
      window.myPie = new Chart(ctx, config);
    }
  }

  $scope.generateReport = function(search) {
    console.log(search);
    if (search.reportType == 0) {
      $scope.ePmesList = [];
      adminFactory.ePMESReport(search).then(function(result) {
        console.log(result);
        $scope.ePmesList = result.data;
        /*if($scope.ePmesList.length > 1){
          x = 0;
          $arrayData = [];
          while($scope.ePmesList.length > x){
            $arrayData.push(parseFloat($scope.ePmesList[x].weighted_score));
            x++;
          }
          console.log($arrayData);
          adminFactory.bellChartData($arrayData).then(function(result){
            $scope.barChartData = result.data;
            generateBarChart($scope.barChartData);
          })
        }else{
          values = [0, 0, 0, 0, 0];
          window.myBar.config.data.datasets[0].data = values;
          window.myBar.update();
        }*/
        x = 0;
        os = 0;
        vs = 0;
        s = 0;
        us = 0;
        p = 0;

        while ($scope.ePmesList.length > x) {
          if ($scope.ePmesList[x].adjectival == 'OUTSTANDING') {
            os++;
          } else if ($scope.ePmesList[x].adjectival == 'VERY SATISFACTORY') {
            vs++;
          } else if ($scope.ePmesList[x].adjectival == 'SATISFACTORY') {
            s++;
          } else if ($scope.ePmesList[x].adjectival == 'UNSATISFACTORY') {
            us++;
          } else if ($scope.ePmesList[x].adjectival == 'POOR') {
            p++;
          }
          x++;
        }

        generatePieChart(os, vs, s, us, p);
        generateBarChart(p, us, s, vs, os);
      })
    } else {
      console.log(authService.authentication.userType);
      if (authService.authentication.userType == 'hr-admin') {
        adminFactory.PMESReport1(search).then(function(result) {
          $scope.PmesList = result.data;
          console.log($scope.PmesList);
        })
      } else if (authService.authentication.position == 'ch') {
        adminFactory.PMESReport1(search).then(function(result) {
          $scope.PmesList = result.data;
          console.log($scope.PmesList);
        })
      } else {
        adminFactory.getMyEmployees(authService.authentication.userAccount).then(function(result) {
          console.log(result.data);
          $emps = "";
          x = 0;
          while (result.data.length > x) {
            $emps = "'" + result.data[x].emp_code + "'," + $emps;
            x++;
          }
          console.log($emps.substring(0, $emps.length - 1));
          adminFactory.PMESReport2(search, $emps.substring(0, $emps.length - 1)).then(function(result2) {
            $scope.PmesList = result2.data;
            console.log($scope.PmesList);
          })
        })

      }


    }

  }

  $scope.ePMESExcel = function(datas) {

    var exportHref = Excel.tableToExcel(datas, 'ePMES Summary Report');
    $timeout(function() {
      var link = document.createElement('a');
      link.download = "ePMES Summary Report.xls";
      link.href = exportHref;
      link.click();
      //location.href = exportHref;
    }, 100);
  }
  $scope.PMESExcel = function(datas) {

    var exportHref = Excel.tableToExcel(datas, 'PMES Competency Summary Report');
    $timeout(function() {
      var link = document.createElement('a');
      link.download = "PMES Competency Summary Report.xls";
      link.href = exportHref;
      link.click();
      //location.href = exportHref;
    }, 100);
  }

  $scope.changeReportType = function(reportType) {
    if (reportType == 0) {
      $scope.filters = [{
        id: 0,
        value: "Employee"
      }, {
        id: 1,
        value: "Position Title"
      }, {
        id: 2,
        value: "Company"
      }, {
        id: 3,
        value: "Department"
      }, {
        id: 4,
        value: "Division"
      }, {
        id: 5,
        value: "Type of Review"
      }, {
        id: 6,
        value: "Adjectival Rating"
      }, {
        id: 7,
        value: "Evaluated by"
      }, {
        id: 8,
        value: "Approved by"
      }, {
        id: 9,
        value: "Remarks"
      }];
    } else {
      $scope.filters = [{
        id: 0,
        value: "Employee"
      }, {
        id: 1,
        value: "Position Title"
      }, {
        id: 4,
        value: "Division"
      }, {
        id: 5,
        value: "Type of Review"
      }, {
        id: 10,
        value: "Status"
      }];
    }
  }
  $scope.propertyName = '';
  $scope.reverse = false;

  $scope.sortBy = function(propertyName) {
    $scope.reverse = ($scope.propertyName === propertyName) ? !$scope.reverse : true;
    $scope.propertyName = propertyName;
  };

  $scope.printEpmes = function(data) {
    console.log(data);
    x = 0;
    tr = "";
    while (data.length > x) {
      $review_type = '';
      if (data[x].review_type == 'A') {
        $review_type = 'ANNUAL';
      } else if (data[x].review_type == 'SA') {
        $review_type = 'SEMI-ANNUAL';
      } else {
        $review_type = 'OTHERS';
      }
      tr = tr + `
        <tr>
          <td style="border-bottom: 1px solid black">` + data[x].appraisee_id + `</td>
          <td style="border-bottom: 1px solid black">` + data[x].emp_lname + `</td>
          <td style="border-bottom: 1px solid black">` + data[x].emp_fname + `</td>
          <td style="border-bottom: 1px solid black">` + data[x].emp_mi + `</td>
          <td style="border-bottom: 1px solid black">` + data[x].position_name + `</td>
          <td style="border-bottom: 1px solid black">` + data[x].comp_prefix + `</td>
          <td style="border-bottom: 1px solid black">` + data[x].div_name + `</td>
          <td style="border-bottom: 1px solid black">` + data[x].dept_name + `</td>
          <td style="border-bottom: 1px solid black">` + $review_type + `</td>
          <td style="border-bottom: 1px solid black">` + data[x].period_from + ` - ` + data[x].period_to + `</td>
          <td style="border-bottom: 1px solid black">` + data[x].weighted_score + `</td>
          <td style="border-bottom: 1px solid black">` + data[x].adjectival + `</td>
          <td style="border-bottom: 1px solid black">` + data[x].appraiser_name + `</td>
          <td style="border-bottom: 1px solid black">` + data[x].approved_by + `</td>
          <td style="border-bottom: 1px solid black">` + data[x].remarks + `</td>
          <td style="border-bottom: 1px solid black">FINALIZED</td>
        </tr>
      `;
      x++;
    }

    var tplCrop = `
      <style>table, th, td { font-size:80%;} div { font-size:80%;}</style>
      <div align="center"><h3>ePMES Summary Report</h3></div>
      <table class="table">
        <tr>
          <td style="border-bottom: 1px solid black; valign: top; align: center;"><strong>ID</strong></td>
          <td style="border-bottom: 1px solid black; valign: top; align: center;"><strong>LAST NAME</strong></td>
          <td style="border-bottom: 1px solid black; valign: top; align: center;"><strong>FIRST NAME</strong></td>
          <td style="border-bottom: 1px solid black; valign: top; align: center;"><strong>MIDDLE NAME</strong></td>
          <td style="border-bottom: 1px solid black; valign: top; align: center;"><strong>POSITION TITLE</strong></td>
          <td style="border-bottom: 1px solid black; valign: top; align: center;"><strong>COMPANY</strong></td>
          <td style="border-bottom: 1px solid black; valign: top; align: center;"><strong>DIVISION</strong></td>
          <td style="border-bottom: 1px solid black; valign: top; align: center;"><strong>DEPARTMENT</strong></td>
          <td style="border-bottom: 1px solid black; valign: top; align: center;"><strong>TYPE OF REVIEW</strong></td>
          <td style="border-bottom: 1px solid black; valign: top; align: center;"><strong>RATING PERIOD</strong></td>
          <td style="border-bottom: 1px solid black; valign: top; align: center;"><strong>RATING</strong></td>
          <td style="border-bottom: 1px solid black; valign: top; align: center;"><strong>ADJECTIVAL RATING</strong></td>
          <td style="border-bottom: 1px solid black; valign: top; align: center;"><strong>EVALUATED BY</strong></td>
          <td style="border-bottom: 1px solid black; valign: top; align: center;"><strong>APPROVED BY</strong></td>
          <td style="border-bottom: 1px solid black; valign: top; align: center;"><strong>REMARKS</strong></td>
          <td style="border-bottom: 1px solid black; valign: top; align: center;"><strong>STATUS</strong></td>
        </tr>
         ` + tr + `
      </table>`;

    newWin = window.open("");
    newWin.document.write(tplCrop);
    newWin.print();
    newWin.close();
  }
  $scope.printComps = function(data) {
    console.log(data);
    x = 0;
    td = "";
    while (data.length > x) {
      td = td + `
          <tr>
            <td style="border-bottom: 1px solid black">` + data[x].appraisee_name + `</td>
            <td style="border-bottom: 1px solid black">` + data[x].position_name + `</td>
            <td style="border-bottom: 1px solid black">` + data[x].div_name + `</td>
            <td style="border-bottom: 1px solid black">` + data[x].c1 + `</td>
            <td style="border-bottom: 1px solid black">` + data[x].c2 + `</td>
            <td style="border-bottom: 1px solid black">` + data[x].c3 + `</td>
            <td style="border-bottom: 1px solid black">` + data[x].c4 + `</td>
            <td style="border-bottom: 1px solid black">` + data[x].c5 + `</td>
            <td style="border-bottom: 1px solid black">` + data[x].c6 + `</td>
            <td style="border-bottom: 1px solid black">` + data[x].c7 + `</td>
            <td style="border-bottom: 1px solid black">` + data[x].c8 + `</td>
            <td style="border-bottom: 1px solid black">` + data[x].c9 + `</td>
            <td style="border-bottom: 1px solid black">` + data[x].c10 + `</td>
            <td style="border-bottom: 1px solid black">` + data[x].c11 + `</td>
            <td style="border-bottom: 1px solid black">` + data[x].c12 + `</td>
            <td style="border-bottom: 1px solid black">` + data[x].c13 + `</td>
            <td style="border-bottom: 1px solid black">` + data[x].c14 + `</td>
            <td style="border-bottom: 1px solid black">` + data[x].c15 + `</td>
            <td style="border-bottom: 1px solid black">` + data[x].c16 + `</td>
            <td style="border-bottom: 1px solid black">` + data[x].status + `</td>
          </tr>
      `;
      x++;
    }
    var tplCrop = `<style>table, th, td { font-size:80%;} div { font-size:80%;}</style>
                  <div align="center"><h3>PMES Competency Summary Report</h3></div>
                  <table class="table">
                    <tr>
                      <td style="border-bottom: 1px solid black"><strong>NAME</strong></td>
                      <td style="border-bottom: 1px solid black"><strong>POSITION TITLE</strong></td>
                      <td style="border-bottom: 1px solid black"><strong>DIVISION</strong></td>
                      <td style="border-bottom: 1px solid black"><strong>CUSTOMER FOCUS</strong></td>
                      <td style="border-bottom: 1px solid black"><strong>ACCOUNTABILITY</strong></td>
                      <td style="border-bottom: 1px solid black"><strong>PROFESSIONAL KNOWLEDGE</strong></td>
                      <td style="border-bottom: 1px solid black"><strong>ADAPTABILITY</strong></td>
                      <td style="border-bottom: 1px solid black"><strong>STRESS MANAGEMENT</strong></td>
                      <td style="border-bottom: 1px solid black"><strong>EFFECTIVE COMMUNICATION</strong></td>
                      <td style="border-bottom: 1px solid black"><strong>TEAMWORK</strong></td>
                      <td style="border-bottom: 1px solid black"><strong>ANALYTIC/ CRITICAL THINKING/ SOUND JUDGEMENT</strong></td>
                      <td style="border-bottom: 1px solid black"><strong>INNOVATION/ CREATIVITY</strong></td>
                      <td style="border-bottom: 1px solid black"><strong>VALUES AND ETHICS</strong></td>
                      <td style="border-bottom: 1px solid black"><strong>SELF-MANAGEMENT/ SELF-DEVELOPMENT</strong></td>
                      <td style="border-bottom: 1px solid black"><strong>COMPLIANCE</strong></td>
                      <td style="border-bottom: 1px solid black"><strong>PLANNING AND ORGANIZING</strong></td>
                      <td style="border-bottom: 1px solid black"><strong>LEADERSHIP/ MANAGEMENT SKILLS</strong></td>
                      <td style="border-bottom: 1px solid black"><strong>STRATEGIC THINKING</strong></td>
                      <td style="border-bottom: 1px solid black"><strong>ENTREPRENEURIAL THINKING</strong></td>
                      <td style="border-bottom: 1px solid black"><strong>STATUS</strong></td>
                    </tr>
                    ` + td + `
                  <table>`;
    newWin = window.open("");
    newWin.document.write(tplCrop);
    newWin.print();
    newWin.close();
  }


})

app.controller('appliedLeaveReport', function($scope, $rootScope, $compile, adminFactory, authService, cfpLoadingBar, $state, Excel, $timeout) {
  $scope.userID = authService.authentication.userAccount;
  $scope.userName = authService.authentication.userFName + " " + authService.authentication.userMName + " " + authService.authentication.userLName;
  $scope.rtable = authService.authentication.rtable;
  $scope.rno = authService.authentication.rno;
  $today = moment().format("YYYY-MM-DD");

  $scope.from = $today;
  $scope.to = $today;
  $scope.appliedLeaves = [];
  $scope.searchName = "";
  init();

  function init() {
    cfpLoadingBar.start();
    var authData = [];
    authService.fillAuthData();
    authData = authService.authentication;
    if (authData.isAuth && (authData.isHr || authData.isPayroll || authData.isAdmin)) {
      //Allow 
    } else {
      //bootbox.alert("You are not Authorized to access the page!", function() { return true; });
      //$state.go('home'); 
    }
  }

  $scope.retrieve = function(name) {
    $scope.appliedLeaves = [];
    console.log(name);
    adminFactory.getAppliedLeaveReport(name).then(function(result) {
      //$scope.appliedLeaves = result.data;
      $x = 0;
      while (result.data.length > $x) {
        $y = 0;
        while (result.data[$x].length > $y) {
          $scope.appliedLeaves.push({
            'emp_code': result.data[$x][$y].emp_code,
            'emp_name': result.data[$x][$y].emp_name,
            'emp_hdate': result.data[$x][$y].emp_hdate,
            'emp_regularization': result.data[$x][$y].emp_regularization,
            'emp_anniv': result.data[$x][$y].emp_anniv,
            'a': result.data[$x][$y].a,
            'b': result.data[$x][$y].b,
            'e': result.data[$x][$y].e,
            'm': result.data[$x][$y].m,
            'p': result.data[$x][$y].p,
            's': result.data[$x][$y].s,
            'v': result.data[$x][$y].v
          });
          $y++;
        }
        $x++;
      }
      console.log(result.data);
    })
  }

  $scope.exportExcel = function(datas) {

    var exportHref = Excel.tableToExcel(datas, 'Accumulated Leave Report');
    $timeout(function() {
      var link = document.createElement('a');
      link.download = "Accumulated Leave Report.xls";
      link.href = exportHref;
      link.click();
      //location.href = exportHref;
    }, 100);
  }
})

app.controller('employeeReport', function($scope, $rootScope, $compile, adminFactory, authService, cfpLoadingBar, $state, Excel, $timeout, $sce) {
  $scope.fdate = "";
  $scope.tdate = "";
  $scope.filter = [];
  $scope.months = [];
  $scope.datasource = "";
  $scope.searchName = "";
  $scope.employees = [];
  $scope.month = "";
  $scope.showFilter = false;
  $scope.propertyName = '';
  $scope.reverse = false;
  $scope.columns = [];
  $scope.tdFilter = "";
  $scope.empInfo = [];
  $scope.personalInfo = [];
  $scope.reportData = "";
  $scope.sreenSize = [];
  $scope.filteredItems = [];
  $scope.includeResign = false;

  init();

  function init() {
    $scope.screenSize = screen;
    console.log($scope.screenSize);
    $scope.fdate = moment().format("YYYY-MM-DD");
    $scope.tdate = moment().format("YYYY-MM-DD");
    $scope.filter = [{
      'label': 'ASPAC RNF',
      'source': 'payroll_new',
    }, {
      'label': 'ASPAC CEBU',
      'source': 'payroll_cebu',
    }, {
      'label': 'SUPERHAWK RNF',
      'source': 'payroll_apc',
    }, {
      'label': 'AWLI RNF',
      'source': 'payroll_awli',
    }, {
      'label': 'SUPERVISORS/MANAGERS',
      'source': 'payroll_test',
    }];



    //$scope.datasource = $scope.filter[0].source;
    $scope.months = ['JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'];
    $scope.month = $scope.months[0];

    adminFactory.getReportGeneratorTemplate().then(function(result) {

      $scope.columns = result.data;
      console.log($scope.columns);
      $scope.columns.sort(function(a, b) {
        return a['ordering'] - b['ordering']
      });
      $scope.headers = [];
      x = 0;
      while ($scope.columns.length > x) {
        if ($scope.columns[x].selected) {
          $scope.headers.push($scope.columns[x]);
        }
        x++;
      }
      companyList();
      createFilter($scope.headers);
    })
  }


  function companyList() {
    $scope.companies = [{
      'id': '0',
      'comp_name': 'All'
    }];
    $scope.datasource = $scope.companies[0].id;
    //$scope.company = '0';
    adminFactory.companyList().then(function(results) {
      console.log(results);
      $comp = results.data;
      $companyLenght = results.data.length - 1;
      while ($companyLenght >= 0) {
        $scope.companies.push({
          'id': $comp[$companyLenght].id,
          'comp_name': $comp[$companyLenght].comp_name
        });
        $companyLenght--;
      }
      console.log($scope.companies);
    })
  }


  function createFilter(headers) {
    x = 0;
    td = "";
    $scope.search = {};
    while (headers.length > x) {
      val = "";
      if (headers[x].type == 'text') {
        val = `<input type="text" class="form-control input-sm" ng-model="search.` + headers[x].value + `" placeholder="` + headers[x].description + `"/>`;
      } else {
        val = `<select class="form-control input-sm" ng-model="search.` + headers[x].extra_col + `">
                <option ng-repeat="m in months">{{ m }}</option>
              </select>`;
      }
      td = td + "<td>" + val + "</td>";
      x++;
    }
    $scope.tdFilter = td + "<td><i class='fa fa-ban' aria-hidden='true' ng-click='resetFilter()' title='Reset Filter' style='cursor: pointer;'></i></td>";
  }

  $scope.sortBy = function(propertyName) {
    $scope.reverse = ($scope.propertyName === propertyName) ? !$scope.reverse : true;
    $scope.propertyName = propertyName;
  }

  $scope.showReportFilter = function() {
    if ($scope.showFilter) {
      $scope.showFilter = false;
    } else {
      $scope.showFilter = true;
    }
  }

  $scope.openFilter = function() {
    tplCrop = `<div>
                <strong>Search Filter</strong>

              </div>`;
    var template = angular.element(tplCrop);
    var linkFn = $compile(template);
    var html = linkFn($scope);

    bootbox.dialog({
      message: html
    });
  }

  $scope.addColumn = function() {
    adminFactory.getReportGeneratorTemplate().then(function(result) {
      $scope.columns = result.data;
      console.log($scope.columns);
      $scope.columns.sort(function(a, b) {
        return a['ordering'] - b['ordering']
      });
      $scope.headers = [];
      x = 0;
      while ($scope.columns.length > x) {
        if ($scope.columns[x].selected) {
          $scope.headers.push($scope.columns[x]);
        }
        x++;
      }
      createFilter($scope.headers);

      $scope.empInfo = [];
      $scope.personalInfo = [];
      x = 0;
      while ($scope.columns.length > x) {
        if ($scope.columns[x].category == 'empInfo') {
          $scope.empInfo.push($scope.columns[x]);
        } else {
          $scope.personalInfo.push($scope.columns[x]);
        }
        x++;
      }
      $scope.empAll = checkIfAllSelected('empInfo');
      $scope.personalAll = checkIfAllSelected('personalInfo');

      tplCrop = `<div class="form-content">
                  <strong>Add more columns</strong>
                  <div class="row">
                    <div class="col-md-6" style="height:400px; overflow-y: scroll; padding-bottom:10px;">
                      <table class="table" style="font-size: 12px;">
                        <tr style="background-color: #2196F3; color: white;">
                          <td colspan="3">Employee Information</td>
                        </tr>
                        <tr>
                          <td><input type="checkbox" ng-model="empAll" ng-change="selectAll(empAll, 'empInfo')" title="Select All"/></td>
                          <td><strong>Description</strong></td>
                          <td><strong>Order</strong></td>
                        </tr>
                        <tr ng-repeat="emp in empInfo">
                          <td><input type="checkbox" ng-model="emp.selected"/></td>
                          <td>{{ emp.description }}</td>
                          <td><input type="number" ng-model="emp.ordering" class="form-control input-sm"/></td>
                        </tr>
                      </table>
                    </div>
                    <div class="col-md-6" style="height:400px; overflow-y: scroll; padding-bottom:10px;">
                      <table class="table" style="font-size: 12px;">
                        <tr style="background-color: #2196F3; color: white;">
                          <td colspan="3">Personal Information</td>
                        </tr>
                        <tr>
                          <td><input type="checkbox" ng-model="personalAll" ng-change="selectAll(personalAll, 'personalInfo')" title="Select All"/></td>
                          <td><strong>Description</strong></td>
                          <td><strong>Order</strong></td>
                        </tr>
                        <tr ng-repeat="personal in personalInfo">
                          <td><input type="checkbox" ng-model="personal.selected"/></td>
                          <td>{{ personal.description }}</td>
                          <td><input type="number" ng-model="personal.ordering" class="form-control input-sm"/></td>
                        </tr>
                      </table>
                    </div>
                    <div class="col-md-12" align="right">
                      <button class="btn btn-primary" ng-click="applyRow(empInfo, personalInfo)">Apply</button>
                      <button class="btn btn-danger" ng-click="closeModal()">Close</button>
                    </div>
                  </div>
                </div>`;

      var template = angular.element(tplCrop);
      var linkFn = $compile(template);
      var html = linkFn($scope);

      bootbox.dialog({
        message: html,
        size: 'large'
      });
    })

  }

  function checkIfAllSelected(arrayName) {
    value = true;
    if (arrayName == 'empInfo') {
      x = 0;
      while ($scope.empInfo.length > x) {
        if ($scope.empInfo[x].selected == false) {
          value = false;
          x = $scope.empInfo.length;
        }
        x++;
      }
    } else {
      x = 0;
      while ($scope.personalInfo.length > x) {
        if ($scope.personalInfo[x].selected == false) {
          value = false;
          x = $scope.personalInfo.length;
        }
        x++;
      }
    }
    return value;
  }
  $scope.selectAll = function(value, arrayName) {
    if (arrayName == 'empInfo') {
      x = 0;
      while ($scope.empInfo.length > x) {
        $scope.empInfo[x].selected = value;
        x++;
      }
    } else {
      x = 0;
      while ($scope.personalInfo.length > x) {
        $scope.personalInfo[x].selected = value;
        x++;
      }
    }
  }

  $scope.closeModal = function() {
    bootbox.hideAll();
  }

  $scope.applyRow = function(empInfo, personalInfo) {
    console.log(personalInfo);
    $scope.columns = [];
    $scope.columns = empInfo.concat(personalInfo);
    $scope.columns.sort(function(a, b) {
      return a['ordering'] - b['ordering']
    });
    console.log($scope.columns);
    $scope.headers = [];
    x = 0;
    while ($scope.columns.length > x) {
      if ($scope.columns[x].selected) {
        $scope.headers.push($scope.columns[x]);
      }
      x++;
    }

    createFilter($scope.headers);
    adminFactory.updateReportTemplate($scope.columns).then(function(result) {
      console.log(result.data);
    })
  }

  function chunk(arr, size) {
    var newArr = [];
    for (var i = 0; i < arr.length; i += size) {
      newArr.push(arr.slice(i, i + size));
    }
    return newArr;
  }

  $scope.resetFilter = function() {
    $scope.search = [];
  }

  $scope.retrieveReport = function(name, datasource, includeResign) {
    adminFactory.getEmployeeDetails(name, datasource, includeResign).then(function(result) {
      console.log(result.data);
      tr = "";
      td = "";
      y = 0;
      while ($scope.headers.length > y) {
        value = $scope.headers[y].value;
        td = td + `<td nowrap>{{employee.` + value + `}}</td>`;
        y++;
      }
      tr = `<tr ng-repeat="employee in (filteredItems = (employees|filter:search|orderBy:propertyName:reverse))">
          ` + td + `
          </tr>`;
      $scope.reportData = tr;
      $scope.employees = result.data;
      y = 0;
      while ($scope.employees.length > y) {
        bday = $scope.employees[y].emp_bday;
        $scope.employees[y].emp_age = moment().diff(bday, 'years');
        y++;
      }

    })
  }

  function nullCheck(data) {
    if (data) {
      return data;
    } else {
      return "";
    }
  }

  $scope.exportExcel = function(data) {
    headers = "";
    x = 0;
    while ($scope.headers.length > x) {
      headers = headers + "<td><strong>" + $scope.headers[x].description + "</strong></td>";
      x++;
    }
    td = "";
    tr = "";
    x = 0;
    while ($scope.employees.length > x) {
      y = 0;
      td = "";
      while ($scope.headers.length > y) {
        val = $scope.headers[y].value;
        td = td + "<td>" + nullCheck($scope.employees[x][val]) + "</td>";
        y++;
      }
      tr = tr + "<tr>" + td + "</tr>";

      x++;
    }
    table = `<div><table border="1">
              <tr>` + headers + `</tr>
              ` + tr + `
            </table></div>`;

    var template = angular.element(table);
    var linkFn = $compile(template);
    var html = linkFn($scope);

    var link = document.createElement("a");
    link.download = "Employee-Data.xls";
    link.href = 'data:application/vnd.ms-excel,' + encodeURIComponent($(html).html());
    link.click();
  }
})

app.controller('attendanceReports', function($scope, $rootScope, $compile, adminFactory, authService, cfpLoadingBar){
  $scope.rtable = authService.authentication.rtable;
  $scope.rno = authService.authentication.rno;
  $scope.position = authService.authentication.position;
  $scope.userID = authService.authentication.userAccount;
  $scope.userName = authService.authentication.userFName + " " + authService.authentication.userLName;
  $scope.myEmps = [];
  $scope.search = {
    fdate: new Date(moment().format("YYYY-MM-DD")),
    tdate: new Date(moment().format("YYYY-MM-DD")),
    emp_code: "ALL",
    logs: "ALL"
  };
  $scope.isFilter = false;
  $scope.logs = [];
  $scope.filteredLogs = [];

  init();

  function init(){
    /*if($scope.position != "rnkNfile"){
      employeeList($scope.rtable, $scope.rno, $scope.userID);
    }*/
    companyList();
    getEmpRecord($scope.userID);
  }

  function companyList() {

    $scope.companies = [{
      'id': '0',
      'comp_name': 'All'
    }];
    $scope.company = '0';
    adminFactory.companyList().then(function(results) {
      console.log(results);
      $comp = results.data;
      $companyLenght = results.data.length - 1;
      while ($companyLenght >= 0) {
        $scope.companies.push({
          'id': $comp[$companyLenght].id,
          'comp_name': $comp[$companyLenght].comp_name
        });
        $companyLenght--;
      }
      console.log($scope.companies);
    })
  }

  function getEmpRecord(userID) {
    $scope.departments = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.department = '0';
    $scope.divisions = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.division = '0';
    $scope.sections = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.section = '0';
    adminFactory.getEmpRecord(userID).then(function(results) {
      $scope.empRecord = results.data[0];
    })
  }

  $scope.filt = function(id) {
    cfpLoadingBar.start();
    $scope.departments = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.department = '0';
    $scope.divisions = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.division = '0';
    $scope.sections = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.section = '0';
    adminFactory.departmentList(id).then(function(result) {
      $dept = result.data;
      $deptLenght = result.data.length - 1;
      console.log($deptLenght);
      while ($deptLenght >= 0) {
        $scope.departments.push({
          'id': $dept[$deptLenght].id,
          'd_name': $dept[$deptLenght].d_name
        });
        $deptLenght--;
      }
      cfpLoadingBar.complete();
    })
  }

  $scope.filt2 = function(id) {
    cfpLoadingBar.start();
    $scope.divisions = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.division = '0';
    $scope.sections = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.section = '0';
    adminFactory.divisionList(id).then(function(result) {
      $div = result.data;
      $divLenght = result.data.length - 1;
      console.log($div);

      while ($divLenght >= 0) {
        $scope.divisions.push({
          'id': $div[$divLenght].id,
          'd_name': $div[$divLenght].di_name
        });
        $divLenght--;
      }
      cfpLoadingBar.complete();
    })
  }

  $scope.filt3 = function(id) {
    cfpLoadingBar.start();
    $scope.sections = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.section = '0';
    adminFactory.sectionList(id).then(function(result) {
      $sec = result.data;
      $secLenght = result.data.length - 1;
      console.log($sec);

      while ($secLenght >= 0) {
        $scope.sections.push({
          'id': $sec[$secLenght].id,
          'd_name': $sec[$secLenght].sect_name
        });
        $secLenght--;
      }
      cfpLoadingBar.complete();
    })
  }

  function employeeList(table, rno, userID) {
    adminFactory.getMyEmployeeList(table, rno, userID).success(function(apps) {
      $scope.myEmps = apps;
    })
  };

  // $scope.searchAttendance = function(search, company, department, division, section){
  //   //$rootScope.addActivity($scope.userID, "MY TEAM'S ATTENDANCE", $scope.userName + " PERFORMS ATTENDANCE SEARCH");
  //   $scope.logs = [];
  //   console.log(search, $scope.myEmps);
  //   adminFactory.attendanceReports(search, section, division, department, company).then(function(result){
  //     console.log(result);
  //     $scope.logs = result.data.dtr;
  //     $scope.leaveRemarks = result.data.remarks.leave;
  //     $scope.holidayRemarks = result.data.remarks.holiday;
  //     $scope.obRemarks = result.data.remarks.ob;

  //     for (var i = $scope.holidayRemarks.length - 1; i >= 0; i--) {
  //       console.log($scope.holidayRemarks[i].holiday_date);
  //       holIndex = $scope.logs.map(x=>x.dtr_date === $scope.holidayRemarks[i].holiday_date && x.dtr_code === $scope.holidayRemarks[i].emp_code);
  //       console.log(holIndex);
  //       x = 0;
  //       while(holIndex.length > x){
  //         if(holIndex[x]){
  //           //true
  //           $scope.logs[x].remarks = holidayType($scope.holidayRemarks[i].holiday_type) + ": " + $scope.holidayRemarks[i].holiday_name + " ";
  //         }
  //         x++;
  //       }
  //     }

  //     for (var i = $scope.leaveRemarks.length - 1; i >= 0; i--) {
  //       console.log($scope.leaveRemarks[i].emp_code, $scope.leaveRemarks[i].leave_date);
  //       lvindex = $scope.logs.map(x=>x.dtr_code === $scope.leaveRemarks[i].emp_code && x.dtr_date === $scope.leaveRemarks[i].leave_date);

  //       x = 0;
  //       while(lvindex.length > x){
  //         if(lvindex[x]){
  //           $scope.logs[x].remarks = $scope.logs[x].remarks + leaveType($scope.leaveRemarks[i].leave_type) + ": " + $scope.leaveRemarks[i].leave_remarks + " ";
  //         }
  //         x++;
  //       }
  //     }

  //     for (var i = $scope.obRemarks.length - 1; i >= 0; i--) {
  //       console.log($scope.obRemarks[i].ob_date);
  //       obIndex = $scope.logs.map(x=>x.dtr_code === $scope.obRemarks[i].emp_code && x.dtr_date === $scope.obRemarks[i].ob_date);

  //       x = 0;
  //       while(obIndex.length > x){
  //         if(obIndex[x]){
  //           $scope.logs[x].remarks = $scope.logs[x].remarks + $scope.obRemarks[i].remarks + " ";
  //         }
  //         x++;
  //       }
  //     }

  //     $scope.filteredLogs = [];
  //     if($scope.search.logs == "ALL"){
  //       $scope.filteredLogs = $scope.logs;
  //     }else{
  //       x = 0;
  //       while($scope.logs.length > x){
  //         if($scope.logs[x].with_logs == $scope.search.logs){
  //           $scope.filteredLogs.push($scope.logs[x]);
  //         }
  //         x++;
  //       }
  //     }
  //   })
  // }
   $scope.searchAttendance = function(search, company, department, division, section){
    //$rootScope.addActivity($scope.userID, "MY TEAM'S ATTENDANCE", $scope.userName + " PERFORMS ATTENDANCE SEARCH");
    $scope.logs = [];
    console.log(search, $scope.myEmps);
    adminFactory.attendanceReports(search, section, division, department, company).then(function(result){
      console.log(result);
      $scope.logs = result.data.dtr;
      $scope.leaveRemarks = result.data.remarks.leave;
      $scope.holidayRemarks = result.data.remarks.holiday;
      $scope.obRemarks = result.data.remarks.ob;

      for (var i = $scope.holidayRemarks.length - 1; i >= 0; i--) {
        console.log($scope.holidayRemarks[i].holiday_date);
        holIndex = $scope.logs.map(x=>x.dtr_date === $scope.holidayRemarks[i].holiday_date && x.dtr_code === $scope.holidayRemarks[i].emp_code);
        console.log(holIndex);
        x = 0;
        while(holIndex.length > x){
          if(holIndex[x]){
            //true
            $scope.logs[x].remarks = holidayType($scope.holidayRemarks[i].holiday_type) + ": " + $scope.holidayRemarks[i].holiday_name + " ";
          }
          x++;
        }
      }

      for (var i = $scope.leaveRemarks.length - 1; i >= 0; i--) {
        console.log($scope.leaveRemarks[i].lv_emp_code, $scope.leaveRemarks[i].lv_date);
        lvindex = $scope.logs.map(x=>x.dtr_id === $scope.leaveRemarks[i].lv_emp_code && x.dtr_date === $scope.leaveRemarks[i].lv_date);

        x = 0;
        while(lvindex.length > x){
          if(lvindex[x]){
            $scope.logs[x].remarks = $scope.logs[x].remarks + leaveType($scope.leaveRemarks[i].lv_type) + ": " + $scope.leaveRemarks[i].lv_reason + " ";
          }
          x++;
        }
      }

      for (var i = $scope.obRemarks.length - 1; i >= 0; i--) {
        console.log($scope.obRemarks[i].ob_purpose,"ob remarks");
        obIndex = $scope.logs.map(x=>x.dtr_id === $scope.obRemarks[i].ob_emp_code && x.dtr_date === $scope.obRemarks[i].ob_from_date);

        x = 0;
        while(obIndex.length > x){
          if(obIndex[x]){
            $scope.logs[x].remarks = "OB : " + $scope.obRemarks[i].ob_purpose +   " From :" + moment($scope.obRemarks[i].ob_from_date).format("MM/DD/YYYY") + " " + $scope.obRemarks[i].ob_from_time + " To: " + moment($scope.obRemarks[i].ob_to_date).format("MM/DD/YYYY") + " " + $scope.obRemarks[i].ob_to_time + " ";
          }
          x++;
        }
      }

      $scope.filteredLogs = [];
      if($scope.search.logs == "ALL"){
        $scope.filteredLogs = $scope.logs;
      }else{
        x = 0;
        while($scope.logs.length > x){
          if($scope.logs[x].with_logs == $scope.search.logs){
            $scope.filteredLogs.push($scope.logs[x]);
          }
          x++;
        }
      }
    })
  }
  function leaveType($leaveType){
    if($leaveType == 'S' || $leaveType == 'L'){
      return "SICK LEAVE";
    }else if($leaveType == 'V' || $leaveType == 'O' || $leaveType == 'H'){
      return "VACATION LEAVE";
    }else if($leaveType == 'E'){
      return "EMERGENCY LEAVE";
    }else if($leaveType == 'B'){
      return "ABSENT";
    }else if($leaveType == 'A'){
      return "SUSPENDED";
    }else if($leaveType == 'M'){
      return "MATERNITY LEAVE";
    }else if($leaveType == 'P'){
      return "PATERNITY LEAVE";
    }else{
      return "LEAVE";
    }
  }

  function holidayType($holType){
    if($holType == "S"){
      return "SPECIAL NON-WORKING HOLIDAY";
    }else if($holType == "L"){
      return "LEGAL HOLIDAY";
    }else{
      return "HOLIDAY";
    }
  }

  $scope.filterLogs = function(val){
    $scope.filteredLogs = [];
    if(val == "ALL"){
      $scope.filteredLogs = $scope.logs;
    }else{
      x = 0;
      while($scope.logs.length > x){
        if($scope.logs[x].with_logs == val){
          $scope.filteredLogs.push($scope.logs[x]);
        }
        x++;
      }
    }
  }

  $scope.exportToExcel = function(tableID, filename){
      TableToExcel.convert(document.getElementById(tableID), {
            name: filename + ".xlsx",
            sheet: {
            name: "Sheet1"
            }
        });
  }
})

/* new code 250115 */
app.controller('trainingReports', function($scope, $rootScope, $compile, adminFactory, authService, cfpLoadingBar){

  $scope.empCode = "0"; 
  $scope.trainingsList = [];

  $scope.rtable = authService.authentication.rtable;
  $scope.rno = authService.authentication.rno;
  $scope.position = authService.authentication.position;
  $scope.userID = authService.authentication.userAccount;
  $scope.userName = authService.authentication.userFName + " " + authService.authentication.userLName;
  $scope.myEmps = [];
  $scope.search = {
    fdate: new Date(moment().format("YYYY-MM-DD")),
    tdate: new Date(moment().format("YYYY-MM-DD")),
    emp_code: "ALL",
    logs: "ALL"
  };
  $scope.isFilter = false;
  $scope.logs = [];
  $scope.filteredLogs = [];
  $scope.trainCourseCode = '0';
  $scope.company = 0;
  $scope.department= 0;
  $scope.division= 0;
  $scope.isHead = false;


  init();

  function init(){
    /*if($scope.position != "rnkNfile"){
      employeeList($scope.rtable, $scope.rno, $scope.userID);
    }*/
   
    getEmpRecord($scope.userID);
    companyList();
    // getTrainingCourse();


    adminFactory.getAGMList(authService.authentication.userAccount).then(function(result){
      $rootScope.isAGM = result.data;
      if($rootScope.isAGM || authService.authentication.isAdmin){
        console.log("compID",authService.authentication.compID);
        console.log("test me",$rootScope.isAGM,authService.authentication.isAdmin);
          $scope.isHead = false;
      }else{
       
  
      adminFactory.getTrainingListByPosition(authService.authentication.userAccount).then(function(result){
        
  
          $scope.filt(result.data.company_id);
          $scope.filt2(result.data.dept_id);
          $scope.filt3(result.data.div_id);
          $scope.company = result.data.company_id;
          $scope.department = result.data.dept_id;
          $scope.division = result.data.div_id;
          $scope.isHead = true;
        })
        
        
      
        
        
      }
      
     
    })

  

   
    
  }


  function companyList() {

    $scope.companies = [{
      'id': '0',
      'comp_name': 'All'
    }];


    $scope.company = '0';
    adminFactory.companyList().then(function(results) {
      console.log(results);
      $comp = results.data;
      $companyLenght = results.data.length - 1;
      while ($companyLenght >= 0) {
        $scope.companies.push({
          'id': $comp[$companyLenght].id,
          'comp_name': $comp[$companyLenght].comp_name
        });
        $companyLenght--;
      }
      console.log($scope.companies);
  

    })


    adminFactory.getAllEmployeeListReport("", 0, 0, 0,0).then(function(result){
        
      $scope.empList = result.data[0];
      console.log($scope.empList,"list");

    })
  


  }

  function getEmpRecord(userID) {
    $scope.departments = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.department = '0';
    $scope.divisions = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.division = '0';
    $scope.sections = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.section = '0';
    // adminFactory.getEmpRecord(userID).then(function(results) {
    //   $scope.empRecord = results.data[0];
    // })
  }

  $scope.filt = function(id) {
    $scope.empCode = "0"; 
    cfpLoadingBar.start();
    $scope.departments = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.department = '0';
    $scope.divisions = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.division = '0';
    $scope.sections = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.section = '0';

   
    adminFactory.departmentList(id).then(function(result) {
      $dept = result.data;
      $deptLenght = result.data.length - 1;
      console.log($deptLenght);
      while ($deptLenght >= 0) {
        $scope.departments.push({
          'id': $dept[$deptLenght].id,
          'd_name': $dept[$deptLenght].d_name
        });
        $deptLenght--;
      }

      
    })

    adminFactory.getAllEmployeeListReport("",   0,  0 , 0, $scope.company).then(function(result){
      $scope.empList = result.data[0];
      console.log($scope.empList,"list");
      cfpLoadingBar.complete();
    })
    
  }

  $scope.filt2 = function(id) {
    $scope.empCode = "0"; 
    cfpLoadingBar.start();
    $scope.divisions = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.division = '0';
    $scope.sections = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.section = '0';
    adminFactory.divisionList(id).then(function(result) {
      $div = result.data;
      $divLenght = result.data.length - 1;
      console.log($div);

      while ($divLenght >= 0) {
        $scope.divisions.push({
          'id': $div[$divLenght].id,
          'd_name': $div[$divLenght].di_name
        });
        $divLenght--;
      }
     
     
    })
    
    adminFactory.getAllEmployeeListReport("",   0,  0 , $scope.department, $scope.company).then(function(result){
      $scope.empList = result.data[0];
      console.log($scope.empList,"list");
      
    cfpLoadingBar.complete();
    })

  }

  $scope.filt3 = function(id) {
    $scope.empCode = "0"; 
    cfpLoadingBar.start();
    $scope.sections = [{
      'id': '0',
      'd_name': 'All'
    }];
    $scope.section = '0';
    adminFactory.sectionList(id).then(function(result) {
      $sec = result.data;
      $secLenght = result.data.length - 1;
      console.log($sec);

      while ($secLenght >= 0) {
        $scope.sections.push({
          'id': $sec[$secLenght].id,
          'd_name': $sec[$secLenght].sect_name
        });
        $secLenght--;
      }
      adminFactory.getAllEmployeeListReport("",   0,  $scope.division ,$scope.departments, $scope.company).then(function(result){
        $scope.empList = result.data[0];
        console.log($scope.empList,"list");
        cfpLoadingBar.complete();
      })
    })
  }

  $scope.filt4 = function(id) {
    $scope.empCode = "0"; 
    cfpLoadingBar.start();
    adminFactory.getAllEmployeeListReport("",  $scope.section,  $scope.division ,$scope.departments, $scope.company).then(function(result){
      $scope.empList = result.data[0];
      console.log($scope.empList,"list");
      cfpLoadingBar.complete();
    })
      cfpLoadingBar.complete();
  
  }

  $scope.sortColumn = 'id_no'; // Default sort column
  $scope.sortReverse = false; // Default sort direction (false = ascending)
  
  $scope.sortBy = function(column) {
      if ($scope.sortColumn === column) {
          $scope.sortReverse = !$scope.sortReverse; // Toggle the sort direction
      } else {
          $scope.sortColumn = column;
          $scope.sortReverse = false; // Default to ascending if a new column is clicked
      }
  };

  $scope.searchFilter = function (item) {
    if (!$scope.searchQuery) return true; // If no search query, show all items
    const query = $scope.searchQuery.toLowerCase();
    return (
        (item.emp_name && item.emp_name.toLowerCase().includes(query)) ||
        (item.id_no && item.id_no.toString().includes(query)) ||
        (item.course_title && item.course_title.toLowerCase().includes(query)) ||
        (item.training && item.training.toLowerCase().includes(query))
    );
};

  

  $scope.getTrainingList = function(empCode, company, department, division, section){
   
    adminFactory.getAllTrainingReports(empCode, section, division, department, company).then(function(result){
    
      $scope.trainingsList = result.data[0];
      console.log($scope.trainingsList,"list");

      
    })
  }



  $scope.filterLogs = function(val){
    $scope.filteredLogs = [];
    if(val == "ALL"){
      $scope.filteredLogs = $scope.logs;
    }else{
      x = 0;
      while($scope.logs.length > x){
        if($scope.logs[x].with_logs == val){
          $scope.filteredLogs.push($scope.logs[x]);
        }
        x++;
      }
    }
  }

  $scope.exportToExcel = function(tableID, filename){
      TableToExcel.convert(document.getElementById(tableID), {
            name: filename + ".xlsx",
            sheet: {
            name: "Sheet1"
            }
        });
  }
})

app.controller('pmaReports', function($scope, $rootScope, authService, adminFactory, $http, $compile,cfpLoadingBar) {  

    
  $scope.time = moment().format();
  $scope.isAdmin = authService.authentication.isAdmin ;
  $scope.isHr = authService.authentication.isHr ;
  $scope.isPayroll = authService.authentication.isPayroll ;
  $userLName = authService.authentication.userLName;
  $userFName = authService.authentication.userFName;
  $scope.user_code = authService.authentication.userAccount;
  $scope.empDetails = [];
  $today = moment().format("YYYY-MM-DD");
  $scope.dateToday = new Date($today);
  $scope.formList = [];

    
    $scope.filterStatus = [
        {
            status : 'All',
            status_code : '6'
        },
        
        {
            status : 'New Application',
            status_code : '0'
        },
        { 
          status : 'Division Approved',
          status_code : '7'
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
    $scope.selectedStatus = '6';

    $scope.filterType =  [
      {
          type : 'All',
          type_code : 'All'
      },
      { 
        type : 'New Hire',
         type_code : 'NEW HIRE'
     },
      {
          type : 'Regularization',
          type_code : 'REGULARIZATION'
      },
      {
        type : 'Transfer',
        type_code : 'TRANSFER'
      },
      { type : 'Change of Title',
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
  $scope.selectedType = 'All';

  init();

  function init() {
    
  
    $scope.time = moment().format();
  
        // adminFactory.getPmaFormList("APPROVALS",$scope.user_code).then(function(result) {
                
        //   $scope.formList = result.data;
        //   console.log(result,"PMA");

        // })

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

  $scope.getPMAReport = function (){

    console.log("Payload",$scope.selectedType,$scope.selectedStatus,$scope.user_code)

      adminFactory.getPmaReportList($scope.selectedType,$scope.selectedStatus,$scope.user_code).then(function(result) {
              
              $scope.formList = result.data;
              console.log(result,"PMA");

      })



  }

  $scope.viewDetails = function(appDetails){

    console.log(appDetails,"details");

    
    $scope.empDetails = appDetails;
    $scope.isEditingDates = false; // Initialize date editing state
    $scope.originalDates = {}; // Store original dates for cancel functionality
    
    if (["", "N/A", "n/a", "na", "NA"].includes($scope.empDetails.emp_suffix)) {
      $scope.empDetails.emp_suffix = "";
    }
    
    
    $scope.approvalSteps = getStepper( $scope.empDetails);
    if($scope.empDetails.type == 'NEW HIRE'){
      // Convert date strings to Date objects for proper display
        if ($scope.empDetails.emp_hdate) {
          $scope.empDetails.emp_hdate = new Date($scope.empDetails.emp_hdate);
        }
        if ($scope.empDetails.effectivity_date) {
          $scope.empDetails.effectivity_date = new Date($scope.empDetails.effectivity_date);
        }

      var tplCrop = `<fieldset>
 
                <div class="">
                     <div ng-if="approvalSteps && approvalSteps.length > 0" >
                        <ul class="step-wizard-list">
                            <li ng-repeat="step in approvalSteps" class="step-wizard-item" ng-class="step.status">
                             <div style="display: inline-block;">
                                <div>
                                    <!-- Circle with  number inside -->
                                    <span class="progress-count" ng-class="{'pending': step.status === 'pending', 'current': step.status === 'current', 'completed': step.status === 'completed', 'disapproved': step.status === 'disapproved'}">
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
                   
                    <p ng-if="empDetails.status =='4'"> <strong style="color:red;">Reason for Disapproval: </strong> {{empDetails.remarks}} <br> </p>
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
                    <input type="text" id="firstName" class="form-control input-sm" value="{{empDetails.emp_fname + ' ' + empDetails.emp_mid + ' ' + empDetails.emp_lname + ' ' + empDetails.emp_suffix}}" readonly>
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
                    <div style="display: flex; align-items: center;">
                      <input type="date" ng-if="isEditingDates && isHr" id="dateHired" class="form-control input-sm" ng-model="empDetails.emp_hdate" style="margin-right: 5px;">
                      <input type="text" ng-if="!isEditingDates || !isHr" id="dateHired" class="form-control input-sm" value="{{empDetails.emp_hdate | date:'MM/dd/yyyy'}}" readonly style="margin-right: 5px;">
                      <button type="button" class="btn btn-xs btn-primary" ng-if="!isEditingDates && isHr" ng-click="toggleDateEdit()" title="Edit Dates">
                        <i class="fa fa-edit"></i>
                      </button>
                      <button type="button" class="btn btn-xs btn-success" ng-if="isEditingDates && isHr" ng-click="saveDates()" title="Save Dates" style="margin-right: 2px;">
                        <i class="fa fa-save"></i>
                      </button>
                      <button type="button" class="btn btn-xs btn-default" ng-if="isEditingDates && isHr" ng-click="cancelDateEdit()" title="Cancel">
                        <i class="fa fa-times"></i>
                      </button>
                    </div>
                  </div>
                  <div class="col-xs-12 col-sm-6">
                    <label for="dateOfEffectivity">Date of Effectivity:</label>
                    <input type="date" ng-if="isEditingDates && isHr" id="dateOfEffectivity" class="form-control input-sm" ng-model="empDetails.effectivity_date">
                    <input type="text" ng-if="!isEditingDates || !isHr" id="dateOfEffectivity" class="form-control input-sm" value="{{empDetails.effectivity_date | date:'MM/dd/yyyy'}}" readonly>
                  </div>
                </div>
               
                <div class="row mb-3">
                  
                   <div class="col-xs-12 col-sm-6">
                    
                  </div>
                   <div class="col-xs-12 col-sm-6">
                    <label for="salaryFrom">Salary:</label>
                    <input type="text" ng-if="empDetails.position_lvl < 7 && !isAdmin" id="salaryFrom" class="form-control input-sm" ng-model="empDetails.salary_from" readonly >

                    <input type="text" id="salaryFrom" class="form-control input-sm" ng-if="empDetails.position_lvl > 6 || isAdmin"  value='CONFIDENTIAL' readonly>
                
                  </div>
                   <br>
                   <br>
                </div>
                    <br>
                    <br>
                   <div align="right">
                      <button  class="btn btn-info btn-sm" ng-if="isHr||isPayroll"  ng-click="printPMA(appDetails)" >PRINT PMA</button>
                      <button  class="btn btn-warning btn-sm" ng-if="isHr" ng-click="printContract(appDetails)" >PRINT CONTRACT</button>
                       <!-- 
                        <button class="btn btn-primary btn-sm" 
                                ng-if="authentication.isAdmin" 
                                ng-click="exportContract(appDetails)">
                            EXPORT TO WORD
                        </button> 
                        -->

                      <button class="btn btn-default btn-sm" style="margin-left :5px;" ng-click="closeDialog()">CLOSE</button>
                        
                    </div>
                </div>
                
                </fieldset>`;
    }else{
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
                <div class="row mb-3">
                  <div class="col-xs-12 col-sm-6 col-md-6">
                    <label for="idNo">ID No.:</label>
                    <input type="text" id="idNo" class="form-control input-sm" ng-model="empDetails.emp_code" readonly>
                  </div>
                  <div class="col-xs-12 col-sm-6 col-md-6">
                    <label for="company">Company:</label>
                    <input type="text" id="company" class="form-control input-sm" ng-model="empDetails.emp_company" readonly>
                  </div>
                </div>
                <br>
                <!-- First Name, Middle Name, Last Name -->
                <div class="row mb-3">
                  <div class="col-xs-12 col-sm-12 col-md-12">
                    <label for="firstName">Employee Name:</label>
                    <input type="text" id="firstName" class="form-control input-sm" ng-model="empDetails.fullName" readonly>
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
                    <select class="form-control input-sm" ng-model="empDetails.branch_name" disabled >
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
                    <textarea id="costCenter" class="form-control input-sm" ng-model="empDetails.cost_center_from" readonly 
                              style="resize: none; height: auto; overflow-wrap: break-word; text-align:center; width:100px;">
                    </textarea>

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

                      <input ng-if="empDetails.position_lvl > 6 || isAdmin" type="text" id="salaryFrom" class="form-control input-sm" value="CONFIDENTIAL" readonly>

                      <input ng-if="empDetails.position_lvl < 7 && !isAdmin" type="text" id="salaryFrom" class="form-control input-sm" ng-model="empDetails.salary_from |number:2" readonly>
                    </div>
                    <div class="col-xs-12 col-sm-1 col-md-1 text-center" style="font-size: 20px; padding-top: 25px;">
                      ⏵
                    </div>
                    <div class="col-xs-12 col-sm-6 col-md-6">
                      <label for="salaryTo">Salary (To):</label>
                      <input ng-if="empDetails.position_lvl > 6 || isAdmin" type="text" id="salaryTo" class="form-control input-sm" value="CONFIDENTIAL" readonly>
                      <input type="text" ng-if="empDetails.position_lvl < 7  && !isAdmin" id="salaryTo" class="form-control input-sm" ng-model="empDetails.salary_to | number:2" readonly>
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
                      <input type="text"   id="dateOfEffectivity" class="form-control input-sm" ng-model="empDetails.effectivity_date" readonly>
                    </div>
                </div>

             
                  
              <div ng-if="empDetails.type =='REGULARIZATION'" class="row mb-3" style="display: flex; align-items: center;">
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
              <hr>

                    <div align="right">
                      <button  class="btn btn-info btn-sm" ng-if="isHr||isPayroll"  ng-click="printPMA(appDetails)" >PRINT PMA</button>
                      <button  class="btn btn-warning btn-sm" ng-if="empDetails.type == 'REGULARIZATION'"  ng-click="printContract(appDetails)" >PRINT CONTRACT</button>
                       <!-- 
                        <button class="btn btn-primary btn-sm" 
                                ng-if="authentication.isAdmin" 
                                ng-click="exportContract(appDetails)">
                            EXPORT TO WORD
                        </button> 
                        -->
                      <button class="btn btn-default btn-sm" style="margin-left :5px;" ng-click="closeDialog()">CLOSE</button>
                        
                    </div>
            </div>
            </fieldset>`;
     
    }
    
   
    var template = angular.element(tplCrop);
    var linkFn = $compile(template);
    var html = linkFn($scope);
    bootbox.dialog({
    message: html,
    title: "PERSONNEL MOVEMENT ADVICE - " + $scope.empDetails['type'] + " "+ ($scope.empDetails['is_temp'] =='1'?'( TEMPORARY )':'')  ,
    className: "large-dialog", 
    });
  }  



  $scope.closeDialog = function (){
    bootbox.hideAll();
  }
  
  // Toggle date editing mode
  $scope.toggleDateEdit = function() {
    $scope.isEditingDates = true;
    // Store original dates for cancel functionality
    $scope.originalDates = {
      emp_hdate: new Date($scope.empDetails.emp_hdate),
      effectivity_date: new Date($scope.empDetails.effectivity_date)
    };
  };
  
  // Cancel date editing
  $scope.cancelDateEdit = function() {
    $scope.isEditingDates = false;
    // Restore original dates
    $scope.empDetails.emp_hdate = $scope.originalDates.emp_hdate;
    $scope.empDetails.effectivity_date = $scope.originalDates.effectivity_date;
  };
  
  // Save updated dates
  $scope.saveDates = function() {
    if (!$scope.empDetails.emp_hdate || !$scope.empDetails.effectivity_date) {
      bootbox.alert({
        message: '<i class="fa fa-exclamation-triangle" style="color: orange; font-size: 24px;"></i><br><br><strong>Missing Information</strong><br><br>Both Date Hired and Date of Effectivity are required.',
        className: 'training-bootbox'
      });
      return;
    }
    
    // Prepare data for API call
    var updateData = {
      id: $scope.empDetails.id,
      emp_hdate: $scope.empDetails.emp_hdate,
      effectivity_date: $scope.empDetails.effectivity_date
    };
    
    console.log('Updating dates:', updateData);
    
    // Call API to update dates
    adminFactory.updatePmaDates(updateData)
      .then(function(response) {
        console.log('Dates updated successfully:', response);
        $scope.isEditingDates = false;
        
        bootbox.alert({
          message: '<i class="fa fa-check-circle" style="color: green; font-size: 24px;"></i><br><br><strong>Success!</strong><br><br>Dates have been updated successfully.',
          className: 'training-bootbox'
        });
      })
      .catch(function(error) {
        console.error('Error updating dates:', error);
        
        bootbox.alert({
          message: '<i class="fa fa-exclamation-triangle" style="color: red; font-size: 24px;"></i><br><br><strong>Error!</strong><br><br>Failed to update dates. Please try again.',
          className: 'training-bootbox'
        });
      });
  };
    
  $scope.today = function() {
      var today = new Date();
      var dd = String(today.getDate()).padStart(2, '0');
      var mm = String(today.getMonth() + 1).padStart(2, '0'); // January is 0!
      var yyyy = today.getFullYear();

      today = yyyy + '-' + mm + '-' + dd; // Format as YYYY-MM-DD
      return today;
  };





  $scope.printPMA = function () {
    if (["", "N/A", "n/a", "na", "NA"].includes($scope.empDetails.emp_suffix)) {
      $scope.empDetails.emp_suffix = "";
    }


    const selectedBranch = $scope.branch_list.find(branch => branch.branch_code === $scope.empDetails.branch_name);
    if (selectedBranch) {
      $scope.branchCN = selectedBranch.branch_code + ' ' +selectedBranch.branch_name; 
    } 

    const selectedBranchTo = $scope.branch_list.find(branch => branch.branch_code === $scope.empDetails.branch_name_to);
    if (selectedBranchTo) {
      $scope.branchCNTo = selectedBranchTo.branch_code + ' ' +selectedBranchTo.branch_name; 
    } 


  
    const selectedRank = $scope.position_level.find(posLvl => posLvl.level_code === $scope.empDetails.position_lvl);
    $scope.lvlDes = selectedRank.level_des;


    const selectedRankTo = $scope.position_level.find(posLvl => posLvl.level_code === $scope.empDetails.position_lvl_to);
    $scope.lvlDesTo = selectedRankTo.level_des;
   







    $scope.formattedSalaryFrom= parseFloat($scope.empDetails.salary_from || 0)
    .toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

    $scope.formattedSalaryTo = parseFloat($scope.empDetails.salary_to || 0)
    .toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });


    let today = new Date(); // Current date
    $scope.formattedDate = today.toLocaleDateString('en-US', { 
        year: 'numeric', month: 'long', day: 'numeric' 
    }).toUpperCase();
    

    $scope.formattedDateHired = new Date($scope.empDetails.emp_hdate) // Convert to Date
    .toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
    .toUpperCase(); // Convert to uppercase

    $scope.formattedEfDate = new Date($scope.empDetails.effectivity_date) // Convert to Date
    .toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
    .toUpperCase(); // Convert to uppercase

    console.log($scope.empDetails.type,"type");
    // const company = $scope.employee_record.comp201.emp_company;
    // let companyLogo = '';

    // if (company === 'SUPERHAWK LOGISTICS INC.') {
    //     companyLogo = 'contents/images/companies/SUPERHAWK.png';
    // } else if (company === 'ASPAC INTERNATIONAL INC.') {
    //     companyLogo = 'contents/images/companies/ASPAC.png';
    // }


    const companyLogo = {
      'ASPAC INTERNATIONAL INC.': 'contents/images/companies/ASPAC.png',
      'SUPERHAWK LOGISTICS INC.': 'contents/images/companies/SUPERHAWK.png'
    };

    $scope.img = companyLogo[$scope.empDetails.emp_company] || 'contents/images/companies/ALKHEMY.png';

    

    const newWin = window.open("");

    if($scope.empDetails.type =='NEW HIRE'){


            const companyFooter = {
              'ASPAC INTERNATIONAL INC.': 'Form No. HRA-AII 036 (Rev 1, Effective 18 February 2025)',
              'SUPERHAWK LOGISTICS INC.': 'Form No. HRA-SLI 036 (Rev 1, Effective 18 February 2025)'
          };
        
            // Get prefix or default to 'API'
            $scope.compFooter = companyFooter[$scope.empDetails.emp_company] || 'Form No. HRA-AHI 035 (Rev 1, Effective 18 February 2025)';
        
        
            newWin.document.write(`
              
              <style>
                .container {
                    width: 800px;
                    margin: auto;
                    /* border: 1px solid black; */
                    padding: 20px;
                }
                .header {
                    text-align: center;
                    font-weight: bold;
                    margin-bottom: 20px;
                }
                table {
                    width: 100%;
                    border-collapse: collapse;
                    margin-bottom: 20px;
                }
      
                .section-header {
                    
                    text-align: left;
                    margin: 10px 0;
                }
                .input-box {
                    border: none;
                    border-bottom: 2px solid black;
                    width: 100%;
                    height: 20px;
                    font-family:'Times New Roman';
                }
                .input-box:focus{
                    outline: none;
                }
                .signature-box {
                    display: flex;
                
                }   
                .signature {
      
                    width: 70%;
                }
      
          </style>
      
      
      <div class="container">
      <div class="header" style="text-align: center;">
      
          <img  src="${$scope.img}" style="width: 10%;">
          <div style="margin-top:10px;">PERSONNEL MOVEMENT ADVICE</div> 
                
      </div>
      
      <br>
      <div>
          <table style="font-size: 15px;margin: 0px; padding: 0;">
              <tr>
               <td style="width: 50%;margin-right:5px;"> <strong>Name of Employee:</strong> ` + $scope.empDetails.emp_fname + ' '+ $scope.empDetails.emp_mid + ' '+ $scope.empDetails.emp_lname + ' '+$scope.empDetails.emp_suffix + `</td>
      
                  <td style="width: 40%;margin-right:5px;"><strong>Type of Employment: </strong>  ` + $scope.empDetails.employment_type + `</td>
              </tr>
              <tr>
                  <td style="width: 50%;margin-right:5px;"> <strong>PMA Reference No.:</strong> `+$scope.empDetails.form_ref+`</td>
                  <td style="width: 50%;margin-right:5px;"> <strong>I.D. No.: </strong> `+ $scope.empDetails.emp_code +`</td>
              </tr>
              <tr>
                  <td style="width: 60%; margin-right: 5px;"><strong>Date of Preparation: </strong>` + $scope.formattedDate + `</td>
                    <td style="width: 60%; margin-right: 5px;"><strong>Date Hired: </strong>` + $scope.formattedDateHired + `</td>
              </tr>
              <tr>
                  <td style="width: 50%;margin-right:5px;"> <strong>Job Level: </strong> `+ 'LEVEL ' + $scope.empDetails.position_lvl + ' ' + $scope.lvlDesTo +`</td>
                  <td style="width: 50%;margin-right:5px;"> </td>
              </tr>
          </table>
      </div>
      
      <div style="font-size: 13px;margin-top:20px;margin-bottom: 20px;">
          You are hereby notified of the following actions affecting your employment:
      </div>
      
      
      
      
      <table>
          <tr style="border-bottom: solid 2px black ; font-size: 15px;" >
              <th  style="text-align: center;width: 33%;font-weight: bold;">NATURE OF ACTION</th>
              <td style="width: 1px;">:</td>
              <th  style="text-align: center;width: 33%;font-weight: bold;">FROM</th>
              <td style="width: 1px;">:</td>
              <th  style="text-align: center;width: 33%;font-weight: bold;"></th>
          </tr>
      
          <tr style=" font-size: 13px;" >
              <td   style="text-align: center;width: 33%;font-weight: bold;"> </td>
              <td style="width: 1px;"></td>
              <td   style="text-align: center;width: 33%;"> POSITION TITLE</td>
              <td style="width: 1px;">:</td>
              <td   style="text-align: center;width: 33%;"> </td>
          </tr>
      
      </table>
      <table >
          <tr style="font-size: 13px;">
              <td  style="width: 33%;">  
                  <input type="text" class="input-box" style="text-align: center;width:60px;"  value="${$scope.empDetails.type === 'NEW HIRE' ?'✔' : ''}">New Hire/Probationary
              </td>
              <td style="width: 1px;">:</td>
              <td style="text-align: center;width: 33%;font-weight: bold;"><div>${$scope.empDetails.type === 'NEW HIRE' ? $scope.empDetails.post_desc : ''}</div> </td>
              <td style="width: 1px;">:</td>
              <td   style="text-align: center;width: 33%;font-weight: bold;"></td>
        
          </tr>
         
         
         
          <tr style="font-size: 13px;">
              <td  style="width: 33%;">  
                  <input type="text" class="input-box" style="text-align: center;width:60px;" value="${$scope.empDetails.type === 'OTHERS' ?'✔' : ''}">Others
              </td>
              <td style="width: 1px;">:</td>
              <td   style="text-align: center;width: 33%;font-weight: bold;font-weight: bold;"></td>
              <td style="width: 1px;">:</td>
              <td   style="text-align: center;width: 33%;font-weight: bold;"></td>
        
          </tr>
          
      </table>
      <div style="display: flex; margin-top: 10px;">
          <div style="width:33%;padding-right:10px;text-align: justify;margin-right: 20px;"> <!-- Left column -->
              <strong style="font-size: 13px;">Particulars/Justifications</strong>
              <br>
              <div style="font-size: 13px;">
             
               ${ $scope.empDetails.remarks ? $scope.empDetails.remarks.toUpperCase() : '' }
              <br>
              ${$scope.empDetails.allowance ? `WITH ALLOWANCE PHP ${parseFloat($scope.empDetails.allowance).toFixed(2)}` : ''}

              </div>
          </div>
          <div style="width: 67%; text-align: center; margin-left:-20px;"> <!-- Right column -->
              <table style="width: 100%;">
                  <tr style="font-size: 13px;">
                      <td  style="text-align: center;width: 49%;"><input type="text" class="input-box" style="text-align: center;font-weight:bold;font-weight: bold;" value="${$scope.empDetails.position_lvl > 6?'CONFIDENTIAL' :'PHP ' +$scope.formattedSalaryFrom} " ></td>
                      <td  style="text-align: center;width: 49%;"></td>
                  </tr>
                  <tr style="font-size: 13px;">
                      
                      <td  style="text-align: center;width: 49%;">Salary</td>
                      <td  style="text-align: center;width: 49%;"></td>
                  </tr>
                  <tr style="height: 20px;"><td></td></tr>
                  <tr style="font-size: 13px;">
                      
                      <td  style="text-align: center;white-space: normal;width: 49%;"><input type="text" class="input-box" style="text-align: center;font-weight:bold; white-space: normal;" value="${$scope.empDetails.dept_des}"></td>
                      <td  style="text-align: center;width: 49%;"></td>
                  </tr>
                  <tr style="font-size: 13px;">
                      
                      <td  style="text-align: center;width: 49%;"> Department</td>
                      <td  style="text-align: center;width: 49%;"> </td>
                  </tr>
                  <tr style="height: 20px;"><td></td></tr>
                   <tr style="font-size: 13px;">
                      
                      <td  style="text-align: center;white-space: normal;width: 49%;"><input type="text" class="input-box" style="text-align: center;font-weight:bold; white-space: normal;" value="${$scope.empDetails.div_des ?$scope.empDetails.div_des:''}"></td>
                      <td  style="text-align: center;width: 49%;"></td>
                  </tr>
                  <tr style="font-size: 13px;">
                      
                      <td  style="text-align: center;width: 49%;"> Division</td>
                      <td  style="text-align: center;width: 49%;"> </td>
                  </tr>
                 
                  <tr style="height: 20px;"><td></td></tr>
                  <tr style="font-size: 13px;">
                      
                      <td  style="text-align: center;width: 49%;"><input type="text" class="input-box" style="text-align: center;font-weight:bold;" value="${$scope.empDetails.div_des ?$scope.empDetails.div_des:$scope.empDetails.dept_des}"></td>  
                      <td  style="text-align: center;width: 49%;"></td>
                  </tr>
                  <tr style="font-size: 13px;">
                      
                      <td  style="text-align: center;width: 49%;">Cost Center</td>
                      <td  style="text-align: center;width: 49%;"></td>
                  </tr>
              </table>
          </div>
      </div>
      
      
      
     
      <div class="section-header" style="width: 100%;border-bottom:  2px solid black; margin-top:-8px;">
        
      </div>
      <div class="section-header" style="width: 100%;border-bottom:  2px solid black; margin-top:-8px;">
        
      </div>
      
      
      
      <div class="signature-box" style="width: 100%; margin-left:-10px; display: flex; justify-content: space-between; margin-top: -20px; padding: 10px;">
    
     <!-- First Signature Box -->
    <div class="signature" style="flex: 1; padding-right: 10px;">
        <br><br>
        <div style="font-size: 13px; text-align: left;"><strong>Recommended by:</strong></div>
        <br>
          <p style="width: 100%; text-align: center;font-size: 13px;padding:0;margin:0;" >${$scope.empDetails.requester_name?$scope.empDetails.requester_name:'N/A'}</p>
         <input type="text" class="input-box" style="width: 100%; text-align: center; font-size:9px;" value="${$scope.empDetails.requester_name?'ELECTRONICALLY SIGNED: ' + $scope.empDetails.date_created:''} ">
        <br>
        <div style="font-size: 13px; text-align: center;">Division Head</div>
    </div>

    <!-- Vertical Line Separator -->
    <div style="border-left: 2px solid black; height: auto;"></div>

    <!-- Second Signature Box -->
    <div class="signature" style="flex: 1; padding: 0 10px;">
        <br><br>
        <div style="font-size: 13px; text-align: left;"><strong>Reviewed by:</strong></div>
        <br>
      
        <p style="width: 100%; text-align: center;font-size: 13px;padding:0;margin:0;" >${$scope.empDetails.hr_reviewed_date?$scope.empDetails.hr_name:''}</p>
         <input type="text" class="input-box" style="width: 100%; text-align: center; font-size:9px;" value="ELECTRONICALLY SIGNED: ${$scope.empDetails.hr_reviewed_date?$scope.empDetails.hr_reviewed_date:''} ">
        <br>
        <div style="font-size: 13px; text-align: center;">Manager – HR & Admin</div>
    </div>

    <!-- Vertical Line Separator -->
    <div style="border-left: 2px solid black; height: auto;"></div>

    <!-- Third Signature Box -->
    <div class="signature" style="flex: 1; padding-left: 10px;">
        <br><br>
        <div style="font-size: 13px; text-align: left;"><strong>Approved by:</strong></div>
        <br>

        <p style="width: 100%; text-align: center;font-size: 13px;padding:0;margin:0;" >${$scope.empDetails.dept_head_approved_date?$scope.empDetails.dept_head_name:''}</p>
        <input type="text" class="input-box" style="width: 100%; text-align: center; font-size:9px;" value="ELECTRONICALLY SIGNED: ${$scope.empDetails.dept_head_approved_date?$scope.empDetails.dept_head_approved_date:''} ">
        <br>
        <div style="font-size: 13px; text-align: center;">Department Head</div>
    </div>

</div>

      <br>
      <br>
      
      <div class="signature-box" style="width: 70%;margin-top: -10px;margin-right: 10px;">
          <div class="signature" style="padding-right:10px;" >
            
            <table style="font-size: 11px;">
              <tr>
                  <td>Distribution:</td>
                  <td>(1)</td>
                  <td>Employee Concerned</td>
              </tr>
              <tr>
                  <td></td>
                  <td></td>
                  <td style="display: flex; font-size: 11px;margin-right: 5px;margin-top:8px;">
                      <div style="padding-right: 5px;">
                          Date   
                      </div>
                      <div>
                          <!---<input type="text"  class="input-box" style="font-size:7px;padding:0;height: 11px;width: 60px;border-bottom: 1px solid black;"> --->
                      </div> 
                  </td>  
              </tr>
            
            </table>
            
          </div>
          
          <div class="signature" style="padding-left: 10px;">
                <table style="font-size: 11px;">
              <tr>
                  <td  style="width: 20px;">(2)</td>
                  <td style="width: 200px;">201 File</td>
                  <td </td>
                  <td</td>
                  
              </tr>
              <tr>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td style="display: flex; font-size: 11px;margin-right: 5px;margin-top:8px;">
                      <div style="padding-right: 5px;">
                          
                      </div>
                      <div>
                             
                      </div> 
                  </td>
              </tr>
            
            </table>
              
          </div>
      </div>
      <br>
      <br>
      <br>
      <br>
      <br>
      <br>
      <br>
      <br>
      <br>
      <br>
      <br>
      <br>
      
      
      <div align="right" style="bottom:0;font-size: 12px;">
      ${$scope.compFooter}
      </div>
      
      </div>
              `
      
          );
    }else{
      // $scope.empDetails.effectivity_date = new Date($scope.empDetails.effectivity_date);

            const companyFooter = {
              'ASPAC INTERNATIONAL INC.': 'Form No. HRA-AII 27 (Rev 1, Effective 7 February 2025)',
              'SUPERHAWK LOGISTICS INC.': 'Form No. HRA-SLI 027 (Rev 1, Effective 7 February 2025)'
            };

            // Get prefix or default to 'API'
            $scope.compFooter = companyFooter[$scope.empDetails.emp_company] || 'Form No. HRA-AHI 027 (Rev 1, Effective 7 February 2025)';


            newWin.document.write(`
              
              <style>
                .container {
                    width: 800px;
                    margin: auto;
                    /* border: 1px solid black; */
                    padding: 20px;
                }
                .header {
                    text-align: center;
                    font-weight: bold;
                    margin-bottom: 20px;
                }
                table {
                    width: 100%;
                    border-collapse: collapse;
                    margin-bottom: 20px;
                }
      
                .section-header {
                    
                    text-align: left;
                    margin: 10px 0;
                }
                .input-box {
                    border: none;
                    border-bottom: 2px solid black;
                    width: 100%;
                    height: 20px;
                    font-family:'Times New Roman';
                }
                .input-box:focus{
                    outline: none;
                }
                .signature-box {
                    display: flex;
                
                }   
                .signature {
      
                    width: 70%;
                }
      
          </style>
      
      
      <div class="container">
      <div class="header" style="text-align: center;">
      
          <img  src="${$scope.img}" style="width: 10%;">
          <div style="margin-top:10px;">PERSONNEL MOVEMENT ADVICE</div> 
                
      </div>
      
      <br>
      <div>
          <table style="font-size: 15px;margin: 0px; padding: 0;">
              <tr>
               <td style="width: 50%;margin-right:5px;"> <strong>Name of Employee:</strong> ` + $scope.empDetails.emp_fname + ' '+ $scope.empDetails.emp_mid + ' '+ $scope.empDetails.emp_lname + ' ' +$scope.empDetails.emp_suffix +`</td>
      
                  <td style="width: 40%;margin-right:5px;"><strong>Type of Employment: </strong>  ` + $scope.empDetails.employment_type + `</td>
              </tr>
              <tr>
                  <td style="width: 50%;margin-right:5px;"> <strong>PMA Reference No.:</strong>`+$scope.empDetails.form_ref+`</td>
                  <td style="width: 50%;margin-right:5px;"> <strong>I.D. No.: </strong> `+ $scope.empDetails.emp_code +`</td>
              </tr>
              <tr>
                  <td style="width: 60%; margin-right: 5px;"><strong>Date of Preparation: </strong>` + $scope.formattedDate + `</td>
                    <td style="width: 60%; margin-right: 5px;"><strong>Date Hired: </strong>` +  $scope.formattedDateHired + `</td>
              </tr>
              <tr>
                  <td style="width: 50%;margin-right:5px;"> <strong>Job Level: </strong> `+ 'LEVEL ' + $scope.empDetails.position_lvl + ' ' + $scope.lvlDesTo +`</td>
                  <td style="width: 50%;margin-right:5px;"><strong>Date of Effectivity: </strong> `+ $scope.formattedEfDate +` </td>
              </tr>
          </table>
      </div>
      
      <div style="font-size: 13px;margin-top:20px;margin-bottom: 20px;">
          You are hereby notified of the following actions affecting your employment:
      </div>
      
      
      
      
      <table>
          <tr style="border-bottom: solid 2px black ; font-size: 15px;" >
              <th  style="text-align: center;width: 33%;font-weight: bold;">NATURE OF ACTION</th>
              <td style="width: 1px;">:</td>
              <th  style="text-align: center;width: 33%;font-weight: bold;">FROM</th>
              <td style="width: 1px;">:</td>
              <th  style="text-align: center;width: 33%;font-weight: bold;">TO</th>
          </tr>
      
          <tr style=" font-size: 13px;" >
              <td   style="text-align: center;width: 33%;font-weight: bold;"> </td>
              <td style="width: 1px;"></td>
              <td   style="text-align: center;width: 33%;"> POSITION TITLE</td>
              <td style="width: 1px;">:</td>
              <td   style="text-align: center;width: 33%;"> POSITION TITLE</td>
          </tr>
      
      </table>
      <table >
         
          <tr style="font-size: 13px;">
              <td  style="width: 33%;">  
                  <input type="text" class="input-box" style="text-align: center;width:60px;" value="${$scope.empDetails.type === 'REGULARIZATION' ? '✔': ''}">Regularization 
              </td>
              <td style="width: 1px;">:</td>
              <td   style="text-align: center;width: 33%;font-weight: bold;"><div>${$scope.empDetails.type === 'REGULARIZATION'? $scope.empDetails.post_desc : ''}</div> <div>${$scope.empDetails.type === 'REGULARIZATION' ? '(Probationary)' : ''}</div></td>
              <td style="width: 1px;">:</td>
              <td   style="text-align: center;width: 33%;font-weight: bold;"><div>${$scope.empDetails.type === 'REGULARIZATION' ? $scope.empDetails.post_desc : ''}</div> <div>${$scope.empDetails.type === 'REGULARIZATION' ?'(Confirmed)': ''}</div></td>
        
          </tr>
          <tr style="font-size: 13px;">
              <td  style="width: 33%;">  
                  <input type="text" class="input-box" style="text-align: center;width:60px;"  value="${$scope.empDetails.type === 'SALARY ADJUSTMENT' ?'✔' : ''}">Salary Adjustment
              </td>
              <td style="width: 1px;">:</td>
              <td   style="text-align: center;width: 33%;font-weight: bold;"></td>
              <td style="width: 1px;">:</td>
              <td   style="text-align: center;width: 33%;font-weight: bold;"></td>
        
          </tr>
          <tr style="font-size: 13px;">
              <td  style="width: 33%;">  
                  <input type="text" class="input-box" style="text-align: center;width:60px;" value="${$scope.empDetails.type === 'PROMOTION' ?'✔' : ''}">Promotion
              </td>
              <td style="width: 1px;">:</td>
              <td   style="text-align: center;width: 33%;font-weight: bold;">
               ${$scope.empDetails.type === 'PROMOTION' 
                ? ( ($scope.empDetails.post_desc === $scope.empDetails.post_desc_to ?'':'<br>' + $scope.empDetails.post_desc )+
                  ($scope.lvlDes === $scope.lvlDesTo ?'':'<br>' + $scope.lvlDes )+
                  ($scope.empDetails.branch_name === $scope.empDetails.branch_name_to ?'':'<br>' + $scope.branchCN )+
                  ($scope.empDetails.proj_name === $scope.empDetails.proj_name_to ?'':'<br>' + $scope.empDetails.proj_name )) 
                : ''}
              </td>
              <td style="width: 1px;">:</td>
              <td   style="text-align: center;width: 33%;font-weight: bold;">
                 ${$scope.empDetails.type === 'PROMOTION' 
                ? (
                  ($scope.empDetails.post_desc === $scope.empDetails.post_desc_to ?'':'<br>' + $scope.empDetails.post_desc_to )+
                  ($scope.lvlDes === $scope.lvlDesTo ?'':'<br>' + $scope.lvlDesTo )+
                  ($scope.empDetails.branch_name === $scope.empDetails.branch_name_to ?'':'<br>' + $scope.branchCNTo )+
                  ($scope.empDetails.proj_name === $scope.empDetails.proj_name_to ?'':'<br>' + $scope.empDetails.proj_name_to )) 
                : ''}
              </td>
        
          </tr>
           <tr style="font-size: 13px;">
              <td  style="width: 33%;">  
                  <input type="text" class="input-box" style="text-align: center;width:60px;" value="${$scope.empDetails.type === 'TRANSFER' ?'✔' : ''}">Transfer
              </td>
              <td style="width: 1px;">:</td>
             <td   style="text-align: center;width: 33%;font-weight: bold;"><div>${
              $scope.empDetails.type === 'TRANSFER' ?( $scope.empDetails.is_temp=== '0' ?$scope.branchCN : 
                ($scope.empDetails.branch_name === $scope.empDetails.branch_name_to ?'':'<br>' + $scope.branchCN )+
                ($scope.empDetails.proj_name === $scope.empDetails.proj_name_to ?'':'<br>' + ($scope.empDetails.proj_name?$scope.empDetails.proj_name:'-') )
                ):''}</div></td>
              <td style="width: 1px;">:</td>
             
               <td   style="text-align: center;width: 33%;font-weight: bold;"><div>${
                $scope.empDetails.type === 'TRANSFER' ?( $scope.empDetails.is_temp=== '0' ?$scope.branchCNTo : 
                  ($scope.empDetails.branch_name === $scope.empDetails.branch_name_to ?'':'<br>' + $scope.branchCNTo )+
                  ($scope.empDetails.proj_name === $scope.empDetails.proj_name_to ?'':'<br>' + $scope.empDetails.proj_name_to )
                  ):''}</div></td>
          </tr>
          <tr style="font-size: 13px;">
              <td  style="width: 33%;">  
                  <input type="text" class="input-box" style="text-align: center;width:60px;" value="${$scope.empDetails.type === 'RECLASSIFICATION' ?'✔' : ''}">Reclassification/Demotion
              </td>
              <td style="width: 1px;">:</td>
              <td   style="text-align: center;width: 33%;font-weight: bold;"></td>
               ${$scope.empDetails.type === 'RECLASSIFICATION' 
                ? ( ($scope.empDetails.post_desc === $scope.empDetails.post_desc_to ?'':'<br>' + $scope.empDetails.post_desc )+
                  ($scope.lvlDes === $scope.lvlDesTo ?'':'<br>' + $scope.lvlDes )+
                  ($scope.empDetails.branch_name === $scope.empDetails.branch_name_to ?'':'<br>' + $scope.branchCN )+
                  ($scope.empDetails.proj_name === $scope.empDetails.proj_name_to ?'':'<br>' + $scope.empDetails.proj_name )) 
                : ''}
              <td style="width: 1px;">:</td>
              <td   style="text-align: center;width: 33%;font-weight: bold;">
               ${$scope.empDetails.type === 'RECLASSIFICATION' 
                ? (
                  ($scope.empDetails.post_desc === $scope.empDetails.post_desc_to ?'':'<br>' + $scope.empDetails.post_desc_to )+
                  ($scope.lvlDes === $scope.lvlDesTo ?'':'<br>' + $scope.lvlDesTo )+
                  ($scope.empDetails.branch_name === $scope.empDetails.branch_name_to ?'':'<br>' + $scope.branchCNTo )+
                  ($scope.empDetails.proj_name === $scope.empDetails.proj_name_to ?'':'<br>' + $scope.empDetails.proj_name_to )) 
                : ''}</td>
        
          </tr>
          <tr style="font-size: 13px;">
              <td  style="width: 33%;">  
                  <input type="text" class="input-box" style="text-align: center;width:60px;" value="${$scope.empDetails.type === 'CHANGE OF TITLE' ?'✔' : ''}">Change of Title
              </td>
              <td style="width: 1px;">:</td>
            <td style="text-align: center; width: 33%; font-weight: bold;">
              ${$scope.empDetails.type === 'CHANGE OF TITLE' 
                ? ($scope.empDetails.post_desc + 
                  ($scope.empDetails.branch_name === $scope.empDetails.branch_name_to ?'':'<br>' + $scope.branchCN )+
                  ($scope.empDetails.proj_name === $scope.empDetails.proj_name_to ?'':'<br>' + $scope.empDetails.proj_name )) 
                : ''}
            </td>

              <td style="width: 1px;">:</td>
              <td   style="text-align: center;width: 33%;font-weight: bold;">
              ${$scope.empDetails.type === 'CHANGE OF TITLE' 
                ? ($scope.empDetails.post_desc_to + 
                  ($scope.empDetails.branch_name === $scope.empDetails.branch_name_to ?'':'<br>' + $scope.branchCNTo )+
                  ($scope.empDetails.proj_name === $scope.empDetails.proj_name_to ?'':'<br>' + $scope.empDetails.proj_name_to )) 
                : ''}</td>
        
          </tr>
          <tr style="font-size: 13px;">
              <td  style="width: 33%;">  
                  <input type="text" class="input-box" style="text-align: center;width:60px;" value="${$scope.empDetails.type === 'OTHERS' ?'✔' : ''}">Others
              </td>
              <td style="width: 1px;">:</td>
              <td   style="text-align: center;width: 33%;font-weight: bold;font-weight: bold;"></td>
              <td style="width: 1px;">:</td>
              <td   style="text-align: center;width: 33%;font-weight: bold;"></td>
        
          </tr>
          
      </table>
      <br>
      <div style="display: flex; margin-top: 10px;">
          <div style="width:33%;padding-right:50px;text-align: left;margin-right: 20px;"> <!-- Left column -->
              <strong style="font-size: 13px;">Particulars/Justifications</strong>
              <br>
              <div style="font-size: 13px;">
              <div>
                ${$scope.empDetails.type === 'TRANSFER' && $scope.empDetails.is_temp === '1' ? 'Temporary Transfer<br>' : ''}
                 ${$scope.empDetails.type === 'PROMOTION' && $scope.empDetails.is_temp === '1' ? 'Probationary Promotion<br>' : ''}
              </div>
              <div style="overflow-wrap: break-word; ">
              ${ $scope.empDetails.remarks ? $scope.empDetails.remarks.toUpperCase() : '' }
           
              <br>
              ${$scope.empDetails.allowance ? `WITH ALLOWANCE PHP ${parseFloat($scope.empDetails.allowance).toFixed(2)}` : ''}
              </div>
                  
                
              </div>
          </div>
          <div style="width: 67%; text-align: center;margin-right: 20px;""> <!-- Right column -->
              <table style="width: 100%;">
                  <tr style="font-size: 11px;">
                      <td  style="text-align: center;width: 49%;"><input type="text" class="input-box" style="text-align: center;font-weight:bold;font-size:12px;" value="${$scope.empDetails.position_lvl > 6?'CONFIDENTIAL' :' PHP ' +$scope.formattedSalaryFrom } " PHP" ></td>
                      <td  style="text-align: center;width: 49%;"><input type="text" class="input-box" style="text-align: center;font-weight:bold;font-size:12px;" value="${$scope.empDetails.position_lvl > 6?'CONFIDENTIAL' :' PHP ' +$scope.formattedSalaryTo } "></td>
                  </tr>
                  <tr style="font-size: 13px;">
                      
                      <td  style="text-align: center;width: 49%;">Salary</td>
                      <td  style="text-align: center;width: 49%;">Salary</td>
                  </tr>
                  <tr style="height: 20px;"><td></td></tr>
                  <tr style="font-size: 11px;">
                      
                      <td  style="text-align: center;white-space: normal;width: 49%;"><input type="text" class="input-box" style="text-align: center;font-weight:bold;font-size:11px;" value="${$scope.empDetails.dept_des}"></td>
                      <td  style="text-align: center;width: 49%;"><input type="text" class="input-box" style="text-align: center;font-weight:bold;font-size:11px;" value="${$scope.empDetails.dept_des_to}"></td>
                  </tr>
                  <tr style="font-size: 13px;">
                      
                      <td  style="text-align: center;width: 49%;"> Department</td>
                      <td  style="text-align: center;width: 49%;"> Department</td>
                  </tr>
                  <tr style="height: 20px;"><td></td></tr>
                  <tr style="font-size: 11px;">
                      
                      <td  style="text-align: center;white-space: normal;width: 49%;"><input type="text" class="input-box" style="text-align: center;font-weight:bold;font-size:11px;" value="${$scope.empDetails.div_des}"></td>
                      <td  style="text-align: center;width: 49%;"><input type="text" class="input-box" style="text-align: center;font-weight:bold;font-size:11px;" value="${$scope.empDetails.div_des_to}"></td>
                  </tr>
                  <tr style="font-size: 13px;">
                      
                      <td  style="text-align: center;width: 49%;"> Division</td>
                      <td  style="text-align: center;width: 49%;"> Division</td>
                  </tr>
                  <tr style="height: 20px;"><td></td></tr>
                  <tr style="font-size: 13px;">
                      
                      <td  style="text-align: center;white-space: normal;width: 49%;"><input type="text" class="input-box" style="text-align: center;font-weight:bold;font-size:11px;" value="${$scope.empDetails.div_des ?$scope.empDetails.div_des:$scope.empDetails.dept_des}"></td>  
                      <td   style="text-align: center;white-space: normal;width: 49%;"><input type="text" class="input-box" style="text-align: center;font-weight:bold;font-size:11px;" value="${$scope.empDetails.div_des_to ?$scope.empDetails.div_des_to:$scope.empDetails.dept_des_to}"></td>
                  </tr>
                  <tr style="font-size: 13px;">
                      
                      <td  style="text-align: center;width: 49%;">Cost Center</td>
                      <td  style="text-align: center;width: 49%;">Cost Center</td>
                  </tr>
              </table>
          </div>
      </div>
      
        
      <div class="section-header" style="width: 100%;border-bottom:  2px solid black; margin-top:-8px;">
        
      </div>
      <div class="section-header" style="width: 100%;border-bottom:  2px solid black; margin-top:-8px;">
        
      </div>
      
      
      
      <div class="signature-box" style="width: 100%; margin-left:-10px; display: flex; justify-content: space-between; margin-top: -20px; padding: 10px;">
    
   <!-- First Signature Box -->
    <div class="signature" style="flex: 1; padding-right: 10px;">
        <br><br>
        <div style="font-size: 13px; text-align: left;"><strong>Recommended by:</strong></div>
        <br>
          <p style="width: 100%; text-align: center;font-size: 13px;padding:0;margin:0;" >${$scope.empDetails.requester_name}</p>
         <input type="text" class="input-box" style="width: 100%; text-align: center; font-size:9px;" value="ELECTRONICALLY SIGNED: ${$scope.empDetails.date_created} ">
        <br>
        <div style="font-size: 13px; text-align: center;">Division Head</div>
    </div>

    <!-- Vertical Line Separator -->
    <div style="border-left: 2px solid black; height: auto;"></div>

    <!-- Second Signature Box -->
    <div class="signature" style="flex: 1; padding: 0 10px;">
        <br><br>
        <div style="font-size: 13px; text-align: left;"><strong>Reviewed by:</strong></div>
        <br>
      
        <p style="width: 100%; text-align: center;font-size: 13px;padding:0;margin:0;" >${$scope.empDetails.hr_reviewed_date?$scope.empDetails.hr_name:''}</p>
         <input type="text" class="input-box" style="width: 100%; text-align: center; font-size:9px;" value="ELECTRONICALLY SIGNED: ${$scope.empDetails.hr_reviewed_date?$scope.empDetails.hr_reviewed_date:''} ">
        <br>
        <div style="font-size: 13px; text-align: center;">Manager – HR & Admin</div>
    </div>

    <!-- Vertical Line Separator -->
    <div style="border-left: 2px solid black; height: auto;"></div>

    <!-- Third Signature Box -->
    <div class="signature" style="flex: 1; padding-left: 10px;">
        <br><br>
        <div style="font-size: 13px; text-align: left;"><strong>Approved by:</strong></div>
        <br>

        <p style="width: 100%; text-align: center;font-size: 13px;padding:0;margin:0;" >${$scope.empDetails.dept_head_approved_date?$scope.empDetails.dept_head_name:''}</p>
        <input type="text" class="input-box" style="width: 100%; text-align: center; font-size:9px;" value="ELECTRONICALLY SIGNED: ${$scope.empDetails.dept_head_approved_date?$scope.empDetails.dept_head_approved_date:''} ">
        <br>
        <div style="font-size: 13px; text-align: center;">Department Head</div>
    </div>

</div>


      <br>
      <br>
      
      <div class="signature-box" style="width: 70%;margin-top: -10px;margin-right: 10px;">
          <div class="signature" style="padding-right:10px;" >
            
            <table style="font-size: 11px;">
              <tr>
                  <td>Distribution:</td>
                  <td>(1)</td>
                  <td>Employee Concerned</td>
              </tr>
              <tr>
                  <td></td>
                  <td></td>
                  <td style="display: flex; font-size: 11px;margin-right: 5px;margin-top:8px;">
                      <div style="padding-right: 5px;">
                          Date   
                      </div>
                      <div>
                          <!---<input type="text"  class="input-box" style="font-size:7px;padding:0;height: 11px;width: 60px;border-bottom: 1px solid black;"> --->
                      </div> 
                  </td>  
              </tr>
            
            </table>
            
          </div>
          
          <div class="signature" style="padding-left: 10px;">
                <table style="font-size: 11px;">
              <tr>
                  <td  style="width: 20px;">(2)</td>
                  <td style="width: 200px;">201 File</td>
                  <td </td>
                  <td</td>
                  
              </tr>
              <tr>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td style="display: flex; font-size: 11px;margin-right: 5px;margin-top:8px;">
                      <div style="padding-right: 5px;">
                          
                      </div>
                      <div>
                             
                      </div> 
                  </td>
              </tr>
            
            </table>
              
          </div>
      </div>
      <br>
      <br>
      <br>
      <br>
      
      
      <div align="right" style="bottom:0;font-size: 12px;">
          ${$scope.compFooter}
      </div>
      
      </div>
              `
      
          );
    }

   
    setTimeout(function () {
  
      newWin.print();
      newWin.close();
   
    }, 5); 

  
  };

  $scope.exportContract = function () {
    

    if($scope.empDetails.emp_probi=='NO' ){
      
      $scope.empProbi = 'REGULAR'

}else{  
      $scope.empProbi = 'PROBATIONARY'
}

$scope.formattedSalaryFrom= parseFloat($scope.empDetails.salary_from || 0)
.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

$scope.formattedSalaryTo = parseFloat($scope.empDetails.salary_to || 0)
.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

// Assuming $scope.hdate is in a valid date format (e.g., 'YYYY-MM-DD')
  var hdate = new Date($scope.empDetails.emp_hdate);
  var hdateOn = new Date($scope.empDetails.emp_hdate);

  

  // Add 179 days to the current date
  hdate.setDate(hdate.getDate() + 179);

  $scope.commencingOn = hdateOn.toLocaleDateString('en-US', { 
    year: 'numeric', month: 'long', day: 'numeric' 
}).toUpperCase();

  $scope.commencingTo = hdate.toLocaleDateString('en-US', { 
    year: 'numeric', month: 'long', day: 'numeric' 
}).toUpperCase();



var today = new Date();

// Get the day of the month
$scope.tday = today.getDate();

// Get the full month name in uppercase
$scope.tmonth = today.toLocaleString('en-US', { month: 'long' }).toUpperCase();

// Function to get the ordinal suffix for the day
$scope.ordinal = function(n) { 
    if (n > 3 && n < 21) return n + 'th'; // Special case for 11th-13th
    switch (n % 10) {
        case 1: return n + 'st';
        case 2: return n + 'nd';
        case 3: return n + 'rd';
        default: return n + 'th';
    }
};



let todays = new Date(); // Current date
$scope.cDate = todays.toLocaleDateString('en-US', { 
    year: 'numeric', month: 'long', day: 'numeric' 
}).toUpperCase();

$scope.img = 'contents/images/companies/ASPAC.png'
    let content = `
    <html xmlns:o='urn:schemas-microsoft-com:office:office' 
          xmlns:w='urn:schemas-microsoft-com:office:word' 
          xmlns='http://www.w3.org/TR/REC-html40'>
    <head>
        <meta charset='utf-8'>
        <title>Contract</title>
       <style>
          .container {
              width: 800px;
              margin: auto;
              /* border: 1px solid black; */
              
              font-family:'Times New Roman';
          }
          .contract {
              padding:80px;
              padding-top:10px;
              background-color: white;
              font-family:'Times New Roman';
              line-height: 1.2;
              font-size:16.5px;
          }

          .text-center {
              text-align: center;
              font-size: 16.5px;
              font-weight: bold;
          }

         .text-justify {
              text-align: justify;
              text-indent: 50px; /* Adjust the value for more/less indentation */
          }

    </style>


<div class="container">

  <div class="contract">
      <h2 s class="text-center"> CONTRACT OF PROBATIONARY EMPLOYMENT</h2>
      <br>

      
      <p class="">
          <strong>KNOW ALL MEN BY THESE PRESENTS:</strong>
      </p>
      
      <p class="text-justify indent">
          This agreement made by and between <strong>`+$scope.empDetails.emp_company+`</strong>, a corporation duly organized and existing under the laws of the Philippines, herein represented by its Manager – HR & Admin <strong>`+$scope.empDetails.hr_name+`</strong> with principal office at Kaingin Road, Multinational Village, Parañaque City, hereinafter referred to as the <strong>EMPLOYER</strong>, and <strong>`+$scope.empDetails.emp_fname+ ' ' +$scope.empDetails.emp_mid +' '+ $scope.empDetails.emp_lname+`</strong>, of legal age, with principal address at <strong>`+ $scope.empDetails.emp_address+`</strong>, hereinafter referred to as the <strong>EMPLOYEE</strong>.
      </p>

        
      <h3 class="text-center">WITNESSETH</h3>

      <p class="">
          The <strong>EMPLOYER</strong> hereby engages the services of the <strong>EMPLOYEE</strong> as <strong>`+$scope.empDetails.post_desc_to+`</strong>, subject to the following terms and conditions:
      </p>

      <p>1. The <strong>EMPLOYEE</strong> shall be hired as a <strong>PROBATIONARY EMPLOYEE</strong> and will be tasked to do the duties and responsibilities of <strong>`+$scope.empDetails.post_desc_to+`</strong>, assigned at <strong>`+$scope.empDetails.div_des_to+` / `+ $scope.empDetails.dept_des_to +`</strong> commencing on <strong>`+$scope.commencingOn+`</strong> to <strong>` + $scope.commencingTo +`</strong> .</p>

      <p>2. The <strong>EMPLOYEE’S</strong> compensation shall be <strong>Php `+$scope.formattedSalaryTo+`/month</strong>. Said amount of salary shall be treated as confidential by both parties and shall not be disclosed to others.</p>

      <p>3. The <strong>EMPLOYEE’S</strong> shall be entitled to the company benefits as stated in the Annex A.
      Summary of Employee Benefits indicating benefits of the employee.</p>

      <p>4. The <strong>EMPLOYEE’S</strong> performance shall be regularly evaluated. If the probationary
      employee fails to meet the required rating of 3.0 in the performance evaluation and
      management system, his/her employment shall be terminated due to inefficiency.</p>

      <p>5. The <strong>EMPLOYEE’S</strong> employment shall be subject to the rules and regulations established by the <strong>EMPLOYER</strong>. Any violation of the rules and regulations of the <strong>EMPLOYER</strong> and any falsification or misrepresentation in the <strong>EMPLOYEE’S</strong> application shall be sufficient ground for the <strong>EMPLOYEE’S</strong> dismissal. In case the <strong>EMPLOYEE</strong> failed to comply with his duties and responsibilities and/or failed to meet company standards, the <strong>EMPLOYER</strong> also has the right to terminate the employment of the <strong>EMPLOYEE</strong>. Should the <strong>EMPLOYEE</strong> at any time and for whatever cause decide to resign from the company, he shall give the <strong>EMPLOYER</strong> at least <strong>THIRTY (30) DAYS</strong> advance notice of such resignation.</p>


      <br>
      <br>
      <br>
      <br>
    
      <p><strong>6.</strong> The <strong>EMPLOYEE</strong> agrees to devote the whole of his time and attention during business hours to the business of the <strong>EMPLOYER</strong> and shall not engage in any other employment, capacity or undertaking and neither be financially interested in any other entity, firm or corporation undertaking or carrying on any business of a similar nature to or which may compete with that of the <strong>EMPLOYER</strong> nor be commenced with any other organization in any manner which would interfere with or hinder the <strong>EMPLOYEE’S</strong> duties and responsibilities with the <strong>EMPLOYER</strong>.</p>
      
      <p><strong>7.</strong> The <strong>EMPLOYEE</strong> shall not divulge any matter relating to the business of the <strong>EMPLOYER</strong> or to any customer which may become known to the <strong>EMPLOYEE</strong> by reason of his employment or otherwise, save in so far as may be necessary in the interests of the <strong>EMPLOYER’s</strong> business.</p>

      <p><strong>8.</strong> The <strong>EMPLOYEE</strong> agrees not to be employed by any of the <strong>EMPLOYER’S</strong> competitors for a period of at least one (1) year subsequent to the <strong>EMPLOYEE’S</strong> separation.</p>

      <p><strong>9.</strong> In the event of the breach of this agreement by the <strong>EMPLOYEE</strong>, the <strong>EMPLOYER</strong> may terminate this agreement by serving notice thereof to the <strong>EMPLOYEE</strong> and payment of the <strong>EMPLOYEE’S</strong> last earned salary.</p>

      <br>
      <br>
      
      <p><strong style="font-style:italic;">IN WITNESS WHEREOF</strong>, we have hereunto set our hands this <strong>`+'&nbsp'+$scope.ordinal()+'&nbsp'+` day of `+'&nbsp'+$scope.tmonth +'&nbsp'+`</strong>, Parañaque City.</p>
      <br>
      <p><strong>`+$scope.empDetails.emp_company+`</strong></p>

      <p style="margin-left:20px;">By:</p>

      
    <table style="width: 100%; border-collapse: collapse;">
      <tr>
        <td style="text-align: center; vertical-align: top;">
          <p style="margin: 0;"><strong>`+$scope.empDetails.hr_name+`</strong></p>
          <p style="font-style: italic; margin: 0;">Manager – HR & Admin</p>
        </td>
        <td style="text-align: center; vertical-align: top;">
          <p style="margin: 0;"><strong>`+$scope.empDetails.emp_fname + ' ' + $scope.empDetails.emp_mid + ' ' + $scope.empDetails.emp_lname+`</strong></p>
          <p style="font-style: italic; margin: 0;">Employee</p>
        </td>
      </tr>
    </table>

        
      <br>
      <br>

    
  <div style="font-family:calibri;font-size:15px;">
      <p><strong>`+$scope.cDate +`</strong></p>
      <p style="margin:0;"<strong>`+$scope.empDetails.emp_fname + ' ' + $scope.empDetails.emp_mid + ' ' + $scope.empDetails.emp_lname +`</strong></p>
      <p style="margin:0;"><strong>`+$scope.empDetails.emp_address +`</strong></p>
          <br>
          <br>  
          
       <p>Dear <strong>`+$scope.empDetails.emp_fname + ' ' + $scope.empDetails.emp_mid + ' ' + $scope.empDetails.emp_lname +`</strong>,</p>

      <p>I am pleased to inform you of your acceptance into <strong>`+$scope.empDetails.emp_company +`</strong> and appointment as <strong> `+$scope.empDetails.post_desc_to +`</strong> (Probationary employee) under <strong>`+$scope.empDetails.div_des_to +` / `+$scope.empDetails.dept_des_to +`</strong> effective <strong>`+$scope.commencingOn+`</strong> to <strong>` + $scope.commencingTo +`</strong> .</p>

      <p>As an employee of <strong>`+$scope.empDetails.emp_company +`</strong>, your salary and benefits will be administered in accordance with company policy.</p>

      <p>In this regard, you will receive a starting monthly salary of <strong>Php `+$scope.formattedSalaryTo+`/month </strong>. Your performance will subsequently determine your entitlements to the company’s merit program. You will enjoy the benefits usually granted by the company to its employees including HMO coverage, group life insurance, vacation and sick leaves after your confirmation to regularization.</p>

      <p>The above compensation shall be subject to statutory/mandatory deductions for the following: Social Security System (SSS) premium, Pag-Ibig premium, and Philhealth. You shall be entitled to all benefits due to an employee of your rank.</p>

      <p>The conditions of employment including your benefits will be discussed in greater detail during your orientation.</p>

      <p>As an employee of this company, you are expected to follow its rules, regulations, and policies. Unauthorized disclosure of any trade secrets and company information classified as confidential merits termination. Matters classified as confidential include terms of your employment and all information technology, sales and services, corporate plans of <strong>`+$scope.empDetails.emp_company +`</strong>, and all communication handled through any of its shared services and industry partner.</p>



    <br>
      <br>
      <br>
      <br>
      <br>
      <br>
      <br>
      <br>
      <br>
      <br>
      <br>
      <br>
      <br>
      <br>
      <br>
      <br>
      <br>
      <br>
      <br>
      

  <p>The application for employment form completely filled out by you and this appointment letter
  constitute the terms of your employment. It is understood and agreed upon that the services to be
  rendered by your under this agreement shall be performed at all times to the satisfaction of the
  Company.</p>
  <br>
  <p><strong>Welcome to `+$scope.empDetails.emp_company +`!</strong></p>
  <p><strong>Very truly yours,</strong></p>
  <br>

  <p style="margin:0;"><strong>`+$scope.empDetails.hr_name +`</strong></p>
  <p style="margin:0;">Manager – HR &amp; Admin</p>
  <br>
  <p><strong>Conforme:</strong></p>

  <p><strong> `+$scope.empDetails.emp_fname + ' ' + $scope.empDetails.emp_mid + ' ' + $scope.empDetails.emp_lname +`</strong></p>
  <p style="font-size:10px; margin: 0;">CC: Employee</p>
  <p style="font-size:10px; margin: 0;">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;201 File</p>

    </div>   

  <br>
      <br>
      <br>
      <br>
      <br>
      <br>
      <br>
      <br>
      <br>
      <br>
      <br>
      <br>
      <br>
      <br>
      <br>
      <br>
      <br>
      <br>
      <br>
      <br>
      <br>
      <br>
      <br>
      <br>
      <br>
      <br>
      <br>
      <br>
      <br>
      <br>
      <br>
      <h3 style="text-align: center;">STRICTLY CONFIDENTIAL</h3>
      <br>
      <br>
      <div style="font-family: Calibri;">
            <p style="margin:0;"><strong>JOB OFFER SHEET FOR </strong>`+$scope.empDetails.emp_fname + ' ' + $scope.empDetails.emp_mid + ' ' + $scope.empDetails.emp_lname +`</p>

            <p style="margin:0;padding-left:150px;">&nbsp;`+$scope.empDetails.post_desc + `<br>
              &nbsp;`+$scope.empDetails.div_des_to+` / `+ $scope.empDetails.dept_des_to +`</p>

            <p><strong>REMUNERATION PACKAGE</strong><br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Basic Pay &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Php `+$scope.formattedSalaryTo + ` /month <strong>Probationary</strong><br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 13th month pay (Equivalent to one month salary/pro-rated)</p>

            <p><strong>MANDATORY BENEFITS</strong><br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Social Security System (SSS) Premium<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Philippine Health Insurance<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Pag-Ibig Premium</p>

            <p><strong>COMPANY BENEFITS</strong><br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Group Life Insurance<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; HMO (after being confirmed as regular employee)<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Leave Credit (5 VL/ 5 SL)*<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;* After one year of being confirmed as regular employee of the company</p>

            <p><strong>OTHERS</strong><br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Birthday Leave<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Bereavement Leave (for immediate family member)<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Christmas Package<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Company Social &amp; Athletic Activities<br>
            &nbsp;&nbsp;&nbsp;&nbsp; &nbsp;&nbsp;&nbsp;&nbsp; &nbsp;&nbsp;&nbsp;&nbsp; Training and Development</p>

            <p><strong>Noted by:</strong><br>
            <br>
            <br>
           `+$scope.empDetails.hr_name+`<br>
            Manager – HR &amp; Admin</p>

            <p><strong>Conforme:</strong>
            <br>
            <br>
             `+$scope.empDetails.emp_fname + ' ' + $scope.empDetails.emp_mid + ' ' + $scope.empDetails.emp_lname +`<br>
             Cc: 201</p>
      </div>

      
  </div>



</div>
    </body>
    </html>`;

    // Create a Blob with Word format (MIME type)
    let blob = new Blob(["\ufeff", content], { type: "application/msword" });

    // Create a download link
    let link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "Probationary_Contract.doc";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};


$scope.printContract = function () {


    console.log($scope.empDetails.type,"type");

    if (["", "N/A", "n/a", "na", "NA"].includes($scope.empDetails.emp_suffix)) {
      $scope.empDetails.emp_suffix = "";
  }
  

    if($scope.empDetails.position_lvl > 6 ){
      $scope.formattedSalaryFrom = 'CONFIDENTIAL'
      $scope.formattedSalaryTo  = 'CONFIDENTIAL'
    }else{
      $scope.formattedSalaryFrom= 'Php ' + parseFloat($scope.empDetails.salary_from || 0)
      .toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '/month';
  
      $scope.formattedSalaryTo = 'Php ' + parseFloat($scope.empDetails.salary_to || 0)
      .toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '/month';
    }
 

    // Assuming $scope.hdate is in a valid date format (e.g., 'YYYY-MM-DD')
  
      
      var dateString = $scope.empDetails.effectivity_date;
      var hdate = new Date(dateString); 
      var hdateOn = new Date(dateString);
        

      // Add 179 days to the current date
      hdate.setDate(hdate.getDate() + 179);

      $scope.commencingOn = hdateOn.toLocaleDateString('en-US', { 
        year: 'numeric', month: 'long', day: 'numeric' 
    }).toUpperCase();

      $scope.commencingTo = hdate.toLocaleDateString('en-US', { 
        year: 'numeric', month: 'long', day: 'numeric' 
    }).toUpperCase();


    var today = new Date();

    // Get the day of the month
    $scope.tday = today.getDate();

    // Get the full month name in uppercase
    $scope.tmonth = today.toLocaleString('en-US', { month: 'long' }).toUpperCase();

    // Function to get the ordinal suffix for the day
    $scope.ordinal = function(n) { 
        if (n > 3 && n < 21) return n + 'th'; // Special case for 11th-13th
        switch (n % 10) {
            case 1: return n + 'st';
            case 2: return n + 'nd';
            case 3: return n + 'rd';
            default: return n + 'th';
        }
    };


    
    // Get the current date
    var tdays = new Date($scope.empDetails.emp_hdate);
    var tday = tdays.getDate();


    let todays = new Date(); // Current date
    $scope.cDate = todays.toLocaleDateString('en-US', { 
        year: 'numeric', month: 'long', day: 'numeric' 
    }).toUpperCase();

    $scope.img = 'contents/images/companies/ASPAC.png'

    const newWin = window.open("");

    if($scope.empDetails.type == 'NEW HIRE'){
      if($scope.empDetails.proj_assigned == 'NO'){
        newWin.document.write(`
          
          <style>
             .container {
                 width: 800px;
                 margin: auto;
                 /* border: 1px solid black; */
                 
                 font-family:'Times New Roman';
             }
             .contract {
                 padding:80px;
                 padding-top:10px;
                 background-color: white;
                 font-family:'Times New Roman';
                 line-height: 1.2;
                 font-size:16.5px;
             }
   
             .text-center {
                 text-align: center;
                 font-size: 16.5px;
                 font-weight: bold;
             }
   
            .text-justify {
                 text-align: justify;
                 text-indent: 50px; /* Adjust the value for more/less indentation */
             }

             .page-break {
                page-break-before: always; /* Forces a new page before this element */
            }
   
       </style>
   
   
   <div class="container">
           <p style="padding-left:80px; font-size:8px;">`+$scope.empDetails.form_ref+`</p>
     <div class="contract">
             <br>
         <br>
         <h2  class="text-center"> CONTRACT OF PROBATIONARY EMPLOYMENT </h2>
        <br>
     
         <p class="">
             <strong>KNOW ALL MEN BY THESE PRESENTS:</strong>
         </p>
         
         <p class="text-justify indent">
             This agreement made by and between <strong>`+$scope.empDetails.emp_company+`</strong>, a corporation duly organized and existing under the laws of the Philippines, herein represented by its Manager – HR & Admin <strong>`+$scope.empDetails.c_hr_name+`</strong> with principal office at Kaingin Road, Multinational Village, Parañaque City, hereinafter referred to as the <strong>EMPLOYER</strong>, and <strong>`+$scope.empDetails.emp_fname+ ' ' +$scope.empDetails.emp_mid +' '+ $scope.empDetails.emp_lname+' '+ $scope.empDetails.emp_suffix + ` </strong>, of legal age, with principal address at <strong>`+ $scope.empDetails.emp_address+`</strong>, hereinafter referred to as the <strong>EMPLOYEE</strong>.
         </p>
   
           
         <h3 class="text-center">WITNESSETH</h3>
   
         <p class="">
             The <strong>EMPLOYER</strong> hereby engages the services of the <strong>EMPLOYEE</strong> as <strong>`+$scope.empDetails.post_desc+`</strong>, subject to the following terms and conditions:
         </p>
   
          <p>1. The <strong>EMPLOYEE</strong> shall be hired as a <strong>PROBATIONARY EMPLOYEE</strong> and will be tasked to do the duties and responsibilities of <strong>`+$scope.empDetails.post_desc+`</strong>, assigned at <strong>`+$scope.empDetails.div_des+` / `+ $scope.empDetails.dept_des +`</strong> commencing on <strong>`+$scope.commencingOn+`</strong> to <strong>` + $scope.commencingTo +`</strong> .</p>
   
         <p>2. The <strong>EMPLOYEE’S</strong> compensation shall be <strong>`+$scope.formattedSalaryFrom+`</strong>. Said amount of salary shall be treated as confidential by both parties and shall not be disclosed to others.</p>
   
        <p>3. The <strong>EMPLOYEE’S</strong> shall be entitled to the company benefits as stated in the Annex A.
          Summary of Employee Benefits indicating benefits of the employee.</p>

        <p>4. The <strong>EMPLOYEE’S</strong> performance shall be regularly evaluated. If the probationary
        employee fails to meet the required rating of 3.0 in the performance evaluation and
        management system, his/her employment shall be terminated due to inefficiency.</p>

        <p>5. The <strong>EMPLOYEE’S</strong> employment shall be subject to the rules and regulations established by the <strong>EMPLOYER</strong>. Any violation of the rules and regulations of the <strong>EMPLOYER</strong> and any falsification or misrepresentation in the <strong>EMPLOYEE’S</strong> application shall be sufficient ground for the <strong>EMPLOYEE’S</strong> dismissal. In case the <strong>EMPLOYEE</strong> failed to comply with his duties and responsibilities and/or failed to meet company standards, the <strong>EMPLOYER</strong> also has the right to terminate the employment of the <strong>EMPLOYEE</strong>. Should the <strong>EMPLOYEE</strong> at any time and for whatever cause decide to resign from the company, he shall give the <strong>EMPLOYER</strong> at least <strong>THIRTY (30) DAYS</strong> advance notice of such resignation.</p>

   
          <div class="page-break"></div>

          <br>
          <br>
          <br>
          <br>
          <br>
          
   
        <p>6. The <strong>EMPLOYEE</strong> agrees to devote the whole of his time and attention during business hours to the business of the <strong>EMPLOYER</strong> and shall not engage in any other employment, capacity, or undertaking and neither be financially interested in any other entity, firm, or corporation undertaking or carrying on any business of a similar nature to or which may compete with that of the <strong>EMPLOYER</strong>, nor be commenced with any other organization in any manner which would interfere with or hinder the <strong>EMPLOYEE’S</strong> duties and responsibilities with the <strong>EMPLOYER</strong>.</p>

        <p>7. The <strong>EMPLOYEE</strong> shall not divulge any matter relating to the business of the <strong>EMPLOYER</strong> or to any customer which may become known to the <strong>EMPLOYEE</strong> by reason of his employment or otherwise, save in so far as may be necessary in the interests of the <strong>EMPLOYER’S</strong> business.</p>

        <p>8. The <strong>EMPLOYEE</strong> agrees not to be employed by any of the <strong>EMPLOYER’S</strong> competitors for a period of at least <strong>ONE (1) YEAR</strong> subsequent to the <strong>EMPLOYEE’S</strong> separation.</p>

        <p>9. In the event of the breach of this agreement by the <strong>EMPLOYEE</strong>, the <strong>EMPLOYER</strong> may terminate this agreement by serving notice thereof to the <strong>EMPLOYEE</strong> and payment of the <strong>EMPLOYEE’S</strong> last earned salary.</p>


   
         <br>
         
         
         <p><strong style="font-style:italic;">IN WITNESS WHEREOF</strong>, we have hereunto set our hands this <strong>`+'&nbsp'+$scope.ordinal($scope.tday)+'&nbsp'+` day of `+'&nbsp'+$scope.tmonth +'&nbsp'+`</strong>, Parañaque City.</p>
         <br>
         <p><strong>`+$scope.empDetails.emp_company+`</strong></p>
   
         <p style="margin-left:20px;">By:</p>
   
         
       <div style="display: flex; justify-content: space-between; align-items: flex-start;">
         <div style="text-align: center; flex: 1;">
             <p style="margin: 0;"><strong>`+$scope.empDetails.c_hr_name+`</strong></p>
           <p style="font-style:italic;margin: 0;">Manager – HR & Admin</p>
   
         </div>
         <div style="text-align: center; flex: 1;">
           <p style="margin: 0;"><strong>`+$scope.empDetails.emp_fname + ' ' + $scope.empDetails.emp_mid + ' ' + $scope.empDetails.emp_lname +' '+ $scope.empDetails.emp_suffix + `</strong></p>
           <p style="font-style:italic;margin: 0;">Employee</p>
   
         </div>
   
       </div>
     
      
        <div class="page-break"></div>
         
         <br> <p style=" font-size:8px;">`+$scope.empDetails.form_ref+`</p>
        <br>
         
     <div style="font-family:calibri; font-size:15px;">
         <p ><strong>`+$scope.cDate +`</strong></p>
         <p style="margin:0;"><strong>`+$scope.empDetails.emp_fname + ' ' + $scope.empDetails.emp_mid + ' ' + $scope.empDetails.emp_lname +' '+ $scope.empDetails.emp_suffix + `</strong></p>
         <p style="margin:0; width:80%;"><strong>`+$scope.empDetails.emp_address +`</strong></p>
          
          <p>Dear <strong>`+$scope.empDetails.emp_fname + ' ' + $scope.empDetails.emp_mid + ' ' + $scope.empDetails.emp_lname+' '+ $scope.empDetails.emp_suffix + `</strong>,</p>
           
         <p>I am pleased to inform you of your acceptance into <strong>`+$scope.empDetails.emp_company +`</strong> and appointment as <strong> `+$scope.empDetails.post_desc_to +`</strong> (Probationary employee) under <strong>`+$scope.empDetails.div_des_to +` / `+$scope.empDetails.dept_des_to +`</strong> effective <strong>`+$scope.commencingOn+`</strong> to <strong>` + $scope.commencingTo +`</strong> .</p>

  

         <p>As an employee of <strong>`+$scope.empDetails.emp_company +`</strong>, your salary and benefits will be administered in accordance with company policy.</p>
   
         <p>In this regard, you will receive a starting monthly salary of <strong>`+$scope.formattedSalaryFrom+`</strong>. Your performance will subsequently determine your entitlements to the company’s merit program. You will enjoy the benefits usually granted by the company to its employees including HMO coverage, group life insurance, vacation and sick leaves after your confirmation to regularization.</p>
   
         <p>The above compensation shall be subject to statutory/mandatory deductions for the following: Social Security System (SSS) premium, Pag-Ibig premium, and Philhealth. You shall be entitled to all benefits due to an employee of your rank.</p>
   
         <p>The conditions of employment including your benefits will be discussed in greater detail during your orientation.</p>
   
         <p>As an employee of this company, you are expected to follow its rules, regulations, and policies. Unauthorized disclosure of any trade secrets and company information classified as confidential merits termination. Matters classified as confidential include terms of your employment and all information technology, sales and services, corporate plans of <strong>`+$scope.empDetails.emp_company +`</strong>, and all communication handled through any of its shared services and industry partner.</p>
   
     <p>The application for employment form completely filled out by you and this appointment letter
     constitute the terms of your employment. It is understood and agreed upon that the services to be
     rendered by your under this agreement shall be performed at all times to the satisfaction of the
     Company.</p>
 
     <p><strong>Welcome to `+$scope.empDetails.emp_company +`!</strong></p>
     <p><strong>Very truly yours,</strong></p>
     <br>
   
     <p style="margin:0;"><strong>`+$scope.empDetails.c_hr_name +`</strong></p>
     <p style="margin:0;">Manager – HR &amp; Admin</p>
   
     <p><strong>Conforme:</strong></p>
   
     <p><strong> `+$scope.empDetails.emp_fname + ' ' + $scope.empDetails.emp_mid + ' ' + $scope.empDetails.emp_lname+' '+ $scope.empDetails.emp_suffix + `</strong></p>
     <p style="font-size:10px; margin: 0;">CC: Employee</p>
     <p style="font-size:10px; margin: 0;">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;201 File</p>
          
    </div>  
      
      <div class="page-break"></div>
          <br> <p style=" font-size:8px;">`+$scope.empDetails.form_ref+`</p>
     
          <br>
          <br>
         <h3 style="text-align: center;">STRICTLY CONFIDENTIAL</h3>
         <br>
         <br>
         <div style="font-family: Calibri;">
               <strong><p style="margin:0;">JOB OFFER SHEET FOR &nbsp;`+$scope.empDetails.emp_fname + ' ' + $scope.empDetails.emp_mid + ' ' + $scope.empDetails.emp_lname +' '+ $scope.empDetails.emp_suffix + `</p>
   
               <p style="margin:0;padding-left:150px;">&nbsp;`+$scope.empDetails.post_desc + `<br>
                 &nbsp;`+$scope.empDetails.div_des+` / `+ $scope.empDetails.dept_des +`</p></strong>
   
               <p><strong>REMUNERATION PACKAGE</strong><br>
               &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Basic Pay &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Php `+$scope.formattedSalaryFrom + ` /month <strong>Probationary</strong><br>
               &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 13th month pay (Equivalent to one month salary/pro-rated)</p>
   
               <p><strong>MANDATORY BENEFITS</strong><br>
               &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Social Security System (SSS) Premium<br>
               &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Philippine Health Insurance<br>
               &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Pag-Ibig Premium</p>
   
               <p><strong>COMPANY BENEFITS</strong><br>
               &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Group Life Insurance<br>
               &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; HMO (after being confirmed as regular employee)<br>
               &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Leave Credit (5 VL/ 5 SL)*<br>
               &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;*5 days Vacation Leave (VL) and 5 days Sick Leave (SL) after completing one (1) year of 
               &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;service from
               the date of hiring. At the end of the 2 nd year and thereafter, one (1) 
               &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;additional VL and one (1)
               additional SL credits shall be granted each year of continued 
               &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;service, up to maximum of fifteen (15)
               VL and fifteen (15) SL.</p>
    
               <p><strong>OTHERS</strong><br>
               &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Birthday Leave (may be availed after one (1) year from the date of hiring)<br>
               &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Bereavement<br>
               &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Christmas Package<br>
               &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Company Social &amp; Athletic Activities<br>
               &nbsp;&nbsp;&nbsp; &nbsp;&nbsp;&nbsp;&nbsp; &nbsp;&nbsp;&nbsp;&nbsp; Training and Development</p>
   
               <p><strong>Noted by:</strong>
               <br>
               <br>
              `+$scope.empDetails.c_hr_name+`<br>
               Manager – HR &amp; Admin</p>
   
               <p><strong>Conforme:</strong>
               
               <br>
               <br>
                `+$scope.empDetails.emp_fname + ' ' + $scope.empDetails.emp_mid + ' ' + $scope.empDetails.emp_lname +' '+ $scope.empDetails.emp_suffix + `<br>
                <strong>Signature over Printed Name of Employee</strong><br>
                <p>Cc: 201</p>
         </div>
   
         
     </div>
   
   
   
   </div>
           `
   
       );
      }else{
        newWin.document.write(`
          
          <style>
             .container {
                 width: 800px;
                 margin: auto;
                 /* border: 1px solid black; */
                 
                 font-family:'Times New Roman';
             }
             .contract {
                 padding:80px;
                 padding-top:10px;
                 background-color: white;
                 font-family:'Times New Roman';
                 line-height: 1.2;
                 font-size:15.5px;
             }
   
             .text-center {
                 text-align: center;
                 font-size: 15.5px;
                 font-weight: bold;
             }
   
            .text-justify {
                 text-align: justify;
                 text-indent: 50px; /* Adjust the value for more/less indentation */
             }

             .page-break {
                page-break-before: always; /* Forces a new page before this element */
            }
   
       </style>
   
   
   <div class="container">
           <p style="padding-left:80px; font-size:8px;">`+$scope.empDetails.form_ref+`</p>
     <div class="contract">
             <br>
         <br>
         <h2  class="text-center"> CONTRACT OF PROBATIONARY EMPLOYMENT FOR `+$scope.empDetails.proj_name.toUpperCase()+` PROJECT </h2>
        <br>
     
         <p class="">
             <strong>KNOW ALL MEN BY THESE PRESENTS:</strong>
         </p>
         
         <p class="text-justify indent">
             This agreement made by and between <strong>`+$scope.empDetails.emp_company+`</strong>, a corporation duly organized and existing under the laws of the Philippines, herein represented by its Manager – HR & Admin <strong>`+$scope.empDetails.c_hr_name+`</strong> with principal office at Kaingin Road, Multinational Village, Parañaque City, hereinafter referred to as the <strong>EMPLOYER</strong>, and <strong>`+$scope.empDetails.emp_fname+ ' ' +$scope.empDetails.emp_mid +' '+ $scope.empDetails.emp_lname+' '+ $scope.empDetails.emp_suffix + `</strong>, of legal age, with principal address at <strong>`+ $scope.empDetails.emp_address+`</strong>, hereinafter referred to as the <strong>EMPLOYEE</strong>.
         </p>
   
           
         <h3 class="text-center">WITNESSETH</h3>
        
         <p class="">
             The <strong>EMPLOYER</strong> hereby engages the services of the <strong>EMPLOYEE</strong> as <strong>`+$scope.empDetails.post_desc+`</strong>, subject to the following terms and conditions:
         </p>

          <p>1. The <strong>EMPLOYEE</strong> shall be hired as <strong>PROBATIONARY EMPLOYEE</strong>, as a probationary employee he/she is tasked to do the duties and responsibilities of <strong>`+$scope.empDetails.post_desc+`</strong> assigned to <strong>`+$scope.empDetails.proj_name+`</strong> commencing on <strong>`+$scope.commencingOn+`</strong> to <strong>` + $scope.commencingTo +`</strong>. It is clearly understood that should the contract with the <strong>PRINCIPAL</strong> be finally terminated, the <strong>EMPLOYEE’S</strong> employment shall also be severed or terminated.</p>
          <p>It is clearly understood that should the contract with the Principal be finally terminated, the
          EMPLOYEE’S employment shall also be severed or terminated.</p>

          <p>2. The <strong>EMPLOYEE’S</strong> compensation shall be <strong>Php `+$scope.formattedSalaryFrom+`/month.</strong> Said amount of salary shall be treated as confidential by both parties and shall not be disclosed to others.</p>

          <p>3. The <strong>EMPLOYEE’S</strong> shall be entitled to the company benefits as stated in the <strong>ANNEX A</strong>. Summary of Employee Benefits indicating benefits of the employee.</p>

          <p>4. The <strong>EMPLOYEE’S</strong> performance shall be regularly evaluated. If the probationary employee fails to meet the required rating of 3.0 in the performance evaluation and management system, his/her employment shall be terminated due to inefficiency.</p>

          <p>5. The <strong>EMPLOYEE’S</strong> employment shall be subject to the rules and regulations established by the <strong>EMPLOYER</strong>. Any violation of the rules and regulations of the <strong>EMPLOYER</strong> and any falsification or misrepresentation in the <strong>EMPLOYEE’S</strong> application shall be sufficient ground for the <strong>EMPLOYEE’S</strong> dismissal. In case the <strong>EMPLOYEE</strong> failed to comply with his duties and responsibilities and/or failed to meet company standards, the <strong>EMPLOYER</strong> also has the right to terminate the employment of the <strong>EMPLOYEE</strong>. Should the <strong>EMPLOYEE</strong> at any time and for whatever cause decide to resign from the company, he shall give the <strong>EMPLOYER</strong> at least thirty (30) days advance notice of such resignation.</p>
           
          <div class="page-break"></div>

          <br>
          <br>
          <br>
          <br>
          <br>
          <br>
          <p>6. The <strong>EMPLOYEE</strong> agrees to devote the whole of his time and attention during business hours to the business of the <strong>EMPLOYER</strong> and shall not engage in any other employment, capacity, or undertaking and neither be financially interested in any other entity, firm, or corporation undertaking or carrying on any business of a similar nature to or which may compete with that of the <strong>EMPLOYER</strong> nor be commenced with any other organization in any manner which would interfere with or hinder the <strong>EMPLOYEE’S</strong> duties and responsibilities with the <strong>EMPLOYER</strong>.</p>

         <p>7. The <strong>EMPLOYEE</strong> shall not divulge any matter relating to the business of the <strong>EMPLOYER</strong> or to any customer which may become known to the <strong>EMPLOYEE</strong> by reason of his employment or otherwise, save in so far as may be necessary in the interests of the <strong>EMPLOYER’S</strong> business.</p>

        <p>8. The <strong>EMPLOYEE</strong> agrees not to be employed by any of the <strong>EMPLOYER’S</strong> competitors for a period of at least <strong>ONE (1) YEAR</strong> subsequent to the <strong>EMPLOYEE’S</strong> separation.</p>

        <p>9. In the event of the breach of this agreement by the <strong>EMPLOYEE</strong>, the <strong>EMPLOYER</strong> may terminate this agreement by serving notice thereof to the <strong>EMPLOYEE</strong> and payment of the <strong>EMPLOYEE’S</strong> last earned salary.</p>


   
         <br>
         
         
         <p><strong style="font-style:italic;">IN WITNESS WHEREOF</strong>, we have hereunto set our hands this <strong>`+'&nbsp'+$scope.ordinal($scope.tday)+'&nbsp'+` day of `+'&nbsp'+$scope.tmonth +'&nbsp'+`</strong>, Parañaque City.</p>
         <br>
         <p><strong>`+$scope.empDetails.emp_company+`</strong></p>
   
         <p style="margin-left:20px;">By:</p>
   
         
       <div style="display: flex; justify-content: space-between; align-items: flex-start;">
         <div style="text-align: center; flex: 1;">
             <p style="margin: 0;"><strong>`+$scope.empDetails.c_hr_name+`</strong></p>
           <p style="font-style:italic;margin: 0;">Manager – HR & Admin</p>
   
         </div>
         <div style="text-align: center; flex: 1;">
           <p style="margin: 0;"><strong>`+$scope.empDetails.emp_fname + ' ' + $scope.empDetails.emp_mid + ' ' + $scope.empDetails.emp_lname+' '+ $scope.empDetails.emp_suffix + `</strong></p>
           <p style="font-style:italic;margin: 0;">Employee</p>
   
         </div>
   
       </div>
     
      
        <div class="page-break"></div>
         
         <br> <p style=" font-size:8px;">`+$scope.empDetails.form_ref+`</p>
        <br>
         
     <div style="font-family:calibri; font-size:15px;">
         <p ><strong>`+$scope.cDate +`</strong></p>
         <p style="margin:0;"><strong>`+$scope.empDetails.emp_fname + ' ' + $scope.empDetails.emp_mid + ' ' + $scope.empDetails.emp_lname +' '+ $scope.empDetails.emp_suffix + `</strong></p>
         <p style="margin:0; width:80%;"><strong>`+$scope.empDetails.emp_address +`</strong></p>
          
          <p>Dear <strong>`+$scope.empDetails.emp_fname + ' ' + $scope.empDetails.emp_mid + ' ' + $scope.empDetails.emp_lname +' '+ $scope.empDetails.emp_suffix + `</strong>,</p>
           
         <p>I am pleased to inform you of your acceptance into <strong>`+$scope.empDetails.emp_company +`</strong> and appointment as <strong> `+$scope.empDetails.post_desc_to +`</strong> (Probationary employee) under <strong>`+$scope.empDetails.div_des_to +` / `+$scope.empDetails.dept_des_to +`</strong> effective <strong>`+$scope.commencingOn+`</strong> to <strong>` + $scope.commencingTo +`</strong> .</p>

  

         <p>As an employee of <strong>`+$scope.empDetails.emp_company +`</strong>, your salary and benefits will be administered in accordance with company policy.</p>
   
         <p>In this regard, you will receive a starting monthly salary of <strong>Php `+$scope.formattedSalaryFrom+`/month </strong>. Your performance will subsequently determine your entitlements to the company’s merit program. You will enjoy the benefits usually granted by the company to its employees including HMO coverage, group life insurance, vacation and sick leaves after your confirmation to regularization.</p>
   
         <p>The above compensation shall be subject to statutory/mandatory deductions for the following: Social Security System (SSS) premium, Pag-Ibig premium, and Philhealth. You shall be entitled to all benefits due to an employee of your rank.</p>
   
         <p>The conditions of employment including your benefits will be discussed in greater detail during your orientation.</p>
   
         <p>As an employee of this company, you are expected to follow its rules, regulations, and policies. Unauthorized disclosure of any trade secrets and company information classified as confidential merits termination. Matters classified as confidential include terms of your employment and all information technology, sales and services, corporate plans of <strong>`+$scope.empDetails.emp_company +`</strong>, and all communication handled through any of its shared services and industry partner.</p>
   
     <p>The application for employment form completely filled out by you and this appointment letter
     constitute the terms of your employment. It is understood and agreed upon that the services to be
     rendered by your under this agreement shall be performed at all times to the satisfaction of the
     Company.</p>
 
     <p><strong>Welcome to `+$scope.empDetails.emp_company +`!</strong></p>
     <p><strong>Very truly yours,</strong></p>
     <br>
   
     <p style="margin:0;"><strong>`+$scope.empDetails.c_hr_name +`</strong></p>
     <p style="margin:0;">Manager – HR &amp; Admin</p>
   
     <p><strong>Conforme:</strong></p>
   
     <p><strong> `+$scope.empDetails.emp_fname + ' ' + $scope.empDetails.emp_mid + ' ' + $scope.empDetails.emp_lname +' '+ $scope.empDetails.emp_suffix + `</strong></p>
     <p style="font-size:10px; margin: 0;">CC: Employee</p>
     <p style="font-size:10px; margin: 0;">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;201 File</p>
          
    </div>  
      
      <div class="page-break"></div>
          <br> <p style=" font-size:8px;">`+$scope.empDetails.form_ref+`</p>
     
          <br>
          <br>
         <h3 style="text-align: center;">STRICTLY CONFIDENTIAL</h3>
         <br>
         <br>
         <div style="font-family: Calibri;">
              <strong> <p style="margin:0;">JOB OFFER SHEET FOR &nbsp; `+$scope.empDetails.emp_fname + ' ' + $scope.empDetails.emp_mid + ' ' + $scope.empDetails.emp_lname+' '+ $scope.empDetails.emp_suffix + `</p>
   
               <p style="margin:0;padding-left:150px;">&nbsp;`+$scope.empDetails.post_desc + `<br>
                 &nbsp;`+$scope.empDetails.div_des+` / `+ $scope.empDetails.dept_des +`</p> 
              <p style="margin:0;padding-left:150px;">&nbsp;`+$scope.empDetails.proj_name+`</p></strong>
          
               <p><strong>REMUNERATION PACKAGE</strong><br>
               &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Basic Pay &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Php `+$scope.formattedSalaryFrom + ` /month <strong>Probationary</strong><br>
               &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 13th month pay (Equivalent to one month salary/pro-rated)</p>
   
               <p><strong>MANDATORY BENEFITS</strong><br>
               &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Social Security System (SSS) Premium<br>
               &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Philippine Health Insurance<br>
               &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Pag-Ibig Premium</p>
   
               <p><strong>COMPANY BENEFITS</strong><br>
               &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Group Life Insurance<br>
               &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; HMO (after being confirmed as regular employee)<br>
               &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Leave Credit (5 VL/ 5 SL)*<br>
               &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;*5 days Vacation Leave (VL) and 5 days Sick Leave (SL) after completing one (1) year of 
               &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;service from
               the date of hiring. At the end of the 2 nd year and thereafter, one (1) 
               &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;additional VL and one (1)
               additional SL credits shall be granted each year of continued 
               &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;service, up to maximum of fifteen (15)
               VL and fifteen (15) SL.</p>

               <p><strong>OTHERS</strong><br>
               &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Birthday Leave (may be availed after one (1) year from the date of hiring)<br>
               &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Bereavement<br>
               &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Christmas Package<br>
               &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Company Social &amp; Athletic Activities<br>
               &nbsp;&nbsp;&nbsp; &nbsp;&nbsp;&nbsp;&nbsp; &nbsp;&nbsp;&nbsp;&nbsp; Training and Development</p>
   
               <p><strong>Noted by:</strong>
               <br>
               <br>
              `+$scope.empDetails.c_hr_name+`<br>
               Manager – HR &amp; Admin</p>
   
               <p><strong>Conforme:</strong>
               <br>
               <br>
                `+$scope.empDetails.emp_fname + ' ' + $scope.empDetails.emp_mid + ' ' + $scope.empDetails.emp_lname +' '+ $scope.empDetails.emp_suffix + `<br>
                <strong>Signature over Printed Name of Employee</strong><br>
                Cc: 201</p>
         </div>
   
         
     </div>
   
   
   
   </div>
           `
   
       );
      }
    }else if($scope.empDetails.type == 'REGULARIZATION'){
      if($scope.empDetails.proj_assigned_to == 'NO'){
        newWin.document.write(`
          
          <style>
             .container {
                 width: 800px;
                 margin: auto;
                 /* border: 1px solid black; */
                 
                 font-family:'Times New Roman';
             }
             .contract {
                 padding:80px;
                 padding-top:10px;
                 background-color: white;
                 font-family:'Times New Roman';
                 line-height: 1.2;
                 font-size:15.5px;
             }
   
             .text-center {
                 text-align: center;
                 font-size: 15.5px;
                 font-weight: bold;
             }
   
            .text-justify {
                 text-align: justify;
                 text-indent: 50px; /* Adjust the value for more/less indentation */
             }

             .page-break {
                page-break-before: always; /* Forces a new page before this element */
            }
   
       </style>
   
   
   <div class="container">
           <p style="padding-left:80px; font-size:8px;">`+$scope.empDetails.form_ref+`</p>
     <div class="contract">
             <br>
         <br>
         <h2  class="text-center"> CONTRACT OF REGULAR EMPLOYMENT </h2>
        <br>
     
         <p class="">
             <strong>KNOW ALL MEN BY THESE PRESENTS:</strong>
         </p>
         
         <p class="text-justify indent">
             This agreement made by and between <strong>`+$scope.empDetails.emp_company+`</strong>, a corporation duly organized and existing under the laws of the Philippines, herein represented by its Manager – HR & Admin <strong>`+$scope.empDetails.c_hr_name+`</strong> with principal office at Kaingin Road, Multinational Village, Parañaque City, hereinafter referred to as the <strong>EMPLOYER</strong>, and <strong>`+$scope.empDetails.emp_fname+ ' ' +$scope.empDetails.emp_mid +' '+ $scope.empDetails.emp_lname+' '+ $scope.empDetails.emp_suffix + `</strong>, of legal age, with principal address at <strong>`+ $scope.empDetails.emp_address+`</strong>, hereinafter referred to as the <strong>EMPLOYEE</strong>.
         </p>
   
           
         <h3 class="text-center">WITNESSETH</h3>
   

      
        <p>The <strong>EMPLOYER</strong>shall engage the services of the <strong>EMPLOYEE</strong> as <strong> `+$scope.empDetails.post_desc_to+` </strong> subject to the following terms and conditions:</p>

        <p>1. The <strong>EMPLOYEE</strong> shall be hired as <strong>REGULAR EMPLOYEE</strong> effective <strong>`+$scope.commencingOn+`.</strong></p>

        <p>2. The <strong>EMPLOYEE'S</strong> compensation shall be <strong>PHP  `+$scope.formattedSalaryTo+`</strong> Said amount of salary shall be treated as confidential by both parties and shall not be disclosed to others.</p>

        <p>3. The <strong>EMPLOYEE'S</strong> performance shall be evaluated annually.</p>

        <p>4. In case the <strong>EMPLOYEE</strong> failed to comply with her duties and responsibilities, company standards, and company policies, the <strong>EMPLOYER</strong> has the right to terminate the employment of the <strong>EMPLOYEE</strong>. Should the <strong>EMPLOYEE</strong> at anytime and for whatever reason decide to resign from the company, she shall give the <strong>EMPLOYER</strong> at least thirty (30) days advance notice of such resignation.</p>
        
        <p>5. The <strong>EMPLOYEE</strong> agrees to devote the whole of her time and attention during business hours to the business of the <strong>EMPLOYER</strong> and shall not engage in any other employment, capacity, or undertaking and neither be financially interested in any other entity, firm, or corporation undertaking or carrying on any business of a similar nature to or which may compete with that of the <strong>EMPLOYER</strong> nor be commenced with any other organization in any manner which would interfere with or hinder the <strong>EMPLOYEE'S</strong> duties and responsibilities with the <strong>EMPLOYER</strong>.</p>

        <p>6. The <strong>EMPLOYEE</strong> shall not divulge any matter relating to the business of the <strong>EMPLOYER</strong> or to any customer which may become known to the <strong>EMPLOYEE</strong> by reason of her employment or otherwise, save in so far as may be necessary in the interests of the <strong>EMPLOYER</strong>'S business.</p>
           
          <div class="page-break"></div>

          <br>
          <br>
          <br>
          <br>
          <br>
          <br>
        

        <p>7. The <strong>EMPLOYEE</strong> agrees not to be employed by any of the <strong>EMPLOYER'S</strong> competitors for a period of at least one (1) year subsequent to the <strong>EMPLOYEE'S</strong> separation.</p>

        <p>8. In the event of the breach of this agreement by the <strong>EMPLOYEE</strong>, the <strong>EMPLOYER</strong> may terminate this agreement by serving notice thereof to the <strong>EMPLOYEE</strong> and payment of the <strong>EMPLOYEE'S</strong> last earned salary.</p>

   
         <br>
         
         
         <p><strong style="font-style:italic;">IN WITNESS WHEREOF</strong>, we have hereunto set our hands this <strong>`+'&nbsp'+$scope.ordinal($scope.tday)+'&nbsp'+` day of `+'&nbsp'+$scope.tmonth +'&nbsp'+`</strong>, Parañaque City.</p>
         <br>
         <p><strong>`+$scope.empDetails.emp_company+`</strong></p>
   
         <p style="margin-left:20px;">By:</p>
   
         
       <div style="display: flex; justify-content: space-between; align-items: flex-start;">
         <div style="text-align: center; flex: 1;">
             <p style="margin: 0;"><strong>`+$scope.empDetails.c_hr_name+`</strong></p>
           <p style="font-style:italic;margin: 0;">Manager – HR & Admin</p>
   
         </div>
         <div style="text-align: center; flex: 1;">
           <p style="margin: 0;"><strong>`+$scope.empDetails.emp_fname + ' ' + $scope.empDetails.emp_mid + ' ' + $scope.empDetails.emp_lname+' '+ $scope.empDetails.emp_suffix + `</strong></p>
           <p style="font-style:italic;margin: 0;">Employee</p>
   
         </div>
   
       </div>
     
      
   
         
     </div>
   
   
   
   </div>
           `
   
       );
      }else{
        newWin.document.write(`
              
            <style>
              .container {
                  width: 800px;
                  margin: auto;
                  /* border: 1px solid black; */
                  font-family:'Times New Roman';
              }
              .contract {
                  padding:80px;
                  padding-top:10px;
                  background-color: white;
                  font-family:'Times New Roman';
                  line-height: 1.2;
                  font-size:15.5px;
              }
    
              .text-center {
                  text-align: center;
                  font-size: 15.5px;
                  font-weight: bold;
              }
    
              .text-justify {
                  text-align: justify;
                  text-indent: 50px; /* Adjust the value for more/less indentation */
              }
  
              .page-break {
                  page-break-before: always; /* Forces a new page before this element */
              }
    
        </style>
    
    
    <div class="container">
            <p style="padding-left:80px; font-size:8px;">`+$scope.empDetails.form_ref+`</p>
      <div class="contract">
              <br>
          <br>
          <h2  class="text-center"> CONTRACT OF REGULAR EMPLOYMENT FOR `+$scope.empDetails.proj_name_to.toUpperCase()+` PROJECT </h2>
          <br>
      
          <p class="">
              <strong>KNOW ALL MEN BY THESE PRESENTS:</strong>
          </p>
          
          <p class="text-justify indent">
              This agreement made by and between <strong>`+$scope.empDetails.emp_company+`</strong>, a corporation duly organized and existing under the laws of the Philippines, herein represented by its Manager – HR & Admin <strong>`+$scope.empDetails.c_hr_name+`</strong> with principal office at Kaingin Road, Multinational Village, Parañaque City, hereinafter referred to as the <strong>EMPLOYER</strong>, and <strong>`+$scope.empDetails.emp_fname+ ' ' +$scope.empDetails.emp_mid +' '+ $scope.empDetails.emp_lname+' '+ $scope.empDetails.emp_suffix + `</strong>, of legal age, with principal address at <strong>`+ $scope.empDetails.emp_address+`</strong>, hereinafter referred to as the <strong>EMPLOYEE</strong>.
          </p>
    
            
          <h3 class="text-center">WITNESSETH</h3>
    
          
          <p>The <strong>EMPLOYER</strong> hereby engages the services of the <strong>EMPLOYEE</strong> as <strong> `+$scope.empDetails.post_desc_to+` </strong> subject to the following terms and conditions:</p>
  
            <p><strong>1.</strong> The <strong>EMPLOYEE</strong> shall be hired as <strong>REGULAR EMPLOYEE</strong> for <strong>`+$scope.empDetails.proj_name+` PROJECT</strong>. As a regular employee, he/she is tasked to do the duties and responsibilities of <strong>`+$scope.empDetails.post_desc_to+`</strong> assigned to <strong>`+$scope.empDetails.proj_name_to+` PROJECT</strong> commencing on <strong>`+$scope.commencingOn+`</strong>.  </p>
  
            <p>It is clearly understood that should the contract with the <strong>PRINCIPAL</strong> be finally terminated, the <strong>EMPLOYEE’S</strong> employment shall also be severed or terminated.</p>
  
            <p><strong>2.</strong> The <strong>EMPLOYEE’S</strong> compensation shall be <strong>PHP  `+$scope.formattedSalaryTo+`/month</strong>. Said amount of salary shall be treated as confidential by both parties and shall not be disclosed to others.</p>
  
           
            <p><strong>3  .</strong> The <strong>EMPLOYEE’S</strong> performance shall be regularly evaluated. If the employee receives <strong>TWO (2) CONSECUTIVE UNSATISFACTORY PERFORMANCE RATINGS</strong>, the employee shall be terminated for his/her inefficiency.</p>
  
            <p><strong>4.</strong> The <strong>EMPLOYEE’S</strong> employment shall be subject to the rules and regulations established by the <strong>EMPLOYER</strong>. Any violation of the rules and regulations of the <strong>EMPLOYER</strong> and any falsification or misrepresentation in the <strong>EMPLOYEE’S</strong> application shall be sufficient ground for the <strong>EMPLOYEE’S</strong> dismissal. In case the <strong>EMPLOYEE</strong> failed to comply with his duties and responsibilities and/or failed to meet company standards, the <strong>EMPLOYER</strong> also has the right to terminate the employment of the <strong>EMPLOYEE</strong>. Should the <strong>EMPLOYEE</strong> at any time and for whatever cause decide to resign from the company, he shall give the <strong>EMPLOYER</strong> at least <strong>THIRTY (30) DAYS</strong> advance notice of such resignation.</p>
  
            
            <div class="page-break"></div>
  
            <br>
            <br>
            <br>
            <br>
            <br>
            <br>
            <br>
            <br>
          <p><strong>5.</strong> The <strong>EMPLOYEE</strong> agrees to devote the whole of his time and attention during business hours to the business of the <strong>EMPLOYER</strong> and shall not engage in any other employment, capacity, or undertaking and neither be financially interested in any other entity, firm, or corporation undertaking or carrying on any business of a similar nature to or which may compete with that of the <strong>EMPLOYER</strong> nor be commenced with any other organization in any manner which would interfere with or hinder the <strong>EMPLOYEE’S</strong> duties and responsibilities with the <strong>EMPLOYER</strong>.</p>
  
            <p><strong>6.</strong> The <strong>EMPLOYEE</strong> shall not divulge any matter relating to the business of the <strong>EMPLOYER</strong> or to any customer which may become known to the <strong>EMPLOYEE</strong> by reason of his employment or otherwise, save in so far as may be necessary in the interests of the <strong>EMPLOYER’S</strong> business.</p>
  
            <p><strong>7.</strong> The <strong>EMPLOYEE</strong> agrees not to be employed by any of the <strong>EMPLOYER’S</strong> competitors for a period of at least <strong>ONE (1) YEAR</strong> subsequent to the <strong>EMPLOYEE’S</strong> separation.</p>
  
            <p><strong>8.</strong> In the event of the breach of this agreement by the <strong>EMPLOYEE</strong>, the <strong>EMPLOYER</strong> may terminate this agreement by serving notice thereof to the <strong>EMPLOYEE</strong> and payment of the <strong>EMPLOYEE’S</strong> last earned salary.</p>
  
    
          <br>
          
          
          <p><strong style="font-style:italic;">IN WITNESS WHEREOF</strong>, we have hereunto set our hands this <strong>`+'&nbsp'+$scope.ordinal($scope.tday)+'&nbsp'+` day of `+'&nbsp'+$scope.tmonth +'&nbsp'+`</strong>, Parañaque City.</p>
          <br>
          <p><strong>`+$scope.empDetails.emp_company+`</strong></p>
    
          <p style="margin-left:20px;">By:</p>
    
          
        <div style="display: flex; justify-content: space-between; align-items: flex-start;">
          <div style="text-align: center; flex: 1;">
              <p style="margin: 0;"><strong>`+$scope.empDetails.c_hr_name+`</strong></p>
            <p style="font-style:italic;margin: 0;">Manager – HR & Admin</p>
    
          </div>
          <div style="text-align: center; flex: 1;">
            <p style="margin: 0;"><strong>`+$scope.empDetails.emp_fname + ' ' + $scope.empDetails.emp_mid + ' ' + $scope.empDetails.emp_lname +' '+ $scope.empDetails.emp_suffix + `</strong></p>
            <p style="font-style:italic;margin: 0;">Employee</p>
    
          </div>
    
        </div>
      
        
    
          
      </div>
    
    
    
    </div>
            `
    
        );
      }
    }
   
   
   
    setTimeout(function () {
      
  
      newWin.print();
      newWin.close();
   
    }, 5); 

  
};
})


/* end */