app.controller('guestController', function($scope, $state, authService, adminFactory, localStorageService, $compile) {

  init();
  $scope.today = new Date(moment().format("YYYY-MM-DD"));
  $scope.currentPage = 1;
  $scope.personal = {
    dlicense: "",
    dob: $scope.today,
    age: "",
    email: "",
    fname: "",
    handphone: "",
    hdmfno: "",
    mname: "",
    nationality: "",
    pob: "",
    pphone: "",
    religion: "",
    sex: "",
    sname: "",
    sssno: "",
    status: "",
    tinno: "",
    suffix:"",
    nname:"",
    weight:"",
    height:"",
    phealth:"",
    btype:"",
    app_e_name:"",
    app_e_number:"",
    app_e_notes:"",
    app_e_name2:"",
    app_e_number2:"",
    app_e_notes2:"",
    phouseno:"",
    pbldngname:"",
    pstreet:"",
    psubd:"",
    pbrngy:"",
    pcity:"",
    pprov:"",
    pzipcode:"",
    chouseno:"",
    cbldngname:"",
    cstreet:"",
    csubd:"",
    cbrngy:"",
    ccity:"",
    cprov:"",
    czipcode:""
  };
  // $scope.family = {
  //   fadd: "",
  //   fage: "",
  //   father: "",
  //   fno: "",
  //   foccu: "",
  //   madd: "",
  //   mage: "",
  //   mno: "",
  //   moccu: "",
  //   mother: "",
  //   sadd: "",
  //   sage: "",
  //   sno: "",
  //   soccu: "",
  //   spouse: ""
  // };
  $scope.scholar = [{
    scholarname: "",
    scholaryear: ""
  }];
  $scope.license = [{
    name: "",
    rating: "",
    date: $scope.today,
    place: ""
  }];
  $scope.workingexp = [{
    name: "",
    position: "",
    fdate: $scope.today,
    tdate: $scope.today,
    salary: "",
    responsibility: ""
  }];
  $scope.trainings = [{
    title: "",
    conduct: "",
    date: $scope.today,
    held: ""
  }];
  $scope.personalRef = [{
    name: "",
    contact: "",
    address: "",
    designation: ""
  }];
  $scope.children = [{
    name: "",
    bday: "",
    age: ""
  }];
  $scope.other = {
    Ycomp: "",
    dialect: "",
    hobbies: "",
    strength: "",
    weakness: "",
    yVAcc: "",
    yrDriving: "",
    comp: "",
    vAcc: ""
  };
  $scope.snapshotData = '';
  $scope.rqmts = [];
  $scope.company = '';

  $scope.family = [{
    name: "",
    bday: $scope.today,
    age: "",
    relationship: "",
    occ: "",
    phone: "",
    address: "",
    dependent: false
  }];

  $scope.education = [{
    level:"",
    name:"",
    fyear:"",
    tyear:"",
    gyear:"",
    course:""
  }];
  $scope.educationlvls = ["ELEMENTARY", "HIGH SCHOOL", "SENIOR HIGH SCHOOL", "VOCATIONAL", "COLLEGE", "MASTER'S", "DOCTORATE (PHD)"];
  $scope.relationships = ["SPOUSE", "SON", "DAUGHTER", "FATHER", "MOTHER", "BROTHER", "SISTER", "GRANDFATHER", "GRANDMOTHER", "COMMON-LAW PARTNER", "UNCLE", "AUNTIE", "COUSIN", "FATHER-IN-LAW", "MOTHER-IN-LAW", "SON-IN-LAW", "DAUGHTER-IN-LAW", "BROTHER-IN-LAW", "SISTER-IN-LAW"];

  function init() {
    $scope.comp = "";
    $scope.welcomeMessage = "ASPAC International Inc.";
    $scope.dataPrivacyAccepted = "NO";
    $show = false;
    var tplCrop = `<fieldset>
                    <div align="center"><h4>Select a company</h4></div>
                    <div class="row">
                      <div class="col-md-3 nopadding" align="center">
                        <img src="contents/images/companies/aspac.png" width="110px;" height="70px;" ng-class="{'w3-grayscale-max w3-hover-opacity': company != 'aspac' }" style="cursor: pointer;" ng-click="selectCompany('aspac', 'ASPAC International Inc.')"/>
                      </div>
                      <div class="col-md-3 nopadding" align="center">
                        <img src="contents/images/companies/superhawk.png" width="120px;" height="70px;" ng-class="{'w3-grayscale-max w3-hover-opacity': company != 'superhawk' }" style="cursor: pointer;" ng-click="selectCompany('superhawk', 'Superhawk Logistics Inc.')"/>
                      </div>
                      <div class="col-md-3 nopadding" align="center">
                        <img src="contents/images/companies/awli.png" width="100px;" height="70px;" ng-class="{'w3-grayscale-max w3-hover-opacity': company != 'awli' }" style="cursor: pointer;" ng-click="selectCompany('awli', 'ASPAC Worldwide Logistics Inc.')"/>
                      </div>
                      <div class="col-md-3 nopadding" align="center">
                        <img src="contents/images/companies/alkhemy.png" width="140px;" height="70px;" ng-class="{'w3-grayscale-max w3-hover-opacity': company != 'alkhemy' }" style="cursor: pointer;" ng-click="selectCompany('alkhemy', 'Alkhemy Holdings Inc.')"/>
                      </div>
                      <div class="col-md-12 w3-animate-zoom" ng-show="company != ''" align="center">
                        <br/>
                        <h4>Welcome to {{ welcomeMessage }}!</h4>
                        <div style="border-style: double; padding: 10px 20px 20px 20px; background-color: #DDDDDD;">
                          <h6><strong>DATA PRIVACY NOTICE AND CONSENT</strong></h6>
                          <div align="left" style="font-size: 13px;">
                              Any and all processing of personal information related to this job application shall be conducted in accordance with applicable laws taking into consideration appropriate security measures to ensure the confidentiality and/or integrity of the personal data.<br/><br/>
                              I hereby confirm that I am voluntarily giving my consent to the processing of my personal data and the use of my photo as I seek employment with {{ welcomeMessage }}<br/><br/>
                              I hereby attest to the veracity of the above information. Any materially false and or misleading information which I provide shall be a ground for my non-acceptance for employment. <br/><br/>
                              I also allow the company to verify the details in processing my application. If found during the course of my employment with the company, this shall be sufficient cause for my dismissal after the requisite due process. <br/><br/>
                              &nbsp; &nbsp; &nbsp; <input type="checkbox" ng-model="isAccepted" id="acceptCheck" style="background-color: white;"/> &nbsp; <strong><label for="acceptCheck" style="cursor: pointer;"> I accept and give my consent.</label></strong> 
                          </div>
                          <div align="right">
                            <button class="btn btn-danger" ng-hide="isAccepted" ng-click="decline()">Decline</button>
                            <button class="btn btn-success w3-animate-left" ng-show="isAccepted" ng-click="accept()">Continue >></button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </fieldset>`;

    var template = angular.element(tplCrop);
    var linkFn = $compile(template);
    var html = linkFn($scope);

    bootbox.dialog({
      message: html,
      size: "medium",
      closeButton: false
    });
  };

  $scope.selectCompany = function(company, message) {
    $scope.company = company;
    $scope.welcomeMessage = message;
  }

  $scope.decline = function() {
    bootbox.confirm("Confirm action <i>'Decline'</i>.", function(result) {
      if (result) {
        bootbox.hideAll();
        authService.logOut();
        $state.go('login');
      }
    })
  }
  $scope.accept = function() {
    bootbox.hideAll();
    $scope.dataPrivacyAccepted = "YES";
    $scope.rqmts = [];

    bootbox.dialog({
      message: `
            <fieldset>
              <div class="row" style="font-size: 12px;">
                <div class="col-md-6">
                  <input type='checkbox' id='r1'/> &nbsp; <label for='r1' style="cursor:pointer;">Transcript of Records </label> <br/>
                  <input type='checkbox' id='r2'/> &nbsp; <label for='r2' style="cursor:pointer;">Diploma </label> <br/>
                  <input type='checkbox' id='r3'/> &nbsp; <label for='r3' style="cursor:pointer;">Original Copy of NBI Clearance </label> <br/>
                  <input type='checkbox' id='r4'/> &nbsp; <label for='r4' style="cursor:pointer;">Original Copy of Cedula </label> <br/>
                  <input type='checkbox' id='r5'/> &nbsp; <label for='r5' style="cursor:pointer;">Original Copy of Police Clearance </label> <br/>
                  <input type='checkbox' id='r6'/> &nbsp; <label for='r6' style="cursor:pointer;">Original Copy of Barangay Clearance </label> <br/>
                  <input type='checkbox' id='r7'/> &nbsp; <label for='r7' style="cursor:pointer;">Print out of SSS Contributions </label> <br/>
                  <input type='checkbox' id='r8'/> &nbsp; <label for='r8' style="cursor:pointer;">Photocopy of E-1 Form </label> <br/>
                  <input type='checkbox' id='r9'/> &nbsp; <label for='r9' style="cursor:pointer;">TIN </label> <br/>
                  <input type='checkbox' id='r10'/> &nbsp; <label for='r10' style="cursor:pointer;">Pag-ibig number </label> <br/>
                </div>
                <div class="col-md-6">
                  <input type='checkbox' id='r11'/> &nbsp; <label for='r11' style="cursor:pointer;">Philhealth number </label> <br/>
                  <input type='checkbox' id='r12'/> &nbsp; <label for='r12' style="cursor:pointer;">2 pcs. 2x2 white background picture </label> <br/>
                  <input type='checkbox' id='r13'/> &nbsp; <label for='r13' style="cursor:pointer;">2 pcs. 1x1 blue background picture </label> <br/>
                  <label>PHOTOCOPY OF THE FOLLOWING</label><br/>
                  <input type='checkbox' id='r14'/> &nbsp; <label for='r14' style="cursor:pointer;">COE from previous employer </label> <br/>
                  <input type='checkbox' id='r15'/> &nbsp; <label for='r15' style="cursor:pointer;">Form No. 2316 or W2 </label> <br/>
                  <input type='checkbox' id='r16'/> &nbsp; <label for='r16' style="cursor:pointer;">Birth Certificate </label> <br/>
                  <input type='checkbox' id='r17'/> &nbsp; <label for='r17' style="cursor:pointer;">Birth Certificate of any dependents if any </label> <br/>
                  <input type='checkbox' id='r18'/> &nbsp; <label for='r18' style="cursor:pointer;">Marriage Contract, if any </label> <br/>
                </div>
              </div>
            </fieldset>`,
      title: "Requirement Checklist",
      size: "medium",
      closeButton: false,
      buttons: {
        yes: {
          label: "Done",
          className: "btn btn-primary",
          callback: function() {
            $x = 1;
            while ($x != 19) {

              if ($('#r' + $x + '').is(":checked")) {
                $scope.rqmts.push({
                  'req': 'Yes'
                });
              } else {
                $scope.rqmts.push({
                  'req': ''
                });
              }
              $x++;
            }
            console.log($scope.rqmts);
            return true;
          }
        }
      }
    });
  }

  testAge();

  function testAge() {
    var years = moment().diff('1994-08-04', 'years');

    console.log("Age is " + years);
  }

  $scope.nextPage = function() {
    if ($scope.currentPage == 1) {
      console.log($scope.personal);
      $scope.currentPage += 1;
    } else if ($scope.currentPage == 2) {
      console.log($scope.family.length);
      console.log($scope.children.length);
      $scope.currentPage += 1;
    } else if ($scope.currentPage == 3) {
      console.log($scope.education.length);
      $scope.currentPage += 1;
    } else if ($scope.currentPage == 4) {
      console.log($scope.scholar.length);
      console.log($scope.license.length);
      $scope.currentPage += 1;
    } else if ($scope.currentPage == 5) {
      console.log($scope.other);
      $scope.currentPage += 1;
    } else if ($scope.currentPage == 6) {
      console.log($scope.workingexp.length);
      console.log($scope.trainings.length);
      console.log($scope.personalRef.length);
      $scope.currentPage += 1;
    }


  }
  $scope.prevPage = function() {
    $scope.currentPage -= 1;

  }
  $scope.isPrint = false;
  $scope.printApp = function() {
    $scope.isPrint = true;
    console.log($scope.workingexp);
   
    $a = $scope.family.length - 1;
    $x = 0;
    $family = "";
    while ($a >= $x) {
      $dep = "NO";
      if ($scope.family[$x].dependent) {
        $dep = "YES";
      }
      $family = $family + `<tr>
            <td>` + $scope.family[$x].name + `</td>
            <td>` + moment($scope.family[$x].bday).format('YYYY-MM-DD') + `</td>
            <td>` + $scope.family[$x].age + `</td>
            <td>` + $scope.family[$x].address + `</td>
            <td>` + $scope.family[$x].relationship + `</td>
            <td>` + $scope.family[$x].occ + `</td>
            <td>` + $scope.family[$x].phone + `</td>
            <td>` + $scope.family[$x].address + `</td>
            <td>` + $dep + `</td>
          </tr>`;
      $x++;
    }

    $f = $scope.education.length - 1;
    $x = 0;
    $education = "";
    while ($f >= $x) {
      
      if ($scope.education[$x].level != '') {
         $education = $education + `<tr>
          <td>` + $scope.education[$x].level + `</td>
          <td>` + $scope.education[$x].name + `</td>
          <td>` + $scope.education[$x].tyear + `</td>
          <td>` + $scope.education[$x].fyear + `</td>
          <td>` + $scope.education[$x].gyear + `</td>
          <td>` + $scope.education[$x].course + `</td>
        </tr>`;
      }
     
      $x++;
    }

    $b = $scope.scholar.length - 1;
    $x = 0;
    $scholar = "";
    while ($b >= $x) {
      if ($scope.scholar[$x].scholarname != '') {
        $scholar = $scholar + "<tr><td>" + $scope.scholar[$x].scholarname + "</td><td>" + $scope.scholar[$x].scholaryear + "</td></tr>";

      }
      $x++;
    }

    $b = $scope.license.length - 1;
    $x = 0;
    $license = "";
    while ($b >= $x) {
      if ($scope.license[$x].name != '') {
        $license = $license + "<tr><td>" + $scope.license[$x].name + "</td><td>" + $scope.license[$x].rating + "</td><td>" + moment($scope.license[$x].date).format('YYYY-MM-DD') + "</td><td>" + $scope.license[$x].place + "</td></tr>";

      }
      $x++;
    }



    $c = $scope.workingexp.length - 1;
    $x = 0;
    $workingexp = "";
    while ($c >= $x) {
      if ($scope.workingexp[$x].name != "") {
        $workingexp = $workingexp + "<tr><td>" + $scope.workingexp[$x].name + "</td><td>" + $scope.workingexp[$x].position + "</td><td>" + moment($scope.workingexp[$x].fdate).format('YYYY-MM-DD') + " - " + moment($scope.workingexp[$x].tdate).format('YYYY-MM-DD') + "</td><td>" + $scope.workingexp[$x].salary + "</td><td>" + $scope.workingexp[$x].responsibility + "</td></tr>";
      }
      $x++;
    }


    $d = $scope.trainings.length - 1;
    $x = 0;
    $trainings = "";
    while ($d >= $x) {
      if ($scope.trainings[$x].title != "") {
        $trainings = $trainings + "<tr><td>" + $scope.trainings[$x].title + "</td><td>" + $scope.trainings[$x].conduct + "</td><td>" + moment($scope.trainings[$x].date).format('YYYY-MM-DD') + "</td><td>" + $scope.trainings[$x].held + "</td></tr>";
      }
      $x++;
    }

    $e = $scope.personalRef.length - 1;
    $x = 0;
    $personalRef = "";
    while ($e >= $x) {
      if ($scope.personalRef[$x].name != "") {
        $personalRef = $personalRef + "<tr><td>" + $scope.personalRef[$x].name + "</td><td>" + $scope.personalRef[$x].address + "/" + $scope.personalRef[$x].contact + "</td><td>" + $scope.personalRef[$x].designation + "</td></tr>";
      }
      $x++;
    }   

    var tplCrop = `<html>
                    <head>
                      <meta http-equiv="content-type" content="text/html; charset=utf-8" />
                      <style>
                        .line{
                          width: 100%;
                          border-bottom: 1px solid black;
                        }
                        div.half {
                          box-sizing: border-box;
                          display: inline-block;
                          width: 50%;
                        }
                        body{
                          font-family: 'Material-Design-Iconic-Font';
                        }
                        td { border-bottom: 1px solid #ddd; padding: 0px; }
                        @media print {
                          footer {page-break-after: always;}
                        }
                      </style>
                    </head>
                    <body>
                      <div align="center">
                        <img src="contents/images/companies/` + $scope.company + `.png" height="10%"/><br/>
                        <p> 
                          ASPAC INTERNATIONAL INC. <br/> 
                          Organization Development Department
                        </p>
                      </div>
                      <div align="center" style="width: 150px;position: absolute;top: 0px;right: 0px;">
                        <img src="` + $scope.tempImage + `" width="150px;"/><br/>
                        <p></p>
                      </div>
                      <br/><br/>
                      <div>
                        <table style="font-size: 12px; width: 100%;">
                          <tr style="background-color: #d9d9d9;">
                            <td colspan="5" style="padding: 2px;"><strong>PERSONAL INFORMATION</strong></td>
                          </tr>

                          <tr>
                            <td style="padding: 2px;">
                              <strong>Last Name:</strong> ` + $scope.personal.sname + `
                            </td>
                            <td style="padding: 2px;" colspan="2">
                              <strong>First Name:</strong> ` + $scope.personal.fname + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>Middle Name:</strong> ` + $scope.personal.mname + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>Suffix:</strong> ` + $scope.personal.suffix + `
                            </td>
                          </tr>
                          
                          <tr>
                            <td style="padding: 2px;">
                              <strong>Nickame:</strong> ` + $scope.personal.nname + `
                            </td>
                            <td style="padding: 2px;" colspan="2">
                              <strong>Date of Birth:</strong> ` + moment($scope.personal.dob).format('LL').toUpperCase() + `
                            </td>
                            <td style="padding: 2px;" colspan="2">
                              <strong>Place of Birth:</strong> ` + $scope.personal.pob + `
                            </td>
                          </tr>

                          <tr>
                            <td style="padding: 2px;" >
                              <strong>Religion:</strong> ` + $scope.personal.religion + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>Nationality:</strong> ` + $scope.personal.nationality + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>Civil Status:</strong> ` + $scope.personal.status + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>Sex:</strong> ` + $scope.personal.sex + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>Bloodtype:</strong> ` + $scope.personal.btype + `
                            </td>
                          </tr>

                          <tr>
                            <td style="padding: 2px;">
                              <strong>Mobile Phone:</strong> ` + $scope.personal.handphone + `
                            </td>
                            <td style="padding: 2px;" colspan="2">
                              <strong>Email Address:</strong> ` + $scope.personal.email + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>Weight:</strong> ` + $scope.personal.weight + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>Height:</strong> ` + $scope.personal.height + `
                            </td>
                          </tr>
                          
                          <tr>
                            <td style="padding: 2px;">
                              <strong>SSS No.:</strong> ` + $scope.personal.sssno + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>TIN No.:</strong> ` + $scope.personal.tinno + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>HDMF No.:</strong> ` + $scope.personal.hdmfno + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>Philhealth.:</strong> ` + $scope.personal.phealth + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>Driver's License No.:</strong> ` + $scope.personal.dlicense + `
                            </td>
                          </tr>
                        </table>

                        <table style="font-size: 12px; width: 100%;">
                          <tr style="background-color: #d9d9d9;">
                            <td colspan="3" style="padding: 2px;"><strong>CONTACT NUMBER IN CASE OF EMERGENCY</strong></td>
                          </tr>
                          <tr>
                            <td style="padding: 2px;">
                              <strong>Name:</strong> ` + $scope.personal.app_e_name + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>Contact No.:</strong> ` + $scope.personal.app_e_number + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>Relationship:</strong> ` + $scope.personal.app_e_notes + `
                            </td>
                          <tr>
                          <tr>
                            <td style="padding: 2px;">
                              <strong>Name:</strong> ` + $scope.personal.app_e_name2 + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>Contact No.:</strong> ` + $scope.personal.app_e_number2 + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>Relationship:</strong> ` + $scope.personal.app_e_notes2 + `
                            </td>
                          <tr>
                        </table>

                        <table style="font-size: 12px; width: 100%;">
                          <tr style="background-color: #d9d9d9;">
                            <td colspan="4" style="padding: 2px;"><strong>CITY ADDRESS</strong></td>
                          </tr>

                          <tr>
                            <td style="padding: 2px;">
                              <strong>House No/Block & Lot No:</strong> ` + $scope.personal.chouseno + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>Building Name:</strong> ` + $scope.personal.cbldngname + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>Street:</strong> ` + $scope.personal.cstreet + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>Subdivision/ Village:</strong> ` + $scope.personal.csubd + `
                            </td>
                          <tr>

                          <tr>
                            <td style="padding: 2px;">
                              <strong>Barangay:</strong> ` + $scope.personal.cbrngy + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>City:</strong> ` + $scope.personal.ccity + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>Province:</strong> ` + $scope.personal.cprov + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>Zipcode:</strong> ` + $scope.personal.czipcode + `
                            </td>
                          <tr>
                        </table>

                        <table style="font-size: 12px; width: 100%;">
                          <tr style="background-color: #d9d9d9;">
                            <td colspan="4" style="padding: 2px;"><strong>PERMANENT ADDRESS</strong></td>
                          </tr>

                          <tr>
                            <td style="padding: 2px;">
                              <strong>House No/Block & Lot No:</strong> ` + $scope.personal.phouseno + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>Building Name:</strong> ` + $scope.personal.pbldngname + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>Street:</strong> ` + $scope.personal.pstreet + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>Subdivision/ Village:</strong> ` + $scope.personal.psubd + `
                            </td>
                          <tr>

                          <tr>
                            <td style="padding: 2px;">
                              <strong>Barangay:</strong> ` + $scope.personal.pbrngy + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>City:</strong> ` + $scope.personal.pcity + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>Province:</strong> ` + $scope.personal.pprov + `
                            </td>
                            <td style="padding: 2px;">
                              <strong>Zipcode:</strong> ` + $scope.personal.pzipcode + `
                            </td>
                          <tr>
                        </table>

                        <table style="font-size: 12px; width: 100%;">
                          <tr style="background-color: #d9d9d9;">
                            <td colspan="9" style="padding: 2px;"><strong>FAMILY MEMBERS</strong></td>
                          </tr>
                          <tr>
                            <td style="padding: 2px;"><strong>Name</strong></td>
                            <td style="padding: 2px;"><strong>Birthday</strong></td>
                            <td style="padding: 2px;"><strong>Age</strong></td>
                            <td style="padding: 2px;"><strong>Address</strong></td>
                            <td style="padding: 2px;"><strong>Relationship</strong></td>
                            <td style="padding: 2px;"><strong>Occupation</strong></td>
                            <td style="padding: 2px;"><strong>Phone No.</strong></td>
                            <td style="padding: 2px;"><strong>Address</strong></td>
                            <td style="padding: 2px;"><strong>Dependent</strong></td>
                          </tr>
                          ` + $family + `
                        </table>

                        <table style="font-size: 12px; width: 100%;">
                          <tr style="background-color: #d9d9d9;">
                            <td colspan="9" style="padding: 2px;"><strong>EDUCATIONAL BACKGROUND</strong></td>
                          </tr>
                          <tr>
                            <td style="padding: 2px;"><strong>Education Level</strong></td>
                            <td style="padding: 2px;"><strong>Name of School/University</strong></td>
                            <td style="padding: 2px;"><strong>Year Started</strong></td>
                            <td style="padding: 2px;"><strong>Year Ended</strong></td>
                            <td style="padding: 2px;"><strong>Year Graduated</strong></td>
                            <td style="padding: 2px;"><strong>Course</strong></td>
                          </tr>
                          ` + $education + `
                        </table>
                        
                        <table style="font-size: 12px; width: 100%;">
                          <tr style="background-color: #d9d9d9;">
                            <td colspan="2" style="padding: 2px;"><strong>SCHOLARSHIPS / AWARDS</strong></td>
                          </tr>
                          <tr>
                            <td style="padding: 2px;"><strong>Name of Scholarship / Awards</strong></td>
                            <td style="padding: 2px;"><strong>Year Received</strong></td>
                          </tr>
                          ` + $scholar + `
                        </table>
                        <table style="font-size: 12px; width: 100%;">
                          <tr style="background-color: #d9d9d9;">
                            <td colspan="4" style="padding: 2px;"><strong>LICENSING EXAMINATION</strong></td>
                          </tr>
                          <tr>
                            <td style="padding: 2px;"><strong>Name of Exam</strong></td>
                            <td style="padding: 2px;"><strong>Rating</strong></td>
                            <td style="padding: 2px;"><strong>Date</strong></td>
                            <td style="padding: 2px;"><strong>Place</strong></td>
                          </tr>
                          ` + $license + `
                        </table>
                        <table style="font-size: 12px; width: 100%;">
                          <tr style="background-color: #d9d9d9;">
                            <td style="padding: 2px;"><strong>LANGUAGES / DIALECTS SPOKEN</strong></td>
                          </tr>
                          <tr>
                            <td style="padding: 2px;">` + $scope.other.dialect + `</td>
                          </tr>
                        </table>
                        <table style="font-size: 12px; width: 100%;">
                          <tr style="background-color: #d9d9d9;">
                            <td style="padding: 2px;"><strong>HOBBIES AND OTHER INTEREST</strong></td>
                          </tr>
                          <tr>
                            <td style="padding: 2px;">` + $scope.other.hobbies + `</td>
                          </tr>
                        </table>
                        <table style="font-size: 12px; width: 100%;">
                          <tr style="background-color: #d9d9d9;">
                            <td style="padding: 2px;"><strong>PERSONALITY TRAITS</strong></td>
                          </tr>
                          <tr>
                            <td style="padding: 2px;">
                              Strength: ` + $scope.other.strength + ` <br/>
                              Weaknesses: ` + $scope.other.weakness + `
                            </td>
                          </tr>
                        </table>
                        <table style="font-size: 12px; width: 100%;">
                          <tr style="background-color: #d9d9d9;">
                            <td style="padding: 2px;"><strong>ADDITIONAL INFORMATION</strong></td>
                          </tr>
                          <tr>
                            <td style="padding: 2px;">
                              Separated with a company with a cause: ` + $scope.other.comp + ` <br/>
                              ` + $scope.other.Ycomp + `
                            </td>
                          </tr>
                        </table>
                        <table style="font-size: 12px; width: 100%;">
                          <tr style="background-color: #d9d9d9;">
                            <td style="padding: 2px;"><strong>DRIVING INFORMATION</strong></td>
                          </tr>
                          <tr>
                            <td style="padding: 2px;">
                              Years of driving experience: ` + $scope.other.yrDriving + ` <br/>
                              Involved in vehicular acciden: ` + $scope.other.vAcc + ` <br/>
                              ` + $scope.other.yVAcc + `
                            </td>
                          </tr>
                        </table>
                        <table style="font-size: 12px; width: 100%;">
                          <tr style="background-color: #d9d9d9;">
                            <td colspan="5" style="padding: 2px;"><strong>WORKING EXPERIENCE</strong></td>
                          </tr>
                          <tr>
                            <td style="padding: 2px;"><strong>Employer's Name</strong></td>
                            <td style="padding: 2px;"><strong>Last Position Held</strong></td>
                            <td style="padding: 2px;"><strong>Date Employed</strong></td>
                            <td style="padding: 2px;"><strong>Last Salary Held</strong></td>
                            <td style="padding: 2px;"><strong>Responsibilities</strong></td>
                          </tr>
                          ` + $workingexp + `
                        </table>
                        <table style="font-size: 12px; width: 100%;">
                          <tr style="background-color: #d9d9d9;">
                            <td colspan="4" style="padding: 2px;"><strong>TRAININGS ATTENDED</strong></td>
                          </tr>
                          <tr>
                            <td style="padding: 2px;"><strong>Title</strong></td>
                            <td style="padding: 2px;"><strong>Conducted by</strong></td>
                            <td style="padding: 2px;"><strong>Date</strong></td>
                            <td style="padding: 2px;"><strong>Where Held</strong></td>
                          </tr>
                          ` + $trainings + `
                        </table>
                        <table style="font-size: 12px; width: 100%;">
                          <tr style="background-color: #d9d9d9;">
                            <td colspan="3" style="padding: 2px;"><strong>PERSONAL REFERENCE</strong></td>
                          </tr>
                          <tr>
                            <td style="padding: 2px;"><strong>Name</strong></td>
                            <td style="padding: 2px;"><strong>Address / Phone No.</strong></td>
                            <td style="padding: 2px;"><strong>Designation</strong></td>
                          </tr>
                          ` + $personalRef + `
                        </table>
                        <br/>
                        <hr>
                        <div style="font-size: 11px;" align="center">
                          <p >DATA PRIVACY NOTICE AND CONSENT</p>
                          <p align="left">
                            <i>
                              Any and all processing of personal information related to this job application shall be conducted in accordance with applicable laws taking into consideration appropriate security measures to ensure the confidentiality and/or integrity of the personal data.<br/><br/>
                              I hereby confirm that I am voluntarily giving my consent to the processing of my personal data and the use of my photo as I seek employment with ` + $scope.welcomeMessage + `<br/><br/>
                              I hereby attest to the veracity of the above information. Any materially false and or misleading information which I provide shall be a ground for my non-acceptance for employment. <br/><br/>
                              I also allow the company to verify the details in processing my application. If found during the course of my employment with the company, this shall be sufficient cause for my dismissal after the requisite due process. <br/><br/>
                              </i>
                          </p>
                        </div>
                        <hr/>
                        <div style="font-size: 12px;" align='right'>
                          <div style='width: 50%;' align='center'>
                          <br/><br/>
                          <u> &nbsp &nbsp &nbsp &nbsp` + $scope.personal.fname + " " + $scope.personal.mname + " " + $scope.personal.sname + ` &nbsp &nbsp &nbsp &nbsp</u> <br/> Applicant's Signature
                          </div>
                        </div>
                      </div>
                    </body>
                    </html>`;
    newWin = window.open("");
    newWin.document.write(tplCrop);
    newWin.print();
    newWin.close();
  }

  $scope.guestSubmit = function() {
    console.log("submit");
    if ($scope.snapshotData == '') {
      bootbox.alert("Take your initial picture");
    } else {
      $scope.personal.age = moment().diff($scope.personal.dob, 'years');
      console.log($scope.personal, $scope.family, $scope.family.length, $scope.children, $scope.children.length, $scope.education, $scope.education.length, $scope.scholar, $scope.scholar.length, $scope.license, $scope.license.length, $scope.other, $scope.workingexp, $scope.workingexp.length, $scope.trainings, $scope.trainings.length, $scope.personalRef, $scope.personalRef.length, $scope.snapshotData, $scope.rqmts);
      bootbox.confirm("Are you sure you want to submit this application?", function(res) {
        if (res) {
          // adminFactory.addApplicant($scope.personal, $scope.family, $scope.family.length, $scope.children, $scope.children.length, $scope.education, $scope.education.length, $scope.scholar, $scope.scholar.length, $scope.license, $scope.license.length, $scope.other, $scope.workingexp, $scope.workingexp.length, $scope.trainings, $scope.trainings.length, $scope.personalRef, $scope.personalRef.length, $scope.snapshotData, $scope.rqmts).then(function(results) {
          adminFactory.addApplicant($scope.personal, $scope.family, $scope.family.length, $scope.education, $scope.education.length, $scope.scholar, $scope.scholar.length, $scope.license, $scope.license.length, $scope.other, $scope.workingexp, $scope.workingexp.length, $scope.trainings, $scope.trainings.length, $scope.personalRef, $scope.personalRef.length, $scope.snapshotData, $scope.rqmts).then(function(results) {


            console.log(results);
            bootbox.alert(results.data);
            //authService.logOut();
            //$state.go('login');
          })
        }
      })
    }
  }

  $scope.printApplication = function() {
    $FrName = "";
    $FrAdd = "";
    $FrOcc = "";
    $FrPhone = "";

    $MrName = "";
    $MrAdd = "";
    $MrOcc = "";
    $MrPhone = "";

    $SrName = "";
    $SrAdd = "";
    $SrOcc = "";
    $SrPhone = "";

    adminFactory.printApplication('A1700386').then(function(results) {
      console.log(results);

      $awards = results.data.awards;
      $educ = results.data.educ;
      $exam = results.data.exam;

      $fam = results.data.fam;
      $other = results.data.other;
      $personal = results.data.personal;

      $ref = results.data.ref;
      $trainings = results.data.training;
      $work = results.data.work;



      $a = $fam.length - 1;
      $x = 0;
      $family = "";
      while ($a >= $x) {
        if ($fam[$x].app_relation_to == 'Children') {
          $family = $family + "<tr><td>" + $fam[$x].app_fam_name + "</td><td>" + $fam[$x].app_fam_age + "</td></tr>";
        } else {
          if ($fam[$x].app_relation_to == 'Father') {
            $FrName = $fam[$x].app_fam_name;
            $FrAdd = $fam[$x].app_fam_add;
            $FrOcc = $fam[$x].app_fam_occupation;
            $FrPhone = $fam[$x].app_contact_no;
          } else if ($fam[$x].app_relation_to == 'Mother') {
            $MrName = $fam[$x].app_fam_name;
            $MrAdd = $fam[$x].app_fam_add;
            $MrOcc = $fam[$x].app_fam_occupation;
            $MrPhone = $fam[$x].app_contact_no;
          } else {
            $SrName = $fam[$x].app_fam_name;
            $SrAdd = $fam[$x].app_fam_add;
            $SrOcc = $fam[$x].app_fam_occupation;
            $SrPhone = $fam[$x].app_contact_no;
          }
        }
        $x++;
      }
      $b = $awards.length - 1;
      $x = 0;
      $scholar = "";
      while ($b >= $x) {

        $scholar = $scholar + "<tr><td>" + $awards[$x].app_awards_des + "</td><td>" + $awards[$x].app_year + "</td></tr>";

        $x++;
      }

      $b = $exam.length - 1;
      $x = 0;
      $license = "";
      while ($b >= $x) {

        $license = $license + "<tr><td>" + $exam[$x].app_exam_des + "</td><td>" + $exam[$x].app_rating + "</td><td>" + $exam[$x].app_exam_date + "</td><td>" + $exam[$x].app_exam_place + "</td></tr>";

        $x++;
      }



      $c = $work.length - 1;
      $x = 0;
      $workingexp = "";
      while ($c >= $x) {

        $workingexp = $workingexp + "<tr><td>" + $work[$x].app_emp_name + "</td><td>" + $work[$x].app_last_post + "</td><td>" + $work[$x].app_employ_f + " - " + $work[$x].app_employ_t + "</td><td>" + $work[$x].app_salary + "</td><td>" + $work[$x].app_responsibility + "</td></tr>";

        $x++;
      }


      $d = $trainings.length - 1;
      $x = 0;
      $training = "";
      while ($d >= $x) {

        $training = $training + "<tr><td>" + $trainings[$x].app_title + "</td><td>" + $trainings[$x].app_conducted_by + "</td><td>" + $trainings[$x].app_date + "</td><td>" + $trainings[$x].app_where + "</td></tr>";

        $x++;
      }

      $e = $ref.length - 1;
      $x = 0;
      $personalRef = "";
      while ($e >= $x) {

        $personalRef = $personalRef + "<tr><td>" + $ref[$x].app_ref_name + "</td><td>" + $ref[$x].app_ref_add + "/" + $ref[$x].app_ref_contact + "</td><td>" + $ref[$x].app_designation + "</td></tr>";

        $x++;
      }

      $f = $educ.length - 1;
      $x = 0;
      //$education = {ccourse: "", cname:"", cyear:"", icourse:"", iname:"", iyear:"", pcourse:"", pname:"", pyear:"", scourse:"", sname:"", syear:"", vcourse:"", vname: "", vyear:""};
      $education = "";
      while ($f >= $x) {

        $education = $education + "<tr><td width='15%'><p2>" + $educ[$x].app_edu_level + "</td><td width='15%'>" + $educ[$x].app_edu_name + "</td><td width='15%'>" + $educ[$x].app_grad_year + "</td><td width='30%'>" + $educ[$x].app_course + "</td></tr>";
        $x++;
      }


      /*newWin= window.open("");
      newWin.document.write("<html>" + 
      "<body><head><style> p { font-size: 23px;} p2 { font-size: 11px;} table, td, tr { border-bottom: 1px solid #000; padding: 0px 7px; font-size: 13px;}</style></head><div style='width:300px; float:left;'><img src='contents/images/companies/aspac.png' width='30%'/><br/><p>Application for Employment</p></div><div align='right' style='width:100px; float:right;'><img src='contents/images/applicants/A1700386 .png' width='100px' height='100px'/>A1700386<br/></div>" + 
      $education + "</table>" +
      "<table width='100%'><tr style='background-color:#d9d9d9;'><td colspan='2'>Scholarships / Awards</td></tr>" + 
      "<tr><td><p2>Name of Scholarship / Awards</td><td><p2>Year Received</td></tr>" + 
      $scholar + "</table>" +
      "<table width='100%'><tr style='background-color:#d9d9d9;'><td colspan='4'>Licensing Examination/s Taken</td></tr>" + 
      "<tr><td><p2>Name of Examination</td><td><p2>Rating</td><td><p2>Date</td><td><p2>Place</td></tr>" + 
      $license + "</table>" +
      //$scope.other = {Ycomp:"", dialect:"", hobbies:"", strength:"", weakness:"", yVAcc:"", yrDriving:"0", comp: "No", vAcc: "No"};
      "<table width='100%'><tr style='background-color:#d9d9d9;'><td>Languages/Dialects Spoken</td></tr>" + 
      "<tr><td>" + $other[0].app_languages_a + "<br/></td></tr>" + 
      "<tr style='background-color:#d9d9d9;'><td>Hobbies and other interest</td></tr>" + 
      "<tr><td>" + $other[0].app_hobbies_a + "<br/></td></tr>" + 
      "<tr style='background-color:#d9d9d9;'><td>Personality Traits</td></tr>" + 
      "<tr><td><p2>Strength </p2><br/>" + $other[0].app_strength_a + " <br/><p2>Weaknesses </p2><br/>" + $other[0].app_weakness_a + "<br/></td></tr>" + 
      "<tr style='background-color:#d9d9d9;'><td>Additional Information</td></tr>" + 
      "<tr><td><p2>Separated with a company with a cause </p2>" + $other[0].app_comp_sep + "</br/> " + $other[0].app_comp_sep_dtl + " </td></tr>" + 
      "<tr style='background-color:#d9d9d9;'><td>Driving Information</td></tr>" + 
      "<tr><td><p2>Years of driving experience </p2>" + $other[0].app_drive_year + "</br/> Involved in vehicular accident " + $other[0].app_drive_accident + " <br/>" + $other[0].app_drive_accident_dtl + " </td></tr></table>" + 
      "<table width='100%'><tr style='background-color:#d9d9d9;'><td colspan='5'>Working Experience</td></tr>" + 
      "<tr><td><p2>Employer's Name</p2></td><td><p2>Last Position Held</p2></td><td><p2>Date Employed</p2></td><td><p2>Last Salary held</p2></td><td><p2>Responsibilitie</p2>s</td></tr>" + 
      $workingexp + "</table>" +
      "<table width='100%'><tr style='background-color:#d9d9d9;'><td colspan='5'>Trainings Attended</td></tr>" + 
      "<tr><td><p2>Title</p2></td><td><p2>Conducted By</p2></td><td><p2>Date</p2></td><td><p2>Where Held</p2></td></tr>" + 
      $training + "</table>" +
      "<table width='100%'><tr style='background-color:#d9d9d9;'><td colspan='5'>Personal References</td></tr>" + 
      "<tr><td><p2>Name</p2></td><td><p2>Address / Phone No.</p2></td><td><p2>Designation</p2></td></tr>" + 
      $personalRef + "</table>" +
      "</div><div align='right'><div style='width: 50%;' align='center'><br/><br/><u> &nbsp &nbsp &nbsp &nbsp" + $personal[0].app_fname  + " " + $personal[0].app_mi + " " + $personal[0].app_lname + " &nbsp &nbsp &nbsp &nbsp</u> <br/> Applicant's Signature</div></div>" +
      "</body></html>");
      newWin.print();
      newWin.close();*/
      newWin = window.open("");
      newWin.document.write("<html>" +
        "<body><head><style> p { font-size: 23px;} p2 { font-size: 11px;} table, td, tr { border-bottom: 1px solid #000; padding: 0px 7px; font-size: 13px;}</style></head><div style='width:300px; float:left;'><img src='contents/images/companies/aspac.png' width='20%'/><br/><p>Application for Employment</p></div><div align='right' style='width:100px; float:right;'><img src='contents/images/applicants/A1700386.png' width='100px' height='100px'/>A1700386<br/></div>" +
        "<div><table width='100%'><tr style='background-color:#d9d9d9;'><td colspan='5'>Personal Data</td></tr>" +
        "<tr><td width='20%'><p2>Surname: </p2><br/>" + $personal[0].app_lname + "</td><td width='20%'><p2>Name:</p2><br/>" + $personal[0].app_fname + "</td><td width='20%'><p2>Middle Name:</p2><br/>" + $personal[0].app_mi + "</td><td width='20%'><p2>Suffix:</p2><br/>" + $personal[0].app_suffix + "</td><td width='20%'><p2>Nickame:</p2><br/>" + $personal[0].app_nname + "</td><td width='20%'></td></tr>" +
        
        "<tr><td width='20%' colspan='3'><p2>Residential Address: </p2><br/>" + $personal[0].app_res_add_a + "</td><td width='20%' colspan='2'><p2>Phone:</p2><br/>" + $personal[0].app_res_tel + "</td></tr>" +
        "<tr><td width='20%' colspan='3'><p2>Provincial Address: </p2><br/>" + $personal[0].app_prov_add_a + "</td><td width='20%' colspan='2'><p2>Phone:</p2><br/>" + $personal[0].app_prov_tell_no + "</td></tr>" +
        
        "<tr><td width='20%'><p2>Mobilephone: </p2><br/>" + $personal[0].app_handphone + "</td><td width='20%'><p2>E-mail Address:</p2><br/>" + $personal[0].app_email + "</td><td width='20%'><p2>Date of Birth:</p2><br/>" + $personal[0].app_bday + "</td><td width='20%'><p2>Place of Birth:</p2><br/>" + $personal[0].app_bday_place + "</td><td width='20%'><p2>Religion: </p2><br/>" + $personal[0].app_religion + "</td></tr>" +
        "<tr><td width='20%'><p2>Nationality:</p2><br/>" + $personal[0].app_nationality + "</td><td width='20%'><p2>Status:</p2><br/>" + $personal[0].app_m_status + "</td><td width='20%'><p2>Gender:</p2><br/>" + $personal[0].app_gender + "</td></tr>" +
        "<tr><td width='20%'><p2>Driver's License No: </p2><br/>" + $personal[0].app_driver_no + "</td><td width='20%'><p2>SSS No:</p2><br/>" + $personal[0].app_sss + "</td><td width='20%'><p2>TIN No:</p2><br/>" + $personal[0].app_tin + "</td><td width='20%'><p2>HDMF No:</p2><br/>" + $personal[0].app_pagibig + "</td><td width='20%'><p2>HDMF No:</p2><br/>" + $personal[0].app_philhealth + "</td></tr></table>" +
        
        "<table width='100%'><tr style='background-color:#d9d9d9;'><td colspan='3'>Contact In Case of Emergency</td></tr>" +
        "<tr><td width='20%'><p2>Contact Name:</p2><br/>" + $personal[0].app_e_name + "</td><td width='20%'><p2>Contact Number:</p2><br/>" + $personal[0].app_e_number + "</td><td width='20%'><p2>Relationship:</p2><br/>" + $personal[0].app_e_notes + "</td></tr>"+
        "<tr><td width='20%'><p2>Contact Name:</p2><br/>" + $personal[0].app_e_name2 + "</td><td width='20%'><p2>Contact Number:</p2><br/>" + $personal[0].app_e_number2 + "</td><td width='20%'><p2>Relationship:</p2><br/>" + $personal[0].app_e_notes2 + "</td></tr>"+"</table>" +

        "<table width='100%'><tr style='background-color:#d9d9d9;'><td colspan='5'>Family Members</td></tr>" +
        "<tr><td></td><td>Age</td><td>Address</td><td>Occupation</td><td>Phone No</td><tr>" +
        "<tr><td>Father: </td><td>" + $FrName + "</td><td>" + $FrAdd + "</td><td>" + $FrOcc + "</td><td>" + $FrPhone + "</td><tr>" +
        "<tr><td>Mother: </td><td>" + $MrName + "</td><td>" + $MrAdd + "</td><td>" + $MrOcc + "</td><td>" + $MrPhone + "</td><tr>" +
        "<tr><td>Spouse: </td><td>" + $SrName + "</td><td>" + $SrAdd + "</td><td>" + $SrOcc + "</td><td>" + $SrPhone + "</td><tr></table>" +
        
        "<table width='100%'><tr style='background-color:#d9d9d9;'><td colspan='2'>Children</td></tr>" +
        "<tr><td>Children</td><td>Age</td></tr>" +
        $family + "</table>" +
        
        "<table width='100%'><tr style='background-color:#d9d9d9;'><td colspan='6'>Educational Background</td></tr>" +
        "<tr><td width='15%'>Level</td><td width='45%'><p2>Name of School / University</td><td width='10%'><p2>Year Started</td><td width='10%'><p2>Year Ended</td><td width='10%'><p2>Year Graduated</td><td width='30%'><p2>Course</td></tr>" +
        $education + "</table>" +
        
        "<table width='100%'><tr style='background-color:#d9d9d9;'><td colspan='2'>Scholarships / Awards</td></tr>" +
        "<tr><td><p2>Name of Scholarship / Awards</td><td><p2>Year Received</td></tr>" +
        $scholar + "</table>" +
        "<table width='100%'><tr style='background-color:#d9d9d9;'><td colspan='4'>Licensing Examination/s Taken</td></tr>" +
        "<tr><td><p2>Name of Examination</td><td><p2>Rating</td><td><p2>Date</td><td><p2>Place</td></tr>" +
        $license + "</table>" +
        //$scope.other = {Ycomp:"", dialect:"", hobbies:"", strength:"", weakness:"", yVAcc:"", yrDriving:"0", comp: "No", vAcc: "No"};
        "<table width='100%'><tr style='background-color:#d9d9d9;'><td>Languages/Dialects Spoken</td></tr>" +
        "<tr><td>" + $other[0].app_languages_a + "<br/></td></tr>" +
        "<tr style='background-color:#d9d9d9;'><td>Hobbies and other interest</td></tr>" +
        "<tr><td>" + $other[0].app_hobbies_a + "<br/></td></tr>" +
        "<tr style='background-color:#d9d9d9;'><td>Personality Traits</td></tr>" +
        "<tr><td><p2>Strength </p2><br/>" + $other[0].app_strength_a + " <br/><p2>Weaknesses </p2><br/>" + $other[0].app_weakness_a + "<br/></td></tr>" +
        "<tr style='background-color:#d9d9d9;'><td>Additional Information</td></tr>" +
        "<tr><td><p2>Separated with a company with a cause </p2>" + $other[0].app_comp_sep + "</br/> " + $other[0].app_comp_sep_dtl + " </td></tr>" +
        "<tr style='background-color:#d9d9d9;'><td>Driving Information</td></tr>" +
        "<tr><td><p2>Years of driving experience </p2>" + $other[0].app_drive_year + "</br/> Involved in vehicular accident " + $other[0].app_drive_accident + " <br/>" + $other[0].app_drive_accident_dtl + " </td></tr></table>" +
        "<table width='100%'><tr style='background-color:#d9d9d9;'><td colspan='5'>Working Experience</td></tr>" +
        "<tr><td><p2>Employer's Name</p2></td><td><p2>Last Position Held</p2></td><td><p2>Date Employed</p2></td><td><p2>Last Salary held</p2></td><td><p2>Responsibilitie</p2>s</td></tr>" +
        $workingexp + "</table>" +
        "<table width='100%'><tr style='background-color:#d9d9d9;'><td colspan='5'>Trainings Attended</td></tr>" +
        "<tr><td><p2>Title</p2></td><td><p2>Conducted By</p2></td><td><p2>Date</p2></td><td><p2>Where Held</p2></td></tr>" +
        $training + "</table>" +
        "<table width='100%'><tr style='background-color:#d9d9d9;'><td colspan='5'>Personal References</td></tr>" +
        "<tr><td><p2>Name</p2></td><td><p2>Address / Phone No.</p2></td><td><p2>Designation</p2></td></tr>" +
        $personalRef + "</table>" +
        "</div><div align='right'><div style='width: 50%;' align='center'><br/><br/><u> &nbsp &nbsp &nbsp &nbsp" + $personal[0].app_fname + " " + $personal[0].app_mi + " " + $personal[0].app_lname + " &nbsp &nbsp &nbsp &nbsp</u> <br/> Applicant's Signature</div></div>" +
        "</body></html>");
      newWin.print();
      newWin.close();
    })

  }

  $scope.scholarAdd = function() {
    $scope.scholar.push({
      scholarname: "",
      scholaryear: ""
    });
  }
  $scope.educAdd = function() {
    $scope.education.push({
      level: "",
      name: "",
      tyear: "",
      fyear: "",
      gyear: "",
      course: ""
    });
  }
  $scope.childrenAdd = function() {
    $scope.children.push({
      name: "",
      age: ""
    });
  }
  $scope.licenseAdd = function() {
    $scope.license.push({
      name: "",
      rating: "",
      date: $scope.today,
      place: ""
    });
  }
  $scope.workAdd = function() {
    $scope.workingexp.push({
      name: "",
      position: "",
      fdate: $scope.today,
      tdate: $scope.today,
      salary: "",
      responsibility: ""
    });
  }
  $scope.trainingAdd = function() {
    $scope.trainings.push({
      title: "",
      conduct: "",
      date: $scope.today,
      held: ""
    });
  }
  $scope.personalRefAdd = function() {
    $scope.personalRef.push({
      name: "",
      address: "",
      designation: ""
    });
  }

  $scope.addFamily = function() {
    $scope.family.push({
      name: "",
      bday: $scope.today,
      age: "",
      relationship: "",
      occ: "",
      phone: "",
      address: "",
      dependent: false
    });
  }
  $scope.removeRow = function($item, $index) {
    if ($item == "family") {
      $scope.family.splice($index, 1);
    } else if ($item == "scholar") {
      $scope.scholar.splice($index, 1);
    } else if ($item == "children") {
      $scope.children.splice($index, 1);
    } else if ($item == "license") {
      $scope.license.splice($index, 1);
    } else if ($item == "workingexp") {
      $scope.workingexp.splice($index, 1);
    } else if ($item == "trainings") {
      $scope.trainings.splice($index, 1);
    } else if ($item == "personalRef") {
      $scope.personalRef.splice($index, 1);
    } else if ($item == "education") {
      $scope.education.splice($index, 1);
    }
  }

  $scope.computeAge = function(date, index) {
    console.log(date);
    date = moment(date).format("YYYY-MM-DD");
    console.log(date);
    console.log(moment().diff(date, 'years'));
    $scope.family[index].age = moment().diff(date, 'years');
    console.log($scope.family[index].age);
  }



  var _video = null,
    patData = null;

  $scope.showDemos = false;
  $scope.edgeDetection = false;
  $scope.mono = false;
  $scope.invert = false;

  $scope.patOpts = {
    x: 50,
    y: 25,
    w: 150,
    h: 200
  };


  $scope.channel = {};

  $scope.webcamError = false;
  $scope.onError = function(err) {
    $scope.$apply(
      function() {
        $scope.webcamError = err;
      }
    );
  };

  $scope.onSuccess = function() {

    _video = $scope.channel.video;
    $scope.$apply(function() {
      $scope.patOpts.w = _video.width;
      $scope.patOpts.h = _video.height;
      $scope.showDemos = true;
    });
  };

  $scope.onStream = function(stream) {
    // You could do something manually with the stream.
  };


  /**
   * Make a snapshot of the camera data and show it in another canvas.
   */

  $scope.isImgOk = false;

  $scope.makeSnapshot = function makeSnapshot() {
    if (_video) {
      $scope.patCanvas = document.querySelector('#snapshot');
      if (!$scope.patCanvas) return;

      $scope.patCanvas.width = _video.width;
      $scope.patCanvas.height = _video.height;
      $scope.ctxPat = $scope.patCanvas.getContext('2d');

      var idata = getVideoData($scope.patOpts.x, $scope.patOpts.y, $scope.patOpts.w, $scope.patOpts.h);
      $scope.ctxPat.putImageData(idata, 0, 0);

      sendSnapshotToServer($scope.patCanvas.toDataURL());

      $scope.patData = idata;
    }
  };

  /**
   * Redirect the browser to the URL given.
   * Used to download the image by passing a dataURL string
   */
  $scope.downloadSnapshot = function downloadSnapshot(dataURL) {
    $scope.isImgOk = true;
    $scope.tempImage = dataURL;
    console.log(dataURL);
  };

  $scope.takeAgain = function() {
    $scope.isImgOk = false;
    console.log($scope.snapshotData);
    $scope.snapshotData = "";
  }



  var getVideoData = function getVideoData(x, y, w, h) {
    var hiddenCanvas = document.createElement('canvas');
    hiddenCanvas.width = _video.width;
    hiddenCanvas.height = _video.height;
    var ctx = hiddenCanvas.getContext('2d');
    ctx.drawImage(_video, 0, 0, _video.width, _video.height);
    return ctx.getImageData(x, y, w, h);
  };

  /**
   * This function could be used to send the image data
   * to a backend server that expects base64 encoded images.
   *
   * In this example, we simply store it in the scope for display.
   */
  var sendSnapshotToServer = function sendSnapshotToServer(imgBase64) {
    $scope.snapshotData = imgBase64;
  };

  // var getPixelData = function getPixelData(data, width, col, row, offset) {
  //     return data[((row*(width*4)) + (col*4)) + offset];
  // };

  // var setPixelData = function setPixelData(data, width, col, row, offset, value) {
  //     data[((row*(width*4)) + (col*4)) + offset] = value;
  // };

  (function() {
    var requestAnimationFrame = window.requestAnimationFrame || window.mozRequestAnimationFrame ||
      window.webkitRequestAnimationFrame || window.msRequestAnimationFrame;
    window.requestAnimationFrame = requestAnimationFrame;
  })();

  var start = Date.now();

  /**
   * Apply a simple edge detection filter.
   */
  function applyEffects(timestamp) {
    var progress = timestamp - start;

    if (_video && $scope.edgeDetection) {
      var videoData = getVideoData(0, 0, _video.width, _video.height);

      var resCanvas = document.querySelector('#result');
      if (!resCanvas) return;

      resCanvas.width = _video.width;
      resCanvas.height = _video.height;
      var ctxRes = resCanvas.getContext('2d');
      ctxRes.putImageData(videoData, 0, 0);

      // apply edge detection to video image
      Pixastic.process(resCanvas, "edges", {
        mono: $scope.mono,
        invert: $scope.invert
      });
    }

    if (progress < 20000) {
      requestAnimationFrame(applyEffects);
    }
  }

  requestAnimationFrame(applyEffects);



})