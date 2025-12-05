//////////////////////////////////OT APPLICATION////////////////////////////////////////////////////////////////

app.controller('overtimeApplicationController', function($scope, $compile, $filter, $http, $state, adminFactory, authService, cfpLoadingBar){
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

    $scope.search = [
    {
      statusType: "FA",
      value: "For-Approval"
    },
    {
      statusType: "A",
      value: "Active"
    },
    {
      statusType: "X",
      value: "Approved"
    },
    {
      statusType: "C",
      value: "Cancelled"
    },
    {
      statusType: "D",
      value: "Disapproved"
    }];

    $scope.search.statusType = 'FA';

    getDate();
    function getDate(){
      adminFactory.getDateToday().then(function(result){
        /*$scope.today = result.data.substring(1, 11);
        $scope.fdate = $scope.today;
        $scope.tdate = $scope.today;
        console.log($scope.fdate);
        $scope.today = result.data.substring(1, 11);*/
        
        date = result.data.replace('"', '');
        $scope.today = new Date(moment(date).format("YYYY-MM-DD"));
        $scope.gg = $scope.today;
        console.log($scope.gg);
        otSingleApp();

        if(authService.authentication.isAdmin == true){
          $scope.except = new Date('2019-01-01');
        }else{
          $scope.except = $scope.today;
        }
      })
    }

    getReporting();
    function getReporting(){
      adminFactory.getReporting($scope.userID).then(function(results){
        console.log(results.data[0]);
        $scope.approvers = results.data[0];
        $scope.approver = $scope.approvers[2].rid;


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

      adminFactory.getMyEmployeeList(table, rno, userID).success(function(apps) {
          $scope.applications = apps;
          console.log(apps);
      })
    };

    displayOT($scope.userID, $scope.search.statusType);
    function displayOT(userID, status){
      cfpLoadingBar.start();
      adminFactory.getAppOT(userID, status).then(function(results){
        $scope.otApps = results.data;
        console.log($scope.otApps);
        cfpLoadingBar.complete();
      })
    }

    $scope.displayOTClick = function(userID, status){
      adminFactory.getAppOT(userID, status).then(function(results){
        $scope.otApps = results.data;
        console.log($scope.otApps);
      })
    }
    $scope.filt = function(status){
      console.log(status);
    if(status == 'FA' || status == 'A' || status == 'C' || status == 'X' || status == 'D'){
      displayOT($scope.userID, status);
    }else{
      dispClosed($scope.userID);
    }
    $scope.selection = [];
  }

  $scope.showDetailsHist = function(refno, appBy, appDate, appvrID){
    

    adminFactory.getAllOTClosed(refno).then(function(results){
      $scope.otWRef = results.data;
      $otWRefLenght = $scope.otWRef.length - 1;
      $crr = "";
      $crr2 = "";
      while($otWRefLenght >= 0){
        if($scope.otWRef[$otWRefLenght].ot_status == 'X'){
          status = 'APPROVED';
        }
        else if($scope.otWRef[$otWRefLenght].ot_status == 'D'){
          status = 'DISAPPROVED';
        }
        else if($scope.otWRef[$otWRefLenght].ot_status == 'FA'){
          status = 'FOR-APPROVAL';
        }

        $crr = "<tr><td>" + $scope.otWRef[$otWRefLenght].ot_emp_name + "</td>" +
        "<td><input class='form-control input-sm' width='30'type='date' value='" + $scope.otWRef[$otWRefLenght].ot_fdate + "' readonly/></td><td><input class='form-control input-sm' type='time' value='" + $scope.otWRef[$otWRefLenght].ot_ftime + "' readonly/></td>" + 
        "<td><input class='form-control input-sm' type='date' value='" + $scope.otWRef[$otWRefLenght].ot_tdate + "' readonly/></td><td><input class='form-control input-sm' type='time' value='" + $scope.otWRef[$otWRefLenght].ot_ttime + "' readonly/></td>" + 
        "<td>" + status + "</td></tr>" + $crr;

       /* $crr2 = "<tr><td width='100%'>" + $scope.otWRef[$otWRefLenght].ot_emp_code + "</td><td>" + $scope.otWRef[$otWRefLenght].ot_emp_name + "</td>" +
        "<td><input class='form-control input-sm' type='date' value='" + $scope.otWRef[$otWRefLenght].ot_fdate + "' readonly/></td><td><input class='form-control input-sm' type='time' value='" + $scope.otWRef[$otWRefLenght].ot_ftime + "' readonly/></td>" + 
        "<td><input class='form-control input-sm' type='date' value='" + $scope.otWRef[$otWRefLenght].ot_tdate + "' readonly/></td><td><input class='form-control input-sm' type='time' value='" + $scope.otWRef[$otWRefLenght].ot_ttime + "' readonly/></td>" + 
        "<td>" + status + "</td><td>" + $scope.otWRef[$otWRefLenght].ot_purpose + "</td><td>" + $scope.otWRef[$otWRefLenght].ot_remarks + "</td></tr>" + $crr2;*/

         $crr2 = "<tr><td>" + $scope.otWRef[$otWRefLenght].ot_emp_name + "</td>" +
        "<td>" + $scope.otWRef[$otWRefLenght].ot_fdate + "</td><td>" + $scope.otWRef[$otWRefLenght].ot_ftime + "</td>" + 
        "<td>" + $scope.otWRef[$otWRefLenght].ot_tdate + "</td><td>" + $scope.otWRef[$otWRefLenght].ot_ttime + "</td>" + 
        "<td width = '10%'></td><td width = '5%'></td><td>" + status + "</td><td>" + $scope.otWRef[$otWRefLenght].ot_purpose + "</td><td>" + $scope.otWRef[$otWRefLenght].ot_remarks + "</td></tr>" + $crr2;

        $otWRefLenght --;
      }

      bootbox.dialog({
        message: "<fieldset><div class='col-xs-12 col-sm-12 col-md-12'><table class='table'><tr><td rowspan='2'>Name</td><td colspan='2'>FROM</td><td colspan='2'>TO</td><td rowspan='2'>Status</td></tr><tr><td>Date</td><td>Time</td><td>Date</td><td>Time</td></tr>" + $crr + "</table></div></fieldset>",
        size: "large",
        title: "HRIS+",
        buttons: {
            print: {
            label: "Print",
            className: "btn btn-primary",
            callback: function() {
                
                newWin= window.open("");
                newWin.document.write("<html><head><style>table, th, td {border: 1px solid black; border-collapse: collapse; font-size:80%;} div { font-size:80%;}</style></head>" + 
                  "<body><div align='center'><h4>OVER TIME AUTHORIZATION SUMMARY SLIP</h4></div><div align='right'>Reference Number: <u>" + refno + "</u></div><table style='width:100%'><thead><th>Employee Name</th><th colspan='2'>" + 
                  "From</th><th colspan='2'>To</th><th colspan='2'>Actual Out</th><th>Status</th><th>Purpose</th><th>Remarks</th></thead><thead><th></th><th>Date</th>" + 
                  "<th>Time</th><th>Date</th><th>Time</th><th>Date</th><th>Time</th><th></th><th></th><th></th></thead>" + $crr2 +"</table><br/>" + 
                  "<div><hr/>Approved by: <br/><br/><br/>" + appBy + "<br/> " + $scope.approverDepartment + " DEPARTMENT <br/> Date Approved: " + appDate + "</div></body></html>");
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
        }}});
    })

   } 

  function dispClosed(userID){
    adminFactory.getOTClosed(userID).then(function(results){
      $scope.otClosed = results.data;
      console.log($scope.otClosed);
    })
  }

    $scope.sort = function(keyname){
        $scope.sortKey = keyname;   //set the sortKey to the param passed
        $scope.reverse = !$scope.reverse; //if true make it false and vice versa
    }

    /*$scope.currentHOur = moment().format('HH:00');*/
    $scope.currentHOur = new Date(moment().format('YYYY-MM-DD') + "T" + moment().format("HH") + ':00');
    console.log($scope.currentHOur);

    $scope.employees = [];
    $scope.addEmployee = function(app){
      $scope.app = app;
      $scope.employees.push({
        name : $scope.app.emp_name,
        empcode : $scope.app.emp_code,
        fdate : $scope.today,
        ftime : $scope.currentHOur,
        tdate : $scope.today,
        ttime : $scope.currentHOur,
        purpose : ""

      });
      $scope.empLength = $scope.employees.length;
    }
    
    function otSingleApp(){
      if(authService.authentication.isAuth && authService.authentication.position == 'rnkNfile'){
      $scope.employees.push({
        name : $scope.userName,
        empcode : $scope.userID,
        fdate : $scope.today,
        ftime : $scope.currentHOur,
        tdate : $scope.today,
        ttime : $scope.currentHOur,
        purpose : ""
      });
      $scope.empLength = $scope.employees.length;
      console.log($scope.employees);
      }
    }
    $scope.addRow = function(){
      $scope.employees.push({
        name : $scope.userName,
        empcode : $scope.userID,
        fdate : $scope.today,
        ftime : $scope.currentHOur,
        tdate : $scope.today,
        ttime : $scope.currentHOur,
        purpose : ""
      });
      $scope.empLength = $scope.employees.length;
    }
    

    $scope.removeEmployee = function(index){
      $scope.employees.splice(index, 1);

      $scope.empLength = $scope.employees.length;
    }

    function checkDupOT(ots){
      console.log(ots);
      allowedOTS = [];
      for(i = 0; ots.length > i; i++){
        console.log(ots[i]);
        name = ots[i].name;
        empcode = ots[i].empcode;
        fdate = ots[i].fdate;
        ftime = ots[i].ftime;
        tdate = ots[i].tdate;
        ttime = ots[i].ttime;
        purpose = ots[i].purpose;

        /*adminFactory.checkDuplicateOT(ots[i].empcode, moment(fdate).format("YYYY-MM-DD"), moment(ftime).format("HH:mm")).then(function(result){
          if(result.data.exist > 0){
            console.log(i);
            console.log(ots[i]);
            message = "This application is not allowed because you already filed a previous OT application with the same date and time ( " + moment(fdate).format("YYYY-MM-DD") + " " + moment(ftime).format("HH:mm") + " )."
            bootbox.alert(message);
            i = ots.length;
            
          }else{
            setTimeout(function (){*/

              allowedOTS.push({
                name: name,
                empcode: empcode,
                fdate: moment(fdate).format("YYYY-MM-DD"),
                tdate: moment(tdate).format("YYYY-MM-DD"),
                ftime: moment(ftime).format("HH:mm"),
                ttime: moment(ttime).format("HH:mm"),
                purpose: purpose
              });

            //}, 100)
           
            
          //}
        //})
      }
      console.log(allowedOTS);
      return allowedOTS;
    }

    $scope.submitOT = function(cid, cname, cdate, status, employees, approver){
      console.log($scope.employees);
      $allow = false;
      $emp2 = [];
      $x = 0;
      $emp2 = employees;
      while($emp2.length > $x){
        $start = moment($emp2[$x].fdate);
        $end = moment($emp2[$x].tdate);
        $purpose = $emp2[$x].purpose;

        $emp2[$x].fdate = moment($emp2[$x].fdate).format("YYYY-MM-DD");
        $emp2[$x].tdate = moment($emp2[$x].tdate).format("YYYY-MM-DD");

        $noDays = $start.diff($scope.today, 'days') + 1;
        $diff2date = $end.diff($start, 'days') + 1;
        if(($noDays <= 0 || $diff2date <= 0) && authService.authentication.isAdmin == false){
          
          $x = 0;
          bootbox.alert("Invalid input date");
          
          // $allow = true;  // changes due to force holiday
        }
        else if(!$purpose || $purpose == ""){
          $x = 0;
          bootbox.alert("Fill up the required fields");
        }else{
          $allow = true;
        }

        $x++;
      }

      if($allow == true){
        $scope.ots2 = [];
        $scope.ots2 = checkDupOT($emp2);
        setTimeout(function (){
          console.log(cid, cname, cdate, status, $scope.ots2, approver);
          if($scope.ots2.length > 0){
            adminFactory.addOT(cid, cname, cdate, status, $scope.ots2, approver).then(function(response){
              $scope.result = response;
              bootbox.dialog({
                  message: "You have succesfuly submit your application form!",
                  title: "HRIS+",
                  buttons: {
                      yes: {
                      label: "Okay",
                      className: "btn btn-primary btn-sm",
                      callback: function() {
                        $subject = "HRIS+ OT: Request for Approval";
                        $link = "http://hris.aspacphils.com.ph/HRIS-Plus-Version-2.0/#/approvals/over-time";
                        adminFactory.sendEmail($subject, cname, approver, '', $link).success(function(res){
                          console.log(res);
                        }).error(function(){
                          console.log("error");
                        });

                        $state.go("applications-OT");
                        return true;
                      }
                    }
                  }
              });
              console.log($scope.result);
            });
          }
        }, 1000)
      }
      
    }
    
    $scope.showDetails = function(headID, cby, cid, cdate){
      adminFactory.dispOT(headID).then(function(results){
        $scope.otdet = results.data;
        console.log('test me');

        


        $numOfEmp = $scope.otdet.length - 1;
        $disp = "";
        while($numOfEmp != -1){

          status = $scope.otdet[$numOfEmp].status;
          oldStatus = status;
          if(status == 'X'){
          status = 'Approved';
          }else if(status == 'FA'){
            status = 'For-Approval';
          }else if(status == 'D'){
            status = 'Disapproved';
          }else if(status == 'A'){
            status = 'Active';
          }else if(status == 'C'){
            status = 'Cancelled';
          }


          $crr = "<tr><td>" + $scope.otdet[$numOfEmp].empname + "</td><td>" + $scope.otdet[$numOfEmp].fdate + "</td><td>" + $scope.otdet[$numOfEmp].ftime + "</td><td>" + $scope.otdet[$numOfEmp].tdate + "</td><td>" + $scope.otdet[$numOfEmp].ttime + "</td><td>" + $scope.otdet[$numOfEmp].purpose + "</td><td>" + status + "</td><td>" + $scope.otdet[$numOfEmp].remarks
           + "</td></tr>";
          $disp = $disp + $crr;
          $numOfEmp--;
        }

        if(status == "Active" || status == "For-Approval"){
          bootbox.dialog({
          size: "large",
          message: '<fieldset><div align="center"><h5><strong>Over Time Application</strong></h5></div>' +
              '<div class="col-xs-6 col-sm-6 col-md-6">Requested by <input type="text" class="form-control input-sm" value="' + cby +'" readonly/></div>' + 
              '<div class="col-xs-6 col-sm-6 col-md-6">Date Applied<input type="date" class="form-control input-sm" value="' +  cdate + '" readonly/></div>' + 
              '<div class="col-xs-12 col-sm-12 col-md-12"><br/></div>' +
              '<table class="table table-striped table-hover"><tr><td rowspan="2">Name</td><td colspan="2">From</td><td colspan="2">To</td><td rowspan="2">Purpose</td><td rowspan="2">Status</td><td rowspan="2">Remarks</td></tr>' +
              '<tr><td>Date</td><td>Time</td><td>Date</td><td>Time</td></tr>' + $disp + '</table>' + 
              '</fieldset>',
          animate: true,
          title: "HRIS+",
          buttons: {
              // submit: {
              //   label: "Submit for Approval",
              //   className: "btn btn-primary",
              //   callback: function() {
              //       statusCode = 'FA';
              //       adminFactory.getDateToday().then(function(res){
              //         startDate = moment($scope.otdet[0].fdate);
              //         endDate = moment(res.data);
              //         diff = endDate.diff(startDate, 'days')
              //         if(diff <= 0){
              //           adminFactory.updateOT(headID, statusCode).then(function(results){
              //             CallBootBox(results.data);
              //             displayOT($scope.userID, oldStatus);
              //           })
              //         }else{
              //           bootbox.hideAll();
              //           bootbox.alert("Your application can not be submitted because the OT date indicated has already passed.");
              //         }
              //       })
              //       return true;
              //   }
              // },
              cancel: {
              label: "Cancel Application",
              className: "btn btn-danger",
              callback: function() {
                  statusCode = 'C';
                  adminFactory.updateOT(headID, statusCode).then(function(results){
                    console.log(results);
                    msg = "You have successfuly cancelled your application";
                    CallBootBox(msg);
                    displayOT($scope.userID, oldStatus);
                  })
                  return true;
              }
            }
          }
          });
          }else{
            bootbox.dialog({
          size: "large",
          message: '<fieldset><div align="center"><h5><strong>Over Time Application</strong></h5></div>' +
              '<div class="col-xs-6 col-sm-6 col-md-6">Requested by <input type="text" class="form-control input-sm" value="' + cby +'" readonly/></div>' + 
              '<div class="col-xs-6 col-sm-6 col-md-6">Date Applied<input type="date" class="form-control input-sm" value="' +  cdate + '" readonly/></div>' + 
              '<div class="col-xs-12 col-sm-12 col-md-12"><br/></div>' +
              '<table class="table table-striped table-hover"><tr><td rowspan="2">Name</td><td colspan="2">From</td><td colspan="2">To</td><td rowspan="2">Purpose</td><td rowspan="2">Status</td><td rowspan="2">Remarks</td></tr>' +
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

    function CallBootBox(msg){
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


//////////////////////////////////OT APPROVAL////////////////////////////////////////////////////////////////

app.controller('otApprovalController', function($scope, $compile, $state, adminFactory, authService, $filter, cfpLoadingBar){

  $scope.dateFilt = moment().format("YYYY-MM-DD");
  $scope.today = moment().format("YYYY-MM-DD");
  $scope.userID = authService.authentication.userAccount;
  $scope.userName = authService.authentication.userFName + " " + authService.authentication.userMName + " " + authService.authentication.userLName;

  $scope.holidays = [];

  init();
  
  $scope.rtable = authService.authentication.rtable;
  $scope.rno = authService.authentication.rno;
  $scope.compID = authService.authentication.compID;

  $scope.myDept = "";
  
  getDepartment();
  function getDepartment(){
    adminFactory.getDepartment($scope.rtable, $scope.rno).then(function(result){
    var myDeprt = result.data;
    $scope.myDept = myDeprt.replace('"', '');
    console.log($scope.myDept);
    })
  }

  $scope.cancelApp = function(appid){
    
      adminFactory.cancelOT(appid).then(function(results){
        console.log(results);
      })

      displayApprovals($scope.search.statusType, $scope.rtable, $scope.rno, $scope.userID);

  }

  function init() {

    $plus = moment();
    $minus = moment();
    minus30 = moment($minus.subtract(30, "days")).format('YYYY-MM-DD');
    plus30 = moment($plus, "DD-MM-YYYY").add(30, 'days').format('YYYY-MM-DD');
    //console.log(date);
    console.log(minus30);
    console.log(plus30);
    getAllHoliday(minus30, plus30);

    var authData = []; 
    authService.fillAuthData();
    authData = authService.authentication;
    $rem2 = "";

    $scope.search = [
                      {
                        statusType: "FA",
                        value: "For-Approval"
                      },
                      {
                        statusType: "CL",
                        value: "Approved"
                      }
                    ];
    if (authData.isAuth && (authData.position != 'rnkNfile')) {
        //Allow 
        console.log("herer");
        start_date = moment();
        fdate = start_date.subtract(90, "days");
        fdate = fdate.format("YYYY-MM-DD");
        tdate = moment().format("YYYY-MM-DD");
        console.log(fdate, tdate, $scope.userID, authService.authentication.rtable, authService.authentication.rno);
        adminFactory.getPendingActualOT(fdate, tdate, $scope.userID, authService.authentication.rtable, authService.authentication.rno).then(function(res){
          $scope.otApproved = res.data;
          console.log($scope.otApproved);
          x = $scope.otApproved.length - 1;
          y = 0;
          while(x >= y){

            strt = moment($scope.otApproved[y]['ot_fdate'] + " " + $scope.otApproved[y]['ot_ftime'], 'DD/MM/YYYY HH:mm:ss');
            end = moment($scope.otApproved[y]['ot_tdate'] + " " + $scope.otApproved[y]['ot_ttime'], 'DD/MM/YYYY HH:mm:ss');

            var duration = moment.utc(end.diff(strt)).format("HH:mm");

            $scope.hours = moment.duration(duration).asHours();
            console.log($scope.hours);
            $scope.hours2 = $scope.hours;
            if($scope.otApproved[y]['ot_actOut'] == ''){
              $actTimeIn = $scope.otApproved[y]['ot_ftime'];
              $actTime = $scope.otApproved[y]['ot_ttime'];
               $rem2 = "Unrendered OT";

            }else{
              $actTimeIn = $scope.otApproved[y]['ot_actIn'];
              $actTime = $scope.otApproved[y]['ot_actOut'];

              strt = moment($scope.otApproved[y]['ot_fdate'] + " " + $actTimeIn, 'DD/MM/YYYY HH:mm:ss');
              end = moment($scope.otApproved[y]['ot_tdate'] + " " + $actTime, 'DD/MM/YYYY HH:mm:ss');

              var duration = moment.utc(end.diff(strt)).format("HH:mm");
              console.log(duration);
              
              if($scope.otApproved[y]['actual_date_out'] == $scope.otApproved[y]['ot_fdate']){ 
                if(strt >= end){
                  $a = 0;
                  $rem2 = "Unrendered OT";
                }else{
                  $a = moment.duration(duration).asHours();
                  $rem2 = "";
                }
              }else{
                $a = moment.duration(duration).asHours();
                $rem2 = "";
              }
              
              $scope.hours2 = roundLowestQuarter($a);
              //$scope.hours2 =  Number(Math.round($a+'e'+2)+'e-'+2);

              console.log($scope.hours2);
              $q = moment($scope.otApproved[y]['ot_fdate'] + " " + $actTimeIn, 'DD/MM/YYYY HH:mm:ss');
              $w = moment($scope.otApproved[y]['ot_tdate'] + " " + $actTime, 'DD/MM/YYYY HH:mm:ss');
              $e = moment.utc($w.diff($q)).format("HH:mm");
              $r = moment.duration($e);

              console.log($r);
            }

            $scope.otApps.push({
              'id': y,
              'ot_id': $scope.otApproved[y]['ot_id'],
              'ot_emp_name': $scope.otApproved[y]['ot_emp_name'],
              'ot_fdate': $scope.otApproved[y]['ot_fdate'],
              'ot_ftime': $scope.otApproved[y]['ot_ftime'],
              'ot_tdate': $scope.otApproved[y]['ot_tdate'],
              'ot_ttime': $scope.otApproved[y]['ot_ttime'],

              'ot_afdate': $scope.otApproved[y]['ot_fdate'],
              'ot_aftime': $actTimeIn,
              'ot_atdate': $scope.otApproved[y]['actual_date_out'],
              'ot_attime': $actTime,
              'duration': $scope.hours,
              'duration2': $scope.hours2,
              'ot_hours': $scope.otApproved[y]['ot_hours'],
              'ot_remarks': $scope.otApproved[y]['ot_remarks'],
              'ot_remarks2': $rem2,
              'ot_rem': $scope.otApproved[y]['ot_remarks2'],
              'ot_attime_idn': $scope.otApproved[y]['ot_actOut'],
              'ot_purpose' : $scope.otApproved[y]['ot_purpose'],
              'ot_block' : $scope.otApproved[y]['ot_block']
            });
            y++;
          }

          console.log($scope.otApps);
        });
    }else{
      bootbox.alert("You are not Authorized to access the page!", function() { return true; });
      $state.go('home'); 
    }
  };

  
  $scope.marked = false;

  
  $scope.selection = [];

  $scope.toggleSelection = function toggleSelection(id) {
    var idx = $scope.selection.indexOf(id);
    if (idx > -1) {
      $scope.selection.splice(idx, 1);
    }
    else {
      $scope.selection.push(id);
    }
  };
  $scope.dispGrp = "";
  
  $scope.showGroup = function(ids){
    $scope.ot_details = [];
    adminFactory.showOTGroup(ids).then(function(results){
        console.log(results);
        $scope.ot_details = results.data;
        var tplCrop = `<table class='table'>
                        <tr>
                          <th rowspan='2'>Name</th>
                          <th colspan='2'>From</th>
                          <th colspan='2'>To</th>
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
                        <tr ng-repeat="ot in ot_details">
                          <td>{{ ot.ot_emp_name }}</td>
                          <td>{{ ot.ot_fdate }}</td>
                          <td>{{ ot.ot_ftime }}</td>
                          <td>{{ ot.ot_tdate }}</td>
                          <td>{{ ot.ot_ttime }}</td>
                          <td>{{ ot.ot_purpose }}</td>
                          <td>
                            <select ng-model="ot.ot_status" class="form-control input-sm" ng-disabled="ot.ot_auth_block == 'Y'">
                              <option value='FA'>For-Approval</option>
                              <option value='X'>Approve</option>
                              <option value='D'>Disapprove</option>
                            </select>
                          </td>
                          <td><input type='text' class='form-control input-sm' ng-model="ot.ot_remarks" ng-disabled="ot.ot_auth_block == 'Y'"/></td>
                          <td>
                            <i class="fa fa-exclamation-triangle" style="color: red; cursor: pointer;" ng-show="ot.ot_auth_block == 'Y'" title="OT Approval is Blocked"></i>
                          </td>
                        </tr>
                      </table>`;
        var template = angular.element(tplCrop);
        var linkFn = $compile(template);
        var html= linkFn($scope);

        bootbox.dialog({
        message: html,
        title: "HRIS+",
        size: "large",
        buttons: {
            save: {
              label: "Proceed",
              className: "btn btn-primary",
              callback: function() {
                actOT($scope.ot_details, $scope.userID, $scope.userName, $scope.myDept);
                return true;
              }
          },
            close: {
            label: "Close",
            className: "btn btn-primary",
            callback: function() {
                return true;
            }
        }}});
    })
    $scope.dispGrp = "";
  }

  $scope.search.statusType = 'FA';

  displayApprovals($scope.search.statusType, $scope.rtable, $scope.rno, $scope.userID);

  function displayApprovals(status, rtable, rno, userID){
    cfpLoadingBar.start();
    adminFactory.getOTApprovals(status, rtable, rno, userID).then(function(results){
        $scope.ot_approvals = results.data;
        console.log(results);
        cfpLoadingBar.complete();
      })
  }

  $scope.filt = function(status, rtable, rno, userID){
    if(status == 'FA'){
      displayApprovals(status, rtable, rno, userID);
    }else{
      dispClosed(userID);
    }
    $scope.selection = [];
  }

  function dispClosed(userID){
    adminFactory.getOTClosed(userID).then(function(results){
      $scope.otClosed = results.data[0];
      console.log($scope.otClosed);
    })
  }

  function actOT(ot_details, userID, userName, dept) {
    console.log(ot_details, userID, userName, dept);
    $x = 0;
    $passedOT = [];
    $failedOT = [];
    while(ot_details.length > $x){
      if(ot_details[$x].ot_status == 'X'){
        if(countDurationDay($scope.today, ot_details[$x].ot_fdate, 1)){
          $failedOT.push(ot_details[$x]);
        }else{
          $passedOT.push(ot_details[$x]);
        }
      }else if(ot_details[$x].ot_status == 'D'){
        $passedOT.push(ot_details[$x]);
      }
      $x++;
    }

    adminFactory.actionOT($passedOT, $failedOT, userID, userName, dept).then(function(result){
      console.log(result);
      if($failedOT.length > 0){
        $scope.failedOT = [];
        $scope.failedOT = $failedOT;
        var tplCrop = `<fieldset>
                        <div>
                          <h4><strong>HRIS+ OT Authorization has been blocked!</strong></h4>
                          <div ng-repeat="fOT in failedOT">
                            OT Applicant: <strong>{{ fOT.ot_emp_name }}</strong><br/>
                            OT Date: <strong>{{ fOT.ot_fdate }}</strong><br/>
                            OT Time: <strong>{{ fOT.ot_ftime }} - {{ fOT.ot_ttime }}</strong><br/>
                          </div>
                          <br/>
                          The OT authorization by <strong>` + authService.authentication.userFName + ` ` + authService.authentication.userLName + `</strong> 
                          for the above item/s has exceeded one (1) working day and has been blocked. To unblock the authorization, send a request memo 
                          to your Division/ Department Head with an explanation why the authorization of the above OT exceeded 1 working day. <br/>
                        <div>
                      </fieldset>`;

        var template = angular.element(tplCrop);
        var linkFn = $compile(template);
        var html= linkFn($scope);

        bootbox.dialog({
          message: html
        });
      }else{
        bootbox.alert("Saved!");
      }
      displayApprovals($scope.search.statusType, $scope.rtable, $scope.rno, $scope.userID);
      $scope.selection = [];
    })

   }

   $scope.showDetailsHist = function(refno, appBy, appDate, appvrID, dept){
    console.log(dept);
    adminFactory.getAllOTClosed(refno).then(function(results){
      console.log(results.data);
      $scope.otWRef = results.data;
      $otWRefLenght = $scope.otWRef.length - 1;
      $crr = "";
      $crr2 = "";
      while($otWRefLenght >= 0){
        if($scope.otWRef[$otWRefLenght].ot_status == 'X'){
          status = 'APPROVED';
        }
        else if($scope.otWRef[$otWRefLenght].ot_status == 'D'){
          status = 'DISAPPROVED';
        }
        else if($scope.otWRef[$otWRefLenght].ot_status == 'FA'){
          status = 'FOR-APPROVAL';
        }else if($scope.otWRef[$otWRefLenght].ot_status == 'S'){
          status = 'SUBMITTED';
        }

        $crr = "<tr><td>" + $scope.otWRef[$otWRefLenght].ot_emp_name + "</td>" +
        "<td><input class='form-control input-sm' width='30'type='date' value='" + $scope.otWRef[$otWRefLenght].ot_fdate + "' readonly/></td><td><input class='form-control input-sm' type='time' value='" + $scope.otWRef[$otWRefLenght].ot_ftime + "' readonly/></td>" + 
        "<td><input class='form-control input-sm' type='date' value='" + $scope.otWRef[$otWRefLenght].ot_tdate + "' readonly/></td><td><input class='form-control input-sm' type='time' value='" + $scope.otWRef[$otWRefLenght].ot_ttime + "' readonly/></td>" + 
        "<td>" + status + "</td></tr>" + $crr;

         $crr2 = "<tr><td>" + $scope.otWRef[$otWRefLenght].ot_emp_name + "</td>" +
        "<td>" + $scope.otWRef[$otWRefLenght].ot_fdate + "</td><td>" + $scope.otWRef[$otWRefLenght].ot_ftime + "</td>" + 
        "<td>" + $scope.otWRef[$otWRefLenght].ot_tdate + "</td><td>" + $scope.otWRef[$otWRefLenght].ot_ttime + "</td>" + 
        "<td width = '10%'></td><td width = '5%'></td><td>" + status + "</td><td>" + $scope.otWRef[$otWRefLenght].ot_purpose + "</td><td>" + $scope.otWRef[$otWRefLenght].ot_remarks + "</td></tr>" + $crr2;

        $otWRefLenght --;
      }

      bootbox.dialog({
        message: "<fieldset><div class='col-xs-12 col-sm-12 col-md-12'><table class='table'><tr><td rowspan='2'>Name</td><td colspan='2'>FROM</td><td colspan='2'>TO</td><td rowspan='2'>Status</td></tr><tr><td>Date</td><td>Time</td><td>Date</td><td>Time</td></tr>" + $crr + "</table></div></fieldset>",
        size: "large",
        title: "HRIS+",
        buttons: {
            print: {
            label: "Print",
            className: "btn btn-primary",
            callback: function() {
                
                newWin= window.open("");
                newWin.document.write("<html><head><style>table, th, td {border-collapse: collapse; font-size:80%;} div { font-size:80%;}</style></head>" + 
                  "<body><div align='center'><h4>OVER TIME AUTHORIZATION SUMMARY SLIP</h4></div><div align='right'>Reference Number: <u>" + refno + "</u></div><br/><table style='width:100%' border='1'><thead><th>Employee Name</th><th colspan='2'>" + 
                  "From</th><th colspan='2'>To</th><th colspan='2'>Actual Out</th><th>Status</th><th>Purpose</th><th>Remarks</th></thead><thead><th></th><th>Date</th>" + 
                  "<th>Time</th><th>Date</th><th>Time</th><th>Date</th><th>Time</th><th></th><th></th><th></th></thead>" + $crr2 +"</table><br/>" + 
                  "<table width = '100%' border='0'><tr><td width='50%'>Noted by:</td><td width = '50%'>Approved by:</td></tr><tr><td><br/><br/>" + appBy + "</td><td><br/><br/>__________________________________</td></tr><tr><td>" + dept + "</td></tr><tr><td>Date:" + appDate + "</td></tr></table></body></html>");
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
        }}});
    })

   } 

$scope.showMarkedDetails = function(refno){
    $refLenght = refno.length - 1;
    $crr = "";
    $crr2 = "";
    $scope.otWRef = [];
    if($refLenght == -1){
      bootbox.alert("Must Select a Row!", function() {
          return true;
        });
    }else{
    while($refLenght != -1){
      adminFactory.getAllOTClosed(refno[$refLenght]).then(function(results){
        $scope.otWRef = results.data;
        $otWRefLenght = $scope.otWRef.length - 1;
        console.log("second " + 2);
        while($otWRefLenght >= 0){
          if($scope.otWRef[$otWRefLenght].ot_status == 'X'){
            status = 'APPROVED';
          }
          else if($scope.otWRef[$otWRefLenght].ot_status == 'D'){
            status = 'DISAPPROVED';
          }
          else if($scope.otWRef[$otWRefLenght].ot_status == 'FA'){
            status = 'FOR-APPROVAL';
          }
          $crr = "<tr><td>" + $scope.otWRef[$otWRefLenght].ot_emp_name + "</td>" +
            "<td><input class='form-control input-sm' width='30'type='date' value='" + $scope.otWRef[$otWRefLenght].ot_fdate + "' readonly/></td><td><input class='form-control input-sm' type='time' value='" + $scope.otWRef[$otWRefLenght].ot_ftime + "' readonly/></td>" + 
            "<td><input class='form-control input-sm' type='date' value='" + $scope.otWRef[$otWRefLenght].ot_tdate + "' readonly/></td><td><input class='form-control input-sm' type='time' value='" + $scope.otWRef[$otWRefLenght].ot_ttime + "' readonly/></td>" + 
            "<td>" + status + "</td></tr>" + $crr;
           

          $crr2 = "<tr><td>" + $scope.otWRef[$otWRefLenght].ot_emp_name + "</td>" +
            "<td>" + $scope.otWRef[$otWRefLenght].ot_fdate + "</td><td>" + $scope.otWRef[$otWRefLenght].ot_ftime + "</td>" + 
            "<td>" + $scope.otWRef[$otWRefLenght].ot_tdate + "</td><td>" + $scope.otWRef[$otWRefLenght].ot_ttime + "</td>" + 
            "<td width = '10%'></td><td width = '5%'></td><td>" + status + "</td><td>" + $scope.otWRef[$otWRefLenght].ot_purpose + "</td><td>" + $scope.otWRef[$otWRefLenght].ot_remarks + "</td></tr>" + $crr2;
          $otWRefLenght--;
          
          } 
          })
        
    console.log("first " + 1);
  $refLenght--;

  console.log("last val " + $refLenght);
}

console.log("2");

bootbox.alert("You are about to view a grouped OT Forms", function() {
  bootbox.dialog({
    message: "<fieldset><div align='center'><h4>Over Time Authorization Summary Slip</h4></div><div class='col-xs-12 col-sm-12 col-md-12'><table class='table'><tr><td rowspan='2'>Name</td><td colspan='2'>FROM</td><td colspan='2'>TO</td><td rowspan='2'>Status</td></tr><tr><td>Date</td><td>Time</td><td>Date</td><td>Time</td></tr>" + $crr + "</table></div></fieldset>",
    size: "large",
    title: "HRIS+",
    buttons: {
        print: {
        label: "Print",
        className: "btn btn-primary",
        callback: function() {

          newWin= window.open("");
          newWin.document.write("<html><head><style>table, th, td {border: 1px solid black; border-collapse: collapse; font-size:80%;} div { font-size:80%;}</style></head>" + 
            "<body><div align='center'><h4>OVER TIME AUTHORIZATION SUMMARY SLIP</h4></div><table style='width:100%'><thead><th>Employee Name</th><th colspan='2'>" + 
            "From</th><th colspan='2'>To</th><th colspan='2'>Actual Out</th><th>Status</th><th>Purpose</th><th>Remarks</th></thead><thead><th></th><th>Date</th>" + 
            "<th>Time</th><th>Date</th><th>Time</th><th>Date</th><th>Time</th><th></th><th></th><th></th></thead>" + $crr2 +"</table><br/>" + 
            "</body></html>");
          newWin.print();
          newWin.close();
          return true;
        }
        }}})  
return true;
});
}
/*
bootbox.dialog({
  message: "Printing..... (^_\\)",
  size: "large",
  title: "HRIS+",
  buttons: {
      print: {
      label: "Print",
      className: "btn btn-primary",
      callback: function() {
          
          bootbox.dialog({
          message: "<fieldset><div align='center'><h4>Over Time Authorization Summary Slip</h4></div><div class='col-xs-12 col-sm-12 col-md-12'><table class='table'><tr><td rowspan='2'>Name</td><td colspan='2'>FROM</td><td colspan='2'>TO</td><td rowspan='2'>Status</td></tr><tr><td>Date</td><td>Time</td><td>Date</td><td>Time</td></tr>" + $crr + "</table></div></fieldset>",
          size: "large",
          title: "HRIS+",
          buttons: {
              print: {
              label: "Print",
              className: "btn btn-primary",
              callback: function() {

                newWin= window.open("");
                newWin.document.write("<html><head><style>table, th, td {border: 1px solid black; border-collapse: collapse; font-size:80%;} div { font-size:80%;}</style></head>" + 
                  "<body><div align='center'><h4>OVER TIME AUTHORIZATION SUMMARY SLIP</h4></div><table style='width:100%'><thead><th>Employee Name</th><th colspan='2'>" + 
                  "From</th><th colspan='2'>To</th><th colspan='2'>Actual Out</th><th>Status</th><th>Purpose</th><th>Remarks</th></thead><thead><th></th><th>Date</th>" + 
                  "<th>Time</th><th>Date</th><th>Time</th><th>Date</th><th>Time</th><th></th><th></th><th></th></thead>" + $crr2 +"</table><br/>" + 
                  "</body></html>");
                newWin.print();
                newWin.close();
                return true;
              }
              }}})  
          return true;

      }
  },
      close: {
      label: "Close",
      className: "btn btn-primary",
      callback: function() {
          console.log($crr);
          return true;
      }
  }}})      */    
  
      

      


   }


  $scope.showDetails = function(id, cby, cdate, status){
    $scope.ot_details = [];
    adminFactory.getOTDetails(id).then(function(results){
      $scope.ot_details = results.data;
      
      if(status == 'FA'){
        var tplCrop = `<fieldset><div align="center"><h5><strong>Over Time Request for Approval</strong></h5></div>
                <div class="col-xs-6 col-sm-6 col-md-6">Requested by <input type="text" class="form-control input-sm" value="` + cby + `" readonly/></div>
                <div class="col-xs-6 col-sm-6 col-md-6">Date Applied<input type="date" class="form-control input-sm" value="` +  cdate + `" readonly/></div>
                <div class="col-xs-12 col-sm-12 col-md-12"><br/></div>
                <table class="table table-striped table-hover">
                <tr>
                  <td rowspan="2">Name</td>
                  <td colspan="2">From</td>
                  <td colspan="2">To</td>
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
                <tr ng-repeat="ot in ot_details">
                  <td>{{ ot.ot_emp_name }}</td>
                  <td>{{ ot.ot_fdate }}</td>
                  <td>{{ ot.ot_ftime }}</td>
                  <td>{{ ot.ot_tdate }}</td>
                  <td>{{ ot.ot_ttime }}</td>
                  <td>{{ ot.ot_purpose }}</td>
                  <td>
                    <select ng-model="ot.ot_status" class='form-control input-sm' ng-disabled="ot.ot_auth_block == 'Y'">
                      <option value='FA'>For-Approval</option>
                      <option value='X'>Approve</option>
                      <option value='D'>Disapprove</option>
                    </select>
                  </td>
                  <td>
                    <input type='text' class='form-control input-sm' ng-model="ot.ot_remarks" ng-disabled="ot.ot_auth_block == 'Y'"/>
                  </td>
                  <td>
                    <i class="fa fa-exclamation-triangle" style="color: red; cursor: pointer;" ng-show="ot.ot_auth_block == 'Y'" title="OT Approval is Blocked"></i>
                  </td>
                </tr>
                </table>
                </fieldset>`;
          var template = angular.element(tplCrop);
          var linkFn = $compile(template);
          var html= linkFn($scope);

          bootbox.dialog({
            animate: true,
            size:"large",
            message: html,
            title: "HRIS+",
            buttons: {
                save: {
                label: "Proceed",
                className: "btn btn-primary",
                callback: function() {
                    console.log($scope.ot_details);
                    actOT($scope.ot_details, $scope.userID, $scope.userName, $scope.myDept);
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
      }
      else{
        while($numOfEmp != -1){
        if($scope.ot_details[$numOfEmp].ot_status == 'X'){
          status = 'APPROVED';
        }
        else if($scope.ot_details[$numOfEmp].ot_status == 'D'){
          status = 'DISAPPROVED';
        }
        else if($scope.ot_details[$numOfEmp].ot_status == 'FA'){
          status = 'FOR-APPROVAL';
        }

        $crr = "<tr><td>" + $scope.ot_details[$numOfEmp].ot_emp_name + "</td><td>" + $scope.ot_details[$numOfEmp].ot_fdate + "</td><td>" + $scope.ot_details[$numOfEmp].ot_ftime + "</td><td>" + $scope.ot_details[$numOfEmp].ot_tdate + "</td><td>" + $scope.ot_details[$numOfEmp].ot_ttime + "</td><td>" + $scope.ot_details[$numOfEmp].ot_purpose + "</td><td>" + status +"</td><td>" + $scope.ot_details[$numOfEmp].ot_remarks + "</td></tr>";
        $otid.push($scope.ot_details[$numOfEmp].ot_id);
        $disp = $disp + $crr;
        $numOfEmp--;
      }
        bootbox.dialog({
        animate: true,
        size:"large",
        message: '<fieldset><div align="center"><h5><strong>Over Time Request for Approval</strong></h5></div>' +
            '<div class="col-xs-6 col-sm-6 col-md-6">Requested by <input type="text" class="form-control input-sm" value="' + cby +'" readonly/></div>' + 
            '<div class="col-xs-6 col-sm-6 col-md-6">Date Applied<input type="date" class="form-control input-sm" value="' +  cdate + '" readonly/></div>' + 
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

  $scope.otApproved = [];
  $scope.otApps = [];

  $scope.finalOTStatus = [
  {
    statusType: "X",
    value: "Approved"
  },
  {
    statusType: "S",
    value: "Submitted"
  },
  {
    statusType: "C",
    value: "Cancelled"
  }];

  $scope.finalOTStatus.statusType = "X";

  function roundLowestQuarter(number){
    dec = number % 1;
    whole = Math.floor(number);

    if( (dec % 1) >= .75){
      dec = 0.75;
    }else if( (dec % 1) >= .50){
      dec = 0.50;
    }else if( (dec % 1) >= .25){
      dec = 0.25;
    }else{
      dec = 0.0;
    }

    return whole + dec;
  }

  $scope.updateOTHours = function(fdate, tdate, start, endd, y){
    strt = moment(fdate + " " + start, 'DD/MM/YYYY HH:mm:ss');
    end = moment(tdate + " " + endd, 'DD/MM/YYYY HH:mm:ss');

    var duration = moment.utc(end.diff(strt)).format("HH:mm");
    hrDuration = moment.duration(duration).asHours();

    $scope.otApps[y]['duration2'] = roundLowestQuarter(hrDuration);
  }

  $scope.retrieveApproved = function(dateFilt, status, user){
    console.log(dateFilt, status, user);
    $scope.otSelection = [];
    
    console.log($scope.listSelection);

    $("input[type='checkbox']").attr("checked",false);

    $rem2 = "";
    $scope.idx = "";
    $scope.dateFilt = dateFilt;
    $scope.otStat = status;

    $scope.otApps = [];
    console.log("date is " + dateFilt);
    $scope.otApproved = [];
    adminFactory.OTRetrieve(dateFilt, status, $scope.userID,  $scope.rtable,  $scope.rno, user, $scope.compID).then(function(results){
      $scope.otApproved = results.data;
      console.log($scope.otApproved);
      x = $scope.otApproved.length - 1;
      y = 0;
      while(x >= y){

        strt = moment($scope.otApproved[y]['ot_fdate'] + " " + $scope.otApproved[y]['ot_ftime'], 'DD/MM/YYYY HH:mm:ss');
        end = moment($scope.otApproved[y]['ot_tdate'] + " " + $scope.otApproved[y]['ot_ttime'], 'DD/MM/YYYY HH:mm:ss');

        var duration = moment.utc(end.diff(strt)).format("HH:mm");
        console.log(duration);
        $scope.hours = moment.duration(duration).asHours();
        $scope.hours2 = $scope.hours;
        if($scope.otApproved[y]['ot_actOut'] == ''){
          $actTimeIn = $scope.otApproved[y]['ot_ftime'];
          $actTime = $scope.otApproved[y]['ot_ttime'];
          $rem2 = "Unrendered OT";
          // $actTime = $scope.otApproved[y]['ot_ttime'];

        }else{
          $actTimeIn = $scope.otApproved[y]['ot_actIn'];
          $actTime = $scope.otApproved[y]['ot_actOut'];

          strt = moment($scope.otApproved[y]['ot_fdate'] + " " + $actTimeIn, 'DD/MM/YYYY HH:mm:ss');
          end = moment($scope.otApproved[y]['ot_tdate'] + " " + $actTime, 'DD/MM/YYYY HH:mm:ss');

          var duration = moment.utc(end.diff(strt)).format("HH:mm");
          
          if($scope.otApproved[y]['actual_date_out'] == $scope.otApproved[y]['ot_fdate']){ 
            if(strt >= end){
              $a = 0;
              $rem2 = "Unrendered OT";
            }else{
              $a = moment.duration(duration).asHours();
              $rem2 = "";
            }
          }else{
            $a = moment.duration(duration).asHours();
            $rem2 = "";
          }

          // $scope.hours2 =  Number(Math.round($a+'e'+2)+'e-'+2);

          // $q = moment($scope.otApproved[y]['actual_date_in'] + " " + $actTimeIn, 'DD/MM/YYYY HH:mm:ss');
          // $w = moment($scope.otApproved[y]['ot_tdate'] + " " + $actTime, 'DD/MM/YYYY HH:mm:ss');
          // $e = moment.utc($w.diff($q)).format("HH:mm");
          // $r = moment.duration($e);

          
          //rounded off the ot hours 
          $scope.hours2 = roundLowestQuarter($a);
          console.log($scope.hours2);
          $q = moment($scope.otApproved[y]['ot_fdate'] + " " + $actTimeIn, 'DD/MM/YYYY HH:mm:ss');
          $w = moment($scope.otApproved[y]['ot_tdate'] + " " + $actTime, 'DD/MM/YYYY HH:mm:ss');
          $e = moment.utc($w.diff($q)).format("HH:mm");
          $r = moment.duration($e);

          console.log($r);
        }

        $scope.otApps.push({
          'id': y,
          'ot_id': $scope.otApproved[y]['ot_id'],
          'ot_emp_name': $scope.otApproved[y]['ot_emp_name'],
          'ot_fdate': $scope.otApproved[y]['ot_fdate'],
          'ot_ftime': $scope.otApproved[y]['ot_ftime'],
          'ot_tdate': $scope.otApproved[y]['ot_tdate'],
          'ot_ttime': $scope.otApproved[y]['ot_ttime'],

          'ot_afdate': $scope.otApproved[y]['actual_date_in'],
          'ot_aftime': $actTimeIn,
          'ot_atdate': $scope.otApproved[y]['actual_date_out'],
          'ot_attime': $actTime,
          'duration': $scope.hours,
          'duration2': $scope.hours2,
          'ot_hours': $scope.otApproved[y]['ot_hours'],
          'ot_remarks': $scope.otApproved[y]['ot_remarks'],
          'ot_remarks2': $rem2,
          'ot_rem': $scope.otApproved[y]['ot_remarks2'],
          'ot_attime_idn': $scope.otApproved[y]['ot_actOut'],
          'ot_purpose' : $scope.otApproved[y]['ot_purpose'],
          'ot_block' : $scope.otApproved[y]['ot_block']
        });
        y++;
      }

      console.log($scope.otApps);
    })
  }

function isHol(date){
  adminFactory.isHoliday(date).then(function(res){
    return res.data;
  })
}

function getAllHoliday($from, $to){
  console.log($from, $to);
  adminFactory.getAllHoliday($scope.userID, $from, $to).then(function(result){
    console.log(result);
    x = 0;
    while(result.data.length > x){
      console.log(result.data[x].holiday_date);
      $scope.holidays.push(result.data[x].holiday_date);
      x++;
    }
    console.log($scope.holidays);
  })
}

function countDurationDay(today, date, daysAllowed){
  console.log(today, date, daysAllowed);
  $start = moment(date);
  $end = moment(today);
  $noDays = $start.diff($end, 'days');
  x = 0;
  currday = moment($start).format('DD.MM.YYYY');
  res = false;
   while($noDays < 0){
    currday = moment(currday, "DD-MM-YYYY").add('days', 1);
    console.log(moment(currday).format("dddd"));
    d = moment(currday).format("dddd");
    if((d == "Saturday") || (d == "Sunday") || getIndexOfK($scope.holidays, moment(currday).format("YYYY-MM-DD"))){
      console.log(moment(currday).format("YYYY-MM-DD") + " - is SATURDAY/SUNDAY OR HOLIDAY, so bypass");
    } else {
      console.log(moment(currday).format("YYYY-MM-DD") + " - is not SATURDAY/SUNDAY OR HOLIDAY, so plus 1");
      x++;
    }
    $noDays++;
  }
  console.log("DIFFERENCE BETWEEN " + moment($start).format("YYYY-MM-DD") + " AND " + moment($end).format("YYYY-MM-DD") + " = " + x);
  if(x > daysAllowed){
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
function getPendOTActual(){
  start_date = moment();
  fdate = start_date.subtract(90, "days");
  fdate = fdate.format("YYYY-MM-DD");
  tdate = moment().format("YYYY-MM-DD");
  $scope.otApps = [];
  console.log(fdate, tdate, $scope.userID, authService.authentication.rtable, authService.authentication.rno);
  adminFactory.getPendingActualOT(fdate, tdate, $scope.userID, authService.authentication.rtable, authService.authentication.rno).then(function(res){
    $scope.otApproved = res.data;
    console.log($scope.otApproved);
    x = $scope.otApproved.length - 1;
    y = 0;
    while(x >= y){

      strt = moment($scope.otApproved[y]['ot_fdate'] + " " + $scope.otApproved[y]['ot_ftime'], 'DD/MM/YYYY HH:mm:ss');
      end = moment($scope.otApproved[y]['ot_tdate'] + " " + $scope.otApproved[y]['ot_ttime'], 'DD/MM/YYYY HH:mm:ss');

      var duration = moment.utc(end.diff(strt)).format("HH:mm");

      $scope.hours = moment.duration(duration).asHours();
      $scope.hours2 = $scope.hours;
      if($scope.otApproved[y]['ot_actOut'] == ''){
        $actTimeIn = $scope.otApproved[y]['ot_ftime'];
        $actTime = $scope.otApproved[y]['ot_ttime'];
         $rem2 = "Unrendered OT";

      }else{
        $actTimeIn = $scope.otApproved[y]['ot_actIn'];
        $actTime = $scope.otApproved[y]['ot_actOut'];

        strt = moment($scope.otApproved[y]['ot_fdate'] + " " + $actTimeIn, 'DD/MM/YYYY HH:mm:ss');
        end = moment($scope.otApproved[y]['ot_tdate'] + " " + $actTime, 'DD/MM/YYYY HH:mm:ss');

        var duration = moment.utc(end.diff(strt)).format("HH:mm");
        
        if($scope.otApproved[y]['actual_date_out'] == $scope.otApproved[y]['ot_fdate']){ 
          if(strt >= end){
            $a = 0;
            $rem2 = "Unrendered OT";
          }else{
            $a = moment.duration(duration).asHours();
            $rem2 = "";
          }
        }else{
          $a = moment.duration(duration).asHours();
          $rem2 = "";
        }

        $scope.hours2 =  Number(Math.round($a+'e'+2)+'e-'+2);

        $q = moment($scope.otApproved[y]['ot_fdate'] + " " + $actTimeIn, 'DD/MM/YYYY HH:mm:ss');
        $w = moment($scope.otApproved[y]['ot_tdate'] + " " + $actTime, 'DD/MM/YYYY HH:mm:ss');
        $e = moment.utc($w.diff($q)).format("HH:mm");
        $r = moment.duration($e);

        console.log($r);
      }

      $scope.otApps.push({
        'id': y,
        'ot_id': $scope.otApproved[y]['ot_id'],
        'ot_emp_name': $scope.otApproved[y]['ot_emp_name'],
        'ot_fdate': $scope.otApproved[y]['ot_fdate'],
        'ot_ftime': $scope.otApproved[y]['ot_ftime'],
        'ot_tdate': $scope.otApproved[y]['ot_tdate'],
        'ot_ttime': $scope.otApproved[y]['ot_ttime'],
        'ot_afdate': $scope.otApproved[y]['ot_fdate'],
        'ot_aftime': $actTimeIn,
        'ot_atdate': $scope.otApproved[y]['actual_date_out'],
        'ot_attime': $actTime,
        'duration': $scope.hours,
        'duration2': $scope.hours2,
        'ot_hours': $scope.otApproved[y]['ot_hours'],
        'ot_remarks': $scope.otApproved[y]['ot_remarks'],
        'ot_remarks2': $rem2,
        'ot_rem': $scope.otApproved[y]['ot_remarks2'],
        'ot_attime_idn': $scope.otApproved[y]['ot_actOut'],
        'ot_purpose' : $scope.otApproved[y]['ot_purpose'],
        'ot_block' : $scope.otApproved[y]['ot_block']
      });
      y++;
    }

    console.log($scope.otApps);
  });
}

$scope.submitToPayroll = function(otApps, status){
  $msg = "";
  $msg = "";

  if(status == "C"){
    $msg = "Are you sure you want to cancel the selected OTs?";
    $msg2 = "OT Application has been successfuly cancelled!";
  }else{
    $msg = "Submit Actual OT to Payroll?";
    $msg2 = "Actual OT has been successfuly submitted to Payroll.";
  }

  bootbox.confirm("" + $msg, function(ans){
    if(ans){
      adminFactory.getDateToday().then(function(result){
        console.log(otApps.length);
        console.log($scope.listSelection.length);
        q = 0;
        $scope.passedOT = [];
        $scope.failedOT = [];
        $names = "";
        while($scope.listSelection.length > q){
          console.log(countDurationDay(result.data, $scope.listSelection[q].ot_fdate, 3));
          if(countDurationDay(result.data, $scope.listSelection[q].ot_fdate, 3) == true && ($scope.listSelection[0].ot_block == null || $scope.listSelection[0].ot_block == 'Y') && status != "C"){
            $scope.failedOT.push({
              'ot_id': $scope.listSelection[q]['ot_id'],
              'ot_emp_name': $scope.listSelection[q]['ot_emp_name'],
              'ot_act_fdate': $scope.listSelection[q]['ot_afdate'],
              'ot_act_ftime': $scope.listSelection[q]['ot_aftime'],
              'ot_act_tdate': $scope.listSelection[q]['ot_atdate'],
              'ot_act_ttime': $scope.listSelection[q]['ot_attime'],
              'ot_hours': $scope.listSelection[q]['duration2'],
              'ot_remarks2': $scope.listSelection[q]['ot_remarks2'],
              'ot_div_head' : $scope.userID
            });
            $names = "OT Applicant: <strong>" + $scope.listSelection[q].ot_emp_name + "</strong><br/>OT Date: <strong>" + $scope.listSelection[q].ot_afdate + "</strong><br/>OT Time: <strong>" + $scope.listSelection[q].ot_aftime + "-" + $scope.listSelection[q].ot_attime + "</strong><br/><br/>" + $names;
            
          }else{
            $scope.passedOT.push({
              'ot_id': $scope.listSelection[q]['ot_id'],
              'ot_emp_name': $scope.listSelection[q]['ot_emp_name'],
              'ot_act_fdate': $scope.listSelection[q]['ot_afdate'],
              'ot_act_ftime': $scope.listSelection[q]['ot_aftime'],
              'ot_act_tdate': $scope.listSelection[q]['ot_atdate'],
              'ot_act_ttime': $scope.listSelection[q]['ot_attime'],
              'ot_hours': $scope.listSelection[q]['duration2'],
              'ot_remarks2': $scope.listSelection[q]['ot_remarks2'],
              'ot_div_head' : $scope.userID
            });
          }
          q++;
        }
        console.log($scope.failedOT);
        if($scope.failedOT.length > 0){
          adminFactory.saveSubmitOT($scope.failedOT).then(function(result2){
            console.log(result2);
            //init();
            getPendOTActual();
          })
          adminFactory.emailOTBlocked(authService.authentication.userAccount, authService.authentication.userFName + " " + authService.authentication.userLName, $names).then(function(result2){
            console.log(result2);
          })
          bootbox.dialog({
          message: "<fieldset><div><h4><strong>HRIS+ Actual OT Approval/Submission has been blocked!</strong></h4><br/>" + $names + " The Actual OT approval by <strong>Mr./Ms. " + authService.authentication.userFName + " " + authService.authentication.userLName + "</strong>" + 
                  " for the above item/s has exceeded three (3) working days and submission has been blocked. To unblock the submission, send a request memo to your Department Head with an explanation why the approval of the above Actual OT exceeded 3 working days. <br/>" + 
                  "</fieldset>"
          });
        }
      if($scope.passedOT.length > 0){
        
        adminFactory.OTSubmitPayroll($scope.passedOT, status).then(function(result1){
          console.log(result1);
          //init();
          getPendOTActual();
        })
      }
      $scope.otSelection = [];
      $scope.listSelection = [];

    })
    }
  })

}


$scope.otSelection = [];
$scope.listSelection = [];

$scope.toggleSelection2 = function toggleSelection2(selectionName, listSelection) {
  idx = listSelection.indexOf(selectionName);
  if (idx > -1) {
    listSelection.splice(idx, 1);
  }else {
    listSelection.push(selectionName);
  }
  $scope.otSelection = listSelection;
  $scope.listSelection = listSelection;
  console.log(listSelection);
};

});