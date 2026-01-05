app.controller('leaveApplicationController', function($scope, $timeout,$http, $filter, $state, adminFactory, authService, cfpLoadingBar, $compile) {
  $scope.leaveStat = 'FA';
  $scope.leave = [];

  $scope.delayPost = false;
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
        console.log(apps[i].emp_code);
        if(apps[i].emp_code != userID){
          $scope.myEmps.push(apps[i]);
        }
      }
      console.log(apps);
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

  $scope.filt = function(userID, status) {
    displayLOA(userID, status);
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

      
    console.log(start, end, ltype);
    userID2 = $scope.userID;
    console.log(userID2);
    console.log(userID2);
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
      // START: to control SL/VL application for not allowing to exceed leave balances - 03-27-2025 bobot
      dateToday = moment().format("YYYY-MM-DD"); 
      // adminFactory.getLeaveCredits(userID2, dateToday).then(function(result4){
      //   console.log('Leave Credits:',result4.data);        
      //   $emp_vl = result4.data.prev_vl;
      //   $emp_sl = result4.data.prev_sl;

      //   console.log('SL Leave Credits:',$emp_sl);
      //   console.log('VL Leave Credits:',$emp_vl);
      //   console.log('# of days:',$scope.noDays);


      //   if (ltype == 'SL' &&  $scope.noDays > $emp_sl)  {          
      //         $scope.noDays = 0;
      //         msg = "You have exceeded your SL credits!";
      //         CallBootBox(msg);
      //         $scope.btnShow=0;
      //         return;
      //   } else if ((ltype == 'VL' || ltype == 'EL') &&  $scope.noDays > $emp_vl) {
      //         $scope.noDays = 0;
      //         msg = "You have exceeded your VL/EL credits!";
      //         CallBootBox(msg);
      //         $scope.btnShow=0;
      //         return;
      //   } 

      // })       
      
      // END: to control SL/VL application for not allowing to exceed leave balances - 03-27-2025 bobot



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
        } else if (ltype == "BDL") {
          colmn = 0;
        } else if (ltype == "BRL") {
          colmn = 0;
        }

        if (ltype == 'VL' && $scope.vlCategory == 'Y') {
          console.log("DAys between " + $daysBtwnTodayAndStrt + " Number of Days: " + $scope.noDays);
          console.log($daysBtwnTodayAndStrt + " X >= " + $scope.noDays + " && " + a + " != " + b + " && " + a + " > " + b);
          //        if(($daysBtwnTodayAndStrt  >= $scope.noDays && a != b && a >= b) || authService.authentication.isAdmin == true){
          if (($daysBtwnTodayAndStrt >= $scope.noDays) || authService.authentication.isAdmin == true) {
            $crr = $scope.noDays;
            $crrDay = $start;
            if ($crr >= 1) {
              adminFactory.getWorkSchedLeave(start, end, userID2).then(function(results) {
                console.log(results);
                schedLenght = results.data.length - 1;
                startDAy = "";
                while ($crrDay.format('dddd') != results.data[schedLenght].day_code) {
                  schedLenght--;
                  startDAy = results.data[schedLenght].day_code;
                }
                x = 0;
                $scope.previousBal = colmn;
                r = colmn;
                var cwsChecksNeeded = []; // Array to store dates that need CWS checking for VL
                
                while (x != $scope.noDays) {
                  isHoliday = $scope.holidays.findIndex(x => x === $crrDay.format('YYYY-MM-DD'));
                  console.log(isHoliday);
                  if (results.data[schedLenght].sched_type == 'RD' || isHoliday >= 0) {
                    dtype = 0;
                    
                    // For VL (Vacation Leave), collect dates that need CWS checking
                    cwsChecksNeeded.push({
                      date: $crrDay.format('YYYY-MM-DD'),
                      index: x
                    });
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
                
                // Process CWS checks for VL (Vacation Leave) after all days are processed
                if (cwsChecksNeeded.length > 0) {
                  console.log('Processing CWS checks for VL:', cwsChecksNeeded.length, 'dates');
                  
                  var cwsPromises = cwsChecksNeeded.map(function(cwsCheck) {
                    return adminFactory.checkCWSForDate(userID2, cwsCheck.date).then(function(cwsResult) {
                      return {
                        date: cwsCheck.date,
                        hasCWS: cwsResult.data.hasCWS,
                        index: cwsCheck.index
                      };
                    });
                  });
                  
                  // Wait for all CWS checks to complete
                  Promise.all(cwsPromises).then(function(cwsResults) {
                    console.log('All VL CWS checks completed:', cwsResults);
                    
                    // Update dayType for dates that have CWS
                    cwsResults.forEach(function(result) {
                      if (result.hasCWS) {
                        console.log('Employee has CWS on', result.date, ', updating VL to whole day');
                        
                        // Find and update the specific day in brkDays array
                        for (var i = 0; i < $scope.brkDays.length; i++) {
                          if ($scope.brkDays[i].thisDate === result.date) {
                            $scope.brkDays[i].dayType = 1; // Set as whole day
                            console.log('Updated VL dayType for', $scope.brkDays[i].thisDate, 'to whole day');
                            break;
                          }
                        }
                      }
                    });
                    
                    // Recalculate totals after all updates
                    totalCOunt($scope.brkDays, $scope.brkDays.length);
                    $scope.$apply(); // Ensure Angular updates the view
                  }).catch(function(error) {
                    console.error('Error processing VL CWS checks:', error);
                    // Continue with original totals if CWS check fails
                    totalCOunt($scope.brkDays, $scope.brkDays.length);
                  });
                } else {
                  // No CWS checks needed, proceed with normal total calculation
                  totalCOunt($scope.brkDays, $scope.brkDays.length);
                }
              })
              $scope.btnShow = 1;
              $scope.isBrkdown = true;
            } else {
              $scope.noDays = 0;
              msg = "Invalid Input Date. Ending date must be after the Starting date";
              CallBootBox(msg);
            }
          } else {

            msg = "Vacation Leave must be applied " + $scope.noDays + " days prior to the intended leave dates";
            CallBootBox(msg);
            $scope.noDays = 0;

          }
        } else if (ltype == 'UL') {
          console.log('UL');

          $crr = $scope.noDays;
          $crrDay = $start;
          if ($crr >= 1) {
            adminFactory.getWorkSchedLeave(start, end, userID2).then(function(results) {
              console.log(results);
              schedLenght = results.data.length - 1;
              startDAy = "";
              while ($crrDay.format('dddd') != results.data[schedLenght].day_code) {
                schedLenght--;
                startDAy = results.data[schedLenght].day_code;
              }
              console.log(schedLenght);
              x = 0;
              while (x != $scope.noDays) {
                isHoliday = $scope.holidays.findIndex(x => x === $crrDay.format('YYYY-MM-DD'));
                console.log(isHoliday);
                if (results.data[schedLenght].sched_type == 'RD' || isHoliday >= 0) {
                  dtype = 0;
                } else {
                  dtype = 1;
                }

                $scope.brkDays.push({
                  dayType: "1",
                  dateHuman: $crrDay.format('MMMM DD, YYYY'),
                  thisDate: $crrDay.format('YYYY-MM-DD'),
                  thisDay: $crrDay.format('dddd'),
                  dayType: dtype,
                  pay: 'N'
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
            })

            $scope.btnShow = 1;
            $scope.isBrkdown = true;
          } else {
            $scope.noDays = 0;
            msg = "Invalid Input Date. Ending date must be after the Starting date";
            CallBootBox(msg);
          }
        } else if(ltype == 'VL' && $scope.vlCategory == 'N'){
          diffDays = countDiffDays(moment().format("YYYY-MM-DD"), moment(end).format("YYYY-MM-DD"));
          if(diffDays <= 1){
            $crr = $scope.noDays;
            $crrDay = $start;
            console.log($crrDay);
            if ($crr >= 1) {
              //adminFactory.getWorkSched($scope.workSched).then(function(results){
              adminFactory.getWorkSchedLeave(start, end, userID2).then(function(results) {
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
                var cwsChecksNeeded = []; // Array to store dates that need CWS checking for unplanned VL
                
                while (x != $scope.noDays) {
                  isHoliday = $scope.holidays.findIndex(x => x === $crrDay.format('YYYY-MM-DD'));
                  console.log(isHoliday);
                  if (results.data[schedLenght].sched_type == 'RD' || isHoliday >= 0) {
                    dtype = 0;
                    
                    // For unplanned VL (Vacation Leave), collect dates that need CWS checking
                    cwsChecksNeeded.push({
                      date: $crrDay.format('YYYY-MM-DD'),
                      index: x
                    });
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
                
                // Process CWS checks for unplanned VL after all days are processed
                if (cwsChecksNeeded.length > 0) {
                  console.log('Processing CWS checks for unplanned VL:', cwsChecksNeeded.length, 'dates');
                  
                  var cwsPromises = cwsChecksNeeded.map(function(cwsCheck) {
                    return adminFactory.checkCWSForDate(userID2, cwsCheck.date).then(function(cwsResult) {
                      return {
                        date: cwsCheck.date,
                        hasCWS: cwsResult.data.hasCWS,
                        index: cwsCheck.index
                      };
                    });
                  });
                  
                  // Wait for all CWS checks to complete
                  Promise.all(cwsPromises).then(function(cwsResults) {
                    console.log('All unplanned VL CWS checks completed:', cwsResults);
                    
                    // Update dayType for dates that have CWS
                    cwsResults.forEach(function(result) {
                      if (result.hasCWS) {
                        console.log('Employee has CWS on', result.date, ', updating unplanned VL to whole day');
                        
                        // Find and update the specific day in brkDays array
                        for (var i = 0; i < $scope.brkDays.length; i++) {
                          if ($scope.brkDays[i].thisDate === result.date) {
                            $scope.brkDays[i].dayType = 1; // Set as whole day
                            console.log('Updated unplanned VL dayType for', $scope.brkDays[i].thisDate, 'to whole day');
                            break;
                          }
                        }
                      }
                    });
                    
                    // Recalculate totals after all updates
                    totalCOunt($scope.brkDays, $scope.brkDays.length);
                    $scope.$apply(); // Ensure Angular updates the view
                  }).catch(function(error) {
                    console.error('Error processing unplanned VL CWS checks:', error);
                    // Continue with original totals if CWS check fails
                    totalCOunt($scope.brkDays, $scope.brkDays.length);
                  });
                } else {
                  // No CWS checks needed, proceed with normal total calculation
                  totalCOunt($scope.brkDays, $scope.brkDays.length);
                }
              })

              $scope.btnShow = 1;
              $scope.isBrkdown = true;
            } else {
              $scope.noDays = 0;
              msg = "Invalid Input Date. Ending date must be after the Starting date";
              CallBootBox(msg);
            }
          }else{
            bootbox.alert("Unplanned vacation leaves should be filed not more than 1 day from the last day of the unplanned vacation leave.");
            $scope.noDays = 0;
          }
        }  else if(ltype == 'PAT'){
          diffDays = countDiffDays(moment(start).format("YYYY-MM-DD"), moment().format("YYYY-MM-DD"));
          console.log(diffDays);
          if(diffDays > -2){
            $crr = $scope.noDays;
            $crrDay = $start;
            if ($crr >= 1) {
              //adminFactory.getWorkSched($scope.workSched).then(function(results){
              adminFactory.getWorkSchedLeave(start, end, userID2).then(function(results) {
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
              })

              $scope.btnShow = 1;
              $scope.isBrkdown = true;
            } else {
              $scope.noDays = 0;
              msg = "Invalid Input Date. Ending date must be after the Starting date";
              CallBootBox(msg);
            }
          }else{
            bootbox.alert("Paternity leave should file on or before the second day of paternity leave.");
            $scope.noDays = 0;
          }
        } else if(ltype == 'BDL'){
          diffDays = countDiffDays(moment(start).format("YYYY-MM-DD"), moment().format("YYYY-MM-DD"));
          console.log(diffDays);
          if(diffDays > 0){
            $crr = $scope.noDays;
            $crrDay = $start;
            if ($crr == 1) {
              adminFactory.getWorkSchedLeave(start, end, userID2).then(function(results) {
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
              })

              $scope.btnShow = 1;
              $scope.isBrkdown = true;
            } else {
              $scope.noDays = 0;
              msg = "Invalid Input Date. Birthday leave is allowed for 1 day only";
              CallBootBox(msg);
            }
          }else{
            bootbox.alert("Birthday leave should file before the day of leave.");
            $scope.noDays = 0;
          }
        } else if(ltype == 'BRL'){
          diffDays = countDiffDays(moment(start).format("YYYY-MM-DD"), moment().format("YYYY-MM-DD"));
          console.log(diffDays);
          if(diffDays >= 0){
            $crr = $scope.noDays;
            $crrDay = $start;
            if ($crr <= 3) {
              adminFactory.getWorkSchedLeave(start, end, userID2).then(function(results) {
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
              })

              $scope.btnShow = 1;
              $scope.isBrkdown = true;
            } else {
              $scope.noDays = 0;
              msg = "Invalid Input Date. Bereavement leave is allowed for max of 3 days only";
              CallBootBox(msg);
            }
          }else{
            bootbox.alert("Bereavement leave should file on or before the day of leave.");
            $scope.noDays = 0;
          }        
        }else {
          $crr = $scope.noDays;
          $crrDay = $start;
          if ($crr >= 1) {
            //adminFactory.getWorkSched($scope.workSched).then(function(results){
            adminFactory.getWorkSchedLeave(start, end, userID2).then(function(results) {
              console.log(results.data);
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
              var cwsChecksNeeded = []; // Array to store dates that need CWS checking
              
              while (x != $scope.noDays) {
                isHoliday = $scope.holidays.findIndex(x => x === $crrDay.format('YYYY-MM-DD'));
                console.log(isHoliday);
                if (results.data[schedLenght].sched_type == 'RD' || isHoliday >= 0) {
                  dtype = 0;
                  
                  // For SL (Sick Leave) and EL (Emergency Leave), collect dates that need CWS checking
                  if (ltype == 'SL' || ltype == 'EL') {
                    cwsChecksNeeded.push({
                      date: $crrDay.format('YYYY-MM-DD'),
                      index: x
                    });
                  }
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
              
              // Process CWS checks for SL (Sick Leave) and EL (Emergency Leave) after all days are processed
              if ((ltype == 'SL' || ltype == 'EL') && cwsChecksNeeded.length > 0) {
                console.log('Processing CWS checks for', ltype, ':', cwsChecksNeeded.length, 'dates');
                
                var cwsPromises = cwsChecksNeeded.map(function(cwsCheck) {
                  return adminFactory.checkCWSForDate(userID2, cwsCheck.date).then(function(cwsResult) {
                    return {
                      date: cwsCheck.date,
                      hasCWS: cwsResult.data.hasCWS,
                      index: cwsCheck.index
                    };
                  });
                });
                
                // Wait for all CWS checks to complete
                Promise.all(cwsPromises).then(function(cwsResults) {
                  console.log('All', ltype, 'CWS checks completed:', cwsResults);
                  
                  // Update dayType for dates that have CWS
                  cwsResults.forEach(function(result) {
                    if (result.hasCWS) {
                      console.log('Employee has CWS on', result.date, ', updating', ltype, 'to whole day');
                      
                      // Find and update the specific day in brkDays array
                      for (var i = 0; i < $scope.brkDays.length; i++) {
                        if ($scope.brkDays[i].thisDate === result.date) {
                          $scope.brkDays[i].dayType = 1; // Set as whole day
                          console.log('Updated', ltype, 'dayType for', $scope.brkDays[i].thisDate, 'to whole day');
                          break;
                        }
                      }
                    }
                  });
                  
                  // Recalculate totals after all updates
                  totalCOunt($scope.brkDays, $scope.brkDays.length);
                  $scope.$apply(); // Ensure Angular updates the view
                }).catch(function(error) {
                  console.error('Error processing', ltype, 'CWS checks:', error);
                  // Continue with original totals if CWS check fails
                  totalCOunt($scope.brkDays, $scope.brkDays.length);
                });
              } else {
                // No CWS checks needed, proceed with normal total calculation
                totalCOunt($scope.brkDays, $scope.brkDays.length);
              }
            })

            $scope.btnShow = 1;
            $scope.isBrkdown = true;
          } else {
            $scope.noDays = 0;
            msg = "Invalid Input Date. Ending date must be after the Starting date";
            CallBootBox(msg);
          }
        }

        if($scope.brkDays){
      
              // Add a timeout of 3 seconds (3000ms)
              $timeout(function() {
                $scope.delayPost = true;
                console.log($scope.delayPost, "reset after timeout");
            },300); // Adjust the timeout duration as needed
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
      $scope.delayPost = false;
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

  displayLeaveType();
  $scope.type = "SL";

  function displayLeaveType() {
    adminFactory.getLeaveType()
      .then(function(results) {
        $scope.leave_types = results.data;
      })
  }

  displayLOA($scope.userID, $scope.search.statusType);

  function displayLOA(userID, status) {
    cfpLoadingBar.start();
    adminFactory.getAppLeave(userID, status)
      .then(function(apps) {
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


    /*$scope.addLeave = function(empcode, empname, cdate, empdiv, type, fdate, tdate, days, reason, deptcode, divcode, status, brkDays, act, prevBal, approver){
      console.log(approver);
      cdate = moment(cdate).format("YYYY-MM-DD");
      fdate = moment(fdate).format("YYYY-MM-DD");
      tdate = moment(tdate).format("YYYY-MM-DD");

      console.log(empcode, empname, cdate, empdiv, type, fdate, tdate, days, reason, deptcode, divcode, status, brkDays, act, approver);
      //verify leave balance here
      adminFactory.getLeaveBalance($scope.userID).then(function(bal){
          
          if(type == "SL"){
            colmn = bal.data[0].s_leave;
          }
          else if(type == "VL" || type == "TL"){
            colmn = bal.data[0].v_leave;
          }
          else if(type == "EL"){
            colmn = bal.data[0].e_leave;
          }
          else if(type == "MOB"){
            colmn = bal.data[0].med_leave;
          }
          else if(type == "MOB"){
            colmn = bal.data[0].ob_gyne_leave;
          }
          else if(type == "VOV"){
            colmn = bal.data[0].vov_leave;
          }
          if(type != "UL"){
          //if(colmn >= days){
            //continue to add leave 
            msg = act + type +" Application for Approval?";
            bootbox.dialog({
            message: msg,
            title: "HRIS+",
            buttons: {
                cancel: {
                label: "Cancel",
                className: "btn btn-primary btn-sm",
                callback: function() {

                  return true;
                }},
                cntn: {
                label: "Continue",
                className: "btn btn-primary btn-sm",
                callback: function() {
                  adminFactory.addLeave(empcode, empname, cdate, empdiv, type, fdate, tdate, days, reason, status, deptcode, divcode, brkDays, approver).then(function(results){
                  console.log(results.data);
                  $response = results.data;
                    bootbox.dialog({
                      message: $response,
                      title: "HRIS+",
                      buttons: {
                          yes: {
                          label: "Okay",
                          className: "btn btn-primary btn-sm",
                          callback: function() {
                            $subject = "HRIS+ LOA: Request for Approval";
                            $link = "http://hris.aspacphils.com.ph/hris-plus-version-2.0/#/approvals/leave-of-absence";
                            adminFactory.sendEmail($subject, empname, approver, reason, $link).success(function(res){
                              console.log(res);
                            }).error(function(){
                              console.log("error");
                            });
                            $state.go('applications-LOA');
                            return true;
                          }
                        }
                      }
                  });
                });
                return true;
                }}}});
        }else{
          msg = act + type +" Application for Approval?";
            bootbox.dialog({
            message: msg,
            title: "HRIS+",
            buttons: {
                cancel: {
                label: "Cancel",
                className: "btn btn-primary btn-sm",
                callback: function() {

                  return true;
                }},
                cntn: {
                label: "Continue",
                className: "btn btn-primary btn-sm",
                callback: function() {
                  adminFactory.addLeave(empcode, empname, cdate, empdiv, type, fdate, tdate, days, reason, status, deptcode, divcode, brkDays, approver).then(function(results){
                  console.log(results.data);
                  $response = results.data;
                    bootbox.dialog({
                      message: $response,
                      title: "HRIS+",
                      buttons: {
                          yes: {
                          label: "Okay",
                          className: "btn btn-primary btn-sm",
                          callback: function() {
                            $subject = "HRIS+ LOA: Request for Approval";
                            $link = "http://hris.aspacphils.com.ph/hris-plus-version-2.0/#/approvals/leave-of-absence";
                            adminFactory.sendEmail($subject, empname, approver, reason, $link).success(function(res){
                              console.log(res);
                            }).error(function(){
                              console.log("error");
                            });
                            $state.go('applications-LOA');
                            return true;
                          }
                        }
                      }
                  });
                });
                return true;
                }}}});
        }
      })
      
    }
  */

  // $scope.addLeave = function(empcode, empname, cdate, empdiv, type, fdate, tdate, days, reason, deptcode, divcode, status, brkDays, act, prevBal, approver) {
  //   console.log(approver);
  //   console.log($scope.leaveEmp);
  //   console.log($scope.myEmps[$scope.leaveEmp]);

  //   if($scope.applyOther){
  //     empcode = $scope.myEmps[$scope.leaveEmp].emp_code;
  //     empname = $scope.myEmps[$scope.leaveEmp].emp_name;
  //     if($scope.position == 'dvh' || $scope.position == 'dh'){
  //       approver = $scope.userID;
  //     }
  //   }
  //   console.log(empcode, empname, cdate, empdiv, type, fdate, tdate, days, reason, deptcode, divcode, status, brkDays, act, approver);
  //   cdate = moment(cdate).format("YYYY-MM-DD");
  //   fdate = moment(fdate).format("YYYY-MM-DD");
  //   tdate = moment(tdate).format("YYYY-MM-DD");

  //   console.log(empcode, empname, cdate, empdiv, type, fdate, tdate, days, reason, deptcode, divcode, status, brkDays, act, approver);
  //   //verify leave balance here
  //   adminFactory.getLeaveBalance($scope.userID).then(function(bal) {

  //     if (type == "SL") {
  //       colmn = bal.data[0].s_leave;
  //     } else if (type == "VL" || type == "TL") {
  //       colmn = bal.data[0].v_leave;
  //     } else if (type == "EL") {
  //       colmn = bal.data[0].e_leave;
  //     } else if (type == "MOB") {
  //       colmn = bal.data[0].med_leave;
  //     } else if (type == "MOB") {
  //       colmn = bal.data[0].ob_gyne_leave;
  //     } else if (type == "VOV") {
  //       colmn = bal.data[0].vov_leave;
  //     }
  //     if (type != "UL") {
  //       msg = act + type + " Application for Approval?";
  //       bootbox.dialog({
  //         message: msg,
  //         title: "HRIS+",
  //         buttons: {
  //           cancel: {
  //             label: "Cancel",
  //             className: "btn btn-primary btn-sm",
  //             callback: function() {

  //               return true;
  //             }
  //           },
  //           cntn: {
  //             label: "Continue",
  //             className: "btn btn-primary btn-sm",
  //             callback: function() {
  //               adminFactory.addLeave(empcode, empname, cdate, empdiv, type, fdate, tdate, days, reason, status, deptcode, divcode, brkDays, approver, $scope.vlCategory).then(function(results) {
  //                 uploadLeaveFiles(parseInt(results.data.leave_id));
  //                 $response = results.data.message;
  //                 bootbox.dialog({
  //                   message: $response,
  //                   title: "HRIS+",
  //                   buttons: {
  //                     yes: {
  //                       label: "Okay",
  //                       className: "btn btn-primary btn-sm",
  //                       callback: function() {
  //                         if (status == "FA") {
  //                           $subject = "HRIS+ LOA: Request for Approval";
  //                           $link = "http://hris.aspacphils.com.ph/hris-plus-version-2.0/#/approvals/leave-of-absence";
  //                           adminFactory.sendEmail($subject, empname, approver, reason, $link).success(function(res) {
  //                             console.log(res);
  //                           }).error(function() {
  //                             console.log("error");
  //                           });
  //                         }
  //                         $state.go('applications-LOA');
  //                         return true;
  //                       }
  //                     }
  //                   }
  //                 });
  //               });
  //               return true;
  //             }
  //           }
  //         }
  //       });
  //     } else {
  //       msg = act + type + " Application for Approval?";
  //       bootbox.dialog({
  //         message: msg,
  //         title: "HRIS+",
  //         buttons: {
  //           cancel: {
  //             label: "Cancel",
  //             className: "btn btn-primary btn-sm",
  //             callback: function() {
  //               return true;
  //             }
  //           },
  //           cntn: {
  //             label: "Continue",
  //             className: "btn btn-primary btn-sm",
  //             callback: function() {
  //               adminFactory.addLeave(empcode, empname, cdate, empdiv, type, fdate, tdate, days, reason, status, deptcode, divcode, brkDays, approver, $scope.vlCategory).then(function(results) {
  //                 console.log(results.data);
  //                 uploadLeaveFiles(parseInt(results.data.leave_id));
  //                 $response = results.data.message;
  //                 bootbox.dialog({
  //                   message: $response,
  //                   title: "HRIS+",
  //                   buttons: {
  //                     yes: {
  //                       label: "Okay",
  //                       className: "btn btn-primary btn-sm",
  //                       callback: function() {
  //                         if (status == "FA") {
  //                           $subject = "HRIS+ LOA: Request for Approval";
  //                           $link = "http://hris.aspacphils.com.ph/hris-plus-version-2.0/#/approvals/leave-of-absence";
  //                           adminFactory.sendEmail($subject, empname, approver, reason, $link).success(function(res) {
  //                             console.log(res);
  //                           }).error(function() {
  //                             console.log("error");
  //                           });
  //                         }
  //                         $state.go('applications-LOA');
  //                         return true;
  //                       }
  //                     }
  //                   }
  //                 });
  //               });
  //               return true;
  //             }
  //           }
  //         }
  //       });
  //     }
  //   })
  // }

    $scope.addLeave = function(empcode, empname, cdate, empdiv, type, fdate, tdate, days, reason, deptcode, divcode, status, brkDays, act, prevBal, approver) {
    console.log(approver);
    console.log($scope.leaveEmp);
    console.log($scope.myEmps[$scope.leaveEmp]);
    console.log(days);

     

    if($scope.applyOther){
      empcode = $scope.myEmps[$scope.leaveEmp].emp_code;
      empname = $scope.myEmps[$scope.leaveEmp].emp_name;
      if($scope.position == 'dvh' || $scope.position == 'dh'){
        approver = $scope.userID;
      }
    }
    console.log(empcode, empname, cdate, empdiv, type, fdate, tdate, days, reason, deptcode, divcode, status, brkDays, act, approver);
    cdate = moment(cdate).format("YYYY-MM-DD");
    fdate = moment(fdate).format("YYYY-MM-DD");
    tdate = moment(tdate).format("YYYY-MM-DD");

    console.log(empcode, empname, cdate, empdiv, type, fdate, tdate, days, reason, deptcode, divcode, status, brkDays, act, approver);
    

     // START: to control SL/VL application for not allowing to exceed leave balances - 03-27-2025 bobot
      dateToday = moment().format("YYYY-MM-DD"); 
      adminFactory.getLeaveCredits($scope.userID, dateToday).then(function(result4){
        console.log('Leave Credits:',result4.data);        
        $emp_vl = result4.data.prev_vl;
        $emp_sl = result4.data.prev_sl;

        console.log('SL Leave Credits:',$emp_sl);
        console.log('VL Leave Credits:',$emp_vl);
        console.log('# of days:',$scope.noDays);


        if (type == 'SL' &&  days > $emp_sl)  {          
              $scope.noDays = 0;
              msg = "You have exceeded your SL credits!";
              CallBootBox(msg);
              $scope.btnShow=0;
              $scope.removeBrkDown()
              return;
        } else if ((type == 'VL' || type == 'EL') &&  $scope.noDays > $emp_vl) {
              $scope.noDays = 0;
              msg = "You have exceeded your VL/EL credits!";
              CallBootBox(msg);
              $scope.btnShow=0;
              $scope.removeBrkDown();
              return;
        } else{
           //verify leave balance here 
    
    adminFactory.getLeaveBalance($scope.userID).then(function(bal) {

      if (type == "SL") {
        colmn = bal.data[0].s_leave;
      } else if (type == "VL" || type == "TL") {
        colmn = bal.data[0].v_leave;
      } else if (type == "EL") {
        colmn = bal.data[0].e_leave;
      } else if (type == "MOB") {
        colmn = bal.data[0].med_leave;
      } else if (type == "MOB") {
        colmn = bal.data[0].ob_gyne_leave;
      } else if (type == "VOV") {
        colmn = bal.data[0].vov_leave;
      }
      if (type != "UL") {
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
                adminFactory.addLeave(empcode, empname, cdate, empdiv, type, fdate, tdate, days, reason, status, deptcode, divcode, brkDays, approver, $scope.vlCategory).then(function(results) {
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
                            $subject = "HRIS+ LOA: Request for Approval";
                            $link = "http://hris.aspacphils.com.ph/hris-plus-version-2.0/#/approvals/leave-of-absence";
                            adminFactory.sendEmail($subject, empname, approver, reason, $link).success(function(res) {
                              console.log(res);
                            }).error(function() {
                              console.log("error");
                            });
                          }
                          $state.go('applications-LOA');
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
      } else {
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
                adminFactory.addLeave(empcode, empname, cdate, empdiv, type, fdate, tdate, days, reason, status, deptcode, divcode, brkDays, approver, $scope.vlCategory).then(function(results) {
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
                            $subject = "HRIS+ LOA: Request for Approval";
                            $link = "http://hris.aspacphils.com.ph/hris-plus-version-2.0/#/approvals/leave-of-absence";
                            adminFactory.sendEmail($subject, empname, approver, reason, $link).success(function(res) {
                              console.log(res);
                            }).error(function() {
                              console.log("error");
                            });
                          }
                          $state.go('applications-LOA');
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
      }
    })
        }

      })       
      
      // END: to control SL/VL application for not allowing to exceed leave balances - 03-27-2025 bobot

   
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

    /*$scope.dispApproval = function(leaveID, status, refno){
      adminFactory.getLeaveApplicationDetails(leaveID).then(function(results){
        $scope.leave_det = results.data[0];
        status = $scope.leave_det.lv_status;
        hdrID = $scope.leave_det.lv_id;

        if(status == 'X'){
          status = 'APPROVED';
        }else if(status == 'FA'){
          status = 'FOR-APPROVAL';
        }else if(status == 'D'){
          status = 'DISAPPROVED';
        }else if(status == 'A'){
          status = 'ACTIVE';
        }else{
          status = 'CANCELLED';
        }
        console.log($scope.leave_det);

        adminFactory.getEmployeeList($scope.leave_det.lv_emp_code).then(function(results){
          $scope.emp = results.data[0].emp_fname + " " + results.data[0].emp_lname;

          adminFactory.getEmpRecord($scope.leave_det.lv_emp_code).then(function(results){
            $scope.emp_division = results.data[0].div_des;

            adminFactory.getLeaveDaysBrkdwn(hdrID).then(function(results){
              $scope.leaveDaysBrkdwn = results.data;
              brkLnght = $scope.leaveDaysBrkdwn.length - 1;
              $scope.lvBrkdwn = "";
              while(brkLnght >= 0){
                if($scope.leaveDaysBrkdwn[brkLnght].lv_day == 'Saturday' || $scope.leaveDaysBrkdwn[brkLnght].lv_day == 'Sunday'){
                  labelColor = "text-success";
                }
                else{
                  labelColor = "text-primary"; 
                }
                if($scope.leaveDaysBrkdwn[brkLnght].lv_count == 1){
                  lvCount = "Whole Day";
                }
                else if($scope.leaveDaysBrkdwn[brkLnght].lv_count == 0.5){
                  lvCount = "Half Day";
                }
                else{
                  lvCount = "Not Applicable";
                }

                if($scope.leaveDaysBrkdwn[brkLnght].lv_status == 'X'){
                  $stat = "Approved";
                }else if($scope.leaveDaysBrkdwn[brkLnght].lv_status == 'D'){
                  $stat = "Disapproved";
                }else if($scope.leaveDaysBrkdwn[brkLnght].lv_status == 'C'){
                  $stat = "Cancelled";
                }else{
                  $stat = "For Approval";
                }

                $scope.lvBrkdwn = "<tr><td>" + $scope.leaveDaysBrkdwn[brkLnght].lv_date + "</td><td><span class='" + labelColor + "'>" + $scope.leaveDaysBrkdwn[brkLnght].lv_day + " </span></td><td>" + lvCount + "</td><td>" + $scope.leaveDaysBrkdwn[brkLnght].lv_pay + "</td><td>" +  $stat + "</td></tr>" + $scope.lvBrkdwn;

                brkLnght--;
              }
              console.log($scope.lvBrkdwn);

          if(status == "ACTIVE"){
            bootbox.dialog({
                  message: '<fieldset><div align="center"><h5><strong>Leave of Absence Application</strong></h5></div>' +
                      '<div class="col-xs-4 col-sm-2 col-md-2">ID<input type="text" class="form-control input-sm" value='+ $scope.leave_det.lv_emp_code +' readonly/> </div>'+
                      '<div class="col-xs-4 col-sm-2 col-md-4">Name<input type="text" class="form-control input-sm" value="' + $scope.emp + '" readonly/> </div>'+
                      '<div class="col-xs-4 col-sm-2 col-md-6">Date<input type="text" class="form-control input-sm" value="'+ $scope.leave_det.lv_crt_date + '" readonly/> </div>' +
                      '<div class="col-xs-4 col-sm-2 col-md-6">Division<input type="text" class="form-control input-sm" value="'+ $scope.emp_division +'"readonly/> </div>' +
                      '<div class="col-xs-4 col-sm-2 col-md-6">Status<input type="text" class="form-control input-sm" value='+ status +' readonly/> </div>'+
                      '<div class="col-xs-4 col-sm-2 col-md-6">Leave Type<input type="text" class="form-control input-sm" id="type" value="'+ $scope.leave_det.lv_type + '" readonly/> </div>' +
                      '<div class="col-xs-4 col-sm-2 col-md-12"></div><div class="col-xs-12 col-sm-12 col-md-5">Date From<input type="text" class="form-control input-sm" id="dateFrom" value="' + $scope.leave_det.lv_fdate + '" readonly></div>'+
                      '<div class="col-xs-12 col-sm-12 col-md-5">Date To<input type="text" class="form-control input-sm" id="dateTo" value="' + $scope.leave_det.lv_tdate + '" readonly></div><div class="col-xs-12 col-sm-12 col-md-2">Days<input type="text" class="form-control input-sm" id="days" value="' + $scope.leave_det.lv_days +'" placeholder="00.00" readonly/></div></div>' +
                      '<div class="col-xs-12 col-sm-12 col-md-12">Reason/s<textarea class="form-control input-sm" rows="2" id="reason">'+ $scope.leave_det.lv_reason +'</textarea></div>' +
                      '<div class="col-xs-12 col-sm-12 col-md-12"><h4>Leave Days Breakdown</h4><div style="width: 100%; height: 20%; overflow-y: scroll;"><table class="table table-striped table-hover">' +
                      '<thead><th>Date</th><th>Day</th><th>Leave Type </th><th>With Pay </th></thead>' + $scope.lvBrkdwn +'</table></div></div>' +
                      '</fieldset>',


                  title: "HRIS+",
                  buttons: {
                      submit: {
                      label: "Submit for Approval",
                      className: "btn btn-primary",
                      callback: function() {
                          var dateFrom = $('#dateFrom').val();
                          var dateTo = $('#dateTo').val();
                          var days = $('#days').val();
                          var reason = $('#reason').val();
                          var type = $('#type').val();
                          var status = "FA";
                          //check date today and number of leave days to the starting leave
                          $start = moment(dateFrom);
                          $today = moment();
                          $daysBtwnTodayAndStrt = $start.diff($today, 'days') + 1;
                          if(type == 'VL'){
                            if($daysBtwnTodayAndStrt >= days){
                              console.log("able to submit");
                              adminFactory.updateLeave($scope.leave_det.lv_id, dateFrom, dateTo, days, status, reason).then(function(results){
                              console.log(results);
                              })
                              displayLOA($scope.userID);
                              message = "You have successfuly submitted your leave application! ";
                              CallBootBox(message);
                            }else{
                              console.log("disable to submit");
                              displayLOA($scope.userID);
                              message = "Unable to submit your Vacation Leave Application<br/>Submitting VL application must be prior to the number of days before the starting leave date<br/>Your application must be cancel and create a new VL Application";
                              CallBootBox(message);
                            }
                          }else{
                            adminFactory.updateLeave($scope.leave_det.lv_id, dateFrom, dateTo, days, status, reason).then(function(results){
                            console.log(results);
                            })
                            displayLOA($scope.userID);
                            message = "You have successfuly submitted your leave application! ";
                            CallBootBox(message);
                          }
                          return true;
                      }
                    },
                    cancel: {
                      label: "Cancel Application",
                      className: "btn btn-primary",
                      callback: function() {
                          var dateFrom = $('#dateFrom').val();
                          var dateTo = $('#dateTo').val();
                          var days = $('#days').val();
                          var reason = $('#reason').val();
                          var status = "C";
                          adminFactory.updateLeave($scope.leave_det.lv_id, dateFrom, dateTo, days, status, reason).then(function(results){
                            console.log(results);
                          })
                          displayLOA($scope.userID);
                          message = "You have successfuly cancel your leave application! ";
                          CallBootBox(message);
                          return true;
                      }
                    }

                  }
            });
          }else if(status == 'APPROVED'){
            adminFactory.getLOAseries(refno).then(function(results2){
              console.log(refno);
              $scope.appBy = results2.data[0]['loa_approved_by'];
              $scope.appDate = results2.data[0]['loa_approved_date'];
              $scope.appDept = results2.data[0]['loa_approved_dept'];
              console.log($scope.appBy);


            bootbox.dialog({
                  message: '<fieldset><div align="center"><h5><strong>Leave of Absence Application</strong></h5></div>' +
                      '<div class="col-xs-4 col-sm-2 col-md-2">ID<input type="text" class="form-control input-sm" value='+ $scope.leave_det.lv_emp_code +' readonly/> </div>'+
                      '<div class="col-xs-4 col-sm-2 col-md-4">Name<input type="text" class="form-control input-sm" value="' + $scope.emp + '" readonly/> </div>'+
                      '<div class="col-xs-4 col-sm-2 col-md-6">Date<input type="text" class="form-control input-sm" value="'+ $scope.leave_det.lv_crt_date + '" readonly/> </div>' +
                      '<div class="col-xs-4 col-sm-2 col-md-6">Division<input type="text" class="form-control input-sm" value="'+ $scope.emp_division +'"readonly/> </div>' +
                      '<div class="col-xs-4 col-sm-2 col-md-6">Status<input type="text" class="form-control input-sm" value='+ status +' readonly/> </div>'+
                      '<div class="col-xs-4 col-sm-2 col-md-6">Leave Type<input type="text" class="form-control input-sm" value="'+ $scope.leave_det.lv_type + '" readonly/> </div>' +
                      '<div class="col-xs-4 col-sm-2 col-md-12"></div><div class="col-xs-12 col-sm-12 col-md-5">Date From<input type="text" class="form-control input-sm" id="dateFrom" value="' + $scope.leave_det.lv_fdate + '" readonly></div>'+
                      '<div class="col-xs-12 col-sm-12 col-md-5">Date To<input type="text" class="form-control input-sm" id="dateTo" value="' + $scope.leave_det.lv_tdate + '" readonly></div><div class="col-xs-12 col-sm-12 col-md-2">Days<input type="text" class="form-control input-sm" id="days" value="' + $scope.leave_det.lv_days +'" readonly/></div></div>' +
                      '<div class="col-xs-12 col-sm-12 col-md-12">Reason/s<textarea class="form-control input-sm" rows="2" id="reason" readonly>'+ $scope.leave_det.lv_reason +'</textarea></div>' +
                      '<div class="col-xs-12 col-sm-12 col-md-12">Remarks/s<textarea class="form-control input-sm" rows="2" readonly>' + $scope.leave_det.lv_remarks + '</textarea></div>' +
                      '<div class="col-xs-12 col-sm-12 col-md-12"><h4>Leave Days Breakdown</h4><div style="width: 100%; height: 20%; overflow-y: scroll;"><table class="table table-striped table-hover">' +
                      '<thead><th>Date</th><th>Day</th><th>Leave Type </th><th>With Pay </th></thead>' + $scope.lvBrkdwn +'</table></div></div>' +
                      '<div class="col-xs-12 col-sm-12 col-md-12"><br/>Approved by: ' + $scope.appBy + '<br/> Date Approved: ' + $scope.appDate + '</div>' +
                      '</fieldset>',
                  title: "HRIS+",
                  buttons: {
                      print: {
                      label: "Print",
                      className: "btn btn-primary",
                      callback: function() {
                          newWin= window.open("");
                          newWin.document.write("<html><head><style>table, th, td {border: 1px solid black; border-collapse: collapse; }</style>" +
                            "</head><body><div><div align='center'><h3><strong>LEAVE OF ABSENCE</strong></h3>" + 
                            "</div><div align='right'>Date applied: " + $scope.leave_det.lv_crt_date + "</div>Employee ID: &nbsp &nbsp &nbsp" + $scope.userID + "<br/>Employee name: &nbsp"+ 
                            $scope.userName +" <br/> Division: &nbsp &nbsp &nbsp &nbsp &nbsp &nbsp &nbsp" + $scope.emp_division + "<br/>Leave Type: &nbsp &nbsp &nbsp &nbsp " + $scope.leave_det.lv_type +
                            " <br/>Number of days: &nbsp" + $scope.leave_det.lv_days + "<br/>From <u>" + $scope.leave_det.lv_fdate +"</u> to <u>" + $scope.leave_det.lv_tdate + "</u><br/><br/>" + 
                            "<div align='right'>Reference Number: <u>" + refno + "</u></div><table width='100%'><thead bgcolor='#E4E4E4'><th>Date</th><th>Day</th><th>Leave Type</th><th>With Pay</th><th>Status</th></strong></thead>" + $scope.lvBrkdwn + "</table><br/" + 
                            "<br/>Reason: &nbsp " + $scope.leave_det.lv_reason + "<br/> <br/>Remarks: " + $scope.leave_det.lv_remarks + "<br/><br/><br/>" + 
                            "<hr/>Approved by: <br/><br/><br/>" + $scope.appBy + "<br/>" + $scope.appDept + "<br/> Date Approved:" + $scope.appDate + "</body></html>");
                          newWin.print();
                          newWin.close();
                          return true;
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
          }
          else{
            bootbox.dialog({
                  message: '<fieldset><div align="center"><h5><strong>Leave of Absence Application</strong></h5></div>' +
                      '<div class="col-xs-4 col-sm-2 col-md-2">ID<input type="text" class="form-control input-sm" value='+ $scope.leave_det.lv_emp_code +' readonly/> </div>'+
                      '<div class="col-xs-4 col-sm-2 col-md-4">Name<input type="text" class="form-control input-sm" value="' + $scope.emp + '" readonly/> </div>'+
                      '<div class="col-xs-4 col-sm-2 col-md-6">Date<input type="text" class="form-control input-sm" value="'+ $scope.leave_det.lv_crt_date + '" readonly/> </div>' +
                      '<div class="col-xs-4 col-sm-2 col-md-6">Division<input type="text" class="form-control input-sm" value="'+ $scope.emp_division +'"readonly/> </div>' +
                      '<div class="col-xs-4 col-sm-2 col-md-6">Status<input type="text" class="form-control input-sm" value='+ status +' readonly/> </div>'+
                      '<div class="col-xs-4 col-sm-2 col-md-6">Leave Type<input type="text" class="form-control input-sm" value="'+ $scope.leave_det.lv_type + '" readonly/> </div>' +
                      '<div class="col-xs-4 col-sm-2 col-md-12"></div><div class="col-xs-12 col-sm-12 col-md-5">Date From<input type="text" class="form-control input-sm" id="dateFrom" value="' + $scope.leave_det.lv_fdate + '" readonly></div>'+
                      '<div class="col-xs-12 col-sm-12 col-md-5">Date To<input type="text" class="form-control input-sm" id="dateTo" value="' + $scope.leave_det.lv_tdate + '" readonly></div><div class="col-xs-12 col-sm-12 col-md-2">Days<input type="text" class="form-control input-sm" id="days" value="' + $scope.leave_det.lv_days +'" readonly/></div></div>' +
                      '<div class="col-xs-12 col-sm-12 col-md-12">Reason/s<textarea class="form-control input-sm" rows="2" id="reason" readonly>'+ $scope.leave_det.lv_reason +'</textarea></div>' +
                      '<div class="col-xs-12 col-sm-12 col-md-12">Remarks/s<textarea class="form-control input-sm" rows="2" readonly>' + $scope.leave_det.lv_remarks + '</textarea></div>' +
                      '<div class="col-xs-12 col-sm-12 col-md-12"><h4>Leave Days Breakdown</h4><div style="width: 100%; height: 20%; overflow-y: scroll;"><table class="table table-striped table-hover">' +
                      '<thead><th>Date</th><th>Day</th><th>Leave Type </th><th>With Pay </th></thead>' + $scope.lvBrkdwn +'</table></div></div>' +
                      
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
  }*/
  $scope.dispApproval = function(leaveID, status, refno) {
    adminFactory.getLeaveApplicationDetails(leaveID).then(function(result) {
      $scope.leave_det = result.data[0];
      $scope.leave_det.lv_status = $scope.statusDesc($scope.leave_det.lv_status);

      adminFactory.getEmpRecord($scope.leave_det.lv_emp_code).then(function(result2) {
        $scope.leave_det.emp_division = result2.data[0].div_des;

        adminFactory.getLeaveDaysBrkdwn(leaveID).then(function(result3) {
          $scope.leaveDaysBrkdwn = result3.data;

          adminFactory.getLeaveAttachments(leaveID).then(function(result4) {
            $scope.attachments = result4.data;

            template = "";
            $scope.loaSeries = [];
            if ($scope.leave_det.lv_status == "APPROVED") {
              adminFactory.getLOAseries($scope.leave_det.lv_ref_no_b).then(function(result5) {
                $scope.loaSeries = result5.data[0];
              })
            }
            template = `
              <div class="container-fluid">
                <div align="center">
                  <h5><strong>Leave of Absence Application</strong></h5>
                </div>
                <div class="row">
                  <div class="col-xs-12 col-md-3">
                    ID<input type="text" class="form-control input-sm" ng-model="leave_det.lv_emp_code" readonly/>
                  </div>
                  <div class="col-xs-12 col-md-6">
                    Name<input type="text" class="form-control input-sm" ng-model="leave_det.lv_emp_name" readonly/>
                  </div>
                  <div class="col-xs-12 col-md-3">
                    Date<input type="text" class="form-control input-sm" ng-model="leave_det.lv_crt_date" readonly/>
                  </div>
                </div>
                <div class="row">
                  <div class="col-xs-12 col-md-4">
                    Division<input type="text" class="form-control input-sm" ng-model="leave_det.emp_division" readonly/>
                  </div>
                  <div class="col-xs-12 col-md-4">
                    Status<input type="text" class="form-control input-sm" ng-model="leave_det.lv_status" readonly/>
                  </div>
                  <div class="col-xs-12 col-md-4">
                    Leave Type<input type="text" class="form-control input-sm" ng-model="leave_det.lv_type" readonly/>
                  </div>
                </div>
                <div class="row">
                  <div class="col-xs-12 col-md-5">
                    Date From<input type="text" class="form-control input-sm" ng-model="leave_det.lv_fdate" readonly/>
                  </div>
                  <div class="col-xs-12 col-md-5">
                    Date To<input type="text" class="form-control input-sm" ng-model="leave_det.lv_tdate" readonly/>
                  </div>
                  <div class="col-xs-12 col-md-2">
                    Days<input type="text" class="form-control input-sm" ng-model="leave_det.lv_days" readonly/>
                  </div>
                </div>
                <div class="row">
                  <div class="col-md-12">
                  Reason:
                    <textarea class="form-control input-sm" ng-model="leave_det.lv_reason" readonly></textarea>
                  </div>
                </div>
                <div class="row">
                  <div class="col-md-12">
                  Remarks:
                    <textarea class="form-control input-sm" ng-model="leave_det.lv_remarks" readonly></textarea>
                  </div>
                </div>
                <div class="row">
                  <div class="col-md-12">
                    <h4>Leave Days Breakdown</h4>
                    <table class="table">
                      <thead>
                        <th>Date</th>
                        <th>Day</th>
                        <th>Leave Type</th>
                        <th>With Pay</th>
                      </thead>
                      <tr ng-repeat="brk in leaveDaysBrkdwn">
                        <td>{{ brk.lv_date }}</td>
                        <td>{{ brk.lv_day }}</td>
                        <td>
                          <p ng-if="brk.lv_count == 1">Whole Day</p>
                          <p ng-if="brk.lv_count == .5">Half Day</p>
                          <p ng-if="brk.lv_count == 0">Not Applicable</p>
                        </td>
                        <td>{{ brk.lv_pay }}</td>
                      </tr>
                    </table>
                  </div>
                </div>
                <div class="row" ng-if="attachments.length != 0">
                  <div class="col-md-12">
                    <h4>Attachments</h4>
                    <x ng-repeat="att in attachments" style="font-size: 12px;">
                      <a target="_blank" href="contents/files/leave-files/{{leave_det.lv_emp_code}}/{{att.file_name}}">{{att.file_name}}</a><br/>
                    </x>
                  </div>
                </div>
                <div class="row" ng-if="leave_det.lv_status == 'X'">
                  <div class="col-md-12">
                    Approved by: {{ loaSeries.loa_approved_by}}  -  {{ loaSeries.loa_approved_date }}
                  </div>
                </div>
              </div>
            `;
            template = angular.element(template);
            linkFn = $compile(template);
            html = linkFn($scope);
            if ($scope.leave_det.lv_status == 'ACTIVE' || $scope.leave_det.lv_status == 'FOR-APPROVAL') {
              bootbox.dialog({
                message: html,
                buttons: {
                  // submit: {
                  //   label: "Submit for Approval",
                  //   className: "btn btn-primary",
                  //   callback: function() {
                  //     start = moment($scope.leave_det.lv_fdate);
                  //     today = moment();
                  //     daysBtwnTodayAndStrt = start.diff(today, 'days') + 1;
                  //     if ($scope.leave_det.lv_type == "VL") {
                  //       if (daysBtwnTodayAndStrt >= parseFloat($scope.leave_det.lv_days)) {
                  //         adminFactory.updateLeave($scope.leave_det.lv_id, $scope.leave_det.lv_fdate, $scope.leave_det.lv_tdate, $scope.leave_det.lv_days, "FA", $scope.leave_det.lv_reason).then(function(results) {
                  //           /*$subject = "HRIS+ LOA: Request for Approval";
                  //           $link = "http://hris.aspacphils.com.ph/hris-plus-version-2.0/#/approvals/leave-of-absence";
                  //           adminFactory.sendEmail($subject, $scope.leave_det.lv_emp_name, $scope.leave_det.approver, $scope.leave_det.lv_reason, $link).success(function(res){
                  //             console.log(res);
                  //           }).error(function(){
                  //             console.log("error");
                  //           });*/
                  //           displayLOA($scope.userID);
                  //           message = "You have successfuly submitted your leave application! ";
                  //           CallBootBox(message);
                  //         })
                  //       } else {
                  //         displayLOA($scope.userID);
                  //         message = "Unable to submit your Vacation Leave Application<br/>Submitting VL application must be prior to the number of days before the starting leave date<br/>Your application must be cancel and create a new VL Application";
                  //         CallBootBox(message);
                  //       }
                  //     } else {
                  //       adminFactory.updateLeave($scope.leave_det.lv_id, $scope.leave_det.lv_fdate, $scope.leave_det.lv_tdate, $scope.leave_det.lv_days, "FA", $scope.leave_det.lv_reason).then(function(results) {
                  //         /*$subject = "HRIS+ LOA: Request for Approval";
                  //         $link = "http://hris.aspacphils.com.ph/hris-plus-version-2.0/#/approvals/leave-of-absence";
                  //         adminFactory.sendEmail($subject, $scope.leave_det.lv_emp_name, $scope.leave_det.approver, $scope.leave_det.lv_reason, $link).success(function(res){
                  //           console.log(res);
                  //         }).error(function(){
                  //           console.log("error");
                  //         });*/
                  //         displayLOA($scope.userID);
                  //         message = "You have successfuly submitted your leave application! ";
                  //         CallBootBox(message);
                  //       })
                  //     }
                  //     return true;
                  //   }
                  // },
                  cancel: {
                    label: "Cancel",
                    className: "btn btn-primary",
                    callback: function() {
                      console.log('test');
                      adminFactory.updateLeave($scope.leave_det.lv_id, $scope.leave_det.lv_fdate, $scope.leave_det.lv_tdate, $scope.leave_det.lv_days, "C", $scope.leave_det.lv_reason).then(function(results) {
                        displayLOA($scope.userID, status);
                        message = "You have cancelled your leave application! ";
                        CallBootBox(message);
                      });
                      displayLOA($scope.userID, status);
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
            } else if ($scope.leave_det.lv_status == 'APPROVED') {
              bootbox.dialog({
                message: html,
                buttons: {
                  submit: {
                    label: "Print",
                    className: "btn btn-primary",
                    callback: function() {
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
                        } else if ($scope.leaveDaysBrkdwn[brkLnght].lv_status == 'C') {
                          $stat = "Cancelled";
                        } else {
                          $stat = "For Approval";
                        }

                        $scope.lvBrkdwn = "<tr><td>" + $scope.leaveDaysBrkdwn[brkLnght].lv_date + "</td><td><span class='" + labelColor + "'>" + $scope.leaveDaysBrkdwn[brkLnght].lv_day + " </span></td><td>" + lvCount + "</td><td>" + $scope.leaveDaysBrkdwn[brkLnght].lv_pay + "</td><td>" + $stat + "</td></tr>" + $scope.lvBrkdwn;

                        brkLnght--;
                      }
                      newWin = window.open("");
                      newWin.document.write("<html><head><style>table, th, td {border: 1px solid black; border-collapse: collapse; }</style>" +
                        "</head><body><div><div align='center'><h3><strong>LEAVE OF ABSENCE</strong></h3>" +
                        "</div><div align='right'>Date applied: " + $scope.leave_det.lv_crt_date + "</div>Employee ID: &nbsp &nbsp &nbsp" + $scope.userID + "<br/>Employee name: &nbsp" +
                        $scope.userName + " <br/> Division: &nbsp &nbsp &nbsp &nbsp &nbsp &nbsp &nbsp" + $scope.leave_det.emp_division + "<br/>Leave Type: &nbsp &nbsp &nbsp &nbsp " + $scope.leave_det.lv_type +
                        " <br/>Number of days: &nbsp" + $scope.leave_det.lv_days + "<br/>From <u>" + $scope.leave_det.lv_fdate + "</u> to <u>" + $scope.leave_det.lv_tdate + "</u><br/><br/>" +
                        "<div align='right'>Reference Number: <u>" + refno + "</u></div><table width='100%'><thead bgcolor='#E4E4E4'><th>Date</th><th>Day</th><th>Leave Type</th><th>With Pay</th><th>Status</th></strong></thead>" + $scope.lvBrkdwn + "</table><br/" +
                        "<br/>Reason: &nbsp " + $scope.leave_det.lv_reason + "<br/> <br/>Remarks: " + $scope.leave_det.lv_remarks + "<br/><br/><br/>" +
                        "<hr/>Approved by: <br/><br/><br/>" + $scope.loaSeries.loa_approved_by + "<br/>" + $scope.loaSeries.loa_approved_dept + "<br/> Date Approved:" + $scope.loaSeries.loa_approved_date + "</body></html>");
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


app.controller('leaveApprovalController', function($scope,$timeout, $state, $compile, adminFactory, authService, cfpLoadingBar) {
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
    adminFactory.getLeaveApplicationDetails(appid).then(function(results) {
      $scope.leave_det = results.data[0];
      reason = $scope.leave_det.lv_reason;
      approve(appid, "", "", "C", "", "", $scope.userID, $scope.userName, $scope.myDept, "", reason);
    })
  }

  $scope.sort = function(keyname) {
    $scope.sortKey = keyname; //set the sortKey to the param passed
    $scope.reverse = !$scope.reverse; //if true make it false and vice versa
  }

  function displayApprovals(rtable, rno, userID) {
    cfpLoadingBar.start();
    adminFactory.getLeaveApprovals(rtable, rno, userID).then(function(results) {
      $scope.leave_approvals = results.data;
      cfpLoadingBar.complete();
    })
  }

  function approve(leaveID, leaveDays, leaveType, status, remarks, userID, userName, dept, rqstrID, det, reason, leaveDetails) {
    console.log(leaveID, leaveDays, leaveType, status, remarks, userID, userName, dept, rqstrID, det, reason, leaveDetails);

    if (status == 'X') {
      names = `LOA Applicant: <strong>` + leaveDetails.lv_emp_name + `</strong><br/>
                LOA Date: <strong>` + leaveDetails.lv_fdate + ` ` + leaveDetails.lv_fdate + `</strong><br/>
                LOA Type: <strong>` + leaveDetails.leave_description + `</strong><br/>
                LOA Reason: <strong>` + leaveDetails.lv_reason + `</strong><br/>`;

      if (leaveType == 'VL') {
        if(leaveDetails.is_planned == "N"){
          console.log($scope.today, leaveDetails.lv_tdate, 2);
          console.log(countDurationDay($scope.today, leaveDetails.lv_tdate, 2));
          if(countDurationDay($scope.today, leaveDetails.lv_tdate, 2)){
            adminFactory.leaveBlock(leaveID, names, remarks, userID, userName, leaveType + 'U').then(function(results) {
              var tplCrop = `<fieldset>
                          <div>
                            <h4><strong>HRIS+ LOA Submission has been blocked!</strong></h4>
                            <div>
                              ` + names + `
                            </div>
                            <br/>
                            The LOA approval by <strong>` + authService.authentication.userFName + ` ` + authService.authentication.userLName + `</strong> 
                            for the above item/s has not been performed within 2 days from the last day of the unplanned vacation leave. Hence, its submission has been blocked. To unblock the submission, 
                            send a request memo to your Department Head with an explanation why the approval of the above unplanned vacation leave was not performed within 2 days from the last day of the unplanned vacation leave applied for. <br/>
                          <div>
                        </fieldset>`;
              var template = angular.element(tplCrop);
                var linkFn = $compile(template);
                var html = linkFn($scope);

                bootbox.dialog({
                  message: html
                });
            })
          }else{
            adminFactory.approveApplication(leaveID, leaveDays, leaveType, status, remarks, userID, userName, dept, rqstrID, det, reason).then(function(results) {
              console.log(results);
              bootbox.alert(results.data);
              displayApprovals($scope.rtable, $scope.rno, $scope.userID);
            });
          }
        }else{
          if (countDurationDay($scope.today, leaveDetails.lv_fdate, 1)) {
            adminFactory.leaveBlock(leaveID, names, remarks, userID, userName, leaveType).then(function(results) {
              var tplCrop = `<fieldset>
                              <div>
                                <h4><strong>HRIS+ LOA Submission has been blocked!</strong></h4>
                                <div>
                                  ` + names + `
                                </div>
                                <br/>
                                The LOA approval by <strong>` + authService.authentication.userFName + ` ` + authService.authentication.userLName + `</strong> 
                                for the above item/s has not been performed before the first day of vacation and submission has been blocked. To unblock the submission, 
                                send a request memo to your Department Head with an explanation why the approval of the above LOA was not performed before the first day of the vacation applied for. <br/>
                              <div>
                            </fieldset>`;

              var template = angular.element(tplCrop);
              var linkFn = $compile(template);
              var html = linkFn($scope);

              bootbox.dialog({
                message: html
              });
            })
          } else {
            adminFactory.approveApplication(leaveID, leaveDays, leaveType, status, remarks, userID, userName, dept, rqstrID, det, reason).then(function(results) {
              console.log(results);
              bootbox.alert(results.data);
              displayApprovals($scope.rtable, $scope.rno, $scope.userID);
            });
          }
        }
      }else if(leaveType == 'PAT'){
        console.log(countDurationDay($scope.today, leaveDetails.lv_crt_date, 2));
        if(countDurationDay($scope.today, leaveDetails.lv_crt_date, 2)){
          adminFactory.leaveBlock(leaveID, names, remarks, userID, userName, leaveType).then(function(results) {
            var tplCrop = `<fieldset>
                            <div>
                              <h4><strong>HRIS+ LOA Submission has been blocked!</strong></h4>
                              <div>
                                ` + names + `
                              </div>
                              <br/>
                              The LOA approval by <strong>` + authService.authentication.userFName + ` ` + authService.authentication.userLName + `</strong> 
                              for the above item/s has not been performed within 2 working days from the date of application of paternity leave. Hence, its submission has been blocked. To unblock the submission, 
                              send a request memo to your Department Head with an explanation why the approval of the above LOA was not performed within 2 working days from the 
                              first day of the paternity leave applied for. <br/>
                            <div>
                          </fieldset>`;
              var template = angular.element(tplCrop);
              var linkFn = $compile(template);
              var html = linkFn($scope);

              bootbox.dialog({
                message: html
              });
            })
        } else {
          adminFactory.approveApplication(leaveID, leaveDays, leaveType, status, remarks, userID, userName, dept, rqstrID, det, reason).then(function(results) {
            console.log(results);
            bootbox.alert(results.data);
            displayApprovals($scope.rtable, $scope.rno, $scope.userID);
          });
        }
      }else if (leaveType == 'MAT') {
        console.log($scope.today, leaveDetails.lv_fdate, 2);
        if (countDurationDay($scope.today, leaveDetails.lv_fdate, -6)) {
          adminFactory.leaveBlock(leaveID, names, remarks, userID, userName, leaveType).then(function(results) {
            var tplCrop = `<fieldset>
                            <div>
                              <h4><strong>HRIS+ LOA Submission has been blocked!</strong></h4>
                              <div>
                                ` + names + `
                              </div>
                              <br/>
                              The LOA approval by <strong>` + authService.authentication.userFName + ` ` + authService.authentication.userLName + `</strong> 
                              for the above item/s has not been performed 7 working days before the first day of leave and submission has been blocked. To unblock the submission, 
                              send a request memo to your Department Head with an explanation why the approval of the above LOA was not performed 7 working days before the 
                              first day of the vacation applied for. <br/>
                            <div>
                          </fieldset>`;

            var template = angular.element(tplCrop);
            var linkFn = $compile(template);
            var html = linkFn($scope);

            bootbox.dialog({
              message: html
            });
          })
        } else {
          adminFactory.approveApplication(leaveID, leaveDays, leaveType, status, remarks, userID, userName, dept, rqstrID, det, reason).then(function(results) {
            console.log(results);
            bootbox.alert(results.data);
            displayApprovals($scope.rtable, $scope.rno, $scope.userID);
          });
        }
      } else {
        if (countDurationDay($scope.today, leaveDetails.lv_crt_date, 2)) {
          adminFactory.leaveBlock(leaveID, names, remarks, userID, userName, leaveType).then(function(results) {
            var tplCrop = `<fieldset>
                            <div>
                              <h4><strong>HRIS+ LOA Submission has been blocked!</strong></h4>
                              <div>
                                ` + names + `
                              </div>
                              <br/>
                              The LOA approval by <strong>` + authService.authentication.userFName + ` ` + authService.authentication.userLName + `</strong> 
                              for the above item/s has exceeded two (2) working days and submission has been blocked. To unblock the submission, 
                              send a request memo to your Department Head with an explanation why the approval of the above LOA exceeded 2 working days. <br/>
                            <div>
                          </fieldset>`;

            var template = angular.element(tplCrop);
            var linkFn = $compile(template);
            var html = linkFn($scope);

            bootbox.dialog({
              message: html
            });
          })
        } else {
          adminFactory.approveApplication(leaveID, leaveDays, leaveType, status, remarks, userID, userName, dept, rqstrID, det, reason).then(function(results) {
            console.log(results);
            bootbox.alert(results.data);
            displayApprovals($scope.rtable, $scope.rno, $scope.userID);
          });
        }
      }
    } else {
      //Cancellation here
      bootbox.confirm("Are you sure you want to cancel this Leave Application?", function(ans) {
        if (ans) {
          adminFactory.cancelApplication(leaveID, remarks).then(function(results) {
            console.log(results);
            bootbox.alert(results.data);
            displayApprovals($scope.rtable, $scope.rno, $scope.userID);
          });
        }
      })
    }
  }
  
  function disapprove(leaveID, remarks) {
    adminFactory.disapproveApplication(leaveID, remarks).then(function(results) {
      $scope.response = results.data;
      console.log($scope.response);

      bootbox.dialog({
        message: "You have successfuly disapproved the Leave Application Request!",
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

  /*$scope.dispApproval = function(leaveID, hdrstatus){
    adminFactory.getLeaveApplicationDetails(leaveID).then(function(results){
      $scope.leave_det = results.data[0];
      status = $scope.leave_det.lv_status;
      hdrID = $scope.leave_det.lv_id;
      $scope.appliedLeaves =  [];
      adminFactory.getAppliedLeaves($scope.leave_det.lv_emp_code).then(function(result2){
        $scope.appliedLeaves = result2.data;
        $scope.leaveList = [];
        $scope.leaveDet = false;
      if(status == 'X'){
        status = 'APPROVED';
      }else if(status == 'FA'){
        status = 'FOR-APPROVAL';
      }else if(status == 'D'){
        status = 'DISAPPROVED';
      }else if(status == 'A'){
        status = 'ACTIVE';
      }else{
        status = 'CANCELLED';
      }
      console.log($scope.leave_det);

      adminFactory.getEmployeeList($scope.leave_det.lv_emp_code).then(function(results){
        $scope.emp = results.data[0].emp_name;

        adminFactory.getEmpRecord($scope.leave_det.lv_emp_code).then(function(results){
          $scope.emp_division = results.data[0].div_des;

        adminFactory.getLeaveDaysBrkdwn(hdrID).then(function(results){
            $scope.leaveDaysBrkdwn = results.data;
            brkLnght = $scope.leaveDaysBrkdwn.length - 1;
            $scope.lvBrkdwn = "";
            while(brkLnght >= 0){
              $payDisable = "";
              if($scope.leaveDaysBrkdwn[brkLnght].lv_day == 'Saturday' || $scope.leaveDaysBrkdwn[brkLnght].lv_day == 'Sunday'){
                labelColor = "text-danger";
              }
              else{
                labelColor = "text-primary"; 
              }
              if($scope.leaveDaysBrkdwn[brkLnght].lv_count == 1){
                lvCount = "Whole Day";
              }
              else if($scope.leaveDaysBrkdwn[brkLnght].lv_count == 0.5){
                lvCount = "Half Day";
              }
              else{
                lvCount = "Not Applicable";
                $payDisable = "disabled";
              }
              $noPay = "";
              if($scope.leaveDaysBrkdwn[brkLnght].lv_pay == 'N'){
                $noPay = "selected";
              }

              if(hdrstatus == 'FA'){
                $scope.lvBrkdwn = "<tr><td><input id='dStatus" + brkLnght + "' type='checkbox' checked/></td><td>" + $scope.leaveDaysBrkdwn[brkLnght].lv_date + "</td><td><span class='" + labelColor + "'>" + $scope.leaveDaysBrkdwn[brkLnght].lv_day + " </span></td><td>" + lvCount + "</td><td><select class='form-control input-sm' id='pCondition" + brkLnght + "'><option value='Y' " + $payDisable + ">YES</option><option value='N' " + $noPay + ">NO</option></select></td></tr>" + $scope.lvBrkdwn;
              }else{
                $detStatus = "";
                if($scope.leaveDaysBrkdwn[brkLnght].lv_status == 'X'){
                $detStatus = "checked";
                }
                $scope.lvBrkdwn = "<tr><td><input id='dStatus" + brkLnght + "' type='checkbox' " + $detStatus + " disabled/></td><td>" + $scope.leaveDaysBrkdwn[brkLnght].lv_date + "</td><td><span class='" + labelColor + "'>" + $scope.leaveDaysBrkdwn[brkLnght].lv_day + " </span></td><td>" + lvCount + "</td><td><select class='form-control input-sm' id='pCondition" + brkLnght + "' disabled><option value='Y' " + $payDisable + ">YES</option><option value='N' " + $noPay + ">NO</option></select></td></tr>" + $scope.lvBrkdwn;
              }
              brkLnght--;
            }

          if(hdrstatus == 'FA'){
            var tplCrop = `<fieldset>
                            <div class="row">
                              <div class="col-md-6" align="center">
                                <h5><strong>Leave of Absence Request for Approval</strong></h5>
                                <div class="col-xs-4 col-sm-2 col-md-4">ID<input type="text" class="form-control input-sm" value=`+ $scope.leave_det.lv_emp_code +` readonly/></div>
                                <div class="col-xs-4 col-sm-2 col-md-8">Name<input type="text" class="form-control input-sm" value="` + $scope.emp + `" readonly/> </div>
                                <div class="col-xs-4 col-sm-2 col-md-6">Division<input type="text" class="form-control input-sm" value="`+ $scope.emp_division +`"readonly/> </div>
                                <div class="col-xs-4 col-sm-2 col-md-6">Status<input type="text" class="form-control input-sm" value=`+ status + ` readonly/> </div>
                                <div class="col-xs-4 col-sm-2 col-md-6">Leave Type<input type="text" class="form-control input-sm" value="`+ $scope.leave_det.leave_description + `" readonly/> </div>
                                <div class="col-xs-12 col-sm-12 col-md-6">Days<input type="text" class="form-control input-sm" id="days" value="` + $scope.leave_det.lv_days + `" placeholder="00.00" readonly/></div>
                                <div class="col-xs-12 col-sm-12 col-md-6">Date From<input type="date" class="form-control input-sm" id="dateFrom" value="` + $scope.leave_det.lv_fdate + `" readonly></div>
                                <div class="col-xs-12 col-sm-12 col-md-6">Date To<input type="date" class="form-control input-sm" id="dateTo" value="` + $scope.leave_det.lv_tdate + `" readonly></div>
                                <div class="col-xs-12 col-sm-12 col-md-12">Reason/s<textarea class="form-control input-sm" rows="2" id="reason" readonly>`+ $scope.leave_det.lv_reason +`</textarea></div>
                                <div class="col-xs-4 col-sm-2 col-md-12">Remarks/s<textarea id="remarks" name="remarks" class="form-control input-sm" rows="2"></textarea></div>
                                <br/>
                                <button class="btn btn-primary btn-sm" ng-click="lvDet('')">View Previous Leaves of this Employee</button>
                              </div>
                              <div class="col-md-6" align="center">
                                <h5><strong>Leave Days Breakdown</strong></h5>
                                  <div style="width: 100%; height: 350px; overflow-y: scroll;">
                                    <table class="table table-striped table-hover" style="font-size: 12px;">
                                      <thead><th></th><th>Date</th><th>Day</th><th>Day Type </th><th>With Pay</th></thead>` + $scope.lvBrkdwn +`
                                    </table>
                                  </div>
                                  
                              </div>
                              <div class="col-md-12" ng-show="leaveDet">
                              <br/>
                                <div align="center" style="font-size: 12px;">
                                <i>** {{ appliedLeaves.remarks }} **</i>
                                </div>
                                <div style="width: 100%; height: 200px; overflow-y: scroll;">
                                  <div class="col-md-3">
                                  <br/>
                                    <table class="table table-hover" style="font-size: 12px;">
                                      <tr style="cursor:pointer;" ng-click="lvDet('VL')">
                                        <td><strong>Vacation Leave ({{ appliedLeaves.totalVL }})</strong></td>
                                      </tr>
                                      <tr style="cursor:pointer;" ng-click="lvDet('SL')">
                                        <td><strong>Sick Leave ({{ appliedLeaves.totalSL }})</strong></td>
                                      </tr>
                                      <tr style="cursor:pointer;" ng-click="lvDet('EL')">
                                        <td><strong>Emergency Leave ({{ appliedLeaves.totalEL }})</strong></td>
                                      </tr>
                                      <tr style="cursor:pointer;" ng-click="lvDet('MAT')">
                                        <td><strong>Maternity Leave ({{ appliedLeaves.totalMAT }})</strong></td>
                                      </tr>
                                      <tr style="cursor:pointer;" ng-click="lvDet('PAT')">
                                        <td><strong>Paternity Leave ({{ appliedLeaves.totalPAT }})</strong></td>
                                      </tr>
                                    </table>
                                  </div>
                                  <div class="col-md-9">
                                  <br/>
                                    <table class="table" style="font-size: 12px;">
                                      <tr>
                                      <td width="15%"><strong>Start Date</strong></td>
                                      <td width="15%"><strong>End Date</strong></td>
                                      <td width="15%"><strong>No of Days</strong></td>
                                      <td width="55%"><strong>Reason</strong></td>
                                    </tr>
                                    <tr ng-repeat="appLv in leaveList">
                                      <td>{{ appLv.lv_fdate }}</td>
                                      <td>{{ appLv.lv_tdate }}</td>
                                      <td>{{ appLv.lv_days }}</td>
                                      <td>{{ appLv.lv_reason }}</td>
                                    </tr>
                                    <tr ng-show="leaveList.length == 0">
                                      <td colspan="4">No Record Found</td>
                                    </tr>
                                    </table>
                                  </div>
                                </div>
                                </div>
                            </div>
                          </fieldset>`;

            var template = angular.element(tplCrop);
            var linkFn = $compile(template);
            var html= linkFn($scope);

            var buttons = {
                          disaprv: {
                            label: "Disapprove",
                            className: "btn btn-danger",
                            callback: function() {
                              var remarks = $('#remarks').val();
                              var pCondition = $('#pCondition').val();
                              disapprove($scope.leave_det.lv_id, remarks);
                              return true;
                            }
                          },
                        }
            if($scope.leave_det.lv_block != 'Y'){
              buttons.aprv = {
                label: "Approve",
                className: "btn btn-primary",
                callback: function() {
                  var remarks = $('#remarks').val();

                  brkLnght = $scope.leaveDaysBrkdwn.length - 1;
                  x = 0;
                  $det = [];
                  while(brkLnght >= x){
                    var pCondition = $('#pCondition'+ x + '').val();
                    ss = "D";
                    if ($('#dStatus' + x + '').is(":checked"))
                    {
                      ss = "X";
                    }
                    $det.push({ 'pay' : pCondition, 'status' : ss});
                    
                    x++;
                  }
                  console.log($det);
                  var status = "X";
                  approve($scope.leave_det.lv_id, $scope.leave_det.lv_days, $scope.leave_det.lv_type, status, remarks, $scope.userID, $scope.userName, $scope.myDept, $scope.leave_det.lv_emp_code, $det, $scope.leave_det.lv_reason, $scope.leave_det);
                  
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
            }else{

              bootbox.dialog({
                message: '<fieldset><div align="center"><h5><strong>Leave of Absence Application</strong></h5></div>' +
                    '<div class="col-xs-4 col-sm-2 col-md-2">ID<input type="text" class="form-control input-sm" value='+ $scope.leave_det.lv_emp_code +' readonly/> </div>'+
                    '<div class="col-xs-4 col-sm-2 col-md-4">Name<input type="text" class="form-control input-sm" value="' + $scope.emp + '" readonly/> </div>'+
                    '<div class="col-xs-4 col-sm-2 col-md-6">Date<input type="text" class="form-control input-sm" value="'+ $scope.leave_det.lv_crt_date + '" readonly/> </div>' +
                    '<div class="col-xs-4 col-sm-2 col-md-6">Division<input type="text" class="form-control input-sm" value="'+ $scope.emp_division +'"readonly/> </div>' +
                    '<div class="col-xs-4 col-sm-2 col-md-6">Status<input type="text" class="form-control input-sm" value='+ status +' readonly/> </div>'+
                    '<div class="col-xs-4 col-sm-2 col-md-6">Leave Type<input type="text" class="form-control input-sm" value="'+ $scope.leave_det.leave_description + '" readonly/> </div>' +
                    '<div class="col-xs-4 col-sm-2 col-md-12"></div><div class="col-xs-12 col-sm-12 col-md-5">Date From<input type="date" class="form-control input-sm" id="dateFrom" value="' + $scope.leave_det.lv_fdate + '" readonly></div>'+
                    '<div class="col-xs-12 col-sm-12 col-md-5">Date To<input type="date" class="form-control input-sm" id="dateTo" value="' + $scope.leave_det.lv_tdate + '" readonly></div><div class="col-xs-12 col-sm-12 col-md-2">Days<input type="text" class="form-control input-sm" id="days" value="' + $scope.leave_det.lv_days +'" placeholder="00.00" readonly/></div></div>' +
                    '<div class="col-xs-12 col-sm-12 col-md-12">Reason/s<textarea class="form-control input-sm" rows="2" id="reason" readonly>'+ $scope.leave_det.lv_reason +'</textarea></div>' +
                    '<div class="col-xs-4 col-sm-2 col-md-12">Remarks/s<textarea id="remarks" name="remarks" class="form-control input-sm" rows="2" readonly>' + $scope.leave_det.lv_remarks + '</textarea></div>' +
                    '<div class="col-xs-12 col-sm-12 col-md-12"><h4>Leave Days Breakdown</h4><div style="width: 100%; height: 20%; overflow-y: scroll;"><table class="table table-striped table-hover">' +
                    '<thead><th></th><th>Date</th><th>Day</th><th>Leave Type </th></thead>' + $scope.lvBrkdwn +'</table></div></div>' +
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
  }*/

  $scope.dispApproval = function(leaveID, hdrstatus) {
    adminFactory.getLeaveApplicationDetails(leaveID).then(function(results) {
      $scope.leave_det = results.data[0];
      status = $scope.leave_det.lv_status;
      hdrID = $scope.leave_det.lv_id;
      $scope.appliedLeaves = [];
      $scope.limit = false;

      

        // START: to control SL/VL application for not allowing to exceed leave balances - 03-27-2025 bobot
        dateToday = moment().format("YYYY-MM-DD"); 
        adminFactory.getLeaveCredits($scope.leave_det.lv_emp_code, dateToday).then(function(result4){
          console.log('Leave Credits:',result4.data);        
          $emp_vl = result4.data.prev_vl;
          $emp_sl = result4.data.prev_sl;
          $scope.noDays = $scope.leave_det.lv_days;
  
          console.log('SL Leave Credits:',$emp_sl);
          console.log('VL Leave Credits:',$emp_vl);
          console.log('# of days:',$scope.noDays);
  
          if ($scope.leave_det.lv_type == 'SL' &&  $scope.noDays > $emp_sl)  {          
                $scope.noDays = 0;
                $scope.limit=true;
                msg = "Employee's SL credits have been exceeded!";

              $timeout(function() {
                  CallBootBox(msg);
              }, 1200); // Delay in milliseconds (2000ms = 2 seconds)
              
               
             
          } else if (($scope.leave_det.lv_type == 'VL' || $scope.leave_det.lv_type == 'EL') &&  $scope.noDays > $emp_vl) {
                $scope.noDays = 0;
                $scope.limit=true;
                msg = "Employee's VL/EL credits have been exceeded!";
                $timeout(function() {
                  CallBootBox(msg);
              }, 1200); // Delay in milliseconds (2000ms = 2 seconds)
              
                
               
          } 
        });

      
      adminFactory.getAppliedLeaves($scope.leave_det.lv_emp_code).then(function(result2) {
        $scope.appliedLeaves = result2.data;
        $scope.leaveList = [];
        $scope.leaveDet = false;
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
        console.log($scope.leave_det);

        adminFactory.getEmployeeList($scope.leave_det.lv_emp_code).then(function(results) {
          $scope.emp = results.data[0].emp_name;

          adminFactory.getEmpRecord($scope.leave_det.lv_emp_code).then(function(results) {
            $scope.emp_division = results.data[0].div_des;

            adminFactory.getLeaveDaysBrkdwn(hdrID).then(function(results) {
              $scope.leaveDaysBrkdwn = results.data;
              brkLnght = $scope.leaveDaysBrkdwn.length - 1;
              $scope.lvBrkdwn = "";
              while (brkLnght >= 0) {
                $payDisable = "";
                if ($scope.leaveDaysBrkdwn[brkLnght].lv_day == 'Saturday' || $scope.leaveDaysBrkdwn[brkLnght].lv_day == 'Sunday') {
                  labelColor = "text-danger";
                } else {
                  labelColor = "text-primary";
                }
                if ($scope.leaveDaysBrkdwn[brkLnght].lv_count == 1) {
                  lvCount = "Whole Day";
                } else if ($scope.leaveDaysBrkdwn[brkLnght].lv_count == 0.5) {
                  lvCount = "Half Day";
                } else {
                  lvCount = "Not Applicable";
                  $payDisable = "disabled";
                }
                $noPay = "";
                if ($scope.leaveDaysBrkdwn[brkLnght].lv_pay == 'N') {
                  $noPay = "selected";
                }

                if (hdrstatus == 'FA') {
                  $scope.lvBrkdwn = "<tr><td><input id='dStatus" + brkLnght + "' type='checkbox' checked/></td><td>" + $scope.leaveDaysBrkdwn[brkLnght].lv_date + "</td><td><span class='" + labelColor + "'>" + $scope.leaveDaysBrkdwn[brkLnght].lv_day + " </span></td><td>" + lvCount + "</td><td><select class='form-control input-sm' id='pCondition" + brkLnght + "'><option value='Y' " + $payDisable + ">YES</option><option value='N' " + $noPay + ">NO</option></select></td></tr>" + $scope.lvBrkdwn;
                } else {
                  $detStatus = "";
                  if ($scope.leaveDaysBrkdwn[brkLnght].lv_status == 'X') {
                    $detStatus = "checked";
                  }
                  $scope.lvBrkdwn = "<tr><td><input id='dStatus" + brkLnght + "' type='checkbox' " + $detStatus + " disabled/></td><td>" + $scope.leaveDaysBrkdwn[brkLnght].lv_date + "</td><td><span class='" + labelColor + "'>" + $scope.leaveDaysBrkdwn[brkLnght].lv_day + " </span></td><td>" + lvCount + "</td><td><select class='form-control input-sm' id='pCondition" + brkLnght + "' disabled><option value='Y' " + $payDisable + ">YES</option><option value='N' " + $noPay + ">NO</option></select></td></tr>" + $scope.lvBrkdwn;
                }
                brkLnght--;
              }
              adminFactory.getLeaveAttachments(leaveID).then(function(result) {
                $scope.attachments = result.data;
                console.log($scope.attachments);
                if (hdrstatus == 'FA') {
                  var tplCrop = `<fieldset>
                            <div class="row">
                              <div class="col-md-6" align="center">
                                <h5><strong>Leave of Absence Request for Approval</strong></h5>
                                <div class="col-xs-4 col-sm-2 col-md-4">ID<input type="text" class="form-control input-sm" value=` + $scope.leave_det.lv_emp_code + ` readonly/></div>
                                <div class="col-xs-4 col-sm-2 col-md-8">Name<input type="text" class="form-control input-sm" value="` + $scope.emp + `" readonly/> </div>
                                <div class="col-xs-4 col-sm-2 col-md-6">Division<input type="text" class="form-control input-sm" value="` + $scope.emp_division + `"readonly/> </div>
                                <div class="col-xs-4 col-sm-2 col-md-6">Status<input type="text" class="form-control input-sm" value=` + status + ` readonly/> </div>
                                <div class="col-xs-4 col-sm-2 col-md-6">Leave Type<input type="text" class="form-control input-sm" value="` + $scope.leave_det.leave_description + `" readonly/> </div>
                                <div class="col-xs-12 col-sm-12 col-md-6">Days<input type="text" class="form-control input-sm" id="days" value="` + $scope.leave_det.lv_days + `" placeholder="00.00" readonly/></div>
                                <div class="col-xs-12 col-sm-12 col-md-6">Date From<input type="date" class="form-control input-sm" id="dateFrom" value="` + $scope.leave_det.lv_fdate + `" readonly></div>
                                <div class="col-xs-12 col-sm-12 col-md-6">Date To<input type="date" class="form-control input-sm" id="dateTo" value="` + $scope.leave_det.lv_tdate + `" readonly></div>
                                <div class="col-xs-12 col-sm-12 col-md-12">Reason/s<textarea class="form-control input-sm" rows="2" id="reason" readonly>` + $scope.leave_det.lv_reason + `</textarea></div>
                                <div class="col-xs-4 col-sm-2 col-md-12">Remarks/s<textarea id="remarks" name="remarks" class="form-control input-sm" rows="2"></textarea></div>
                                <br/>
                                <button class="btn btn-primary btn-sm" ng-click="lvDet('')">View Previous Leaves of this Employee</button>
                              </div>
                              <div class="col-md-6" align="center">
                                <h5><strong>Leave Days Breakdown</strong></h5>
                                  <div style="width: 100%; height: 300px; overflow-y: scroll;">
                                    <table class="table table-striped table-hover" style="font-size: 12px;">
                                      <thead><th></th><th>Date</th><th>Day</th><th>Day Type </th><th>With Pay</th></thead>` + $scope.lvBrkdwn + `
                                    </table>
                                  </div>
                                  <div align="left" style="font-size: 12px;" ng-if="attachments.length != 0">
                                    <h6><strong>Attachments:</strong></h6>
                                    <a ng-repeat="att in attachments" target="_blank" href="contents/files/leave-files/{{leave_det.lv_emp_code}}/{{att.file_name}}">
                                      {{ att.file_name }} <br/>
                                    </a>
                                  </div>
                              </div>
                              <div class="col-md-12" ng-show="leaveDet">
                              <br/>
                                <div align="center" style="font-size: 12px;">
                                <i>** {{ appliedLeaves.remarks }} **</i>
                                </div>
                                <div style="width: 100%; height: 200px; overflow-y: scroll;">
                                  <div class="col-md-3">
                                  <br/>
                                    <table class="table table-hover" style="font-size: 12px;">
                                      <tr style="cursor:pointer;" ng-click="lvDet('VL')">
                                        <td><strong>Vacation Leave ({{ appliedLeaves.totalVL }})</strong></td>
                                      </tr>
                                      <tr style="cursor:pointer;" ng-click="lvDet('SL')">
                                        <td><strong>Sick Leave ({{ appliedLeaves.totalSL }})</strong></td>
                                      </tr>
                                      <tr style="cursor:pointer;" ng-click="lvDet('EL')">
                                        <td><strong>Emergency Leave ({{ appliedLeaves.totalEL }})</strong></td>
                                      </tr>
                                      <tr style="cursor:pointer;" ng-click="lvDet('MAT')">
                                        <td><strong>Maternity Leave ({{ appliedLeaves.totalMAT }})</strong></td>
                                      </tr>
                                      <tr style="cursor:pointer;" ng-click="lvDet('PAT')">
                                        <td><strong>Paternity Leave ({{ appliedLeaves.totalPAT }})</strong></td>
                                      </tr>
                                    </table>
                                  </div>
                                  <div class="col-md-9">
                                  <br/>
                                    <table class="table" style="font-size: 12px;">
                                      <tr>
                                      <td width="15%"><strong>Start Date</strong></td>
                                      <td width="15%"><strong>End Date</strong></td>
                                      <td width="15%"><strong>No of Days</strong></td>
                                      <td width="55%"><strong>Reason</strong></td>
                                    </tr>
                                    <tr ng-repeat="appLv in leaveList">
                                      <td>{{ appLv.lv_fdate }}</td>
                                      <td>{{ appLv.lv_tdate }}</td>
                                      <td>{{ appLv.lv_days }}</td>
                                      <td>{{ appLv.lv_reason }}</td>
                                    </tr>
                                    <tr ng-show="leaveList.length == 0">
                                      <td colspan="4">No Record Found</td>
                                    </tr>
                                    </table>
                                  </div>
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
                        disapprove($scope.leave_det.lv_id, remarks);
                        return true;
                      }
                    },
                  }
                  if ($scope.leave_det.lv_block != 'Y' && $scope.limit == false ) {
                    buttons.aprv = {
                      label: "Approve",
                      className: "btn btn-primary",
                      callback: function() {
                        var remarks = $('#remarks').val();

                        brkLnght = $scope.leaveDaysBrkdwn.length - 1;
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
                        approve($scope.leave_det.lv_id, $scope.leave_det.lv_days, $scope.leave_det.lv_type, status, remarks, $scope.userID, $scope.userName, $scope.myDept, $scope.leave_det.lv_emp_code, $det, $scope.leave_det.lv_reason, $scope.leave_det);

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
                    message: '<fieldset><div align="center"><h5><strong>Leave of Absence Application</strong></h5></div>' +
                      '<div class="col-xs-4 col-sm-2 col-md-2">ID<input type="text" class="form-control input-sm" value=' + $scope.leave_det.lv_emp_code + ' readonly/> </div>' +
                      '<div class="col-xs-4 col-sm-2 col-md-4">Name<input type="text" class="form-control input-sm" value="' + $scope.emp + '" readonly/> </div>' +
                      '<div class="col-xs-4 col-sm-2 col-md-6">Date<input type="text" class="form-control input-sm" value="' + $scope.leave_det.lv_crt_date + '" readonly/> </div>' +
                      '<div class="col-xs-4 col-sm-2 col-md-6">Division<input type="text" class="form-control input-sm" value="' + $scope.emp_division + '"readonly/> </div>' +
                      '<div class="col-xs-4 col-sm-2 col-md-6">Status<input type="text" class="form-control input-sm" value=' + status + ' readonly/> </div>' +
                      '<div class="col-xs-4 col-sm-2 col-md-6">Leave Type<input type="text" class="form-control input-sm" value="' + $scope.leave_det.leave_description + '" readonly/> </div>' +
                      '<div class="col-xs-4 col-sm-2 col-md-12"></div><div class="col-xs-12 col-sm-12 col-md-5">Date From<input type="date" class="form-control input-sm" id="dateFrom" value="' + $scope.leave_det.lv_fdate + '" readonly></div>' +
                      '<div class="col-xs-12 col-sm-12 col-md-5">Date To<input type="date" class="form-control input-sm" id="dateTo" value="' + $scope.leave_det.lv_tdate + '" readonly></div><div class="col-xs-12 col-sm-12 col-md-2">Days<input type="text" class="form-control input-sm" id="days" value="' + $scope.leave_det.lv_days + '" placeholder="00.00" readonly/></div></div>' +
                      '<div class="col-xs-12 col-sm-12 col-md-12">Reason/s<textarea class="form-control input-sm" rows="2" id="reason" readonly>' + $scope.leave_det.lv_reason + '</textarea></div>' +
                      '<div class="col-xs-4 col-sm-2 col-md-12">Remarks/s<textarea id="remarks" name="remarks" class="form-control input-sm" rows="2" readonly>' + $scope.leave_det.lv_remarks + '</textarea></div>' +
                      '<div class="col-xs-12 col-sm-12 col-md-12"><h4>Leave Days Breakdown</h4><div style="width: 100%; height: 20%; overflow-y: scroll;"><table class="table table-striped table-hover">' +
                      '<thead><th></th><th>Date</th><th>Day</th><th>Leave Type </th></thead>' + $scope.lvBrkdwn + '</table></div></div>' +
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
  $scope.lvDet = function(type) {
    if (type == '') {
      if ($scope.leaveDet == true) {
        $scope.leaveDet = false;
      } else {
        $scope.leaveDet = true;
      }
    } else if (type == 'VL') {
      $scope.leaveList = $scope.appliedLeaves.vlList;
    } else if (type == 'SL') {
      $scope.leaveList = $scope.appliedLeaves.slList;
    } else if (type == 'EL') {
      $scope.leaveList = $scope.appliedLeaves.elList;
    } else if (type == 'MAT') {
      $scope.leaveList = $scope.appliedLeaves.matList;
    } else if (type == 'PAT') {
      $scope.leaveList = $scope.appliedLeaves.patList;
    }

  }

});