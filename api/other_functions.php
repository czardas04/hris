<?php

function utf8ize($d) {
    if (is_array($d)) {
        foreach ($d as $k => $v) {
            $d[$k] = utf8ize($v);
        }
    } else if (is_string($d)) {
    	return utf8_encode($d);
    }
    return $d;
}

function applicationBlock($emp_code, $userName, $names, $appType){

	date_default_timezone_set('Asia/Kuala_Lumpur');
	if($appType == "cws"){
		$subject = "HRIS+ CWS: Your CWS Submission was Blocked! " . date('Y-m-d H:i:s');
		$message = "<html>
						<body>
							<div>
								<h4><strong>HRIS+ CWS: Your CWS submission was blocked!</strong></h4>
								" . $names . " <br/>
								The CWS approval by <strong>" . $userName . " </strong> for the above item/s has exceeded one (1) working day and submission has been blocked. To unblock the submission, send a request memo to your Department Head with an explanation why the approval of the above CWS exceeded 1 working day. 
								<br/><br/></br/>
								<i>This is an automatically generated email. No need to reply.</i>
							</div>
						</body>
					</html>";
	}else if($appType == "ob"){
		$subject = "HRIS+ OB: Your OB Submission was Blocked! " . date('Y-m-d H:i:s');
		$message = "<html>
						<body>
							<div>
								<h4><strong>HRIS+ OB: Your OB submission was blocked!</strong></h4>
								" . $names . " <br/>
								The OB approval by <strong>" . $userName . " </strong> for the above item/s has exceeded one (1) working day and submission has been blocked. To unblock the submission, send a request memo to your Department Head with an explanation why the approval of the above OB exceeded 1 working day. 
								<br/><br/></br/>
								<i>This is an automatically generated email. No need to reply.</i>
							</div>
						</body>
					</html>";
	}else if($appType == "ot"){
		$subject = "HRIS+ OT: Your OT Authorization was Blocked! " . date('Y-m-d H:i:s');
		$message = "<html>
						<body>
							<div>
								<h4><strong>HRIS+ OT Authorization has been blocked!</strong></h4>
								" . $names . " <br/>
								The OT authorization by <strong>" . $userName . " </strong> for the above item/s has exceeded one (1) working day and submission has been blocked. To unblock the submission, send a request memo to your Department Head with an explanation why the approval of the above OT exceeded 1 working day. 
								<br/><br/></br/>
								<i>This is an automatically generated email. No need to reply.</i>
							</div>
						</body>
					</html>";
	}else if($appType == "VL"){
		//PLANNED
		$subject = "HRIS+ LOA: Your LOA Submission was Blocked! " . date('Y-m-d H:i:s');
		$message = "<html>
						<body>
							<div>
								<h4><strong>HRIS+ LOA: Your LOA submission was blocked!</strong></h4>
								" . $names . " <br/>
								The LOA approval/submission by <strong>" . $userName . " </strong> for the above item/s has not been performed before the first day of vacation and submission has been blocked. To unblock the submission, send a request memo to your Department Head with an explanation why the approval of the above LOA was not performed before the first day of the vacation applied for. 
								<br/><br/></br/>
								<i>This is an automatically generated email. No need to reply.</i>
							</div>
						</body>
					</html>";
	}else if($appType == "VLU"){
		//UNPLANNED
		$subject = "HRIS+ LOA: Your LOA Submission was Blocked! " . date('Y-m-d H:i:s');
		$message = "<html>
						<body>
							<div>
								<h4><strong>HRIS+ LOA: Your LOA submission was blocked!</strong></h4>
								" . $names . " <br/>
								The LOA approval/submission by <strong>" . $userName . " </strong> for the above item/s has not been performed within 2 days from the last day of the unplanned vacation leave. Hence, its submission has been blocked. To unblock the submission, send a request memo to your Department Head with an explanation why the approval of the above unplanned vacation leave was not performed within 2 days from the last day of the unplanned vacation leave applied for.
								<br/><br/></br/>
								<i>This is an automatically generated email. No need to reply.</i>
							</div>
						</body>
					</html>";
	}
	else if($appType == "PAT"){
		$subject = "HRIS+ LOA: Your LOA Submission was Blocked! " . date('Y-m-d H:i:s');
		$message = "<html>
						<body>
							<div>
								<h4><strong>HRIS+ LOA: Your LOA submission was blocked!</strong></h4>
								" . $names . " <br/>
								The LOA approval/submission by <strong>" . $userName . " </strong> for the above item/s has not been performed within 2 working days from the date of application of paternity leave. Hence, its submission has been blocked. To unblock the submission, send a request memo to your Department Head with an explanation why the approval of the above LOA was not performed within 2 working days from the first day of the paternity leave applied for.
								<br/><br/></br/>
								<i>This is an automatically generated email. No need to reply.</i>
							</div>
						</body>
					</html>";
	}else if($appType == "MAT"){
		$subject = "HRIS+ LOA: Your LOA Submission was Blocked! " . date('Y-m-d H:i:s');
		$message = "<html>
						<body>
							<div>
								<h4><strong>HRIS+ LOA: Your LOA submission was blocked!</strong></h4>
								" . $names . " <br/>
								The LOA approval/submission by <strong>" . $userName . " </strong> for the above item/s has not been performed 7 working days before the first day of leave and submission has been blocked. To unblock the submission, send a request memo to your Department Head with an explanation why the approval of the above LOA was not performed 7 working days before the first day of the vacation applied for.
								<br/><br/></br/>
								<i>This is an automatically generated email. No need to reply.</i>
							</div>
						</body>
					</html>";
	}else{
		$subject = "HRIS+ LOA: Your LOA Submission was Blocked! " . date('Y-m-d H:i:s');
		$message = "<html>
						<body>
							<div>
								<h4><strong>HRIS+ LOA: Your LOA submission was blocked!</strong></h4>
								" . $names . " <br/>
								The LOA approval/submission by <strong>" . $userName . " </strong> for the above item/s has exceeded two (2) working days and submission has been blocked. To unblock the submission, send a request memo to your Department Head with an explanation why the approval of the above LOA exceeded 2 working days. 
								<br/><br/></br/>
								<i>This is an automatically generated email. No need to reply.</i>
							</div>
						</body>
					</html>";
	}
	
	if(BlockingNotification($subject, $message, $emp_code) == "success"){
		return true;
	}else{
		return false;
	}
}

function BlockingNotification($subject, $message, $emp_code){

	$response = "";
	try{
		date_default_timezone_set('Asia/Kuala_Lumpur');
		$dateToday = date('Y-m-d');
		$time = date("H:i:s");
		
		$bcc = "no-reply@aspacphils.com.ph";
		$hr = getHREmail();
		$deptHead = getHeadsEmail($emp_code);
		$cc = $hr . "," . $deptHead . ", payroll@aspacphils.com.ph";

		$emailTo = getMyEmail($emp_code);
		
		$headers = "From: no-reply@aspacphils.com.ph" . "\r\n";
		$headers .= "Reply-To: ". $emailTo . "\r\n";
		$headers .= "MIME-Version: 1.0\r\n";
		$headers .= "Content-Type: text/html; charset=ISO-8859-1\r\n";
		$headers .= "Cc: ". $cc . "\r\n";
		$headers .= "Bcc: ". $bcc . "\r\n";

		if(mail($emailTo, $subject, $message, $headers)){
			$response = "success";
		}else{
			$response = "failed";
		}
		
	}catch(PDOException $e){
		$response = "Error ->" . $e;
	}

	return $response;
}

function appliedLeaves($selected, $sql){
	$dateToday = date('Y-m-d');
	$datas = array();
	$db = connectPayrollDB($selected);
	$stmt = $db->prepare($sql);
	$stmt->execute();
	while($row = $stmt->fetch()){
		if($row['emp_anniv']){
			$emp_anniv = strtotime($row['emp_anniv']);
		}else{
			$emp_anniv = strtotime($row['emp_hdate']);
		}
		
		$anniv = date('Y') . '-' . date('m', $emp_anniv) . '-' . date('d', $emp_anniv);

		if(strtotime($anniv) > strtotime($dateToday)){
			$anniv = date('Y-m-d', strtotime("-1 year", strtotime($anniv)));
		}

		$sql2 = "SELECT * FROM emp_applied_leave WHERE emp_code = ? AND leave_date >= ?";
		$db2 = null;
		$db2 = connectPayrollDB($selected);
		$stmt2 = $db2->prepare($sql2);
		$stmt2->execute(array($row['emp_code'], $anniv));
		$s = 0; $v = 0; $a = 0; $p = 0; $m = 0; $m = 0; $e = 0; $b = 0;
		
		while($row2 = $stmt2->fetch()){
			if($row2['leave_type'] == 'S'){
				$s = (float)$s + (float)$row2['leave_day_no'];
			}else if($row2['leave_type'] == 'V'){
				$v = (float)$v + (float)$row2['leave_day_no'];
			}else if($row2['leave_type'] == 'A'){
				$a = (float)$a + (float)$row2['leave_day_no'];
			}else if($row2['leave_type'] == 'P'){
				$p = (float)$p + (float)$row2['leave_day_no'];
			}else if($row2['leave_type'] == 'M'){
				$m = (float)$m + (float)$row2['leave_day_no'];
			}else if($row2['leave_type'] == 'E'){
				$e = (float)$e + (float)$row2['leave_day_no'];
			}else if($row2['leave_type'] == 'B'){
				$b = (float)$b + (float)$row2['leave_day_no'];
			}else if($row2['leave_type'] == 'O'){
				$s = (float)$s + (float)$row2['leave_day_no'];
			}
		}
		$emp_name = utf8ize($row['emp_lname']) . ', ' . utf8ize($row['emp_fname']);
		$datas[] = array(
			'emp_code'=> $row['emp_code'], 
			'emp_name'=> $emp_name, 
			'emp_hdate'=> $row['emp_hdate'],
			'emp_regularization'=> $row['emp_regularization'],
			'emp_anniv'=> $anniv, 
			's'=> $s,
			'v'=> $v,
			'a'=> $a,
			'p'=> $p,
			'm'=> $m,
			'e'=> $e,
			'b'=> $b
		);
	}
	return $datas;
}

function idntfyPayroll($emp_code){
	$sql = "SELECT payroll_db FROM employee_record WHERE emp_code = '" . $emp_code . "'";
	$db = getConnection();
	$stmt = $db->query($sql);
	$row = $stmt->fetch();

	/*if($row['payroll_db'] == ''){
		if(substr($emp_code, 0, 1) == "S"){
			return "payroll_apc";
		}else if(substr($empID, 0, 1) == "A"){
			return "payroll_awli";
		}
	}else{
		return $row['payroll_db'];
	}*/
	return $row['payroll_db'];
}

function hrisToPayrollID($hris_id){
	$payroll_id = $hris_id;
	if($hris_id == 'S04-035' || $hris_id == 'S00-039' || $hris_id == 'A97-079' || $hris_id == 'S86-008' || $hris_id == 'A08-172'){
		$payroll_id = oldID($hris_id);
	}else{
		$payroll_id = convertID($hris_id);
	}
	return $payroll_id;
}

function convertID($emp_code){
	$sql = "SELECT payroll_db FROM employee_record WHERE emp_code = ?";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$row = $stmt->execute(array($emp_code));
	$row = $stmt->fetch();
	$payroll_db = $row['payroll_db'];
	$payroll_code = $emp_code;

	if(strlen($emp_code) == 7 && $payroll_db != 'payroll_test'){
		$payroll_code = substr($payroll_code, 1);
	}

	return $payroll_code;
}

function oldID($emp_code){
	$sql = "SELECT emp_code FROM comp201 WHERE emp_barcode = ? AND emp_status <> ?";
	$db = getPayrollDataSource($emp_code);
	$stmt = $db->prepare($sql);
	$row = $stmt->execute(array($emp_code, "Resign"));
	$row = $stmt->fetch();

	if($row){
		return $row['emp_code'];
	}else{
		return $emp_code;
	}
}

function getCompanyName($emp_code){
	$data = array();
	$sql = "SELECT a.comp_name, a.id FROM Company_list a, employee_record b WHERE a.id = b.company_code AND b.emp_code = ?";
	$db = null;
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$row = $stmt->execute(array($emp_code));
	if($row = $stmt->fetch()){
		$data['comp_name'] = $row['comp_name'];
	}else{
		$data['comp_name'] = "";
	}

	$sql = "SELECT c.given_name + ' ' + c.sur_name AS emp_name FROM position_list a, employee_record b, Employee_list c WHERE a.comp_id = ? AND a.ch = ? AND a.id = b.position AND b.emp_code = c.emp_code";
	$db = null;
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$row = $stmt->execute(array($row['id'], 'Y'));
	if($row = $stmt->fetch()){
		$data['emp_pres'] = $row['emp_name'];
	}else{
		$data['emp_pres'] = "";
	}

	return $data;
}

function getIP(){
	/*$client  = @$_SERVER['HTTP_CLIENT_IP'];
    $forward = @$_SERVER['HTTP_X_FORWARDED_FOR'];
    $remote  = $_SERVER['REMOTE_ADDR'];

    if(filter_var($client, FILTER_VALIDATE_IP))
    {
        $ip = $client;
    }
    elseif(filter_var($forward, FILTER_VALIDATE_IP))
    {
        $ip = $forward;
    }
    else
    {
        $ip = $remote;
    }*/
    $ip = file_get_contents('https://api.ipify.org');

	echo json_encode($ip);
}

function getDateTime(){
	date_default_timezone_set('Asia/Kuala_Lumpur');
	$data = array('date' => date('Y-m-d'), 'time' => date('H:i:s', time()), 'intTime' => time());
	echo json_encode($data);
}

function convertDate($date){
	return date('Y-m-d', strtotime($date));
}

function dateDiff($date1, $date2, $category){
	$diff = abs(strtotime($date2) - strtotime($date1));
	$data = 0;
	if($category == "year"){
		$data = floor($diff / (365*60*60*24));
	}else if($category == "month"){
		$data = floor(($diff - $years * 365*60*60*24) / (30*60*60*24));
	}else{
		$data = floor(($diff - $years * 365*60*60*24 - $months*30*60*60*24) / (60*60*24));
	}

    return $data;
}


function getEmpForEvaluation(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$emp_code = $data['emp_code'];
	$myEmployees = mySubordinate($emp_code);
	$databases = payrollDataSources();
	$fourMonthsAgo = date('Y-m-d', strtotime('-4 months'));
	try{
		$data = array();
		foreach ($myEmployees as $emp) {

			$sql = "SELECT emp_code, emp_lname, emp_fname, emp_mid, emp_hdate, emp_status, emp_position FROM comp201 
			WHERE emp_probi = 'YES' AND emp_code = '".$emp['emp_code']."' AND emp_status = 'ACTIVE' and ( emp_rdate = '1900-01-01' or emp_rdate is null) and (emp_hdate <= '".$fourMonthsAgo."') ";
			/*
			$sql = "SELECT emp_code, emp_lname, emp_fname, emp_mid, emp_hdate, emp_status, emp_position FROM comp201 WHERE emp_probi = 'YES' AND emp_code = '".$emp['emp_code']."' AND DATEDIFF(month, emp_hdate, GETDATE()) >= 4";
			*/
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute();
			$rows = array();
			$rows = $stmt->fetchAll();
			
			foreach ($rows as $row) {
				$sql2 = "SELECT COUNT(*) AS exist FROM notification_table WHERE emp_code = ? AND attention_to = ?";
				$db2 = getConnection();
				$stmt2 = $db2->prepare($sql2);
				$stmt2->execute(array($emp['emp_code'], $emp_code));
				$row2 = $stmt2->fetch();
				if((int)$row2['exist'] == 0){
					$message = ucwords(strtolower($row['emp_fname'])) . " " . ucfirst(strtolower($row['emp_lname'])) . " is due for evaluation as Probationary " . ucwords(strtolower($row['emp_position'])) . " from hiring date " . $row['emp_hdate'];
					$sql3 = "INSERT INTO notification_table(message, type, emp_code, attention_to, flag) VALUES(?, ?, ?, ?, ?)";
					$db3 = getConnection();
					$stmt3 = $db3->prepare($sql3);
					$stmt3->execute(array(
						(string)$message,
						(string)"EVALUATION",
						(string)$emp['emp_code'],
						(string)$emp_code,
						(string)'N'
					));
				}
			}
			if(!sizeof($rows)){
				$sql4 = "UPDATE notification_table SET flag = 'Y' WHERE emp_code = '".$emp['emp_code']."'";
				$db4 = getConnection();
				$stmt4 = $db4->prepare($sql4);
				$stmt4->execute();
			}
		}

		$sql = "SELECT * FROM notification_table WHERE attention_to = ? AND flag = ?";
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($emp_code, 'N'));
		$data = $stmt->fetchAll();

	}catch(PDOException $e){
		$data["message"] = "Error " . $e;
	}

	echo json_encode($data);
}

function getMyNotif(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$emp_code = $data['emp_code'];

	$data = array();
	try{
		$sql = "SELECT * FROM notification_table WHERE attention_to = ?";
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($emp_code));
		$data = $stmt->fetchAll();
	}catch(PDOException $e){
		$data["message"] = "Error " . $e;
	}

	echo json_encode($data);
}

function getPRApprover(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$positionLevel = $data['positionLevel'];
	$emp_code = $data['userID'];
	
	$dept_id = $data['dept_id'];
	$div_id = $data['div_id'];
	$sec_id = $data['sec_id'];
	$comp_id = $data['comp_id'];

	$data = array();
	try{
		if($positionLevel == "sh"){
				// $sql = "SELECT re_id, re_direct FROM employee_record WHERE emp_code = '".$emp_code."'";
				// $db = null;
				// $db = getConnection();
				// $stmt = $db->prepare($sql);
				// $stmt->execute();
				// $row = $stmt->fetchAll();
				
				// $data = array(
				// 	"approver_id" => $row[0]["re_id"],
				// 	"approver_name" => $row[0]["re_direct"]
				// );

				$sql = "SELECT *
						FROM division_head 
						WHERE div_id = '". $div_id."' 
						AND dept_id ='". $dept_id."'
						AND comp_id ='". $comp_id."'  ";

						
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute();
				$row = $stmt->fetchAll();
				
				$data = array(
					"approver_id" => isset($row[0]["div_head_id"]) ? $row[0]["div_head_id"] : "0",
					"approver_name" => isset($row[0]["div_head"]) ? $row[0]["div_head"] : "",
					"approver_id_alt" => isset($row[0]["div_head_id_alt"]) ? $row[0]["div_head_id_alt"] : "0",
					"approver_name_alt" => isset($row[0]["div_head_alt"]) ? $row[0]["div_head_alt"] : "",
					"both_approver" => isset($row[0]["both_approver"]) ? $row[0]["both_approver"] : "0",
					 
				);
		}
		else if($positionLevel == "dvh"){
			/*
			$sql = "SELECT TOP 1 *, (SELECT emp_fname + ' ' + emp_lname FROM employee_record WHERE emp_code = oic_code) AS emp_name FROM division_list where (di_name LIKE '%HUMAN RESOURCES%' OR di_name LIKE '%ORGANIZATIONAL DEVELOPMENT%') AND oic_code IS NOT NULL";
			*/
			// $sql = "SELECT re_id, re_direct FROM employee_record WHERE emp_code = '".$emp_code."'";
			// $db = null;
			// $db = getConnection();
			// $stmt = $db->prepare($sql);
			// $stmt->execute(array($emp_code));
			// $row = $stmt->fetchAll();
			// $data = array(
			// 	"approver_id" => $row[0]["re_id"],
			// 	"approver_name" => $row[0]["re_direct"]
			// );
			/*
			$data = array(
				"approver_id" => $row[0]["oic_code"],
				"approver_name" => $row[0]["emp_name"]
			);
			*/

			$sql = "SELECT *
			FROM department_head 
			WHERE dept_id = '". $dept_id."' 
			AND comp_id ='". $comp_id."' ";

			
			$db = null;
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute();
			$row = $stmt->fetchAll();
			
			$data = array(
				"approver_id" => isset($row[0]["dept_head_id"]) ? $row[0]["dept_head_id"] : "0",
				"approver_name" => isset($row[0]["dept_head"]) ? $row[0]["dept_head"] : "",
				"approver_id_alt" => isset($row[0]["dept_head_id_alt"]) ? $row[0]["dept_head_id_alt"] : "0",
				"approver_name_alt" => isset($row[0]["dept_head_alt"]) ? $row[0]["dept_head_alt"] : "",
				"both_approver" => isset($row[0]["both_approver"]) ? $row[0]["both_approver"] : "0",
			);


		} else {
			// $sql = "SELECT TOP 1 *, (SELECT emp_fname + ' ' + emp_lname FROM employee_record WHERE emp_code = oic_code) AS emp_name FROM division_list where (di_name LIKE '%HUMAN RESOURCES%' OR di_name LIKE '%ORGANIZATIONAL DEVELOPMENT%') AND oic_code IS NOT NULL";
			// $db = null;
			// $db = getConnection();
			// $stmt = $db->prepare($sql);
			// $stmt->execute(array($emp_code));
			// $row = $stmt->fetchAll();
			// $data = array(
			// 	"approver_id" => $row[0]["oic_code"],
			// 	"approver_name" => $row[0]["emp_name"]
			// );
			$sql = "SELECT *
						FROM division_head 
						WHERE div_id = '64' 
						AND dept_id ='22' 
						AND comp_id ='". $comp_id."'";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute();
				$row = $stmt->fetchAll();
				
				$data = array(
					"approver_id" => isset($row[0]["div_head_id"]) ? $row[0]["div_head_id"] : "0",
					"approver_name" => isset($row[0]["div_head"]) ? $row[0]["div_head"] : "",
					"approver_id_alt" => isset($row[0]["div_head_id_alt"]) ? $row[0]["div_head_id_alt"] : "0",
					"approver_name_alt" => isset($row[0]["div_head_alt"]) ? $row[0]["div_head_alt"] : "",
					"both_approver" => isset($row[0]["both_approver"]) ? $row[0]["both_approver"] : "0",
				);
				
		}
		
	}catch(PDOException $e){
		$data["message"] = "Error " . $e;
	}

	echo json_encode($data);
}

// function getPRApprover(){
// 	$app = Slim::getInstance();   
// 	$app->response()->header("Content-Type", "application/json");
// 	$post = json_decode($app->request()->getBody());
// 	$data = get_object_vars($post);

// 	$positionLevel = $data['positionLevel'];
// 	$emp_code = $data['userID'];

// 	$data = array();
// 	try{
// 		if($positionLevel == "sh"){
// 				$sql = "SELECT re_id, re_direct FROM employee_record WHERE emp_code = '".$emp_code."'";
// 				$db = null;
// 				$db = getConnection();
// 				$stmt = $db->prepare($sql);
// 				$stmt->execute();
// 				$row = $stmt->fetchAll();
				
// 				$data = array(
// 					"approver_id" => $row[0]["re_id"],
// 					"approver_name" => $row[0]["re_direct"]
// 				);
// 		}
// 		elseif($positionLevel == "dvh"){
// 			/*
// 			$sql = "SELECT TOP 1 *, (SELECT emp_fname + ' ' + emp_lname FROM employee_record WHERE emp_code = oic_code) AS emp_name FROM division_list where (di_name LIKE '%HUMAN RESOURCES%' OR di_name LIKE '%ORGANIZATIONAL DEVELOPMENT%') AND oic_code IS NOT NULL";
// 			*/
// 			$sql = "SELECT re_id, re_direct FROM employee_record WHERE emp_code = '".$emp_code."'";
// 			$db = null;
// 			$db = getConnection();
// 			$stmt = $db->prepare($sql);
// 			$stmt->execute(array($emp_code));
// 			$row = $stmt->fetchAll();
// 			$data = array(
// 				"approver_id" => $row[0]["re_id"],
// 				"approver_name" => $row[0]["re_direct"]
// 			);
// 			/*
// 			$data = array(
// 				"approver_id" => $row[0]["oic_code"],
// 				"approver_name" => $row[0]["emp_name"]
// 			);
// 			*/
// 		} else {
// 			$sql = "SELECT TOP 1 *, (SELECT emp_fname + ' ' + emp_lname FROM employee_record WHERE emp_code = oic_code) AS emp_name FROM division_list where (di_name LIKE '%HUMAN RESOURCES%' OR di_name LIKE '%ORGANIZATIONAL DEVELOPMENT%') AND oic_code IS NOT NULL";
// 			$db = null;
// 			$db = getConnection();
// 			$stmt = $db->prepare($sql);
// 			$stmt->execute(array($emp_code));
// 			$row = $stmt->fetchAll();
// 			$data = array(
// 				"approver_id" => $row[0]["oic_code"],
// 				"approver_name" => $row[0]["emp_name"]
// 			);
// 		}
		
// 	}catch(PDOException $e){
// 		$data["message"] = "Error " . $e;
// 	}

// 	echo json_encode($data);
// }

function getHRHead(){
	$sql = "SELECT TOP 1 *, (SELECT emp_fname + ' ' + emp_lname FROM employee_record WHERE emp_code = oic_code) AS emp_name FROM division_list where (di_name LIKE '%HUMAN RESOURCES%' OR di_name LIKE '%ORGANIZATIONAL DEVELOPMENT%') AND oic_code IS NOT NULL";
	
	$db = null;
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute();
	$row = $stmt->fetchAll();
	
	return $row[0]["oic_code"];
}

function getPosDesc($posID){
	$sql = "SELECT Post_title FROM position_list WHERE id = ?";
	
	$db = null;
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array((int)$posID));
	$row = $stmt->fetchAll();
	
	return $row[0]["Post_title"];
}

function addActivity(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$emp_code = $data["emp_code"];
	date_default_timezone_set('Asia/Kuala_Lumpur');
	$dateToday = date('Y-m-d H:i:s');
	$activity = $data["activity"];
	$remarks = $data["remarks"];

	$sql = "INSERT INTO activity_logs(emp_code, date_time, activity, remarks) VALUES(?, ?, ?, ?)";
	$db = null;
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array(
		$emp_code,
		$dateToday,
		$activity,
		$remarks
	));

}

function AddLogs($empCode, $activity, $remarks ){
	date_default_timezone_set('Asia/Kuala_Lumpur');
	$dateToday = date('Y-m-d H:i:s');
	$sql = "INSERT INTO activity_logs(emp_code, date_time, activity, remarks) VALUES(?, ?, ?, ?)";
	$db = null;
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array(
		$empCode,
		$dateToday,
		$activity,
		$remarks
	));
}

/*function convertDate($date){
	$val = "";
	if(date('Y-m-d', strtotime($date)) != '1970-01-01'){
		$val = date('Y-m-d', strtotime($date));
	}else{
		$val = "";
	}
	return $val;
}
*/
function convertTime($date){
	return date('H:i:s', strtotime($date));
}

function convertDateTime($date){
	return date('Y-m-d H:i:s', strtotime($date));
}







// function _getLeaveCredits($_empCode, $dateAsOf){
//         $emp_code = $_empCode;
//         $asOfDate = strtotime($dateAsOf);
   
//         $db = null;
//         try{
//             $datas = array();
   
//             $sql = "SELECT proj_assigned, emp_regularization, emp_hdate, emp_anniv FROM comp201 WHERE emp_code = ?";
//             $db = getConnection();
//             $stmt = null;
//             $stmt = $db->prepare($sql);
//             $stmt->execute(array($emp_code));
//             $row = $stmt->fetch();
//             $proj_assigned = $row['proj_assigned'];
//             $data['isProject'] = $proj_assigned;
//             $data['hiring_date'] = date('Y-m-d',strtotime($row['emp_hdate']));
//             $data['regularization_date'] = null;
//             if (is_null($row['emp_anniv']) || $row['emp_anniv'] == '' ) {
//                 $data['anniversary_date'] = date('Y-m-d',strtotime($row['emp_hdate']));
//             } else {
//                 $data['anniversary_date'] = date('Y-m-d',strtotime($row['emp_anniv']));
//             }
//             $emp_anniv = strtotime($data['anniversary_date']);
   
//             if($row['emp_regularization'] != '' && $row['emp_hdate'] != ''){
//                 // $e_anniv = $row['emp_anniv'];
//                 $emp_regularization = strtotime($row['emp_regularization']);
//                 $emp_hdate = strtotime($row['emp_hdate']);

//                 $data['regularization_date'] = date('Y-m-d',$emp_regularization);
//                 $annivDate = date('Y') . '-' . date('m', $emp_anniv) . '-' . date('d', $emp_anniv);
//                 $yearToUse = date('Y');
//                 if(strtotime($annivDate) > strtotime($dateAsOf)){
//                     $yearToUse = (int)$yearToUse - 1;
//                     $annivDate = $yearToUse . '-' . date('m', $emp_anniv) . '-' . date('d', $emp_anniv);
//                 }

//                 // $annivY = date('Y', $emp_regularization);
//                 // $int_annivY = (int) $annivY;

//                 $annivY = date('Y', $emp_hdate);
//                 $int_annivY = (int) $annivY;
   
//                 $annivM = date('m', $emp_regularization);
//                 $int_annivM = (int) $annivM;
   
//                 $currY = date('Y', $asOfDate);
//                 $int_currY = (int) $currY;
   
//                 $annivYint = $int_annivY + 1;
//                 $totalY = $int_currY - $annivYint;
//                 //$total = $int_currY - $int_annivY;
//                 $reg_date = new DateTime($row['emp_regularization']);
//                 $asof_date = new DateTime($dateAsOf);

// 				$diff = abs(strtotime($dateAsOf) - strtotime($row['emp_regularization']));
// 				$total = floor($diff / (365*60*60*24));

// 				/*

//                 $diff = $asof_date->diff($reg_date);
//                 $total = $diff->y;
//                 */

//                 $data['total_yrs'] = $total;
//                 if($proj_assigned == 'YES'){
//                     if($total >= 1){
//                         $data['vl_credit'] = 5;
//                         $data['sl_credit'] = 5;
//                     } else{
//                         $data['vl_credit'] = 0;
//                         $data['sl_credit'] = 0;
//                     }
//                 }
//                 else{
//                     if($int_annivY < 2004 || ( $int_annivY == 2004 && $int_annivM < 6) ){
//                         $addvl = $total - 15;
//                         if ($total >= 20) {
//                             $addvl = 5;
//                         } else {
//                             if ($addvl < 0) $addvl = 0;
//                         }
//                         $data['vl_credit'] = 15 + $addvl;
//                         $data['sl_credit'] = 15;
//                     } else if ( ($int_annivY == 2004 && $int_annivM >= 6 ) || ( $int_annivY <= 2018)) {
//                         if ($total >= 1 && $total <= 2) {
//                             $data['vl_credit'] = 10;
//                             $data['sl_credit'] = 10;
//                         } else if ($total >= 3 && $total <= 4) {
//                             $data['vl_credit'] = 13;
//                             $data['sl_credit'] = 13;
//                         } else if ($total >= 5 && $total <= 15) {
//                             $data['vl_credit'] = 15;
//                             $data['sl_credit'] = 15;
//                         } else if ($total >= 16 && $total <= 20) {
//                             $data['vl_credit'] = $total;
//                             $data['sl_credit'] = 15;
//                         } else if ($total >= 20) {
//                             $data['vl_credit'] = 20;
//                             $data['sl_credit'] = 15;
//                         } else {
//                             $data['vl_credit'] = 0;
//                             $data['sl_credit'] = 0;
//                         }
//                     } else if($int_annivY >= 2019){
//                         if ($total >= 1 && $total <= 2) {
//                             $data['vl_credit'] = 5;
//                             $data['sl_credit'] = 5;
//                         } else if ($total >= 3 && $total <= 6) {
//                             $data['vl_credit'] = $total + 3;
//                             $data['sl_credit'] = $total + 3;
//                         } else if ($total >= 7 ) {
//                             $data['vl_credit'] = 10;
//                             $data['sl_credit'] = 10;
//                         } else {
//                             $data['vl_credit'] = 0;
//                             $data['sl_credit'] = 0;
//                         }
//                     }
//                 }
//                 # get outstanding
//                 // $sqlvl = "SELECT
//                 // ISNULL(sum(iif(lv_type = 'VL' or lv_type = 'EL', b.lv_count, 0)), 0) as vl_count,
//                 // ISNULL(sum(iif(lv_type = 'SL', b.lv_count, 0)),0) as sl_count
//                 // FROM [dbo].[leave_table] a left outer join [dbo].[leave_details] b On a.lv_id = b.lv_hdr_id
//                 // WHERE a.lv_emp_code = '".$emp_code."' and ( lv_date > '".$annivDate."' and lv_date < '".date('Y-m-d',$asOfDate)."' ) and b.lv_status = 'X'";

//                 $sqlvl = "SELECT
//                             b.*, a.lv_type, a.approved_date_time, ROW_NUMBER() OVER(PARTITION BY b.lv_date ORDER BY a.approved_date_time DESC) AS row
//                         FROM leave_table a left outer join leave_details b On a.lv_id = b.lv_hdr_id
//                         WHERE a.lv_emp_code = '".$emp_code."' and lv_date > '".$annivDate."' and lv_date < '".date('Y-m-d',$asOfDate)."' and a.lv_status = 'X' AND b.lv_status = 'X'";

//                 $stmtVl = null;
//                 $db2 = getConnection();
//                 $stmtVl = $db2->prepare($sqlvl);
//                 // $stmtVl->execute(array($emp_code, $annivDate, date('Y-m-d',$asOfDate)));
//                 $stmtVl->execute();
//                 //$rowVl = $stmtVl->fetch();
//                 $rowVl = array();
//                 $rowVl['vl_count'] = 0;
//                 $rowVl['sl_count'] = 0;

//                 while($row2 = $stmtVl->fetch()){
//                     if((int)$row2['row'] == 1){
//                         if($row2['lv_type'] == "EL" || $row2['lv_type'] == "VL"){
//                             $rowVl['vl_count'] += floatval($row2['lv_count']);
//                         }
//                         else if($row2['lv_type'] == "SL"){
//                             $rowVl['sl_count'] += floatval($row2['lv_count']);
//                         }
//                     }
//                 }
//                 if ($rowVl['vl_count'] > 0) {
//                     $vlBalance = floatval($data['vl_credit']) - floatval($rowVl['vl_count']);
//                     if ($vlBalance > 0) {
//                         $data['vl_balance'] = $vlBalance;
//                     } else {
//                         $data['vl_balance'] = 0;
//                     }
//                 } else {
//                     $data['vl_balance'] = $data['vl_credit'];
//                 }

//                 if ($rowVl['sl_count'] > 0) {
//                     $slBalance = floatval($data['sl_credit']) - floatval($rowVl['sl_count']);
//                     if ($slBalance > 0) {
//                         $data['sl_balance'] = $slBalance;
//                     } else {
//                         $data['sl_balance'] = 0;
//                     }
//                 } else {
//                     $data['sl_balance'] = $data['sl_credit'];
//                 }
           
//             } else{
//                 $data['vl_credit'] = 0;
//                 $data['sl_credit'] = 0;
//                 $data['vl_balance'] = 0;
//                 $data['sl_balance'] = 0;
//             }
//         }
//         catch(PDOException $e){
//             $data["message"] = "Error: " . $e;
//         }
//         return $data;
//     }

function _getLeaveCredits($_empCode, $dateAsOf , $dbname = 'payroll_aspac'){

	/////////////////
	$manual_override = false;
    $manual_date = null;
    $manual_vl = 0;
    $manual_sl = 0;
	/////////////////
	$emp_code = $_empCode;
	$asOfDate = strtotime($dateAsOf);


	// change this to get db name base on emp_code
	// 

	$sql = "SELECT company_code FROM employee_record where emp_code = '".$emp_code."'";
	
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute();
	$row = $stmt->fetch(); // Fetches the row as an array or object
	$compCode = $row[0];

	if($compCode == '9'){
		$dbname = 'payroll_aspac';
	}elseif($compCode =='10'){
		$dbname= 'payroll_superhawk';
	}elseif($compCode =='11'){
		$dbname= 'payroll_alchemy';
	}else{
		$dbname = 'payroll_aspac';
	}

	//error_log($dbname);



	$db = null;
	try{
		$datas = array();

		$sql = "SELECT proj_assigned, emp_regularization, emp_hdate, emp_anniv FROM comp201 WHERE emp_code = ?";
		$db = getConnection();
		$stmt = null;
		$stmt = $db->prepare($sql);
		$stmt->execute(array($emp_code));
		$row = $stmt->fetch();

		//$sql2 = "SELECT is_overide_date, emp_hdate, emp_regularization, emp_anniv FROM setup_employee_others WHERE emp_code = ?";
		$sql2 = "SELECT is_overide_date, emp_hdate, emp_regularization, emp_anniv, is_manual_slvl, manual_start, manual_sl, manual_vl FROM setup_employee_others WHERE emp_code = ?";


		$db2 = getPayrollNewDB($dbname);
		$stmt2 = null;
		$stmt2 = $db2->prepare($sql2);
		$stmt2->execute(array($emp_code));
		$row2 = $stmt2->fetch();
		if($row2){
			if((int)$row2['is_overide_date'] == 1){
				$row['emp_hdate'] = $row2['emp_hdate'];
				$row['emp_anniv'] = $row2['emp_anniv'];
				$row['emp_regularization'] = $row2['emp_regularization'];
			}

			if((int)$row2['is_manual_slvl'] == 1){
                    $manual_override = true;
                    $manual_date = date('Y-m-d',strtotime($row2['manual_start']));
                    $manual_sl = $row2['manual_sl']; 
                    $manual_vl = $row2['manual_vl'];
            }

		}

		$proj_assigned = $row['proj_assigned'];
		$data['isProject'] = $proj_assigned;
		$data['hiring_date'] = date('Y-m-d',strtotime($row['emp_hdate']));
		$data['regularization_date'] = null;

		if (is_null($row['emp_anniv']) || $row['emp_anniv'] == '' ) {
			$data['anniversary_date'] = date('Y-m-d',strtotime($row['emp_hdate']));
		} else {
			$data['anniversary_date'] = date('Y-m-d',strtotime($row['emp_anniv']));
		}
		$emp_anniv = strtotime($data['anniversary_date']);

		if($row['emp_regularization'] != '' && $row['emp_hdate'] != ''){

			//////////////
            if ($manual_override) {
                $data['vl_credit'] = $manual_vl;
                $data['sl_credit'] = $manual_sl; 
                $annivDate = $manual_date;
            } else {

				// $e_anniv = $row['emp_anniv'];
				$emp_regularization = strtotime($row['emp_regularization']);
				$emp_hdate = strtotime($row['emp_hdate']);

				$data['regularization_date'] = date('Y-m-d',$emp_regularization);
				$annivDate = date('Y') . '-' . date('m', $emp_anniv) . '-' . date('d', $emp_anniv);	
				$yearToUse = date('Y');

				if(strtotime($annivDate) > strtotime($dateAsOf)){
					$yearToUse = (int)$yearToUse - 1;
					$annivDate = $yearToUse . '-' . date('m', $emp_anniv) . '-' . date('d', $emp_anniv);
				}

				// $annivY = date('Y', $emp_regularization);
				// $int_annivY = (int) $annivY;

				$annivY = date('Y', $emp_hdate);
				$int_annivY = (int) $annivY;

				$annivM = date('m', $emp_regularization);
				$int_annivM = (int) $annivM;

				$currY = date('Y', $asOfDate);
				$int_currY = (int) $currY;

				$annivYint = $int_annivY + 1;
				$totalY = $int_currY - $annivYint;
				//$total = $int_currY - $int_annivY;
				// $reg_date = new DateTime($row['emp_regularization']);
				// $asof_date = new DateTime($dateAsOf);
				// $diff = $asof_date->diff($reg_date);
				// $total = $diff->y;

				$reg_date = new DateTime($row['emp_regularization']);
				$asof_date = new DateTime($dateAsOf);

				$diff = abs(strtotime($dateAsOf) - $emp_hdate);
				$total = floor($diff / (365*60*60*24));
				$total_with_md = $diff / (365*60*60*24);

				if (($total_with_md - $total > 0) && $total > 0) {
					$total++;
				}

				$data['total_yrs'] = $total;

				if($int_annivY < 2004 || ( $int_annivY == 2004 && $int_annivM < 6) ){
					$addvl = $total - 15;
					if ($total >= 20) {
						$addvl = 5;
					} else {
						if ($addvl < 0) $addvl = 0;
					}
					$data['vl_credit'] = 15 + $addvl;
					$data['sl_credit'] = 15;				
				} else if ( ($int_annivY == 2004 && $int_annivM >= 6 ) || ( $int_annivY <= 2018)) {
					if ($total >= 1 && $total <= 2) {
						$data['vl_credit'] = 10;
						$data['sl_credit'] = 10;				
					} else if ($total >= 3 && $total <= 4) {
						$data['vl_credit'] = 13;
						$data['sl_credit'] = 13;				
					} else if ($total >= 5 && $total <= 15) {
						$data['vl_credit'] = 15;
						$data['sl_credit'] = 15;				
					} else if ($total >= 16 && $total <= 20) {
						$data['vl_credit'] = $total;
						$data['sl_credit'] = 15;				
					} else if ($total >= 20) {
						$data['vl_credit'] = 20;
						$data['sl_credit'] = 15;				
					} else {
						$data['vl_credit'] = 0;
						$data['sl_credit'] = 0;										
					}
				} else if($int_annivY >= 2019){
					if ($total >= 1 && $total <= 2) {
						$data['vl_credit'] = 5;
						$data['sl_credit'] = 5;				
					} else if ($total >= 3 && $total <= 6) {
						$data['vl_credit'] = $total + 3;
						$data['sl_credit'] = $total + 3;				
					} else if ($total >= 7 ) {
						$data['vl_credit'] = 10;
						$data['sl_credit'] = 10;				
					} else {
						$data['vl_credit'] = 0;
						$data['sl_credit'] = 0;										
					}
				}

			}

			$sqlvl = "SELECT 
						b.*, a.lv_type, a.approved_date_time, ROW_NUMBER() OVER(PARTITION BY b.lv_date ORDER BY a.approved_date_time DESC) AS row
					FROM leave_table a left outer join leave_details b On a.lv_id = b.lv_hdr_id 
					WHERE a.lv_emp_code = '".$emp_code."' and lv_date > '".$annivDate."' and lv_date < '".date('Y-m-d',$asOfDate)."' and a.lv_status = 'X' AND b.lv_status = 'X'";

			$stmtVl = null;
			$db2 = getConnection();
			$stmtVl = $db2->prepare($sqlvl);
			// $stmtVl->execute(array($emp_code, $annivDate, date('Y-m-d',$asOfDate)));
			$stmtVl->execute();
			//$rowVl = $stmtVl->fetch();
			$rowVl = array();
			$rowVl['vl_count'] = 0;
			$rowVl['sl_count'] = 0;

			while($row2 = $stmtVl->fetch()){
				if((int)$row2['row'] == 1){
					if($row2['lv_type'] == "EL" || $row2['lv_type'] == "VL"){
						$rowVl['vl_count'] += floatval($row2['lv_count']);
					}
					else if($row2['lv_type'] == "SL"){
						$rowVl['sl_count'] += floatval($row2['lv_count']);
					}
				}
			}
			if ($rowVl['vl_count'] > 0) {
				$vlBalance = floatval($data['vl_credit']) - floatval($rowVl['vl_count']);
				if ($vlBalance > 0) {
					$data['vl_balance'] = $vlBalance;
				} else {
					$data['vl_balance'] = 0;
				}				
			} else {
				$data['vl_balance'] = $data['vl_credit'];
			}

			if ($rowVl['sl_count'] > 0) {
				$slBalance = floatval($data['sl_credit']) - floatval($rowVl['sl_count']);
				if ($slBalance > 0) {
					$data['sl_balance'] = $slBalance;
				} else {
					$data['sl_balance'] = 0;
				}				
			} else {
				$data['sl_balance'] = $data['sl_credit'];
			}
		
		} else{
			$data['vl_credit'] = 0;
			$data['sl_credit'] = 0;
			$data['vl_balance'] = 0;
			$data['sl_balance'] = 0;
		}		
	}	
	catch(PDOException $e){
		$data["message"] = "Error: " . $e;
	}
	return $data;
}

function _getLeaveCredits_old($_empCode, $dateAsOf , $dbname = 'payroll_aspac'){
	$emp_code = $_empCode;
	$asOfDate = strtotime($dateAsOf);


	// change this to get db name base on emp_code
	// 

	$sql = "SELECT company_code FROM employee_record where emp_code = '".$emp_code."'";
	
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute();
	$row = $stmt->fetch(); // Fetches the row as an array or object
	$compCode = $row[0];

	if($compCode == '9'){
		$dbname = 'payroll_aspac';
	}elseif($compCode =='10'){
		$dbname= 'payroll_superhawk';
	}elseif($compCode =='11'){
		$dbname= 'payroll_alchemy';
	}else{
		$dbname = 'payroll_aspac';
	}

	//error_log($dbname);



	$db = null;
	try{
		$datas = array();

		$sql = "SELECT proj_assigned, emp_regularization, emp_hdate, emp_anniv FROM comp201 WHERE emp_code = ?";
		$db = getConnection();
		$stmt = null;
		$stmt = $db->prepare($sql);
		$stmt->execute(array($emp_code));
		$row = $stmt->fetch();

		$sql2 = "SELECT is_overide_date, emp_hdate, emp_regularization, emp_anniv FROM setup_employee_others WHERE emp_code = ?";


		$db2 = getPayrollNewDB($dbname);
		$stmt2 = null;
		$stmt2 = $db2->prepare($sql2);
		$stmt2->execute(array($emp_code));
		$row2 = $stmt2->fetch();
		if($row2){
			if((int)$row2['is_overide_date'] == 1){
				$row['emp_hdate'] = $row2['emp_hdate'];
				$row['emp_anniv'] = $row2['emp_anniv'];
				$row['emp_regularization'] = $row2['emp_regularization'];
			}
		}

		$proj_assigned = $row['proj_assigned'];
		$data['isProject'] = $proj_assigned;
		$data['hiring_date'] = date('Y-m-d',strtotime($row['emp_hdate']));
		$data['regularization_date'] = null;
		if (is_null($row['emp_anniv']) || $row['emp_anniv'] == '' ) {
			$data['anniversary_date'] = date('Y-m-d',strtotime($row['emp_hdate']));
		} else {
			$data['anniversary_date'] = date('Y-m-d',strtotime($row['emp_anniv']));
		}
		$emp_anniv = strtotime($data['anniversary_date']);

		if($row['emp_regularization'] != '' && $row['emp_hdate'] != ''){
			// $e_anniv = $row['emp_anniv'];
			$emp_regularization = strtotime($row['emp_regularization']);
			$emp_hdate = strtotime($row['emp_hdate']);

			$data['regularization_date'] = date('Y-m-d',$emp_regularization);
			$annivDate = date('Y') . '-' . date('m', $emp_anniv) . '-' . date('d', $emp_anniv);	
			$yearToUse = date('Y');
			if(strtotime($annivDate) > strtotime($dateAsOf)){
				$yearToUse = (int)$yearToUse - 1;
				$annivDate = $yearToUse . '-' . date('m', $emp_anniv) . '-' . date('d', $emp_anniv);
			}

			// $annivY = date('Y', $emp_regularization);
			// $int_annivY = (int) $annivY;

			$annivY = date('Y', $emp_hdate);
			$int_annivY = (int) $annivY;

			$annivM = date('m', $emp_regularization);
			$int_annivM = (int) $annivM;

			$currY = date('Y', $asOfDate);
			$int_currY = (int) $currY;

			$annivYint = $int_annivY + 1;
			$totalY = $int_currY - $annivYint;
			//$total = $int_currY - $int_annivY;
			// $reg_date = new DateTime($row['emp_regularization']);
			// $asof_date = new DateTime($dateAsOf);
			// $diff = $asof_date->diff($reg_date);
			// $total = $diff->y;

			$reg_date = new DateTime($row['emp_regularization']);
			$asof_date = new DateTime($dateAsOf);

			$diff = abs(strtotime($dateAsOf) - strtotime($row['emp_regularization']));
			$total = floor($diff / (365*60*60*24));
			

			$data['total_yrs'] = $total;
			if($proj_assigned == 'YES'){
				if($total >= 1){
					$data['vl_credit'] = 5;
					$data['sl_credit'] = 5;
				} else{
					$data['vl_credit'] = 0;
					$data['sl_credit'] = 0;
				}
			}
			else{
				if($int_annivY < 2004 || ( $int_annivY == 2004 && $int_annivM < 6) ){
					$addvl = $total - 15;
					if ($total >= 20) {
						$addvl = 5;
					} else {
						if ($addvl < 0) $addvl = 0;
					}
					$data['vl_credit'] = 15 + $addvl;
					$data['sl_credit'] = 15;				
				} else if ( ($int_annivY == 2004 && $int_annivM >= 6 ) || ( $int_annivY <= 2018)) {
					if ($total >= 1 && $total <= 2) {
						$data['vl_credit'] = 10;
						$data['sl_credit'] = 10;				
					} else if ($total >= 3 && $total <= 4) {
						$data['vl_credit'] = 13;
						$data['sl_credit'] = 13;				
					} else if ($total >= 5 && $total <= 15) {
						$data['vl_credit'] = 15;
						$data['sl_credit'] = 15;				
					} else if ($total >= 16 && $total <= 20) {
						$data['vl_credit'] = $total;
						$data['sl_credit'] = 15;				
					} else if ($total >= 20) {
						$data['vl_credit'] = 20;
						$data['sl_credit'] = 15;				
					} else {
						$data['vl_credit'] = 0;
						$data['sl_credit'] = 0;										
					}
				} else if($int_annivY >= 2019){
					if ($total >= 1 && $total <= 2) {
						$data['vl_credit'] = 5;
						$data['sl_credit'] = 5;				
					} else if ($total >= 3 && $total <= 6) {
						$data['vl_credit'] = $total + 3;
						$data['sl_credit'] = $total + 3;				
					} else if ($total >= 7 ) {
						$data['vl_credit'] = 10;
						$data['sl_credit'] = 10;				
					} else {
						$data['vl_credit'] = 0;
						$data['sl_credit'] = 0;										
					}
				}
			}
			# get outstanding 
			// $sqlvl = "SELECT 
			// ISNULL(sum(iif(lv_type = 'VL' or lv_type = 'EL', b.lv_count, 0)), 0) as vl_count, 
			// ISNULL(sum(iif(lv_type = 'SL', b.lv_count, 0)),0) as sl_count
			// FROM [dbo].[leave_table] a left outer join [dbo].[leave_details] b On a.lv_id = b.lv_hdr_id 
			// WHERE a.lv_emp_code = '".$emp_code."' and ( lv_date > '".$annivDate."' and lv_date < '".date('Y-m-d',$asOfDate)."' ) and b.lv_status = 'X'";

			$sqlvl = "SELECT 
						b.*, a.lv_type, a.approved_date_time, ROW_NUMBER() OVER(PARTITION BY b.lv_date ORDER BY a.approved_date_time DESC) AS row
					FROM leave_table a left outer join leave_details b On a.lv_id = b.lv_hdr_id 
					WHERE a.lv_emp_code = '".$emp_code."' and lv_date > '".$annivDate."' and lv_date < '".date('Y-m-d',$asOfDate)."' and a.lv_status = 'X' AND b.lv_status = 'X'";

			$stmtVl = null;
			$db2 = getConnection();
			$stmtVl = $db2->prepare($sqlvl);
			// $stmtVl->execute(array($emp_code, $annivDate, date('Y-m-d',$asOfDate)));
			$stmtVl->execute();
			//$rowVl = $stmtVl->fetch();
			$rowVl = array();
			$rowVl['vl_count'] = 0;
			$rowVl['sl_count'] = 0;

			while($row2 = $stmtVl->fetch()){
				if((int)$row2['row'] == 1){
					if($row2['lv_type'] == "EL" || $row2['lv_type'] == "VL"){
						$rowVl['vl_count'] += floatval($row2['lv_count']);
					}
					else if($row2['lv_type'] == "SL"){
						$rowVl['sl_count'] += floatval($row2['lv_count']);
					}
				}
			}
			if ($rowVl['vl_count'] > 0) {
				$vlBalance = floatval($data['vl_credit']) - floatval($rowVl['vl_count']);
				if ($vlBalance > 0) {
					$data['vl_balance'] = $vlBalance;
				} else {
					$data['vl_balance'] = 0;
				}				
			} else {
				$data['vl_balance'] = $data['vl_credit'];
			}

			if ($rowVl['sl_count'] > 0) {
				$slBalance = floatval($data['sl_credit']) - floatval($rowVl['sl_count']);
				if ($slBalance > 0) {
					$data['sl_balance'] = $slBalance;
				} else {
					$data['sl_balance'] = 0;
				}				
			} else {
				$data['sl_balance'] = $data['sl_credit'];
			}
		
		} else{
			$data['vl_credit'] = 0;
			$data['sl_credit'] = 0;
			$data['vl_balance'] = 0;
			$data['sl_balance'] = 0;
		}		
	}	
	catch(PDOException $e){
		$data["message"] = "Error: " . $e;
	}
	return $data;
}


// function getLeaveCredits(){
// 	$app = Slim::getInstance();   
// 	$app->response()->header("Content-Type", "application/json");
// 	$post = json_decode($app->request()->getBody());
// 	$data = get_object_vars($post);
	

// 	$emp_code = $data['emp_code'];
// 	$asOfDate = $data['as_of_date'];

// 	/*
// 	// $dateToday = date('Y-m-d',$asOfDate);

// 	$db = null;
// 	try{
// 		$datas = array();

// 		$sql = "SELECT proj_assigned, emp_regularization, emp_hdate, emp_anniv FROM comp201 WHERE emp_code = ?";
// 		$db = getConnection();
// 		$stmt = $db->prepare($sql);
// 		$stmt->execute(array($emp_code));
// 		$row = $stmt->fetch();
// 		$proj_assigned = $row['proj_assigned'];
// 		$data['isProject'] = $proj_assigned;
// 		$data['hiring_date'] = date('Y-m-d',strtotime($row['emp_hdate']));
// 		$data['regularization_date'] = null;
// 		if (is_null($row['emp_anniv']) || $row['emp_anniv'] == '' ) {
// 			$data['anniversary_date'] = date('Y-m-d',strtotime($row['emp_hdate']));
// 		} else {
// 			$data['anniversary_date'] = date('Y-m-d',strtotime($row['emp_anniv']));
// 		}
// 		$emp_anniv = strtotime($data['anniversary_date']);

// 		if($row['emp_regularization'] != ''){
// 			// $e_anniv = $row['emp_anniv'];
// 			$emp_regularization = strtotime($row['emp_regularization']);
// 			$data['regularization_date'] = date('Y-m-d',$emp_regularization);
// 			$annivDate = date('Y') . '-' . date('m', $emp_anniv) . '-' . date('d', $emp_anniv);		
			
// 			$annivY = date('Y', $emp_regularization);
// 			$int_annivY = (int) $annivY;

// 			$annivM = date('m', $emp_regularization);
// 			$int_annivM = (int) $annivM;

// 			$currY = date('Y', $asOfDate);
// 			$int_currY = (int) $currY;

// 			$annivYint = $int_annivY + 1;

// 			$totalY = $int_currY - $annivYint;
// 			$total = $int_currY - $int_annivY;
// 			$data['total_yrs'] = $total;
// 			if($proj_assigned == 'YES'){
// 				if($total >= 1){
// 					$data['vl_credit'] = 5;
// 					$data['sl_credit'] = 5;
// 				} else{
// 					$data['vl_credit'] = 0;
// 					$data['sl_credit'] = 0;
// 				}
// 			}
// 			else{
// 				if($int_annivY < 2004 || ( $int_annivY == 2004 && $int_annivM < 6) ){
// 					$addvl = $total - 15;
// 					if ($total >= 20) {
// 						$addvl = 5;
// 					} else {
// 						if ($addvl < 0) $addvl = 0;
// 					}
// 					$data['vl_credit'] = 15 + $addvl;
// 					$data['sl_credit'] = 15;				
// 				} else if ( ($int_annivY == 2004 && $int_annivM >= 6 ) || ( $int_annivY <= 2018)) {
// 					if ($total >= 1 && $total <= 2) {
// 						$data['vl_credit'] = 10;
// 						$data['sl_credit'] = 10;				
// 					} else if ($total >= 3 && $total <= 4) {
// 						$data['vl_credit'] = 13;
// 						$data['sl_credit'] = 13;				
// 					} else if ($total >= 5 && $total <= 15) {
// 						$data['vl_credit'] = 15;
// 						$data['sl_credit'] = 15;				
// 					} else if ($total >= 16 && $total <= 20) {
// 						$data['vl_credit'] = $total;
// 						$data['sl_credit'] = 15;				
// 					} else if ($total >= 20) {
// 						$data['vl_credit'] = 20;
// 						$data['sl_credit'] = 15;				
// 					} else {
// 						$data['vl_credit'] = 0;
// 						$data['sl_credit'] = 0;										
// 					}
// 				} else if($int_annivY >= 2019){
// 					if ($total >= 1 && $total <= 2) {
// 						$data['vl_credit'] = 5;
// 						$data['sl_credit'] = 5;				
// 					} else if ($total >= 3 && $total <= 6) {
// 						$data['vl_credit'] = $total + 3;
// 						$data['sl_credit'] = $total + 3;				
// 					} else if ($total >= 7 ) {
// 						$data['vl_credit'] = 10;
// 						$data['sl_credit'] = 10;				
// 					} else {
// 						$data['vl_credit'] = 0;
// 						$data['sl_credit'] = 0;										
// 					}
// 				}
// 			}

// 			# get outstanding 
// 			$sqlvl = "SELECT 
// 			sum(iif(lv_type = 'VL' or lv_type = 'EL', b.lv_count, 0)) as vl_count, 
// 			sum(iif(lv_type = 'SL', b.lv_count, 0)) as sl_count
// 			FROM [dbo].[leave_table] a left outer join [dbo].[leave_details] b On a.lv_id = b.lv_hdr_id 
// 			WHERE a.lv_emp_code = ? and ( lv_date >= ? and lv_date <= ? ) and b.lv_status = 'X'";
// 			$stmtVl = $db->prepare($sqlvl);
// 			$stmtVl->execute(array($emp_code, $annivDate, date('Y-m-d',$asOfDate)));
// 			$rowVl = $stmtVl->fetch();
// 			if ($rowVl['vl_count'] > 0) {
// 				$vlBalance = $data['vl_credit'] - $rowVl['vl_count'];
// 				if ($vlBalance > 0) {
// 					$data['vl_balance'] = $vlBalance;
// 				} else {
// 					$data['vl_balance'] = 0;
// 				}				
// 			} else {
// 				$data['vl_balance'] = $data['vl_credit'];
// 			}
// 			if ($rowVl['sl_count'] > 0) {
// 				$slBalance = $data['sl_credit'] - $rowVl['sl_count'];
// 				if ($slBalance > 0) {
// 					$data['sl_balance'] = $slBalance;
// 				} else {
// 					$data['sl_balance'] = 0;
// 				}				
// 			} else {
// 				$data['sl_balance'] = $data['sl_credit'];
// 			}
		
// 		} else{
// 			$data['vl_credit'] = 0;
// 			$data['sl_credit'] = 0;
// 			$data['vl_balance'] = 0;
// 			$data['sl_balance'] = 0;
// 		}		
// 	}	
// 	catch(PDOException $e){
// 		$data["message"] = "Error: " . $e;
// 	}
// 	*/
// 	$data = _getLeaveCredits($emp_code, $asOfDate);
// 	echo json_encode(utf8ize($data));
// }


function getLeaveCredits(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	

	$emp_code = $data['emp_code'];
	$asOfDate = $data['as_of_date'];


	$leave = _getLeaveCredits($emp_code, $asOfDate);
	


	$data = array(
		'vlList'=> 0, 'totalVL' => $leave['vl_credit'],
		'slList'=> 0, 'totalSL' => $leave['sl_credit'],
		'elList'=> 0, 'totalEL' => 0,
		'matList'=> 0, 'totalMAT' => 0,
		'patList'=> 0, 'totalPAT' => 0,
		'annivDate'=> $leave['anniversary_date'], 'remarks' => "",
		'prev_sl'=> $leave['sl_balance'], 'prev_vl' => $leave['vl_balance']
	);

	echo json_encode(utf8ize($data));
}



function payrollDataSources(){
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
	return $data;
}

class Database extends PDO
{

    protected $transactionCount = 0;

    public function beginTransaction()
    {
        if (!$this->transactionCounter++) {
            return parent::beginTransaction();
        }
        $this->exec('SAVEPOINT trans'.$this->transactionCounter);
        return $this->transactionCounter >= 0;
    }

    public function commit()
    {
        if (!--$this->transactionCounter) {
            return parent::commit();
        }
        return $this->transactionCounter >= 0;
    }

    public function rollback()
    {
        if (--$this->transactionCounter) {
            $this->exec('ROLLBACK TO trans'.$this->transactionCounter + 1);
            return true;
        }
        return parent::rollback();
    }
   
}


?>