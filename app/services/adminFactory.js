app.factory('adminFactory', function($rootScope, $window, $compile, $http, $timeout, $log) {

    var urlBase = 'api/index.php';
    var adminFactory = {};

    adminFactory.doLogin = function(usercode, password) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/login',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'usercode': usercode,
                'userpassword': password
            }
        });
    };

    adminFactory.changePass = function(pass, userID) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/changePass',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'pass': pass,
                'userID': userID
            }
        });
    }

    adminFactory.checkPass = function(pass, userID) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/checkPass',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'pass': pass,
                'userID': userID
            }
        });
    }

    adminFactory.getWorkSched = function(userID) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getWorkSched',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            //data: {'schedID': schedID}
            data: {
                'userID': userID
            }
        });
    }

    adminFactory.getWorkSchedLeave = function(start, end, userID2) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getWorkSchedLeave',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            //data: {'schedID': schedID}
            data: {
                'start': start,
                'end': end,
                'userID2': userID2
            }
        });
    }

    adminFactory.addCWSApp = function(crtid, crtname, crtdate, status, from, to, details, deptcode, divcode, reason, approver) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/addCWSApp',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'crt_id': crtid,
                'crt_name': crtname,
                'crt_date': crtdate,
                'status': status,
                'details': details,
                'cfrom': from,
                'cto': to,
                'deptcode': deptcode,
                'divcode': divcode,
                'reason': reason,
                'approver': approver

            }
        });
    }


    adminFactory.sendEmail = function(subject, crt_name, approver, remarks, link) {
        return $http({
            withCredentials: false,
            method: 'post',
            async: true,
            cache: false,
            url: urlBase + '/sendEmail',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'subject': subject,
                'crt_name': crt_name,
                'approver': approver,
                'remarks': remarks,
                'link': link
            }
        });
    }

    adminFactory.emailPR = function(userName, posID, noRequired, approver, status) {
        return $http({
            withCredentials: false,
            method: 'post',
            async: true,
            cache: false,
            url: urlBase + '/emailPR',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'userName': userName,
                'posID': posID,
                'noRequired': noRequired,
                'approver': approver,
				'status': status
            }
        });
    }

    //emailPRForApproval(rqstr, rqstDate, $scope.userName, $scope.userID, $det['pr_position_des'], $det['pr_num_rqrd']
    adminFactory.emailPRForApproval = function(rqstr, rqstDate, userName, userID, position, numRqrd, compID, rqstrID) {
        return $http({
            withCredentials: false,
            method: 'post',
            async: true,
            cache: false,
            url: urlBase + '/emailPRForApproval',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'rqstr': rqstr,
                'rqstDate': rqstDate,
                'userName': userName,
                'userID': userID,
                'position': position,
                'numRqrd': numRqrd,
                'compID': compID,
				'rqstrID': rqstrID
            }
        });
    }

    adminFactory.printApplication = function(appID) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/printApplication',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'appID': appID
            }
        });
    }

    adminFactory.getCWSList = function(empid, status) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getCWS',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'empID': empid,
                'status': status
            }
        });
    }

    adminFactory.updateCWS = function(id, status) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/updateCWS',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'id': id,
                'status': status
            }
        });
    }

    adminFactory.getCWSDetail = function(id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getCWSDetails',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'id': id
            }
        });
    }

    
    adminFactory.checkCWSForDate = function(empId, checkDate) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/checkCWSForDate',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'empId': empId,
                'checkDate': checkDate
            }
        });
    }


    adminFactory.getAppOT = function(empid, status) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/appOT',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'empID': empid,
                'status': status
            }
        });
    }

    adminFactory.disapproveApplication = function(leaveid, remarks) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/disapproveLeave',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'leaveid': leaveid,
                'remarks': remarks
            }
        });
    }

    //new code
    adminFactory.cancelApplication = function(leaveid, remarks) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/cancelLeave',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'leaveid': leaveid,
                'remarks': remarks
            }
        });
    }

    adminFactory.disapproveSuspensionApplication = function(susID, remarks) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/disapproveSuspension',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'susID': susID,
                'remarks': remarks
            }
        });
    }

    adminFactory.getAppOB = function(empid, status) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/appOB',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'empID': empid,
                'status': status
            }
        });
    };

    adminFactory.addOT = function(cid, cname, cdate, status, employees, approver) {
        console.log(employees);
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/addOTApp',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'crt_by': cid,
                'crt_name': cname,
                'crt_date': cdate,
                'status': status,
                'employees': employees,
                'approver': approver
            }
        });
    }

    adminFactory.dispOT = function(hid) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/dispOT',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'hid': hid
            }
        });
    }

    adminFactory.dispOB = function(hid) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/dispOB',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'hid': hid
            }
        });
    }

    adminFactory.addOB = function(cid, cname, cdate, department, deptcode, divcode, employees, status, approver) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/addOBApp',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'crt_by': cid,
                'crt_name': cname,
                'crt_date': cdate,
                'department': department,
                'deptcode': deptcode,
                'divcode': divcode,
                'employees': employees,
                'status': status,
                'approver': approver
            }
        });
    }

    adminFactory.updateOB = function(hID, status) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/updateOB',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'id': hID,
                'status': status
            }
        });
    };

    adminFactory.getDateToday = function() {
        return $http({
            withCredentials: false,
            method: 'get',
            url: urlBase + '/DateToday'
        });
    };


    adminFactory.getCalendar = function() {
        return $http({
            withCredentials: false,
            method: 'get',
            url: urlBase + '/getCalendar'
        });
    };


    adminFactory.updateOT = function(hID, status) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/updateOT',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'id': hID,
                'status': status
            }
        });
    };

    adminFactory.showOTGroup = function(ids) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/showOTGroup',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'ids': ids
            }
        });
    };

    adminFactory.showOBGroup = function(ids) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/showOBGroup',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'ids': ids
            }
        });
    };

    adminFactory.OTRetrieve = function(dateApproved, status, userID, rtable, rno, user, comp) {
        console.log(comp);
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/OTRetrieve',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'dateApproved': dateApproved,
                'status': status,
                'userID': userID,
                'rtable': rtable,
                'rno': rno,
                'user': user,
                'comp': comp
            }
        });
    }

    adminFactory.OTSubmitPayroll = function(datas, status) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/OTSubmitPayroll',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'datas': datas,
                'status': status
            }
        });
    };

    adminFactory.saveSubmitOT = function(datas) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/saveSubmitOT',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'datas': datas
            }
        });
    };

    adminFactory.getPositions = function(deptID) {
        console.log(deptID);
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/positionList',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'deptID': deptID
            }
        });
    };

    adminFactory.getPR = function(userID, status) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getPR',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'userID': userID,
                'status': status
            }
        });
    };

    adminFactory.submitPR = function(pr, userID, userName, status, approver) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/submitPR',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'pr': pr,
                'userID': userID,
                'userName': userName,
                'status': status,
                'approver': approver
            }
        });
    };

    adminFactory.activeToSubmitPR = function(id, status) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/activeToSubmitPR',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'id': id,
                'status': status
            }
        });
    };


    adminFactory.idntfyRedirect = function(userID) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/idntfyRedirect',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'userID': userID
            }
        });
    }

    adminFactory.updateRedirect = function(red, userID) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/updateRedirect',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'red': red,
                'userID': userID
            }
        });
    }

    adminFactory.getPRApproval = function(userID, rtable, rno, status, isPres) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getPRApproval',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'userID': userID,
                'rtable': rtable,
                'rno': rno,
                'status': status,
                'isPres': isPres
            }
        });
    };

    adminFactory.getPRReports = function(status) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getPRReports',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'status': status
            }
        });
    };

    adminFactory.getAbsentSummary = function(from, to, company) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getAbsentSummary',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'from': from,
                'to': to,
                'company': company
            }
        });
    };

    adminFactory.prDetails = function(id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/prDetails',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'id': id
            }
        });
    }

    //newcode 250207
    adminFactory.updatePR = function(id, status, userName, userID,isConfirmed) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/updatePR',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'id': id,
                'status': status,
                'userName': userName,
                'userID': userID,
                'isConfirmed':isConfirmed,
            }
        });
    }

    // adminFactory.updatePR = function(id, status, userName, userID) {
    //     return $http({
    //         withCredentials: false,
    //         method: 'post',
    //         url: urlBase + '/updatePR',
    //         headers: {
    //             'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
    //         },
    //         data: {
    //             'id': id,
    //             'status': status,
    //             'userName': userName,
    //             'userID': userID
    //         }
    //     });
    // }

    adminFactory.getPRLog = function(id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getPRLog',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'id': id
            }
        });
    }

    adminFactory.applicantDetails = function(id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/applicantDetails',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'appID': id
            }
        });
    }
    adminFactory.updateEPlanner = function(id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/updateEPlanner',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'appID': id
            }
        });
    }

    adminFactory.eGetSchedules = function(date) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/eGetSchedules',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'date': date
            }
        });
    }

    adminFactory.eGetSchedules1 = function(roomID) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/eGetSchedules1',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'roomID': roomID
            }
        });
    }

    adminFactory.eGetRooms = function() {
        return $http({
            withCredentials: false,
            method: 'get',
            url: urlBase + '/eGetRooms',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },

        });
    }

    adminFactory.eAddSched = function(sched, id, name, eStat) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/eAddSched',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'sched': sched,
                'userID': id,
                'userName': name,
                'eStat': eStat
            }
        });
    }

    adminFactory.eAllHumans = function() {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/eAllHumans',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },

        });
    }


    adminFactory.getSchedDay = function(day, room) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getSchedDay',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'day': day,
                'room': room
            }
        });
    }

    adminFactory.getSchedDay1 = function(id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getSchedDay1',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'id': id
            }
        });
    }

    adminFactory.updateSched = function(id, status) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/updateSched',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'id': id,
                'status': status
            }
        });
    }

    adminFactory.submitInterview = function(appID, appName, posID, posDes, feedback, vAccDate, vDes, profLicense, nonProfLicense, studentLicense, remarksLicense, remarksInterview, reco, startDate, salary, userName, userID) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/submitInterview',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'appID': appID,
                'appName': appName,
                'posID': posID,
                'posDes': posDes,
                'feedback': feedback,
                'vAccDate': vAccDate,
                'vDes': vDes,
                'profLicense': profLicense,
                'nonProfLicense': nonProfLicense,
                'studentLicense': studentLicense,
                'remarksLicense': remarksLicense,
                'remarksInterview': remarksInterview,
                'reco': reco,
                'startDate': startDate,
                'salary': salary,
                'userName': userName,
                'userID': userID
            }
        });
    }

    adminFactory.getSchedule = function(userID, dateStart) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getSchedule',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'userID': userID,
                'dateStart': dateStart
            }
        });
    }


    adminFactory.getAppLog = function(id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getAppLog',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'appID': id
            }
        });
    }

    adminFactory.prApplicants = function(id) {

        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/prApplicants',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'id': id
            }
        });
    }

    adminFactory.getAppLeave = function(empid, status) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/appLeave',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'empID': empid,
                'status': status
            }
        });
    };


    adminFactory.getAppSuspension = function(emp_creator, status) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/appSuspension',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'emp_creator': emp_creator,
                'status': status
            }
        });
    };


    adminFactory.sendData = function(arr) {
        return $http({
            method: 'post',
            url: urlBase + '/test',
            data: {
                'arr': arr
            }
        });
    };

    adminFactory.getLeaveBalance = function(empid) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/leaveBalances',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'empID': empid
            }
        });
    };

    adminFactory.getLeaveType = function() {
        return $http.get(urlBase + '/leavetype');
    };

    adminFactory.getNumberOfPendingApplications = function(empid, rtable, isHiring, rno, position) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/countApprovals',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'empcode': empid,
                'rtable': rtable,
                'isHiring': isHiring,
                'rno': rno,
                'position': position
            }
        });
    };

    adminFactory.addLeave = function(empcode, empname, cdate, empdiv, type, fdate, tdate, days, reason, status, deptcode, divcode, brkDays, approver, vlCategory) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/addleave',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'empcode': empcode,
                'empname': empname,
                'cdate': cdate,
                'empdiv': empdiv,
                'type': type,
                'fdate': fdate,
                'tdate': tdate,
                'days': days,
                'reason': reason,
                'status': status,
                'deptcode': deptcode,
                'divcode': divcode,
                'brkDays': brkDays,
                'approver': approver,
                'vlCategory': vlCategory
            }
        });
    };

    adminFactory.getLeaveDaysBrkdwn = function(hdrID) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getLeaveDaysBrkdwn',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'hdrID': hdrID
            }
        });
    }
 adminFactory.getSuspensionDaysBrkdwn = function(hdrID) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getSuspensionDaysBrkdwn',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'hdrID': hdrID
            }
        });
    }

    adminFactory.updateLeave = function(lvID, dfrom, dto, days, status, reason) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/updateLeave',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'leaveID': lvID,
                'dateFrom': dfrom,
                'dateTo': dto,
                'days': days,
                'status': status,
                'reason': reason
            }
        });
    }

    adminFactory.updateSuspension = function(ssID, dfrom, dto, days, status, reason) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/updateSuspension',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'suspensionID': ssID,
                'dateFrom': dfrom,
                'dateTo': dto,
                'days': days,
                'status': status,
                'reason': reason
            }
        });
    }

    adminFactory.approveApplication = function(leaveID, leaveDays, leaveType, status, remarks, userID, userName, dept, rqstrID, det, reason) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/approveApplication',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'leaveID': leaveID,
                'leaveDays': leaveDays,
                'leaveType': leaveType,
                'status': status,
                'remarks': remarks,
                'userID': userID,
                'userName': userName,
                'dept': dept,
                'rqstrID': rqstrID,
                'det': det,
                'reason': reason
            }
        });
    };

    adminFactory.approveSuspensionApplication = function(susID, susDays, susType, status, remarks, userID, userName, dept, rqstrID, det, reason) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/approveSuspensionApplication',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'susID': susID,
                'susDays': susDays,
                'susType': susType,
                'status': status,
                'remarks': remarks,
                'userID': userID,
                'userName': userName,
                'dept': dept,
                'rqstrID': rqstrID,
                'det': det,
                'reason': reason
            }
        });
    };

    adminFactory.getMyEmployeeList = function(rtable, rno, userID) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/myempList',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'userID': userID,
                'rtable': rtable,
                'rno': rno
            }
        });
    };

    adminFactory.getEmployeeList = function(empid) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/empList',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'empID': empid
            }
        });
    };

    adminFactory.getPersonalInfo = function(empid) {
        return $http({
            withCredentials: false,
            method: 'post',
            async: true,
            cache: false,
            url: urlBase + '/personalInfo',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'empID': empid
            }
        });
    };
    adminFactory.getFamilyMembers = function(empid) {
        return $http({
            withCredentials: false,
            method: 'post',
            async: true,
            cache: false,
            url: urlBase + '/famMembers',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'empID': empid
            }
        });
    };
    adminFactory.getEmpRecord = function(empid) {
        return $http({
            withCredentials: false,
            method: 'post',
            async: true,
            cache: false,
            url: urlBase + '/empRecord',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'empID': empid
            }
        });
    };
    adminFactory.getEducationalAttainment = function(empid) {
        return $http({
            withCredentials: false,
            method: 'post',
            async: true,
            cache: false,
            url: urlBase + '/educAttain',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'empID': empid
            }
        });
    };

    adminFactory.getCertAttainment = function(empid) {
        return $http({
            withCredentials: false,
            method: 'post',
            async: true,
            cache: false,
            url: urlBase + '/certAttain',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'empID': empid
            }
        });
    };

    adminFactory.getEmpHistory = function(empid) {
        return $http({
            withCredentials: false,
            method: 'post',
            async: true,
            cache: false,
            url: urlBase + '/getEmpHistory',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'empID': empid
            }
        });
    };

    adminFactory.getEmpAward = function(empid) {
        return $http({
            withCredentials: false,
            method: 'post',
            async: true,
            cache: false,
            url: urlBase + '/getEmpAward',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'empID': empid
            }
        });
    };

    adminFactory.getEmpDisciplinary = function(empid) {
        return $http({
            withCredentials: false,
            method: 'post',
            async: true,
            cache: false,
            url: urlBase + '/getEmpDisciplinary',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'empID': empid
            }
        });
    };

    adminFactory.getTest = function() {
        return $http(urlBase + '/personalInfo', {
            headers: {
                'Content-type': 'application/json'
            }
        });
    };

    adminFactory.getAllEmployees = function() {
        return $http({
            withCredentials: false,
            method: 'get',
            url: urlBase + '/getAllEmployees',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            }
        });
    }

    adminFactory.retrieveApplication = function(appType, fdate, tdate, empID) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/retrieveApplication',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'appType': appType,
                'fdate': fdate,
                'tdate': tdate,
                'empID': empID
            }
        });
    }


    ////////////////////////////////////////////////////////
    adminFactory.getOBApprovals = function(status, rtable, rno, userID) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/OBApprovals',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'status': status,
                'rtable': rtable,
                'rno': rno,
                'userID': userID
            }
        });
    };

    adminFactory.getOBDetails = function(id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/OBDetails',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'appID': id
            }
        });
    }

    adminFactory.cancelOB = function(id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/cancelOB',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'id': id
            }
        });
    }

    adminFactory.cancelOT = function(id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/cancelOT',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'id': id
            }
        });
    }

    adminFactory.getOBDetailsHist = function(id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/OBDetailsHist',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'appID': id
            }
        });
    }

    adminFactory.getLeaveApprovals = function(rtable, rno, userID) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/leaveApprovals',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'rtable': rtable,
                'rno': rno,
                'userID': userID
            }
        });
    }

    adminFactory.getSuspensionApprovals = function(rtable, rno, userID) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/suspensionApprovals',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'rtable': rtable,
                'rno': rno,
                'userID': userID
            }
        });
    }

    adminFactory.getApplicantApprovals = function(rtable, rno, userID) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getApplicantApprovals',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'rtable': rtable,
                'rno': rno,
                'userID': userID
            }
        });
    }

    adminFactory.getOTApprovals = function(status, rtable, rno, userID) {
        console.log(status);

        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/OTApprovals',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'status': status,
                'rtable': rtable,
                'rno': rno,
                'userID': userID
            }
        });
    }

    adminFactory.getOTClosed = function(userID) {

        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getOTClosed',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'userID': userID

            }
        });
    }

    adminFactory.getAllOTClosed = function(refno) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getAllOTClosed',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'refno': refno
            }
        });
    }

    adminFactory.getOTDetails = function(id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/OTDetails',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'appID': id
            }
        });
    }

    adminFactory.getOTDetailsHist = function(id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/OTDetailsHist',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'appID': id
            }
        });
    }

    /*adminFactory.actionOT = function(otID, status, hdrID, remarks, userID, userName, dept){
        return $http({
            withCredentials: false,
            method:'post',
            url: urlBase + '/OTAction',
            headers: {'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'},
            data: {'otID': otID,
                'status': status,
                'hdrID': hdrID,
                'remarks': remarks,
                'userID': userID,
                'userName': userName,
                'dept': dept
            }
        });
    }*/

    adminFactory.actionOB = function(passedOB, failedOB, userID, userName, dept) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/OBAction',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'passedOB': passedOB,
                'failedOB': failedOB,
                'userID': userID,
                'userName': userName,
                'dept': dept
            }
        });
    }

    adminFactory.actionOT = function(passedOT, failedOT, userID, userName, dept) {
        console.log(passedOT, failedOT, userID, userName, dept);
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/OTAction',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                /*'otID': otID,
                'status': status,
                'hdrID': hdrID,
                'remarks': remarks,*/
                'passedOT': passedOT,
                'failedOT': failedOT,
                'userID': userID,
                'userName': userName,
                'dept': dept
            }
        });
    }

    adminFactory.actionCWS = function(id, status, remarks, userID, userName, dept) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/CWSAction',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'id': id,
                'status': status,
                'remarks': remarks,
                'userID': userID,
                'userName': userName,
                'dept': dept
            }
        });
    }

    adminFactory.getCWSApprovals = function(rtable, rno, userID) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getCWSApprovals',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'rtable': rtable,
                'rno': rno,
                'userID': userID
            }
        });
    }

    adminFactory.getSuspensionApplicationDetails = function(susID) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/suspensionAppDetails',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'susID': susID
            }
        });
    }

    adminFactory.getLeaveApplicationDetails = function(leaveID) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/leaveAppDetails',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'leaveID': leaveID
            }
        });
    }

    adminFactory.getLeaveAttachments = function(leaveID) {
        console.log(leaveID);
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getLeaveAttachments',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'leaveID': leaveID
            }
        });
    }

    adminFactory.getSuspensionAttachments = function(susID) {
        console.log(susID);
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getSuspensionAttachments',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'susID': susID
            }
        });
    }

    adminFactory.getDepartment = function(rtable, rno) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getDepartment',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'rtable': rtable,
                'rno': rno
            }
        });
    }

    adminFactory.getCWSseries = function(refno) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/cwsSeries',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'refno': refno
            }
        });
    }

    adminFactory.getOBseries = function(refno) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/obSeries',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'refno': refno
            }
        });
    }

    adminFactory.getLOAseries = function(refno) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/loaSeries',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'refno': refno
            }
        });
    }

    adminFactory.getSUSseries = function(refno) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/susSeries',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'refno': refno
            }
        });
    }

    adminFactory.cwsReports = function(from, to, status, sect, div, dept, comp) {

        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/cwsReports',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'from': from,
                'to': to,
                'status': status,
                'sect': sect,
                'div': div,
                'dept': dept,
                'comp': comp
            }
        });
    }

    adminFactory.leaveReports = function(from, to, status, sect, div, dept, comp) {

        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/leaveReports',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'from': from,
                'to': to,
                'status': status,
                'sect': sect,
                'div': div,
                'dept': dept,
                'comp': comp
            }
        });
    }
    
    adminFactory.suspensionReports = function(from, to, status, sect, div, dept, comp) {

        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/suspensionReports',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'from': from,
                'to': to,
                'status': status,
                'sect': sect,
                'div': div,
                'dept': dept,
                'comp': comp
            }
        });
    }

    adminFactory.obReports = function(from, to, status, sect, div, dept, comp) {

        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/obReports',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'from': from,
                'to': to,
                'status': status,
                'sect': sect,
                'div': div,
                'dept': dept,
                'comp': comp
            }
        });
    }

    adminFactory.otReports = function(from, to, status, sect, div, dept, comp) {

        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/otReports',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'from': from,
                'to': to,
                'status': status,
                'sect': sect,
                'div': div,
                'dept': dept,
                'comp': comp
            }
        });
    }

    adminFactory.attendanceReports = function(search, sect, div, dept, comp){
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/attendanceReports',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'search': search,
                'sect': sect,
                'div': div,
                'dept': dept,
                'comp': comp
            }
        });
    }

    adminFactory.departmentList = function(ccode) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/departmentList',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'ccode': ccode
            }
        });
    }

    adminFactory.divisionList = function(ccode) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/divisionList',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'ccode': ccode
            }
        });
    }
    adminFactory.sectionList = function(ccode) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/sectionList',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'ccode': ccode
            }
        });
    }

    adminFactory.companyList = function(ccode) {
        return $http({
            withCredentials: false,
            method: 'get',
            url: urlBase + '/companyList'
        });
    }

    adminFactory.getposSpecs = function(id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getposSpecs',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'id': id
            }
        });
    }

    adminFactory.getReporting = function(id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getReporting',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'id': id
            }
        });
    }

    /////////////////////////////////HIRING APPLICATION////////////////////////////////////////////////////

    adminFactory.addApplicant = function(personal, family, famLength, education, educLength, scholar, schoLength, license, liceLength, other, workingexp, workLength, trainings, trainLength, personalref, prefLength, img, rqmts) {

        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/addApplicant',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'personal': personal,
                'family': family,
                'famLength': famLength,
                'education': education,
                'educLength': educLength,
                'scholar': scholar,
                'schoLength': schoLength,
                'license': license,
                'liceLength': liceLength,
                'other': other,
                'workingexp': workingexp,
                'workLength': workLength,
                'trainings': trainings,
                'trainLength': trainLength,
                'personalref': personalref,
                'prefLength': prefLength,
                'img': img,
                'rqmts': rqmts
            }
        });
    }

    adminFactory.testImage = function(pict) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/testImage',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'pict': pict
            }
        });
    }

    adminFactory.getAttendanceLog = function(emp_code, lname) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getAttendanceLog',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'emp_code': emp_code,
                'lname': lname
            }
        });
    }

    adminFactory.getAttendanceLogDay = function(emp_code, day, lname) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getAttendanceLogDay',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'emp_code': emp_code,
                'day': day,
                'lname': lname
            }
        });
    }

    adminFactory.getAttendanceLogDay2 = function(emp_code, day) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getAttendanceLogDay2',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'emp_code': emp_code,
                'day': day
            }
        });
    }

    adminFactory.getAllAttendanceLogs = function(from, to, company) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getAllAttendanceLogs',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'from': from,
                'to': to,
                'company': company
            }
        });
    }

    adminFactory.getAttendanceLogToday = function() {
        return $http({
            withCredentials: false,
            method: 'get',
            url: urlBase + '/getAttendanceLogToday',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            }
        });
    }

    adminFactory.getAttendanceLogTodayCCU = function() {
        return $http({
            withCredentials: false,
            method: 'get',
            url: urlBase + '/getAttendanceLogTodayCCU',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            }
        });
    }

    adminFactory.getAttendanceLogTodayCebu = function() {
        return $http({
            withCredentials: false,
            method: 'get',
            url: urlBase + '/getAttendanceLogTodayCebu',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            }
        });
    }

    adminFactory.getEmployeesCompany = function() {
        return $http({
            withCredentials: false,
            method: 'get',
            url: urlBase + '/getEmployeesCompany',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            }
        });
    }

    adminFactory.getComp201 = function(emp_code, company) {

        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getComp201',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'emp_code': emp_code,
                'company': company
            }
        });
    }

    adminFactory.getReward = function(emp_code, company) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getReward',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'emp_code': emp_code,
                'company': company
            }
        });
    }

    adminFactory.getEmpCalendar = function(emp_code, company) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getEmpCalendar',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'emp_code': emp_code,
                'company': company
            }
        });
    }

    adminFactory.getEmpSched = function(group_code, company) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getEmpSched',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'group_code': group_code,
                'company': company
            }
        });
    }

    adminFactory.getOffense = function(emp_code, company) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getOffense',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'emp_code': emp_code,
                'company': company
            }
        });
    }

    adminFactory.getEmploymentRecord = function(emp_code, company) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getEmploymentRecord',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'emp_code': emp_code,
                'company': company
            }
        });
    }

    adminFactory.getEmp201 = function(emp_code, company) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getEmp201',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'emp_code': emp_code,
                'company': company
            }
        });
    }
    adminFactory.getFamily = function(emp_code, company) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getFamily',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'emp_code': emp_code,
                'company': company
            }
        });
    }

    adminFactory.getEducAttains = function(emp_code, company) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getEducAttains',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'emp_code': emp_code,
                'company': company
            }
        });
    }

    adminFactory.getLicense = function(emp_code, company) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getLicense',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'emp_code': emp_code,
                'company': company
            }
        });
    }

    adminFactory.emailOTBlocked = function(emp_code, userName, names) {
        console.log(emp_code, userName);
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/emailOTBlocked',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'emp_code': emp_code,
                'userName': userName,
                'names': names
            }
        });
    }

    adminFactory.emailUnblockedOT = function(emp_code, userName, names) {
        console.log(emp_code, userName);
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/emailUnblockedOT',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'emp_code': emp_code,
                'userName': userName,
                'names': names
            }
        });
    }

    adminFactory.updateChange = function(id, table, col, val, idCol) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/updateChange',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'id': id,
                'table': table,
                'col': col,
                'val': val,
                'idCol': idCol
            }
        });
    }

    adminFactory.getBlocked = function(appType, fdate, tdate, emp_name) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getBlocked',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'fdate': fdate,
                'tdate': tdate,
                'emp_name': emp_name,
                'appType': appType
            }
        });
    }

    adminFactory.getApplications = function(searchData){
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getApplications',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'searchData': searchData
            }
        });
    }

    adminFactory.getApprovers = function() {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getApprovers',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            }
        });
    }

    adminFactory.countPendingActualOT = function(fdate, tdate, userID, rtable, rno) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/countPendingActualOT',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'fdate': fdate,
                'tdate': tdate,
                'userID': userID,
                'rtable': rtable,
                'rno': rno
            }
        });
    }

    adminFactory.getPendingActualOT = function(fdate, tdate, userID, rtable, rno) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getPendingActualOT',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'fdate': fdate,
                'tdate': tdate,
                'userID': userID,
                'rtable': rtable,
                'rno': rno
            }
        });
    }

    adminFactory.getEmpName = function(emp_code) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getEmpName',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'emp_code': emp_code
            }
        });
    }

    adminFactory.isHoliday = function(date) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/isHoliday',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'date': date
            }
        });
    }

    adminFactory.getManagers = function() {
        return $http({
            withCredentials: false,
            method: 'get',
            url: urlBase + '/getManagers',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            }
        });
    }

    adminFactory.getRemarks = function(emp_code, date) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getRemarks',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'emp_code': emp_code,
                'date': date
            }
        });
    }

    adminFactory.getAGMList = function(emp_code) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getAGMList',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'emp_code': emp_code
            }
        });
    }
   

    adminFactory.getPMA = function(emp_code, company) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getPMA',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'emp_code': emp_code,
                'company': company
            }
        });
    }

    adminFactory.getPMES = function(emp_code, company) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getPMES',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'emp_code': emp_code,
                'company': company
            }
        });
    }

    adminFactory.getTraining = function(emp_code, company) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getTraining',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'emp_code': emp_code,
                'company': company
            }
        });
    }

    adminFactory.getCompany = function(id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getCompany',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'id': id
            }
        });
    }

    adminFactory.getDeptAssigned = function(emp_code) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getDeptAssigned',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'emp_code': emp_code
            }
        });
    }

    adminFactory.getMyEmployeeList2 = function(emp_code) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getMyEmployeeList2',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'emp_code': emp_code
            }
        });
    }

    adminFactory.sendOTPayroll = function(emp_code, ot_hours, ot_date, payroll) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/sendOTPayroll',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'emp_code': emp_code,
                'ot_hours': ot_hours,
                'ot_date': ot_date,
                'payroll': payroll
            }
        });
    }

    adminFactory.getPMESCompetencies = function(app_level, id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getPMESCompetencies',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'app_level': app_level,
                'id': id
            }
        });
    }

    adminFactory.getPMESRoles = function(app_level) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getPMESRoles',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'app_level': app_level
            }
        });
    }

    adminFactory.saveProfile = function(profile, roles, competenciesList) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/saveProfile',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'profile': profile,
                'roles': roles,
                'competenciesList': competenciesList
            }
        });
    }

    adminFactory.submitProfile = function(profile, roles, competenciesList) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/submitProfile',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'profile': profile,
                'roles': roles,
                'competenciesList': competenciesList
            }
        });
    }

    adminFactory.getDepartmentList = function(rtable, rno, id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getDepartmentList',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'rtable': rtable,
                'rno': rno,
                'id': id
            }
        });
    }

    adminFactory.getDivisionList = function(id, div_id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getDivisionList',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'id': id,
                'div_id': div_id
            }
        });
    }

    adminFactory.getDepartmentList2 = function() {
        return $http({
            withCredentials: false,
            method: 'get',
            url: urlBase + '/getDepartmentList2',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            }
        });
    }

    adminFactory.getDivisionList2 = function() {
        return $http({
            withCredentials: false,
            method: 'get',
            url: urlBase + '/getDivisionList2',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            }
        });
    }

    adminFactory.getPositionList = function(id, pos_id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getPositionList',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'id': id,
                'pos_id': pos_id
            }
        });
    }

    adminFactory.getPositionList2= function(dept_id,div_id,pos_id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getPositionList2',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'dept_id': dept_id,
                'div_id' : div_id,
                'pos_id': pos_id
            }
        });
    }
    adminFactory.getPMESList = function(emp_code, status) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getPMESList',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'emp_code': emp_code,
                'status': status
            }
        });
    }
    adminFactory.getPMESPositionProfile = function(id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getPMESPositionProfile',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'id': id
            }
        });
    }
    adminFactory.getPMESProfileWorkActivity = function(role_id, transaction_no) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getPMESProfileWorkActivity',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'role_id': role_id,
                'transaction_no': transaction_no
            }
        });
    }
    adminFactory.PMESProfileChangeStatus = function(profile_id, status, updated_by_id, updated_by_name, remarks, category, approver) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/PMESProfileChangeStatus',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'profile_id': profile_id,
                'status': status,
                'updated_by_id': updated_by_id,
                'updated_by_name': updated_by_name,
                'remarks': remarks,
                'category': category,
                'approver': approver
            }
        });
    }

    adminFactory.getPMESMyApproval = function(rtable, rno, userID, status) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getPMESMyApproval',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'rtable': rtable,
                'rno': rno,
                'userID': userID,
                'status': status
            }
        });
    }

    adminFactory.getPMESMyApprovalEvaluation = function(rtable, rno, userID, status) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getPMESMyApprovalEvaluation',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'rtable': rtable,
                'rno': rno,
                'userID': userID,
                'status': status
            }
        });
    }

    adminFactory.saveCurrentProfile = function(profile_id, profile, roles, competenciesList) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/saveCurrentProfile',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'profile_id': profile_id,
                'profile': profile,
                'roles': roles,
                'competenciesList': competenciesList
            }
        });
    }

    adminFactory.getmyHead = function(emp_code) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getmyHead',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'emp_code': emp_code
            }
        });
    }

    adminFactory.deleteWorkActivity = function(id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/deleteWorkActivity',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'id': id
            }
        });
    }

    adminFactory.getDeptPosProfile = function(emp_code, status) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getDeptPosProfile',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'emp_code': emp_code,
                'status': status
            }
        });
    }

    adminFactory.dtrChangeMode = function(dtr_code, dtr_date, dtr_time, dtr_mode, dtr_company) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/dtrChangeMode',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'dtr_code': dtr_code,
                'dtr_date': dtr_date,
                'dtr_time': dtr_time,
                'dtr_mode': dtr_mode,
                'dtr_company': dtr_company
            }
        });
    }

    adminFactory.getProfileWorkActivities = function(transaction_no, competency_id) {
        console.log(transaction_no, competency_id);
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getProfileWorkActivities',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'transaction_no': transaction_no,
                'competency_id': competency_id,
            }
        });
    }

    adminFactory.saveEvaluation = function(evaluation, competencies, section3) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/saveEvaluation',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "evaluation": evaluation,
                "competencies": competencies,
                "section3": section3
            }
        });
    }

    adminFactory.updateEvaluation = function(evaluation, competencies, section3, evaluation_id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/updateEvaluation',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "evaluation": evaluation,
                "competencies": competencies,
                "section3": section3,
                "evaluation_id": evaluation_id
            }
        });
    }

    adminFactory.getEvaluationDetails = function(evaluation_id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getEvaluationDetails',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "evaluation_id": evaluation_id
            }
        });
    }


    adminFactory.getEvaluationList = function(emp_code, status) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getEvaluationList',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "emp_code": emp_code,
                "status": status
            }
        });
    }

    adminFactory.getApprovedEvaluation = function(emp_code, status, poslvl) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getApprovedEvaluation',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "emp_code": emp_code,
                "status": status,
                "poslvl": poslvl
            }
        });
    }

    adminFactory.getMyApprovedEvaluation = function(emp_code, status) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getMyApprovedEvaluation',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "emp_code": emp_code,
                "status": status
            }
        });
    }


    adminFactory.changeEvaluationStatus = function(evaluation_id, emp_code, emp_name, remarks, status, approver) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/changeEvaluationStatus',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "evaluation_id": evaluation_id,
                "emp_code": emp_code,
                "emp_name": emp_name,
                "remarks": remarks,
                "status": status,
                "approver": approver
            }
        });
    }

    adminFactory.getApprovedPositionProfiles = function(userID, status) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getApprovedPositionProfiles',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "userID": userID,
                "status": status
            }
        });
    }

    adminFactory.getMyEmployees = function(emp_code) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getMyEmployees',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "emp_code": emp_code
            }
        });
    }

    adminFactory.getLeaveRemarks = function(emp_code, fdate, tdate) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getLeaveRemarks',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "emp_code": emp_code,
                "fdate": fdate,
                "tdate": tdate
            }
        });
    }

    adminFactory.getOBRemarks = function(emp_code, date) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getOBRemarks',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "emp_code": emp_code,
                "date": date
            }
        });
    }

    adminFactory.getAllHoliday = function(emp_code, fdate, tdate) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getAllHoliday',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            data: {
                'emp_code': emp_code,
                'fdate': fdate,
                'tdate': tdate
            }
        });
    }

    adminFactory.getEvaluationConcur = function(emp_code) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getEvaluationConcur',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "emp_code": emp_code
            }
        });
    }

    adminFactory.getEvaluationDiscussion = function(emp_code) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getEvaluationDiscussion',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "emp_code": emp_code
            }
        });
    }

    adminFactory.getEvaluators = function() {
        return $http({
            withCredentials: false,
            method: 'get',
            url: urlBase + '/getEvaluators',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            }
        });
    }
    adminFactory.getPositionTitles = function() {
        return $http({
            withCredentials: false,
            method: 'get',
            url: urlBase + '/getPositionTitles',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            }
        });
    }

    adminFactory.getPMESApprovers = function() {
        return $http({
            withCredentials: false,
            method: 'get',
            url: urlBase + '/getPMESApprovers',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            }
        });
    }

    adminFactory.ePMESReport = function(search) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/ePMESReport',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "search": search
            }
        });
    }
    adminFactory.PMESReport1 = function(search) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/PMESReport1',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "search": search
            }
        });
    }

    adminFactory.PMESReport2 = function(search, emps) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/PMESReport2',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "search": search,
                "emps": emps
            }
        });
    }



    adminFactory.bellChartData = function(array) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/bellChartData',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "array": array
            }
        });
    }
    adminFactory.getCompetencyData = function(evaluation_id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getCompetencyData',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "evaluation_id": evaluation_id
            }
        });
    }
    adminFactory.getEvalHdr = function(evaluation_id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getEvalHdr',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "evaluation_id": evaluation_id
            }
        });
    }

    adminFactory.deletePositionProfile = function(id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/deletePositionProfile',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "id": id
            }
        });
    }
    adminFactory.deleteEvaluation = function(id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/deleteEvaluation',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "id": id
            }
        });
    }
    adminFactory.getPMESDoc = function(company, level) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getPMESDoc',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "company": company,
                "level": level
            }
        });
    }
    adminFactory.getProfileAssignee = function(id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getProfileAssignee',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "id": id
            }
        });
    }
    //ADMIN
    adminFactory.getAllUsers = function() {
        return $http({
            withCredentials: false,
            method: 'get',
            url: urlBase + '/getAllUsers',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            }
        });
    }
    adminFactory.getEmploymentStatus = function() {
        return $http({
            withCredentials: false,
            method: 'get',
            url: urlBase + '/getEmploymentStatus',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            }
        });
    }
    adminFactory.getAllPositions = function() {
        return $http({
            withCredentials: false,
            method: 'get',
            url: urlBase + '/getAllPositions',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            }
        });
    }


    adminFactory.getAllPositions3 = function() {
        return $http({
            withCredentials: false,
            method: 'get',
            url: urlBase + '/getAllPositions3',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            }
        });
    }

    adminFactory.getAllPositionsLvl = function() {
        return $http({
            withCredentials: false,
            method: 'get',
            url: urlBase + '/getAllPositionsLvl',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            }
        });
    }
    adminFactory.getAllPositions2 = function() {
        return $http({
            withCredentials: false,
            method: 'get',
            url: urlBase + '/getAllPositions2',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            }
        });
    }
    adminFactory.getBranch = function() {
        return $http({
            withCredentials: false,
            method: 'get',
            url: urlBase + '/getBranch',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            }
        });
    } 
    adminFactory.getSalaryAccess = function() {
        return $http({
            withCredentials: false,
            method: 'get',
            url: urlBase + '/getSalaryAccess',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            }
        });
    } 
    // adminFactory.getSalaryAccess = function() {
    //     return $http({
    //         withCredentials: false,
    //         method: 'get',
    //         url: urlBase + '/getSalaryAccess',
    //         headers: {
    //             'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
    //         }
    //     });
    // }
    adminFactory.updateUserData = function(col, emp_code, newVal) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/updateUserData',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "col": col,
                "emp_code": emp_code,
                "newVal": newVal
            }
        });
    }
 
    adminFactory.updateRelData = function(col, id, newVal) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/updateRelData',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "col": col,
                "id": id,
                "newVal": newVal
            }
        });
    }
 
    adminFactory.updCrossoverStatus = function(col, id, newVal) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/updCrossoverStatus',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "col": col,
                "id": id,
                "newVal": newVal
            }
        });
    }
 
    adminFactory.deleteUserData = function(id, category) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/deleteUserData',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "id": id,
                "category": category
            }
        });
    }
    
    adminFactory.deleteCalendar = function(id, category) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/deleteCalendar',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "id": id,
                "category": category
            }
        });
    }
    
    adminFactory.getCompanies = function(id) {
        return $http({
            withCredentials: false,
            method: 'get',
            url: urlBase + '/getCompanies',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            }
        });
    }
    adminFactory.getDepartments = function(id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getDepartments',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "id": id
            }
        });
    }
    adminFactory.getDivisions = function(id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getDivisions',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "id": id
            }
        });
    }
    adminFactory.getSections = function(id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getSections',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "id": id
            }
        });
    }
    adminFactory.buildTO = function(comp_id, dept_id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/buildTO',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "comp_id": comp_id,
                "dept_id": dept_id
            }
        });
    }
    adminFactory.getPositionData = function(id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getPositionData',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "id": id
            }
        });
    }
    adminFactory.getAllDepartments = function() {
        return $http({
            withCredentials: false,
            method: 'get',
            url: urlBase + '/getAllDepartments',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            }
        });
    }
    adminFactory.getAllDivisions = function() {
        return $http({
            withCredentials: false,
            method: 'get',
            url: urlBase + '/getAllDivisions',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            }
        });
    }
    adminFactory.getAllSections = function() {
        return $http({
            withCredentials: false,
            method: 'get',
            url: urlBase + '/getAllSections',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            }
        });
    }
    adminFactory.getAllApprovers = function() {
        return $http({
            withCredentials: false,
            method: 'get',
            url: urlBase + '/getAllApprovers',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            }
        });
    }
    adminFactory.saveEmployeeRecord = function(employee_record) {
        console.log(employee_record);
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/saveEmployeeRecord',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "employee_record": employee_record
            }
        });
    }
    
    // Generic function for any approval type
    adminFactory.getPendingApprovalCount = function(empCode, oldApproverId, approvalType) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getPendingApprovalCount',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "empCode": empCode,
                "oldApproverId": oldApproverId,
                "approvalType": approvalType
            }
        });
    }
    
    adminFactory.updatePendingApprovers = function(empCode, oldApproverId, newApproverId, approvalType) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/updatePendingApprovers',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "empCode": empCode,
                "oldApproverId": oldApproverId,
                "newApproverId": newApproverId,
                "approvalType": approvalType
            }
        });
    }
    
    adminFactory.getBldupDatasource = function() {
        return $http({
            withCredentials: false,
            method: 'get',
            url: urlBase + '/getBldupDatasource',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            }
        });
    }
    
    adminFactory.getEmpDetailsFromPayroll = function(emp_code, database,pma) {

        if(pma){
           pmaData = 1;
        }else{
           pmaData = 0;
        }

        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getEmpDetailsFromPayroll',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "emp_code": emp_code,
                "database": database,
                "pmaData": pmaData
            }
        });
    }
    adminFactory.resetPassword = function(emp_code) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/resetPassword',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "emp_code": emp_code
            }
        });
    }
    adminFactory.mimicAccount = function(emp_code, u_type) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/mimicAccount',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "emp_code": emp_code,
                "u_type": u_type
            }
        });
    }
    adminFactory.uploadFile = function(file, name) {
        console.log(file, name);
        var fd = new FormData();
        fd.append('file', file);
        fd.append('name', name);

        return $http.post(urlBase + '/uploadFile', fd, {
            transformRequest: angular.identity,
            headers: {
                'Content-Type': undefined
            }
        })
    }
    adminFactory.uploadLeaveFile = function(file, name, emp_code, leave_id) {
        console.log(file, name, emp_code);
        var fd = new FormData();
        fd.append('file', file);
        fd.append('name', name);
        fd.append('emp_code', emp_code);
        fd.append('leave_id', leave_id);

        return $http.post(urlBase + '/uploadLeaveFile', fd, {
            transformRequest: angular.identity,
            headers: {
                'Content-Type': undefined
            }
        })
    }
    /////////Applicant List/////////////
    adminFactory.getApplicantList = function() {
        return $http({
            withCredentials: false,
            method: 'get',
            url: urlBase + '/getApplicantList',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            }
        });
    }
    adminFactory.getApplicantListFA = function(id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getApplicantListFA',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "id": id
            }
        });
    }
    
    // adminFactory.getApplicantListFA = function() {
    //     return $http({
    //         withCredentials: false,
    //         method: 'get',
    //         url: urlBase + '/getApplicantListFA',
    //         headers: {
    //             'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
    //         }
    //     });
    // }
    adminFactory.getApplicationBuildUps = function() {
        return $http({
            withCredentials: false,
            method: 'get',
            url: urlBase + '/getApplicationBuildUps',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            }
        });
    }
    adminFactory.getApplicantDetails = function(id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getApplicantDetails',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "id": id
            }
        });
    }

    adminFactory.saveAnnouncement = function(file, announcementDetails) {
        console.log(file, announcementDetails);
        var fd = new FormData();
        fd.append('file', file);
        fd.append('id', announcementDetails['id']);
        fd.append('title', announcementDetails['title']);
        fd.append('description', announcementDetails['description']);
        fd.append('event_date', announcementDetails['event_date']);
        fd.append('start_date', announcementDetails['start_date']);
        fd.append('expiry_date', announcementDetails['expiry_date']);
        fd.append('emp_code', announcementDetails['emp_code']);
        fd.append('requested_by', announcementDetails['requested_by']);
        fd.append('approved_by', announcementDetails['approved_by']);

        return $http.post(urlBase + '/saveAnnouncement', fd, {
            transformRequest: angular.identity,
            headers: {
                'Content-Type': undefined
            }
        })
    }
    adminFactory.deleteAnnouncement = function(id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/deleteAnnouncement',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "id": id
            }
        });
    }
    adminFactory.getAnnouncements = function() {
        return $http({
            withCredentials: false,
            method: 'get',
            url: urlBase + '/getAnnouncements',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            }
        });
    }
    adminFactory.getPositions2 = function(lvl, id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getPositions2',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "lvl": lvl,
                "id": id
            }
        });
    }

    //new code 250207
    // adminFactory.getHeads = function(company) {
    //     return $http({
    //         withCredentials: false,
    //         method: 'post',
    //         url: urlBase + '/getHeads',
    //         headers: {
    //             'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
    //         },
    //         data: {
    //             "company": company
    //         }
    //     });
    // }

    adminFactory.getHeads = function(id,posLvl,compId,deptId,divId) {

        console.log(id,posLvl)
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getHeads',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "id": id,
                "posLvl":posLvl,
                "compId":compId,
                "deptId":deptId,
                "divId":divId
            }
        });
    }
    
    adminFactory.saveTO = function(companies, departments, divisions, sections) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/saveTO',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "companies": companies,
                "departments": departments,
                "divisions": divisions,
                "sections": sections
            }
        });
    }
    adminFactory.removePosition = function(id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/removePosition',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "id": id
            }
        });
    }

    adminFactory.savePosition = function(lvl, positions) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/savePosition',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "lvl": lvl,
                "positions": positions
            }
        });
    }
    adminFactory.deleteLevel = function(lvl, id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/deleteLevel',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "lvl": lvl,
                "id": id
            }
        });
    }
    adminFactory.getAllAnnouncements = function() {
        return $http({
            withCredentials: false,
            method: 'get',
            url: urlBase + '/getAllAnnouncements',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            }
        });
    }

    adminFactory.saveRowLevelTO = function(lvl, newRow) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/saveRowLevelTO',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "lvl": lvl,
                "newRow": newRow
            }
        });
    }

    adminFactory.countCaLiqApprovals = function(id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/countCaLiqApprovals',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "id": id
            }
        });
    }
    adminFactory.saveApplicantRecord = function(applicant) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/saveApplicantRecord',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "applicant": applicant
            }
        });
    }
    adminFactory.applicantRemoveRecord = function(id, type) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/applicantRemoveRecord',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "id": id,
                "type": type
            }
        });
    }

    adminFactory.getEmpAttendancePayroll = function(date) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getEmpAttendancePayroll',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "date": date
            }
        });
    }
    adminFactory.updateAttendance = function(dtr_date, emp_code, actual_in, actual_out) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/updateAttendance',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "dtr_date": dtr_date,
                "emp_code": emp_code,
                "actual_in": actual_in,
                "actual_out": actual_out
            }
        });
    }
    adminFactory.getAppliedLeaves = function(emp_code) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getAppliedLeaves',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "emp_code": emp_code
            }
        });
    }
    adminFactory.getEmpAppliedLeaves = function(emp_code) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getEmpAppliedLeaves',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "emp_code": emp_code
            }
        });
    }
    adminFactory.getAppliedLeaveReport = function(emp_name) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getAppliedLeaveReport',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "emp_name": emp_name
            }
        });
    }
    adminFactory.cwsBlock = function(cwsData, names, emp_code, emp_name) {
        console.log(cwsData, names, emp_code, emp_name);
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/cwsBlock',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "cwsData": cwsData,
                "names": names,
                "emp_code": emp_code,
                "emp_name": emp_name
            }
        });
    }
    adminFactory.leaveBlock = function(leaveID, names, remarks, userID, userName, leaveType) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/leaveBlock',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "leaveID": leaveID,
                "names": names,
                "remarks": remarks,
                "userID": userID,
                "userName": userName,
                "leaveType": leaveType
            }
        });
    }
    adminFactory.getEmpInPosition = function(id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getEmpInPosition',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "id": id
            }
        });
    }
    adminFactory.unblockApps = function(datas, appType) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/unblockApps',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "datas": datas,
                "appType": appType
            }
        });
    }
    adminFactory.getImmHead = function(emp_code) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getImmHead',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "emp_code": emp_code
            }
        });
    }

    adminFactory.getEmployeeDetails = function(name, datasource, includeResign) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getEmployeeDetails',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "name": name,
                "datasource": datasource,
                "includeResign": includeResign
            }
        });
    }
    adminFactory.updateReportTemplate = function(columns) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/updateReportTemplate',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "columns": columns
            }
        });
    }
    adminFactory.getReportGeneratorTemplate = function() {
        return $http({
            withCredentials: false,
            method: 'get',
            url: urlBase + '/getReportGeneratorTemplate',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            }
        });
    }

    adminFactory.getPendingPR = function() {
        return $http({
            withCredentials: false,
            method: 'get',
            url: urlBase + '/getPendingPR',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            }
        });
    }

    adminFactory.saveApplicantToEmployeeRecord = function(applicant_details, prID, poslvl, dateHire, basicPay, remarks, userName, dateNow) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/saveApplicantToEmployeeRecord',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "applicant_details": applicant_details,
                "prID": prID,
                "poslvl": poslvl,
                "dateHire": dateHire,
                "basicPay": basicPay,
                "remarks": remarks,
                "userName": userName,
                "dateNow": dateNow
            }
        });
    }

    adminFactory.saveApplicantApproval = function(applicant_details, prID, datasource, dateHire, poslvl, poslvldesc) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/saveApplicantApproval',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "applicant_details": applicant_details,
                "prID": prID,
                "datasource": datasource,
                "dateHire": dateHire,
                "poslvl": poslvl,
                "poslvldesc": poslvldesc
            }
        });
    }

    adminFactory.uploadLeaveFiles = function(uploadedFiles) {
        return $http({
            method: 'post',
            url: urlBase + '/uploadLeaveFiles',
            headers: {
                'Content-Type': undefined
            },
            data: uploadedFiles
        });
    }

    adminFactory.cancelApplicant = function(id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/cancelApplicant',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {"id": id}
        });
    }

    adminFactory.createPR = function(pr) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/createPR',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "pr": pr
            }
        });
    }
    adminFactory.createNewApplicant = function(applicant) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/createNewApplicant',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "applicant": applicant
            }
        });
    }

    adminFactory.getPMESAnnouncements = function(category) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getPMESAnnouncements',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "category": category
            }
        });
    }

    adminFactory.getPMESAnnouncementDetails = function(id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getPMESAnnouncementDetails',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "id": id
            }
        });
    }

    adminFactory.savePMESAnnouncement = function(annDet) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/savePMESAnnouncement',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "annDet": annDet
            }
        });
    }

    adminFactory.getEmpForEvaluation = function(emp_code) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getEmpForEvaluation',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "emp_code": emp_code
            }
        });
    }

    adminFactory.getMyNotif = function(emp_code) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getMyNotif',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "emp_code": emp_code
            }
        });
    }

    adminFactory.getResignedEmployees = function(emp_code) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getResignedEmployees',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "emp_code": emp_code
            }
        });
    }

    adminFactory.getMyTeamApplications = function(fdate, tdate, emp_code) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getMyTeamApplications',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "fdate": fdate,
                "tdate": tdate,
                "emp_code": emp_code
            }
        });
    }

    adminFactory.updateNotif = function(id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/updateNotif',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "id": id
            }
        });
    }

    adminFactory.checkDuplicateOT = function(emp_code, fdate, ftime) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/checkDuplicateOT',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "emp_code": emp_code,
                "fdate": fdate,
                "ftime": ftime
            }
        });
    }

    adminFactory.insertNotification = function(message, type, emp_code, attention_to, evaluation_id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/insertNotification',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "message": message,
                "type": type,
                "emp_code": emp_code,
                "attention_to": attention_to,
                "evaluation_id": evaluation_id
            }
        });
    }

    adminFactory.updatePMESNotif = function(evaluation_id, type) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/updatePMESNotif',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "evaluation_id": evaluation_id,
                "type": type
            }
        });
    }

    adminFactory.closePRApplication = function(id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/closePRApplication',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "id": id
            }
        });
    }
	// adminFactory.getPRApprover = function(positionLevel, userID) {
    //     return $http({
    //         withCredentials: false,
    //         method: 'post',
    //         url: urlBase + '/getPRApprover',
    //         headers: {
    //             'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
    //         },
    //         data: {
    //             "positionLevel": positionLevel, 
	// 			"userID": userID
    //         }
    //     });
    // }

    adminFactory.myTeamAttendance = function(search, emps){
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/myTeamAttendance',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "search": search,
                "emps": emps
            }
        });
    }

    adminFactory.addActivity = function(emp_code, activity, remarks){
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/addActivity',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "emp_code": emp_code,
                "activity": activity,
                "remarks": remarks
            }
        });
    }

    adminFactory.getApplications = function(searchData){
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getApplications',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "searchData": searchData
            }
        });
    }
    
    adminFactory.uploadDTR = function(dtrLogs){
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/uploadDTR',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "dtrLogs": dtrLogs
            }
        });
    }
    
    adminFactory.uploadCWS = function(cwsLogs){
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/uploadCWS',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "cwsLogs": cwsLogs
            }
        });
    }
     
    adminFactory.getAppCancellation = function(searchData){
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getAppCancellation',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "searchData": searchData
            }
        });
    }
    
    adminFactory.updateCancllationStatus = function(cancellationResult){
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/updateCancllationStatus',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "cancellationResult": cancellationResult
            }
        });
    }
    
    adminFactory.getEmpDetails = function(code){
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getEmpDetails',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "code": code
            }
        });
    }
      
    adminFactory.getEmpCode = function(emp_code){
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getEmpCode',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "emp_code": emp_code
            }
        });
    }
    
    adminFactory.getAllCancellation = function() {
        return $http({
            withCredentials: false,
            method: 'get',
            url: urlBase + '/getAllCancellation',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },

        });
    }

    adminFactory.saveOB = function(employees){
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/saveOB',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "employees": employees
            }
        });
    }

    adminFactory.saveOT = function(employees){
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/saveOT',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "employees": employees
            }
        });
    }

    adminFactory.saveLeave = function(emp_code, emp_name, type, noDays, vlCategory, from, to, reason, brkDays, approver, approver_id, dept_des, dept_code, div_code){
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/saveLeave',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "emp_code": emp_code,
                "emp_name": emp_name,
                "type": type,
                "noDays": noDays,
                "vlCategory": vlCategory,
                "from": from,
                "to": to,
                "reason": reason,
                "brkDays": brkDays,
                "approver": approver,
                "approver_id": approver_id,
                "dept_des": dept_des,
                "dept_code": dept_code,
                "div_code": div_code
            }
        });
    }

    adminFactory.saveCWSIndiv = function(emp_code, emp_name, from, to, reason, brkDays, dept_code, div_code, approver_id){
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/saveCWSIndiv',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "emp_code": emp_code,
                "emp_name": emp_name,
                "from": from,
                "to": to,
                "reason": reason,
                "brkDays": brkDays,
                "dept_code": dept_code,
                "div_code": div_code,
                "approver_id": approver_id
            }
        });
    }

    adminFactory.getLeaveDetails = function(id){
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getLeaveDetails',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "id": id
            }
        });
    }

    adminFactory.employee_record = function(employee_record){
        console.log(employee_record);
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/employee_record',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'employee_record' : employee_record
            }
         });
    }

    adminFactory.updDepts = function(employee_record, emp_code){
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/updDepts',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'employee_record' : employee_record,
                'emp_code' : emp_code
            }
         });
    }

    adminFactory.updCalendar = function(id, holiday_date, holiday_name, holiday_type, local, branch, recurring){
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/updCalendar',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'id' : id,
                'holiday_date' : holiday_date,
                'holiday_name' : holiday_name,
                'holiday_type' : holiday_type,
                'local' : local,
                'branch' : branch,
                'recurring' : recurring
            }
         });
    }

    adminFactory.insertCalendar = function(nid, nholiday_date, nholiday_name, nholiday_type, nlocal, nbranch, nrecurring){
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/insertCalendar',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'nid' : nid,
                'nholiday_date' : nholiday_date,
                'nholiday_name' : nholiday_name,
                'nholiday_type' : nholiday_type,
                'nlocal' : nlocal,
                'nbranch' : nbranch,
                'nrecurring' : nrecurring
            }
         });
    }

    // adminFactory.updCalendar = function(holidays){
    //     return $http({
    //         withCredentials: false,
    //         method: 'post',
    //         url: urlBase + '/updCalendar',
    //         headers: {
    //             'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
    //         },
    //         data: {
    //             'holidays' : holidays
    //         }
    //      });
    // }

    adminFactory.getHolidayDetails = function(id){
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getHolidayDetails',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'id' : id
            }
         });
    }

    adminFactory.updEduc = function(employee_record, emp_code){
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/updEduc',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'employee_record' : employee_record,
                'emp_code' : emp_code
            }
         });
    }
    
    adminFactory.updLicense = function(employee_record, emp_code){
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/updLicense',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'employee_record' : employee_record,
                'emp_code' : emp_code
            }
         });
    }

    adminFactory.updEmpHistory = function(employee_record, emp_code){
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/updEmpHistory',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'employee_record' : employee_record,
                'emp_code' : emp_code
            }
         });
    }

    //adminFactory.updWorkSched = function(group_code, emp_code){
    adminFactory.updWorkSched = function(group_code, emp_code, emp_schedule){
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/updWorkSched',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'group_code' : group_code,
                'emp_schedule' : emp_schedule,
                'emp_code' : emp_code
            }
         });
    }

    adminFactory.updRwrdComm = function(employee_record, emp_code){
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/updRwrdComm',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'employee_record' : employee_record,
                'emp_code' : emp_code
            }
         });
    }

    adminFactory.updPMA = function(employee_record, emp_code){
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/updPMA',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'employee_record' : employee_record,
                'emp_code' : emp_code
            }
         });
    }

    adminFactory.updPMES = function(employee_record, emp_code){
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/updPMES',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'employee_record' : employee_record,
                'emp_code' : emp_code
            }
         });
    }

    adminFactory.updTraining = function(employee_record, emp_code){
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/updTraining',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'employee_record' : employee_record,
                'emp_code' : emp_code
            }
         });
    }

    adminFactory.updDiscipAct = function(employee_record, emp_code){
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/updDiscipAct',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'employee_record' : employee_record,
                'emp_code' : emp_code
            }
         });
    }

    adminFactory.updSalaryHis = function(employee_record, emp_code){
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/updSalaryHis',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'employee_record' : employee_record,
                'emp_code' : emp_code
            }
         });
    }

    adminFactory.getVLCredits = function(emp_code){
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getVLCredits',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'emp_code' : emp_code
            }
         });
    }

    adminFactory.getLeaveCredits = function(emp_code, asOfDate,$dbname){
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getLeaveCredits',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'emp_code' : emp_code,
                'as_of_date': asOfDate,
                'db_name':$dbname
            }
         });
    }


    adminFactory.validateLeaves = function(){
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/validateLeaves',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
            }
         });
    }

    adminFactory.changeEmpSched = function(user){
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/changeEmpSched',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'user' : user
            }
         });
    }

    adminFactory.changePos = function(employee_record){
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/changePos',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'employee_record' : employee_record
            }
         });
    }

    adminFactory.changePoslvl = function(poslvl){
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/changePoslvl',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'poslvl' : poslvl
            }
         });
    }

    adminFactory.basicPay = function(sa){
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/basicPay',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'sa' : sa
            }
         });
    }

    adminFactory.getSchedDetails = function() {
        return $http({
            withCredentials: false,
            method: 'get',
            url: urlBase + '/getSchedDetails'
        });
    };


    adminFactory.addSuspension = function(emp_creator, empcode, empname, cdate, empdiv, type, fdate, tdate, days, reason, status, deptcode, divcode, brkDays, approver, vlCategory) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/addSuspension',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'emp_creator': emp_creator,
                'empcode': empcode,
                'empname': empname,
                'cdate': cdate,
                'empdiv': empdiv,
                'type': type,
                'fdate': fdate,
                'tdate': tdate,
                'days': days,
                'reason': reason,
                'status': status,
                'deptcode': deptcode,
                'divcode': divcode,
                'brkDays': brkDays,
                'approver': approver,
                'vlCategory': vlCategory
            }
        });
    };


    adminFactory.addULApp = function(ulid, ulname, uldate, status, from, to, details, deptcode, divcode, reason, approver) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/addULApp',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'ul_id': ulid,
                'ul_name': ulname,
                'ul_date': uldate,
                'status': status,
                'details': details,
                'ulfrom': from,
                'ulto': to,
                'deptcode': deptcode,
                'divcode': divcode,
                'reason': reason,
                'approver': approver

            }
        });
    }

    /* new code 250115 */
    adminFactory.getAllTrainingReports = function(empCode, sect, div, dept, comp){
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getAllTrainingReports',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'empCode': empCode,
                'sect': sect,
                'div': div,
                'dept': dept,
                'comp': comp,
            }
        });
    }

    adminFactory.getAllEmployeeListReport = function(search, sect, div, dept, comp){
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getAllEmployeeListReport',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                'search': search,
                'sect': sect,
                'div': div,
                'dept': dept,
                'comp': comp
            }
        });
    }

    
    adminFactory.getTrainingCourseList = function(ccode) {
        return $http({
            withCredentials: false,
            method: 'get',
            url: urlBase + '/getTrainingCourseList'
        });
    }

    // Training Courses CRUD - 251014
    adminFactory.getTrainingCourses = function(activeOnly) {
        var url = urlBase + '/getTrainingCourses';
        if (activeOnly === true) {
            url += '?activeOnly=true';
        }
        return $http({
            withCredentials: false,
            method: 'get',
            url: url,
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            }
        });
    }

    adminFactory.getPositionLevels = function() {
        return $http({
            withCredentials: false,
            method: 'get',
            url: urlBase + '/getPositionLevels',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            }
        });
    }

    adminFactory.insertTrainingCourse = function(courseData) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/insertTrainingCourse',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: courseData
        });
    }

    adminFactory.updateTrainingCourse = function(courseData) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/updateTrainingCourse',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: courseData
        });
    }

    adminFactory.deleteTrainingCourse = function(id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/deleteTrainingCourse',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "id": id
            }
        });
    }

    adminFactory.getNextCourseCode = function(type_id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getNextCourseCode',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "type_id": type_id
            }
        });
    }

    // Get next course code by prefix (for classification-based codes like ITH, OTH)
    adminFactory.getNextCourseCodeByPrefix = function(prefix) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getNextCourseCodeByPrefix',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "prefix": prefix
            }
        });
    }

    // Update course status - 251126
    adminFactory.updateCourseStatus = function(id, status) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/updateCourseStatus',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "id": id,
                "status": status
            }
        });
    }

    adminFactory.getTrainingCourseById = function(id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getTrainingCourseById',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "id": id
            }
        });
    }

    // Get Employees by Department and Division for Training Participants
    adminFactory.getEmployeesByDepartmentDivision = function(empCode) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getEmployeesByDepartmentDivision',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "emp_code": empCode
            }
        });
    }

    // Get Employee Department and Division for Training Module
    adminFactory.getEmployeeDeptDivForTraining = function(empCode) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getEmployeeDeptDivForTraining',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "emp_code": empCode
            }
        });
    }

    // Check if employee is any type of head (section, division, department)
    // Returns isDepartmentHead flag and list of divisions they manage
    adminFactory.checkDepartmentHead = function(empCode) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/checkDepartmentHead',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "emp_code": empCode
            }
        });
    }

    // Get divisions by department
    adminFactory.getDivisionsByDepartment = function(deptId) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getDivisionsByDepartment',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "dept_id": deptId
            }
        });
    }

    // Get employees by department and division
    adminFactory.getEmployeesByDeptAndDivision = function(divId) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getEmployeesByDeptAndDivision',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "div_id": divId
            }
        });
    }

    // ADDED: October 21, 2025 - Get employees by division_list.id
    // UPDATED: January 2, 2026 - Add optional section_id parameter for section head filtering
    adminFactory.getEmployeesByDivisionId = function(divisionId, sectionId) {
        var requestData = {
            "division_id": divisionId
        };
        
        // Add section_id if provided (for section heads)
        if (sectionId) {
            requestData.section_id = sectionId;
        }
        
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getEmployeesByDivisionId',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: requestData
        });
    }

    // ADDED: November 27, 2025 - Get all employees by division (for training requests - no filtering)
    // UPDATED: November 27, 2025 - Support hierarchical filtering: section > division > department
    // UPDATED: November 27, 2025 - Send user's emp_code to get their section/div/dept info
    adminFactory.getAllEmployeesByDivisionId = function(empCode) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getAllEmployeesByDivisionId',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "emp_code": empCode
            }
        });
    }

    // ADDED: November 27, 2025 - Save training plan requests
    adminFactory.saveTrainingPlanRequests = function(data) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/saveTrainingPlanRequests',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: data
        });
    }
    
    // ADDED: November 27, 2025 - Get training plan requests
    adminFactory.getTrainingPlanRequests = function(training_plan_div_id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getTrainingPlanRequests',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: { training_plan_div_id: training_plan_div_id }
        });
    }

    // ADDED: November 27, 2025 - Get all training requests for a master training plan
    adminFactory.getMasterTrainingPlanRequests = function(training_plan_id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getMasterTrainingPlanRequests',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: { training_plan_id: training_plan_id }
        });
    }

    // ADDED: October 21, 2025 - Get employee training history from res_training
    adminFactory.getEmployeeTrainingHistory = function(empCode) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getEmployeeTrainingHistory',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "emp_code": empCode
            }
        });
    }

    // ADDED: October 22, 2025 - Training Plan Division Management
    adminFactory.getMyTrainingPlanDivisions = function(empCode) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getMyTrainingPlanDivisions',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "emp_code": empCode
            }
        });
    }

    // ADDED: December 18, 2025 - Training Enrollment Division Management
    // ADDED: December 23, 2025 - Get enrollment by ID
    adminFactory.getEnrollmentById = function(enrollmentId) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getEnrollmentById',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "enrollment_id": enrollmentId
            }
        });
    };

    adminFactory.getMyTrainingEnrollments = function(empCode) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getMyTrainingEnrollments',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "emp_code": empCode
            }
        });
    }

    adminFactory.getTrainingCoursesWithSchedules = function(tpYear) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getTrainingCoursesWithSchedules',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "tp_year": tpYear
            }
        });
    }
    
    // CREATED: December 26, 2025 - Get all enrolled counts for schedules
    adminFactory.getAllScheduleEnrolledCounts = function(trainingPlanId) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getAllScheduleEnrolledCounts',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "training_plan_id": trainingPlanId
            }
        });
    }

    // CREATED: December 18, 2025 - Get participants for enrollment
    // UPDATED: January 2, 2026 - Add optional section_id parameter for section head filtering
    adminFactory.getEnrollmentParticipants = function(trainingPlanId, courseId, divId, sectionId) {
        var requestData = {
            "training_plan_id": trainingPlanId,
            "course_id": courseId,
            "div_id": divId
        };
        
        // Add section_id if provided (for section heads)
        if (sectionId) {
            requestData.section_id = sectionId;
        }
        
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getEnrollmentParticipants',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: requestData
        });
    }

    // ADDED: December 19, 2025 - Save Training Enrollment Participants
    // ADDED: December 23, 2025 - Check if enrollment div already exists
    adminFactory.checkExistingEnrollmentDiv = function(data) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/checkExistingEnrollmentDiv',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: data
        });
    };

    adminFactory.saveEnrollmentParticipants = function(enrollmentData) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/saveEnrollmentParticipants',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: enrollmentData
        });
    }

    // ADDED: January 2, 2026 - Delete Training Enrollment
    adminFactory.deleteTrainingEnrollment = function(enrollmentDivId) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/deleteTrainingEnrollment',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: { enrollment_div_id: enrollmentDivId }
        });
    };

    // ADDED: January 2, 2026 - Get enrolled participants for specific course/schedule
    adminFactory.getEnrolledParticipantsByCourseSchedule = function(trainingPlanId, courseId, trainingScheduleId) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getEnrolledParticipantsByCourseSchedule',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                training_plan_id: trainingPlanId,
                course_id: courseId,
                training_schedule_id: trainingScheduleId
            }
        });
    };

    // ADDED: January 2, 2026 - Get single employee info by emp_code
    adminFactory.getEmployeeInfo = function(empCode) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getEmployeeInfoByCode',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: { emp_code: empCode }
        });
    };

    adminFactory.checkExistingTrainingPlanDiv = function(data) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/checkExistingTrainingPlanDiv',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: data
        });
    }

    adminFactory.createTrainingPlanDivision = function(data) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/createTrainingPlanDivision',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: data
        });
    }

    adminFactory.updateTrainingPlanDivision = function(data) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/updateTrainingPlanDivision',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: data
        });
    }

    adminFactory.deleteTrainingPlanDivision = function(id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/deleteTrainingPlanDivision',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "id": id
            }
        });
    }

    adminFactory.cancelTrainingPlanDivision = function(id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/cancelTrainingPlanDivision',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "id": id
            }
        });
    }

    adminFactory.submitTrainingPlanDivision = function(id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/submitTrainingPlanDivision',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "id": id
            }
        });
    }

    // ADDED: October 22, 2025 - Save training plan participants in bulk
    adminFactory.saveTrainingPlanParticipants = function(participants) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/saveTrainingPlanParticipants',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "participants": participants
            }
        });
    }
    
    // ADDED: December 1, 2025 - Check for duplicate participants
    adminFactory.checkDuplicateParticipants = function(data) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/checkDuplicateParticipants',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: data
        });
    }

    // ADDED: October 22, 2025 - Get participants for a training_plan_div
    adminFactory.getTrainingPlanDivParticipants = function(training_plan_div_id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getTrainingPlanDivParticipants',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "training_plan_div_id": training_plan_div_id
            }
        });
    }

    // Training Classification CRUD - 251014
    adminFactory.getTrainingClassifications = function() {
        return $http({
            withCredentials: false,
            method: 'get',
            url: urlBase + '/getTrainingClassifications',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            }
        });
    }

    adminFactory.insertTrainingClassification = function(data) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/insertTrainingClassification',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: data
        });
    }

    adminFactory.updateTrainingClassification = function(data) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/updateTrainingClassification',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: data
        });
    }

    adminFactory.deleteTrainingClassification = function(id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/deleteTrainingClassification',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "id": id
            }
        });
    }

    // Training Provider CRUD - 251014
    adminFactory.getTrainingProviders = function() {
        return $http({
            withCredentials: false,
            method: 'get',
            url: urlBase + '/getTrainingProviders',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            }
        });
    }

    adminFactory.insertTrainingProvider = function(data) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/insertTrainingProvider',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: data
        });
    }

    adminFactory.updateTrainingProvider = function(data) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/updateTrainingProvider',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: data
        });
    }

    adminFactory.deleteTrainingProvider = function(id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/deleteTrainingProvider',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "id": id
            }
        });
    }

    // Training Type CRUD API - 251125
    adminFactory.getTrainingTypes = function() {
        return $http({
            withCredentials: false,
            method: 'get',
            url: urlBase + '/getTrainingTypes'
        });
    }

    adminFactory.insertTrainingType = function(typeData) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/insertTrainingType',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: typeData
        });
    }

    adminFactory.updateTrainingType = function(typeData) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/updateTrainingType',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: typeData
        });
    }

    adminFactory.deleteTrainingType = function(id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/deleteTrainingType',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "id": id
            }
        });
    }

    // Training Form Footer API
    adminFactory.getTrainingFormFooters = function() {
        return $http({
            withCredentials: false,
            method: 'get',
            url: urlBase + '/getTrainingFormFooters'
        });
    }

    adminFactory.updateTrainingFormFooter = function(data) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/updateTrainingFormFooter',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: data
        });
    }

    /* end  */


    	
		//250325 new code for TO

		adminFactory.getCompanyHead = function(id) {
			return $http({
				withCredentials: false,
				method: 'post',
				url: urlBase + '/getCompanyHead',
				headers: {
					'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
				},
				data: {
					"id": id
				}
			});
		}
		

		adminFactory.getDepartmentHead = function(id) {
			return $http({
				withCredentials: false,
				method: 'post',
				url: urlBase + '/getDepartmentHead',
				headers: {
					'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
				},
				data: {
					"id": id
				}
			});
		}

		adminFactory.getDivisionHead = function(id) {
			return $http({
				withCredentials: false,
				method: 'post',
				url: urlBase + '/getDivisionHead',
				headers: {
					'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
				},
				data: {
					"id": id
				}
			});
		}
		adminFactory.getSectionHead = function(id) {
			return $http({
				withCredentials: false,
				method: 'post',
				url: urlBase + '/getSectionHead',
				headers: {
					'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
				},
				data: {
					"id": id
				}
			});
		}

        adminFactory.getAllUsersPr = function() {
            return $http({
                withCredentials: false,
                method: 'get',
                url: urlBase + '/getAllUsersPr',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
                }
            });
        }

        adminFactory.saveToHeads = function(lvl, newRow) {

            return $http({
                withCredentials: false,
                method: 'post',
                url: urlBase + '/saveToHeads',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
                },
                data: {
                    "lvl": lvl,
                    "newRow": newRow
                }
            });
        }

        adminFactory.getPRApprover = function(positionLevel, userID, compID, deptID, divID,  sectID,isConfirmed) {
        
            return $http({
                withCredentials: false,
                method: 'post',
                url: urlBase + '/getPRApprover',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
                },
                data: {
                    "positionLevel": positionLevel, 
                    "userID": userID,
                    "comp_id":compID,
                    "dept_id":deptID,
                    "div_id":divID,
                    "sec_id":sectID,
                    "is_confirmed":isConfirmed,
                   
                }
            });
        }

        adminFactory.deleteToHeads = function(lvl, id) {
            return $http({
                withCredentials: false,
                method: 'post',
                url: urlBase + '/deleteToHeads',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
                },
                data: {
                    "lvl": lvl,
                    "id": id
                }
            });
        }

		//-end of TO code

        
        //250219 pma code

        adminFactory.updatePmaForm = function(datas) {
            return $http({
                withCredentials: false,
                method: 'post',
                url: urlBase + '/updatePmaForm',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
                },
                data:datas
            });
        };
        adminFactory.getPmaFormList = function(formType,requestedBy) {
            return $http({
                withCredentials: false,
                method: 'post',
                url: urlBase + '/getPmaFormList',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
                },
                data: {
                    'formType': formType,
                    'requestedBy': requestedBy,
                }
            });
        };
        
        adminFactory.updatePmaDates = function(data) {
            return $http({
                withCredentials: false,
                method: 'post',
                url: urlBase + '/updatePmaDates',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
                },
                data: data
            });
        };
    
        adminFactory.getPmaReportList = function(formType,status,requestedBy) {
            return $http({
                withCredentials: false,
                method: 'post',
                url: urlBase + '/getPmaReportList',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
                },
                data: {
                    'formType': formType,
                    'status':status,
                    'requestedBy': requestedBy,
                }
            });
        };
    
    
        adminFactory.getAllPma = function(rtable, rno, userID) {
            return $http({
                withCredentials: false,
                method: 'post',
                url: urlBase + '/getAllPma',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
                },
                data: {
                    'userID': userID,
                    'rtable': rtable,
                    'rno': rno
                }
            });
        };

        adminFactory.getAllPma2 = function(rtable, rno, userID, type) {
            return $http({
                withCredentials: false,
                method: 'post',
                url: urlBase + '/getAllPma2',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
                },
                data: {
                    'userID': userID,
                    'rtable': rtable,
                    'rno': rno,
                    'type': type
                }
            });
        };
    
        adminFactory.insertPmaForm = function(datas) {
            return $http({
                withCredentials: false,
                method: 'post',
                url: urlBase + '/insertPmaForm',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
                },
                data: datas,
            });
        };
    
        adminFactory.insertPma = function(pmaType,pmaMoveDate,pmaRemarks,pmaIdNo) {
            return $http({
                withCredentials: false,
                method: 'post',
                url: urlBase + '/insertPma',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
                },
    
                data: {
                    'pmaType': pmaType,
                    'pmaMoveDate': pmaMoveDate,
                    'pmaRemarks': pmaRemarks,
                    'pmaIdNo':pmaIdNo,
                }
            });
        };
    
    
        adminFactory.getPayrollLeaves = function(userCode) {
            return $http({
                withCredentials: false,
                method: 'post',
                url: 'http://192.168.1.30/payroll-api-aspac/index.php/post_GetEmpAppliedLeaves',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
                },
    
                data: {
                    'emp_code': userCode,
                }
            });
        };
    
        adminFactory.getPositionTitleById = function(posId) {
            return $http({
                withCredentials: false,
                method: 'post',
                url: urlBase + '/getPositionTitleById',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
                },
    
                data: {
                    'posId': posId,
                   
                }
            });
        };
    
        adminFactory.getPmaFormNum = function(comp) {
            return $http({
                withCredentials: false,
                method: 'post',
                url: urlBase + '/getPmaFormNum',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
                },
    
                data: {
                    'company': comp,
                   
                }
            });
        };
    
        
        adminFactory.updateEmpPmaInfo = function(pmaInfo) {
            console.log("pma Info",pmaInfo)
            return $http({
                withCredentials: false,
                method: 'post',
                url: urlBase + '/updateEmpPmaInfo',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
                },
    
                data : pmaInfo,
            });
        };
       
    
        //end of pma


        //trainingcode 

        adminFactory.getTrainingListByPosition = function(emp_code) {
            return $http({
                withCredentials: false,
                method: 'post',
                url: urlBase + '/getTrainingListByPosition',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
                },
                data: {
                    'emp_code': emp_code
                }
            });
        }

        // Training Plan API Methods - 251016
        adminFactory.getTrainingPlans = function() {
            return $http({
                withCredentials: false,
                method: 'get',
                url: urlBase + '/getTrainingPlans',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
                }
            });
        };

        adminFactory.getTrainingPlanById = function(planId) {
            return $http({
                withCredentials: false,
                method: 'post',
                url: urlBase + '/getTrainingPlanById',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
                },
                data: {
                    'plan_id': planId
                }
            });
        };

        adminFactory.insertTrainingPlan = function(planData) {
            return $http({
                withCredentials: false,
                method: 'post',
                url: urlBase + '/insertTrainingPlan',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
                },
                data: planData
            });
        };

        adminFactory.updateTrainingPlan = function(planData) {
            return $http({
                withCredentials: false,
                method: 'post',
                url: urlBase + '/updateTrainingPlan',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
                },
                data: planData
            });
        };

        adminFactory.deleteTrainingPlan = function(planId) {
            return $http({
                withCredentials: false,
                method: 'post',
                url: urlBase + '/deleteTrainingPlan',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
                },
                data: {
                    'plan_id': planId
                }
            });
        };

        adminFactory.getSignupDetails = function(trainingPlanId, trainingCourseId) {
            return $http({
                withCredentials: false,
                method: 'post',
                url: urlBase + '/getSignupDetails',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
                },
                data: {
                    'training_plan_id': trainingPlanId,
                    'training_course_id': trainingCourseId
                }
            });
        };

        adminFactory.getEnrolledParticipants = function(trainingPlanId, trainingPlanDetailsId, scheduleId) {
            return $http({
                withCredentials: false,
                method: 'post',
                url: urlBase + '/getEnrolledParticipants',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
                },
                data: {
                    'training_plan_id': trainingPlanId,
                    'training_plan_details_id': trainingPlanDetailsId,
                    'training_schedule_id': scheduleId
                }
            });
        };

        adminFactory.getEmployees = function() {
            return $http({
                withCredentials: false,
                method: 'get',
                url: urlBase + '/getEmployees',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
                }
            });
        };

        // Training Approval API Methods
        adminFactory.getTrainingPlansForApproval = function(currentUserId) {
            return $http({
                withCredentials: false,
                method: 'post',
                url: urlBase + '/getTrainingPlansForApproval',
                 headers: {
                    'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
                },
                data: { currentUserId: currentUserId }
            });
        };

        adminFactory.getTrainingPlanDivForApproval = function(currentUserId) {
            return $http({
                withCredentials: false,
                method: 'post',
                url: urlBase + '/getTrainingPlanDivForApproval',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
                },
                data: { currentUserId: currentUserId }
            });
        };

        adminFactory.approveTrainingPlan = function(planId, currentUserId) {
            return $http({
                withCredentials: false,
                method: 'post',
                url: urlBase + '/approveTrainingPlan',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
                },
                data: {
                    'planId': planId,
                    'currentUserId': currentUserId
                }
            });
        };

        adminFactory.rejectTrainingPlan = function(planId, reason, currentUser) {
            return $http({
                withCredentials: false,
                method: 'post',
                url: urlBase + '/rejectTrainingPlan',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
                },
                data: {
                    'planId': planId,
                    'reason': reason,
                    'currentUser': currentUser
                }
            });
        };

        adminFactory.approveTrainingPlanDiv = function(planDivId, currentUserId) {
            return $http({
                withCredentials: false,
                method: 'post',
                url: urlBase + '/approveTrainingPlanDiv',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
                },
                data: {
                    'planDivId': planDivId,
                    'currentUserId': currentUserId
                }
            });
        };

        adminFactory.revertTrainingPlanDiv = function(planDivId, currentUserId, reason) {
            return $http({
                withCredentials: false,
                method: 'post',
                url: urlBase + '/revertTrainingPlanDiv',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
                },
                data: {
                    'planDivId': planDivId,
                    'currentUserId': currentUserId,
                    'reason': reason
                }
            });
        };

        adminFactory.cancelTrainingPlan = function(planId) {
            return $http({
                withCredentials: false,
                method: 'post',
                url: urlBase + '/cancelTrainingPlan',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
                },
                data: {
                    'plan_id': planId
                }
            });
        };
        // End Training Approval API Methods
        
        // End Training Plan API Methods

        //end



    // Get participants/signups for a training plan detail
    adminFactory.getTrainingPlanParticipants = function(detailId) {
        return $http({
            withCredentials: false,
            method: 'get',
            url: urlBase + '/getTrainingPlanParticipants?detailId=' + detailId,
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            }
        });
    }

    // Training Request CRUD Methods - 251229
    // Get all training requests
    adminFactory.getTrainingRequests = function() {
        return $http({
            withCredentials: false,
            method: 'get',
            url: urlBase + '/getTrainingRequests',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            }
        });
    }

    // Get training request by ID
    adminFactory.getTrainingRequestById = function(id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getTrainingRequestById',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "id": id
            }
        });
    }

    // Insert new training request
    adminFactory.insertTrainingRequest = function(requestData) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/insertTrainingRequest',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: requestData
        });
    }

    // Update training request
    adminFactory.updateTrainingRequest = function(requestData) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/updateTrainingRequest',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: requestData
        });
    }

    // Delete training request
    adminFactory.deleteTrainingRequest = function(id) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/deleteTrainingRequest',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: {
                "id": id
            }
        });
    }

    // Update training request status
    adminFactory.updateTrainingRequestStatus = function(data) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/updateTrainingRequestStatus',
            headers: {
                'Content-Type': 'application/json'
            },
            data: data
        });
    }
    
    // Get training requests for approval
    adminFactory.getTrainingRequestsForApproval = function(userAccount) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getTrainingRequestsForApproval',
            data: { currentUserId: userAccount }
        });
    }

    // Approve training request (handles both endorse and approve)
    adminFactory.approveTrainingRequest = function(requestData) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/approveTrainingRequest',
            data: requestData
        });
    }

    // Revert training request
    adminFactory.revertTrainingRequest = function(requestData) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/revertTrainingRequest',
            data: requestData
        });
    }
    // End Training Request Methods

    // Training Accountability Methods - 260112
    // Get my accountability records
    adminFactory.getMyAccountability = function(empCode) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getMyAccountability',
            data: { empCode: empCode }
        });
    }

    // Get personnel accountability records (where user is div_head)
    adminFactory.getPersonnelAccountability = function(empCode) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getPersonnelAccountability',
            data: { empCode: empCode }
        });
    }

    // Get my effectiveness records - 260121
    adminFactory.getMyEffectiveness = function(empCode) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getMyEffectiveness',
            data: { empCode: empCode }
        });
    }

    // Get accountability details by ID
    adminFactory.getAccountabilityDetails = function(data) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getAccountabilityDetails',
            data: data
        });
    }
    
    adminFactory.getAccountabilityForApproval = function(data) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/getAccountabilityForApproval',
            data: data
        });
    }
    
    adminFactory.countAccountabilityForApproval = function(empCode) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/countAccountabilityForApproval',
            data: { emp_code: empCode }
        });
    }
    
    adminFactory.updateDRstatus = function(data) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/updateDRstatus',
            data: data
        });
    }
    // End Training Accountability Methods

    adminFactory.updateAccountabilityAssessment = function(data) {
        return $http({
            withCredentials: false,
            method: 'post',
            url: urlBase + '/updateTrainingAccountability',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: data
        });
    };

    // Get accountability notification counts - January 20, 2026
    adminFactory.getAccountabilityNotificationCounts = function(emp_code) {
        return $http({
            withCredentials: false,
            method: 'get',
            url: urlBase + '/getAccountabilityNotificationCounts',
            params: {
                'emp_code': emp_code
            }
        });
    };

    return adminFactory;
});

app.factory('Excel', function($window) {
    var uri = 'data:application/vnd.ms-excel;base64,',
        template = '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40"><head><!--[if gte mso 9]><xml><x:ExcelWorkbook><x:ExcelWorksheets><x:ExcelWorksheet><x:Name>{worksheet}</x:Name><x:WorksheetOptions><x:DisplayGridlines/></x:WorksheetOptions></x:ExcelWorksheet></x:ExcelWorksheets></x:ExcelWorkbook></xml><![endif]--></head><body><table>{table}</table></body></html>',
        base64 = function(s) {
            return $window.btoa(unescape(encodeURIComponent(s)));
        },
        format = function(s, c) {
            return s.replace(/{(\w+)}/g, function(m, p) {
                return c[p];
            })
        };
    return {
        tableToExcel: function(tableId, worksheetName) {
            var table = $(tableId),
                ctx = {
                    worksheet: worksheetName,
                    table: table.html()
                },
                href = uri + base64(format(template, ctx));
            return href;
        }
    };
})
.controller('MyCtrl', function(Excel, $timeout) {
    $scope.exportToExcel = function(tableId) { // ex: '#my-table'
        $scope.exportHref = Excel.tableToExcel(tableId, 'sheet name');
        $timeout(function() {
            location.href = $scope.fileData.exportHref;
        }, 100); // trigger download
    }
});

