app.factory('authService', ['$http', '$q', '$location', 'localStorageService', '$rootScope', function($http, $q, $location, localStorageService, $rootScope) {

    var authServiceFactory = {};

    var _authentication = {
        isAuth: false,
        isAdmin: false,
        isHr: false,
        isPayroll: false,
        isGuest: false,
        isReception: false,
        isHiring: false,
        excepted: false,
        userLName: "",
        userFName: "",
        userMName: "",
        userAccount: "",
        userType: "",
        position: "",
        rtable: "",
        rno: "",
        compID: "",
        web_dtr_access: "",
        isHead:false,
        isHrStaff:false,
        isSectionHead: false,
        isDivisionHead: false,
        isDepartmentHead: false,
        isCompanyHead: false,
        
    };

    var _login = function(loginData) {

        console.log(loginData);
        _authentication.isAuth = (loginData.isGuest != true);

        /*if(loginData.userType == 'admin'){
            _authentication.isAdmin = true;
        }else if(loginData.userType == 'hr'){
            _authentication.isHr = true;
        }*/
        _authentication.userAccount = loginData.userAccount;
        _authentication.isAdmin = (loginData.userType == 'admin');
        _authentication.isHr = (loginData.userType == 'hr-admin' || loginData.userType == 'hr-staff');
        _authentication.isHiring = (loginData.userAccount == '15-022' || loginData.userAccount == 'S00-039' || loginData.userAccount == '80-001' || loginData.userAccount == '86-010'||loginData.userAccount == 'A20021');
        _authentication.isPayroll = (loginData.userType == 'payroll')
        _authentication.isGuest = loginData.isGuest;
        _authentication.isReception = (loginData.userType == 'reception')
        _authentication.excepted = loginData.isExcepted;
        _authentication.userLName = loginData.userLName;
        _authentication.userFName = loginData.userFName;
        _authentication.userMName = loginData.userMName;
        _authentication.position = loginData.position;
        _authentication.rtable = loginData.rtable;
        _authentication.rno = loginData.rno;
        _authentication.compID = loginData.compID;
        _authentication.web_dtr_access = loginData.web_dtr_access;
        _authentication.isHead = loginData.isHead;
        _authentication.isHrStaff = loginData.userType == 'hr-staff';
        
        // Set head roles from login data (user can have multiple head positions)
        _authentication.isCompanyHead = loginData.isCompanyHead;
        _authentication.isDepartmentHead = loginData.isDepartmentHead;
        _authentication.isDivisionHead = loginData.isDivisionHead;
        _authentication.isSectionHead = loginData.isSectionHead;

        console.log('Saving to localStorage:', loginData);
        localStorageService.set('authorizationData', loginData);
        console.log('Saved authorizationData, reading back:', localStorageService.get('authorizationData'));
        $location.path('/');

    };

    /*var _guestID = function (id){
        _authentication.guestID = id;
        localStorageService.set('authorizationData', id);
    }*/

    var _logOut = function() {

        localStorageService.remove('authorizationData');

        _authentication.isAuth = false;
        _authentication.isAdmin = false;
        _authentication.isHr = false;
        _authentication.isHiring = false;
        _authentication.isPayroll = false;
        _authentication.isGuest = false;
        _authentication.excepted = false;
        _authentication.isReception = false;
        _authentication.userAccount = "";
        _authentication.userType = "";
        _authentication.userLName = "";
        _authentication.userFName = "";
        _authentication.userMName = "";
        _authentication.position = "";
        _authentication.rtable = "";
        _authentication.rno = "";
        _authentication.compID = "";
        _authentication.web_dtr_access = "";
        _authentication.isHead = false;
        _authentication.isHrStaff = false;
        _authentication.isSectionHead = false;
        _authentication.isDivisionHead = false;
        _authentication.isDepartmentHead = false;
        _authentication.isCompanyHead = false;

        $location.path('/login');

    };

    var _fillAuthData = function() {

        var authData = localStorageService.get('authorizationData');
       
        if (authData) {
            _authentication.isAuth = (authData.isGuest != true);
            _authentication.isAdmin = (authData.userType == 'admin');
            _authentication.isHr = (authData.userType == 'hr-admin' || authData.userType == 'hr-staff');
            _authentication.isHiring = (authData.userAccount == '15-022' || authData.userAccount == '86-008' || authData.userAccount == '80-001' || authData.userAccount == '86-010' || authData.userAccount == 'A20021');
            _authentication.isPayroll = (authData.userType == 'payroll');
            _authentication.isReception = (authData.userType == 'reception');
            _authentication.isGuest = authData.isGuest;
            _authentication.excepted = authData.isExcepted;
            _authentication.userAccount = authData.userAccount;
            _authentication.userType = authData.userType;
            _authentication.userLName = authData.userLName;
            _authentication.userFName = authData.userFName;
            _authentication.userMName = authData.userMName;
            _authentication.position = authData.position;
            _authentication.rtable = authData.rtable;
            _authentication.rno = authData.rno;
            _authentication.compID = authData.compID;
            _authentication.web_dtr_access = authData.web_dtr_access;
            _authentication.isHead = authData.isHead;
            _authentication.isHrStaff =  authData.userType == 'hr-staff';
            _authentication.isSectionHead = authData.isSectionHead;
            _authentication.isDivisionHead = authData.isDivisionHead;
            _authentication.isDepartmentHead = authData.isDepartmentHead;
            _authentication.isCompanyHead = authData.isCompanyHead;
            
            // Debug log
            console.log('Auth Data Loaded:', {
                isSectionHead: _authentication.isSectionHead,
                isDivisionHead: _authentication.isDivisionHead,
                isDepartmentHead: _authentication.isDepartmentHead,
                isCompanyHead: _authentication.isCompanyHead
            });

        }

    };

    authServiceFactory.login = _login;
    authServiceFactory.logOut = _logOut;
    authServiceFactory.fillAuthData = _fillAuthData;
    authServiceFactory.authentication = _authentication;

    return authServiceFactory;

}]);