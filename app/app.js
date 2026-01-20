var app = angular.module('hrisApp', ['ngAnimate', 'datepicker', 'ui.router', 'angularUtils.directives.dirPagination', 'LocalStorageModule', 'webcam', 'ejangular', 'chieffancypants.loadingBar', 'ui.bootstrap', 'ngRateIt', 'angularSpinkit', 'ngIdle', 'ngFileUpload']);

// if (!window.debugMode) {
//     console.log = function () {};
//   }
// UNCOMMENT THIS FOR REMOVING THE CONSOLE.LOG IN LIVE


app.directive('onErrorSrc', function() {
    return {
        link: function(scope, element, attrs) {
            element.bind('error', function() {
                // Call scope function if it exists (for applicant page)
                if (scope.handleApplicantImageError) {
                    scope.$apply(function() {
                        scope.handleApplicantImageError(element[0]);
                    });
                } 
                // Otherwise use simple fallback (for other pages)
                else if (attrs.src != attrs.onErrorSrc) {
                    attrs.$set('src', attrs.onErrorSrc);
                }
            });
        }
    }
});

app.directive('dateFormat', function() {
    return {
        require: '?ngModel',
        link: function(scope, element, attr, ngModelCtrl) {
            //Angular 1.3 insert a formater that force to set model to date object, otherwise throw exception.
            //Reset default angular formatters/parsers
            ngModelCtrl.$formatters.length = 0;
            ngModelCtrl.$parsers.length = 0;
        }
    };
});

app.directive('fileModel', ['$parse', function($parse) {
    return {
        restrict: 'A',
        link: function(scope, element, attrs) {
            var model = $parse(attrs.fileModel);
            var modelSetter = model.assign;

            element.bind('change', function() {
                scope.$apply(function() {
                    modelSetter(scope, element[0].files[0]);
                });
            });
        }
    };
}]);

app.directive('dynamic', function($compile) {
    return {
        restrict: 'A',
        replace: true,
        link: function(scope, ele, attrs) {
            scope.$watch(attrs.dynamic, function(html) {
                ele.html(html);
                $compile(ele.contents())(scope);
            });
        }
    };
})

app.directive('fileModel2', ['$parse', function($parse, $rootScope) {
    return {
        restrict: 'A',
        link: function(scope, element, attrs) {
            var model = $parse(attrs.fileModel2);
            var isMultiple = attrs.multiple;
            var modelSetter = model.assign;
            element.bind('change', function() {
                var values = [];
                angular.forEach(element[0].files, function(item) {
                    var value = {
                        name: item.name,
                        size: item.size,
                        url: URL.createObjectURL(item),
                        _file: item
                    };
                    values.push(value);
                });
                scope.$apply(function() {
                    if (isMultiple) {
                        modelSetter(scope, values);
                    } else {
                        modelSetter(scope, values[0]);
                    }
                });
            });
        }
    };
}]);

$(function() {
    Notification.init({
        "selector": ".alert"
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


/*$(document).keydown(function (event) {
    if (event.keyCode == 123) { // Prevent F12
        //return false;
    } else if (event.ctrlKey && event.shiftKey && event.keyCode == 73) { // Prevent Ctrl+Shift+I
        //return false;
    }
});*/

/*$(document).on("contextmenu", function(e) {
    e.preventDefault();
});*/