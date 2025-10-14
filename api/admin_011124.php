<?php

function getAllUsers(){ 
	$data = array();
	$sql = "SELECT emp_code, sur_name, given_name, mi_name, emp_status, emp_email, u_code FROM Employee_list ORDER BY emp_code ASC";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute();
	while($row = $stmt->fetch()){
		if($row['emp_status'] == 'ACT'){
			$row['emp_status'] = true;
		}else{
			$row['emp_status'] = false;
		}

		$data[] = $row;
	}
	echo json_encode(utf8ize($data));
}

function uploadFile(){
	$data = array();
	try{
		$name = basename($_POST["name"]);
		$pathInPieces = explode('/', $_SERVER['DOCUMENT_ROOT']);
		$dr = $pathInPieces[0] . "/www/HRIS-Plus-Version-2.0/contents/images/employees/".$name.".jpg";
		//$dr = $pathInPieces[0] . "/wamp/www/hris-current2.3/contents/images/employees/";
		$data = array();
		if(move_uploaded_file($_FILES["file"]["tmp_name"], $dr)){
			$data['message'] = "success"; 
		}else{
			$data['message'] = "failed"; 
		}
	}catch(Exception $e){
		$data['message'] = $e;
	}
	echo json_encode($data);
}

function uploadLeaveFile(){
	$data = array();
	try{
		$leave_id = basename($_POST["leave_id"]);
		$name = basename($_POST["name"]); //format (leave_id + _ + file name)
		$emp_code = basename($_POST["emp_code"]);
		$pathInPieces = explode('/', $_SERVER['DOCUMENT_ROOT']);
		if(!file_exists($pathInPieces[0] . "/www/HRIS-Plus-Version-2.0/contents/files/leave-files/".$emp_code)){
			mkdir($pathInPieces[0] . "/www/HRIS-Plus-Version-2.0/contents/files/leave-files/".$emp_code, 0755, true);
		}
		$dr = $pathInPieces[0] . "/www/HRIS-Plus-Version-2.0/contents/files/leave-files/".$emp_code."/".$name;
		$data = array();
		if(move_uploaded_file($_FILES["file"]["tmp_name"], $dr)){
			$db = null;
			$sql = "INSERT INTO leave_attachment(lv_id, file_name) VALUES(?, ?)";
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute(array((int)$leave_id, $name));
			$data['message'] = "success"; 
		}else{
			$data['message'] = "failed";
		}
	}catch(Exception $e){
		$data['message'] = $e;
	}
	echo json_encode($data);
}

function getEmploymentStatus(){
	$data = array();
	$sql = "SELECT * FROM employment_stat";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute();
	while($row = $stmt->fetch()){
		$data[] = $row;
	}
	echo json_encode(utf8ize($data));
}

function getBranch(){
	$data = array();
	$sql = "SELECT * FROM branch";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute();
	while($row = $stmt->fetch()){
		$data[] = $row;
	}
	echo json_encode(utf8ize($data));
}

function getSalaryAccess(){
	$data = array();
	$sql = "SELECT * FROM empsalary_access";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute();
	while($row = $stmt->fetch()){
		$data[] = $row;
	}
	echo json_encode(utf8ize($data));
}


function getAllDepartments(){
	$sql = "SELECT * FROM department_list";
	$data = array();
	$departments = array();
	$sql = "SELECT id, comp_name, comp_prefix FROM Company_list";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute();
	while($row = $stmt->fetch()){
		$sql2 = "SELECT * FROM department_list WHERE comp_id = ?";
		$db2 = null;
		$db2 = getConnection();
		$stmt2 = $db2->prepare($sql2);
		$stmt2->execute(array($row['id']));
		while($row2 = $stmt2->fetch()){
			$departments[] = $row2;
		}
		$data[] = array(
			'id'=> $row['id'], 
			'comp_name'=> $row['comp_name'], 
			'comp_prefix'=> $row['comp_prefix'], 
			'departments' => $departments
		);
		$departments = array();
	}
	echo json_encode(utf8ize($data));
}
function getAllDivisions(){
	$sql = "SELECT * FROM department_list";
	$data = array();
	$divisions = array();
	$sql = "SELECT id, comp_name, comp_prefix FROM Company_list";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute();
	while($row = $stmt->fetch()){
		$sql2 = "SELECT * FROM division_list WHERE comp_id = ?";
		$db2 = null;
		$db2 = getConnection();
		$stmt2 = $db2->prepare($sql2);
		$stmt2->execute(array($row['id']));
		while($row2 = $stmt2->fetch()){
			$divisions[] = $row2;
		}
		$data[] = array(
			'id'=> $row['id'], 
			'comp_name'=> $row['comp_name'], 
			'comp_prefix'=> $row['comp_prefix'], 
			'divisions' => $divisions
		);
		$divisions = array();
	}
	echo json_encode(utf8ize($data));
}

function getAllSections(){
	$sql = "SELECT * FROM department_list";
	$data = array();
	$sections = array();
	$sql = "SELECT id, comp_name, comp_prefix FROM Company_list";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute();
	while($row = $stmt->fetch()){
		$sql2 = "SELECT * FROM section_list WHERE comp_id = ?";
		$db2 = null;
		$db2 = getConnection();
		$stmt2 = $db2->prepare($sql2);
		$stmt2->execute(array($row['id']));
		while($row2 = $stmt2->fetch()){
			$sections[] = $row2;
		}
		$data[] = array(
			'id'=> $row['id'], 
			'comp_name'=> $row['comp_name'], 
			'comp_prefix'=> $row['comp_prefix'], 
			'sections' => $sections
		);
		$sections = array();
	}
	echo json_encode(utf8ize($data));
}

function getAllPositions(){
	$data = array();
	$positions = array();
	$sql = "SELECT id, comp_name, comp_prefix FROM Company_list";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute();
	while($row = $stmt->fetch()){
		$sql2 = "SELECT * FROM position_list WHERE comp_id = ?";
		$db2 = null;
		$db2 = getConnection();
		$stmt2 = $db2->prepare($sql2);
		$stmt2->execute(array($row['id']));
		while($row2 = $stmt2->fetch()){
			$positions[] = $row2;
		}
		$data[] = array(
			'id'=> $row['id'], 
			'comp_name'=> $row['comp_name'], 
			'comp_prefix'=> $row['comp_prefix'], 
			'positions' => $positions
		);
		$positions = array();
	}
	echo json_encode(utf8ize($data));
}


function getAllPositions2(){
	$data = array();
	$sql = "SELECT *, (SELECT di_name FROM division_list WHERE id = div_id) AS div_desc, (SELECT d_name FROM department_list WHERE id = dept_id) AS dept_desc, (SELECT comp_prefix FROM Company_list WHERE id = comp_id) AS comp_desc FROM position_list";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute();
	$row = $stmt->fetchAll();
	$data = $row;

	echo json_encode($data);
}

function createPR(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$pr_details = $data['pr'];
	$trxno = $pr_details->emp_code . date("YmdHis");
	$data = array();

	try{
		$sql = "INSERT INTO pr_details(
					pr_status, 
					pr_date_need, 
					pr_num_rqrd, 
					pr_age_range, 
					pr_sex, 
					pr_emp_status,
					pr_emp_oth_status,
					pr_reason_rqst, 
					pr_reason_rqst_dtl, 
					pr_educ1, 
					pr_educ2, 
					pr_educ3, 
					pr_wrk_exp1,
					pr_wrk_exp2,
					pr_wrk_exp3,
					pr_licensing_req1,
					pr_licensing_req2,
					pr_licensing_req3,
					pr_skills,
					pr_skills_1,
					pr_skills_2,
					pr_personal_char,
					pr_personal_char_1,
					pr_personal_char_2,
					pr_dept,
					pr_dept_des,
					pr_div,
					pr_div_des,
					pr_position_id,
					pr_position_des,
					pr_date_created,
					pr_req_id,
					pr_req_by,
					approver,
					pr_rcmd_id,
					pr_rcmd_by,
					pr_trx,
					encoded_by
				) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";

		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array(
			(string)'X',
			(string)$pr_details->dateNeeded,
			(int)$pr_details->noRequired,
			(string)$pr_details->ageRange,
			(string)$pr_details->sex,
			(string)$pr_details->status,
			(string)$pr_details->statusOthers,
			(string)$pr_details->reason,
			(string)$pr_details->reasonRemarks,
			(string)$pr_details->educ1,
			(string)$pr_details->educ2,
			(string)$pr_details->educ3,
			(string)$pr_details->exp1,
			(string)$pr_details->exp2,
			(string)$pr_details->exp3,
			(string)$pr_details->license1,
			(string)$pr_details->license2,
			(string)$pr_details->license3,
			(string)$pr_details->skill1,
			(string)$pr_details->skill2,
			(string)$pr_details->skill3,
			(string)$pr_details->char1,
			(string)$pr_details->char2,
			(string)$pr_details->char3,
			(int)$pr_details->deptID,
			(string)$pr_details->department,
			(int)$pr_details->divID,
			(string)$pr_details->division,
			(int)$pr_details->posID,
			(string)$pr_details->position,
			(string)date("Y-m-d"),
			(string)$pr_details->requestedByID,
			(string)$pr_details->requestedBy,
			(string)$pr_details->recommendedByID,
			(string)$pr_details->receivedByID,
			(string)$pr_details->receivedBy,
			(string)$trxno,
			(string)$pr_details->emp_code
		));
		$db = null;
		$sql = "SELECT id FROM pr_details WHERE pr_trx = ?";
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($trxno));
		$row = $stmt->fetch();

		$prRequestLog = addPRLog(
				"Personnel Requisition Created by " . $pr_details->requestedBy . " Date: " . convertDate($pr_details->requestedByDate), 
				$pr_details->requestedBy,
				date("Y-m-d"),
				(int)$row['id']
			);

		$prRecommendLog = addPRLog(
				"Personnel Requisition Recommended by " . $pr_details->recommendedBy . " Date: " . convertDate($pr_details->recommendedByDate), 
				$pr_details->recommendedBy,
				date("Y-m-d"),
				(int)$row['id']
			);

		$prReceivedLog = addPRLog(
				"Personnel Requisition Received by " . $pr_details->receivedBy . " Date: " . convertDate($pr_details->receivedByDate), 
				$pr_details->receivedBy,
				date("Y-m-d"),
				(int)$row['id']
			);

		$prApprovedLog = addPRLog(
				"Personnel Requisition Approved by " . $pr_details->approvedBy . " Date: " . convertDate($pr_details->approvedByDate), 
				$pr_details->approvedBy,
				date("Y-m-d"),
				(int)$row['id']
			);

		$data['message'] = "success";
	}catch(PDOException $e){
		$data['message'] = "Error: " . $e;
	}
	
	echo json_encode($data);
}

function addPRLog($history, $updatedBy, $date, $prID){
	$sql = "INSERT INTO pr_log(pr_history, pr_update_by, pr_date_updated, pr_id) VALUES(?, ?, ?, ?)";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array(
		$history,
		$updatedBy,
		$date,
		$prID
	));
	$db = null;
}


function getPositionData(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$id = $data['id'];

	$data = array();
	$sql = "SELECT * FROM position_list WHERE id = ?";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array($id));
	$row = $stmt->fetch();

	//Company Head
	$sql = "SELECT a.id, a.Post_title, b.emp_name FROM position_list a, employee_record b, Employee_list c WHERE a.comp_id = ? AND a.ch = 'Y' AND a.id = b.position AND b.emp_code = c.emp_code AND c.emp_status = 'ACT'";
	$db = null;
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array($row['comp_id']));
	$companyHead = array();
	while($row2 = $stmt->fetch()){
		$companyHead[] = $row2;
	}

	//Department Head
	$sql = "SELECT a.id, a.Post_title, b.emp_name FROM position_list a, employee_record b, Employee_list c WHERE a.dept_id = ? AND a.dh = 'Y' AND a.id = b.position AND b.emp_code = c.emp_code AND c.emp_status = 'ACT'";
	$db = null;
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array($row['dept_id']));
	$departmentHead = array();
	while($row3 = $stmt->fetch()){
		$departmentHead[] = $row3;
	}

	//Division Head
	$sql = "SELECT a.id, a.Post_title, b.emp_name FROM position_list a, employee_record b, Employee_list c WHERE a.div_id = ? AND a.dvh = 'Y' AND a.id = b.position AND b.emp_code = c.emp_code AND c.emp_status = 'ACT'";
	$db = null;
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array($row['div_id']));
	$divisionHead = array();
	while($row4 = $stmt->fetch()){
		$divisionHead[] = $row4;
	}

	//Section Head
	$sql = "SELECT a.id, a.Post_title, b.emp_name FROM position_list a, employee_record b, Employee_list c WHERE a.sect_id = ? AND a.sh = 'Y' AND a.id = b.position AND b.emp_code = c.emp_code AND c.emp_status = 'ACT'";
	$db = null;
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array($row['sect_id']));
	$sectionHead = array();
	while($row5 = $stmt->fetch()){
		$sectionHead[] = $row5;
	}

	$data[] = $row;
	$data['company_head'] = $companyHead;
	$data['department_head'] = $departmentHead;
	$data['division_head'] = $divisionHead;
	$data['section_head'] = $sectionHead;

	echo json_encode(utf8ize($data));
}

function getAllApprovers(){
	$data = array();
	$sql = "SELECT a.emp_code, a.emp_lname + ' ' + a.emp_fname AS emp_name FROM employee_record a, position_list b, Employee_list c WHERE a.emp_code = c.emp_code AND c.emp_status = 'ACT' AND a.position = b.id AND (b.ch = 'Y' OR b.dh = 'Y' OR b.dvh = 'Y' OR b.sh = 'Y')";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute();
	while($row = $stmt->fetch()){
		$data[] = $row;
	}
	echo json_encode(utf8ize($data));
}

function updateUserData(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$col = $data['col'];
	$emp_code = $data['emp_code'];
	$newVal = $data['newVal'];

	$data = array();

	$sql = "UPDATE Employee_list SET " . $col . " = ? WHERE emp_code = ?";
	try{
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($newVal, $emp_code));

		$data['message'] = 'success';

	}catch(PDOException $e) {
		$data['message'] = $e;
	}
	
	echo json_encode($data);
}

function updateRelData(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$col = $data['col'];
	$id = $data['id'];
	$newVal = $data['newVal'];

	$data = array();

	$sql = "UPDATE emp_dependents SET " . $col . " = ? WHERE id = ?";
	try{
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($newVal, $id));

		$data['message'] = 'success';

	}catch(PDOException $e) {
		$data['message'] = $e;
	}
	
	echo json_encode($data);
}

function updCrossoverStatus(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$col = $data['col'];
	$id = $data['id'];
	$newVal = $data['newVal'];

	$data = array();

	$sql = "UPDATE group_schedule_dtl SET " . $col . " = ? WHERE id = ?";
	try{
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($newVal, $id));

		$data['message'] = 'success';

	}catch(PDOException $e) {
		$data['message'] = $e;
	}
	
	echo json_encode($data);
}

function deleteUserData(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$category = $data['category'];
	$id = $data['id'];
	$table = "";

	if($category == 'family'){
		$table = "emp_dependents";
	}
	else if($category == 'education'){
		$table = "emp_educ";
	}
	else if($category == 'certificate'){
		$table = "emp_license";
	}
	else if($category == 'employment_history'){
		$table = "emp_records";
	}
	else if($category == 'pma'){
		$table = "employee_pma";
	}
	else if($category == 'pmes'){
		$table = "employee_pmes";
	}
	else if($category == 'training'){
		$table = "res_training";
	}
	else if($category == 'da'){
		$table = "res_offense";
	}
	else if($category == 'res_reward'){
		$table = "res_reward";
	}
	else if($category == 'salary'){
		$table = "emp_salary_history";
	}

	$data = array();

	$sql = "DELETE " . $table . " WHERE id = ?";
	try{
		if($id != 0){
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute(array($id));
		}
		$data['message'] = 'success';

	}catch(PDOException $e) {
		$data['message'] = $e;
	}
	
	echo json_encode($data);
}

function deleteCalendar(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$category = $data['category'];
	$id = $data['id'];
	$table = "";

	if($category == 'calendar'){
		$table = "holiday_table";
	}
	$data = array();

	$sql = "DELETE " . $table . " WHERE id = ?";
	try{
		if($id != 0){
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute(array($id));
		}
		$data['message'] = 'success';

	}catch(PDOException $e) {
		$data['message'] = $e;
	}
	
	echo json_encode($data);
}

function getCompanies(){
	$data = array();
	$sql = "SELECT * FROM Company_list";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute();
	while($row = $stmt->fetch()){
		$data[] = $row;
	}

	echo json_encode(utf8ize($data));
}
function getDepartments(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$id = $data['id'];
	$data = array();
	$sql = "SELECT *, (SELECT TOP 1 emp_fname + ' ' + emp_lname AS oic FROM employee_record WHERE emp_code = oic_code) AS oic_name FROM department_list WHERE comp_id = ?";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array($id));
	while($row = $stmt->fetch()){
		$data[] = $row;
	}

	echo json_encode(utf8ize($data));
}
function getDivisions(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$id = $data['id'];
	$data = array();
	$sql = "SELECT *, (SELECT TOP 1 emp_fname + ' ' + emp_lname AS oic FROM employee_record WHERE emp_code = oic_code) AS oic_name FROM division_list WHERE dept_id = ?";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array($id));
	while($row = $stmt->fetch()){
		$data[] = $row;
	}

	echo json_encode(utf8ize($data));
}
function getSections(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$id = $data['id'];
	$data = array();
	$sql = "SELECT *, (SELECT TOP 1 emp_fname + ' ' + emp_lname AS oic FROM employee_record WHERE emp_code = oic_code) AS oic_name FROM section_list WHERE div_id = ?";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array($id));
	while($row = $stmt->fetch()){
		$data[] = $row;
	}

	echo json_encode(utf8ize($data));
}

function getName($emp_code){
	$sql = "SELECT emp_fname + ' ' + emp_lname AS emp_name FROM employee_record WHERE emp_code = ?";
	try{
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($emp_code));
		$row = $stmt->fetch();
		if($row['emp_name']){
			//return "getName-" . $row['emp_name'];
			return utf8_encode($row['emp_name']);
		}else{
			return 'VACANT';
		}
	}catch(PDOException $e) {
		return 'Error';
	}
	
	//return 'asdfsafsad';
	
}
function empPic($emp_code){
	if(!$emp_code){
		return 'face.jpg';
	}else{
		return $emp_code . '.jpg';
	}
}

function empPic2($posID, $qty){
	$data = array();
	$sql = "SELECT emp_code, payroll_db FROM employee_record WHERE position = ?";
	$db = null;
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array($posID));

	while($row = $stmt->fetch()){
		$sql2 = "SELECT emp_status FROM comp201 WHERE emp_code = ?";
		$db2 = null;
		$db2 = connectPayrollDB($row['payroll_db']);
		$stmt2 = $db2->prepare($sql2);
		$stmt2->execute(array($row['emp_code']));
		$row2 = $stmt2->fetch();
		if($row2['emp_status'] != "Resign"){
			$data[] = $row['emp_code'] . '.jpg';
		}
	}
	if(sizeof($data) != $qty){
		$x = sizeof($data);
		while($x < $qty){
			$data[] = "face.jpg";
			$x++;
		}
	}
	return $data;
}

function checkPos($position){
	if(!$position){
		return 'BLANK';
	}else{
		return $position;
	}
}

function buildTO2(){
	$data = array();
	$dh = array();
	$dvh = array();
	$sh = array();
	$rnf = array();
	$comp_id = 9;
	//first level company head
	$sql = "SELECT *, (SELECT TOP 1 a.emp_code FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT' AND a.position = position_list.id) AS position_holder FROM position_list WHERE comp_id = ? and ch = 'Y'";
	//second level department head
	

	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array($comp_id));
	while($row = $stmt->fetch()){

		$sql2 = "SELECT *, (SELECT TOP 1 a.emp_code FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT' AND a.position = position_list.id) AS position_holder FROM position_list WHERE comp_id = ? and dh = 'Y'";
		$db2 = null;
		$db2 = getConnection();
		$stmt2 = $db2->prepare($sql2);
		$stmt2->execute(array($comp_id));
		while($row2 = $stmt2->fetch()){
			//so this is the children of CH
			$sql3 = "SELECT *, (SELECT TOP 1 a.emp_code FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT' AND a.position = position_list.id) AS position_holder FROM position_list WHERE comp_id = ? and dept_id = " . $row2['dept_id'] . " and dvh = 'Y'";
			$db3 = null;
			$db3 = getConnection();
			$stmt3 = $db3->prepare($sql3);
			$stmt3->execute(array($comp_id));
			$dvh = array();
			while($row3 = $stmt3->fetch()){
				$sql4 = "SELECT *, (SELECT TOP 1 a.emp_code FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT' AND a.position = position_list.id) AS position_holder FROM position_list WHERE comp_id = ? and div_id = " . $row3['div_id'] . " and sh = 'Y'";
				$db4 = null;
				$db4 = getConnection();
				$stmt4 = $db4->prepare($sql4);
				$stmt4->execute(array($comp_id));
				$sh = array();
				while($row4 = $stmt4->fetch()){
					//$sql5 = "SELECT *, (SELECT TOP 1 a.emp_code FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT' AND a.position = position_list.id) AS position_holder FROM position_list WHERE comp_id = ? and sect_id = " . $row4['sect_id'];
					$sql5 = "SELECT a.emp_code AS position_holder, a.emp_fname + ' ' + a.emp_lname AS emp_name, a.post_des AS Post_title FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT' AND a.sect_code = ?";
					$db5 = null;
					$db5 = getConnection();
					$stmt5 = $db5->prepare($sql5);
					$stmt5->execute(array($row4['sect_id']));
					$rnf = array();

					while($row5 = $stmt5->fetch()){
						//echo $row5['position_holder'] . "<br/>";
						$rnf[] = array(
							'text'=>array(
								'name'=>getName($row5['position_holder']),
								'title'=>checkPos($row5['Post_title'])
							),
							'image'=>'contents/images/employees/'.empPic($row5['position_holder']),
							'HTMLclass'=>'light-gray'
						);
						
					}

					$sh[] = array(
						'text'=>array(
							'name'=>getName($row4['position_holder']),
							'title'=>$row4['Post_title']
						),
						'image'=>'contents/images/employees/'.empPic($row4['position_holder']),
						'HTMLclass'=>'light-gray',
						'collapsed'=>true,
						'children'=>$rnf
					);
				}

				$dvh[] = array(
					'text'=>array(
						'name'=>getName($row3['position_holder']),
						'title'=>$row3['Post_title']
					),
					'image'=>'contents/images/employees/'.empPic($row3['position_holder']),
					'HTMLclass'=>'light-gray',
					'collapsed'=>true,
					'children'=>$sh
				);
			}

			$dh[] = array(
				'text'=>array(
					'name'=>getName($row2['position_holder']),
					'title'=>$row2['Post_title']
				),
				'image'=>'contents/images/employees/'. empPic($row2['position_holder']),
				'HTMLclass'=>'light-gray',
				'collapsed'=>true,
				'children'=>$dvh
			);
		}

		$data[] = array(
			'text'=>array(
				'name'=>getName($row['position_holder']),
				'title'=>$row['Post_title']
			),
			'image'=>'contents/images/employees/'. empPic($row['position_holder']),
			'HTMLclass'=>'light-gray',
			'children'=>$dh
		);
	}
	echo json_encode($data);
}

function buildTO(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$comp_id = $data['comp_id'];
	$dept_id = $data['dept_id'];

	/*$comp_id = 9;
	$dept_id = 22;*/
	
	$data = array();
	$level1 = array();
	$level2 = array();
	$level3 = array();
	$level4 = array();

	$pic = array();
	$picCount = 0;
	$pic2 = array();
	$picCount2 = 0;
	$pic3 = array();
	$picCount3 = 0;
	$pic4 = array();
	$picCount4 = 0;

	$sql = "SELECT a.*, b.comp_name FROM position_list a, Company_list b WHERE a.comp_id = b.id AND a.comp_id = ? AND dept_id IS NULL";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array($comp_id));

	while($row = $stmt->fetch()){
		$pic = empPic2($row['id'], $row['qty']);
		$picCount = 0;
		if($dept_id){
			$sql = "SELECT a.*, b.d_name FROM position_list a, department_list b WHERE a.head_by = ? AND a.dept_id = b.id AND a.dept_id = ?";
			$db = null;
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute(array($row['id'], $dept_id));
		}else{
			$sql = "SELECT a.*, b.d_name FROM position_list a, department_list b WHERE a.head_by = ? AND a.dept_id = b.id";
			$db = null;
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute(array($row['id']));
		}

		$level1 = array();
		while($row2 = $stmt->fetch()){
			$pic2 = empPic2($row2['id'], $row2['qty']);
			$picCount2 = 0;
			/*$sql = "SELECT a.*, b.d_name, (SELECT div_name FROM pmes_division WHERE id = a.div_id) AS di_name FROM position_list a, department_list b WHERE a.head_by = ? AND a.dept_id = b.id";
			$db = null;
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute(array($row2['id']));

			$level2 = array();
			while($row3 = $stmt->fetch()){
				$pic3 = empPic2($row3['id'], $row3['qty']);
				$picCount3 = 0;
				$sql4 = "SELECT a.*, b.d_name, (SELECT div_name FROM pmes_division WHERE id = a.div_id) AS di_name FROM position_list a, department_list b WHERE a.head_by = ? AND a.dept_id = b.id";
				$db4 = null;
				$db4 = getConnection();
				$stmt4 = $db4->prepare($sql4);
				$stmt4->execute(array($row3['id']));

				$level3 = array();
				while($row4 = $stmt4->fetch()){
					$pic4 = empPic2($row4['id'], $row4['qty']);
					$picCount4 = 0;
					$qty = (int)$row4['qty'];
					while($qty > 0){
						$level3[] = array(
							'text'=>array(
								'name'=>nullCheck($row4['Post_title']),
								'title'=>nullCheck($row4['di_name'])
							),
							'image'=>'contents/images/employees/'. $pic4[$picCount4],
							'childrenDropLevel'=>dropLevel($row4['drop_level']),
							'children'=>loopPosition($row4['id'])
						);
						$qty--;
						$picCount4++;
					}
					//$picCount4++;
				}

				$level2[] = array(
					'text'=>array(
						'name'=>nullCheck($row3['Post_title']),
						'title'=>nullCheck($row3['di_name'])
					),
					'image'=>'contents/images/employees/'. $pic3[$picCount3],
					'childrenDropLevel'=>dropLevel($row3['drop_level']),
					'children'=>$level3
				);
				$picCount3++;
			}*/

			$level1[] = array(
				'text'=>array(
					'name'=>nullCheck($row2['Post_title']),
					'title'=>nullCheck($row2['d_name'])
				),
				'image'=>'contents/images/employees/'. $pic2[$picCount2],
				'childrenDropLevel'=>dropLevel($row2['drop_level']),
				'children'=>loopPosition($row2['id'])
				//'children'=>$level2
			);
			$picCount2++;
		}

		$data[] = array(
			'text'=>array(
				'name'=>nullCheck($row['Post_title']),
				'title'=>nullCheck($row['comp_name'])
			),
			'image'=>'contents/images/employees/' . $pic[$picCount],
			'childrenDropLevel'=>dropLevel($row['drop_level']),
			'children'=>$level1
		);
		$picCount++;
	}
	echo json_encode($data);
}

function loopPosition($id){
	$pic = array();
	$picCount = 0;
	$data = array();
	$sql = "SELECT a.*, b.d_name, c.di_name FROM position_list a, department_list b, division_list c WHERE a.head_by = ? AND a.dept_id = b.id AND a.div_id = c.id";
	$db = null;
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array($id));

	while($row = $stmt->fetch()){
		$pic = empPic2($row['id'], $row['qty']);
		$picCount = 0;
		if((int)$row['drop_level'] >= 1){
			$x = array();
			$qty = (int)$row['qty'];
			while($qty > 0){
				$x[] = array(
							'text'=>array(
								'name'=>$row['Post_title'],
								'title'=>$row['di_name']
							),
							'image'=>'contents/images/employees/'. $pic[$picCount],
							'childrenDropLevel'=>0,
							'children'=>loopPosition($row['id'])
						);
				$qty--;
				$picCount++;
			}
			
			$y = 0;
			$pseudo = array();
			$pseudo = array(
						'pseudo'=>true,
						'children'=>array()
					);
			while((int)$row['drop_level'] > $y){
				$y++;
				if((diff((int)$row['drop_level'], (int)$y)) == 0){
					/*if($y == 1){
						$pseudo['children'] = $x;
					}else if($y == 2){
						$pseudo['children'][]['children'] = $x;
					}else if($y == 3){
						$pseudo['children'][]['children'][]['children'] = $x;
					}else if($y == 4){
						$pseudo['children'][]['children'][]['children'][]['children'] = $x;
					}else if($y == 5){
						$pseudo['children'][]['children'][]['children'][]['children'][]['children'] = $x;
					}else{
						$pseudo['children'][]['children'][]['children'][]['children'][]['children'][]['children'] = $x;
					}*/
					if($y == 1){
						$pseudo['children'] = $x;
					}else if($y == 2){
						$pseudo['children'][] = array('pseudo'=>true, 'children'=>array());
						$pseudo['children']['children'][] = array('pseudo'=>true, 'children'=>$x);
						//$pseudo['children'] = $x;
					}else if($y == 3){
						$pseudo['children']['children'][] = array('pseudo'=>true, 'children'=>$x);
					}else if($y == 4){
						$pseudo['children']['children']['children'][] = array('pseudo'=>true, 'children'=>$x);
					}else if($y == 5){
						$pseudo['children']['children']['children']['children'][] = array('pseudo'=>true, 'children'=>$x);
					}else{
						$pseudo['children']['children']['children']['children']['children'][] = array('pseudo'=>true, 'children'=>$x);
					}
				}else{
					//$pseudo['children'][] = $pseudo;
				}
			}
			
			$data[] = $pseudo;

		}/*else if($row['agency'] == 'Y'){
			$qty = (int)$row['qty'];
			while($qty > 0){
				$data[] = array(
							'text'=>array(
								'name'=>$row['position_title'],
								'title'=>$row['div_name']
							),
							'connectors'=>array(
								'style'=>array(
									'stroke'=>'#bbb',
									'stroke-dasharray'=>'- '
								)
							),
							'image'=>'contents/images/employees/'. empPic($row['assignee']),
							'HTMLclass'=>'agency-color',
							'childrenDropLevel'=>dropLevel($row['drop_level']),
							'children'=>loopPosition($row['id'])
						);
				$qty--;
			}
			
		}*/
		else{
			$qty = (int)$row['qty'];
			while($qty > 0){
				$data[] = array(
							'text'=>array(
								'name'=>$row['Post_title'],
								'title'=>$row['di_name']
							),
							'image'=>'contents/images/employees/'. $pic[$picCount],
							'childrenDropLevel'=>0,
							'children'=>loopPosition($row['id'])
						);
				$qty--;
				$picCount++;
			}
		}

		
	}
	return $data;
}
function pseudo($pseudo){
	if($pseudo=='Y'){
		return true;
	}else{
		return false;
	}
}
function dropLevel($level){
	if($level){
		return $level;
	}else{
		return 0;
	}
}

// function connectPayrollDB($dbname){
// 	$dbuser="dba";
// 	$dbpass="aspac2000";
// 	$db = "odbc:".$dbname;
// 	//$db = "odbc:payroll_apc";
// 	$dbh = new PDO($db, $dbuser, $dbpass);
// 	$dbh->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
// 	return $dbh;

// 	$dbuser="sa";
// 	$dbpass="p@ssw0rd";
// 	$db = "odbc:".$dbname;
// 	//$db = "odbc:payroll_apc";
// 	$dbh = new PDO($db, $dbuser, $dbpass);
// 	$dbh->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
// 	return $dbh;

// 	// $dbuser="sa";
// 	// $dbpass="p@ssw0rd";
// 	// $db = "odbc:".$dbname;
// 	// $dbh = new PDO('odbc:hris_2015', $dbuser, $dbpass);
// 	// $dbh->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

// 	// return $dbh;
// }

function connectPayrollDB($dbname){
	$dbuser="dba";
	$dbpass="aspac2000";
	$db = "odbc:".$dbname;
	//$db = "odbc:payroll_apc";
	$dbh = new PDO($db, $dbuser, $dbpass);
	$dbh->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
	return $dbh;
}

function getEmpWorkSchedule(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$emp_code = $data['emp_code'];	
	$data = getEmpWorkSched($emp_code);
	echo json_encode(utf8ize($data));
}

function getEmpWorkSched($empCode){
		$sqlWorkSched = "SELECT * FROM group_schedule_dtl WHERE emp_code = ?";
		$db = null;
		$db = getConnection();
		$stmt = $db->prepare($sqlWorkSched);
		$stmt->execute(array($empCode));
		$workSched = $stmt->fetchall();
		if (sizeof($workSched) > 0) {
			return $workSched;
		} else {
			$sqlInsert = "INSERT INTO group_schedule_dtl (emp_code, schedule_code, day_code, day_type, day_in, day_out, break_in, break_out, crossover, work_hrday, work_hrweek)
			SELECT a.emp_code, b.group_code, b.day_code, b.day_type, b.day_in, b.day_out, b.break_in, b.break_out, b.crossover, b.work_hrday, b.work_hrweek 
			FROM comp201 a, group_schedule_hdr b WHERE a.schedule_code = b.group_code AND a.emp_code = ?";
			/*
			$sql = "SELECT b.* FROM comp201 a, group_schedule_hdr b WHERE a.schedule_code = b.group_code AND emp_code = ?";
			$db = null;
			$db = getConnection();
			*/
			$stmtInsert = $db->prepare($sqlInsert);
			$stmtInsert->execute(array($empCode));


			$sqlWorkSched = "SELECT * FROM group_schedule_dtl WHERE emp_code = ?";
			$stmt = $db->prepare($sqlWorkSched);
			$stmt->execute(array($empCode));
			$workSched = $stmt->fetchall();
			return $workSched;
		}
}


function getEmpDetailsFromPayroll(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$hris_code = $data['emp_code'];
	$emp_code = $data['emp_code'];
	$payroll_db = $data['database'];

	error_log($emp_code);
	
	$sql = "SELECT *, (SELECT branch_name FROM branch WHERE branch_code = comp201.emp_branch) AS branch_name, (SELECT dept_name FROM department WHERE dept_id = comp201.emp_dept) AS dept_name FROM comp201 WHERE emp_code = ? AND emp_status <> 'Resign'";
	$data = array();
	$comp201 = array();
	$emp201 = array();
	$work_schedule = array();
	$dependents = array();
	$educational_background = array();
	$work_experience = array();
	$licenses = array();
	$pma = array();
	$pmes = array();
	$training = array();
	$da = array();
	$award = array();
	$salary = array();

	try{
		//$db = connectPayrollDB($payroll_db);
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($emp_code));
		$comp201 = $stmt->fetch();

		if(!$comp201){
			$sql = "SELECT *, (SELECT branch_name FROM branch WHERE branch_code = comp201.emp_branch) AS branch_name, (SELECT dept_name FROM department WHERE dept_id = comp201.emp_dept) AS dept_name FROM comp201 WHERE emp_barcode = ? AND emp_status <> 'Resign'";
			$db = null;
			// $db = connectPayrollDB($payroll_db);
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute(array($emp_code));
			$comp201 = $stmt->fetch();
			$emp_code = $comp201['emp_code'];
		}
		$comp201['emp_name'] = $comp201['emp_fname'] . ' ' . $comp201['emp_mid'] . ' ' . $comp201['emp_lname'] . ' ' . $comp201['emp_suffix'];
		//$comp201['emp_name'] = $comp201['emp_fname'] . ' ' . $comp201['emp_mid'] . ' ' . $comp201['emp_lname'];
		$compDetails = array();
		$compDetails = getCompanyName($hris_code);
		$comp201['emp_company'] = $compDetails['comp_name'];
		$comp201['emp_pres'] = $compDetails['emp_pres'];

		$work_schedule = getEmpWorkSched($comp201['emp_code']);
		/*
		$sql = "SELECT b.* FROM comp201 a, group_schedule_hdr b WHERE a.schedule_code = b.group_code AND emp_code = ?";
		$db = null;
		// $db = connectPayrollDB($payroll_db);
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($comp201['emp_code']));
		while($row = $stmt->fetch()){
			$work_schedule[] = $row;
		}
		*/
		
		$sql = "SELECT * FROM emp201 WHERE emp_code = ?";
		$db = null;
		// $db = connectPayrollDB($payroll_db);
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($emp_code));
		$emp201 = $stmt->fetch();

		$sql = "SELECT * FROM emp_dependents WHERE emp_code = ?";
		$db = null;
		// $db = connectPayrollDB($payroll_db);
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($emp_code));
		while($row = $stmt->fetch()){
			$dependents[] = $row;
		}

		$sql = "SELECT * FROM emp_records WHERE emp_code = ?";
		$db = null;
		// $db = connectPayrollDB($payroll_db);
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($emp_code));
		while($row = $stmt->fetch()){
			$work_experience[] = $row;
		}

		$sql = "SELECT * FROM emp_educ WHERE emp_code = ?";
		$db = null;
		// $db = connectPayrollDB($payroll_db);
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($emp_code));
		while($row = $stmt->fetch()){
			$educational_background[] = $row;
		}

		$sql = "SELECT * FROM emp_license WHERE emp_code = ?";
		$db = null;
		// $db = connectPayrollDB($payroll_db);
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($emp_code));
		while($row = $stmt->fetch()){
			$licenses[] = $row;
		}

		$sql = "SELECT * FROM employee_pma WHERE id_no = ? ORDER BY move_date DESC";
		$db = null;
		// $db = connectPayrollDB($payroll_db);
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($emp_code));
		while($row = $stmt->fetch()){
			$pma[] = $row;
		}

		$sql = "SELECT * FROM employee_pmes WHERE id_no = ? ORDER BY move_date DESC";
		$db = null;
		// $db = connectPayrollDB($payroll_db);
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($emp_code));
		while($row = $stmt->fetch()){
			$pmes[] = $row;
		}

		$sql = "SELECT * FROM res_training WHERE id_no = ? ORDER BY train_date DESC";
		$db = null;
		// $db = connectPayrollDB($payroll_db);
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($emp_code));
		while($row = $stmt->fetch()){
			$training[] = $row;
		}

		$sql = "SELECT * FROM res_offense WHERE id_no = ? ORDER BY date_offense DESC";
		$db = null;
		// $db = connectPayrollDB($payroll_db);
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($emp_code));
		while($row = $stmt->fetch()){
			$da[] = $row;
		}

		$sql = "SELECT a.* FROM res_reward a, comp201 b WHERE b.emp_code = a.id_no AND b.emp_status <> 'Resign' AND id_no = ? ORDER BY date_reward DESC";
		$db = null;
		// $db = connectPayrollDB($payroll_db);
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($emp_code));
		while($row = $stmt->fetch()){
			$award[] = $row;
		}

		/*

		$sql = "SELECT * FROM emp_salary_history WHERE emp_code = ? ORDER BY updated_dt DESC";
		$db = null;
		// $db = connectPayrollDB($payroll_db);
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($emp_code));
		while($row = $stmt->fetch()){
			$salary[] = $row;
		}
		*/

		$sql = "SELECT COUNT(*) AS vl FROM leave_table where lv_emp_code= ? AND lv_type='VL' AND lv_status='X'";
		$db = null;
		// $db = connectPayrollDB($payroll_db);
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($emp_code));
		$vl = $stmt->fetch();



		$sql = "SELECT COUNT(*) AS sl FROM leave_table where lv_emp_code= ? AND lv_type='SL' AND lv_status='X'";
		$db = null;
		// $db = connectPayrollDB($payroll_db);
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($emp_code));
		$sl = $stmt->fetch();





		//Access Details

		$data['comp201'] = $comp201;
		$data['work_schedule'] = $work_schedule;
		$data['emp201'] = $emp201;
		$data['dependents'] = $dependents;
		$data['work_experience'] = $work_experience;
		$data['educational_background'] = $educational_background;
		$data['licenses'] = $licenses;
		$data['pma'] = $pma;
		$data['pmes'] = $pmes;
		$data['training'] = $training;
		$data['da'] = $da;
		$data['award'] = $award;
		$data['salary'] = $salary;
		$data['vl'] = $vl;
		$data['sl'] = $sl;

	}catch(PDOException $e) {
		error_log($e);
		$data[] = $e;
	}

	echo json_encode(utf8ize($data));
}

function getBldupDatasource(){
	$sql = "SELECT * FROM bldup_datasource";
	$data = array();
	try{
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute();
		while($row = $stmt->fetch()){
			$data[] = $row;
		}

	}catch(PDOException $e) {
		$data[] = $e;
	}

	echo json_encode($data);
}

function nullCheck($string){
	if(!$string){
		return "";
	}else{
		return $string;
	}
}
function employee_record(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$employee_record = $data['employee_record'];
	$emp_code = $employee_record->emp_code;
		
	$emp_fname = $employee_record->comp201->emp_fname;
	$emp_mid = $employee_record->comp201->emp_mid;
	$emp_lname = $employee_record->comp201->emp_lname;
	$emp_suffix = $employee_record->comp201->emp_suffix;
	$post_desc = $employee_record->comp201->post_desc;
	$level_code = $employee_record->comp201->level_code;
	$emp_type = $employee_record->comp201->emp_type;
	$emp_status = $employee_record->comp201->emp_status;
	$proj_assigned = $employee_record->comp201->proj_assigned;
	$proj_name = $employee_record->comp201->proj_name;
	$emp_probi = $employee_record->comp201->emp_probi;
	$emp_hdate = $employee_record->comp201->emp_hdate;
	$emp_regularization = $employee_record->comp201->emp_regularization;
	$emp_anniv = $employee_record->comp201->emp_anniv;
	$emp_rdate = $employee_record->comp201->emp_rdate;
	$emp_acctno = $employee_record->comp201->emp_acctno;
	$emp_acc_status = $employee_record->comp201->emp_acc_status;
	$emp_taxcode = $employee_record->comp201->emp_taxcode;
	$emp_rtype = $employee_record->comp201->emp_rtype;
	$emp_sssno = $employee_record->comp201->emp_sssno;
	$sss_ded = $employee_record->comp201->sss_ded;
	$emp_pagno = $employee_record->comp201->emp_pagno;
	$pag_ded = $employee_record->comp201->pag_ded;
	$emp_tinno = $employee_record->comp201->emp_tinno;
	$tax_ded = $employee_record->comp201->tax_ded;
	$emp_branch = $employee_record->comp201->emp_branch;
	// $emp_vl = $employee_record->comp201->emp_vl;
	$prev_vl = $employee_record->comp201->prev_vl;
	// $emp_sl = $employee_record->comp201->emp_sl;
	$prev_sl = $employee_record->comp201->prev_sl;
	$if_specialEmp = $employee_record->comp201->if_specialEmp;
	$tenure_year = $employee_record->comp201->tenure_year;
	$schedule_code = $employee_record->comp201->schedule_code;

	$emp_comp_mail = $employee_record->personal_record->emp_comp_mail;
	$emp_comp_num = $employee_record->personal_record->emp_comp_num;
	$emp_philno = $employee_record->personal_record->emp_philno;
	$phil_ded = $employee_record->personal_record->phil_ded;

	$emp_city_house_no = $employee_record->personal_record->emp_city_house_no;
	$emp_city_bldng_name = $employee_record->personal_record->emp_city_bldng_name;
	$emp_city_street = $employee_record->personal_record->emp_city_street;
	$emp_city_subd = $employee_record->personal_record->emp_city_subd;
	$emp_city_brngy = $employee_record->personal_record->emp_city_brngy;
	$emp_city_city = $employee_record->personal_record->emp_city_city;
	$emp_city_prov = $employee_record->personal_record->emp_city_prov;
	$emp_city_zip = $employee_record->personal_record->emp_city_zip;
	$emp_perm_house_no = $employee_record->personal_record->emp_perm_house_no;
	$emp_perm_bldng_name = $employee_record->personal_record->emp_perm_bldng_name;
	$emp_perm_street = $employee_record->personal_record->emp_perm_street;
	$emp_perm_subd = $employee_record->personal_record->emp_perm_subd;
	$emp_perm_brngy = $employee_record->personal_record->emp_perm_brngy;
	$emp_perm_city = $employee_record->personal_record->emp_perm_city;
	$emp_perm_prov = $employee_record->personal_record->emp_perm_prov;
	$emp_perm_zip = $employee_record->personal_record->emp_perm_zip;

	$emp_nname= $employee_record->personal_record->emp_nname;
	$emp_email= $employee_record->personal_record->emp_email;
	$emp_age= $employee_record->personal_record->emp_age;
	$emp_bloodtype= $employee_record->personal_record->emp_bloodtype;
	$emp_bday= $employee_record->personal_record->emp_bday;
	$emp_dplace= $employee_record->personal_record->emp_dplace;
	$emp_marital_status= $employee_record->personal_record->emp_marital_status;
	$emp_gender= $employee_record->personal_record->emp_gender;
	$emp_religion= $employee_record->personal_record->emp_religion;
	$emp_nationality= $employee_record->personal_record->emp_nationality;
	$emp_height= $employee_record->personal_record->emp_height;
	$emp_weight= $employee_record->personal_record->emp_weight;
	$emp_cell= $employee_record->personal_record->emp_cell;
	$emp_telno= $employee_record->personal_record->emp_telno;
	$e_con_name= $employee_record->personal_record->e_con_name;
	$e_con_num= $employee_record->personal_record->e_con_num;
	$emp_notes= $employee_record->personal_record->emp_notes;
	$e_con_name2= $employee_record->personal_record->e_con_name2;
	$e_con_num2= $employee_record->personal_record->e_con_num2;
	$emp_notes2= $employee_record->personal_record->emp_notes2;

	$u_type= $employee_record->u_type;

	try{
		$data = array();

		$sql = "UPDATE comp201 SET emp_fname=?, emp_mid=?, emp_lname=?, emp_suffix=?, position_lvl=?, post_desc=?, emp_type=?, emp_status=?, proj_assigned=?, proj_name=?, emp_probi=?, emp_hdate=?, emp_regularization=?, emp_anniv=?, emp_rdate=?, emp_acctno=?, emp_acc_status=?, emp_taxcode=?, emp_rtype=?, emp_sssno=?, sss_ded=?, emp_pagno=?, pag_ded=?, emp_tinno=?, tax_ded=?, prev_vl=?, prev_sl=?, if_specialEmp=?, tenure_year=?, schedule_code=?, emp_branch=?  WHERE emp_code= '".$emp_code."'";
		$db = null;
		$db = getConnection();
		$stmt = $db->prepare($sql);	
		$stmt->execute(array(
			(string)$emp_fname,
			(string)$emp_mid,
			(string)$emp_lname,
			(string)$emp_suffix,
			(string)$level_code,
			(string)$post_desc,
			(string)$emp_type,
			(string)$emp_status,
			(string)$proj_assigned,
			(string)$proj_name,
			$emp_probi,
			$emp_hdate,
			$emp_regularization,
			$emp_anniv,
			$emp_rdate,
			$emp_acctno,
			(string)$emp_acc_status,
			(string)$emp_taxcode,
			(string)$emp_rtype,
			$emp_sssno,
			$sss_ded,
			$emp_pagno,
			$pag_ded,
			$emp_tinno,
			$tax_ded,
			$prev_vl,
			$prev_sl,
			$if_specialEmp,
			(int)$tenure_year,
			(string)$schedule_code,
			(string)$emp_branch
		));
		$data['message'] = "success";

		$sql = "UPDATE emp201 SET emp_comp_mail=?, emp_comp_num=?, emp_philno=?, phil_ded=? WHERE emp_code='".$emp_code."'";
		$db = null;
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array(
			$emp_comp_mail,
			$emp_comp_num,
			$emp_philno,
			$phil_ded
		));
		$data['message'] = "success";

		$sql = "UPDATE Employee_list SET u_type=? WHERE emp_code='".$emp_code."'";
		$db = null;
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array(
			$u_type
		));
		$data['message'] = "success";

		$sql = "UPDATE emp201 SET emp_nname=?, emp_email=?, emp_age=?, emp_bloodtype=?, emp_bday=?, emp_dplace=?, emp_marital_status=?, emp_gender=?, emp_religion=?, emp_nationality=?, emp_height=?, emp_weight=?, emp_cell=?, emp_telno=?, 
			 e_con_name=?, e_con_num=?, emp_notes = ?, e_con_name2=?, e_con_num2=?, emp_notes2=?,
			 emp_city_house_no=?, emp_city_bldng_name=?, emp_city_street=?, emp_city_subd=?, emp_city_brngy=?, emp_city_city=?, emp_city_prov=?, emp_city_zip=?, 
			 emp_perm_house_no=?, emp_perm_bldng_name=?, emp_perm_street=?, emp_perm_subd=?, emp_perm_brngy=?, emp_perm_city=?, emp_perm_prov=?, emp_perm_zip=?


			WHERE emp_code='".$emp_code."'";
		$db = null;
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array(
			$emp_nname,
			$emp_email,
			$emp_age,
			$emp_bloodtype,
			convertDate($emp_bday),
			$emp_dplace,
			$emp_marital_status,
			$emp_gender,
			$emp_religion,
			$emp_nationality,
			$emp_height,
			$emp_weight,
			$emp_cell,
			$emp_telno,
			$e_con_name,
			$e_con_num,
			$emp_notes,
			$e_con_name2,
			$e_con_num2,
			$emp_notes2,
			$emp_city_house_no,
			$emp_city_bldng_name,
			$emp_city_street,
			$emp_city_subd,
			$emp_city_brngy,
			$emp_city_city,
			$emp_city_prov,
			$emp_city_zip,
			$emp_perm_house_no,
			$emp_perm_bldng_name,
			$emp_perm_street,
			$emp_perm_subd,
			$emp_perm_brngy,
			$emp_perm_city,
			$emp_perm_prov,
			$emp_perm_zip
		));
		$data['message'] = "success";

	}catch(PDOException $e){
		$data["message"] = "Error : " . $e;
	}

	echo json_encode($data);
}

function saveEmployeeRecord(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$employee_record = $data['employee_record'];
	$data = array();

	if($employee_record->ot_redirect == true){
		$employee_record->ot_redirect = 'Y';
	}else{
		$employee_record->ot_redirect = 'N';
	}
	if($employee_record->actual_ot_redirect == true){
		$employee_record->actual_ot_redirect = 'Y';
	}else{
		$employee_record->actual_ot_redirect = 'N';
	}
	if($employee_record->cws_redirect == true){
		$employee_record->cws_redirect = 'Y';
	}else{
		$employee_record->cws_redirect = 'N';
	}
	if($employee_record->loa_redirect == true){
		$employee_record->loa_redirect = 'Y';
	}else{
		$employee_record->loa_redirect = 'N';
	}
	if($employee_record->ob_redirect == true){
		$employee_record->ob_redirect = 'Y';
	}else{
		$employee_record->ob_redirect = 'N';
	}
	if($employee_record->pmes_redirect == true){
		$employee_record->pmes_redirect = 'Y';
	}else{
		$employee_record->pmes_redirect = 'N';
	}

	$sql = "SELECT COUNT(*) as isExisting FROM employee_record WHERE emp_code = ?";


	try{
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($employee_record->emp_code));
		$row = $stmt->fetch();
		if((int)$row['isExisting'] == 0){
			$sql = "INSERT INTO employee_record(emp_code, emp_fname, emp_mi, emp_lname, emp_name, payroll_db, re_id, re_direct, re_id_1, re_direct_1, re_id_2, re_direct_2, re_id_3, re_direct_3, approver_actual_ot_id, approver_actual_ot_name, company_code, dept_code, div_code, sect_code, position, ot_redirect, ot_redirect_id, ot_redirect_name, actual_ot_redirect, actual_ot_redirect_id, actual_ot_redirect_name, cws_redirect, cws_redirect_id, cws_redirect_name, loa_redirect, loa_redirect_id, loa_redirect_name, ob_redirect, ob_redirect_id, ob_redirect_name, pmes_approver_id, pmes_approver_name, pmes_redirect, pmes_redirect_id, pmes_redirect_name) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)";
			$db = null;
			$db = getConnection();
			$stmt = $db->prepare($sql);
			if($stmt->execute(array(
				$employee_record->emp_code,
				$employee_record->comp201->emp_fname,
				$employee_record->comp201->emp_mid,
				$employee_record->comp201->emp_lname,
				$employee_record->comp201->emp_lname . ' ' . $employee_record->comp201->emp_fname . ' ' . $employee_record->comp201->emp_mid,
				$employee_record->payroll_db,
				$employee_record->re_id,
				$employee_record->re_direct,
				$employee_record->re_id_1,
				$employee_record->re_direct_1,
				$employee_record->re_id_2,
				$employee_record->re_direct_2,
				$employee_record->re_id_3,
				$employee_record->re_direct_3,
				$employee_record->approver_actual_ot_id,
				$employee_record->approver_actual_ot_name,
				(int)$employee_record->company_code,
				(int)$employee_record->dept_code,
				(int)$employee_record->div_code,
				(int)$employee_record->sect_code,
				(int)$employee_record->position,
				$employee_record->ot_redirect, 
				$employee_record->ot_redirect_id, 
				$employee_record->ot_redirect_name, 
				$employee_record->actual_ot_redirect, 
				$employee_record->actual_ot_redirect_id, 
				$employee_record->actual_ot_redirect_name, 
				$employee_record->cws_redirect, 
				$employee_record->cws_redirect_id, 
				$employee_record->cws_redirect_name, 
				$employee_record->loa_redirect, 
				$employee_record->loa_redirect_id, 
				$employee_record->loa_redirect_name, 
				$employee_record->ob_redirect, 
				$employee_record->ob_redirect_id, 
				$employee_record->ob_redirect_name,
				$employee_record->pmes_approver_id, 
				$employee_record->pmes_approver_name,
				$employee_record->pmes_redirect, 
				$employee_record->pmes_redirect_id,
				$employee_record->pmes_redirect_name
			))){
				$sql = "SELECT COUNT(*) as isExisting FROM Employee_list WHERE emp_code = ?";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array($employee_record->emp_code));
				$row = $stmt->fetch();
				if((int)$row['isExisting'] == 0){
					$sql = "INSERT INTO Employee_list(sur_name, given_name, mi_name, u_type, emp_email, emp_code, u_code, u_pass, emp_status) VALUES(?,?,?,?,?,?,?,?,?)";
					$db = null;
					$db = getConnection();
					$stmt = $db->prepare($sql);
					$stmt->execute(array(
						$employee_record->comp201->emp_lname,
						$employee_record->comp201->emp_fname,
						$employee_record->comp201->emp_mid,
						$employee_record->u_type,
						$employee_record->personal_record->emp_email,
						$employee_record->emp_code,
						$employee_record->u_code,
						$employee_record->emp_code,
						'ACT'
					));
				}else{
					$sql = "UPDATE Employee_list SET sur_name = ?, given_name = ?, mi_name = ?, u_type = ?, emp_email = ? WHERE emp_code = ? AND u_code <> 'admin'";
					$db = null;
					$db = getConnection();
					$stmt = $db->prepare($sql);
					$stmt->execute(array(
						$employee_record->comp201->emp_lname,
						$employee_record->comp201->emp_fname,
						$employee_record->comp201->emp_mid,
						$employee_record->u_type,
						$employee_record->personal_record->emp_email,
						$employee_record->emp_code
					));
				}
				$data['message'] = "success";
			}
		}else{
			/*if(!$employee_record->sect_des){
				$employee_record->sect_code = 0;
			}else if(!$employee_record->div_des){
				$employee_record->div_code = 0;
			}else if(!$employee_record->dept_des){
				$employee_record->dept_code = 0;
			}*/
			$sql = "UPDATE employee_record SET emp_fname = ?, emp_mi = ?, emp_lname = ?, emp_name = ?, payroll_db = ?, re_id = ?, re_direct = ?, re_id_1 = ?, re_direct_1 = ?, re_id_2 = ?, re_direct_2 = ?, re_id_3 = ?, re_direct_3 = ?, approver_actual_ot_id = ?, approver_actual_ot_name = ?, company_code = ?, dept_code = ?, div_code = ?, sect_code = ?, position = ?, ot_redirect = ?, ot_redirect_id = ?, ot_redirect_name = ?, actual_ot_redirect = ?, actual_ot_redirect_id = ?, actual_ot_redirect_name = ?, cws_redirect = ?, cws_redirect_id = ?, cws_redirect_name = ?, loa_redirect = ?, loa_redirect_id = ?, loa_redirect_name = ?, ob_redirect = ?, ob_redirect_id = ?, ob_redirect_name = ?, pmes_approver_id = ?, pmes_approver_name = ?, pmes_redirect = ?, pmes_redirect_id = ?, pmes_redirect_name = ? WHERE emp_code = ?";
			$db = null;
			$db = getConnection();
			$stmt = $db->prepare($sql);
			if($stmt->execute(array(
				$employee_record->comp201->emp_fname,
				$employee_record->comp201->emp_mid,
				$employee_record->comp201->emp_lname,
				$employee_record->comp201->emp_lname . ' ' . $employee_record->comp201->emp_fname . ' ' . $employee_record->comp201->emp_mid,
				$employee_record->payroll_db,
				$employee_record->re_id,
				$employee_record->re_direct,
				$employee_record->re_id_1,
				$employee_record->re_direct_1,
				$employee_record->re_id_2,
				$employee_record->re_direct_2,
				$employee_record->re_id_3,
				$employee_record->re_direct_3,
				$employee_record->approver_actual_ot_id,
				$employee_record->approver_actual_ot_name,
				(int)$employee_record->company_code,
				(int)$employee_record->dept_code,
				(int)$employee_record->div_code,
				(int)$employee_record->sect_code,
				(int)$employee_record->position,
				$employee_record->ot_redirect, 
				$employee_record->ot_redirect_id, 
				$employee_record->ot_redirect_name, 
				$employee_record->actual_ot_redirect, 
				$employee_record->actual_ot_redirect_id, 
				$employee_record->actual_ot_redirect_name, 
				$employee_record->cws_redirect, 
				$employee_record->cws_redirect_id, 
				$employee_record->cws_redirect_name, 
				$employee_record->loa_redirect, 
				$employee_record->loa_redirect_id, 
				$employee_record->loa_redirect_name, 
				$employee_record->ob_redirect, 
				$employee_record->ob_redirect_id, 
				$employee_record->ob_redirect_name,
				$employee_record->pmes_approver_id, 
				$employee_record->pmes_approver_name,
				$employee_record->pmes_redirect, 
				$employee_record->pmes_redirect_id,
				$employee_record->pmes_redirect_name,
				$employee_record->emp_code
			))){
				$sql = "SELECT COUNT(*) as isExisting FROM Employee_list WHERE emp_code = ?";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array($employee_record->emp_code));
				$row = $stmt->fetch();
				if((int)$row['isExisting'] == 0){
					$sql = "INSERT INTO Employee_list(sur_name, given_name, mi_name, u_type, emp_email, emp_code, u_code, u_pass, emp_status) VALUES(?,?,?,?,?,?,?,?,?)";
					$db = null;
					$db = getConnection();
					$stmt = $db->prepare($sql);
					$stmt->execute(array(
						$employee_record->comp201->emp_lname,
						$employee_record->comp201->emp_fname,
						$employee_record->comp201->emp_mid,
						$employee_record->u_type,
						$employee_record->personal_record->emp_email,
						$employee_record->emp_code,
						$employee_record->u_code,
						$employee_record->emp_code,
						'ACT'
					));
				}else{
					$sql = "UPDATE Employee_list SET sur_name = ?, given_name = ?, mi_name = ?, u_type = ?, emp_email = ?, web_dtr_access = ? WHERE emp_code = ? AND u_code <> 'admin'";
					$db = null;
					$db = getConnection();
					$stmt = $db->prepare($sql);
					$stmt->execute(array(
						$employee_record->comp201->emp_lname,
						$employee_record->comp201->emp_fname,
						$employee_record->comp201->emp_mid,
						$employee_record->u_type,
						$employee_record->personal_record->emp_email,
						(int)$employee_record->web_dtr_access,
						$employee_record->emp_code
					));
				}
				$data['message'] = "success";
			}else{
				$data['message'] = "failed";
			}
		}
	}catch(PDOException $e) {
		$data['message'] = $e;
	}

	echo json_encode($data);
}


//////////////APPLICANT CONTROLLER////////////////////////
function getApplicantList(){
	$data = array();
	$sql = "SELECT  * FROM app_personal_data WHERE applicant_id IS NOT NULL ORDER BY id DESC";
	try{
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute();
		while($row = $stmt->fetch()){
			$data[] = $row;
		}
		
	}catch(PDOException $e) {
		$data[] = $e;
	}

	echo json_encode($data);
}

function getApplicantListFA(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$id = $data['id'];

	$data = array();
	$sql = "SELECT a.applicant_id AS appID, c.comp_name, d.d_name, e.di_name, a.*, b.* FROM app_personal_data a
			FULL JOIN pr_details b ON a.pr_no = b.id 
			FULL JOIN department_list d ON b.pr_dept = d.id
			FULL JOIN division_list e ON b.pr_div = e.id
			FULL JOIN Company_list c ON c.id = d.comp_id
			FULL JOIN empsalary_access f ON a.pos_lvl = f.job_level
			WHERE f.emp_code = ? AND
			a.applicant_id IS NOT NULL ORDER BY a.id DESC";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array((string)$id));
	while($row = $stmt->fetch()){
		$data[] = $row;
	}
	echo json_encode($data);

}

function getApplicantDetails(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$applicant_id = $data['id'];
	$data = array();
	$family = array();
	$educational_background = array();
	$work_experience = array();
	$scholarship = array();
	$license_exam = array();
	$training = array();
	$additional_info = array();

	$sql = "SELECT * FROM app_personal_data WHERE applicant_id = ?";
	try{
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($applicant_id));
		while($row = $stmt->fetch()){
			$row['app_bday'] = date('Y-m-d', strtotime($row['app_bday']));
			$data[] = $row;
		}
		$sql = "SELECT * FROM app_fam_member WHERE applicant_id = ?";
		$db = null;
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($applicant_id));
		while($row = $stmt->fetch()){
			$row['app_fam_bday'] = date('Y-m-d', strtotime($row['app_fam_bday']));
			$family[] = $row;
		}
		$sql = "SELECT * FROM app_edu_background WHERE applicant_id = ?";
		$db = null;
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($applicant_id));
		while($row = $stmt->fetch()){
			$educational_background[] = $row;
		}
		$sql = "SELECT * FROM app_work_exp WHERE applicant_id = ?";
		$db = null;
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($applicant_id));
		while($row = $stmt->fetch()){
			$row['app_employ_f'] = date('Y-m-d', strtotime($row['app_employ_f']));
			$row['app_employ_t'] = date('Y-m-d', strtotime($row['app_employ_t']));
			$work_experience[] = $row;
		}
		$sql = "SELECT * FROM app_awards WHERE applicant_id = ?";
		$db = null;
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($applicant_id));
		while($row = $stmt->fetch()){
			$scholarship[] = $row;
		}
		$sql = "SELECT * FROM app_license_exam WHERE applicant_id = ?";
		$db = null;
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($applicant_id));
		while($row = $stmt->fetch()){
			$row['app_exam_date'] = date('Y-m-d', strtotime($row['app_exam_date']));
			$license_exam[] = $row;
		}
		$sql = "SELECT * FROM app_training WHERE applicant_id = ?";
		$db = null;
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($applicant_id));
		while($row = $stmt->fetch()){
			$row['app_date'] = date('Y-m-d', strtotime($row['app_date']));
			$training[] = $row;
		}
		$sql = "SELECT * FROM app_other_detail WHERE applicant_id = ?";
		$db = null;
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($applicant_id));
		while($row = $stmt->fetch()){
			$additional_info[] = $row;
		}

		$data['family'] = $family;
		$data['educational_background'] = $educational_background;
		$data['work_experience'] = $work_experience;
		$data['scholarship'] = $scholarship;
		$data['license_exam'] = $license_exam;
		$data['training'] = $training;
		$data['additional_info'] = $additional_info;

	}catch(PDOException $e) {
		$data[] = $e;
	}
	echo json_encode($data);
}

function applicantRemoveRecord(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$id = $data['id'];
	$type = $data['type'];

	try{
		if($type == 'family'){
			$sql = "DELETE app_fam_member WHERE id = ?";
		}else if($type == 'educational_background'){
			$sql = "DELETE app_edu_background WHERE id = ?";
		}else if($type == 'work_experience'){
			$sql = "DELETE app_work_exp WHERE id = ?";
		}else if($type == 'scholarship'){
			$sql = "DELETE app_awards WHERE id = ?";
		}else if($type == 'license_exam'){
			$sql = "DELETE app_license_exam WHERE id = ?";
		}else if($type == 'training'){
			$sql = "DELETE app_training WHERE id = ?";
		}

		$db = null;
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($id));

		$data['message'] = "success";
	}catch(PDOException $e){
		$data['message'] = "failed";
	}

	echo json_encode($data);
}

function createNewApplicant(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$applicant = $data['applicant'];
	$data = array();

	try{
		$sql = "SELECT COUNT(*) AS num FROM app_personal_data WHERE app_fname = ? AND app_lname = ? AND app_mi = ?";
		$db = null;
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array(
			$applicant->app_fname,
			$applicant->app_lname,
			$applicant->app_mi
		));
		$row = $stmt->fetch();
		if($row['num'] == 0){
			$trxno = date("YmdHis");
			$dateToday = date("Y-m-d");
			$sql = "INSERT INTO app_personal_data(app_status, app_lname, app_fname, app_mi, app_res_add_a, app_prov_add_a, app_city_add_a, app_res_tel, app_prov_tell_no, app_city_tell_no, app_email, app_bday, app_bday_place, app_driver_no, app_sss, app_tin, app_pagibig, app_religion, app_nationality, app_m_status, app_gender, app_handphone, app_age, trx_no, date_applied, encoded_by) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
			$db = null;
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute(array(
				'A',
				$applicant->app_lname, 
				$applicant->app_fname, 
				$applicant->app_mi, 
				$applicant->app_res_add_a, 
				$applicant->app_prov_add_a, 
				$applicant->app_city_add_a, 
				$applicant->app_res_tel, 
				$applicant->app_prov_tell_no, 
				$applicant->app_city_tell_no, 
				$applicant->app_email, 
				convertDate($applicant->app_bday),
				$applicant->app_bday_place, 
				$applicant->app_driver_no, 
				$applicant->app_sss, 
				$applicant->app_tin, 
				$applicant->app_pagibig, 
				$applicant->app_religion, 
				$applicant->app_nationality, 
				$applicant->app_m_status, 
				$applicant->app_gender, 
				$applicant->app_handphone, 
				dateDiff($dateToday, convertDate($applicant->app_bday), "year"),
				$trxno,
				$dateToday,
				$applicant->emp_code
			));

			$sql = "SELECT applicant_id FROM app_personal_data WHERE trx_no = ?";
			$db = null;
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute(array($trxno));
			$row = $stmt->fetch();
			$applicant_id = $row['applicant_id'];

			foreach ($applicant->family as $family) {
				$dep = "N";
				if($family->app_dependent){
					$dep = "Y";
				}
				if($family->id == 0){
					$sql = "INSERT INTO app_fam_member(app_fam_name, app_fam_age, app_fam_add, app_fam_occupation, app_contact_no, app_relation_to, app_fam_bday, app_dependent, applicant_id) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?)";
					$db = null;
					$db = getConnection();
					$stmt = $db->prepare($sql);
					$stmt->execute(array(
						$family->app_fam_name,
						dateDiff($dateToday, convertDate($family->app_fam_bday), "year"),
						$family->app_fam_add,
						$family->app_fam_occupation,
						$family->app_contact_no,
						$family->app_relation_to,
						convertDate($family->app_fam_bday),
						$dep,
						$applicant_id
					));
				}else{
					$sql = "UPDATE app_fam_member SET app_fam_name = ?, app_fam_age = ?, app_fam_add = ?, app_fam_occupation = ?, app_contact_no = ?, app_relation_to = ?, app_fam_bday = ?, app_dependent = ? WHERE id = ?";
					$db = null;
					$db = getConnection();
					$stmt = $db->prepare($sql);
					$stmt->execute(array(
						$family->app_fam_name,
						dateDiff($dateToday, convertDate($family->app_fam_bday), "year"),
						$family->app_fam_add,
						$family->app_fam_occupation,
						$family->app_contact_no,
						$family->app_relation_to,
						convertDate($family->app_fam_bday),
						$dep,
						$family->id
					));
				}
			}

			foreach($applicant->educational_background as $educ){
				if($educ->id == 0){
					$sql = "INSERT INTO app_edu_background(app_edu_level, app_edu_name, app_course, app_grad_year, applicant_id) VALUES(?, ?, ?, ?, ?)";
					$db = null;
					$db = getConnection();
					$stmt = $db->prepare($sql);
					$stmt->execute(array(
						$educ->app_edu_level,
						$educ->app_edu_name,
						$educ->app_course,
						$educ->app_grad_year,
						$applicant_id
					));
				}else{
					$sql = "UPDATE app_edu_background SET app_edu_level = ?, app_edu_name = ?, app_course = ?, app_grad_year = ? WHERE id = ?";
					$db = null;
					$db = getConnection();
					$stmt = $db->prepare($sql);
					$stmt->execute(array(
						$educ->app_edu_level,
						$educ->app_edu_name,
						$educ->app_course,
						$educ->app_grad_year,
						$educ->id
					));
				}
			}

			foreach($applicant->work_experience as $work){
				if($work->id == 0){
					$sql = "INSERT INTO app_work_exp(app_emp_name, app_last_post, app_employ_f, app_employ_t, app_salary, app_responsibility, applicant_id) VALUES(?, ?, ?, ?, ?, ?, ?)";
					$db = null;
					$db = getConnection();
					$stmt = $db->prepare($sql);
					$stmt->execute(array(
						$work->app_emp_name,
						$work->app_last_post,
						convertDate($work->app_employ_f),
						convertDate($work->app_employ_t),
						$work->app_salary,
						$work->app_responsibility,
						$applicant_id
					));
				}else{
					$sql = "UPDATE app_work_exp SET app_emp_name = ?, app_last_post = ?, app_employ_f = ?, app_employ_t = ?, app_salary = ?, app_responsibility = ? WHERE id = ?";
					$db = null;
					$db = getConnection();
					$stmt = $db->prepare($sql);
					$stmt->execute(array(
						$work->app_emp_name,
						$work->app_last_post,
						convertDate($work->app_employ_f),
						convertDate($work->app_employ_t),
						$work->app_salary,
						$work->app_responsibility,
						$work->id
					));
				}
			}

			foreach ($applicant->scholarship as $scholar) {
				if($scholar->id == 0){
					$sql = "INSERT INTO app_awards(app_awards_des, app_year, applicant_id) VALUES(?, ?, ?)";
					$db = null;
					$db = getConnection();
					$stmt = $db->prepare($sql);
					$stmt->execute(array(
						$scholar->app_awards_des,
						$scholar->app_year,
						$applicant_id
					));
				}else{
					$sql = "UPDATE app_awards SET app_awards_des = ?, app_year = ? WHERE id = ?";
					$db = null;
					$db = getConnection();
					$stmt = $db->prepare($sql);
					$stmt->execute(array(
						$scholar->app_awards_des,
						$scholar->app_year,
						$scholar->id
					));
				}
			}

			foreach($applicant->license_exam as $license){
				if($license->id == 0){
					$sql = "INSERT INTO app_license_exam(app_exam_des, app_rating, app_exam_date, app_exam_place, applicant_id) VALUES(?, ?, ?, ?, ?)";
					$db = null;
					$db = getConnection();
					$stmt = $db->prepare($sql);
					$stmt->execute(array(
						$license->app_exam_des,
						$license->app_rating,
						convertDate($license->app_exam_date),
						$license->app_exam_place,
						$applicant_id
					));
				}else{
					$sql = "UPDATE app_license_exam SET app_exam_des = ?, app_rating = ?, app_exam_date = ?, app_exam_place = ? WHERE id = ?";
					$db = null;
					$db = getConnection();
					$stmt = $db->prepare($sql);
					$stmt->execute(array(
						$license->app_exam_des,
						$license->app_rating,
						convertDate($license->app_exam_date),
						$license->app_exam_place,
						$license->id,
					));
				}
			}

			foreach($applicant->training as $train){
				if($train->id == 0){
					$sql = "INSERT INTO app_training(app_title, app_conducted_by, app_date, app_where, applicant_id) VALUES(?, ?, ?, ?, ?)";
					$db = null;
					$db = getConnection();
					$stmt = $db->prepare($sql);
					$stmt->execute(array(
						$train->app_title,
						$train->app_conducted_by,
						convertDate($train->app_date),
						$train->app_where,
						$applicant_id
					));
				}else{
					$sql ="UPDATE app_training SET app_title = ?, app_conducted_by = ?, app_date = ?, app_where = ? WHERE id = ?";
					$db = null;
					$db = getConnection();
					$stmt = $db->prepare($sql);
					$stmt->execute(array(
						$train->app_title,
						$train->app_conducted_by,
						convertDate($train->app_date),
						$train->app_where,
						$train->id
					));
				}
			}

			$sql = "INSERT INTO app_other_detail(app_languages_a, app_hobbies_a, app_strength_a, app_weakness_a, app_comp_sep, app_comp_sep_dtl, app_drive_year, app_drive_accident, app_drive_accident_dtl, applicant_id) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
			$db = null;
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute(array(
				$applicant->additional_info->app_languages_a,
				$applicant->additional_info->app_hobbies_a,
				$applicant->additional_info->app_strength_a,
				$applicant->additional_info->app_weakness_a,
				$applicant->additional_info->app_comp_sep,
				$applicant->additional_info->app_comp_sep_dtl,
				$applicant->additional_info->app_drive_year,
				$applicant->additional_info->app_drive_accident,
				$applicant->additional_info->app_drive_accident_dtl,
				$applicant_id
			));

			if($applicant->app_photo_type){
				$pathInPieces = explode('/', $_SERVER['DOCUMENT_ROOT']);
				$dir = $pathInPieces[0] . "/www/HRIS-Plus-Version-2.0/contents/images/applicants/";

				if($applicant->app_photo_type == "image/jpeg"){
					$applicant->app_photo = str_replace('data:image/jpeg;base64,', '', $applicant->app_photo);
					$type = ".png";
				}else{
					$applicant->app_photo = str_replace('data:image/png;base64,', '', $applicant->app_photo);
					$type = ".png";
				}
				$applicant->app_photo = str_replace(' ', '+', $applicant->app_photo);
				$data = base64_decode($applicant->app_photo);
				$file = $dir . $applicant_id . $type;
				$success = file_put_contents($file, $data);
			}
			
			$data = array("message"=>"Successfuly saved! Applicant ID: " . $applicant_id);
		}else{
			$data = array("message"=>$applicant->app_fname . " " . $applicant->app_lname . " is already encoded in HRIS+ applicant list");
		}

	}catch(PDOException $e){
		$data = array("message"=>"Error: " . $e);
	}

	echo json_encode($data);
}

function saveApplicantRecord_(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$applicant = $data['applicant'];
	$data = array();
	try{
		$sql = "UPDATE app_personal_data 
				SET app_lname = ?, app_fname = ?, app_mi = ?, app_suffix = ?, app_nname = ?,
					app_bloodtype = ?, app_handphone = ?, app_email =  ?, app_bday = ?, app_bday_place = ?, app_religion = ?, app_nationality = ?, 
					app_m_status = ?, app_gender = ?, app_driver_no = ?, app_sss = ?, app_tin = ?, app_pagibig = ?, app_philhealth = ?, 
					app_city_house_no = ?, app_city_bldng_name = ?, app_city_street = ?, app_city_subd = ?, app_city_brngy = ?, app_city_city = ?, app_city_prov = ?, app_city_zip = ?, 
					app_perm_house_no = ?, app_perm_bldng_name = ?, app_perm_street = ?, app_perm_subd = ?, app_perm_brngy = ?, app_perm_city = ?, app_perm_prov = ?, app_perm_zip = ?,
					app_e_name = ?, app_e_number = ?, app_e_notes = ?, app_e_name2 = ?, app_e_number2 = ?, app_e_notes2 = ?
				WHERE applicant_id = ?";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array(
					$applicant->app_lname, 
					$applicant->app_fname, 
					$applicant->app_mi, 
					$applicant->app_suffix, 
					$applicant->app_nname, 

					$applicant->app_bloodtype, 
					$applicant->app_handphone, 
					$applicant->app_email, 
					$applicant->app_bday, 
					$applicant->app_bday_place, 
					$applicant->app_religion, 
					$applicant->app_nationality, 

					$applicant->app_m_status, 
					$applicant->app_gender, 
					$applicant->app_driver_no, 
					$applicant->app_sss, 
					$applicant->app_tin, 
					$applicant->app_pagibig, 
					$applicant->app_philhealth, 

					$applicant->app_city_house_no, 
					$applicant->app_city_bldng_name, 
					$applicant->app_city_street, 
					$applicant->app_city_subd,
					$applicant->app_city_brngy, 
					$applicant->app_city_city, 
					$applicant->app_city_prov, 
					$applicant->app_city_zip,

					$applicant->app_perm_house_no, 
					$applicant->app_perm_bldng_name, 
					$applicant->app_perm_street, 
					$applicant->app_perm_subd,
					$applicant->app_perm_brngy, 
					$applicant->app_perm_city, 
					$applicant->app_perm_prov, 
					$applicant->app_perm_zip,

					$applicant->app_e_name, 
					$applicant->app_e_number,
					$applicant->app_e_notes, 
					$applicant->app_e_name2, 
					$applicant->app_e_number2, 
					$applicant->app_e_notes2,

					$applicant->applicant_id
		));

		// foreach ($applicant->additional_info as $additional_info) {
		// 	if($additional_info->id == 0){
		// 		$sql = "INSERT INTO app_other_detail(app_languages_a, app_hobbies_a, app_strength_a, app_weakness_a, app_comp_sep, app_comp_sep_dtl, app_drive_year, app_drive_accident,app_drive_accident_dtl, applicant_id) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
		// 		$db = null;
		// 		$db = getConnection();
		// 		$stmt = $db->prepare($sql);
		// 		$stmt->execute(array(
		// 			$additional_info->app_languages_a,
		// 			$additional_info->app_hobbies_a,
		// 			$additional_info->app_strength_a,
		// 			$additional_info->app_weakness_a,
		// 			$additional_info->app_comp_sep,
		// 			$additional_info->app_comp_sep_dtl,
		// 			$additional_info->app_drive_year,
		// 			$additional_info->app_drive_accident,
		// 			$additional_info->app_drive_accident_dtl,
		// 			$additional_info->applicant_id
		// 		));

		// 	}else{
				
		// 		$sql ="UPDATE app_other_detail SET app_languages_a = ?, app_hobbies_a = ?, app_strength_a = ?, app_weakness_a = ?, app_comp_sep = ?, app_comp_sep_dtl = ?, app_drive_year = ?, app_drive_accident = ?, app_drive_accident_dtl = ? WHERE id = ?";
		// 		$db = null;
		// 		$db = getConnection();
		// 		$stmt = $db->prepare($sql);
		// 		$stmt->execute(array(
		// 			$additional_info->app_languages_a,
		// 			$additional_info->app_hobbies_a,
		// 			$additional_info->app_strength_a,
		// 			$additional_info->app_weakness_a,
		// 			$additional_info->app_comp_sep,
		// 			$additional_info->app_comp_sep_dtl,
		// 			$additional_info->app_drive_year,
		// 			$additional_info->app_drive_accident,
		// 			$additional_info->app_drive_accident_dtl,
		// 			$additional_info->id
		// 		));
		// 	}
		// }

		if($applicant->additional_info->id == 0){
	 		$sql = "INSERT INTO app_other_detail(app_languages_a, app_hobbies_a, app_strength_a, app_weakness_a, app_comp_sep, app_comp_sep_dtl, app_drive_year, app_drive_accident,app_drive_accident_dtl, applicant_id) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
	 	}else{
			
	 		$sql ="UPDATE app_other_detail SET app_languages_a = ?, app_hobbies_a = ?, app_strength_a = ?, app_weakness_a = ?, app_comp_sep = ?, app_comp_sep_dtl = ?, app_drive_year = ?, app_drive_accident = ?, app_drive_accident_dtl = ? WHERE id = ?";
	 	}

 		$db = null;
 		$db = getConnection();
 		$stmt = $db->prepare($sql);
 		$stmt->execute(array(
 			$applicant->additional_info->app_languages_a,
 			$applicant->additional_info->app_hobbies_a,
 			$applicant->additional_info->app_strength_a,
 			$applicant->additional_info->app_weakness_a,
 			$applicant->additional_info->app_comp_sep,
 			$applicant->additional_info->app_comp_sep_dtl,
 			$applicant->additional_info->app_drive_year,
 			$applicant->additional_info->app_drive_accident,
 			$applicant->additional_info->app_drive_accident_dtl,
 			$applicant->additional_info->id
 		));
			

		foreach ($applicant->family as $family) {
			$dep = "N";
			if($family->app_dependent){
				$dep = "Y";
			}
			if($family->id == 0){
				$sql = "INSERT INTO app_fam_member(app_fam_name, app_fam_bday, app_fam_age, app_fam_add, app_fam_occupation, app_contact_no, app_relation_to, app_dependent, applicant_id) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?)";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array(
					$family->app_fam_name,
					convertDate($family->app_fam_bday),
					$family->app_fam_age,
					$family->app_fam_add,
					$family->app_fam_occupation,
					$family->app_contact_no,
					$family->app_relation_to,
					$dep,
					$family->applicant_id
				));
			}else{
				$sql = "UPDATE app_fam_member SET app_fam_name = ?, app_fam_bday = ?, app_fam_age = ?, app_fam_add = ?, app_fam_occupation = ?, app_contact_no = ?, app_relation_to = ?, app_dependent = ? WHERE id = ?";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array(
					$family->app_fam_name,
					convertDate($family->app_fam_bday),
					$family->app_fam_age,
					$family->app_fam_add,
					$family->app_fam_occupation,
					$family->app_contact_no,
					$family->app_relation_to,
					$dep,
					$family->id
				));
			}
		}

		foreach($applicant->educational_background as $educ){
			if($educ->id == 0){
				$sql = "INSERT INTO app_edu_background(app_edu_level, app_edu_name, app_year_started, app_year_ended, app_course, app_grad_year, applicant_id) VALUES(?, ?, ?, ?, ?, ?, ?)";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array(
					$educ->app_edu_level,
					$educ->app_edu_name,
					$educ->app_year_started,
					$educ->app_year_ended,
					$educ->app_course,
					$educ->app_grad_year,
					$educ->applicant_id
				));
			}else{
				$sql = "UPDATE app_edu_background SET app_edu_level = ?, app_edu_name = ?,  app_year_started=?, app_year_ended=?, app_course = ?, app_grad_year = ? WHERE id = ?";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array(
					$educ->app_edu_level,
					$educ->app_edu_name,
					$educ->app_year_started,
					$educ->app_year_ended,
					$educ->app_course,
					$educ->app_grad_year,
					$educ->id
				));
			}
		}

		foreach($applicant->work_experience as $work){
			if($work->id == 0){
				$sql = "INSERT INTO app_work_exp(app_emp_name, app_last_post, app_employ_f, app_employ_t, app_salary, app_responsibility, applicant_id) VALUES(?, ?, ?, ?, ?, ?, ?)";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array(
					$work->app_emp_name,
					$work->app_last_post,
					$work->app_employ_f,
					$work->app_employ_t,
					$work->app_salary,
					$work->app_responsibility,
					$work->applicant_id
				));
			}else{
				$sql = "UPDATE app_work_exp SET app_emp_name = ?, app_last_post = ?, app_employ_f = ?, app_employ_t = ?, app_salary = ?, app_responsibility = ? WHERE id = ?";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array(
					$work->app_emp_name,
					$work->app_last_post,
					$work->app_employ_f,
					$work->app_employ_t,
					$work->app_salary,
					$work->app_responsibility,
					$work->id
				));
			}
		}


		foreach ($applicant->scholarship as $scholar) {
			if($scholar->id == 0){
				$sql = "INSERT INTO app_awards(app_awards_des, app_year, applicant_id) VALUES(?, ?, ?)";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array(
					$scholar->app_awards_des,
					$scholar->app_year,
					$scholar->applicant_id
				));
			}else{
				$sql = "UPDATE app_awards SET app_awards_des = ?, app_year = ? WHERE id = ?";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array(
					$scholar->app_awards_des,
					$scholar->app_year,
					$scholar->id
				));
			}
		}


		foreach($applicant->license_exam as $license){
			if($license->id == 0){
				$sql = "INSERT INTO app_license_exam(app_exam_des, app_rating, app_exam_date, app_exam_place, applicant_id) VALUES(?, ?, ?, ?, ?)";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array(
					$license->app_exam_des,
					$license->app_rating,
					$license->app_exam_date,
					$license->app_exam_place,
					$license->applicant_id,
				));
			}else{
				$sql = "UPDATE app_license_exam SET app_exam_des = ?, app_rating = ?, app_exam_date = ?, app_exam_place = ? WHERE id = ?";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array(
					$license->app_exam_des,
					$license->app_rating,
					$license->app_exam_date,
					$license->app_exam_place,
					$license->id,
				));
			}
		}

		foreach($applicant->training as $train){
			if($train->id == 0){
				$sql = "INSERT INTO app_training(app_title, app_conducted_by, app_date, app_where, applicant_id) VALUES(?, ?, ?, ?, ?)";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array(
					$train->app_title,
					$train->app_conducted_by,
					$train->app_date,
					$train->app_where,
					$train->applicant_id
				));
			}else{
				$sql ="UPDATE app_training SET app_title = ?, app_conducted_by = ?, app_date = ?, app_where = ? WHERE id = ?";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array(
					$train->app_title,
					$train->app_conducted_by,
					$train->app_date,
					$train->app_where,
					$train->id
				));
			}
		}


		$data['message'] = 'success';
	}catch(PDOException $e){
		$data['message'] = $e;
	}

	echo json_encode($data);
}

function saveApplicantRecord(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$applicant = $data['applicant'];
	$data = array();
	try{
		$sql = "UPDATE app_personal_data 
				SET app_lname = ?, app_fname = ?, app_mi = ?, app_suffix = ?, app_nname = ?,
					app_bloodtype = ?, app_handphone = ?, app_email =  ?, app_bday = ?, app_bday_place = ?, app_religion = ?, app_nationality = ?, 
					app_m_status = ?, app_gender = ?, app_driver_no = ?, app_sss = ?, app_tin = ?, app_pagibig = ?, app_philhealth = ?, 
					app_city_house_no = ?, app_city_bldng_name = ?, app_city_street = ?, app_city_subd = ?, app_city_brngy = ?, app_city_city = ?, app_city_prov = ?, app_city_zip = ?, 
					app_perm_house_no = ?, app_perm_bldng_name = ?, app_perm_street = ?, app_perm_subd = ?, app_perm_brngy = ?, app_perm_city = ?, app_perm_prov = ?, app_perm_zip = ?,
					app_e_name = ?, app_e_number = ?, app_e_notes = ?, app_e_name2 = ?, app_e_number2 = ?, app_e_notes2 = ?
				WHERE applicant_id = ?";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array(
					$applicant->app_lname, 
					$applicant->app_fname, 
					$applicant->app_mi, 
					$applicant->app_suffix, 
					$applicant->app_nname, 

					$applicant->app_bloodtype, 
					$applicant->app_handphone, 
					$applicant->app_email, 
					$applicant->app_bday, 
					$applicant->app_bday_place, 
					$applicant->app_religion, 
					$applicant->app_nationality, 

					$applicant->app_m_status, 
					$applicant->app_gender, 
					$applicant->app_driver_no, 
					$applicant->app_sss, 
					$applicant->app_tin, 
					$applicant->app_pagibig, 
					$applicant->app_philhealth, 

					$applicant->app_city_house_no, 
					$applicant->app_city_bldng_name, 
					$applicant->app_city_street, 
					$applicant->app_city_subd,
					$applicant->app_city_brngy, 
					$applicant->app_city_city, 
					$applicant->app_city_prov, 
					$applicant->app_city_zip,

					$applicant->app_perm_house_no, 
					$applicant->app_perm_bldng_name, 
					$applicant->app_perm_street, 
					$applicant->app_perm_subd,
					$applicant->app_perm_brngy, 
					$applicant->app_perm_city, 
					$applicant->app_perm_prov, 
					$applicant->app_perm_zip,

					$applicant->app_e_name, 
					$applicant->app_e_number,
					$applicant->app_e_notes, 
					$applicant->app_e_name2, 
					$applicant->app_e_number2, 
					$applicant->app_e_notes2,

					$applicant->applicant_id
		));

		// foreach ($applicant->additional_info as $additional_info) {
		// 	if($additional_info->id == 0){
		// 		$sql = "INSERT INTO app_other_detail(app_languages_a, app_hobbies_a, app_strength_a, app_weakness_a, app_comp_sep, app_comp_sep_dtl, app_drive_year, app_drive_accident,app_drive_accident_dtl, applicant_id) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
		// 		$db = null;
		// 		$db = getConnection();
		// 		$stmt = $db->prepare($sql);
		// 		$stmt->execute(array(
		// 			$additional_info->app_languages_a,
		// 			$additional_info->app_hobbies_a,
		// 			$additional_info->app_strength_a,
		// 			$additional_info->app_weakness_a,
		// 			$additional_info->app_comp_sep,
		// 			$additional_info->app_comp_sep_dtl,
		// 			$additional_info->app_drive_year,
		// 			$additional_info->app_drive_accident,
		// 			$additional_info->app_drive_accident_dtl,
		// 			$additional_info->applicant_id
		// 		));

		// 	}else{
				
		// 		$sql ="UPDATE app_other_detail SET app_languages_a = ?, app_hobbies_a = ?, app_strength_a = ?, app_weakness_a = ?, app_comp_sep = ?, app_comp_sep_dtl = ?, app_drive_year = ?, app_drive_accident = ?, app_drive_accident_dtl = ? WHERE id = ?";
		// 		$db = null;
		// 		$db = getConnection();
		// 		$stmt = $db->prepare($sql);
		// 		$stmt->execute(array(
		// 			$additional_info->app_languages_a,
		// 			$additional_info->app_hobbies_a,
		// 			$additional_info->app_strength_a,
		// 			$additional_info->app_weakness_a,
		// 			$additional_info->app_comp_sep,
		// 			$additional_info->app_comp_sep_dtl,
		// 			$additional_info->app_drive_year,
		// 			$additional_info->app_drive_accident,
		// 			$additional_info->app_drive_accident_dtl,
		// 			$additional_info->id
		// 		));
		// 	}
		// }
		
		if(isset($applicant->additional_info))	{
			if(!isset($applicant->additional_info->id)){
		 		$sql = "INSERT INTO app_other_detail(app_languages_a, app_hobbies_a, app_strength_a, app_weakness_a, app_comp_sep, app_comp_sep_dtl, app_drive_year, app_drive_accident,app_drive_accident_dtl, applicant_id) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
		 	}else{
				
		 		$sql ="UPDATE app_other_detail SET app_languages_a = ?, app_hobbies_a = ?, app_strength_a = ?, app_weakness_a = ?, app_comp_sep = ?, app_comp_sep_dtl = ?, app_drive_year = ?, app_drive_accident = ?, app_drive_accident_dtl = ? WHERE applicant_id = ?";
		 	}
	 		$db = null;
	 		$db = getConnection();
	 		$stmt = $db->prepare($sql);
	 		$stmt->execute(array(
	 			$applicant->additional_info->app_languages_a,
	 			$applicant->additional_info->app_hobbies_a,
	 			$applicant->additional_info->app_strength_a,
	 			$applicant->additional_info->app_weakness_a,
	 			$applicant->additional_info->app_comp_sep,
	 			$applicant->additional_info->app_comp_sep_dtl,
	 			$applicant->additional_info->app_drive_year,
	 			$applicant->additional_info->app_drive_accident,
	 			$applicant->additional_info->app_drive_accident_dtl,
	 			$applicant->applicant_id
	 		));

		}
		
		foreach ($applicant->family as $family) {
			$dep = "N";
			if($family->app_dependent){
				$dep = "Y";
			}
			if($family->id == 0){
				$sql = "INSERT INTO app_fam_member(app_fam_name, app_fam_bday, app_fam_age, app_fam_add, app_fam_occupation, app_contact_no, app_relation_to, app_dependent, applicant_id) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?)";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array(
					$family->app_fam_name,
					convertDate($family->app_fam_bday),
					$family->app_fam_age,
					$family->app_fam_add,
					$family->app_fam_occupation,
					$family->app_contact_no,
					$family->app_relation_to,
					$dep,
					$family->applicant_id
				));
			}else{
				$sql = "UPDATE app_fam_member SET app_fam_name = ?, app_fam_bday = ?, app_fam_age = ?, app_fam_add = ?, app_fam_occupation = ?, app_contact_no = ?, app_relation_to = ?, app_dependent = ? WHERE id = ?";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array(
					$family->app_fam_name,
					convertDate($family->app_fam_bday),
					$family->app_fam_age,
					$family->app_fam_add,
					$family->app_fam_occupation,
					$family->app_contact_no,
					$family->app_relation_to,
					$dep,
					$family->id
				));
			}
		}

		foreach($applicant->educational_background as $educ){
			if($educ->id == 0){
				$sql = "INSERT INTO app_edu_background(app_edu_level, app_edu_name, app_year_started, app_year_ended, app_course, app_grad_year, applicant_id) VALUES(?, ?, ?, ?, ?, ?, ?)";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array(
					$educ->app_edu_level,
					$educ->app_edu_name,
					$educ->app_year_started,
					$educ->app_year_ended,
					$educ->app_course,
					$educ->app_grad_year,
					$educ->applicant_id
				));
			}else{
				$sql = "UPDATE app_edu_background SET app_edu_level = ?, app_edu_name = ?,  app_year_started=?, app_year_ended=?, app_course = ?, app_grad_year = ? WHERE id = ?";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array(
					$educ->app_edu_level,
					$educ->app_edu_name,
					$educ->app_year_started,
					$educ->app_year_ended,
					$educ->app_course,
					$educ->app_grad_year,
					$educ->id
				));
			}
		}

		foreach($applicant->work_experience as $work){
			if($work->id == 0){
				$sql = "INSERT INTO app_work_exp(app_emp_name, app_last_post, app_employ_f, app_employ_t, app_salary, app_responsibility, applicant_id) VALUES(?, ?, ?, ?, ?, ?, ?)";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array(
					$work->app_emp_name,
					$work->app_last_post,
					$work->app_employ_f,
					$work->app_employ_t,
					$work->app_salary,
					$work->app_responsibility,
					$work->applicant_id
				));
			}else{
				$sql = "UPDATE app_work_exp SET app_emp_name = ?, app_last_post = ?, app_employ_f = ?, app_employ_t = ?, app_salary = ?, app_responsibility = ? WHERE id = ?";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array(
					$work->app_emp_name,
					$work->app_last_post,
					$work->app_employ_f,
					$work->app_employ_t,
					$work->app_salary,
					$work->app_responsibility,
					$work->id
				));
			}
		}


		foreach ($applicant->scholarship as $scholar) {
			if($scholar->id == 0){
				$sql = "INSERT INTO app_awards(app_awards_des, app_year, applicant_id) VALUES(?, ?, ?)";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array(
					$scholar->app_awards_des,
					$scholar->app_year,
					$scholar->applicant_id
				));
			}else{
				$sql = "UPDATE app_awards SET app_awards_des = ?, app_year = ? WHERE id = ?";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array(
					$scholar->app_awards_des,
					$scholar->app_year,
					$scholar->id
				));
			}
		}


		foreach($applicant->license_exam as $license){
			if($license->id == 0){
				$sql = "INSERT INTO app_license_exam(app_exam_des, app_rating, app_exam_date, app_exam_place, applicant_id) VALUES(?, ?, ?, ?, ?)";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array(
					$license->app_exam_des,
					$license->app_rating,
					$license->app_exam_date,
					$license->app_exam_place,
					$license->applicant_id,
				));
			}else{
				$sql = "UPDATE app_license_exam SET app_exam_des = ?, app_rating = ?, app_exam_date = ?, app_exam_place = ? WHERE id = ?";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array(
					$license->app_exam_des,
					$license->app_rating,
					$license->app_exam_date,
					$license->app_exam_place,
					$license->id,
				));
			}
		}

		foreach($applicant->training as $train){
			if($train->id == 0){
				$sql = "INSERT INTO app_training(app_title, app_conducted_by, app_date, app_where, applicant_id) VALUES(?, ?, ?, ?, ?)";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array(
					$train->app_title,
					$train->app_conducted_by,
					$train->app_date,
					$train->app_where,
					$train->applicant_id
				));
			}else{
				$sql ="UPDATE app_training SET app_title = ?, app_conducted_by = ?, app_date = ?, app_where = ? WHERE id = ?";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array(
					$train->app_title,
					$train->app_conducted_by,
					$train->app_date,
					$train->app_where,
					$train->id
				));
			}
		}


		$data['message'] = 'success';
	}catch(PDOException $e){
		$data['message'] = $e;
	}

	echo json_encode($data);
}


function getApplicationBuildUps(){
	$data = array();
	$civil = array();

	//CIVIL STATUS
	$sql = "SELECT * FROM bldup_civil_statuses";
	try{
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute();
		while($row = $stmt->fetch()){
			$civil[] = $row;
		}
		$data['civil_status'] = $civil;
		
	}catch(PDOException $e) {
		$data[] = $e;
	}

	echo json_encode($data);
}

function mimicAccount(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$emp_code = $data['emp_code'];
	$u_type = $data['u_type'];

	$sql = "UPDATE Employee_list SET emp_code = ?,  u_type = ? WHERE u_code = 'ADMIN'";

	try{
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($emp_code, $u_type));
		
		$data['message'] = "success";
		
	}catch(PDOException $e) {
		$data['message'] = $e;
	}

	echo json_encode($data);
}

function resetPassword(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$emp_code = $data['emp_code'];

	$sql = "UPDATE Employee_list SET u_pass = ? WHERE emp_code = ?";

	try{
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($emp_code, $emp_code));
		
		$data['message'] = "success";
		
	}catch(PDOException $e) {
		$data['message'] = $e;
	}

	echo json_encode($data);
}

function saveAnnouncement(){
	$data = array();
	$dateToday = date("Y-m-d");

	try{
		$id = intval(basename($_POST["id"]));
		$title = basename($_POST["title"]);
		$description = basename($_POST["description"]);
		$event_date = strtotime(basename($_POST["event_date"]));
		$start_date = strtotime(basename($_POST["start_date"]));
		$expiry_date = strtotime(basename($_POST["expiry_date"]));
		$requested_by = basename($_POST["requested_by"]);
		$approved_by = basename($_POST["approved_by"]);
		$emp_code = basename($_POST["emp_code"]);

		$start_date = date('Y-m-d', $start_date);
		$expiry_date = date('Y-m-d', $expiry_date);
		$event_date = date('Y-m-d', $event_date);
		if($id == 0){
			$sql = "INSERT INTO announcement(title, description, event_date, date_created, start_date, expiry_date, img_attachment, status, created_by, requested_by, approved_by) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
			$db = null;
			$db = getConnection();
			$stmt = $db->prepare($sql);

			if($stmt->execute(array(
					$title,
					$description,
					$event_date,
					$dateToday,
					$start_date,
					$expiry_date,
					$_FILES["file"]["name"],
					'A',
					$emp_code,
					$requested_by,
					$approved_by
			))){
				$pathInPieces = explode('/', $_SERVER['DOCUMENT_ROOT']);
				$dr = $pathInPieces[0] . "/www/HRIS-Plus-Version-2.0/contents/images/announcements/".$_FILES["file"]["name"];
				$data = array();
				if(move_uploaded_file($_FILES["file"]["tmp_name"], $dr)){
					$data['message'] = "success";
				}else{
					$data['message'] = "failed";
				}
			}else{
				$data['message'] = "failed";
			}
		}else{
			$sql = "UPDATE announcement SET title = ?, description = ?, event_date = ?, start_date = ?, expiry_date = ?, requested_by = ?, approved_by = ? WHERE id = ?";
			$db = null;
			$db = getConnection();
			$stmt = $db->prepare($sql);
			if($stmt->execute(array(
					$title,
					$description,
					$event_date,
					$start_date,
					$expiry_date,
					$requested_by,
					$approved_by,
					$id
			))){
				$data['message'] = "success";
			}else{
				$data['message'] = "failed";
			}
		}
	}catch(Exception $e){
		$data['message'] = $e;
	}
	$db = null;
	echo json_encode($data);
}

function deleteAnnouncement(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$id = $data['id'];

	$sql = "DELETE announcement WHERE id = ?";

	try{
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($id));
		$data['message'] = "success";
		
	}catch(PDOException $e) {
		$data['message'] = $e;
	}

	echo json_encode($data);
}

function getAllAnnouncements(){
	$sql = "SELECT * FROM announcement ORDER BY date_created DESC";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute();
	$data = array();

	while($row = $stmt->fetch()){
		$data[] = $row;
	}

	echo json_encode(utf8ize($data));
}

function getAnnouncements(){
	$dateToday = date("Y-m-d");

	$sql = "SELECT *, 'general' AS type FROM announcement WHERE start_date <= ? AND expiry_date >= ?";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array($dateToday, $dateToday));
	$data = array();

	while($row = $stmt->fetch()){
		$data[] = $row;
	}

	$sql = "SELECT *, 'pmes' AS type FROM pmes_announcements WHERE post_date_from <= ? AND post_date_to >= ?";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array($dateToday, $dateToday));
	//$data = array();

	while($row = $stmt->fetch()){
		//$data[] = $row;
		array_push($data, $row);
	}


	echo json_encode(utf8ize($data));
}

function getPositions2(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$level = $data['lvl'];
	$id = $data['id'];
	$data = array();
	if($level == "company"){
		$sql = "SELECT * FROM position_list WHERE dept_id IS NULL AND comp_id = ?";
	}else if($level == "departments"){
		$sql = "SELECT * FROM position_list WHERE div_id IS NULL AND dept_id = ?";
	}else if($level == "divisions"){
		$sql = "SELECT * FROM position_list WHERE sect_id IS NULL AND div_id = ?";
	}else if($level == "sections"){
		$sql = "SELECT * FROM position_list WHERE sect_id = ?";
	}

	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array($id));
	$data = array();

	while($row = $stmt->fetch()){
		
		if($row['ch'] == "Y" || $row['dh'] == "Y" || $row['dvh'] == "Y" || $row['sh'] == "Y"){
			$row['head'] = true;
		}else{
			$row['head'] = false;
		}
		$data[] = $row;
	}

	echo json_encode(utf8ize($data));
}

function saveTO(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$companies = $data['companies'];
	$departments = $data['departments'];
	$divisions = $data['divisions'];
	$sections = $data['sections'];

	$data = array();
	try{
		foreach($companies as $company){
			if($company->id == 0){
				$sql = "INSERT INTO Company_list(comp_name, comp_address) VALUES(?,?)";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array($company->comp_name, $company->comp_address));
			}else{
				$sql = "UPDATE Company_list SET comp_name = ? WHERE id = ?";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array($company->comp_name, (int)$company->id));
			}
		}

		foreach($departments as $dept){
			if($dept->id == 0){
				$sql = "INSERT INTO department_list(d_name, comp_id) VALUES(?,?)";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array($dept->d_name, $dept->comp_id));
			}else{
				$sql = "UPDATE department_list SET d_name = ? WHERE id = ?";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array($dept->d_name, (int)$dept->id));
			}
		}

		foreach($divisions as $div){
			if($div->id == 0){
				$sql = "INSERT INTO division_list(di_name, comp_id, dept_id) VALUES(?,?,?)";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array($div->di_name, (int)$div->comp_id, (int)$div->dept_id));
			}else{
				$sql = "UPDATE division_list SET di_name = ? WHERE id = ?";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array($div->di_name, (int)$div->id));
			}
		}

		foreach($sections as $sect){
			if($sect->id == 0){
				$sql = "INSERT INTO section_list(sect_name, comp_id, dept_id, div_id) VALUES(?,?,?,?)";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array($sect->sect_name, (int)$sect->comp_id, (int)$sect->dept_id, (int)$sect->div_id));
			}else{
				$sql = "UPDATE section_list SET sect_name = ? WHERE id = ?";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array($sect->sect_name, (int)$sect->id));
			}
		}
		$data["message"] = "success";
	}catch(Exception $e){
		$data['message'] = $e . $sql;
	}

	echo json_encode($data);
}

function saveRowLevelTO(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$level = $data['lvl'];
	$newRow = $data['newRow'];

	$data = array();
	try{
		if($level == "company"){
			if($newRow->id == 0){
				$sql = "INSERT INTO Company_list(comp_name, comp_address) VALUES(?, ?)";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array($newRow->comp_name, $newRow->comp_address));
			}else{
				$sql = "UPDATE Company_list SET comp_name = ?, comp_address = ? WHERE id = ?";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array($newRow->comp_name, $newRow->comp_address, $newRow->id));
			}
			
		}else if($level == "departments"){
			$sql = "INSERT INTO department_list(d_name, comp_id) VALUES(?,?)";
			$db = null;
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute(array($newRow->d_name, $newRow->comp_id));
		}else if($level == "divisions"){
			$sql = "INSERT INTO division_list(di_name, dept_id, comp_id) VALUES(?,?,?)";
			$db = null;
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute(array($newRow->di_name, $newRow->dept_id, $newRow->comp_id));
		}else if($level == "sections"){
			$sql = "INSERT INTO section_list(sect_name, div_id, dept_id, comp_id) VALUES(?,?,?,?)";
			$db = null;
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute(array($newRow->sect_name, $newRow->div_id, $newRow->dept_id, $newRow->comp_id));
		}
		$data['message'] = "success";
	}catch(Exception $e){
		$data['message'] = $e;
	}
	
	echo json_encode($data);
}

function removePosition(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$id = $data['id'];
	$data = array();
	try{
		$sql = "DELETE position_list WHERE id = ?";
		$db = null;
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($id));
		$data['message'] = "success";
	}catch(Exception $e){
		$data['message'] = $e;
	}

	echo json_encode($data);
}

function savePosition(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$positions = $data['positions'];
	$level = $data['lvl'];

	$data = array();
	$headCol = "sh";
	if($level == "company"){
		$headCol = "ch";
	}else if($level == "departments"){
		$headCol = "dh";
	}else if($level == "divisions"){
		$headCol = "dvh";
	}else if($level == "sections"){
		$headCol = "sh";
	}

	try{
		foreach($positions AS $pos){
			$sql = "";
			if($pos->id == 0){
				if($level == "company"){
					$sql = "INSERT INTO position_list(Post_title, comp_id, ch, head_by, qty, drop_level) VALUES(?,?,?,?,?,?)";
					$head = null;
					if($pos->head == true){
						$head = "Y";
					}
					$db = null;
					$db = getConnection();
					$stmt = $db->prepare($sql);
					$stmt->execute(array($pos->Post_title, $pos->comp_id, $head, $pos->head_by, $pos->qty, $pos->drop_level));
				}else if($level == "departments"){
					$sql = "INSERT INTO position_list(Post_title, comp_id, dept_id, dh, head_by, qty, drop_level) VALUES(?,?,?,?,?,?,?)";
					$head = null;
					if($pos->head == true){
						$head = "Y";
					}
					$db = null;
					$db = getConnection();
					$stmt = $db->prepare($sql);
					$stmt->execute(array($pos->Post_title, $pos->comp_id, $pos->dept_id, $head, $pos->head_by, $pos->qty, $pos->drop_level));
				}else if($level == "divisions"){
					$sql = "INSERT INTO position_list(Post_title, comp_id, dept_id, div_id, dvh, head_by, qty, drop_level) VALUES(?,?,?,?,?,?,?,?)";
					$head = null;
					if($pos->head == true){
						$head = "Y";
					}
					$db = null;
					$db = getConnection();
					$stmt = $db->prepare($sql);
					$stmt->execute(array($pos->Post_title, $pos->comp_id, $pos->dept_id, $pos->div_id, $head, $pos->head_by, $pos->qty, $pos->drop_level));
				}else if($level == "sections"){
					$sql = "INSERT INTO position_list(Post_title, comp_id, dept_id, div_id, sect_id, sh, head_by, qty, drop_level) VALUES(?,?,?,?,?,?,?,?,?)";
					$head = null;
					if($pos->head == true){
						$head = "Y";
					}
					$db = null;
					$db = getConnection();
					$stmt = $db->prepare($sql);
					$stmt->execute(array($pos->Post_title, $pos->comp_id, $pos->dept_id, $pos->div_id, $pos->sect_id, $head, $pos->head_by, $pos->qty, $pos->drop_level));
				}
			}else{
				$head = null;
				if($pos->head == true){
					$head = "Y";
				}
				$sql = "UPDATE position_list SET Post_title = ?, head_by = ?, qty = ?, drop_level = ?, " . $headCol . " = ? WHERE id = ?";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array($pos->Post_title, $pos->head_by, $pos->qty, $pos->drop_level, $head, $pos->id));
			}
		}
		$data['message'] = "success";
	}catch(Exception $e){
		$data['message'] = $e;
	}

	echo json_encode($data);
}

function deleteLevel(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$id = $data['id'];
	$level = $data['lvl'];

	$data = array();
	try{
		if($level == "company"){
			$sql = "DELETE Company_list WHERE id = ?";
		}else if($level == "departments"){
			$sql = "DELETE department_list WHERE id = ?";
		}else if($level == "divisions"){
			$sql = "DELETE division_list WHERE id = ?";
		}else if($level == "sections"){
			$sql = "DELETE section_list WHERE id = ?";
		}else if($level == "positions"){
			$sql = "DELETE position_list WHERE id = ?";
		}
		$db = null;
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($id));
		$data["message"] = "success";

	}catch(Exception $e){
		$data['message'] = $e;
	}
	echo json_encode($data);
}

function getHeads(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$company = $data['company'];

	$data = array();
	$sql = "SELECT id, Post_title FROM position_list WHERE (ch = 'Y' OR dh = 'Y' OR dvh = 'Y' OR sh = 'Y') AND comp_id = (SELECT id FROM Company_list WHERE id = " . $company . ") ORDER BY Post_title";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute();
	$data[] = array('id'=>0, 'Post_title'=>'----NONE----');
	while($row = $stmt->fetch()){
		$data[] = $row;
	}

	echo json_encode($data);
}

function getEmpInPosition(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$id = $data['id'];

	$data = array();
	$sql = "SELECT a.emp_lname + ', ' + a.emp_fname AS emp_name, a.emp_code FROM employee_record a, Employee_list b where a.emp_code = b.emp_code AND b.emp_status = 'ACT' AND a.position = ?";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array((int)$id));
	while($row = $stmt->fetch()){
		$data[] = $row;
	}
	echo json_encode($data);
}

function countCaLiqApprovals(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$id = $data['id'];
	
	if($id == '97-099'){
		$locator_id = 'O97-099';
	}else if($id == '86-010'){
		$locator_id = '86-010';
	}else if($id == '95-015'){
		$locator_id = '95-015';
	}
	
	$data = array();
	$caR = 0;
	$liR = 0;
	$caUR = 0;
	$liUR = 0;

	$sql = "SELECT COUNT(*) as total FROM fms_ca_requisit_entry WHERE locator_id = ? AND (status = 'P' OR status = 'F' OR status = 'N')";
	$db = null;
	$db = fmsDB();
	$stmt = $db->prepare($sql);
	$stmt->execute(array($locator_id));
	$row = $stmt->fetch();
	$caR = $row['total'];

	$sql = "SELECT COUNT(*) as total FROM fms_ca_requisit_entry WHERE locator_id = ? AND (status = 'P' OR status = 'F' OR status = 'N')";
	$db = null;
	$db = fmsUrcptdDB();
	$stmt = $db->prepare($sql);
	$stmt->execute(array($locator_id));
	$row = $stmt->fetch();
	$caUR = $row['total'];

	$sql = "SELECT COUNT(*) as total FROM fms_ca_liquidation WHERE locator_id = ? AND (status <> 'A' AND status <> 'C' AND status <> 'R')";
	$db = null;
	$db = fmsDB();
	$stmt = $db->prepare($sql);
	$stmt->execute(array($locator_id));
	$row = $stmt->fetch();
	$liR = $row['total'];

	$sql = "SELECT COUNT(*) as total FROM fms_ca_liquidation WHERE locator_id = ? AND (status <> 'A' AND status <> 'C' AND status <> 'R')";
	$db = null;
	$db = fmsUrcptdDB();
	$stmt = $db->prepare($sql);
	$stmt->execute(array($locator_id));
	$row = $stmt->fetch();
	$liUR = $row['total'];

	$data = array('caR'=>$caR, 'liR'=> $liR, 'caUR'=>$caUR, 'liUR'=> $liUR, 'total'=> ($caR + $liR + $caUR + $liUR));

	echo json_encode($data);
}

function getEmpAttendancePayroll(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$date = $data['date'];
	//$date = "2019-04-01";

	$sql = "SELECT a.*, b.emp_lname, b.emp_fname FROM attendance a, comp201 b WHERE a.emp_code = b.emp_code AND a.dtr_date = ?";
	$data = array();

	$db = null;
	$db = getConnectionDTRSH();
	$stmt = $db->prepare($sql);
	$stmt->execute(array($date));

	while($row = $stmt->fetch()){
		$emp_code = 'S' . $row['emp_code'];
		

		$sqlGetIn = "SELECT TOP 1 * from dtr_log WHERE dtr_id = ? AND dtr_date = ? AND dtr_mode = 'IN' ORDER BY dtr_time ASC";
		$db2 = null;
		$db2 = getConnection();
		$stmt2 = $db2->prepare($sqlGetIn);
		$stmt2->execute(array($emp_code, $row['dtr_date']));
		$rowIn = $stmt2->fetch();

		$sqlGetOut = "SELECT TOP 1 * from dtr_log WHERE dtr_id = ? AND dtr_date = ? AND dtr_mode = 'OUT' ORDER BY dtr_time DESC";
		$db3 = null;
		$db3 = getConnection();
		$stmt3 = $db3->prepare($sqlGetOut);
		$stmt3->execute(array($emp_code, $row['actual_date_out']));
		$rowOut = $stmt3->fetch();

		$data[] = array('emp_code' => $row['emp_code'], 'emp_lname' => $row['emp_lname'], 'emp_fname' => $row['emp_fname'], 'dtr_date' => $row['dtr_date'], 'payroll_in' => $row['actual_in'], 'payroll_out' => $row['actual_out'], 'first_in'=> $rowIn['dtr_time'], 'last_out'=> $rowOut['dtr_time']);

	}

	echo json_encode($data);
}

function updateAttendance(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$dtr_date = $data['dtr_date'];
	$emp_code = $data['emp_code'];
	$actual_in = $data['actual_in'];
	$actual_out = $data['actual_out'];

	$data = array();
	$sql = "UPDATE attendance SET actual_in = ?, actual_out = ? WHERE emp_code = ? AND dtr_date = ?";

	try{
		$db = null;
		$db = getConnectionDTRSH();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($actual_in, $actual_out, $emp_code, $dtr_date));
		$data['message'] = "success";
	}catch(PDOException $e){
		$data['message'] = "failed";
	}
	
	echo json_encode($data);
}

function getReportGeneratorTemplate(){
	$data = array();
	$sql = "SELECT * FROM report_generator_template";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute();
	while($row = $stmt->fetch()){
		if($row['selected'] == 1){
			$row['selected'] = true;
		}else{
			$row['selected'] = false;
		}
		$data[] = $row;
	}
	$db = null;

	echo json_encode($data);
}

function getEmployeeDetails(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$name = $data['name'];
	$company = $data['datasource'];
	if ($company == '0') {
		$companyFilter = '';
	} else {
		$companyFilter = " AND c.company_code = $company";
	}
	$includeResign = $data['includeResign'];
	$data = array();

	if($includeResign == true){
		/*
		$sql = "SELECT a.emp_lname + ', ' + a.emp_fname + ' ' + a.emp_mid AS emp_name, a.*, b.*, (SELECT branch_name FROM branch WHERE branch_code = a.emp_branch) AS emp_branch_name, (SELECT dept_name FROM department WHERE dept_id = a.emp_dept) AS emp_department FROM comp201 a, emp201 b WHERE a.emp_code = b.emp_code AND (a.emp_lname LIKE '%{$name}%' OR a.emp_code LIKE '%{$name}%')";
		*/
		$sql = "
		SELECT e.post_title, c.company_code, d.comp_name, f.branch_name, g.d_name, h.di_name, a.*, b.* 
			FROM COMP201 a 
			LEFT OUTER JOIN EMP201 b ON a.emp_code = b.emp_code 
			LEFT OUTER JOIN EMPLOYEE_RECORD c ON a.emp_code = c.emp_code
			LEFT OUTER JOIN COMPANY_LIST d ON c.company_code = d.id
			LEFT OUTER JOIN POSITION_LIST e ON c.position = e.id
			LEFT OUTER JOIN BRANCH f ON a.emp_branch = f.branch_code
			LEFT OUTER JOIN DEPARTMENT_LIST g ON c.dept_code = g.id
			LEFT OUTER JOIN DIVISION_LIST h ON c.div_code = h.id
			LEFT OUTER JOIN EMPLOYEE_LIST i ON a.emp_code = i.emp_code
			WHERE (a.emp_lname LIKE '%{$name}%' OR a.emp_code LIKE '%{$name}%')
		";
	}else{
		/*
		$sql = "SELECT a.emp_lname + ', ' + a.emp_fname + ' ' + a.emp_mid AS emp_name, a.*, b.*, (SELECT branch_name FROM branch WHERE branch_code = a.emp_branch) AS emp_branch_name, (SELECT dept_name FROM department WHERE dept_id = a.emp_dept) AS emp_department FROM comp201 a, emp201 b WHERE a.emp_code = b.emp_code AND a.emp_status <> 'Resign' AND (a.emp_lname LIKE '%{$name}%' OR a.emp_code LIKE '%{$name}%')";
		*/
		$sql = "
		SELECT e.post_title, c.company_code, d.comp_name, f.branch_name, g.d_name, h.di_name, a.*, b.* 
			FROM COMP201 a 
			LEFT OUTER JOIN EMP201 b ON a.emp_code = b.emp_code 
			LEFT OUTER JOIN EMPLOYEE_RECORD c ON a.emp_code = c.emp_code
			LEFT OUTER JOIN COMPANY_LIST d ON c.company_code = d.id
			LEFT OUTER JOIN POSITION_LIST e ON c.position = e.id
			LEFT OUTER JOIN BRANCH f ON a.emp_branch = f.branch_code
			LEFT OUTER JOIN DEPARTMENT_LIST g ON c.dept_code = g.id
			LEFT OUTER JOIN DIVISION_LIST h ON c.div_code = h.id
			LEFT OUTER JOIN EMPLOYEE_LIST i ON a.emp_code = i.emp_code
			WHERE (a.emp_status <> 'RESIGNED' and a.emp_status <> 'Resign' and i.emp_status = 'ACT') AND (a.emp_lname LIKE '%{$name}%' OR a.emp_code LIKE '%{$name}%')
		";
	}
	
	try{
		$db = null;
		//$db = connectPayrollDB($datasource);
		$db = getConnection();
		$stmt = $db->prepare($sql . $companyFilter . ' ORDER BY a.emp_lname, a.emp_fname');
		$stmt->execute();
		while($row = $stmt->fetch()){
			if($row['emp_fname'] != ""){
				$row['emp_fname'] = html($row['emp_fname']);
			}
			if($row['emp_lname'] != ""){
				$row['emp_lname'] = html($row['emp_lname']);
			}
			if($row['emp_bday'] != ""){
				$emp_bday = new DateTime($row['emp_bday']);
				$row['emp_bday_month'] = strtoupper(date_format($emp_bday, 'F'));
			}else{
				$row['emp_bday_month'] = "";
			}

			if($row['emp_regularization'] != ""){
				$emp_regularization = new DateTime($row['emp_regularization']);
				$row['emp_regularization_month'] = strtoupper(date_format($emp_regularization, 'F'));
			}else{
				$row['emp_regularization_month'] = "";
			}

			if($row['emp_hdate'] != ""){
				$emp_hdate = new DateTime($row['emp_hdate']);
				$row['emp_hdate_month'] = strtoupper(date_format($emp_hdate, 'F'));
			}else{
				$row['emp_hdate_month'] = "";
			}

			if($row['emp_anniv'] != ""){
				$emp_anniv = new DateTime($row['emp_anniv']);
				$row['emp_anniv_month'] = strtoupper(date_format($emp_anniv, 'F'));
			}else{
				$row['emp_anniv_month'] = "";
			}
			// permanent address, personal address and contact info
			$perm_address = '';
			if($row['emp_perm_house_no'] != ""){
				$perm_address = $perm_address . $row['emp_perm_house_no'] . ' ';
			}
			if($row['emp_perm_bldng_name'] != ""){
				$perm_address = $perm_address . $row['emp_perm_bldng_name'] . ' ';
			}
			if($row['emp_perm_street'] != ""){
				$perm_address = $perm_address . $row['emp_perm_street'] . ' ';
			}
			if($row['emp_perm_subd'] != ""){
				$perm_address = $perm_address . $row['emp_perm_subd'] . ' ';
			}
			if($row['emp_perm_brngy'] != ""){
				$perm_address = $perm_address . $row['emp_perm_brngy'] . ' ';
			}
			if($row['emp_perm_city'] != ""){
				$perm_address = $perm_address . $row['emp_perm_city'] . ' ';
			}
			if($row['emp_perm_prov'] != ""){
				$perm_address = $perm_address . $row['emp_perm_prov'];
			}
			$row['emp_perm_address'] = $perm_address;
			
			// city address
			$city_address = '';
			if($row['emp_city_house_no'] != ""){
				$city_address = $city_address . $row['emp_city_house_no'] . ' ';
			}
			if($row['emp_city_bldng_name'] != ""){
				$city_address = $city_address . $row['emp_city_bldng_name'] . ' ';
			}
			if($row['emp_city_street'] != ""){
				$city_address = $city_address . $row['emp_city_street'] . ' ';
			}
			if($row['emp_city_subd'] != ""){
				$city_address = $city_address . $row['emp_city_subd'] . ' ';
			}
			if($row['emp_city_brngy'] != ""){
				$city_address = $city_address . $row['emp_city_brngy'] . ' ';
			}
			if($row['emp_city_city'] != ""){
				$city_address = $city_address . $row['emp_city_city'] . ' ';
			}
			if($row['emp_city_prov'] != ""){
				$city_address = $city_address . $row['emp_city_prov'];
			}
			$row['emp_city_address'] = $city_address;
			// contact info
			$contact_info = '';
			if($row['e_con_name'] != ""){
				$contact_info = $contact_info . $row['e_con_name'] . ' - ';
			}
			if($row['e_con_num'] != ""){
				$contact_info = $contact_info . $row['e_con_num'] . ' - ';
			}
			if($row['emp_notes'] != ""){
				$contact_info = $contact_info . $row['emp_notes'];
			}
			$row['contact_info'] = $contact_info;
			$data[] = $row;
		}
	}catch(Exception $e){
		$data['message'] = "Someting went wrong. Error: " . $e->getMessage();
		error_log($e->getMessage());
	}
	
	echo json_encode(utf8ize($data));
}


function updateReportTemplate(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$columns = $data['columns'];

	try{
		foreach ($columns as $col) {
			$isSelected = 0;
			if((int)$col->selected){
				$isSelected = 1;
			}
			$sql = "UPDATE report_generator_template SET ordering = ?, selected = ? WHERE id = ?";
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute(array((int)$col->ordering, $isSelected, (int)$col->id));
			$db = null;
		}

		$data['message'] = "Success";
	}catch(PDOException $e){
		$data['message'] = "Someting went wrong. Error: " . $e;
	}

	echo json_encode($data);
}

function getPendingPR(){
	$data = array();
	$sql = "SELECT a.*, b.comp_id, c.comp_name, c.comp_prefix FROM pr_details a, position_list b, Company_list c WHERE a.pr_status = ? AND a.pr_position_id = b.id AND b.comp_id = c.id ORDER BY a.id DESC";
	try{
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array('X'));
		while($row = $stmt->fetch()){
			$row['pr_qty_hired'] = (int)$row['pr_qty_hired'];
			$data[] = $row;
		}
	}catch(PDOException $e){
		$data['message'] = "Error: " . $e;
	}

	echo json_encode($data);
}


function saveApplicantApproval(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$applicant_details = $data['applicant_details'];
	$prID = $data['prID'];
	$datasource = $data['datasource'];
	$poslvl = $data['poslvl'];
	$poslvldesc = $data['poslvldesc'];
	$dateHire = date('Y-m-d', strtotime($data['dateHire']));
	$prDetails = getPRDet($prID);
	
	try{
		if($applicant_details->app_fname != ''){
			$data = array();
			$data['applicant_status'] = updateHiringApplicantRecord($applicant_details);
						
			$sql = "UPDATE app_personal_data SET app_status = ?, group_code = ?, pos_lvl = ?, pos_lvldesc = ?, datasource = ?, pr_position_des = ?, pr_no = ? WHERE id = ?";
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute(array("FA", $applicant_details->group_code, (int)$poslvl, (string)$poslvldesc, $datasource, (string)$prDetails['pr_position_des'], $prID, (int)$applicant_details->id));
			$data['message'] = "success";

				if($poslvl == 1 || $poslvl == 2 || $poslvl == 3 || $poslvl == 4 || $poslvl == 5 || $poslvl == 6 ){
					sendNotifFAEmployeeRNF($applicant_details->app_fname, $applicant_details->app_mi, $applicant_details->app_lname, $poslvldesc, $prDetails['comp_prefix']);
				}
				else if($poslvl == 7 || $poslvl == 8){
					sendNotifFAEmployeeSS($applicant_details->app_fname, $applicant_details->app_mi, $applicant_details->app_lname, $poslvldesc, $prDetails['comp_prefix']);
				}
				else if($poslvl == 9 || $poslvl == 10 || $poslvl == 11){
					sendNotifFAEmployeeMM($applicant_details->app_fname, $applicant_details->app_mi, $applicant_details->app_lname, $poslvldesc, $prDetails['comp_prefix']);
				}	
				else if($poslvl == 12 || $poslvl == 13 || $poslvl == 14 || $poslvl == 15){
					sendNotifFAEmployeeAGM($applicant_details->app_fname, $applicant_details->app_mi, $applicant_details->app_lname, $poslvldesc, $prDetails['comp_prefix']);
				}
			
		}else{
			$data['message'] = "failed";
		}
	}catch(PDOException $e){
		$data['message'] = "Error: " . $e;
	}

	echo json_encode($data);
}



function saveApplicantToEmployeeRecord(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$applicant_details = $data['applicant_details'];
	$prID = $data['prID'];
	// $datasource = $data['datasource'];

	// $poslvl = $data['poslvl'];
	$dateHire = convertDate($data['dateHire']);
	$basicPay = $data['basicPay'];
	$remarks = $data['remarks'];
	$userName = $data['userName'];
	$dateNow = convertDate($data['dateNow']);
	
	// $dateHire = date('Y-m-d', strtotime($data['dateHire']));
	$prDetails = getPRDetSubmit($prID);
	// $pr = $prDetails['pr_position_des'];
	$emp_code = createNewID($applicant_details->app_fname, $applicant_details->app_mi, $applicant_details->app_lname, $prDetails['comp_prefix']);

	try{
		if($emp_code != ''){
			$data = array();
			$data['applicant_status'] = updateHiringApplicantRecord($applicant_details);
			$payroll_status = insertToPayrollEmployeeRecord($applicant_details, $emp_code, $prDetails, $applicant_details->datasource, $applicant_details->pos_lvl, $applicant_details->pos_lvldesc, $dateHire, $basicPay, $remarks, $userName, $dateNow);
			
			$sql = "INSERT INTO Employee_list(sur_name, given_name, mi_name, u_type, emp_email, emp_code, u_code, u_pass, emp_status) VALUES(?,?,?,?,?,?,?,?,?)";
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute(array(
				(string)$applicant_details->app_lname,
				(string)$applicant_details->app_fname,
				(string)$applicant_details->app_mi,
				(string)'user',
				(string)$applicant_details->app_email,
				(string)$emp_code,
				(string)$emp_code,
				(string)$emp_code,
				(string)'ACT'
			));
			$db = null;

			$sql = "INSERT INTO employee_record(emp_code, emp_fname, emp_mi, emp_lname, emp_name, payroll_db, company_code, dept_code, div_code, sect_code, position) 
					VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute(array(
				(string)$emp_code,
				(string)$applicant_details->app_fname,
				(string)$applicant_details->app_mi,
				(string)$applicant_details->app_lname,
				(string)$applicant_details->app_lname . " " . $applicant_details->app_fname . " " . $applicant_details->app_mi,
				(string)$applicant_details->datasource,
				(int)$prDetails['comp_id'],
				(int)$prDetails['pr_dept'],
				(int)$prDetails['pr_div'],
				(int)$prDetails['sect_id'],
				(int)$prDetails['pr_position_id']
			));

			$sql = "UPDATE app_personal_data SET app_status = ? WHERE id = ?";
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute(array("H", (int)$applicant_details->id));

			$data['pr_status'] = updatePRHiring($prID, $applicant_details->applicant_id);
			if(file_exists("../contents/images/applicants/".$applicant_details->applicant_id.".png")){
				copy("../contents/images/applicants/".$applicant_details->applicant_id.".png","../contents/images/employees/".$emp_code.".jpg");
			}
			
			$data['message'] = "success";
			$data['emp_code'] = $emp_code;
			$emp_name = $applicant_details->app_lname . " " . $applicant_details->app_fname . " " . $applicant_details->app_mi;
			sendNotifNewEmployee($emp_code, $emp_name, $prDetails['comp_prefix'], (string)$dateHire, (string)$applicant_details->hired_by);
		}else{
			$data['message'] = "failed";
		}
	}catch(PDOException $e){
		error_log($e);
		$data['message'] = "Error: " . $e;
	}

	echo json_encode($data);
}










function updatePRHiring($prID, $applicant_id){
	$sql = "UPDATE pr_details SET pr_qty_hired = ISNULL(pr_qty_hired, 0 ) + 1, applicant_id = ISNULL(applicant_id, '') + '" . (string)$applicant_id . "' WHERE pr_position_des = ?";
	$db = null;
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array((string)$prID));

	$sql = "SELECT * FROM pr_details WHERE pr_position_des = ?";
	$db = null;
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array((string)$prID));
	$row = $stmt->fetch();
	if((int)$row['pr_qty_hired'] >= (int)$row['pr_num_rqrd']){
		//CLOSE THE PR
		$sql = "UPDATE pr_details SET pr_status = ? WHERE pr_position_des = ?";
		$db = null;
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array("CL", (int)$prID));
		return "PR #: " . $prID . " <br/> Position Title: " . $row['pr_position_des'] . " <br/> PR Qty: " . $row['pr_qty_hired'] . " / " . $row['pr_num_rqrd'] . " <br/> PR Status: CLOSED";
		//return "Personnel Requisition #" . $prID . " has been updated to Closed status";
	}else{
		return "PR #: " . $prID . " <br/> Position Title: " . $row['pr_position_des'] . " <br/> PR Qty: " . $row['pr_qty_hired'] . " / " . $row['pr_num_rqrd'] . " <br/> PR Status: OPEN";
		//return "Required number for this position is " . $row['pr_qty_hired'] . " / " . $row['pr_num_rqrd'];
	}

}

function updateHiringApplicantRecord($applicant){
	$dateToday = date("Y-m-d");
	try{
		if($applicant->app_m_status == "S"){
			$applicant->app_m_status = "SINGLE";
		}else if($applicant->app_m_status == "M"){
			$applicant->app_m_status = "MARRIED";
		}else if($applicant->app_m_status == "P"){
			$applicant->app_m_status = "SEPARATED";
		}else if($applicant->app_m_status == "W"){
			$applicant->app_m_status = "WIDOWED";
		}
		$sql = "UPDATE app_personal_data SET app_lname = ?, app_fname = ?, app_mi = ?, app_email = ?, app_bday = ?, app_bday_place = ?, app_driver_no = ?, app_sss = ?, app_tin = ?, app_pagibig = ?, app_religion = ?, app_nationality = ?, app_m_status = ?, app_gender = ?, app_handphone = ?, app_age = ?, app_philhealth = ?, app_height = ?, app_weight = ?, 

			app_city_house_no = ?, app_city_bldng_name = ?, app_city_street = ?, app_city_subd = ?, app_city_brngy = ?, app_city_city = ?, app_city_prov = ?, app_city_zip = ?,
			app_perm_house_no = ?, app_perm_bldng_name = ?, app_perm_street = ?, app_perm_subd = ?, app_perm_brngy = ?, app_perm_city = ?, app_perm_prov = ?, app_perm_zip = ?,

			app_e_name = ?, app_e_number = ?, app_e_notes = ?, app_e_name2 = ?, app_e_number2 = ?, app_e_notes2 = ?, 

			hired_by = ?, date_hired = ? WHERE applicant_id = ?";
		$db = null;
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array(
			(string)$applicant->app_lname, 
			(string)$applicant->app_fname, 
			(string)$applicant->app_mi, 			
			(string)$applicant->app_email, 
			(string)$applicant->app_bday, 
			(string)$applicant->app_bday_place, 
			(string)$applicant->app_driver_no, 
			(string)$applicant->app_sss, 
			(string)$applicant->app_tin, 
			(string)$applicant->app_pagibig, 
			(string)$applicant->app_religion, 
			(string)$applicant->app_nationality, 
			(string)$applicant->app_m_status, 
			(string)$applicant->app_gender, 
			(string)$applicant->app_handphone, 
			$applicant->app_age,
			(string)$applicant->app_philhealth,
			(string)$applicant->app_height,
			(string)$applicant->app_weight,

			(string)$applicant->app_city_house_no,
			(string)$applicant->app_city_bldng_name,
			(string)$applicant->app_city_street,
			(string)$applicant->app_city_subd,
			(string)$applicant->app_city_brngy,
			(string)$applicant->app_city_city,
			(string)$applicant->app_city_prov,
			(string)$applicant->app_city_zip,

			(string)$applicant->app_perm_house_no,
			(string)$applicant->app_perm_bldng_name,
			(string)$applicant->app_perm_street,
			(string)$applicant->app_perm_subd,
			(string)$applicant->app_perm_brngy,
			(string)$applicant->app_perm_city,
			(string)$applicant->app_perm_prov,
			(string)$applicant->app_perm_zip,

			(string)$applicant->app_e_name,
			(string)$applicant->app_e_number,
			(string)$applicant->app_e_notes,
			(string)$applicant->app_e_name2,
			(string)$applicant->app_e_number2,
			(string)$applicant->app_e_notes2,

			(string)$applicant->hired_by,
			$dateToday,
			(string)$applicant->applicant_id
		));

		foreach ($applicant->family as $fam) {
			$dep = "N";
			if($fam->app_dependent){
				$dep = "Y";
			}
			if($fam->id == 0){
				$sql = "INSERT INTO app_fam_member(app_fam_name, app_fam_age, app_fam_add, app_fam_occupation, app_contact_no, app_relation_to, app_fam_bday, app_dependent, applicant_id) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?)";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array(
					(string)$fam->app_fam_name,
					$fam->app_fam_age,
					(string)$fam->app_fam_add,
					(string)$fam->app_fam_occupation,
					(string)$fam->app_contact_no,
					(string)$fam->app_relation_to,
					(string)$fam->app_fam_bday,
					(string)$dep,
					(string)$fam->applicant_id
				));
			}else{
				$sql = "UPDATE app_fam_member SET app_fam_name = ?, app_fam_age = ?, app_fam_add = ?, app_fam_occupation = ?, app_contact_no = ?, app_relation_to = ?, app_fam_bday = ?, app_dependent = ? WHERE id = ?";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array(
					(string)$fam->app_fam_name,
					$fam->app_fam_age,
					(string)$fam->app_fam_add,
					(string)$fam->app_fam_occupation,
					(string)$fam->app_contact_no,
					(string)$fam->app_relation_to,
					(string)$fam->app_fam_bday,
					(string)$dep,
					(string)$fam->id
				));
			}
		}

		foreach($applicant->educational_background as $educ){
			if($educ->id == 0){
				$sql = "INSERT INTO app_edu_background(app_edu_level, app_edu_name, app_year_started, app_year_ended, app_course, app_grad_year, applicant_id) VALUES(?, ?, ?, ?, ?, ?, ?)";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array(
					(string)$educ->app_edu_level,
					(string)$educ->app_edu_name,
					(string)$educ->app_year_started,
					(string)$educ->app_year_ended,
					(string)$educ->app_course,
					(string)$educ->app_grad_year,
					(string)$educ->applicant_id
				));
			}else{
				$sql = "UPDATE app_edu_background SET app_edu_level = ?, app_edu_name = ?, app_year_started = ?, app_year_ended = ?, app_course = ?, app_grad_year = ? WHERE id = ?";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array(
					(string)$educ->app_edu_level,
					(string)$educ->app_edu_name,
					(string)$educ->app_year_started,
					(string)$educ->app_year_ended,
					(string)$educ->app_course,
					(string)$educ->app_grad_year,
					(string)$educ->id
				));
			}
		}

		foreach($applicant->work_experience as $work){
			if($work->id == 0){
				$sql = "INSERT INTO app_work_exp(app_emp_name, app_last_post, app_employ_f, app_employ_t, app_salary, app_responsibility, applicant_id) VALUES(?, ?, ?, ?, ?, ?, ?)";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array(
					(string)$work->app_emp_name,
					(string)$work->app_last_post,
					(string)$work->app_employ_f,
					(string)$work->app_employ_t,
					(string)$work->app_salary,
					(string)$work->app_responsibility,
					(string)$work->applicant_id
				));
			}else{
				$sql = "UPDATE app_work_exp SET app_emp_name = ?, app_last_post = ?, app_employ_f = ?, app_employ_t = ?, app_salary = ?, app_responsibility = ? WHERE id = ?";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array(
					(string)$work->app_emp_name,
					(string)$work->app_last_post,
					(string)$work->app_employ_f,
					(string)$work->app_employ_t,
					(string)$work->app_salary,
					(string)$work->app_responsibility,
					(string)$work->id
				));
			}
		}


		foreach ($applicant->scholarship as $scholar) {
			if($scholar->id == 0){
				$sql = "INSERT INTO app_awards(app_awards_des, app_year, applicant_id) VALUES(?, ?, ?)";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array(
					(string)$scholar->app_awards_des,
					(string)$scholar->app_year,
					(string)$scholar->applicant_id
				));
			}else{
				$sql = "UPDATE app_awards SET app_awards_des = ?, app_year = ? WHERE id = ?";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array(
					(string)$scholar->app_awards_des,
					(string)$scholar->app_year,
					(string)$scholar->id
				));
			}
		}


		foreach($applicant->license_exam as $license){
			if($license->id == 0){
				$sql = "INSERT INTO app_license_exam(app_exam_des, app_rating, app_exam_date, app_exam_place, applicant_id) VALUES(?, ?, ?, ?, ?)";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array(
					(string)$license->app_exam_des,
					(string)$license->app_rating,
					(string)$license->app_exam_date,
					(string)$license->app_exam_place,
					(string)$license->applicant_id,
				));
			}else{
				$sql = "UPDATE app_license_exam SET app_exam_des = ?, app_rating = ?, app_exam_date = ?, app_exam_place = ? WHERE id = ?";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array(
					(string)$license->app_exam_des,
					(string)$license->app_rating,
					(string)$license->app_exam_date,
					(string)$license->app_exam_place,
					(string)$license->id,
				));
			}
		}

		foreach($applicant->training as $train){
			if($train->id == 0){
				$sql = "INSERT INTO app_training(app_title, app_conducted_by, app_date, app_where, applicant_id) VALUES(?, ?, ?, ?, ?)";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array(
					(string)$train->app_title,
					(string)$train->app_conducted_by,
					(string)$train->app_date,
					(string)$train->app_where,
					(string)$train->applicant_id
				));
			}else{
				$sql ="UPDATE app_training SET app_title = ?, app_conducted_by = ?, app_date = ?, app_where = ? WHERE id = ?";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array(
					(string)$train->app_title,
					(string)$train->app_conducted_by,
					(string)$train->app_date,
					(string)$train->app_where,
					(string)$train->id
				));
			}
		}
		return "Successfuly updated";
	}catch(PDOException $e){
		return "Error: " . $e;
	}
}

function insertToPayrollEmployeeRecord($applicant_details, $emp_code, $prDetails, $datasource, $poslvl, $poslvldesc, $dateHire, $basicPay, $remarks, $userName, $dateNow){

	try{
		// comp201
		$act ="ACTIVE";
		$reg ="REGULAR";
		$yes ="YES";
		$mon ="MONTHLY";
		$dateToday = date("Y-m-d");
		$age = dateDiff($dateToday, convertDate($applicant_details->app_bday), "year");

		$sql = "INSERT INTO comp201(emp_code, emp_lname, emp_fname, emp_mid, emp_suffix, emp_position, position_lvl, emp_hdate, emp_status, emp_type, emp_sssno, emp_pagno, emp_tinno, emp_probi, emp_rtype) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
		$db = null;
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array(
			(string)$emp_code,
			(string)$applicant_details->app_lname,
			(string)$applicant_details->app_fname,
			(string)$applicant_details->app_mi,			
			(string)$applicant_details->app_suffix,
			(string)$prDetails['pr_position_des'],
			(string)$poslvl,
			(string)convertDate($dateHire),
			(string)$act,
			(string)$reg,
			(string)$applicant_details->app_sss,
			(string)$applicant_details->app_pagibig,			
			(string)$applicant_details->app_tin,
			(string)$yes,
			(string)$mon
		));

		// emp201		
		$sql = "INSERT INTO emp201(emp_email, emp_bday, emp_dplace, emp_religion, emp_nationality, emp_marital_status, emp_gender, emp_age, emp_height, emp_weight, emp_philno,
			e_con_name,e_con_num, emp_notes, e_con_name2, e_con_num2, emp_notes2,
			emp_city_house_no, emp_city_bldng_name, emp_city_street, emp_city_subd, emp_city_brngy, emp_city_city, emp_city_prov, emp_city_zip,
			emp_perm_house_no, emp_perm_bldng_name, emp_perm_street, emp_perm_subd, emp_perm_brngy, emp_perm_city, emp_perm_prov, emp_perm_zip,
		 	emp_code) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
		$db = null;
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array(
			(string)$applicant_details->app_email,
			(string)convertDate($applicant_details->app_bday),
			(string)$applicant_details->app_bday_place,
			(string)$applicant_details->app_religion,
			(string)$applicant_details->app_nationality,
			(string)$applicant_details->app_m_status,
			(string)$applicant_details->app_gender,
			(int)$age,
			(string)$applicant_details->app_height,
			(string)$applicant_details->app_weight,
			(string)$applicant_details->app_philhealth,
			(string)$applicant_details->app_e_name,
			(string)$applicant_details->app_e_number,
			(string)$applicant_details->app_e_notes,
			(string)$applicant_details->app_e_name2,
			(string)$applicant_details->app_e_number2,
			(string)$applicant_details->app_e_notes2,

			(string)$applicant_details->app_city_house_no,
			(string)$applicant_details->app_city_bldng_name,
			(string)$applicant_details->app_city_street,
			(string)$applicant_details->app_city_subd,
			(string)$applicant_details->app_city_brngy,
			(string)$applicant_details->app_city_city,
			(string)$applicant_details->app_city_prov,
			(string)$applicant_details->app_city_zip,
			(string)$applicant_details->app_perm_house_no,
			(string)$applicant_details->app_perm_bldng_name,
			(string)$applicant_details->app_perm_street,
			(string)$applicant_details->app_perm_subd,
			(string)$applicant_details->app_perm_brngy,
			(string)$applicant_details->app_perm_city,
			(string)$applicant_details->app_perm_prov,
			(string)$applicant_details->app_perm_zip, 

			(string)$emp_code
		));
		
		// salary hirstory
		$sql = "INSERT INTO emp_salary_history(emp_code, date_effect, basic_pay, remarks, updated_by, updated_dt) VALUES(?, ?, ?, ?, ?, ?)";
		$db = null;
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array(
			(string)$emp_code,
			(string)convertDate($dateHire),
			(string)$basicPay,
			(string)$remarks,
			(string)$userName,
			(string)convertDate($dateNow)
		));

		// work experience
		foreach($applicant_details->work_experience AS $work){
			$sql = "INSERT INTO emp_records(company_name, position, started, ended, emp_code) VALUES(?, ?, ?, ?, ?)";
			$db = null;
			// $db = connectPayrollDB($datasource);
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute(array(
				$work->app_emp_name,
				$work->app_last_post,
				(string)date('Y-m-d', strtotime($work->app_employ_f)),
				(string)date('Y-m-d', strtotime($work->app_employ_t)),
				$emp_code
			));
		}

		// education
		foreach($applicant_details->educational_background AS $educ){
			$sql = "INSERT INTO emp_educ(level, school, dgree_course, year, yrfrom, yrto, emp_code) VALUES(?, ?, ?, ?, ?, ?, ?)";
			$db = null;
			// $db = connectPayrollDB($datasource);
			$db = getConnection();			
			$stmt = $db->prepare($sql);
			$stmt->execute(array(
				$educ->app_edu_level,
				$educ->app_edu_name,
				$educ->app_course,
				$educ->app_grad_year,
				$educ->app_year_started,
				$educ->app_year_ended,				
				$emp_code
			));
		}

		// family
		foreach ($applicant_details->family AS $family) {
			$sql = "INSERT INTO emp_dependents(name_dep, bdate_dep, rel_dep, occ_dep, add_dep, num_dep, emp_code) VALUES(?, ?, ?, ?, ?, ?, ?)";
				$db = null;
				// $db = connectPayrollDB($datasource);
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array(
					(string)$family->app_fam_name,
					(string)date('Y-m-d', strtotime($family->app_fam_bday)),
					(string)$family->app_relation_to,
					(string)$family->app_fam_occupation,					
					(string)$family->app_fam_add,
					(string)$family->app_contact_no,
					(string)$emp_code
				));
		}

		// trainings
		foreach($applicant_details->training AS $train){
			$sql = "INSERT INTO res_training(id_no, train_date, training) VALUES(?, ?, ?)";
			$db = null;
			// $db = connectPayrollDB($datasource);
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute(array(
					(string)$emp_code,
					(string)date('Y-m-d', strtotime($train->app_date)),
					(string)$train->app_title
				));
		}
		
		// PAYROLL DB INSERTION //


		// comp201
		$sql = "INSERT INTO comp201(emp_fname, emp_mid, emp_lname, emp_basic, emp_sssno, emp_tinno, emp_pagno, emp_status, emp_rtype, emp_position, emp_hdate, emp_sss, emp_pagibig, emp_tax, emp_code) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
		$db = null;
		$db = connectPayrollDB($datasource);
		$stmt = $db->prepare($sql);
		$stmt->execute(array(
			(string)$applicant_details->app_fname,
			(string)$applicant_details->app_mi,
			(string)$applicant_details->app_lname,
			(string)$basicPay,
			(string)$applicant_details->app_sss,
			(string)$applicant_details->app_tin,
			(string)$applicant_details->app_pagibig,
			"Probationary",
			"Monthly Rate",
			(string)$prDetails['pr_position_des'],
			(string)$dateHire,
			"Y",
			"Y",
			"Y",
			(string)$emp_code
		));

		// emp201
		$res_add_a = $applicant_details->app_city_house_no +" "+ $applicant_details->app_city_bldng_name +" "+ $applicant_details->app_city_street +" "+ $applicant_details->app_city_subd +" "+ $applicant_details->app_city_brngy +" "+ $applicant_details->app_city_city +" "+ $applicant_details->app_city_prov +" "+ $applicant_details->app_city_zip;
		$city_add_a = $applicant_details->app_perm_house_no +" "+$applicant_details->app_perm_bldng_name +" "+ $applicant_details->app_perm_street +" "+ $applicant_details->app_perm_subd +" "+ $applicant_details->app_perm_brngy +" "+ $applicant_details->app_perm_city +" "+ $applicant_details->app_perm_prov +" "+$applicant_details->app_perm_zip;

		$sql = "INSERT INTO emp201(emp_add, emp_city_add, emp_email, emp_bday, emp_dplace, emp_religion, emp_nationality, emp_marital_status, emp_gender, emp_age, emp_height, emp_weight, emp_philno, e_con_name, e_con_num, emp_notes, emp_code) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
		$db = null;
		$db = connectPayrollDB($datasource);
		$stmt = $db->prepare($sql);
		$stmt->execute(array(
			(string)$res_add_a,
			(string)$city_add_a,
			(string)$applicant_details->app_email,
			(string)convertDate($applicant_details->app_bday),
			(string)$applicant_details->app_bday_place,
			(string)$applicant_details->app_religion,
			(string)$applicant_details->app_nationality,
			(string)$applicant_details->app_m_status,
			(string)$applicant_details->app_gender,
			(int)$age,
			(string)$applicant_details->app_height,
			(string)$applicant_details->app_weight,
			(string)$applicant_details->app_philhealth,
			(string)$applicant_details->app_e_name,
			(string)$applicant_details->app_e_number,
			(string)$applicant_details->app_e_notes,
			(string)$emp_code
		));

		// work experience
		foreach($applicant_details->work_experience AS $work){
			$sql = "INSERT INTO emp_records(company_name, position, started, ended, emp_code) VALUES(?, ?, ?, ?, ?)";
			$db = null;
			$db = connectPayrollDB($datasource);
			$stmt = $db->prepare($sql);
			$stmt->execute(array(
				$work->app_emp_name,
				$work->app_last_post,
				(string)date('Y-m-d', strtotime($work->app_employ_f)),
				(string)date('Y-m-d', strtotime($work->app_employ_t)),
				$emp_code
			));
		}
		// educ
		foreach($applicant_details->educational_background AS $educ){
			$sql = "INSERT INTO emp_educ(level, school, dgree_course, year_graduated, emp_code) VALUES(?, ?, ?, ?, ?)";
			$db = null;
			$db = connectPayrollDB($datasource);
			$stmt = $db->prepare($sql);
			$stmt->execute(array(
				$educ->app_edu_level,
				$educ->app_edu_name,
				$educ->app_course,
				$educ->app_grad_year,
				$emp_code
			));
		}

		// training
		foreach($applicant_details->training AS $train){
			$sql = "INSERT INTO res_training(id_no, train_date, training) VALUES(?, ?, ?)";
			$db = null;
			$db = connectPayrollDB($datasource);
			$stmt = $db->prepare($sql);
			$stmt->execute(array(
					(string)$emp_code,
					(string)date('Y-m-d', strtotime($train->app_date)),
					(string)$train->app_title
				));
		}

		// family
		foreach ($applicant_details->family AS $family) {
			$sql = "INSERT INTO emp_dependents(name_dep, bdate_dep, rel_dep, emp_code) VALUES(?, ?, ?, ?)";
				$db = null;
				// $db = connectPayrollDB($datasource);
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array(
					(string)$family->app_fam_name,
					(string)date('Y-m-d', strtotime($family->app_fam_bday)),
					(string)$family->app_relation_to,
					(string)$emp_code
				));
		}


		return "success";
	}catch(PDOException $e){
		error_log($e);
		return "Error: " . $e;
	}
	
}


function getPRDet($prID){
	$sql = "SELECT a.*, b.comp_id, c.comp_name, c.comp_prefix, b.sect_id FROM pr_details a, position_list b, Company_list c WHERE a.pr_position_id = b.id AND b.comp_id = c.id AND a.id = ?";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array((int)$prID));
	$row = $stmt->fetch();
	$db = null;

	return $row;
}

function getPRDetSubmit($prID){
	$sql = "SELECT TOP 1 a.*, b.comp_id, c.comp_name, c.comp_prefix, b.sect_id FROM pr_details a, position_list b, Company_list c WHERE a.pr_position_id = b.id AND b.comp_id = c.id AND a.pr_position_des = ?";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array((string)$prID));
	$row = $stmt->fetch();
	$db = null;

	return $row;
}

function createNewID($fname, $mname, $lname, $company){
	/*$fname, $mname, $lname, $company*/
	$emp_code = "";
	$table = "emp_aspac";
	$transaction_number = date("YmdHis");
	$year = date("Y");
	if($company == "ASPAC"){
		$sql = "INSERT INTO emp_aspac(emp_code, emp_fname, emp_mname, emp_lname, transaction_number, year) VALUES(?, ?, ?, ?, ?, ?)";
		$table = "emp_aspac";
	}else if($company == "SUPERHAWK"){
		$sql = "INSERT INTO emp_superhawk(emp_code, emp_fname, emp_mname, emp_lname, transaction_number, year) VALUES(?, ?, ?, ?, ?, ?)";
		$table = "emp_superhawk";
	}else if($company == "AWLI"){
		$sql = "INSERT INTO emp_awli(emp_code, emp_fname, emp_mname, emp_lname, transaction_number, year) VALUES(?, ?, ?, ?, ?, ?)";
		$table = "emp_awli";
	}else if($company == "ALKHEMY"){
		$sql = "INSERT INTO emp_alkhemy(emp_code, emp_fname, emp_mname, emp_lname, transaction_number, year) VALUES(?, ?, ?, ?, ?, ?)";
		$table = "emp_alkhemy";
	}
	try{
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array('', $fname, $mname, $lname, $transaction_number, (int)$year));
		$db = null;
		$sql = "SELECT emp_code FROM " . $table . " WHERE transaction_number = ?";
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($transaction_number));
		$row = $stmt->fetch();
		$emp_code = $row['emp_code'];
	}catch(PDOException $e){
		error_log($e);
		$data['message'] = "Error: " . $e;
	}

	return $emp_code;
}

function sendNotifNewEmployee($emp_code, $emp_name, $company, $date_hired, $hired_by){
	$status = true;
	$subject = "HRIS+: New Employee has been saved to Payroll Database";
	$dateToday = date("Y-m-d");
	$emailTo = "payroll@aspacphils.com.ph, payrollasst@aspacphils.com.ph";

	$cc = "hr_manila@aspacphils.com.ph, hr_placement@aspacphils.com.ph, no-reply@aspacphils.com.ph";

	$message = "<html><body>";
	$message .= "<table rules='all' style='border-color: #666;' cellpadding='10'>";
	$message .= "<tr style='background: #eee;'><td colspan='2'><strong>" . $subject . "</strong></td></tr>";
	$message .= "<tr><td><strong>Employee ID:</strong> </td><td>" . $emp_code . "</td></tr>";
	$message .= "<tr><td><strong>Name:</strong> </td><td>" . $emp_name . "</td></tr>";
	$message .= "<tr><td><strong>Company:</strong> </td><td>" . $company . "</td></tr>";
	$message .= "<tr><td><strong>Date Hired:</strong> </td><td>" . $date_hired . "</td></tr>";
	$message .= "<tr><td><strong>Hired by:</strong> </td><td>" . $hired_by . "</td></tr>";
	$message .= "</table>";
	$message .= "</body><br/>This is a system generated email, no need to reply</html>";


	$headers = "From: no-reply@aspacphils.com.ph" . "\r\n";
	$headers .= "Reply-To: ". $emailTo . "\r\n";
	$headers .= "MIME-Version: 1.0\r\n";
	$headers .= "Content-Type: text/html; charset=ISO-8859-1\r\n";
	$headers .= "Cc: ". $cc . "\r\n";

	try{
		mail($emailTo, $subject, $message, $headers);
	}catch(Exception $e) {
		error_log($e->getMessage());
		$status = false;
	}

	return $status;
}


// sendNotifFAEmployee
function sendNotifFAEmployeeRNF($app_fname, $app_mi, $app_lname, $poslvldesc, $company){
	$status = true;
	$subject = "HRIS+: Application of Employee for Salary Approval";
	$dateToday = date("Y-m-d");
	$emailTo = "hr_manila@aspacphils.com.ph, heidi.salido@aspacphils.com.ph";

	$cc = "no-reply@aspacphils.com.ph";

	$message = "<html><body>";
	$message .= "<table rules='all' style='border-color: #666;' cellpadding='10'>";
	$message .= "<tr style='background: #eee;'><td colspan='2'><strong>" . $subject . "</strong></td></tr>";
	$message .= "<tr><td><strong>Applicant Name:</strong> </td><td>" . $app_fname . ' ' . $app_mi . ' ' . $app_fname ."</td></tr>";
	$message .= "<tr><td><strong>Position Level:</strong> </td><td>" . $poslvldesc . "</td></tr>";
	$message .= "<tr><td><strong>Company:</strong> </td><td>" . $company . "</td></tr>";
	$message .= "</table>";
	$message .= "</body><br/>This is a system generated email, no need to reply</html>";


	$headers = "From: no-reply@aspacphils.com.ph" . "\r\n";
	$headers .= "Reply-To: ". $emailTo . "\r\n";
	$headers .= "MIME-Version: 1.0\r\n";
	$headers .= "Content-Type: text/html; charset=ISO-8859-1\r\n";
	$headers .= "Cc: ". $cc . "\r\n";

	try{
		mail($emailTo, $subject, $message, $headers);
	}catch(Exception $e) {
		error_log($e->getMessage());
		$status = false;
	}

	return $status;
}

function sendNotifFAEmployeeSS($app_fname, $app_mi, $app_lname, $poslvldesc, $company){
	$status = true;
	$subject = "HRIS+: Application of Employee for Salary Approval";
	$dateToday = date("Y-m-d");
	$emailTo = "hr_manila@aspacphils.com.ph, elvie.santiago@aspacphils.com.ph";

	$cc = "no-reply@aspacphils.com.ph";

	$message = "<html><body>";
	$message .= "<table rules='all' style='border-color: #666;' cellpadding='10'>";
	$message .= "<tr style='background: #eee;'><td colspan='2'><strong>" . $subject . "</strong></td></tr>";
	$message .= "<tr><td><strong>Applicant Name:</strong> </td><td>" . $app_fname . ' ' . $app_mi . ' ' . $app_fname ."</td></tr>";
	$message .= "<tr><td><strong>Position Level:</strong> </td><td>" . $poslvldesc . "</td></tr>";
	$message .= "<tr><td><strong>Company:</strong> </td><td>" . $company . "</td></tr>";
	$message .= "</table>";
	$message .= "</body><br/>This is a system generated email, no need to reply</html>";


	$headers = "From: no-reply@aspacphils.com.ph" . "\r\n";
	$headers .= "Reply-To: ". $emailTo . "\r\n";
	$headers .= "MIME-Version: 1.0\r\n";
	$headers .= "Content-Type: text/html; charset=ISO-8859-1\r\n";
	$headers .= "Cc: ". $cc . "\r\n";

	try{
		mail($emailTo, $subject, $message, $headers);
	}catch(Exception $e) {
		error_log($e->getMessage());
		$status = false;
	}

	return $status;
}

function sendNotifFAEmployeeMM($app_fname, $app_mi, $app_lname, $poslvldesc, $company){
	$status = true;
	$subject = "HRIS+: Application of Employee for Salary Approval";
	$dateToday = date("Y-m-d");
	$emailTo = "hr_manila@aspacphils.com.ph, eve.ramos@aspacphils.com.ph";

	$cc = "no-reply@aspacphils.com.ph";

	$message = "<html><body>";
	$message .= "<table rules='all' style='border-color: #666;' cellpadding='10'>";
	$message .= "<tr style='background: #eee;'><td colspan='2'><strong>" . $subject . "</strong></td></tr>";
	$message .= "<tr><td><strong>Applicant Name:</strong> </td><td>" . $app_fname . ' ' . $app_mi . ' ' . $app_fname ."</td></tr>";
	$message .= "<tr><td><strong>Position Level:</strong> </td><td>" . $poslvldesc . "</td></tr>";
	$message .= "<tr><td><strong>Company:</strong> </td><td>" . $company . "</td></tr>";
	$message .= "</table>";
	$message .= "</body><br/>This is a system generated email, no need to reply</html>";


	$headers = "From: no-reply@aspacphils.com.ph" . "\r\n";
	$headers .= "Reply-To: ". $emailTo . "\r\n";
	$headers .= "MIME-Version: 1.0\r\n";
	$headers .= "Content-Type: text/html; charset=ISO-8859-1\r\n";
	$headers .= "Cc: ". $cc . "\r\n";

	try{
		mail($emailTo, $subject, $message, $headers);
	}catch(Exception $e) {
		error_log($e->getMessage());
		$status = false;
	}

	return $status;
}

function sendNotifFAEmployeeAGM($app_fname, $app_mi, $app_lname, $poslvldesc, $company){
	$status = true;
	$subject = "HRIS+: Application of Employee for Salary Approval";
	$dateToday = date("Y-m-d");
	$emailTo = "hr_manila@aspacphils.com.ph, vangiecb@aspacphils.com.ph";

	$cc = "no-reply@aspacphils.com.ph";

	$message = "<html><body>";
	$message .= "<table rules='all' style='border-color: #666;' cellpadding='10'>";
	$message .= "<tr style='background: #eee;'><td colspan='2'><strong>" . $subject . "</strong></td></tr>";
	$message .= "<tr><td><strong>Applicant Name:</strong> </td><td>" . $app_fname . ' ' . $app_mi . ' ' . $app_fname ."</td></tr>";
	$message .= "<tr><td><strong>Position Level:</strong> </td><td>" . $poslvldesc . "</td></tr>";
	$message .= "<tr><td><strong>Company:</strong> </td><td>" . $company . "</td></tr>";
	$message .= "</table>";
	$message .= "</body><br/>This is a system generated email, no need to reply</html>";


	$headers = "From: no-reply@aspacphils.com.ph" . "\r\n";
	$headers .= "Reply-To: ". $emailTo . "\r\n";
	$headers .= "MIME-Version: 1.0\r\n";
	$headers .= "Content-Type: text/html; charset=ISO-8859-1\r\n";
	$headers .= "Cc: ". $cc . "\r\n";

	try{
		mail($emailTo, $subject, $message, $headers);
	}catch(Exception $e) {
		error_log($e->getMessage());
		$status = false;
	}

	return $status;
}









function getPayrollDataSource($emp_code){
	$sql = "SELECT TOP 1 payroll_db FROM employee_record WHERE emp_code = ?";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array($emp_code));
	$row = $stmt->fetch();
	return (connectPayrollDB($row['payroll_db']));
}

function getPMESAnnouncements(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$category = $data['category'];

	if($category == "ALL"){
		$sql = "SELECT * FROM pmes_announcements";
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute();
		$row = $stmt->fetchAll();
		$data = $row;
	}else if($category == "TODAY"){
		$sql = "SELECT * FROM pmes_announcements WHERE post_date_from ";
	}
	echo json_encode($data);
}

function getPMESAnnouncementDetails(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$id = $data['id'];
	$data = array();
	try{
		$sql = "SELECT * FROM pmes_announcements WHERE id = ?";
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($id));
		$row = $stmt->fetchAll();
		$data = $row;
	}catch(PDOException $e){
		$data["message"] = "Error: " . $e;
	}
	

	echo json_encode($data);
}

function savePMESAnnouncement(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$dateToday = date("Y-m-d");
	$annDet = $data['annDet'];
	$data = array();
	try{
		if($annDet->id == 0){
			$sql = "INSERT INTO pmes_announcements(date_created, title, description, eval_period_from, eval_period_to, post_date_from, post_date_to, encoded_by, status) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?)";
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute(array(
				$dateToday,
				$annDet->title,
				$annDet->description,
				convertDate($annDet->eval_period_from),
				convertDate($annDet->eval_period_to),
				convertDate($annDet->post_date_from),
				convertDate($annDet->post_date_to),
				$annDet->encoded_by,
				'A'
			));
			$data["message"] = "success";
		}else{
			$sql = "UPDATE pmes_announcements SET title = ?, description = ?, eval_period_from = ?, eval_period_to = ?, post_date_from = ?, post_date_to = ? WHERE id = ?";
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute(array(
				$annDet->title,
				$annDet->description,
				convertDate($annDet->eval_period_from),
				convertDate($annDet->eval_period_to),
				convertDate($annDet->post_date_from),
				convertDate($annDet->post_date_to),
				$annDet->id
			));
			$data["message"] = "success";
		}
	}catch(PDOException $e){
		$data["message"] = "Error: " . $e;
	}
	
	echo json_encode($data);
}

function getApplications(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$searchData = $data["searchData"];
	$appType = $searchData->appType;
	$fdate = convertDate($searchData->fdate);
	$tdate = convertDate($searchData->tdate);
	$isBlocked = $searchData->isBlocked;
	$empName = $searchData->emp_name;
	$data = array();

	$sql = "";

	$blockCol = "";

	$condition = "";

	if($isBlocked == "Y"){
		$condition = "= 'Y'";
	}else{
		$condition = " IS NULL";
	}

	if($appType == "CWS"){
		$sql = "SELECT * FROM cws_header WHERE cws_eff_from BETWEEN '$fdate' AND '$tdate' AND cws_crt_name LIKE '%$empName%' AND cws_status = 'FA' AND cws_block $condition";
	}else if($appType == "LOA"){
		$sql = "SELECT * FROM leave_table WHERE lv_fdate BETWEEN '$fdate' AND '$tdate' AND lv_emp_name LIKE '%$empName%' AND lv_status = 'FA' AND lv_block $condition";
	}else if($appType == "OB"){
		$sql = "SELECT * FROM ob_details WHERE ob_from_date BETWEEN '$fdate' AND '$tdate' AND ob_emp_name LIKE '%$empName%' AND ob_status = 'FA' AND ob_auth_block $condition";
	}else if($appType == "OT"){
		$sql = "SELECT * FROM ot_details WHERE ot_fdate BETWEEN '$fdate' AND '$tdate' AND ot_emp_name LIKE '%$empName%' AND ot_status = 'FA' AND ot_auth_block $condition";
	}else{
		//Actual OT
		$sql = "SELECT * FROM ot_details WHERE ot_fdate BETWEEN '$fdate' AND '$tdate' AND ot_emp_name LIKE '%$empName%' AND ot_status = 'X' AND ot_block $condition";
	}

	try{
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($fdate, $tdate, $isBlocked));
		$data = $stmt->fetchAll();

		while($row = $stmt->fetch()){
			$data[] = $row;
		}

	}catch(PDOException $e){
		
		$data["message"] = "Error: " . $e;
	}


	echo json_encode($data);
}

function uploadDTR(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$dtrLogs = $data["dtrLogs"];
	$data = array();
	try{
		foreach ($dtrLogs as $log) {
			$emp_code = $log->emp_code;
			$empCode = convertID($emp_code);
			$emp_name = $log->emp_name;
			$date = convertDate($log->date);
			$time = convertTime($log->time);
			$mode = $log->mode;
			$identifierCodeForDB = $log->identifierCodeForDB;

			$sqlHRIS = "INSERT INTO dtr_log(dtr_id, dtr_name, dtr_date, dtr_time, dtr_mode, dtr_company) VALUES(?, ?, ?, ?, ?, ?)";
			// hris mew_2015

			$db = getConnection();
			$stmt = $db->prepare($sqlHRIS);	
			$stmt->execute(array(
				(string)$emp_code, 
				strtoupper($emp_name), 
				$date, 
				$time, 
				strtoupper($mode), 
				strtoupper($identifierCodeForDB)
			));

			$db = null;
			$data["hris"] = "uploaded";

			$dtr_mode = substr($mode,0,1);
			$sqlPayroll = "INSERT INTO dtr_data_log(dtr_code, dtr_name, dtr_date, dtr_time, dtr_mode) VALUES(?, ?, ?, ?, ?)";

			if($identifierCodeForDB == "ASPAC-RNF" || $identifierCodeForDB == "CCU-RNF"){
				// payroll new
				$db = getConnectionDTR();
				$stmt = $db->prepare($sqlPayroll);
				$stmt->execute(array(
					(string)$emp_code, 
					strtoupper($emp_name), 
					$date, 
					$time, 
					strtoupper($dtr_mode)
				));
				$db = null;
				$data["payroll new"] = "uploaded";
			}else if($identifierCodeForDB == "SLI-RNF"){
				// payroll apc
				$db = getConnectionDTRSH();
				$stmt = $db->prepare($sqlPayroll);
				$stmt->execute(array(
					(string)$empCode, 
					strtoupper($emp_name), 
					$date, 
					$time, 
					strtoupper($dtr_mode)
				));
				$db = null;
				$data["payroll new"] = "uploaded";
			}else if($identifierCodeForDB == "SLI-HD" || $identifierCodeForDB == "ASPAC-HD" || $identifierCodeForDB == "CCU-HD" || $identifierCodeForDB == "CEBU-HD") {
				// code...
				$db = getConnectionPTest();
				$stmt = $db->prepare($sqlPayroll);
				$stmt->execute(array(
					(string)$emp_code, 
					strtoupper($emp_name), 
					$date, 
					$time, 
					strtoupper($dtr_mode)
				));
				$db = null;
				$data["payroll new"] = "uploaded";
			}
			else if($identifierCodeForDB == "CEBU-RNF"){
				// payroll cebu
				$db = getConnectionPCebu();
				$stmt = $db->prepare($sqlPayroll);
				$stmt->execute(array(
					(string)$emp_code, 
					strtoupper($emp_name), 
					$date, 
					$time, 
					strtoupper($dtr_mode)
				));
				$db = null;
				$data["payroll cebu"] = "uploaded";
			}

		}

		$data["message"] = "Successfuly uploaded to HRIS and Payroll";

	}catch(PDOException $e){
		$data["message"] = "Error: " . $e;
	}


	echo json_encode($data);
}

function uploadCWS(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$cwsLogs = $data["cwsLogs"];
	$data = array();
	try{
		foreach ($cwsLogs as $log) {
			$emp_code = $log->emp_code;
			$date_in = convertDate($log->date_in);
			$time_in = convertTime($log->time_in);
			$date_out = convertDate($log->date_out);
			$time_out = convertTime($log->time_out);
			$day = $log->day;
			$day_type = $log->day_type;

			$sqlPayroll = "INSERT INTO emp_work_sched(emp_code, work_date, time_in, date_out, time_out, day_code, day_type) VALUES(?, ?, ?, ?, ?, ?, ?)";
			// payroll apc
			$db = getConnectionDTRSH();
			$stmt = $db->prepare($sqlPayroll);	
			$stmt->execute(array(
				(string)$emp_code, 
				$date_in, 
				$time_in, 
				$date_out, 
				$time_out, 
				$day,
				strtoupper($day_type)
			));

			$db = null;
			$data["hris"] = "Successfuly uploaded to Payroll";

		}

		$data["message"] = "Successfuly uploaded to Payroll";

	}catch(PDOException $e){
		$data["message"] = "Error: " . $e;
	}

	echo json_encode($data);
}


function getAppCancellation(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$searchData = $data["searchData"];
	$emp_name = $searchData->emp_name;
	$app_type = $searchData->app_type;
	$date_from = convertDate($searchData->date_from);
	$date_to = convertDate($searchData->date_to);
		
	try{

			$data = array();
		if($app_type == 'OT'){

			$sqlOT = "SELECT * FROM ot_details WHERE ot_fdate BETWEEN ? AND ? AND ot_emp_name LIKE '%$emp_name%' ";
			$db = getConnection();
			$stmt = $db->prepare($sqlOT);	
			$stmt->execute(array(
				$date_from,
				$date_to
			));
			while($row = $stmt->fetch()){
				$row["id"] = $row["ot_hdr_id"];
				$row["type"] = "OT";
				$row["emp_code"] = $row["ot_emp_code"];
				$row["emp_name"] = $row["ot_emp_name"];
				$row["status"] = $row["ot_status"];
				$row["date_from"] = $row["ot_fdate"];
				$row["date_to"] = $row["ot_tdate"];
				$row["reason"] = $row["ot_purpose"];
				$data[] = $row;

				}


		}
		else if($app_type == 'OB'){

			$sqlOB = "SELECT * FROM ob_details WHERE ob_from_date BETWEEN ? AND ? AND ob_emp_name LIKE '%$emp_name%' ";
			$db = getConnection();
			$stmt = $db->prepare($sqlOB);	
			$stmt->execute(array(
				$date_from,
				$date_to
			));
			while($row = $stmt->fetch()){
				$row["id"] = $row["ob_hdr_id"];
				$row["type"] = "OB";
				$row["emp_code"] = $row["ob_emp_code"];
				$row["emp_name"] = $row["ob_emp_name"];
				$row["status"] = $row["ob_status"];
				$row["date_from"] = $row["ob_from_date"];
				$row["date_to"] = $row["ob_to_date"];
				$row["reason"] = $row["ob_purpose"];
				$data[] = $row;
			}
		}
		else if($app_type == 'Leave'){

			$sqlOB = "SELECT * FROM leave_table WHERE lv_fdate BETWEEN ? AND ? AND lv_emp_name LIKE '%$emp_name%' ";
			$db = getConnection();
			$stmt = $db->prepare($sqlOB);	
			$stmt->execute(array(
				$date_from,
				$date_to
			));
			while($row = $stmt->fetch()){
				$row["id"] = $row["lv_id"];
				$row["type"] = "Leave";
				$row["emp_code"] = $row["lv_emp_code"];
				$row["emp_name"] = $row["lv_emp_name"];
				$row["status"] = $row["lv_status"];
				$row["leaveType"] = $row["lv_type"];
				$row["date_from"] = $row["lv_fdate"];
				$row["date_to"] = $row["lv_tdate"];
				$row["reason"] = $row["lv_reason"];
				$data[] = $row;
			}
		}
		else if($app_type == 'CWS'){

			$sqlOB = "SELECT * FROM cws_header WHERE cws_eff_from BETWEEN ? AND ? AND cws_crt_name LIKE '%$emp_name%' ";
			$db = getConnection();
			$stmt = $db->prepare($sqlOB);	
			$stmt->execute(array(
				$date_from,
				$date_to
			));
			while($row = $stmt->fetch()){
				$row["id"] = $row["id"];
				$row["type"] = "CWS";
				$row["emp_code"] = $row["cws_crt_id"];
				$row["emp_name"] = $row["cws_crt_name"];
				$row["status"] = $row["cws_status"];
				$row["date_from"] = $row["cws_eff_from"];
				$row["date_to"] = $row["cws_eff_to"];
				$row["reason"] = $row["cws_reason"];
				$data[] = $row;
			}
		}

	}catch(PDOException $e){
		$data["message"] = "Error: " . $e;
	}

	echo json_encode($data);
}

function updateCancllationStatus(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$result = $data["cancellationResult"];
	$data = array();
		
	try{
		//foreach ($cancellationResult as $result){
			$id = $result->id;
			$type = $result->type;
			$emp_code = $result->emp_code;
			$date_from = $result->date_from;
			$sql = "SELECT payroll_db FROM employee_record WHERE emp_code = ?";	
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute(array($emp_code));
			$row = $stmt->fetch();
			$data = array();
			$payroll_db = $row['payroll_db'];

			if($type == 'OT'){
				$sqlPayrollOT= "DELETE FROM overtime_table WHERE emp_code = ? AND ot_date = ?";

				if($payroll_db == 'payroll_apc'){
					$db = getConnectionDTRSH();
				}
				else if($payroll_db == 'payroll_test'){
					$db = getConnectionPTest();
				}
				else if($payroll_db == 'payroll_cebu'){
					$db = getConnectionPCebu();
				}
				else if($payroll_db == 'payroll_new'){
					$db = getConnectionDTR();
				}

				$stmt = $db->prepare($sqlPayrollOT);	
				$stmt->execute(array($emp_code, $date_from));
				$data['payroll_result'] = "Successfully Deleted in Payroll.";
				$db = null;

				$sqlOtHdr = "UPDATE ot_header SET ot_hdr_status = 'CL' WHERE id = ?";
				$sqlOtDtl = "UPDATE ot_details SET ot_status = 'C' WHERE ot_hdr_id = ?";
				$db = getConnection();
				$stmt = $db->prepare($sqlOtHdr);	
				$stmt->execute(array($id));
				$data['ot_header_result'] = "Success OT Header Update";
				$db = null;

				$db = getConnection();
				$stmt = $db->prepare($sqlOtDtl);	
				$stmt->execute(array($id));
				$data['ot_detail_result'] = "Success OT Details Update";
				$db = null;
			}
			else if($type == 'OB'){
				$sqlPayrollOB= "DELETE FROM ob_table WHERE emp_code = ? AND ob_date = ?";

				if($payroll_db == 'payroll_apc'){
					$db = getConnectionDTRSH();
				}
				else if($payroll_db == 'payroll_test'){
					$db = getConnectionPTest();
				}
				else if($payroll_db == 'payroll_cebu'){
					$db = getConnectionPCebu();
				}
				else if($payroll_db == 'payroll_new'){
					$db = getConnectionDTR();
				}

				$stmt = $db->prepare($sqlPayrollOB);	
				$stmt->execute(array($emp_code, $date_from));
				$data['payroll_result'] = "Successfully Deleted in Payroll.";
				$db = null;

				$sqlObHdr = "UPDATE ob_header SET ob_hdr_status = 'CL' WHERE id = ?";
				$sqlObDtl = "UPDATE ob_details SET ob_status = 'C' WHERE ob_hdr_id = ?";

				$db = getConnection();
				$stmt = $db->prepare($sqlObHdr);	
				$stmt->execute(array($id));
				$data['ob_header_result'] = "Success OB Header Update";
				$db = null;

				$db = getConnection();
				$stmt = $db->prepare($sqlObDtl);	
				$stmt->execute(array($id));
				$data['ob_details_result'] = "Success OB Details Update";
				$db = null;
			}
			else if($type == 'CWS'){
				$sqlOffWorkSched = "SELECT * FROM cws_details WHERE cws_header_id = ?";
				$db2 = getConnection();
				$stmt2 = $db2->prepare($sqlOffWorkSched);
				$stmt2->execute(array((int)$id));

				while($row2 = $stmt2->fetch()){
					$cws_date = $row2['cws_date'];

					$sqlPayrollCWS= "DELETE emp_work_sched WHERE emp_code = ? AND work_date  = ?";

					if($payroll_db == 'payroll_apc'){
						$db3 = getConnectionDTRSH();
					}
					else if($payroll_db == 'payroll_test'){
						$db3 = getConnectionPTest();
					}
					else if($payroll_db == 'payroll_cebu'){
						$db3 = getConnectionPCebu();
					}
					else if($payroll_db == 'payroll_new'){
						$db3 = getConnectionDTR();
					}

					$stmt3 = $db3->prepare($sqlPayrollCWS);	
					$stmt3->execute(array($emp_code, $cws_date));
					$data['payroll_result'] = "Successfully Deleted in Payroll.";
					$db3 = null;
				}

				$data['messagePayrollWS'] = "Successfully updated Payroll!";
				$db = null;



				$sqlCwsHdr = "UPDATE cws_header SET cws_status = 'C' WHERE id = ?";

				$db = getConnection();
				$stmt = $db->prepare($sqlCwsHdr);	
				$stmt->execute(array($id));
				$data['message'] = "Success CWS Header Update";
				$db = null;
			}
			else if($type == 'Leave'){
				$sqlPayrollLeave= "DELETE FROM emp_applied_leave WHERE emp_code = ? AND leave_date = ?";

				if($payroll_db == 'payroll_apc'){
					$db = getConnectionDTRSH();
				}
				else if($payroll_db == 'payroll_test'){
					$db = getConnectionPTest();
				}
				else if($payroll_db == 'payroll_cebu'){
					$db = getConnectionPCebu();
				}
				else if($payroll_db == 'payroll_new'){
					$db = getConnectionDTR();
				}

				$stmt = $db->prepare($sqlPayrollLeave);	
				$stmt->execute(array($emp_code, $date_from));
				$data['payroll_result'] = "Successfully Deleted in Payroll.";
				$db = null;

				$sqlLeaveTbl = "UPDATE leave_table SET lv_status = 'C' WHERE lv_id = ?";

				$db = getConnection();
				$stmt = $db->prepare($sqlLeaveTbl);	
				$stmt->execute(array($id));
				$data['leave_header_result'] = "Success Leave Header Update";
				$db = null;
			}

		
			
			

		//}

	}catch(PDOException $e){
		$data["message"] = "Error: " . $e;
	}

	echo json_encode($data);
}

function getEmpDetails(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$code = $data['code'];

	$data = array();

	$sql = "SELECT * FROM employee_record WHERE emp_code = '".$code."'";
	$db = getConnection();
	$stmt = $db->prepare($sql);	
		$stmt->execute();
		
		while($row = $stmt->fetch()){
			$data[] = $row;
		}
	$db = null;
	echo json_encode($data);
}

function getEmpCode(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$emp_code = $data['emp_code'];

	$data = array();

	$sql = "SELECT * FROM employee_record WHERE emp_code = '".$emp_code."'";
	$db = getConnection();
	$stmt = $db->prepare($sql);	
		$stmt->execute();
		
		while($row = $stmt->fetch()){
			$data[] = $row;
		}
	$db = null;
	echo json_encode($data);
}

function saveOB(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$employees = $data['employees'];

	// $cwsLogs = $data["cwsLogs"];
	$data = array();
	try{
		foreach ($employees as $employee) {
			$name = $employee->name;
			$code = $employee->code;
			$datenow =  date("Y-m-d");
			$fdate = convertDate($employee->fdate);
			$ftime = convertTime($employee->ftime);
			$tdate = convertDate($employee->tdate);
			$ttime = convertTime($employee->ttime);
			$destination = $employee->destination;
			$purpose = $employee->purpose;
			$approver = $employee->approver;
			
			$dept_des = $employee->dept_des;
			$dept_code = $employee->dept_code;
			$div_code = $employee->div_code;
			$ob_status = "FA";

			$sqlSaveOBHdr = "INSERT INTO ob_header(ob_crt_id, ob_crt_name, ob_crt_date, dept_code, div_code, ob_hdr_status, ob_department, approver) VALUES(?, ?, ?, ?, ?, ?, ?, ?)";
			
			$db = getConnection();
			$stmt = $db->prepare($sqlSaveOBHdr);	
			$stmt->execute(array(
				strtoupper($code), 
				(string)$name, 
				$datenow, 
				(string)$dept_code, 
				(string)$div_code, 
				(string)$ob_status, 
				(string)$dept_des, 
				(string)$approver
			));

			$db = null;
			$data["hrisOBHdr"] = "Successfuly uploaded to OB Header";

			// $sqlID = "SELECT id FROM ob_header WHERE ob_crt_id = ?";
			$sqlID = "SELECT TOP 1 id FROM ob_header WHERE ob_crt_id = ? order by id desc";
			$db = getConnection();
			$stmt = $db->prepare($sqlID);	
			$stmt->execute(array($code));
			
			while($row = $stmt->fetch()){
				$hdr_id = $row['id'];

				$sqlSaveOBDtl = "INSERT INTO ob_details(ob_emp_code, ob_emp_name, ob_from_date, ob_from_time, ob_to_date, ob_to_time, ob_destination, ob_purpose, ob_status, ob_hdr_id, ob_crt_id) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
			
				$db2 = getConnection();
				$stmt2 = $db2->prepare($sqlSaveOBDtl);	
				$stmt2->execute(array(
					strtoupper($code), 
					(string)$name, 
					$fdate, 
					$ftime, 
					$tdate, 
					$ttime, 
					
					$destination, 
					$purpose, 
					$ob_status, 
					$hdr_id, 
					strtoupper($code)
				));
				$data["hrisOBDtl"] = "Successfuly uploaded to OB Details";	
				$db2 = null;
			}
		}

		$data["message"] = "Successfuly uploaded to HRIS";

	}catch(PDOException $e){
		$data["message"] = "Error: " . $e;
	}

	echo json_encode($data);
}


function saveOT(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$employees = $data['employees'];

	$data = array();
	try{
		foreach ($employees as $employee) {
			$name = $employee->name;
			$code = $employee->code;
			$datenow =  date("Y-m-d");
			$fdate = convertDate($employee->fdate);
			$ftime = convertTime($employee->ftime);
			$tdate = convertDate($employee->tdate);
			$ttime = convertTime($employee->ttime);
			$purpose = $employee->purpose;
			$approver = $employee->approver;
			
			$ot_status = "FA";

			$sqlSaveOTHdr = "INSERT INTO ot_header(ot_crt_id, ot_crt_name, ot_crt_date, ot_hdr_status, approver) VALUES(?, ?, ?, ?, ?)";
			
			$db = getConnection();
			$stmt = $db->prepare($sqlSaveOTHdr);	
			$stmt->execute(array(
				strtoupper($code), 
				(string)$name, 
				$datenow, 
				(string)$ot_status, 
				(string)$approver
			));
			$data["hrisOTHdr"] = "Successfuly uploaded to OT Header";
			$db = null;
			
			// $sqlID = "SELECT id FROM ob_header WHERE ob_crt_id = ?";
			$sqlID = "SELECT TOP 1 id FROM ot_header WHERE ot_crt_id = ? order by id desc";
			$db = getConnection();
			$stmt = $db->prepare($sqlID);	
			$stmt->execute(array($code));
			
			while($row = $stmt->fetch()){
				$hdr_id = $row['id'];

				$sqlSaveOTDtl = "INSERT INTO ot_details(ot_emp_code, ot_emp_name, ot_fdate, ot_ftime, ot_tdate, ot_ttime, ot_purpose, ot_status, ot_hdr_id, ot_crt_id) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
			
				$db2 = getConnection();
				$stmt2 = $db2->prepare($sqlSaveOTDtl);	
				$stmt2->execute(array(
					strtoupper($code), 
					(string)$name, 
					$fdate, 
					$ftime, 
					$tdate, 
					$ttime, 
					
					$purpose, 
					$ot_status, 
					$hdr_id, 
					strtoupper($code)
				));
				$data["hrisOTDtl"] = "Successfuly uploaded to OT Details";	
				$db2 = null;
			}
		}

		$data["message"] = "Successfuly uploaded to HRIS";

	}catch(PDOException $e){
		$data["message"] = "Error: " . $e;
	}

	echo json_encode($data);
}

function saveLeave(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$brkDays = $data['brkDays'];

	$emp_code = $data['emp_code'];
	$emp_name = $data['emp_name'];
	$datenow =  date("Y-m-d");
	$type = $data['type'];
	$noDays = $data['noDays'];
	$vlCategory = $data['vlCategory'];
	$from = convertDate($data['from']);
	$to = convertDate($data['to']);
	$reason = $data['reason'];
	$approver = $data['approver'];
	$approver_id = $data['approver_id'];
	$dept_des = $data['dept_des'];
	$dept_code = $data['dept_code'];
	$div_code = $data['div_code'];
	$pay = 'N';
	$status = 'FA';
	$data = array();

	try{

		$sqlLeaveHdr = "INSERT INTO leave_table(lv_emp_code, lv_emp_name, lv_crt_date, lv_emp_div, lv_type, lv_fdate, lv_tdate, lv_days, lv_reason, lv_pay, lv_status, dept_code, div_code, approver, is_planned) VALUES(?, ?, ?, ?, ?, ?, ?, ? ,?, ?, ?, ?, ?, ?, ?)";
		$db = getConnection();
		$stmt = $db->prepare($sqlLeaveHdr);	
		$stmt->execute(array(
			strtoupper($emp_code), 
			(string)$emp_name, 
			$datenow, 
			(string)$dept_des, 
			(string)$type, 
			$from, 
			$to, 
			$noDays,
			(string)$reason, 
			(string)$pay,
			(string)$status,
			$dept_code,
			$div_code,
			$approver_id, 
			(string)$vlCategory
		));
		
		$data["hrisOTDtl"] = "Successfuly uploaded to Leave Table";	
		$db = null;
	
		$sqlID = "SELECT TOP 1 lv_id FROM leave_table WHERE lv_emp_code = ? order by lv_id desc";
		$db = getConnection();
		$stmt = $db->prepare($sqlID);	
		$stmt->execute(array($emp_code));
		
		while($row = $stmt->fetch()){
			$hdr_id = $row['lv_id'];

			foreach ($brkDays AS $brkDay) {
				$dateHuman = convertDate($brkDay->dateHuman);
				$thisDay = $brkDay->thisDay;
				$dayType = $brkDay->dayType;
				$thisDate = convertDate($brkDay->thisDate);
				$pay = $brkDay->pay;
				$status = 'FA';
			
				$sqlLeaveDTL = "INSERT INTO leave_details(lv_date, lv_day, lv_count, lv_hdr_id, lv_pay, lv_status) VALUES(?, ?, ?, ?, ?, ?)";
			
				$db2 = getConnection();
				$stmt2 = $db2->prepare($sqlLeaveDTL);	
				$stmt2->execute(array(
					$dateHuman, 
					$thisDay, 
					$dayType, 
					$hdr_id, 
					$pay, 
					$status
				));
				$data["hrisLeaveDtl"] = "Successfuly uploaded to Leave Details";	
				$db2 = null;
			}

		}

		$data["message"] = "Successfuly uploaded to HRIS";
	}
	catch(PDOException $e){
		$data["message"] = "Error: " . $e;
	}

	echo json_encode($data);
	
}

function saveCWSIndiv(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$brkDays = $data['brkDays'];

	$emp_code = $data['emp_code'];
	$emp_name = $data['emp_name'];
	$datenow =  date("Y-m-d");
	$from = convertDate($data['from']);
	$to = convertDate($data['to']);
	$reason = $data['reason'];
	$dept_code = $data['dept_code'];
	$div_code = $data['div_code'];
	$approver_id = $data['approver_id'];

	$status = 'FA';
	$data = array();

	try{

		$sqlCWSIndivHdr = "INSERT INTO cws_header(cws_crt_id, cws_crt_name, cws_crt_date, cws_status, dept_code, div_code, cws_eff_from, cws_eff_to, cws_reason, approver) VALUES(?, ?, ?, ?, ?, ?, ?, ? ,?, ?)";
		$db = getConnection();
		$stmt = $db->prepare($sqlCWSIndivHdr);	
		$stmt->execute(array(
			strtoupper($emp_code), 
			(string)$emp_name, 
			$datenow, 
			(string)$status,
			$dept_code,
			$div_code,
			$from, 
			$to, 
			(string)$reason, 
			$approver_id
		));
		
		$data["hrisCWSTble"] = "Successfuly uploaded to CWS Table";	
		$db = null;
	
		$sqlID = "SELECT TOP 1 id FROM cws_header WHERE cws_crt_id = ? order by id desc";
		$db = getConnection();
		$stmt = $db->prepare($sqlID);	
		$stmt->execute(array($emp_code));
		
		while($row = $stmt->fetch()){
			$hdr_id = $row['id'];

			foreach ($brkDays AS $brkDay) {
				$offTimeIn = convertTime($brkDay->offTimeIn);
				$offTimeOut = convertTime($brkDay->offTimeOut);
				$chTimeIn = convertTime($brkDay->chTimeIn);
				$chTimeOut = convertTime($brkDay->chTimeOut);
				$dateHuman = convertDate($brkDay->dateHuman);
				$thisDay = $brkDay->thisDay;
				$thisDate = convertDate($brkDay->thisDate);
				$remarks = $brkDay->remarks;
				
				$sqlLeaveDTL = "INSERT INTO cws_details(cws_off_in, cws_off_out, cws_change_in, cws_change_out, cws_remarks, cws_header_id, cws_day, cws_date) VALUES(?, ?, ?, ?, ?, ?, ?, ?)";
		
				$db2 = getConnection();
				$stmt2 = $db2->prepare($sqlLeaveDTL);	
				$stmt2->execute(array(
					$offTimeIn, 
					$offTimeOut, 
					$chTimeIn, 
					$chTimeOut, 
					$remarks, 
					$hdr_id,
					(string)$thisDay, 
					$thisDate
				));
				// while($row = $stmt->fetch()){

				// }

				$data["hrisCWSDtl"] = "Successfuly uploaded to CWS Details";	
				$db2 = null;
			}

			
		}

		$data["message"] = "Successfuly uploaded to HRIS";
	}
	catch(PDOException $e){
		$data["message"] = "Error: " . $e;
	}

	echo json_encode($data);
	
}

function getLeaveDetails(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$id = $data['id'];
	$data = array();

	try{
		$sql = "SELECT * FROM leave_details WHERE lv_hdr_id = ?";
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array(
			$id
		));
		
		while($row = $stmt->fetch()){
			$data[] = $row;
		}

	}catch(PDOException $e){
		$data["message"] = "Error : " . $e;
	}
	echo json_encode($data);
}

function updDepts(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$employee_record = $data['employee_record'];
	$emp_code = $data['emp_code'];	
		
	try{
		$data = array();
		
		foreach($employee_record as $employee){
			$id = $employee->id;
			// $emp_code = $employee->emp_code;
			$name_dep = $employee->name_dep;
			$rel_dep = $employee->rel_dep;
			$occ_dep = $employee->occ_dep;
			$bdate_dep = convertDate($employee->bdate_dep);
			$add_dep = $employee->add_dep;
			$num_dep = $employee->num_dep;
			$is_dep= 'YES';
			if($id===0){
				$sqlInsert="INSERT INTO emp_dependents(emp_code, name_dep, rel_dep, occ_dep, bdate_dep, add_dep, num_dep, is_dep) VALUES(?, ?, ?, ?, ?, ?, ?, ?)";
				$db3 = getConnection();
				$stmt3 = $db3->prepare($sqlInsert);
				$stmt3->execute(array(
					$emp_code,
					$name_dep,
					$rel_dep,
					$occ_dep,
					$bdate_dep,
					$add_dep,
					$num_dep,
					$is_dep
				));
				$data["message"] = "success";
				$db3 = null;
			}
			else{
				$sqlUpd="UPDATE emp_dependents SET name_dep=?, rel_dep=?, occ_dep=?, bdate_dep=?, add_dep=?, num_dep=?, is_dep=? WHERE emp_code='".$emp_code."' and id='".$id."'";
				$db2 = getConnection();
				$stmt2 = $db2->prepare($sqlUpd);	
				$stmt2->execute(array(
					$name_dep,
					$rel_dep,
					$occ_dep,
					$bdate_dep,
					$add_dep,
					$num_dep,
					$is_dep
				));
				$data["message"] = "success";	
				$db2 = null;
			}
			
		}
		$data["message1"] = "Successfuly uploaded to HRIS";
	}
	catch(PDOException $e){
		$data["message"] = "Error: " . $e;
	}

	echo json_encode($data);
}


function updEduc(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$employee_record = $data['employee_record'];
	$emp_code = $data['emp_code'];	
		
	try{
		$data = array();
		
		foreach($employee_record as $employee){
			$id = $employee->id;
			$level = $employee->level;
			$school = $employee->school;
			$dgree_course = $employee->dgree_course;
			$year = $employee->year;
			$yrfrom = $employee->yrfrom;
			$yrto = $employee->yrto;
			
			if($id===0){
				$sqlInsert="INSERT INTO emp_educ(emp_code, level, school, dgree_course, year, yrfrom, yrto) VALUES(?, ?, ?, ?, ?, ?, ?)";
				$db3 = getConnection();
				$stmt3 = $db3->prepare($sqlInsert);
				$stmt3->execute(array(
					$emp_code,
					$level,
					$school,
					$dgree_course,
					$year,
					$yrfrom,
					$yrto
				));
				$data["message"] = "success";
				$db3 = null;
			}
			else{
				$sqlUpd="UPDATE emp_educ SET level=?, school=?, dgree_course=?, year=?, yrfrom=?, yrto=? WHERE emp_code='".$emp_code."' and id='".$id."'";
				$db2 = getConnection();
				$stmt2 = $db2->prepare($sqlUpd);	
				$stmt2->execute(array(
					$level,
					$school,
					$dgree_course,
					$year,
					$yrfrom,
					$yrto
				));
				$data["message"] = "success";	
				$db2 = null;
			}
			
		}
		$data["message1"] = "Successfuly uploaded to HRIS";
	}
	catch(PDOException $e){
		$data["message"] = "Error: " . $e;
	}

	echo json_encode($data);
}

function updLicense(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$employee_record = $data['employee_record'];
	$emp_code = $data['emp_code'];	
		
	try{
		$data = array();
		
		foreach($employee_record as $employee){
			$id = $employee->id;
			$license_name = $employee->license_name;
			$license_no = $employee->license_no;
			$expiration_date = $employee->expiration_date;
			
			if($id===0){
				$sqlInsert="INSERT INTO emp_license(emp_code, license_name, license_no, expiration_date) VALUES(?, ?, ?, ?)";
				$db3 = getConnection();
				$stmt3 = $db3->prepare($sqlInsert);
				$stmt3->execute(array(
					$emp_code,
					$license_name,
					$license_no,
					convertDate($expiration_date)
				));
				$data["message"] = "success";
				$db3 = null;
			}
			else{
				$sqlUpd="UPDATE emp_license SET license_name=?, license_no=? , expiration_date=? WHERE emp_code='".$emp_code."' and id='".$id."'";
				$db2 = getConnection();
				$stmt2 = $db2->prepare($sqlUpd);	
				$stmt2->execute(array(
					$license_name,
					$license_no,
					convertDate($expiration_date)
				));
				$data["message"] = "success";	
				$db2 = null;
			}
			
		}
		$data["message1"] = "Successfuly uploaded to HRIS";
	}
	catch(PDOException $e){
		$data["message"] = "Error: " . $e;
	}

	echo json_encode($data);
}

function updEmpHistory(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$employee_record = $data['employee_record'];
	$emp_code = $data['emp_code'];	
		
	try{
		$data = array();
		
		foreach($employee_record as $employee){
			$id = $employee->id;
			$company_name = $employee->company_name;
			$position = $employee->position;
			$started = $employee->started;
			$ended = $employee->ended;
			$contact_person = $employee->contact_person;
			$contact_number = $employee->contact_number;
			
			if($id===0){
				$sqlInsert="INSERT INTO emp_records(emp_code, company_name, position, started, ended, contact_person, contact_number) VALUES(?, ?, ?, ?, ?, ?, ?)";
				$db3 = getConnection();
				$stmt3 = $db3->prepare($sqlInsert);
				$stmt3->execute(array(
					$emp_code,
					$company_name,
					$position,
					$started,
					$ended,
					$contact_person,
					$contact_number
				));
				$data["message"] = "success";
				$db3 = null;
			}
			else{
				$sqlUpd="UPDATE emp_records SET company_name=?, position=?, started=?, ended=?, contact_person=?, contact_number=? WHERE emp_code='".$emp_code."' and id='".$id."'";
				$db2 = getConnection();
				$stmt2 = $db2->prepare($sqlUpd);	
				$stmt2->execute(array(
					$company_name,
					$position,
					$started,
					$ended,
					$contact_person,
					$contact_number
				));
				$data["message"] = "success";	
				$db2 = null;
			}
			
		}
		$data["message1"] = "Successfuly uploaded to HRIS";
	}
	catch(PDOException $e){
		$data["message"] = "Error: " . $e;
	}

	echo json_encode($data);
}

function updRwrdComm(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$employee_record = $data['employee_record'];
	$emp_code = $data['emp_code'];	
		
	try{
		$data = array();
		
		foreach($employee_record as $employee){
			$id = $employee->id;
			$date_reward = convertDate($employee->date_reward);
			$rew_achieve = $employee->rew_achieve;
			$reward = $employee->reward;
			
			if($id===0){
				$sqlInsert="INSERT INTO res_reward(id_no, date_reward, rew_achieve, reward) VALUES(?, ?, ?, ?)";
				$db3 = getConnection();
				$stmt3 = $db3->prepare($sqlInsert);
				$stmt3->execute(array(
					$emp_code,
					convertDate($date_reward),
					$rew_achieve,
					$reward
				));
				$data["message"] = "success";
				$db3 = null;
			}
			else{
				$sqlUpd="UPDATE res_reward SET date_reward=?, rew_achieve=?, reward=? WHERE id_no='".$emp_code."' and id='".$id."'";
				$db2 = getConnection();
				$stmt2 = $db2->prepare($sqlUpd);	
				$stmt2->execute(array(
					convertDate($date_reward),
					$rew_achieve,
					$reward
				));
				$data["message"] = "success";	
				$db2 = null;
			}
			
		}
		$data["message1"] = "Successfuly uploaded to HRIS";
	}
	catch(PDOException $e){
		$data["message"] = "Error: " . $e;
	}

	echo json_encode($data);
}

function updPMA(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$employee_record = $data['employee_record'];
	$emp_code = $data['emp_code'];	
		
	try{
		$data = array();
		
		foreach($employee_record as $employee){
			$id = $employee->id;
			$move_date = convertDate($employee->move_date);
			$pma_type = $employee->pma_type;
			$remarks = $employee->remarks;
			
			if($id===0){
				$sqlInsert="INSERT INTO employee_pma(id_no, move_date, pma_type, remarks) VALUES(?, ?, ?, ?)";
				$db3 = getConnection();
				$stmt3 = $db3->prepare($sqlInsert);
				$stmt3->execute(array(
					$emp_code,
					convertDate($move_date),
					$pma_type,
					$remarks
				));
				$data["message"] = "success";
				$db3 = null;
			}
			else{
				$sqlUpd="UPDATE employee_pma SET move_date=?, pma_type=?, remarks=? WHERE id_no='".$emp_code."' and id='".$id."'";
				$db2 = getConnection();
				$stmt2 = $db2->prepare($sqlUpd);	
				$stmt2->execute(array(
					convertDate($move_date),
					$pma_type,
					$remarks
				));
				$data["message"] = "success";	
				$db2 = null;
			}
			
		}
		$data["message1"] = "Successfuly uploaded to HRIS";
	}
	catch(PDOException $e){
		$data["message"] = "Error: " . $e;
	}

	echo json_encode($data);
}

function updPMES(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$employee_record = $data['employee_record'];
	$emp_code = $data['emp_code'];	
		
	try{
		$data = array();
		
		foreach($employee_record as $employee){
			$id = $employee->id;
			$move_date = $employee->move_date;
			$remarks = $employee->remarks;
			
			if($id===0){
				$sqlInsert="INSERT INTO employee_pmes(id_no, move_date, remarks) VALUES(?, ?, ?)";
				$db3 = getConnection();
				$stmt3 = $db3->prepare($sqlInsert);
				$stmt3->execute(array(
					$emp_code,
					convertDate($move_date),
					$remarks
				));
				$data["message"] = "success";
				$db3 = null;
			}
			else{
				$sqlUpd="UPDATE employee_pmes SET move_date=?, remarks=? WHERE id_no='".$emp_code."' and id='".$id."'";
				$db2 = getConnection();
				$stmt2 = $db2->prepare($sqlUpd);	
				$stmt2->execute(array(
					convertDate($move_date),
					$remarks
				));
				$data["message"] = "success";	
				$db2 = null;
			}
			
		}
		$data["message1"] = "Successfuly uploaded to HRIS";
	}
	catch(PDOException $e){
		$data["message"] = "Error: " . $e;
	}

	echo json_encode($data);
}

function updTraining(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$employee_record = $data['employee_record'];
	$emp_code = $data['emp_code'];	
		
	try{
		$data = array();
		
		foreach($employee_record as $employee){
			$id = $employee->id;
			$train_date = $employee->train_date;
			$training = $employee->training;
			
			if($id===0){
				$sqlInsert="INSERT INTO res_training(id_no, train_date, training) VALUES(?, ?, ?)";
				$db3 = getConnection();
				$stmt3 = $db3->prepare($sqlInsert);
				$stmt3->execute(array(
					$emp_code,
					convertDate($train_date),
					$training
				));
				$data["message"] = "success";
				$db3 = null;
			}
			else{
				$sqlUpd="UPDATE res_training SET train_date=?, training=? WHERE id_no='".$emp_code."' and id='".$id."'";
				$db2 = getConnection();
				$stmt2 = $db2->prepare($sqlUpd);	
				$stmt2->execute(array(
					convertDate($train_date),
					$training
				));
				$data["message"] = "success";	
				$db2 = null;
			}
			
		}
		$data["message1"] = "Successfuly uploaded to HRIS";
	}
	catch(PDOException $e){
		$data["message"] = "Error: " . $e;
	}

	echo json_encode($data);
}

function updDiscipAct(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$employee_record = $data['employee_record'];
	$emp_code = $data['emp_code'];	
		
	try{
		$data = array();
		
		foreach($employee_record as $employee){
			$id = $employee->id;
			$date_offense = $employee->date_offense;
			$nat_offense = $employee->nat_offense;
			$penalty = $employee->penalty;
			
			if($id===0){
				$sqlInsert="INSERT INTO res_offense(id_no, date_offense, nat_offense, penalty) VALUES(?, ?, ?, ?)";
				$db3 = getConnection();
				$stmt3 = $db3->prepare($sqlInsert);
				$stmt3->execute(array(
					$emp_code,
					convertDate($date_offense),
					$nat_offense,
					$penalty
				));
				$data["message"] = "success";
				$db3 = null;
			}
			else{
				$sqlUpd="UPDATE res_offense SET date_offense=?, nat_offense=?, penalty=? WHERE id_no='".$emp_code."' and id='".$id."'";
				$db2 = getConnection();
				$stmt2 = $db2->prepare($sqlUpd);	
				$stmt2->execute(array(
					convertDate($date_offense),
					$nat_offense,
					$penalty
				));
				$data["message"] = "success";	
				$db2 = null;
			}
			
		}
		$data["message1"] = "Successfuly uploaded to HRIS";
	}
	catch(PDOException $e){
		$data["message"] = "Error: " . $e;
	}

	echo json_encode($data);
}


function changeEmpSched(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$user = $data['user'];
	$group_code = $user->group_code;
	$data = array();

	try{
		$sql = "SELECT * FROM group_schedule_hdr WHERE group_code = ?";
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array(
			$group_code
		));
		
		while($row = $stmt->fetch()){
			$data[] = $row;
		}

	}catch(PDOException $e){
		$data["message"] = "Error : " . $e;
	}
	echo json_encode($data);
}

function changePos(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$employee_record = $data['employee_record'];
	$level_code = $employee_record->comp201->level_code;
	$data = array();

	try{
		$sql = "SELECT * FROM position_level WHERE level_code = ?";
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array(
			$level_code
		));
		
		while($row = $stmt->fetch()){
			$data[] = $row;
		}

	}catch(PDOException $e){
		$data["message"] = "Error : " . $e;
	}
	echo json_encode($data);
}

function changePoslvl(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$poslvl = $data['poslvl'];
	$data = array();

	try{
		$sql = "SELECT * FROM position_level WHERE level_code = ?";
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array(
			$poslvl
		));
		
		while($row = $stmt->fetch()){
			$data[] = $row;
		}

	}catch(PDOException $e){
		$data["message"] = "Error : " . $e;
	}
	echo json_encode($data);
}

function basicPay(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$sa = $data['sa'];
	$basic_pay = $sa->basic_pay;
	$id = $sa->id;
	$data = array();

	try{
		$sql = "SELECT * FROM emp_salary_history WHERE basic_pay = ? and id = ?";
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array(
			$basic_pay,
			$id
		));
		
		while($row = $stmt->fetch()){
			$data[] = $row;
		}

	}catch(PDOException $e){
		$data["message"] = "Error : " . $e;
	}
	echo json_encode($data);
}

function updWorkSched(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$emp_schedule = $data['emp_schedule'];
	$emp_code = $data['emp_code'];	
	$group_code = $data['group_code'];	
	try{
		$data = array();
		$sql="UPDATE comp201 SET schedule_code = ? WHERE emp_code = ?";
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array(
			(string)$group_code,
			(string)$emp_code
		));
		$data["message"] = "success";
		$db3 = null;
	}
	catch(PDOException $e){
		$data["message"] = "Error: " . $e;
		error_log($e);
	}

	// update schedule now
	updEmpWorkSched($emp_schedule, $emp_code);

	echo json_encode($data);
}


function updEmpWorkSched($emp_schedule, $emp_code){ 

	try{
		$data = array();
		// error_log(json_encode($emp_schedule));
		foreach($emp_schedule as $sched){
			error_log(date(strtotime($sched->dayIn)));
			$id = $sched->id;
			if($id===0){
				$sqlInsert = "INSERT INTO group_schedule_dtl (emp_code, schedule_code, day_code, day_type, day_in, day_out, break_in, break_out, crossover, work_hrday, work_hrweek)
				VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
				$db3 = getConnection();
				$stmt = $db3->prepare($sqlInsert);
				$stmt3->execute(array(
					$emp_code, 
					$sched->schedule_code, 
					$sched->day_code, 
					$sched->day_type, 
					$sched->dayIn, 
					$sched->dayOut, 
					$sched->breakIn, 
					$sched->breakOut, 
					$sched->crossover, 
					$sched->work_hrday, 
					$sched->work_hrweek
				));
				$data["message"] = "success";
				$db3 = null;
			}
			else{
				$sqlUpd="UPDATE group_schedule_dtl 
				SET emp_code = ?, 
				schedule_code  = ?, 
				day_code  = ?, 
				day_type  = ?, 
				day_in  = ?, 
				day_out  = ?, 
				break_in  = ?, 
				break_out  = ?, 
				crossover  = ?, 
				work_hrday  = ?, 
				work_hrweek  = ? 
				WHERE id = ?";
				$db2 = getConnection();
				$stmt2 = $db2->prepare($sqlUpd);	
				$stmt2->execute(array(
					$emp_code, 
					$sched->schedule_code, 
					$sched->day_code, 
					$sched->day_type, 
					$sched->dayIn, 
					$sched->dayOut, 
					$sched->breakIn, 
					$sched->breakOut, 
					$sched->crossover, 
					$sched->work_hrday, 
					$sched->work_hrweek,
					$id
				));
				$data["message"] = "success";	
				$db2 = null;
			}
			
		}
		$data["message1"] = "Successfuly updated";
	}
	catch(PDOException $e){
		$data["message"] = "Error: " . $e;
		error_log($e);
	}

	// echo json_encode($data);
	return;
}



function updSalaryHis(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$employee_record = $data['employee_record'];
	$emp_code = $data['emp_code'];	
		
	try{
		$data = array();
		
		foreach($employee_record as $employee){
			$id = $employee->id;
			$date_effect = convertDate($employee->date_effect);
			$basic_pay = $employee->basic_pay;
			$rpd = $employee->rpd;
			$rph = $employee->rph;
			$totalRpd = $basic_pay/ 26.0833;
			$totalRph = ($basic_pay/ 26.0833)/ 8;
			$remarks = $employee->remarks;
			$updated_by = $employee->updated_by;
			$updated_dt = $employee->updated_dt;
			$currentDate = date('Y-m-d h:i:s');
    		// $currentDate>format('Y-m-d');

    		if($id===0){
				$sqlInsert="INSERT INTO emp_salary_history(emp_code, date_effect, basic_pay, rpd, rph, remarks, updated_by, updated_dt) VALUES(?, ?, ?, ?, ?, ?, ?, ?)";
				$db3 = getConnection();
				$stmt3 = $db3->prepare($sqlInsert);
				$stmt3->execute(array(
					$emp_code,
					convertDate($date_effect),
					$basic_pay,
					$totalRpd,
					$totalRph,
					$remarks,
					$updated_by,
					$currentDate
				));
				$data["message"] = "success";
				$db3 = null;
			}
			else{
				$sqlUpd="UPDATE emp_salary_history SET date_effect=?, basic_pay=?, rpd=?, rph=?, remarks=?, updated_by=? WHERE emp_code='".$emp_code."' and id='".$id."'";
				$db2 = getConnection();
				$stmt2 = $db2->prepare($sqlUpd);	
				$stmt2->execute(array(
					convertDate($date_effect),
					$basic_pay,
					$totalRpd,
					$totalRph,
					$remarks,
					$updated_by
				));
				$data["message"] = "success";	
				$db2 = null;
			}
			
		}
		$data["message1"] = "Successfuly uploaded to HRIS";
	}
	catch(PDOException $e){
		$data["message"] = "Error: " . $e;
	}

	echo json_encode($data);
}

function getHolidayDetails(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$id = $data['id'];
			
	try{
		$data = array();

		$sql1 = "SELECT * FROM holiday_table WHERE id = ?";
		
		$db = getConnection();
		$stmt = $db->prepare($sql1);	
		$stmt->execute(array($id));
		$row = $stmt->fetch();
		$data = $row;
		$db = null;
	
	}catch(PDOException $e){
		$data["message"] = "Error : " . $e;
	}

	echo json_encode(utf8ize($data));
}

function cancelApplicant(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$id = $data['id'];
			
	try{
		$data = array();

		$sql1 = "UPDATE app_personal_data SET app_status='A' WHERE applicant_id=?";
		
		$db = getConnection();
		$stmt = $db->prepare($sql1);	
		$stmt->execute(array($id));
		$data['message'] = "success";
		$db = null;
	
	}catch(PDOException $e){
		$data["message"] = "Error : " . $e;
	}

	echo json_encode(utf8ize($data));
}

function updCalendar(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$id = $data['id'];
	$id2 = $id + 1;
	// $holiday_id = 'HOL'.$id;
	$holiday_date = $data['holiday_date'];
	$holiday_name = $data['holiday_name'];
	$holiday_type = $data['holiday_type'];
	$local = $data['local'];
	$branch = $data['branch'];
	$recurring = $data['recurring'];
	$year = substr($holiday_date, 0, 4);
	$int_value = (int) $year;
	$finalyr = $int_value + 1;
	$otherDate = substr($holiday_date,4,6);
	$recurr_date = $finalyr.$otherDate;

	$sqlHID="SELECT COUNT(holiday_id) AS holiday_id FROM holiday_table WHERE id= ? ";
	$db3 = getConnection();
	$stmt3 = $db3->prepare($sqlHID);
	$stmt3->execute(array($id));
	$row = $stmt3->fetch();
	$holidayID = $row['holiday_id'];
	$data['message'] = "success";
	$db3 = null;

	$sqlID = "SELECT holiday_id FROM holiday_table WHERE id= ? ORDER BY id DESC";
	$db = getConnection();
	$stmt = $db->prepare($sqlID);
	$stmt->execute(array($id));
	$row = $stmt->fetch();
	$holID = $row['holiday_id'];

	try{
		$data = array();
		if($recurring == 'YES' && $holidayID <= 2){
			$sql1 = "UPDATE holiday_table SET holiday_date = ?, holiday_name = ?, holiday_type = ?, local = ?, branch = ?, recurring = ? WHERE holiday_id = ? AND id = ?";
	        $db2 = null;
	        $db2 = getConnection();
	        $stmt2 = $db2->prepare($sql1);
	        $stmt2->execute(array(
	        	convertDate($holiday_date),
	        	(string)$holiday_name,
	        	(string)$holiday_type,
	        	(string)$local,
	        	(string)$branch,
	        	(string)$recurring,
	        	(string)$holID,
	        	$id
	        ));
	        $data['message'] = "success";

	        $sql2 = "UPDATE holiday_table SET holiday_date = ?, holiday_name = ?, holiday_type = ?, local = ?, branch = ?, recurring = ? WHERE holiday_id = ? AND id = ?";
	        $db2 = null;
	        $db2 = getConnection();
	        $stmt2 = $db2->prepare($sql2);
	        $stmt2->execute(array(
	        	convertDate($recurr_date),
	        	(string)$holiday_name,
	        	(string)$holiday_type,
	        	(string)$local,
	        	(string)$branch,
	        	(string)$recurring,
	        	(string)$holID,
	        	$id2
	        ));
	        $data['message'] = "success";

		} else if($recurring == 'YES' && $holidayID <= 1){
			$sql1 = "UPDATE holiday_table SET holiday_date = ?, holiday_name = ?, holiday_type = ?, local = ?, branch = ?, recurring = ? WHERE holiday_id = ? AND id = ?";
	        $db2 = null;
	        $db2 = getConnection();
	        $stmt2 = $db2->prepare($sql1);
	        $stmt2->execute(array(
	        	convertDate($holiday_date),
	        	(string)$holiday_name,
	        	(string)$holiday_type,
	        	(string)$local,
	        	(string)$branch,
	        	(string)$recurring,
	        	(string)$holID,
	        	$id
	        ));
	        $data['message'] = "success";
	       
	        $sql2 = "UPDATE holiday_table SET holiday_date = ?, holiday_name = ?, holiday_type = ?, local = ?, branch = ?, recurring = ? WHERE holiday_id = ? AND id = ?";
	        $db2 = null;
	        $db2 = getConnection();
	        $stmt2 = $db2->prepare($sql2);
	        $stmt2->execute(array(
	        	convertDate($recurr_date),
	        	(string)$holiday_name,
	        	(string)$holiday_type,
	        	(string)$local,
	        	(string)$branch,
	        	(string)$recurring,
	        	(string)$holID,
	        	$id2
	        ));
	        $data['message'] = "success";
		
		} else if($recurring == 'NO' && $holidayID <= 1){
			$sql1 = "UPDATE holiday_table SET holiday_date = ?, holiday_name = ?, holiday_type = ?, local = ?, branch = ?, recurring = ? WHERE holiday_id = ? AND id = ?";
	        $db2 = null;
	        $db2 = getConnection();
	        $stmt2 = $db2->prepare($sql1);
	        $stmt2->execute(array(
	        	convertDate($holiday_date),
	        	(string)$holiday_name,
	        	(string)$holiday_type,
	        	(string)$local,
	        	(string)$branch,
	        	(string)$recurring,
	        	(string)$holID,
	        	$id
	        ));
	        $data['message'] = "success";
		
		} else{ 

			$sql2 = "INSERT INTO holiday_table(holiday_id, holiday_date, holiday_name, holiday_type, local, branch, recurring) VALUES(?, ?, ?, ?, ?, ?, ?)";
	        $db2 = null;
	        $db2 = getConnection();
	        $stmt = $db2->prepare($sql2);
	        $stmt->execute(array(
	        	(string)$holID,
	        	convertDate($recurr_date),
	        	(string)$holiday_name,
	        	(string)$holiday_type,
	        	(string)$local,
	        	(string)$branch,
	        	(string)$recurring
	        ));
	        $data['message'] = "success";
		
		}
		
		
	}
	
	catch(PDOException $e){
		$data["message"] = "Error: " . $e;
	}

	echo json_encode(utf8ize($data));
}

function insertCalendar(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$nid = $data['nid'];
	
	$nholiday_date = $data['nholiday_date'];
	$nholiday_name = $data['nholiday_name'];
	$nholiday_type = $data['nholiday_type'];
	$nlocal = $data['nlocal'];
	$nbranch = $data['nbranch'];
	$nrecurring = $data['nrecurring'];
	$year = substr($nholiday_date, 0, 4);
	$int_value = (int) $year;
	$finalyr = $int_value + 1;
	$otherDate = substr($nholiday_date,4,6);
	$recurr_date = $finalyr.$otherDate;

	$sqlID = "SELECT TOP 1 id FROM holiday_table ORDER BY id DESC";
	$db = getConnection();
	$stmt = $db->prepare($sqlID);
	$stmt->execute();
	$row = $stmt->fetch();
	$id = $row['id'];
	$int_id = (int) $id;
	$finalID = $int_id + 1;
   	$holiday_id = 'HOL'.$finalID;
	try{
		$data = array();
		if($nrecurring === 'YES'){
			$sql1 = "INSERT INTO holiday_table(holiday_id, holiday_date, holiday_name, holiday_type, local, branch, recurring) VALUES(?, ?, ?, ?, ?, ?, ?)";
	        $db2 = null;
	        $db2 = getConnection();
	        $stmt = $db2->prepare($sql1);
	        $stmt->execute(array(
	        	(string)$holiday_id,
	        	convertDate($nholiday_date),
	        	(string)$nholiday_name,
	        	(string)$nholiday_type,
	        	(string)$nlocal,
	        	(string)$nbranch,
	        	(string)$nrecurring
	        ));
	        $data['message'] = "success";

	        $sql2 = "INSERT INTO holiday_table(holiday_id, holiday_date, holiday_name, holiday_type, local, branch, recurring) VALUES(?, ?, ?, ?, ?, ?, ?)";
	        $db2 = null;
	        $db2 = getConnection();
	        $stmt = $db2->prepare($sql2);
	        $stmt->execute(array(
	        	(string)$holiday_id,
	        	convertDate($recurr_date),
	        	(string)$nholiday_name,
	        	(string)$nholiday_type,
	        	(string)$nlocal,
	        	(string)$nbranch,
	        	(string)$nrecurring
	        ));
	        $data['message'] = "success";

	    } else{

	    	$sql1 = "INSERT INTO holiday_table(holiday_id, holiday_date, holiday_name, holiday_type, local, branch, recurring) VALUES(?, ?, ?, ?, ?, ?, ?)";
	        $db2 = null;
	        $db2 = getConnection();
	        $stmt = $db2->prepare($sql1);
	        $stmt->execute(array(
	        	(string)$holiday_id,
	        	convertDate($nholiday_date),
	        	(string)$nholiday_name,
	        	(string)$nholiday_type,
	        	(string)$nlocal,
	        	(string)$nbranch,
	        	(string)$nrecurring
	        ));
	        $data['message'] = "success";

		}
		// if($id === 0){
			
			
		// }
		// else{

		// 	if($recurring == 'YES'){

		// 		$sql1 = "UPDATE holiday_table SET holiday_date = ?, holiday_name = ?, holiday_type = ?, local = ?, branch = ?, recurring = ? WHERE holiday_id = ?";
		//         $db = null;
		//         $db = getConnection();
		//         $stmt = $db->prepare($sql1);
		//         $stmt->execute(array(
		//         	convertDate($holiday_date),
		//         	(string)$holiday_name,
		//         	(string)$holiday_type,
		//         	(string)$local,
		//         	(string)$branch,
		//         	(string)$recurring,
		//         	(string)$holiday_id,
		//         ));
		//         $data['message'] = "success";

		//         $sql2 = "UPDATE holiday_table SET holiday_date = ?, holiday_name = ?, holiday_type = ?, local = ?, branch = ?, recurring = ? WHERE holiday_id = ?";
		//         $db = null;
		//         $db = getConnection();
		//         $stmt = $db->prepare($sql2);
		//         $stmt->execute(array(
		//         	convertDate($recurr_date),
		//         	(string)$holiday_name,
		//         	(string)$holiday_type,
		//         	(string)$local,
		//         	(string)$branch,
		//         	(string)$recurring,
		//         	(string)$holiday_id,
		//         ));
		//         $data['message'] = "success";

		// 	} else{ 

		// 		$sql1 = "UPDATE holiday_table SET holiday_date = ?, holiday_name = ?, holiday_type = ?, local = ?, branch = ?, recurring = ? WHERE holiday_id = ?";
		//         $db = null;
		//         $db = getConnection();
		//         $stmt = $db->prepare($sql1);
		//         $stmt->execute(array(
		//         	convertDate($holiday_date),
		//         	(string)$holiday_name,
		//         	(string)$holiday_type,
		//         	(string)$local,
		//         	(string)$branch,
		//         	(string)$recurring,
		//         	(string)$holiday_id,
		//         ));
		//         $data['message'] = "success";
		// 	}

		// }
		
	}
	
	catch(PDOException $e){
		$data["message"] = "Error: " . $e;
	}

	echo json_encode(utf8ize($data));
	// echo json_encode($holiday_id);
}

function getVLCredits(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	

	$emp_code = $data['emp_code'];

	//$emp_code = '17-029';
	$dateToday = date('Y-m-d');

	$db = null;
	try{
		$datas = array();
		// $emp_code = convertID($emp_code);
		$sql = "SELECT proj_assigned, emp_regularization, emp_hdate FROM comp201 WHERE emp_code = ?";
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($emp_code));
		$row = $stmt->fetch();
		$proj_assigned = $row['proj_assigned'];
		if($row['emp_regularization'] != ''){
			// $e_anniv = $row['emp_anniv'];
			$emp_regularization = strtotime($row['emp_regularization']);
			$anniv = date('Y') . '-' . date('m', $emp_regularization) . '-' . date('d', $emp_regularization);
			
			$annivY = date('Y', $emp_regularization);
			$int_annivY = (int) $annivY;

			$currY = date('Y');
			$int_currY = (int) $currY;
			// $anniv_d = date('Y-m-d', strtotime("-1 year", strtotime($anniv)));
			$annivYint = $int_annivY + 1;

			$totalY = $int_currY - $annivYint;
			$total = $int_currY - $int_annivY;

			if($proj_assigned == 'YES'){
				if($totalY >= 1){
					$sql = "UPDATE comp201 SET prev_vl = 5, prev_sl = 5 WHERE emp_code = ?";
					$db = getConnection();
					$stmt = $db->prepare($sql);
					$stmt->execute(array($emp_code));

					$data['message'] = 'success';
					$db = null;
				} else{
					$sql = "UPDATE comp201 SET prev_vl = 0, prev_sl = 0 WHERE emp_code = ?";
					$db = getConnection();
					$stmt = $db->prepare($sql);
					$stmt->execute(array($emp_code));

					$data['message'] = 'success';
					$db = null;
				}
			}
			else{
				if($int_annivY >= 2010 && $int_annivY <= 2018){
					if($totalY <= 2){
						$sql = "UPDATE comp201 SET prev_vl = 10, prev_sl = 10 WHERE emp_code = ?";
						$db = getConnection();
						$stmt = $db->prepare($sql);
						$stmt->execute(array($emp_code));

						$data['message'] = 'success';
						$db = null;
					} else if($totalY == 4 || $totalY == 3){
						$sql = "UPDATE comp201 SET prev_vl = 13, prev_sl = 13 WHERE emp_code = ?";
						$db = getConnection();
						$stmt = $db->prepare($sql);
						$stmt->execute(array($emp_code));

						$data['message'] = 'success';
						$db = null;
					} else if($totalY >= 5 ){
						$sql = "UPDATE comp201 SET prev_vl = 15, prev_sl = 15 WHERE emp_code = ?";
						$db = getConnection();
						$stmt = $db->prepare($sql);
						$stmt->execute(array($emp_code));

						$data['message'] = 'success';
						$db = null;
					} else{
						$sql = "UPDATE comp201 SET prev_vl = 0, prev_sl = 0 WHERE emp_code = ?";
						$db = getConnection();
						$stmt = $db->prepare($sql);
						$stmt->execute(array($emp_code));

						$data['message'] = 'success';
						$db = null;
					}
				} else if($int_annivY >= 1970 && $int_annivY <= 2009) {
					if($total <= 2){
						$sql = "UPDATE comp201 SET prev_vl = 10, prev_sl = 10 WHERE emp_code = ?";
						$db = getConnection();
						$stmt = $db->prepare($sql);
						$stmt->execute(array($emp_code));

						$data['message'] = 'success';
						$db = null;
					} else if($total >= 3 && $total <= 4){
						$sql = "UPDATE comp201 SET prev_vl = 13, prev_sl = 13 WHERE emp_code = ?";
						$db = getConnection();
						$stmt = $db->prepare($sql);
						$stmt->execute(array($emp_code));

						$data['message'] = 'success';
						$db = null;
					} else if($total >= 5 && $total <= 15){
						$sql = "UPDATE comp201 SET prev_vl = 15, prev_sl = 15 WHERE emp_code = ?";
						$db = getConnection();
						$stmt = $db->prepare($sql);
						$stmt->execute(array($emp_code));

						$data['message'] = 'success';
						$db = null;
					} else if($total == 16){
						$sql = "UPDATE comp201 SET prev_vl = 16, prev_sl = 15 WHERE emp_code = ?";
						$db = getConnection();
						$stmt = $db->prepare($sql);
						$stmt->execute(array($emp_code));

						$data['message'] = 'success';
						$db = null;
					} else if($total == 17){
						$sql = "UPDATE comp201 SET prev_vl = 17, prev_sl = 15 WHERE emp_code = ?";
						$db = getConnection();
						$stmt = $db->prepare($sql);
						$stmt->execute(array($emp_code));

						$data['message'] = 'success';
						$db = null;
					} else if($total == 18){
						$sql = "UPDATE comp201 SET prev_vl = 18, prev_sl = 15 WHERE emp_code = ?";
						$db = getConnection();
						$stmt = $db->prepare($sql);
						$stmt->execute(array($emp_code));

						$data['message'] = 'success';
						$db = null;
					} else if($total == 19){
						$sql = "UPDATE comp201 SET prev_vl = 19, prev_sl = 15 WHERE emp_code = ?";
						$db = getConnection();
						$stmt = $db->prepare($sql);
						$stmt->execute(array($emp_code));

						$data['message'] = 'success';
						$db = null;
					} else if($total >= 20){
						$sql = "UPDATE comp201 SET prev_vl = 20, prev_sl = 15 WHERE emp_code = ?";
						$db = getConnection();
						$stmt = $db->prepare($sql);
						$stmt->execute(array($emp_code));

						$data['message'] = 'success';
						$db = null;
					} else{
						$sql = "UPDATE comp201 SET prev_vl = 0, prev_sl = 0 WHERE emp_code = ?";
						$db = getConnection();
						$stmt = $db->prepare($sql);
						$stmt->execute(array($emp_code));

						$data['message'] = 'success';
						$db = null;
					}
				} else if($int_annivY >= 2019){
					if($totalY <= 2){
						$sql = "UPDATE comp201 SET prev_vl = 5, prev_sl = 5 WHERE emp_code = ?";
						$db = getConnection();
						$stmt = $db->prepare($sql);
						$stmt->execute(array($emp_code));

						$data['message'] = 'success';
						$db = null;
					} else if($totalY >= 3 && $totalY <= 4){
						$sql = "UPDATE comp201 SET prev_vl = 7, prev_sl = 7 WHERE emp_code = ?";
						$db = getConnection();
						$stmt = $db->prepare($sql);
						$stmt->execute(array($emp_code));

						$data['message'] = 'success';
						$db = null;
					} else if($totalY >= 5 && $totalY <= 6){
						$sql = "UPDATE comp201 SET prev_vl = 9, prev_sl = 9 WHERE emp_code = ?";
						$db = getConnection();
						$stmt = $db->prepare($sql);
						$stmt->execute(array($emp_code));

						$data['message'] = 'success';
						$db = null;
					} else if($totalY >= 7){
						$sql = "UPDATE comp201 SET prev_vl = 10, prev_sl = 10 WHERE emp_code = ?";
						$db = getConnection();
						$stmt = $db->prepare($sql);
						$stmt->execute(array($emp_code));

						$data['message'] = 'success';
						$db = null;
					} else{
						$sql = "UPDATE comp201 SET prev_vl = 0, prev_sl = 0 WHERE emp_code = ?";
						$db = getConnection();
						$stmt = $db->prepare($sql);
						$stmt->execute(array($emp_code));

						$data['message'] = 'success';
						$db = null;
					}
				}
			}
		
		} else{
		}
	}
		
	catch(PDOException $e){
		$data["message"] = "Error: " . $e;
	}
	echo json_encode(utf8ize($data));
}

function getSchedDetails(){
	$data = array();
	$sql = "SELECT DISTINCT a.group_code, b.group_description FROM group_schedule_hdr a, group_schedule b WHERE a.group_code = b.group_code ORDER BY a.group_code ASC";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute();
	while($row = $stmt->fetch()){
			$data[] = $row;
		}
	echo json_encode(utf8ize($data));
}

function getCalendar(){
	$data = array();
	$sql = "SELECT * from holiday_table ORDER BY holiday_date DESC";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute();
	while($row = $stmt->fetch()){
			$data[] = $row;
		}

	echo json_encode(utf8ize($data));
}
function getAllPositionsLvl(){
	$data = array();
	$sql = "SELECT id, level_des, level_code FROM position_level";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute();
	while($row = $stmt->fetch()){
		$data[] = $row;
	}
	echo json_encode(utf8ize($data));

	// $data = array();
	// $positions = array();
	// $sql = "SELECT id, level_des, level_code FROM position_level";
	// $db = getConnection();
	// $stmt = $db->prepare($sql);
	// $stmt->execute();
	// while($row = $stmt->fetch()){
	// 	$sql2 = "SELECT * FROM position_list WHERE comp_id = ?";
	// 	$db2 = null;
	// 	$db2 = getConnection();
	// 	$stmt2 = $db2->prepare($sql2);
	// 	$stmt2->execute(array($row['id']));
	// 	while($row2 = $stmt2->fetch()){
	// 		$positions[] = $row2;
	// 	}
	// 	$data[] = array(
	// 		'id'=> $row['id'], 
	// 		'comp_name'=> $row['comp_name'], 
	// 		'comp_prefix'=> $row['comp_prefix'], 
	// 		'positions' => $positions
	// 	);
	// 	$positions = array();
	// }
	// echo json_encode(utf8ize($data));
}



?>