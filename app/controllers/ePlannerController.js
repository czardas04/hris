app.directive("calendar1", function(adminFactory, authService, $rootScope) {
    return {
        restrict: "E",
        templateUrl: "app/partials/calendar.html",
        scope: {
            selected: "="
        },
        link: function(scope) {
            scope.selected = _removeTime(scope.selected || moment());
            scope.month = scope.selected.clone();
            var start = scope.selected.clone();
            start.date(1);
            _removeTime(start.day(0));


            _buildMonth(scope, start, scope.month);

            scope.select = function(day) {
                scope.selected = day.date;
                $a = moment(day.date._d).format('YYYY-MM-DD');
                $rootScope.selectedDate = moment(day.date._d).format('dddd') + ", " + moment(day.date._d).format('LL');

                adminFactory.eGetSchedules($a).then(function(results) {
                    console.log(results.data);
                    $rootScope.eListSchedules = results.data;
                    $rootScope.isHaveData = results.data.length;

                })
                console.log($a);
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

app.controller('ePlannerController', function($scope, adminFactory, $compile, authService, $rootScope, $element, cfpLoadingBar) {
    $rootScope.isHaveData = 0;
    console.log("eplanner controller");
    $scope.room = [{
        id: "",
        des: ""
    }];

    $scope.listRoom = [{
        id: "",
        des: ""
    }];
    $scope.userID = authService.authentication.userAccount;
    $scope.userName = authService.authentication.userFName + " " + authService.authentication.userLName;
    $today = moment().format("YYYY-MM-DD");
    $scope.reserveSched = {
        dateReserve: new Date($today),
        Stime: "",
        Etime: "",
        rooms: "",
        schedType: "",
        idnum: "",
        name: "",
        remarks: "",
        resName: "",
        eattendees: "",
        oeattendees: ""
    };
    init();

    function init() {
        cfpLoadingBar.start();
        if (authData.isReception == false) {
            $scope.reserveSched.resName = $scope.userName;
        }
        $rootScope.selectedDate = moment().format('dddd') + ", " + moment().format('LL');
        adminFactory.eGetRooms().then(function(results1) {
            $scope.room = results1.data;
            $scope.reserveSched.rooms = $scope.room[0].id;
            console.log($scope.room);
        })
        $scope.met = [];
        adminFactory.eGetSchedules1(1).then(function(results) {
            console.log(results.data);
            $rootScope.eListSchedules = results.data;
            $rootScope.isHaveData = results.data.length;

            $y = $rootScope.isHaveData - 1;
            $x = 0;
            $color = 2;
            while ($y >= $x) {
                /*$s = moment(results.data[$x].e_date_f).subtract(1, "Y-M-D");
                $e = moment(results.data[$x].e_date_t).subtract(1, "Y-M-D");*/

                $st = results.data[$x].e_date_f + "T" + results.data[$x].e_time_f;
                $et = results.data[$x].e_date_t + "T" + results.data[$x].e_time_t;
                if (results.data[$x].e_status == "N") {
                    $color = 1;
                } else {
                    $color = 2;
                }
                $scope.met.push({
                    id: $x,
                    resId: $color,
                    e_id: results.data[$x].id,
                    Subject: results.data[$x].e_remarks,
                    StartTime: new Date($st),
                    EndTime: new Date($et),
                    Description: results.data[$x].e_reserve_by,
                    SchedTime: moment($st).format('hh:mm') + " - " + moment($et).format('hh:mm a'),
                    AllDay: false,
                    Recurrence: false,
                    StartTimeZone: "UTC +04:00"

                });
                $x++;
            }
            console.log($scope.met);
            cfpLoadingBar.complete();

        })
    }

    function reloadObject() {

        var schObj = $("#Schedule1");
        schObj.data("ejSchedule").refresh();
        /*schObj.ejSchedule({
            title:"TEST",
            startHour: 7,
            endHour: 20,
            width: "100%",
            height: "525px",
            readOnly: true,

            showQuickWindow: false,
            allowDragAndDrop: false,
            appointmentTemplateId: "#apptemplate",
            showAppointmentNavigator: false,
            showCurrentTimeIndicator: false,
            isResponsive: true,
            views: ["Week"],
            resources: [{
                  field: "resId",
                  title: "Reservation Type",
                   resourceSettings: {
                        dataSource: [
                          {
                              text: "Confirmed",
                              id: 1,
                              groupId: 1,
                              color: "#009933"
                          }, {
                              text: "Tentative",
                              id: 2,
                              groupId: 2,
                              color: "#cc6600"
                          }
                        ],
                        text: "text",
                        id: "id",
                        color: "color"
                   }
            }
            ],
            appointmentSettings: {
                 resourceFields: "resId" 
            }
    
      });*/

        console.log("reloaded");
        /*
            schObj.data("ejSchedule").tzone = "UTC+08:00"*/
        console.log(schObj.data("ejSchedule").tzone);
    }

    $scope.headerTitle = function() {

        var eL = $element.find(".customText");
        if (eL.length == 0) {

        } else {
            $x = $scope.room.length - 1;
            $y = 0;
            $title = "";
            while ($x >= $y) {
                if ($scope.room[$y].id == $scope.reserveSched.rooms) {
                    $title = $scope.room[$y].des;
                }
                $y++;
            }
            eL[0].innerHTML = $title;
        }

        //console.log($scope.room);
    }



    $scope.changeRoom = function(room) {
        $utc = "UTC +04:00";
        if (room == 1) {
            $utc = "UTC -00:00";
        } else {
            $utc = "UTC +04:00";
        }
        $scope.met = [];
        $scope.appointments = "";
        adminFactory.eGetSchedules1(room).then(function(results) {
            console.log(results.data);
            $rootScope.eListSchedules = results.data;
            $rootScope.isHaveData = results.data.length;

            $y = $rootScope.isHaveData - 1;
            $x = 0;
            while ($y >= $x) {
                $st = results.data[$x].e_date_f + "T" + results.data[$x].e_time_f + ":00";
                $et = results.data[$x].e_date_t + "T" + results.data[$x].e_time_t + ":00";
                if (results.data[$x].e_status == "N") {
                    $color = 1;
                } else {
                    $color = 2;
                }
                $scope.met.push({
                    id: $x,
                    resId: $color,
                    e_id: results.data[$x].id,
                    Subject: results.data[$x].e_remarks,
                    StartTime: new Date($st),
                    EndTime: new Date($et),
                    Description: results.data[$x].e_reserve_by,
                    SchedTime: moment($st).format('hh:mm') + " - " + moment($et).format('hh:mm a'),
                    AllDay: false,
                    Recurrence: false,
                    StartTimeZone: $utc
                });
                $x++;
            }
            console.log(results.data);
            reloadObject();
            $scope.appointments = $scope.met;



        })



    }
    $scope.humans = function() {
        $scope.listHumans = [];
        adminFactory.eAllHumans().then(function(results) {
            console.log(results.data);
            $scope.listHumans = results.data;
            var tplCrop = '<fieldset><div class="col-xs-12 col-sm-5"><div class="inner-addon right-addon"><i class="glyphicon glyphicon-search"></i><input type="text" class="form-control input-sm" ng-model="search" placeholder="Keyword"/></div></div><div style="width: 100%; height: 60%; overflow-y: scroll;">' +
                '<div class="col-xs-12 col-sm-12"><br/><table class="table table-striped table-hover" >' +
                '<tr ng-repeat="hum in listHumans|filter:search" style="cursor: pointer;" title="Double click to select {{ hum.emp_name }}" ng-dblclick="selectedHuman(hum.emp_code, hum.emp_name)"><td>{{ hum.emp_code }}</td><td>{{ hum.emp_name }}</td>' +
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

    $scope.calendarTitle = function() {

    }

    $scope.attendees = function() {
        $scope.aaa = [];
        $scope.listHumans = [];
        adminFactory.eAllHumans().then(function(results) {
            console.log(results.data);
            $scope.listHumans = results.data;
            var tplCrop = '<fieldset><div class="col-xs-12 col-sm-5"><div class="inner-addon right-addon"><i class="glyphicon glyphicon-search"></i><input type="text" class="form-control input-sm" ng-model="search" placeholder="Keyword"/></div></div><div style="width: 100%; height: 60%; overflow-y: scroll;">' +
                '<div class="col-xs-12 col-sm-12"><br/><table class="table table-striped table-hover" >' +
                '<tr><td><input type="checkbox" ng-model="selectAll" ng-change="selectAllAttendees(selectAll)"/></td><td><strong>ID</strong></td><td><strong>Name</strong></td></tr>' +
                '<tr ng-repeat="hum in listHumans|filter:search"><td><input type="checkbox" ng-checked="aaa.indexOf(hum.emp_code) > -1" ng-click="toggleSelection2(hum.emp_code, aaa)"/></td><td>{{ hum.emp_code }}</td><td>{{ hum.emp_name }}</td>' +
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
                            $scope.aaa = [];
                            $x = $scope.listSelection.length - 1;
                            $y = 0;
                            $nums = "";
                            $delim = "";
                            while ($x >= $y) {
                                $nums = $nums + $delim + $scope.listSelection[$y];
                                if ($x > 0) {
                                    $delim = ","
                                } else {
                                    $delim = "";
                                }
                                $y++;
                            }
                            console.log($nums);
                            $scope.reserveSched.eattendees = $nums;

                            return true;
                        }
                    }
                }
            });
        })
    }
    $scope.selectAllAttendees = function(selectAll) {
        if (selectAll == true) {
            x = 0;
            while ($scope.listHumans.length > x) {
                $scope.aaa.push($scope.listHumans[x].emp_code);
                x++;
            }
        } else {
            $scope.aaa = [];
        }
        console.log($scope.aaa);
    }

    $scope.otSelection = [];
    $scope.listSelection = [];

    $scope.toggleSelection2 = function toggleSelection2(selectionName, listSelection) {

        idx = listSelection.indexOf(selectionName);

        if (idx > -1) {
            listSelection.splice(idx, 1);
        } else {
            listSelection.push(selectionName);
        }
        $scope.otSelection = listSelection;
        $scope.listSelection = listSelection;
        console.log(listSelection);

    };
    $scope.updateSched = function(id, status) {
        bootbox.dialog({
            message: "Are you sure you want to cancel this schedule?",
            title: "HRIS+",
            buttons: {
                yes: {
                    label: "Yes",
                    className: "btn btn-primary btn-sm",
                    callback: function() {
                        adminFactory.updateSched(id, status).then(function(results) {
                            bootbox.alert("Schedule has been cancelled!");
                            init();
                        })
                        return true;
                    }
                },
                no: {
                    label: "No",
                    className: "btn btn-primary btn-sm",
                    callback: function() {

                        return true;
                    }
                }
            }
        });

    }
    $scope.selectedHuman = function(id, name) {
        $scope.reserveSched.resID = id;
        $scope.reserveSched.resName = name;
        console.log($scope.reserveSched.resID + " " + $scope.reserveSched.resName);
        bootbox.hideAll();
    }
    $scope.submitSched = function(sched) {
        $eStat = '';
        if (authData.isReception == true) {
            $eStat = 'N';
        } else {
            $eStat = 'T';
            $scope.reserveSched.resID = $scope.userID;
        }
        console.log(sched.rooms);
        sched1 = sched;
        sched1.Etime = moment(sched1.Etime).format("HH:mm");
        sched1.Stime = moment(sched1.Stime).format("HH:mm");
        sched1.dateReserve = moment(sched1.dateReserve).format("YYYY-MM-DD");
        console.log(sched1, $scope.userID, $scope.userName, $eStat);
        adminFactory.eAddSched(sched1, $scope.userID, $scope.userName, $eStat).then(function(results1) {
            console.log(results1);
            $scope.met = [];
            $scope.appointments = "";
            adminFactory.eGetSchedules1(sched.rooms).then(function(results) {
                console.log(results.data);
                $rootScope.eListSchedules = results.data;
                $rootScope.isHaveData = results.data.length;

                $y = $rootScope.isHaveData - 1;
                $x = 0;
                $color = 1;
                while ($y >= $x) {
                    $st = results.data[$x].e_date_f + "T" + results.data[$x].e_time_f + ":00";
                    $et = results.data[$x].e_date_t + "T" + results.data[$x].e_time_t + ":00";
                    if (results.data[$x].e_status == "N") {
                        $color = 1;
                    } else {
                        $color = 2;
                    }
                    $scope.met.push({
                        id: $x,
                        resId: $color,
                        e_id: results.data[$x].id,
                        Subject: results.data[$x].e_remarks,
                        StartTime: new Date($st),
                        EndTime: new Date($et),
                        Description: results.data[$x].e_reserve_by,
                        SchedTime: moment($st).format('hh:mm') + " - " + moment($et).format('hh:mm a'),
                        AllDay: false,
                        Recurrence: false,
                        StartTimeZone: "UTC +04:00"
                    });
                    $x++;
                }
                console.log(results.data);

                $scope.appointments = $scope.met;

            })
            bootbox.alert(" " + results1.data);
        })

        /*strt = moment(sched.dateReserve + " " + sched.dateReserve, 'DD/MM/YYYY HH:mm:ss');
        end = moment(sched.Stime + " " + sched.Etime, 'DD/MM/YYYY HH:mm:ss');

        var duration = moment(end.diff(strt)).format("HH:mm");*/

        /*$etime = moment(sched.Etime);
        $stime = moment(sched.Stime);

        var duration = moment.duration($etime.diff($stime));
        var hours = duration.asHours();

        console.log(hours);*/
    }


    $scope.printSetup = function() {


        var tplCrop = '<fieldset><div ng-hide="true"><img align="left" src="contents/images/footer.png" width="30%"/></div><h3>Print Weekly Reservation</h3><br/><div class="col-xs-12 col-sm-5">Room : <select class="form-control input-sm" ng-model="listRoom" ng-options="c.id as c.des for c in room" style="width:300px;"></select>Starting Date: <input type="date" class="form-control input-sm" ng-model ="dateStart"/></div></fieldset>';
        var template = angular.element(tplCrop);
        var linkFn = $compile(template);
        var html = linkFn($scope);

        bootbox.dialog({
            message: html,
            title: "HRIS+",
            buttons: {
                print: {
                    label: "Print",
                    className: "btn btn-primary",
                    callback: function() {

                        $start = moment($scope.dateStart);
                        $x = 0;
                        $start.add("days", 0).toString();

                        $cal = "<td width='16%'><strong>" + moment($start).format("dddd").toUpperCase() + "</strong><br/>" + moment($start).format("ll") + "</td>"

                        while (5 > $x) {
                            $start.add("days", 1).toString();

                            $cal = $cal + "<td width='16%'><strong>" + moment($start).format("dddd").toUpperCase() + "</strong><br/>" + moment($start).format("ll") + "</td>"

                            $x++;
                        }

                        $x = 0;
                        $y = "";

                        adminFactory.getSchedDay($scope.dateStart, $scope.listRoom).then(function(results) {
                            console.log(results.data);
                            $x = results.data.length - 1;
                            $q = 0;
                            $w = 0;
                            $longest = 0;
                            $tmp = "";
                            $d1 = "";
                            $d2 = "";
                            $d3 = "";
                            $d4 = "";
                            $d5 = "";
                            $d6 = "";

                            while (5 >= $q) {
                                try {
                                    $y = results.data[$q].length - 1;
                                    if ($y > $longest) {
                                        $longest = $y;
                                    }
                                } catch (err) {

                                }
                                $q++;
                            }
                            console.log($longest);

                            $numRooms = $scope.room.length - 1;
                            $roomDes = "";
                            $x = 0;
                            while ($numRooms >= $x) {
                                if ($scope.room[$x]['id'] == $scope.listRoom) {
                                    $roomDes = $scope.room[$x]['des'];
                                }
                                $x++;
                            }
                            console.log($scope.room);
                            $e = 0;
                            $temp = "";
                            while ($longest >= $e) {
                                //console.log($q + " " + $w);
                                /*if(results.data[$q][$w]){
                                    console.log(results.data[$q][$w]);
                                    console.log($q + " " + $w);
                                }else{
                                    console.log("No Data");
                                }*/
                                try {
                                    $d1 = "<p><strong>" + results.data[0][$e]['e_time_f'] + "H - " + results.data[0][$e]['e_time_t'] + "H </strong><br/>" + results.data[0][$e]['e_reserve_by'] + "<br/><p2> Attendees: " + results.data[0][$e]['e_attendees'] + " " + results.data[0][$e]['e_other_attendees'] + "</p2></p>";
                                } catch (err) {
                                    $d1 = "";
                                }
                                try {
                                    $d2 = "<p><strong>" + results.data[1][$e]['e_time_f'] + "H - " + results.data[1][$e]['e_time_t'] + "H </strong><br/>" + results.data[1][$e]['e_reserve_by'] + "<br/><p2> Attendees: " + results.data[1][$e]['e_attendees'] + " " + results.data[1][$e]['e_other_attendees'] + "</p2></p>";
                                } catch (err) {
                                    $d2 = "";
                                }
                                try {
                                    $d3 = "<p><strong>" + results.data[2][$e]['e_time_f'] + "H - " + results.data[2][$e]['e_time_t'] + "H </strong><br/>" + results.data[2][$e]['e_reserve_by'] + "<br/><p2> Attendees: " + results.data[2][$e]['e_attendees'] + " " + results.data[2][$e]['e_other_attendees'] + "</p2></p>";
                                } catch (err) {
                                    $d3 = "";
                                }
                                try {
                                    $d4 = "<p><strong>" + results.data[3][$e]['e_time_f'] + "H - " + results.data[3][$e]['e_time_t'] + "H </strong><br/>" + results.data[3][$e]['e_reserve_by'] + "<br/><p2> Attendees: " + results.data[3][$e]['e_attendees'] + " " + results.data[3][$e]['e_other_attendees'] + "</p2></p>";
                                } catch (err) {
                                    $d4 = "";
                                }
                                try {
                                    $d5 = "<p><strong>" + results.data[4][$e]['e_time_f'] + " - " + results.data[4][$e]['e_time_t'] + "H </strong><br/>" + results.data[4][$e]['e_reserve_by'] + "<br/><p2> Attendees: " + results.data[4][$e]['e_attendees'] + " " + results.data[4][$e]['e_other_attendees'] + "</p2></p>";
                                } catch (err) {
                                    $d5 = "";
                                }
                                try {
                                    $d6 = "<p><strong>" + results.data[5][$e]['e_time_f'] + "H - " + results.data[5][$e]['e_time_t'] + "H </strong><br/>" + results.data[5][$e]['e_reserve_by'] + "<br/><p2> Attendees: " + results.data[5][$e]['e_attendees'] + " " + results.data[5][$e]['e_other_attendees'] + "</p2></p>";
                                } catch (err) {
                                    $d6 = "";
                                }

                                $temp = $temp + "<tr align='center' valign='top'><td>" + $d1 + "</td><td>" + $d2 + "</td><td>" + $d3 + "</td><td>" + $d4 + "</td><td>" + $d5 + "</td><td>" + $d6 + "</td></tr>"
                                $e++;


                            }

                            console.log($temp);
                            newWin = window.open("");
                            //table, th, td {border-collapse: collapse; font-size:80%;}
                            newWin.document.write("<html><head><style type='text/css' media='print'>@page { size: landscape; } table, th, td {border-collapse: collapse; font-size: 12px; } p{ font-size: 10px; } p2{ font-size: 8px; }</style></head>" +
                                "<body><div align='left' style='width:20%; float:left;'><img src='contents/images/footer.png' width='100%'/><br/></div><div width='80%' align='left'><h4> &nbsp &nbsp &nbsp &nbsp  &nbsp &nbsp &nbsp &nbsp  &nbsp &nbsp &nbsp &nbsp  &nbsp &nbsp &nbsp &nbsp  &nbsp &nbsp &nbsp &nbsp  &nbsp RESERVATION</h4><h5>  &nbsp &nbsp &nbsp &nbsp &nbsp &nbsp &nbsp &nbsp" + $roomDes + "</h5></div>" +
                                "<table border='1' width='100%'><tr align='center' valign='top' style='background-color:#d9d9d9;'>" + $cal + "</tr>" + $temp + "</table></body></html>");
                            newWin.print();
                            newWin.close();

                        })

                        /*while(6 > $x){
                            $y = $y + "<td valign='top'>05:30H - 06:30H</td>";
                            $x++;
                        }

                        newWin= window.open("");
                        newWin.document.write("<html><head><style type='text/css' media='print'>@page { size: landscape; } table { font-size: 12px; } </style></head>" +
                                "<body><div align='center'><h3>RESERVATION</h3></div><table border='1' width='100%'><tr align='center' valign='top'>" + $cal + "</tr><tr align='center' valign='top'>" + $y + "</tr></table></body></html>");
                        newWin.print();
                        newWin.close();*/


                        return true;
                    }
                }
            }
        });
    }
    /*$scope.events = [];
    $scope.weekConfig = {
        viewType: "Week"

    };
    var nav = new DayPilot.Navigator("nav");
                    nav.showMonths = 1;
                    nav.selectMode = "week";
                    nav.onTimeRangeSelected = function(args) {
                        $scope.dp.startDate = args.start;
                        $scope.dp.update();
                    };
                    nav.init();     


    
    loadEvents();

    var dps = new DayPilot.Scheduler("dps");
    dps.heightSpec = "Parent100Pct";
    // ...
    dps.init();
                
    function loadEvents() {
        adminFactory.eGetSchedules1().then(function(results){
            console.log(results.data);
            $datas = results.data;

            $listLength = $datas.length - 1;
            console.log($listLength);
            $x = 0;
            while($listLength >= $x){
                $scope.events.push({"id": $datas[$x].id, "text": "Reserved by: <br/><strong>" + $datas[$x].e_reserve_by + "</strong><br/>" + $datas[$x].e_remarks, "start": $datas[$x].e_date_f + "T" + $datas[$x].e_time_f + ":00", "end": $datas[$x].e_date_t + "T" + $datas[$x].e_time_t + ":00"})
                $x++;
            }
            
 
          })            
    }*/


    $scheduleData = $scope.met;

    $scope.appointments = $scheduleData;
    $scope.dataList = list;
    $scope.setDate = new Date();
    $scope.drpvalue = "week";



    $scope.schedDetails = function(args) {
        adminFactory.getSchedDay1(args.appointment.e_id).then(function(results) {
            console.log(results.data[0].e_status);
            $dateReserve = moment(results.data[0].e_date_f).format('dddd') + ", " + moment(results.data[0].e_date_f).format('LL');
            //moment($et).format('hh:mm a')
            if (results.data[0].e_status == 'T' && authData.isReception == true) {
                bootbox.dialog({
                    message: "<fieldset><table class='table'>" +
                        "<tr width='100%' style='background-color:#d9d9d9'><td colspan='2'><strong>Appointment Details</strong></td></tr>" +
                        "<tr width='100%'><td width='20%'>Date :</td><td>" + $dateReserve + "</td></tr>" +
                        "<tr width='100%'><td width='20%'> Time :</td><td>" + results.data[0].e_time_f + " - " + results.data[0].e_time_t + "</td></tr>" +
                        "<tr width='100%'><td width='20%'>Room :</td><td>" + results.data[0].e_room_des + "</td></tr>" +
                        "<tr width='100%'><td width='20%'>Reserved by :</td><td>" + results.data[0].e_reserve_by + "</td></tr>" +
                        "<tr width='100%'><td width='20%'>Attendees :</td><td>" + results.data[0].e_attendees + "</td></tr>" +
                        "<tr width='100%'><td width='20%'>Remarks :</td><td>" + results.data[0].e_remarks + "</td></tr>" +
                        "</table></fieldset>",
                    title: "HRIS+",
                    buttons: {
                        yes: {
                            label: "Confirm",
                            className: "btn btn-primary",
                            callback: function() {
                                adminFactory.updateSched(args.appointment.e_id, 'N').then(function(results1) {
                                    $scope.met = [];
                                    $scope.appointments = "";
                                    $scheduleData = "";
                                    console.log($scope.reserveSched.rooms);
                                    adminFactory.eGetSchedules1($scope.reserveSched.rooms).then(function(results) {
                                        console.log(results.data);
                                        $rootScope.eListSchedules = results.data;
                                        $rootScope.isHaveData = results.data.length;

                                        $y = $rootScope.isHaveData - 1;
                                        $x = 0;
                                        $color = 1;
                                        while ($y >= $x) {
                                            if (results.data[$x].e_status == "N") {
                                                $color = 1;
                                            } else {
                                                $color = 2;
                                            }
                                            $st = results.data[$x].e_date_f + "T" + results.data[$x].e_time_f + ":00";
                                            $et = results.data[$x].e_date_t + "T" + results.data[$x].e_time_t + ":00";
                                            $scope.met.push({
                                                id: $x,
                                                resId: $color,
                                                e_id: results.data[$x].id,
                                                Subject: results.data[$x].e_remarks,
                                                StartTime: new Date($st),
                                                EndTime: new Date($et),
                                                Description: results.data[$x].e_reserve_by,
                                                SchedTime: moment($st).format('hh:mm') + " - " + moment($et).format('hh:mm a'),
                                                AllDay: false,
                                                Recurrence: false,
                                                StartTimeZone: "UTC +04:00"
                                            });
                                            $x++;
                                        }
                                        console.log(results.data);
                                        $scheduleData = $scope.met;
                                        reloadObject();
                                        $scope.appointments = $scheduleData;

                                        console.log($scope.appointments);

                                    })
                                    bootbox.alert("Schedule has been confirmed!");

                                })
                            }
                        },
                        no: {
                            label: "Cancel Appointment",
                            className: "btn btn-danger",
                            callback: function() {
                                bootbox.confirm("Are you sure you want to cancel appointment?", function(result) {
                                    if (result == true) {
                                        adminFactory.updateSched(args.appointment.e_id, 'C').then(function(results1) {
                                            $scope.met = [];
                                            $scope.appointments = "";
                                            adminFactory.eGetSchedules1($scope.reserveSched.rooms).then(function(results) {
                                                console.log(results.data);
                                                $rootScope.eListSchedules = results.data;
                                                $rootScope.isHaveData = results.data.length;

                                                $y = $rootScope.isHaveData - 1;
                                                $x = 0;
                                                $color = 1;
                                                while ($y >= $x) {
                                                    if (results.data[$x].e_status == "N") {
                                                        $color = 1;
                                                    } else {
                                                        $color = 2;
                                                    }
                                                    $st = results.data[$x].e_date_f + "T" + results.data[$x].e_time_f + ":00";
                                                    $et = results.data[$x].e_date_t + "T" + results.data[$x].e_time_t + ":00";
                                                    $scope.met.push({
                                                        id: $x,
                                                        resId: $color,
                                                        e_id: results.data[$x].id,
                                                        Subject: results.data[$x].e_remarks,
                                                        StartTime: new Date($st),
                                                        EndTime: new Date($et),
                                                        Description: results.data[$x].e_reserve_by,
                                                        SchedTime: moment($st).format('hh:mm') + " - " + moment($et).format('hh:mm a'),
                                                        AllDay: false,
                                                        Recurrence: false,
                                                        StartTimeZone: "UTC +04:00"
                                                    });
                                                    $x++;
                                                }
                                                console.log(results.data);
                                                reloadObject();
                                                $scope.appointments = $scope.met;


                                            })
                                            bootbox.alert("Schedule has been cancelled!");

                                        })
                                    }
                                });
                            }
                        }
                    }
                })

            } else if (authData.isReception == true) {
                bootbox.dialog({
                    message: "<fieldset><table class='table'>" +
                        "<tr width='100%' style='background-color:#d9d9d9'><td colspan='2'><strong>Appointment Details</strong></td></tr>" +
                        "<tr width='100%'><td width='20%'>Date :</td><td>" + $dateReserve + "</td></tr>" +
                        "<tr width='100%'><td width='20%'> Time :</td><td>" + results.data[0].e_time_f + " - " + results.data[0].e_time_t + "</td></tr>" +
                        "<tr width='100%'><td width='20%'>Room :</td><td>" + results.data[0].e_room_des + "</td></tr>" +
                        "<tr width='100%'><td width='20%'>Reserved by :</td><td>" + results.data[0].e_reserve_by + "</td></tr>" +
                        "<tr width='100%'><td width='20%'>Attendees :</td><td>" + results.data[0].e_attendees + "</td></tr>" +
                        "<tr width='100%'><td width='20%'>Remarks :</td><td>" + results.data[0].e_remarks + "</td></tr>" +
                        "</table></fieldset>",
                    title: "HRIS+",
                    buttons: {
                        yes: {
                            label: "Cancel Appointment",
                            className: "btn btn-danger",
                            callback: function() {
                                bootbox.confirm("Are you sure you want to cancel appointment?", function(result) {
                                    if (result == true) {
                                        adminFactory.updateSched(args.appointment.e_id, 'C').then(function(results1) {
                                            $scope.met = [];
                                            $scope.appointments = "";
                                            adminFactory.eGetSchedules1($scope.reserveSched.rooms).then(function(results) {
                                                console.log(results.data);
                                                $rootScope.eListSchedules = results.data;
                                                $rootScope.isHaveData = results.data.length;

                                                $y = $rootScope.isHaveData - 1;
                                                $x = 0;
                                                $color = 1;
                                                while ($y >= $x) {
                                                    if (results.data[$x].e_status == "N") {
                                                        $color = 1;
                                                    } else {
                                                        $color = 2;
                                                    }
                                                    $st = results.data[$x].e_date_f + "T" + results.data[$x].e_time_f + ":00";
                                                    $et = results.data[$x].e_date_t + "T" + results.data[$x].e_time_t + ":00";
                                                    $scope.met.push({
                                                        id: $x,
                                                        resId: $color,
                                                        e_id: results.data[$x].id,
                                                        Subject: results.data[$x].e_remarks,
                                                        StartTime: new Date($st),
                                                        EndTime: new Date($et),
                                                        Description: results.data[$x].e_reserve_by,
                                                        SchedTime: moment($st).format('hh:mm') + " - " + moment($et).format('hh:mm a'),
                                                        AllDay: false,
                                                        Recurrence: false,
                                                        StartTimeZone: "UTC +04:00"
                                                    });
                                                    $x++;
                                                }
                                                console.log(results.data);
                                                reloadObject();
                                                $scope.appointments = $scope.met;


                                            })
                                            bootbox.alert("Schedule has been cancelled!");

                                        })
                                    }
                                });

                                return true;
                            }
                        },
                        no: {
                            label: "Close",
                            className: "btn btn-primary",
                            callback: function() {

                                return true;
                            }
                        }
                    }
                });
            } else {
                bootbox.dialog({
                    message: "<fieldset><table class='table'>" +
                        "<tr width='100%' style='background-color:#d9d9d9'><td colspan='2'><strong>Appointment Details</strong></td></tr>" +
                        "<tr width='100%'><td width='20%'>Date :</td><td>" + $dateReserve + "</td></tr>" +
                        "<tr width='100%'><td width='20%'> Time :</td><td>" + results.data[0].e_time_f + " - " + results.data[0].e_time_t + "</td></tr>" +
                        "<tr width='100%'><td width='20%'>Room :</td><td>" + results.data[0].e_room_des + "</td></tr>" +
                        "<tr width='100%'><td width='20%'>Reserved by :</td><td>" + results.data[0].e_reserve_by + "</td></tr>" +
                        "<tr width='100%'><td width='20%'>Attendees :</td><td>" + results.data[0].e_attendees + "</td></tr>" +
                        "<tr width='100%'><td width='20%'>Remarks :</td><td>" + results.data[0].e_remarks + "</td></tr>" +
                        "</table></fieldset>",
                    title: "HRIS+",
                    buttons: {
                        no: {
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