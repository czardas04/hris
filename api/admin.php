<?php


//training code
function getTrainingListByPosition(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$emp_code = $data['emp_code'];

	
	$sql = "SELECT * FROM department_head WHERE dept_head_id = '" . $emp_code . "'";
	try{
		$data = array();	
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute();
		$row = $stmt->fetch(PDO::FETCH_ASSOC);

		if ($stmt->rowCount() != 0) {
			$data['company_id']= $row['comp_id'];
			$data['dept_id']= $row['dept_id'];
			$data['div_id']= 0 ;
			$data['isHead'] = true;
		}else{
			$sql = "SELECT * FROM division_head WHERE div_head_id = '" . $emp_code . "'";
			$data = array();	
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute();
			$row = $stmt->fetch(PDO::FETCH_ASSOC);

			if ($stmt->rowCount() != 0) {
				$data['company_id']= $row['comp_id'];
				$data['dept_id']= $row['dept_id'];
				$data['div_id']= $row['div_id'] ;
				$data['isHead'] = true;
			}else{
				$data['company_id']= 0;
				$data['dept_id']= 0;
				$data['div_id']= 0 ;
				$data['isHead'] = false;
				
			}
			

		}
		
		
	}catch(PDOException $e){
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}
	echo json_encode($data);

}



//250203 new code for PMA-----



function getPMApmes(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	
	$userCode = $data['userCode'];

	$datas = array();

	try {

		$sql = "SELECT TOP 5 FROM pmes_evaluation
				WHERE appraisee_id = '".$userCode."' 
				ORDER BY id desc";
		

		$db = getConnection();
		$stmt = $db->query($sql);
		$stmt->execute();


		while($row = $stmt->fetch(PDO::FETCH_ASSOC)){
			$datas[] = $row;
		}


	} catch(PDOException $e) {
		$datas["message"] = "Error: " . $e->getMessage();
	}

	echo json_encode(utf8ize($datas));
}

function getPositionTitleById(){

	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	

	$posID = $data['posId'];


	$sql = "SELECT *, 
			(SELECT d_name FROM department_list WHERE id = a.dept_id) AS dept_des,
			(SELECT di_name FROM division_list WHERE id = a.div_id) AS div_des, 
			(SELECT sect_name FROM section_list WHERE id = a.sect_id) AS sect_des
			FROM position_list a where id ='".$posID."'";

	$data = array();	
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute();
	$row = $stmt->fetch(PDO::FETCH_ASSOC);
	$data= $row;
	echo json_encode(utf8ize($data));
}
function getPmaFormNum(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$company = $data['company'];

	$datas = array();

	try {
		$sql = "SELECT TOP 1 form_num from pma_form where  emp_company='".$company."' ORDER BY id desc";

		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute();
	
		$row = $stmt->fetch(PDO::FETCH_ASSOC);
	
		if ($row) {
			$nextFormNum = $row['form_num'] + 1;
		} else {
			$nextFormNum = 1;
		}
	
		
		echo json_encode(array("data" => $nextFormNum));

	
	} catch (PDOException $e) {
		echo json_encode(array("message" => "Error: " . $e->getMessage()));

	}
	

}

function updateEmpPmaInfo(){
	
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	
	$emp_branch = $data['location'];
	$emp_probi = $data['emp_probi'];
	$emp_code = $data['emp_code'];
	$empType = $data['emp_type'];
	$type = $data['type'];
	//emp_branch

	// $details = {
	// 	location:$scope.empDetails.branch_name_to,
	// 	emp_probi:$scope.empDetails.emp_probi_to,
	// 	type:$scope.empDetails.type,
	// 	costCenter:$scope.empDetails.cost_center_to,
	// 	salary:$scope.empDetails.salary_to,
	// 	emp_code:$scope.empDetails.emp_code,
	// 	emp_type : 'REGULAR',
	// }

	if($type = 'REGULARIZATION'){
		$sql = "UPDATE comp201 
			SET emp_probi = 'NO' , emp_type = '".$empType."'
			where emp_code= '".$emp_code."'";
	}else if($type = 'TRANSFER'){
		// $sql = "UPDATE comp201 
		// 	SET emp_branch = 'NO' , emp_type = '".$empType."'
		// 	where emp_code= '".$emp_code."'";
	}else{
		$sql = '';
	}
			$db = getConnection();
			$stmt = $db->prepare($sql);
			  // Execute the statement
			$stmt->execute();

			// Prepare response
			$response = array();
			$response['status'] = 'success';
			$response['message'] = 'Data updated successfully.';
			  
			  // Return response as JSON
			echo json_encode($response);
}

function updatePmaForm() {
  

	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$system = 'SYSTEM';
    // Extract values from the request
	$id = $data['id'];
	$userCode = $data['userCode'];
    $isTemp  = 0;
	
    // Extract values from the request
	$form_num = $data['form_num'];
	$form_ref = $data['form_ref'];
    $emp_code = $data['emp_code'];
    $emp_company = $data['emp_company'];
    $emp_fname = $data['emp_fname'];
    $emp_mid = $data['emp_mid'];
    $emp_lname = $data['emp_lname'];
	$emp_suffix = $data['emp_suffix'];
    $emp_position = $data['emp_position'];
    $post_desc = $data['post_desc'];
    $position_lvl = $data['position_lvl'];
    $branch_name = $data['branch_name'];
    $proj_assigned = $data['proj_assigned'];
    $emp_probi = $data['emp_probi'];
	$emp_probi_to = $data['emp_probi_to'];
    $proj_name = $data['proj_name'];
    $emp_status = $data['emp_status'];
    $emp_hdate = convertDate($data['emp_hdate']);
    $dept_des = $data['dept_des'];
    $div_des = $data['div_des'];
	$sect_des = $data['sect_des'];
	$dept_des_id = $data['dept_des_id'];
    $div_des_id = $data['div_des_id'];
	$sect_des_id = $data['sect_des_id'];
	$rank = $data['rank'];

    // Handle duplicated fields (_to)
    $emp_position_to = $data['emp_position_to'];
    $post_desc_to = $data['post_desc_to'];
    $position_lvl_to = $data['position_lvl_to'];
    $branch_name_to = $data['branch_name_to'];
    $proj_assigned_to = $data['proj_assigned_to'];
    $proj_name_to = $data['proj_name_to'];
    $emp_status_to = $data['emp_status_to'];
    $dept_des_to = $data['dept_des_to'];
    $div_des_to = $data['div_des_to'];
	$sect_des_to = $data['sect_des_to'];
	$dept_des_id_to = $data['dept_des_id_to'];
    $div_des_id_to = $data['div_des_id_to'];
	$sect_des_id_to = $data['sect_des_id_to'];
	$rank_to = $data['rank_to'];

    // Other fields
    $effectivity_date = convertDate($data['effectivity_date']);
    $pmes = $data['pmes'];
    $cost_center_from = $data['cost_center_from'];
	$cost_center_to = $data['cost_center_to'];
    $salary_from = $data['salary_from'];
    $salary_to = $data['salary_to'];

    // Additional approver fields
    $dept_head_approved_by = $data['dept_head_approved_by'];
    $hr_reviewed_by = $data['hr_reviewed_by'];
    $vp_finance_approved_by = $data['vp_finance_approved_by'];
	$requested_by = $data['requested_by'];
	$type = $data['type'];
	$status = $data['status'];
	$empType = $data['employment_type'];
	$remarks = $data['remarks'];

	
	$disapproved_by = $data['disapproved_by'];
	$disapproved_date = $data['disapproved_date'];
    $hr_reviewed_date = $data['hr_reviewed_date'];
    $dept_head_approved_date = $data['dept_head_approved_date'];
    $vp_finance_approved_date = $data['vp_finance_approved_date'];
	$div_head_approved_date = $data['div_head_approved_date'];
	$allowance = $data['allowance'];
	$is_taxable = $data['is_taxable'];

	
	if($data['is_temp']){
		$isTemp  = $data['is_temp'];
	}else{
		$isTemp  = 0;
	}
	
	// Get current date and time
	$date = new DateTime();
	$updated_at = $date->format('Y-m-d');
	

    // SQL update query
    $sql = "UPDATE pma_form SET
				form_ref = :form_ref,
                emp_code = :emp_code,
                emp_company = :emp_company,
                emp_fname = :emp_fname,
                emp_mid = :emp_mid,
                emp_lname = :emp_lname,
				emp_suffix = :emp_suffix,
                emp_position = :emp_position,
                post_desc = :post_desc,
                position_lvl = :position_lvl,
                branch_name = :branch_name,
                proj_assigned = :proj_assigned,
                emp_probi = :emp_probi,
                emp_probi_to = :emp_probi_to,
                proj_name = :proj_name,
                emp_status = :emp_status,
                emp_hdate = :emp_hdate,
                dept_des = :dept_des,
                div_des = :div_des,
                sect_des = :sect_des,
                dept_des_id = :dept_des_id,
                div_des_id = :div_des_id,
                sect_des_id = :sect_des_id,
                rank = :rank,

                emp_position_to = :emp_position_to,
                post_desc_to = :post_desc_to,
                position_lvl_to = :position_lvl_to,
                branch_name_to = :branch_name_to,
                proj_assigned_to = :proj_assigned_to,
                proj_name_to = :proj_name_to,
                emp_status_to = :emp_status_to,
                dept_des_to = :dept_des_to,
                div_des_to = :div_des_to,
                sect_des_to = :sect_des_to,
                dept_des_id_to = :dept_des_id_to,
                div_des_id_to = :div_des_id_to,
                sect_des_id_to = :sect_des_id_to,
                rank_to = :rank_to,

                effectivity_date = :effectivity_date,
                pmes = :pmes,
                cost_center_from = :cost_center_from,
                cost_center_to = :cost_center_to,
                salary_from = :salary_from,
                salary_to = :salary_to,

                dept_head_approved_by = :dept_head_approved_by,
                hr_reviewed_by = :hr_reviewed_by,
                vp_finance_approved_by = :vp_finance_approved_by,
                requested_by = :requested_by,

				hr_reviewed_date = :hr_reviewed_date,
				dept_head_approved_date = :dept_head_approved_date,
				vp_finance_approved_date = :vp_finance_approved_date,
				div_head_approved_date = :div_head_approved_date,

				disapproved_by = :disapproved_by,
        		disapproved_date = :disapproved_date,
                type = :type,
                status = :status,
                employment_type = :empType,
                remarks = :remarks,
                is_temp = :isTemp,
                updated_at = :updated_at,
				allowance = :allowance,
				is_taxable = :is_taxable

    WHERE id = :id";

    // Database connection
    $db = getConnection();
    $stmt = $db->prepare($sql);

    // Binding Parameters
    
	$stmt->bindParam(':id', $id);
	 $stmt->bindParam(':form_ref', $form_ref);
	 $stmt->bindParam(':emp_code', $emp_code);
	 $stmt->bindParam(':emp_company', $emp_company);
	 $stmt->bindParam(':emp_fname', $emp_fname);
	 $stmt->bindParam(':emp_mid', $emp_mid);
	 $stmt->bindParam(':emp_lname', $emp_lname);
	 $stmt->bindParam(':emp_suffix', $emp_suffix);
	 $stmt->bindParam(':emp_position', $emp_position);
	 $stmt->bindParam(':post_desc', $post_desc);
	 $stmt->bindParam(':position_lvl', $position_lvl);
	 $stmt->bindParam(':branch_name', $branch_name);
	 $stmt->bindParam(':proj_assigned', $proj_assigned);
	 $stmt->bindParam(':emp_probi', $emp_probi);
	 $stmt->bindParam(':emp_probi_to', $emp_probi_to);
	 $stmt->bindParam(':proj_name', $proj_name);
	 $stmt->bindParam(':emp_status', $emp_status);
	 $stmt->bindParam(':emp_hdate', $emp_hdate);
	 $stmt->bindParam(':dept_des', $dept_des);
	 $stmt->bindParam(':div_des', $div_des);
	 $stmt->bindParam(':sect_des', $sect_des);
	 $stmt->bindParam(':dept_des_id', $dept_des_id);
	 $stmt->bindParam(':div_des_id', $div_des_id);
	 $stmt->bindParam(':sect_des_id', $sect_des_id);
	 $stmt->bindParam(':rank', $rank);
 
	 // Bind duplicate fields (_to)
	 $stmt->bindParam(':emp_position_to', $emp_position_to);
	 $stmt->bindParam(':post_desc_to', $post_desc_to);
	 $stmt->bindParam(':position_lvl_to', $position_lvl_to);
	 $stmt->bindParam(':branch_name_to', $branch_name_to);
	 $stmt->bindParam(':proj_assigned_to', $proj_assigned_to);
	 $stmt->bindParam(':proj_name_to', $proj_name_to);
	 $stmt->bindParam(':emp_status_to', $emp_status_to);
	 $stmt->bindParam(':dept_des_to', $dept_des_to);
	 $stmt->bindParam(':div_des_to', $div_des_to);
	 $stmt->bindParam(':sect_des_to', $sect_des_to);
	 $stmt->bindParam(':dept_des_id_to', $dept_des_id_to);
	 $stmt->bindParam(':div_des_id_to', $div_des_id_to);
	 $stmt->bindParam(':sect_des_id_to', $sect_des_id_to);
	 $stmt->bindParam(':rank_to', $rank_to);
 
	 // Bind other fields
	 $stmt->bindParam(':effectivity_date', $effectivity_date);
	 $stmt->bindParam(':pmes', $pmes);
	 $stmt->bindParam(':cost_center_from', $cost_center_from);
	 $stmt->bindParam(':cost_center_to', $cost_center_to);
	 $stmt->bindParam(':salary_from', $salary_from);
	 $stmt->bindParam(':salary_to', $salary_to);
 
	 // Bind approver fields
	 $stmt->bindParam(':dept_head_approved_by', $dept_head_approved_by);
	 $stmt->bindParam(':hr_reviewed_by', $hr_reviewed_by);
	 $stmt->bindParam(':vp_finance_approved_by', $vp_finance_approved_by);
	 $stmt->bindParam(':requested_by', $requested_by);
	 $stmt->bindParam(':type', $type);
	 $stmt->bindParam(':status', $status);
	 $stmt->bindParam(':empType', $empType);
	 $stmt->bindParam(':remarks', $remarks);
	 $stmt->bindParam(':isTemp', $isTemp);

	//Disapproved
	 $stmt->bindParam(':disapproved_by', $disapproved_by);
	 $stmt->bindParam(':disapproved_date', $disapproved_date);
	 $stmt->bindParam(':hr_reviewed_date', $hr_reviewed_date);
	 $stmt->bindParam(':dept_head_approved_date', $dept_head_approved_date);
	 $stmt->bindParam(':vp_finance_approved_date', $vp_finance_approved_date);
	 $stmt->bindParam(':div_head_approved_date', $div_head_approved_date);
 
	 // Bind the updated_at timestamp
	$stmt->bindParam(':updated_at', $updated_at);

	$stmt->bindParam(':allowance', $allowance);
	$stmt->bindParam(':is_taxable', $is_taxable);
    // Execute the statement
	if ($stmt->execute()) { // Check if the main statement executed successfully

	if ($status == '3' && $type == "REGULARIZATION") {
			
			try {
				$salaryRemarks = 'REGULARIZATION';
				$db = getConnection();
	
				// Insert into salary history
				$sql1 = "INSERT INTO emp_salary_history(emp_code, date_effect, basic_pay, remarks, updated_by, updated_dt) 
						 VALUES(?, ?, ?, ?, ?, ?)";
				$stmt1 = $db->prepare($sql1);
				$stmt1->execute(array(
					(string)$emp_code,
					(string)convertDate($effectivity_date),
					(string)$salary_to,
					(string)$salaryRemarks,
					(string)$system,
					(string)$updated_at
				));
				
				// Update employee probation status
				$sql2 = "UPDATE comp201 
						 SET emp_probi = 'NO', emp_type = ? 
						 WHERE emp_code = ?";
				$stmt2 = $db->prepare($sql2);
				$stmt2->execute(array(
					(string)$empType,
					(string)$emp_code
				));
	
				// Prepare success response
				$response = array(
					'status' => 'success',
					'message' => 'Data updated successfully.'
				);
			} catch (PDOException $e) {
				// Handle database errors
				$response =  array(
					'status' => 'error',
					'message' => 'Database error: ' . $e->getMessage()
				);
			}
	} else if($status == '3' && $type == "TRANSFER" && $isTemp =='0'){
			
		try {
			
			// Update employee probation status
			$sql2 = "UPDATE comp201 
						SET emp_branch = ? 
						WHERE emp_code = ?";
			$stmt2 = $db->prepare($sql2);
			$stmt2->execute(array(
				(string)$branch_name_to,
				(string)$emp_code)
			);

				// Prepare success response
				$response = array(
					'status' => 'success',
					'message' => 'Data updated successfully.'
				);
			} catch (PDOException $e) {
				// Handle database errors
				$response =  array(
					'status' => 'error',
					'message' => 'Database error: ' . $e->getMessage()
				);
			}
	}else if($status == '3' && $type == "CHANGE OF TITLE" ){
			
		try {

			$salaryRemarks = 'CHANGE OF TITLE';
			$db = getConnection();

			// Insert into salary history
			$sql1 = "INSERT INTO emp_salary_history(emp_code, date_effect, basic_pay, remarks, updated_by, updated_dt) 
						VALUES(?, ?, ?, ?, ?, ?)";
			$stmt1 = $db->prepare($sql1);
			$stmt1->execute(array(
				(string)$emp_code,
				(string)convertDate($effectivity_date),
				(string)$salary_to,
				(string)$salaryRemarks,
				(string)$system,
				(string)$updated_at
			));
			
			// Update employee probation status
			$sql2 = "UPDATE comp201 
						SET position_lvl = ? ,post_desc = ?, emp_branch= ?, proj_assigned =?, proj_name = ? 
						WHERE emp_code = ?";
			$stmt2 = $db->prepare($sql2);
			$stmt2->execute(array(
				(string)$position_lvl_to,
				(string)$post_desc_to,
				(string)$branch_name_to,
				(string)$proj_assigned_to,
				(string)$proj_name_to,
				(string)$emp_code
			));


			// Update employee probation status
			$sql2 = "UPDATE employee_record 
						SET dept_code = ? , dept_des = ?, div_code= ?, div_des =?, sect_code = ? , sect_des = ? 
						WHERE emp_code = ?";
			$stmt2 = $db->prepare($sql2);
			$stmt2->execute(array(
				(int)$dept_des_id_to,
				(string)$dept_des_to,
				(int)$div_des_id_to,
				(string)$div_des_to,
				(int)$sect_des_id_to,
				(string)$sect_des_to,
				(string)$emp_code
			));
				// Prepare success response
				$response = array(
					'status' => 'success',
					'message' => 'Data updated successfully.'
				);
			} catch (PDOException $e) {
				// Handle database errors
				$response =  array(
					'status' => 'error',
					'message' => 'Database error: ' . $e->getMessage()
				);
			}
	}else if($status == '3' && $type == "PROMOTION" && $isTemp =='0'){
			
		try {


			$salaryRemarks = 'PROMOTION';
			$db = getConnection();

			// Insert into salary history
			$sql1 = "INSERT INTO emp_salary_history(emp_code, date_effect, basic_pay, remarks, updated_by, updated_dt) 
						VALUES(?, ?, ?, ?, ?, ?)";
			$stmt1 = $db->prepare($sql1);
			$stmt1->execute(array(
				(string)$emp_code,
				(string)convertDate($effectivity_date),
				(string)$salary_to,
				(string)$salaryRemarks,
				(string)$system,
				(string)$updated_at
			));
			
			// Update employee probation status
			$sql2 = "UPDATE comp201 
						SET position_lvl = ? ,post_desc = ?, emp_branch= ?, proj_assigned =?, proj_name = ? 
						WHERE emp_code = ?";
			$stmt2 = $db->prepare($sql2);
			$stmt2->execute(array(
				(string)$position_lvl_to,
				(string)$post_desc_to,
				(string)$branch_name_to,
				(string)$proj_assigned_to,
				(string)$proj_name_to,
				(string)$emp_code
			));


			// Update employee probation status
			$sql2 = "UPDATE employee_record 
						SET dept_code = ? , dept_des = ?, div_code= ?, div_des =?, sect_code = ? , sect_des = ? 
						WHERE emp_code = ?";
			$stmt2 = $db->prepare($sql2);
			$stmt2->execute(array(
				(int)$dept_des_id_to,
				(string)$dept_des_to,
				(int)$div_des_id_to,
				(string)$div_des_to,
				(int)$sect_des_id_to,
				(string)$sect_des_to,
				(string)$emp_code
			));

				// Prepare success response
				$response = array(
					'status' => 'success',
					'message' => 'Data updated successfully.'
				);
			} catch (PDOException $e) {
				// Handle database errors
				$response =  array(
					'status' => 'error',
					'message' => 'Database error: ' . $e->getMessage()
				);
			}
	}
	else if($status == '3' && $type == "RECLASSIFICATION" ){
			
		try {


			$salaryRemarks = 'RECLASSIFICATION';
			$db = getConnection();

		
			
			// Update employee probation status
			$sql2 = "UPDATE comp201 
						SET position_lvl = ? ,post_desc = ?, emp_branch= ?, proj_assigned =?, proj_name = ? 
						WHERE emp_code = ?";
			$stmt2 = $db->prepare($sql2);
			$stmt2->execute(array(
				(string)$position_lvl_to,
				(string)$post_desc_to,
				(string)$branch_name_to,
				(string)$proj_assigned_to,
				(string)$proj_name_to,
				(string)$emp_code
			));


			// Update employee probation status
			$sql2 = "UPDATE employee_record 
						SET dept_code = ? , dept_des = ?, div_code= ?, div_des =?, sect_code = ? , sect_des = ? 
						WHERE emp_code = ?";
			$stmt2 = $db->prepare($sql2);
			$stmt2->execute(array(
				(int)$dept_des_id_to,
				(string)$dept_des_to,
				(int)$div_des_id_to,
				(string)$div_des_to,
				(int)$sect_des_id_to,
				(string)$sect_des_to,
				(string)$emp_code
			));

				// Prepare success response
				$response = array(
					'status' => 'success',
					'message' => 'Data updated successfully.'
				);
			} catch (PDOException $e) {
				// Handle database errors
				$response =  array(
					'status' => 'error',
					'message' => 'Database error: ' . $e->getMessage()
				);
			}
	}else if($status == '3' && $type == "SALARY ADJUSTMENT" ){
			
		try {


			$salaryRemarks = 'SALARY ADJUSTMENT';
			$db = getConnection();

			// Insert into salary history
			$sql1 = "INSERT INTO emp_salary_history(emp_code, date_effect, basic_pay, remarks, updated_by, updated_dt) 
						VALUES(?, ?, ?, ?, ?, ?)";
			$stmt1 = $db->prepare($sql1);
			$stmt1->execute(array(
				(string)$emp_code,
				(string)convertDate($effectivity_date),
				(string)$salary_to,
				(string)$salaryRemarks,
				(string)$system,
				(string)$updated_at
			));

				// Prepare success response
				$response = array(
					'status' => 'success',
					'message' => 'Data updated successfully.'
				);
			} catch (PDOException $e) {
				// Handle database errors
				$response =  array(
					'status' => 'error',
					'message' => 'Database error: ' . $e->getMessage()
				);
			}
	}
	
	
	

	if($status== '0'){
		$approverID = $dept_head_approved_by;
	}else if ($status =='1'){
		$approverID = $hr_reviewed_by;
	}else if ($status == '2'){
		$approverID = $vp_finance_approved_by;
	}else{
		$approverID = $requested_by;
	}
	
	$reviewerID = $hr_reviewed_by;
	$requesterID = $requested_by;


	updatePmaFormApproval($status,$userCode,$form_ref);

	
	emailPmaForApproval($status,$type,$emp_fname,$emp_mid,$emp_lname,$emp_suffix,$requesterID,$approverID,$reviewerID,$emp_code,$position_lvl_to);
	
	// Return response as JSON
	// echo json_encode($response);
}
}


function updatePmaFormApproval($status,$userCode,$pma_id){
	try {

		$client_ip = getClientIP();
		$current_datetime = date('Y-m-d H:i:s'); // Get current timestamp

		// Determine which fields to update based on status
		if ($status == 1) {
			$sql = "UPDATE pma_approval_log 
					SET dept_ip = '".$client_ip."', 
						dept_approved_datetime = '".$current_datetime."', 
						dept_approver = '".$userCode."' 
					WHERE pma_id = '".$pma_id."'";
		} else if ($status == 2) {
			$sql = "UPDATE pma_approval_log 
					SET hr_ip = '".$client_ip."', 
						hr_approved_datetime = '".$current_datetime."', 
						hr_reviewer = '".$userCode."' 
					WHERE pma_id = '".$pma_id."'";
		} else if ($status == 3) {
			$sql = "UPDATE pma_approval_log 
					SET vp_ip = '".$client_ip."', 
						vp_approved_datetime = '".$current_datetime."', 
						vp_approver = '".$userCode."' 
					WHERE pma_id = '".$pma_id."'";
		} else if ($status == 0) {
			$sql = "UPDATE pma_approval_log 
					SET div_ip = '".$client_ip."', 
						div_approved_datetime = '".$current_datetime."', 
						div_approver = '".$userCode."' 
					WHERE pma_id = '".$pma_id."'";
		} else {
			echo "Invalid status";
			return;
		}

		// Database connection
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute();

		$db=null;
	
	} catch (PDOException $e) {
		echo "Error: " . $e->getMessage();
	}
	
}

function insertPMA() {
    $app = Slim::getInstance();   
    $app->response()->header("Content-Type", "application/json");
    
    // Get JSON input from request body
    $post = json_decode($app->request()->getBody());
    $data = get_object_vars($post);

	$pmaType = $data['pmaType'];
	$pmaMoveDate = $data['pmaMoveDate'];
	$pmaRemarks = $data['pmaRemarks'];
	$pmaIdNo = $data['pmaIdNo'];
	try{
		$data = array();
			$sqlInsert="INSERT INTO employee_pma(id_no, move_date, pma_type, remarks) VALUES(?, ?, ?, ?)";
			$db3 = getConnection();
			$stmt3 = $db3->prepare($sqlInsert);
			$stmt3->execute(array(
				$pmaIdNo,
				convertDate($pmaMoveDate),
				$pmaType,
				$pmaRemarks
			));
			$data["message"] = "success";
			$db3 = null;
		
		
	}
	catch(PDOException $e){
		$data["message"] = "Error: " . $e;
	}

	echo json_encode($data);



}


function insertPmaForm() {
    $app = Slim::getInstance();   
    $app->response()->header("Content-Type", "application/json");
    
    // Get JSON input from request body
    $post = json_decode($app->request()->getBody());
    $data = get_object_vars($post);
	$isTemp  = 0;
	$userName ='';
	if($data['type'] == 'NEW HIRE'){
		$userName = $data['userName'];
	}
	
    // Extract values from the request
	$form_num = $data['form_num'];
	$form_ref = $data['form_ref'];
    $emp_code = $data['emp_code'];
    $emp_company = $data['emp_company'];
    $emp_fname = $data['emp_fname'];
    $emp_mid = $data['emp_mid'];
    $emp_lname = $data['emp_lname'];
	$emp_suffix = $data['emp_suffix'];
    $emp_position = $data['emp_position'];
    $post_desc = $data['post_desc'];
    $position_lvl = $data['position_lvl'];
    $branch_name = $data['branch_name'];
    $proj_assigned = $data['proj_assigned'];
    $emp_probi = $data['emp_probi'];
	$emp_probi_to = $data['emp_probi_to'];
    $proj_name = $data['proj_name'];
    $emp_status = $data['emp_status'];
    $emp_hdate = convertDate($data['emp_hdate']);
    $dept_des = $data['dept_des'];
    $div_des = $data['div_des'];
	$sect_des = $data['sect_des'];
	$dept_des_id = $data['dept_des_id'];
    $div_des_id = $data['div_des_id'];
	$sect_des_id = $data['sect_des_id'];
	$rank = $data['rank'];

    // Handle duplicated fields (_to)
    $emp_position_to = $data['emp_position_to'];
    $post_desc_to = $data['post_desc_to'];
    $position_lvl_to = $data['position_lvl_to'];
    $branch_name_to = $data['branch_name_to'];
    $proj_assigned_to = $data['proj_assigned_to'];
    $proj_name_to = $data['proj_name_to'];
    $emp_status_to = $data['emp_status_to'];
    $dept_des_to = $data['dept_des_to'];
    $div_des_to = $data['div_des_to'];
	$sect_des_to = $data['sect_des_to'];
	$dept_des_id_to = $data['dept_des_id_to'];
    $div_des_id_to = $data['div_des_id_to'];
	$sect_des_id_to = $data['sect_des_id_to'];
	$rank_to = $data['rank_to'];

    // Other fields
    $effectivity_date = convertDate($data['effectivity_date']);
    $pmes = $data['pmes'];
    $cost_center_from = $data['cost_center_from'];
	$cost_center_to = $data['cost_center_to'];
    $salary_from = $data['salary_from'];
    $salary_to = $data['salary_to'];

    // Additional approver fields
    $dept_head_approved_by = $data['dept_head_approved_by'];
    $hr_reviewed_by = $data['hr_reviewed_by'];
    $vp_finance_approved_by = $data['vp_finance_approved_by'];
	$requested_by = $data['requested_by'];
	$type = $data['type'];
	$status = $data['status'];
	$empType = $data['employment_type'];
	$remarks = $data['remarks'];

	if($data['is_temp']){
		$isTemp  = $data['is_temp'];
	}else{
		$isTemp  = 0;
	}


	

		    // SQL insert query
			$sql = "INSERT INTO pma_form (
                status,type,emp_code, emp_company, emp_fname, emp_mid, emp_lname, emp_position, post_desc, position_lvl, 
                branch_name, proj_assigned, emp_probi,emp_probi_to, proj_name, emp_status, emp_hdate, dept_des, div_des,
                emp_position_to, post_desc_to, position_lvl_to, branch_name_to, proj_assigned_to, proj_name_to, 
                emp_status_to,  dept_des_to, div_des_to, effectivity_date, pmes, cost_center_from, cost_center_to, salary_from, 
                salary_to,requested_by, dept_head_approved_by, hr_reviewed_by, vp_finance_approved_by, date_created, updated_at, sect_des, sect_des_to,sect_des_id,div_des_id,dept_des_id,sect_des_id_to,div_des_id_to,dept_des_id_to,rank,rank_to,form_num,form_ref,employment_type,remarks,is_temp,emp_suffix) 
            VALUES (
				:status,:type,:emp_code, :emp_company, :emp_fname, :emp_mid, :emp_lname, :emp_position, :post_desc, :position_lvl, 
                :branch_name, :proj_assigned, :emp_probi,:emp_probi_to, :proj_name, :emp_status, :emp_hdate, :dept_des, :div_des,
                :emp_position_to, :post_desc_to, :position_lvl_to, :branch_name_to, :proj_assigned_to, :proj_name_to, 
                :emp_status_to, :dept_des_to, :div_des_to, :effectivity_date, :pmes, :cost_center_from,:cost_center_to, 
                :salary_from, :salary_to, :requested_by,:dept_head_approved_by, :hr_reviewed_by, :vp_finance_approved_by, GETDATE(), GETDATE(),:sect_des,:sect_des_to,:sect_des_id,:div_des_id,:dept_des_id,:sect_des_id_to,:div_des_id_to,:dept_des_id_to,:rank,:rank_to,:form_num,:form_ref,:employment_type,:remarks,:is_temp,:emp_suffix)";
	
							

				// Database connection
				$db = getConnection();
				$stmt = $db->prepare($sql);

				// Bind parameters
				$stmt->bindParam(':form_num', $form_num);
				$stmt->bindParam(':form_ref', $form_ref);
				$stmt->bindParam(':emp_code', $emp_code);
				$stmt->bindParam(':emp_company', $emp_company);
				$stmt->bindParam(':emp_fname', $emp_fname);
				$stmt->bindParam(':emp_mid', $emp_mid);
				$stmt->bindParam(':emp_lname', $emp_lname);
				$stmt->bindParam(':emp_suffix', $emp_suffix);
				$stmt->bindParam(':emp_position', $emp_position);
				$stmt->bindParam(':post_desc', $post_desc);
				$stmt->bindParam(':position_lvl', $position_lvl);
				$stmt->bindParam(':branch_name', $branch_name);
				$stmt->bindParam(':proj_assigned', $proj_assigned);
				$stmt->bindParam(':emp_probi', $emp_probi);
				$stmt->bindParam(':emp_probi_to', $emp_probi_to);
				$stmt->bindParam(':proj_name', $proj_name);
				$stmt->bindParam(':emp_status', $emp_status);
				$stmt->bindParam(':emp_hdate', $emp_hdate);
				$stmt->bindParam(':dept_des', $dept_des);
				$stmt->bindParam(':div_des', $div_des);
				$stmt->bindParam(':sect_des', $sect_des);
				$stmt->bindParam(':dept_des_id', $dept_des_id);
				$stmt->bindParam(':div_des_id', $div_des_id);
				$stmt->bindParam(':sect_des_id', $sect_des_id);
				$stmt->bindParam(':rank', $rank);

				// Duplicate fields (_to)
				$stmt->bindParam(':emp_position_to', $emp_position_to);
				$stmt->bindParam(':post_desc_to', $post_desc_to);
				$stmt->bindParam(':position_lvl_to', $position_lvl_to);
				$stmt->bindParam(':branch_name_to', $branch_name_to);
				$stmt->bindParam(':proj_assigned_to', $proj_assigned_to);
				$stmt->bindParam(':proj_name_to', $proj_name_to);
				$stmt->bindParam(':emp_status_to', $emp_status_to);
				$stmt->bindParam(':dept_des_to', $dept_des_to);
				$stmt->bindParam(':div_des_to', $div_des_to);
				$stmt->bindParam(':sect_des_to', $sect_des_to);
				$stmt->bindParam(':dept_des_id_to', $dept_des_id_to);
				$stmt->bindParam(':div_des_id_to', $div_des_id_to);
				$stmt->bindParam(':sect_des_id_to', $sect_des_id_to);
				$stmt->bindParam(':rank_to', $rank_to);


				// Other fields
				$stmt->bindParam(':effectivity_date', $effectivity_date);
				$stmt->bindParam(':pmes', $pmes);
				$stmt->bindParam(':cost_center_from', $cost_center_from);
				$stmt->bindParam(':cost_center_to', $cost_center_to);
				$stmt->bindParam(':salary_from', $salary_from);
				$stmt->bindParam(':salary_to', $salary_to);

				// Approver fields
				$stmt->bindParam(':dept_head_approved_by', $dept_head_approved_by);
				$stmt->bindParam(':hr_reviewed_by', $hr_reviewed_by);
				$stmt->bindParam(':vp_finance_approved_by', $vp_finance_approved_by);
				$stmt->bindParam(':requested_by', $requested_by);
				$stmt->bindParam(':type', $type);
				$stmt->bindParam(':status', $status);
				$stmt->bindParam(':employment_type', $empType);
				$stmt->bindParam(':remarks', $remarks);
				$stmt->bindParam(':is_temp', $isTemp);
				// Execute the statement
				
				
			if($stmt->execute()){

					if($status== '0'){
						$approverID = $dept_head_approved_by;
					}else if ($status =='1'){
						$approverID = $hr_reviewed_by;
					}else if ($status == '2'){
						$approverID = $vp_finance_approved_by;
					}else if ($status =='5'){
						$approverID = $requested_by;
					}

					if ($type == "NEW HIRE") {
						$sql = "UPDATE app_personal_data 
								SET app_salary = '".$salary_from."', 
									remarks = '".$remarks."', 
									pma_id = '".$form_ref."' ,
									app_status = 'FP' ,
									inserted_by = '".$userName."',
									effectivity_date = '".$effectivity_date."'
								WHERE applicant_id = '".$emp_code."'";
									// Database connection
								
								$db = getConnection();
								$stmt = $db->prepare($sql);
								$stmt->execute();
					} 
					
					
					$requesterID = $requested_by;
					$reviewerID = $hr_reviewed_by;

					insertPmaApproval($form_ref,$status,$type);

					emailPmaForApproval($status,$type,$emp_fname,$emp_mid,$emp_lname,$emp_suffix,$requesterID,$approverID,$reviewerID,$emp_code,"");
			}
			

}

function insertPmaApproval($pma_id,$status,$type){

		$div_ip = getClientIP();
		
		if($status== '5'){
			$sql = "INSERT INTO pma_approval_log ( div_ip,pma_id  ) VALUES (:div_ip,:pma_id)";
			   
			// Database connection
			$db =null;
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->bindParam(':div_ip', $div_ip);
			$stmt->bindParam(':pma_id', $pma_id);
			
			// Execute the statement
			$stmt->execute();

		}else if ($status =='0' && $type == "NEW HIRE"){
			$sql = "INSERT INTO pma_approval_log ( div_ip,pma_id,div_approved_datetime  ) VALUES (:div_ip,:pma_id,GETDATE())";
			   
			// Database connection
			$db =null;
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->bindParam(':div_ip', $div_ip);
			$stmt->bindParam(':pma_id', $pma_id);
			
			// Execute the statement
			$stmt->execute();
		}
			
			
			
		else{
			$sql = "INSERT INTO pma_approval_log ( dept_ip,pma_id  ) VALUES (:dept_ip,:pma_id)";
			   
			// Database connection
			$db =null;
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->bindParam(':dept_ip', $dept_ip);
			$stmt->bindParam(':pma_id', $pma_id);
			
			// Execute the statement
			$stmt->execute();
		}
    

}

function getClientIP() {
    if (!empty($_SERVER['HTTP_CLIENT_IP'])) {
        return $_SERVER['HTTP_CLIENT_IP']; // IP from shared internet
    } elseif (!empty($_SERVER['HTTP_X_FORWARDED_FOR'])) {
        return $_SERVER['HTTP_X_FORWARDED_FOR']; // IP from proxy
    } else {
        return $_SERVER['REMOTE_ADDR']; // Default IP
    }
}



function emailPmaForApproval($status,$appType,$emp_fname,$emp_mid,$emp_lname,$emp_suffix,$requesterID,$approverID,$reviewerId,$emp_code,$position_lvl_to){

	$ccPayroll1 = "";
	$ccPayroll2 = "";
	if ($position_lvl_to < 7) {
		$ccPayroll1 = "payroll@aspacphils.com.ph";
	} else if ($position_lvl_to >= 7 && $position_lvl_to < 9) {
		$ccPayroll1 = "rolando_canizares@aspacphils.com.ph";
		$ccPayroll2 = "rolando_canizares@superhawk.com.ph";
	} else if ($position_lvl_to >= 9 && $position_lvl_to < 11) {
		$ccPayroll1 = "eve.ramos@aspacphils.com.ph";
	} else if ($position_lvl_to >= 11) {
		$ccPayroll1 = "vangiecb@aspacphils.com.ph";
	}
	
	
	$fName = $emp_fname;
	$mName = $emp_mid;
	$lName = $emp_lname;
	$suffix = $emp_suffix;
	$empCode = $emp_code;
	$type = $appType;
	$reviewerID = $reviewerId;
	
	$emailTo = "no-reply@aspacphils.com.ph";
	
	$response = '';
	
	
	$dateToday = date('Y-m-d');

	$bcc = "no-reply@aspacphils.com.ph";
	$cc ='';
	// $cc = 'no-reply@aspacphils.com.ph';
	
	
	

	$sql = "SELECT emp_comp_mail from emp201 WHERE emp_code = '".$approverID."'";

	try {
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		$row = $stmt->fetch();

		$emailTo = $row['emp_comp_mail'];

	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	if(!$emailTo){
		$emailTo = "no-reply@aspacphils.com.ph";
	}


	$sql = "SELECT emp_comp_mail from emp201 WHERE emp_code = '".$reviewerID."'";

	try {
		$db=null;
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		$row = $stmt->fetch();

		$cc = $row['emp_comp_mail'];

	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	if(!$cc){
		$cc = "no-reply@aspacphils.com.ph";
	}

	if($status < 2 || $status == 5){
		$subject = 'HRIS+: Personnel Movement Approval Required';
		$message = "
					<html>
					<body>
						<p>Your approval is required in order to continue the processing of the personnel movement below:</p>
						
						<p><strong>Personnel Movement Type:</strong> <span style='font-weight: bold;'>$type</span></p>
						<p><strong>Employee ID No:</strong> <span style='font-weight: bold;'>$empCode</span></p>
						<p><strong>Employee Name:</strong> <span style='font-weight: bold;'>$lName, $fName $suffix, $mName</span></p>

						<p><strong>INTRANET</strong> - If you are in the Paranaque head office and have access to its local area network, access your self-service portal via: <br>
							<a href='http://192.168.1.11/HRIS-Plus-Version-2.0/#/login' 
							style='color: #007BFF; text-decoration: none; font-weight: bold;'>http://192.168.1.11/HRIS-Plus-Version-2.0/#/login</a>
						</p>

						<p><strong>INTERNET</strong> - If you are outside the office and have access to the internet, please login to your self-service portal via:<br>
							<a href='http://hris.aspacphils.com.ph/HRIS-Plus-Version-2.0/#/login' 
							style='color: #007BFF; text-decoration: none; font-weight: bold;'>http://hris.aspacphils.com.ph/HRIS-Plus-Version-2.0/#/login</a>
						</p>

						<p style='color: red; font-style: italic;'>This mailbox is not monitored. Please do not reply to this message.</p>
					</body>
					</html>";
	}else if($status == 3 ){
		$subject = 'HRIS+: Personnel Movement Fully Approved';
		$message = "
					<html>
					<body>
						<p>The approval process of the personnel movement below has been <strong>completed</strong>:</p>
						
						<p><strong>Personnel Movement Type:</strong> <span style='font-weight: bold;'>$type</span></p>
						<p><strong>Employee ID No:</strong> <span style='font-weight: bold;'>$empCode</span></p>
						<p><strong>Employee Name:</strong> <span style='font-weight: bold;'>$lName, $fName $suffix, $mName</span></p>

						<p><strong>INTRANET</strong> - If you are in the Paranaque head office and have access to its local area network, access your self-service portal via: <br>
							<a href='http://192.168.1.11/HRIS-Plus-Version-2.0/#/login' 
							style='color: #007BFF; text-decoration: none; font-weight: bold;'>http://192.168.1.11/HRIS-Plus-Version-2.0/#/login</a>
						</p>

						<p><strong>INTERNET</strong> - If you are outside the office and have access to the internet, please login to your self-service portal via:<br>
							<a href='http://hris.aspacphils.com.ph/HRIS-Plus-Version-2.0/#/login' 
							style='color: #007BFF; text-decoration: none; font-weight: bold;'>http://hris.aspacphils.com.ph/HRIS-Plus-Version-2.0/#/login</a>
						</p>

						<p style='color: red; font-style: italic;'>This mailbox is not monitored. Please do not reply to this message.</p>
					</body>
					</html>";
	}else {
		$subject = 'HRIS+: Personnel Movement Was Disapproved';
		$message = "
					<html>
					<body>
						<p>The personnel movement below was disapproved:</p>
						
						<p><strong>Personnel Movement Type:</strong> <span style='font-weight: bold;'>$type</span></p>
						<p><strong>Employee ID No:</strong> <span style='font-weight: bold;'>$empCode</span></p>
						<p><strong>Employee Name:</strong> <span style='font-weight: bold;'>$lName, $fName $suffix, $mName</span></p>

						<p><strong>INTRANET</strong> - If you are in the Paranaque head office and have access to its local area network, access your self-service portal via: <br>
							<a href='http://192.168.1.11/HRIS-Plus-Version-2.0/#/login' 
							style='color: #007BFF; text-decoration: none; font-weight: bold;'>http://192.168.1.11/HRIS-Plus-Version-2.0/#/login</a>
						</p>

						<p><strong>INTERNET</strong> - If you are outside the office and have access to the internet, please login to your self-service portal via:<br>
							<a href='http://hris.aspacphils.com.ph/HRIS-Plus-Version-2.0/#/login' 
							style='color: #007BFF; text-decoration: none; font-weight: bold;'>http://hris.aspacphils.com.ph/HRIS-Plus-Version-2.0/#/login</a>
						</p>

						<p style='color: red; font-style: italic;'>This mailbox is not monitored. Please do not reply to this message.</p>
					</body>
					</html>";
	}

	

	$headers = "From: no-reply@aspacphils.com.ph" . "\r\n";
	$headers .= "Reply-To: ". $emailTo . "\r\n";
	$headers .= "MIME-Version: 1.0\r\n";
	$headers .= "Content-Type: text/html; charset=ISO-8859-1\r\n";


	if ($status == '4') {
		$headers .= "Cc: $cc\r\n";
	}else if($status == '3'){
		$headers .= "Cc: $cc, $ccPayroll1, $ccPayroll2\r\n";
	}


	$headers .= "Bcc: ". $bcc . "\r\n";

	if(mail($emailTo, $subject, $message, $headers)){

			// Prepare response
			$response = array();
			$response['status'] = 'success';
			$response['message'] = 'Data inserted successfully.';

			// Return response as JSON
			echo json_encode($response);
	}else{
		// $response = "You have successfuly recieved the PR Request. <br/> Email Not Sent to the approver, Invalid email address";


	}

	// echo json_encode(utf8ize($response));
}


function getPmaFormList(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$formType = $data['formType'];
	$userCode = $data['requestedBy'];

	$datas = array();

	try {

		if($formType == 'APPROVALS'){
			$sql = "SELECT 
					(SELECT emp_name from employee_record where employee_record.emp_code = pma_form.requested_by ) as requester_name,
					(SELECT ISNULL(emp_fname, '') + ' ' + 
							ISNULL(LEFT(emp_mi, 1) + '.', '') + ' ' + 
							ISNULL(emp_lname, '') 
					FROM employee_record 
					WHERE employee_record.emp_code = pma_form.requested_by) 
					AS requester_name,

					(SELECT ISNULL(emp_fname, '') + ' ' + 
							ISNULL(LEFT(emp_mi, 1) + '.', '') + ' ' + 
							ISNULL(emp_lname, '') 
					FROM employee_record 
					WHERE employee_record.emp_code = pma_form.dept_head_approved_by) 
					AS dept_head_name,

					(SELECT ISNULL(emp_fname, '') + ' ' + 
							ISNULL(LEFT(emp_mi, 1) + '.', '') + ' ' + 
							ISNULL(emp_lname, '') 
					FROM employee_record 
					WHERE employee_record.emp_code = pma_form.hr_reviewed_by) 
					AS hr_name, 
					* from pma_form where (requested_by='".$userCode."' AND status ='5') OR (dept_head_approved_by='".$userCode."' AND status ='0') OR (hr_reviewed_by ='".$userCode."' AND status ='1') OR (vp_finance_approved_by='".$userCode."' AND status ='2') ORDER BY id desc";
		}else if($formType == 'APPLICATIONS'){
			$sql = "SELECT
					(SELECT emp_name from employee_record where employee_record.emp_code = pma_form.requested_by ) as requester_name,
					(SELECT ISNULL(emp_fname, '') + ' ' + 
							ISNULL(LEFT(emp_mi, 1) + '.', '') + ' ' + 
							ISNULL(emp_lname, '') 
					FROM employee_record 
					WHERE employee_record.emp_code = pma_form.vp_finance_approved_by) 
					AS vp_name,

					(SELECT ISNULL(emp_fname, '') + ' ' + 
							ISNULL(LEFT(emp_mi, 1) + '.', '') + ' ' + 
							ISNULL(emp_lname, '') 
					FROM employee_record 
					WHERE employee_record.emp_code = pma_form.dept_head_approved_by) 
					AS dept_head_name,

					(SELECT ISNULL(emp_fname, '') + ' ' + 
							ISNULL(LEFT(emp_mi, 1) + '.', '') + ' ' + 
							ISNULL(emp_lname, '') 
					FROM employee_record 
					WHERE employee_record.emp_code = pma_form.hr_reviewed_by) 
					AS hr_name, 
					* from pma_form where requested_by='".$userCode."'AND status < 5 AND type != 'NEW HIRE'	  ORDER BY id desc";
		}else if($formType == 'REGULARIZATION'){
			$sql = "SELECT * from pma_form where type='".$formType."' AND requested_by='".$userCode."' ORDER BY id desc";
		}else if($formType == 'TRANSFER'){
			$sql = "SELECT * from pma_form where type='".$formType."' AND requested_by='".$userCode."' ORDER BY id desc";
		}else{
			$sql = "SELECT * from pma_form where  requested_by='".$userCode."' ORDER BY id desc";
		}

		$db = getConnection();
		$stmt = $db->query($sql);
		$stmt->execute();


		while($row = $stmt->fetch(PDO::FETCH_ASSOC)){
			// For APPROVALS, fetch additional data from setup_employee_others
			if($formType == 'APPROVALS') {
				$emp_code = $row['emp_code'];
				$emp_company = $row['emp_company'];
				
				if (!empty($emp_code)) {
					try {
						$payroll_conn = null;
						
						// Use specific payroll connection functions based on company
						if ($emp_company == 'ASPAC INTERNATIONAL INC.') {
							$payroll_conn = payroll_aspac();
						} elseif ($emp_company == 'SUPERHAWK LOGISTICS INC.') {
							$payroll_conn = payroll_superhawk();
						} elseif ($emp_company == 'ALKHEMY PROPERTIES INC.') {
							$payroll_conn = payroll_alkemy();
						}
						
						if ($payroll_conn) {
							$payroll_sql = "SELECT allowance, taxable_allowance FROM setup_employee_others WHERE emp_code = ?";
							$payroll_stmt = $payroll_conn->prepare($payroll_sql);
							$payroll_stmt->execute(array($emp_code));
							$employee_others = $payroll_stmt->fetch(PDO::FETCH_ASSOC);
							
							// Add the allowance data directly to the row
							if ($employee_others) {
								$row['allowance_from'] = intval($employee_others['allowance']);
								$row['is_taxable_from'] = $employee_others['taxable_allowance'];
							} else {
								$row['allowance_from'] = 0;
								$row['is_taxable_from'] = 0;
							}
						} else {
							$row['allowance_from'] = 0;
							$row['is_taxable_from'] = 0;
						}
						
					} catch(PDOException $e) {
						// If query fails, just add 0 and continue
						$row['allowance_from'] = 0;
						$row['is_taxable_from'] = 0;
						error_log("Error fetching setup_employee_others for emp_code $emp_code: " . $e->getMessage());
					}
				} else {
					$row['allowance_from'] = 0;
					$row['is_taxable_from'] = 0;
				}
			}
			
			$datas[] = $row;
		}


	} catch(PDOException $e) {
		$datas["message"] = "Error: " . $e->getMessage();
	}

	echo json_encode(utf8ize($datas));
}


function getPmaReportList(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$formType = $data['formType'];
	$userCode = $data['requestedBy'];
	$status = $data['status'];

	$datas = array();

	try {

		if($formType=="All"){
			if($status == "6"){
				$sql = "SELECT 
						 (SELECT 
							CONCAT(
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_house_no, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_house_no END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_bldng_name, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_bldng_name END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_street, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_street END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_subd, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_subd END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_brngy, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_brngy END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_city, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_city END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_prov, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_prov END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_zip, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_zip END)
						FROM emp201 WHERE emp_code = pma_form.emp_code) AS emp_address,

						(SELECT ISNULL(emp_fname, '') + ' ' + 
								ISNULL(LEFT(emp_mi, 1) + '.', '') + ' ' + 
								ISNULL(emp_lname, '') 
						FROM employee_record 
						WHERE employee_record.emp_code = pma_form.requested_by) 
						AS requester_name,

						(SELECT ISNULL(emp_fname, '') + ' ' + 
								ISNULL(LEFT(emp_mi, 1) + '.', '') + ' ' + 
								ISNULL(emp_lname, '') 
						FROM employee_record 
						WHERE employee_record.emp_code = pma_form.dept_head_approved_by) 
						AS dept_head_name,

						(SELECT ISNULL(emp_fname, '') + ' ' + 
								ISNULL(LEFT(emp_mi, 1) + '.', '') + ' ' + 
								ISNULL(emp_lname, '') 
						FROM employee_record 
						WHERE employee_record.emp_code = pma_form.hr_reviewed_by) 
						AS hr_name,
						(SELECT ISNULL(emp_fname, '') + ' ' + 
							ISNULL(LEFT(emp_mi, 1) + '.', '') + ' ' + 
							ISNULL(emp_lname, '') 
						FROM employee_record 
						WHERE employee_record.emp_code = pma_form.vp_finance_approved_by) 
						AS vp_name,

						(SELECT ISNULL(emp_fname, '') + ' ' + 
							ISNULL(LEFT(emp_mi, 1) + '.', '') + ' ' + 
							ISNULL(emp_lname, '') 
						FROM employee_record 
						WHERE employee_record.emp_code = (SELECT div_head_id FROM division_head WHERE div_id = '64')) 
						AS c_hr_name,
						
						 * from pma_form order by id desc";
			}else if($status == "0" || $status == "5"){
				$sql = "SELECT 
				(SELECT 
							CONCAT(
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_house_no, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_house_no END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_bldng_name, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_bldng_name END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_street, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_street END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_subd, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_subd END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_brngy, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_brngy END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_city, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_city END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_prov, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_prov END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_zip, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_zip END)
						FROM emp201 WHERE emp_code = pma_form.emp_code) AS emp_address,
						
						(SELECT ISNULL(emp_fname, '') + ' ' + 
								ISNULL(LEFT(emp_mi, 1) + '.', '') + ' ' + 
								ISNULL(emp_lname, '') 
						FROM employee_record 
						WHERE employee_record.emp_code = pma_form.requested_by) 
						AS requester_name,

						(SELECT ISNULL(emp_fname, '') + ' ' + 
								ISNULL(LEFT(emp_mi, 1) + '.', '') + ' ' + 
								ISNULL(emp_lname, '') 
						FROM employee_record 
						WHERE employee_record.emp_code = pma_form.dept_head_approved_by) 
						AS dept_head_name,

						(SELECT ISNULL(emp_fname, '') + ' ' + 
								ISNULL(LEFT(emp_mi, 1) + '.', '') + ' ' + 
								ISNULL(emp_lname, '') 
						FROM employee_record 
						WHERE employee_record.emp_code = pma_form.hr_reviewed_by) 
						AS hr_name,
						(SELECT ISNULL(emp_fname, '') + ' ' + 
							ISNULL(LEFT(emp_mi, 1) + '.', '') + ' ' + 
								ISNULL(emp_lname, '') 
						FROM employee_record 
						WHERE employee_record.emp_code = pma_form.vp_finance_approved_by) 
						AS vp_name,

						(SELECT ISNULL(emp_fname, '') + ' ' + 
							ISNULL(LEFT(emp_mi, 1) + '.', '') + ' ' + 
							ISNULL(emp_lname, '') 
						FROM employee_record 
						WHERE employee_record.emp_code = (SELECT div_head_id FROM division_head WHERE div_id = '64')) 
						AS c_hr_name,
						

						* from pma_form where (status = '0' AND type !='NEW HIRE') OR  status = '5'  order by id desc";
			}else if($status == "7"){
				$sql = "SELECT 
				(SELECT 
							CONCAT(
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_house_no, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_house_no END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_bldng_name, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_bldng_name END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_street, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_street END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_subd, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_subd END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_brngy, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_brngy END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_city, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_city END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_prov, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_prov END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_zip, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_zip END)
						FROM emp201 WHERE emp_code = pma_form.emp_code) AS emp_address,
						
						(SELECT ISNULL(emp_fname, '') + ' ' + 
								ISNULL(LEFT(emp_mi, 1) + '.', '') + ' ' + 
								ISNULL(emp_lname, '') 
						FROM employee_record 
						WHERE employee_record.emp_code = pma_form.requested_by) 
						AS requester_name,

						(SELECT ISNULL(emp_fname, '') + ' ' + 
								ISNULL(LEFT(emp_mi, 1) + '.', '') + ' ' + 
								ISNULL(emp_lname, '') 
						FROM employee_record 
						WHERE employee_record.emp_code = pma_form.dept_head_approved_by) 
						AS dept_head_name,

						(SELECT ISNULL(emp_fname, '') + ' ' + 
								ISNULL(LEFT(emp_mi, 1) + '.', '') + ' ' + 
								ISNULL(emp_lname, '') 
						FROM employee_record 
						WHERE employee_record.emp_code = pma_form.hr_reviewed_by) 
						AS hr_name,
						(SELECT ISNULL(emp_fname, '') + ' ' + 
							ISNULL(LEFT(emp_mi, 1) + '.', '') + ' ' + 
								ISNULL(emp_lname, '') 
						FROM employee_record 
						WHERE employee_record.emp_code = pma_form.vp_finance_approved_by) 
						AS vp_name,

						(SELECT ISNULL(emp_fname, '') + ' ' + 
							ISNULL(LEFT(emp_mi, 1) + '.', '') + ' ' + 
							ISNULL(emp_lname, '') 
						FROM employee_record 
						WHERE employee_record.emp_code = (SELECT div_head_id FROM division_head WHERE div_id = '64')) 
						AS c_hr_name,
						

						* from pma_form where status = '0' AND type = 'NEW HIRE' order by id desc";
			}else{
				$sql = "SELECT 
				(SELECT 
							CONCAT(
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_house_no, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_house_no END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_bldng_name, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_bldng_name END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_street, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_street END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_subd, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_subd END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_brngy, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_brngy END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_city, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_city END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_prov, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_prov END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_zip, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_zip END)
						FROM emp201 WHERE emp_code = pma_form.emp_code) AS emp_address,
						
						(SELECT ISNULL(emp_fname, '') + ' ' + 
								ISNULL(LEFT(emp_mi, 1) + '.', '') + ' ' + 
								ISNULL(emp_lname, '') 
						FROM employee_record 
						WHERE employee_record.emp_code = pma_form.requested_by) 
						AS requester_name,

						(SELECT ISNULL(emp_fname, '') + ' ' + 
								ISNULL(LEFT(emp_mi, 1) + '.', '') + ' ' + 
								ISNULL(emp_lname, '') 
						FROM employee_record 
						WHERE employee_record.emp_code = pma_form.dept_head_approved_by) 
						AS dept_head_name,

						(SELECT ISNULL(emp_fname, '') + ' ' + 
								ISNULL(LEFT(emp_mi, 1) + '.', '') + ' ' + 
								ISNULL(emp_lname, '') 
						FROM employee_record 
						WHERE employee_record.emp_code = pma_form.hr_reviewed_by) 
						AS hr_name,
						(SELECT ISNULL(emp_fname, '') + ' ' + 
							ISNULL(LEFT(emp_mi, 1) + '.', '') + ' ' + 
								ISNULL(emp_lname, '') 
						FROM employee_record 
						WHERE employee_record.emp_code = pma_form.vp_finance_approved_by) 
						AS vp_name,

						(SELECT ISNULL(emp_fname, '') + ' ' + 
							ISNULL(LEFT(emp_mi, 1) + '.', '') + ' ' + 
							ISNULL(emp_lname, '') 
						FROM employee_record 
						WHERE employee_record.emp_code = (SELECT div_head_id FROM division_head WHERE div_id = '64')) 
						AS c_hr_name,
						

						* from pma_form where status = '".$status."' order by id desc";
			}
		}else{
			if($status == "6"){
				$sql = "SELECT
				(SELECT 
							CONCAT(
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_house_no, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_house_no END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_bldng_name, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_bldng_name END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_street, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_street END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_subd, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_subd END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_brngy, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_brngy END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_city, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_city END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_prov, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_prov END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_zip, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_zip END)
						FROM emp201 WHERE emp_code = pma_form.emp_code) AS emp_address,
						
						(SELECT ISNULL(emp_fname, '') + ' ' + 
								ISNULL(LEFT(emp_mi, 1) + '.', '') + ' ' + 
								ISNULL(emp_lname, '') 
						FROM employee_record 
						WHERE employee_record.emp_code = pma_form.requested_by) 
						AS requester_name,

						(SELECT ISNULL(emp_fname, '') + ' ' + 
								ISNULL(LEFT(emp_mi, 1) + '.', '') + ' ' + 
								ISNULL(emp_lname, '') 
						FROM employee_record 
						WHERE employee_record.emp_code = pma_form.dept_head_approved_by) 
						AS dept_head_name,

						(SELECT ISNULL(emp_fname, '') + ' ' + 
								ISNULL(LEFT(emp_mi, 1) + '.', '') + ' ' + 
								ISNULL(emp_lname, '') 
						FROM employee_record 
						WHERE employee_record.emp_code = pma_form.hr_reviewed_by) 
						AS hr_name,

						(SELECT ISNULL(emp_fname, '') + ' ' + 
							ISNULL(LEFT(emp_mi, 1) + '.', '') + ' ' + 
							ISNULL(emp_lname, '') 
						FROM employee_record 
						WHERE employee_record.emp_code = pma_form.vp_finance_approved_by) 
						AS vp_name,

						(SELECT ISNULL(emp_fname, '') + ' ' + 
							ISNULL(LEFT(emp_mi, 1) + '.', '') + ' ' + 
							ISNULL(emp_lname, '') 
						FROM employee_record 
						WHERE employee_record.emp_code = (SELECT div_head_id FROM division_head WHERE div_id = '64')) 
						AS c_hr_name,
						

						 * from pma_form where  type = '".$formType."' order by date_created desc";
			}else if($status == "7"){
				$sql = "SELECT
				(SELECT 
							CONCAT(
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_house_no, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_house_no END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_bldng_name, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_bldng_name END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_street, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_street END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_subd, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_subd END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_brngy, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_brngy END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_city, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_city END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_prov, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_prov END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_zip, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_zip END)
						FROM emp201 WHERE emp_code = pma_form.emp_code) AS emp_address,
						
						(SELECT ISNULL(emp_fname, '') + ' ' + 
								ISNULL(LEFT(emp_mi, 1) + '.', '') + ' ' + 
								ISNULL(emp_lname, '') 
						FROM employee_record 
						WHERE employee_record.emp_code = pma_form.requested_by) 
						AS requester_name,

						(SELECT ISNULL(emp_fname, '') + ' ' + 
								ISNULL(LEFT(emp_mi, 1) + '.', '') + ' ' + 
								ISNULL(emp_lname, '') 
						FROM employee_record 
						WHERE employee_record.emp_code = pma_form.dept_head_approved_by) 
						AS dept_head_name,

						(SELECT ISNULL(emp_fname, '') + ' ' + 
								ISNULL(LEFT(emp_mi, 1) + '.', '') + ' ' + 
								ISNULL(emp_lname, '') 
						FROM employee_record 
						WHERE employee_record.emp_code = pma_form.hr_reviewed_by) 
						AS hr_name,

						(SELECT ISNULL(emp_fname, '') + ' ' + 
							ISNULL(LEFT(emp_mi, 1) + '.', '') + ' ' + 
							ISNULL(emp_lname, '') 
						FROM employee_record 
						WHERE employee_record.emp_code = (SELECT div_head_id FROM division_head WHERE div_id = '64')) 
						AS c_hr_name,
						

						 * from pma_form where status='0' AND type = '".$formType."' order by date_created desc";
			}else if($status == '0' && $formType == 'NEW HIRE'){
				$sql = "SELECT
				(SELECT 
							CONCAT(
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_house_no, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_house_no END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_bldng_name, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_bldng_name END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_street, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_street END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_subd, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_subd END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_brngy, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_brngy END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_city, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_city END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_prov, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_prov END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_zip, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_zip END)
						FROM emp201 WHERE emp_code = pma_form.emp_code) AS emp_address,
						
						(SELECT ISNULL(emp_fname, '') + ' ' + 
								ISNULL(LEFT(emp_mi, 1) + '.', '') + ' ' + 
								ISNULL(emp_lname, '') 
						FROM employee_record 
						WHERE employee_record.emp_code = pma_form.requested_by) 
						AS requester_name,

						(SELECT ISNULL(emp_fname, '') + ' ' + 
								ISNULL(LEFT(emp_mi, 1) + '.', '') + ' ' + 
								ISNULL(emp_lname, '') 
						FROM employee_record 
						WHERE employee_record.emp_code = pma_form.dept_head_approved_by) 
						AS dept_head_name,

						(SELECT ISNULL(emp_fname, '') + ' ' + 
								ISNULL(LEFT(emp_mi, 1) + '.', '') + ' ' + 
								ISNULL(emp_lname, '') 
						FROM employee_record 
						WHERE employee_record.emp_code = pma_form.hr_reviewed_by) 
						AS hr_name,

						(SELECT ISNULL(emp_fname, '') + ' ' + 
							ISNULL(LEFT(emp_mi, 1) + '.', '') + ' ' + 
							ISNULL(emp_lname, '') 
						FROM employee_record 
						WHERE employee_record.emp_code = (SELECT div_head_id FROM division_head WHERE div_id = '64')) 
						AS c_hr_name,
						

						 * from pma_form where status='5' AND type = '".$formType."' order by date_created desc";
			}else{
				$sql = "SELECT
				(SELECT 
							CONCAT(
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_house_no, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_house_no END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_bldng_name, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_bldng_name END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_street, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_street END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_subd, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_subd END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_brngy, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_brngy END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_city, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_city END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_prov, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_prov END, ' ',
								CASE WHEN LTRIM(RTRIM(ISNULL(emp_city_zip, ''))) IN ('', 'NA', 'N/A', 'n/a', 'na') THEN '' ELSE emp_city_zip END)
						FROM emp201 WHERE emp_code = pma_form.emp_code) AS emp_address,
						
						(SELECT ISNULL(emp_fname, '') + ' ' + 
								ISNULL(LEFT(emp_mi, 1) + '.', '') + ' ' + 
								ISNULL(emp_lname, '') 
						FROM employee_record 
						WHERE employee_record.emp_code = pma_form.requested_by) 
						AS requester_name,

						(SELECT ISNULL(emp_fname, '') + ' ' + 
								ISNULL(LEFT(emp_mi, 1) + '.', '') + ' ' + 
								ISNULL(emp_lname, '') 
						FROM employee_record 
						WHERE employee_record.emp_code = pma_form.dept_head_approved_by) 
						AS dept_head_name,

						(SELECT ISNULL(emp_fname, '') + ' ' + 
								ISNULL(LEFT(emp_mi, 1) + '.', '') + ' ' + 
								ISNULL(emp_lname, '') 
						FROM employee_record 
						WHERE employee_record.emp_code = pma_form.hr_reviewed_by) 
						AS hr_name,

						(SELECT ISNULL(emp_fname, '') + ' ' + 
							ISNULL(LEFT(emp_mi, 1) + '.', '') + ' ' + 
							ISNULL(emp_lname, '') 
						FROM employee_record 
						WHERE employee_record.emp_code = (SELECT div_head_id FROM division_head WHERE div_id = '64')) 
						AS c_hr_name,
						
						 * from pma_form where status='".$status."' AND type = '".$formType."' order by date_created desc";
			}
		}

		$db = getConnection();
		$stmt = $db->query($sql);
		$stmt->execute();


		while($row = $stmt->fetch(PDO::FETCH_ASSOC)){
			$datas[] = $row;
		}


	} catch(PDOException $e) {
		$datas["message"] = "Error: " . $e->getMessage();
	}

	echo json_encode(utf8ize($datas));
}

function updatePmaDates() {
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	try {
		$id = $data['id'];
		$emp_hdate = $data['emp_hdate'];
		$effectivity_date = $data['effectivity_date'];

		// Convert dates to proper format
		$formatted_hdate = convertDate($emp_hdate);
		$formatted_effectivity = convertDate($effectivity_date);

		// Database connection
		$db = getConnection();

		// Update the PMA form with new dates
		$sql = "UPDATE pma_form SET 
				emp_hdate = :emp_hdate, 
				effectivity_date = :effectivity_date, 
				updated_at = GETDATE()
				WHERE id = :id";

		$stmt = $db->prepare($sql);
		$stmt->bindParam(':emp_hdate', $formatted_hdate);
		$stmt->bindParam(':effectivity_date', $formatted_effectivity);
		$stmt->bindParam(':id', $id);

		if ($stmt->execute()) {
			$response = array('message' => 'Dates updated successfully', 'status' => 'success');
		} else {
			$response = array('message' => 'Failed to update dates', 'status' => 'error');
		}

		$db = null;

	} catch (PDOException $e) {
		$response = array('message' => 'Database error: ' . $e->getMessage(), 'status' => 'error');
	}

	echo json_encode($response);
}

function getAllPma(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$userID = $data['userID'];
	$rtable = $data['rtable'];
	$rno = $data['rno'];

	$datas = getPmaList($userID, $rtable, $rno);

	echo json_encode(utf8ize($datas));

}

function getAllPma2(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$userID = $data['userID'];
	$rtable = $data['rtable'];
	$rno = $data['rno'];
	$type = $data['type'];

	$datas = getPmaList2($userID, $rtable, $rno,$type);

	echo json_encode(utf8ize($datas));

}

// function getPmaList($userID, $rtable, $rno){
	

// 	$sql = "SELECT a.emp_code, a.emp_lname + ', ' + a.emp_fname + ' ' + SUBSTRING(a.emp_mi, 1, 1) + '.' AS emp_name, b.dvh, b.dh, a.report_to_id, c.comp_prefix, 
// 	(SELECT emp_probi FROM comp201 WHERE comp201.emp_code = a.emp_code) AS emp_probi,
// 	(SELECT emp_regularization FROM comp201 WHERE comp201.emp_code = a.emp_code) AS emp_regularization
	
// 	FROM employee_record a, position_list b, Company_list c, Employee_list d WHERE c.id = a.company_code AND (a." . $rtable . "=" . $rno . ") and a.position = b.id AND a.emp_code = d.emp_code AND d.emp_status <> 'DACT' ORDER BY emp_lname ASC";

// 	try {
// 		$seenEmpCodes =array();
// 		$datas = array();
// 		$db = getConnection();
// 		$stmt = $db->query($sql);  
// 		$stmt->execute();
// 		while ( $row = $stmt->fetch()) {
	
// 			$row['emp_name'] = rawurldecode($row['emp_name']);
// 			$row['company'] = $row['comp_prefix'];
		
// 			// Check if emp_code has already been seen
// 			if (!in_array($row['emp_code'], $seenEmpCodes)) {
// 				// Add emp_code to the seen list
// 				$seenEmpCodes[] = $row['emp_code'];
				
// 				// Add row to datas if it's unique
// 				$datas[] = $row;
// 			}
		    
// 		}
		
		
// 	} catch(PDOException $e) {
// 		$datas =  '{"error":{"text":"'. $e->getMessage() .'"}}'; 
// 	}

// 	return $datas;
// }
function getPmaList($userID, $rtable, $rno){
	

	$sql = "SELECT 
				a.emp_code, 
				a.emp_lname + ', ' + a.emp_fname + ' ' + SUBSTRING(a.emp_mi, 1, 1) + '.' AS emp_name, 
				b.dvh, 
				b.dh, 
				a.report_to_id, 
				c.comp_prefix, 
				(SELECT emp_probi FROM comp201 WHERE comp201.emp_code = a.emp_code) AS emp_probi,
				(SELECT emp_regularization FROM comp201 WHERE comp201.emp_code = a.emp_code) AS emp_regularization,
				(SELECT position_lvl FROM comp201 WHERE comp201.emp_code = a.emp_code) AS position_lvl,
				(SELECT position_lvl FROM comp201 WHERE comp201.emp_code = '".$userID."') AS pos_lvl
				FROM 
				employee_record a
				JOIN position_list b ON a.position = b.id
				JOIN Company_list c ON c.id = a.company_code
				JOIN Employee_list d ON a.emp_code = d.emp_code
				WHERE 
				(a." . $rtable . " = " . $rno . ") AND 
				d.emp_status <> 'DACT' AND 
				(CAST((SELECT position_lvl FROM comp201 WHERE comp201.emp_code = a.emp_code) AS INT) <
				CAST((SELECT position_lvl FROM comp201 WHERE comp201.emp_code = '".$userID."') AS INT))

				ORDER BY 
				a.emp_lname ASC;";

	try {
		$seenEmpCodes =array();
		$datas = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while ( $row = $stmt->fetch()) {
	
			$row['emp_name'] = rawurldecode($row['emp_name']);
			$row['company'] = $row['comp_prefix'];
		
			// Check if emp_code has already been seen
			if (!in_array($row['emp_code'], $seenEmpCodes)) {
				// Add emp_code to the seen list
				$seenEmpCodes[] = $row['emp_code'];
				
				// Add row to datas if it's unique
				$datas[] = $row;
			}
		    
		}
		
		
	} catch(PDOException $e) {
		$datas =  '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	return $datas;
}


function getPmaList2($userID, $rtable, $rno,$type){

	$db = getConnection();
	 // Step 1: Check if the user is the division head for the given div_id
    $sql = "SELECT div_head_id FROM division_head WHERE div_id = '64'";
    $stmt = $db->prepare($sql);
    $stmt->execute();
    $divHeadResult = $stmt->fetch(PDO::FETCH_ASSOC);

    $isDivHead = $divHeadResult && $divHeadResult['div_head_id'] === $userID;

  

    if ($isDivHead) {
			if($type === 'all'){
				$sql = "SELECT 
				a.emp_code, 
				a.emp_lname + ', ' + a.emp_fname + ' ' + SUBSTRING(a.emp_mi, 1, 1) + '.' AS emp_name, 
				b.dvh, 
				b.dh, 
				a.report_to_id, 
				c.comp_prefix, 
				(SELECT emp_probi FROM comp201 WHERE comp201.emp_code = a.emp_code) AS emp_probi,
				(SELECT emp_regularization FROM comp201 WHERE comp201.emp_code = a.emp_code) AS emp_regularization,
				(SELECT position_lvl FROM comp201 WHERE comp201.emp_code = a.emp_code) AS position_lvl,
				(SELECT position_lvl FROM comp201 WHERE comp201.emp_code = '".$userID."') AS pos_lvl
				FROM 
				employee_record a
				JOIN position_list b ON a.position = b.id
				JOIN Company_list c ON c.id = a.company_code
				JOIN Employee_list 
				d ON a.emp_code = d.emp_code
				WHERE  
				d.emp_status <> 'DACT' 
				
				ORDER BY 
				a.emp_lname ASC;";

			}else{
				$sql = "SELECT 
				a.emp_code, 
				a.emp_lname + ', ' + a.emp_fname + ' ' + SUBSTRING(a.emp_mi, 1, 1) + '.' AS emp_name, 
				b.dvh, 
				b.dh, 
				a.report_to_id, 
				c.comp_prefix, 
				(SELECT emp_probi FROM comp201 WHERE comp201.emp_code = a.emp_code) AS emp_probi,
				(SELECT emp_regularization FROM comp201 WHERE comp201.emp_code = a.emp_code) AS emp_regularization,
				(SELECT position_lvl FROM comp201 WHERE comp201.emp_code = a.emp_code) AS position_lvl,
				(SELECT position_lvl FROM comp201 WHERE comp201.emp_code = '".$userID."') AS pos_lvl
				FROM 
				employee_record a
				JOIN position_list b ON a.position = b.id
				JOIN Company_list c ON c.id = a.company_code
				JOIN Employee_list 
				d ON a.emp_code = d.emp_code
				WHERE  
				d.emp_status <> 'DACT' AND 
				(CAST((SELECT position_lvl FROM comp201 WHERE comp201.emp_code = a.emp_code) AS INT) < 7)
				
				ORDER BY 
				a.emp_lname ASC;";
			}
		
    }else{
		$sql = "SELECT 
				a.emp_code, 
				a.emp_lname + ', ' + a.emp_fname + ' ' + SUBSTRING(a.emp_mi, 1, 1) + '.' AS emp_name, 
				b.dvh, 
				b.dh, 
				a.report_to_id, 
				c.comp_prefix, 
				(SELECT emp_probi FROM comp201 WHERE comp201.emp_code = a.emp_code) AS emp_probi,
				(SELECT emp_regularization FROM comp201 WHERE comp201.emp_code = a.emp_code) AS emp_regularization,
				(SELECT position_lvl FROM comp201 WHERE comp201.emp_code = a.emp_code) AS position_lvl,
				(SELECT position_lvl FROM comp201 WHERE comp201.emp_code = '".$userID."') AS pos_lvl
				FROM 
				employee_record a
				JOIN position_list b ON a.position = b.id
				JOIN Company_list c ON c.id = a.company_code
				JOIN Employee_list 
				d ON a.emp_code = d.emp_code
				WHERE  
				(a." . $rtable . " = " . $rno . ") AND 
				d.emp_status <> 'DACT' AND 
				(CAST((SELECT position_lvl FROM comp201 WHERE comp201.emp_code = a.emp_code) AS INT) <
				CAST((SELECT position_lvl FROM comp201 WHERE comp201.emp_code = '".$userID."') AS INT))
				ORDER BY 
				a.emp_lname ASC;";
	}
	

	

	try {
		$seenEmpCodes =array();
		$datas = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while ( $row = $stmt->fetch()) {
	
			$row['emp_name'] = rawurldecode($row['emp_name']);
			$row['company'] = $row['comp_prefix'];
		
			// Check if emp_code has already been seen
			if (!in_array($row['emp_code'], $seenEmpCodes)) {
				// Add emp_code to the seen list
				$seenEmpCodes[] = $row['emp_code'];
				
				// Add row to datas if it's unique
				$datas[] = $row;
			}
		    
		}
		
		
	} catch(PDOException $e) {
		$datas =  '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	return $datas;
}



//end of pma code

//new code 


function insertToPayrollEmployeeRecord($applicant_details, $emp_code, $prDetails, $datasource, $poslvl, $poslvldesc, $dateHire, $basicPay, $remarks, $userName, $dateNow){

	try{
		// comp201
		$act ="ACTIVE";
		$reg ="REGULAR";
		$yes ="YES";
		$mon ="MONTHLY";
		$dateToday = date("Y-m-d");
		$age = dateDiff($dateToday, convertDate($applicant_details->app_bday), "year");

		$sql = "INSERT INTO comp201(emp_code, emp_lname, emp_fname, emp_mid, emp_suffix, emp_position, position_lvl, emp_hdate, emp_status, emp_type, emp_sssno, emp_pagno, emp_tinno, emp_probi, emp_rtype, emp_branch,post_desc,proj_assigned,proj_name,applicant_id) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?,?,?,?,?)";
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
			(string)$applicant_details->pr_emp_type,
			(string)$applicant_details->app_sss,
			(string)$applicant_details->app_pagibig,			
			(string)$applicant_details->app_tin,
			(string)$applicant_details->pr_under_probi,
			(string)$mon,
			(string)$applicant_details->emp_branch,
			(string)$applicant_details->pos_lvldesc,
			(string)$applicant_details->pr_ass_to_proj,
			(string)$applicant_details->pr_proj_name,
			(string)$applicant_details->applicant_id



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
			(string)date('Y-m-d', strtotime($applicant_details->app_bday)),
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

		// foreach($applicant_details->license_exam AS $lic){
		// 	//if($liceLength >= 0){
		// 		$sql = "INSERT INTO app_license_exam(license_name, license_no, app_exam_date, app_exam_place, emp_code) VALUES(?, ?, ?, ?, ?)";
		// 		$db = null;
		// 		$db = getConnection();
		// 		$stmt = $db->prepare($sql);
		// 		$stmt->execute(array(
		// 			(string)$lic->app_exam_des,
		// 			(string)$lic->app_rating,
		// 			(string)$lic->app_exam_date,
		// 			(string)$lic->app_exam_place,
		// 			(string)$emp_code
		// 		));

		// 	}
		
		// // PAYROLL DB INSERTION //


		// // comp201
		// $sql = "INSERT INTO comp201(emp_fname, emp_mid, emp_lname, emp_basic, emp_sssno, emp_tinno, emp_pagno, emp_status, emp_rtype, emp_position, emp_hdate, emp_sss, emp_pagibig, emp_tax, emp_code) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
		// $db = null;
		// $db = connectPayrollDB($datasource);
		// $stmt = $db->prepare($sql);
		// $stmt->execute(array(
		// 	(string)$applicant_details->app_fname,
		// 	(string)$applicant_details->app_mi,
		// 	(string)$applicant_details->app_lname,
		// 	(string)$basicPay,
		// 	(string)$applicant_details->app_sss,
		// 	(string)$applicant_details->app_tin,
		// 	(string)$applicant_details->app_pagibig,
		// 	"Probationary",
		// 	"Monthly Rate",
		// 	(string)$prDetails['pr_position_des'],
		// 	(string)$dateHire,
		// 	"Y",
		// 	"Y",
		// 	"Y",
		// 	(string)$emp_code
		// ));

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
		// foreach ($applicant_details->family AS $family) {
		// 	$sql = "INSERT INTO emp_dependents(name_dep, bdate_dep, rel_dep, emp_code) VALUES(?, ?, ?, ?)";
		// 		$db = null;
		// 		// $db = connectPayrollDB($datasource);
		// 		$db = getConnection();
		// 		$stmt = $db->prepare($sql);
		// 		$stmt->execute(array(
		// 			(string)$family->app_fam_name,
		// 			(string)date('Y-m-d', strtotime($family->app_fam_bday)),
		// 			(string)$family->app_relation_to,
		// 			(string)$emp_code
		// 		));
		// }


		return "success";
	}catch(PDOException $e){
		error_log($e);
		return "Error: " . $e;
	}
	
}
function updatePRHiring($prID, $applicant_id){
	$sql = "UPDATE pr_details SET pr_qty_hired = ISNULL(pr_qty_hired, 0 ) + 1, applicant_id = ISNULL(applicant_id, '') + '" . (string)$applicant_id . "' WHERE id = ?";
	$db = null;
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array((string)$prID));

	$sql = "SELECT * FROM pr_details WHERE id = ?";
	$db = null;
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array((string)$prID));
	$row = $stmt->fetch();
	if((int)$row['pr_qty_hired'] >= (int)$row['pr_num_rqrd']){
		//CLOSE THE PR
		$sql = "UPDATE pr_details SET pr_status = ? WHERE id = ?";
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

function saveApplicantToEmployeeRecord(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$applicant_details = $data['applicant_details'];
	$prID =$applicant_details->pr_no;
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
			// sendNotifNewEmployee($emp_code, $emp_name, $prDetails['comp_prefix'], (string)$dateHire, (string)$applicant_details->hired_by);
		}else{
			$data['message'] = "failed";
		}
	}catch(PDOException $e){
		error_log($e);
		$data['message'] = "Error: " . $e;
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
	$pr = array();

	$sql = "SELECT * FROM app_personal_data WHERE applicant_id = ?";
	try{
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($applicant_id));
		while($row = $stmt->fetch()){
			$row['app_bday'] = date('Y-m-d', strtotime($row['app_bday']));
			$data[] = $row;

			if($row['pr_no']){		

				
			/* new code 2025 */
			$sql1 = "SELECT * ,
					(SELECT div_head_id FROM division_head WHERE div_id = a.pr_div) AS div_head ,
					(SELECT dept_head_id FROM department_head WHERE dept_id = a.pr_dept) AS recommender , 
					(SELECT dept_head_id FROM department_head WHERE dept_id = '22') AS approver ,  -- for vp finance---
					(SELECT div_head_id FROM division_head WHERE div_id = '64') AS noter
					FROM pr_details a WHERE id = '". $row['pr_no'] ."'";
			$db = null;
			$db = getConnection();
			$stmt1= $db->prepare($sql1);
			$stmt1->execute();
			while($row1 = $stmt1->fetch()){
				$pr[] = $row1;
			}
			/*end*/

			}else{
				$pr[0]='';
			}
		
	
			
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

		
		$data['pr_details'] = $pr[0];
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
function getPendingPR(){
	$data = array();
	$sql = "SELECT a.*,
			(SELECT branch_name from branch where branch.branch_code = a.branch_id) AS branch_name,
			b.comp_id, c.comp_name, c.comp_prefix FROM pr_details a, position_list b, Company_list c WHERE a.pr_status = ? AND a.pr_position_id = b.id AND b.comp_id = c.id ORDER BY a.id DESC";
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
//end

//new code 250206


function getAllPositions2(){
	$data = array();
	$sql = "SELECT *, 
	
	(SELECT id from section_list where id = position_list.sect_id) as sect_id, 
	(SELECT id from division_list where id = position_list.div_id) as div_id, 
	(SELECT id from department_list where id = position_list.dept_id) as dept_id, 
	(SELECT sect_name from section_list where id = position_list.sect_id) as sect_name, 
	(SELECT di_name from division_list where id = position_list.div_id) as div_name, 
	(SELECT d_name from department_list where id = position_list.dept_id) as dept_name,  
	(SELECT comp_prefix FROM Company_list WHERE id = comp_id) AS comp_desc FROM position_list";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute();
	$row = $stmt->fetchAll();
	$data = $row;

	echo json_encode($data);
}

function getHeads(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$id = $data['id'];
	$posLvl = $data['posLvl'];
	$compId = $data['compId'];
	$deptId = $data['deptId'];
	$divId = $data['divId'];
	$data = array();
	
	if($posLvl == 'company'){
			
		$data[] = array('id'=>0, 'Post_title'=>'----NONE----');
		$sql = "SELECT * FROM position_list WHERE dept_id IS NULL";

		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute();
		while($row = $stmt->fetch()){
			$data[] = $row;
		}

	}else if($posLvl == 'departments'){
		$data[] = array('id'=>0, 'Post_title'=>'----NONE----');
			
		$sql = "SELECT * FROM position_list WHERE (comp_id='".$compId."' AND dept_id IS NULL) OR (dept_id = '".$id."' AND div_id IS NULL) ";

		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute();
		while($row = $stmt->fetch()){
			$data[] = $row;
		}
	}else if($posLvl == 'divisions'){
		$data[] = array('id'=>0, 'Post_title'=>'----NONE----');
			
		$sql = "SELECT * FROM position_list WHERE ((comp_id='".$compId."' AND dept_id IS NULL) OR (comp_id='".$compId."' AND dept_id = '".$deptId."' AND div_id IS NULL))  OR (div_id = '".$id."' AND sect_id IS NULL) ";

		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute();
		while($row = $stmt->fetch()){
			$data[] = $row;
		}
	}else if($posLvl == 'sections'){
			
		$data[] = array('id'=>0, 'Post_title'=>'----NONE----');
		$sql = "SELECT * FROM position_list WHERE((comp_id='".$compId."' AND dept_id IS NULL) OR (comp_id='".$compId."' AND dept_id = '".$deptId."' AND div_id ='".$divId."'))   OR sect_id = '".$id."'  ";

		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute();
		while($row = $stmt->fetch()){
			$data[] = $row;
		}
	}else{

		 if($compId && $deptId== null){
			
			$sql = "SELECT * FROM position_list WHERE dept_id IS NULL AND comp_id='".$compId."' ";
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute();
			while($row = $stmt->fetch()){
				$data[] = $row;
			}

		
		}else  if($compId && $deptId && $divId== null){
			
			$sql = "SELECT * FROM position_list WHERE dept_id = '".$deptId."' AND div_id IS NULL ";
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute();
			while($row = $stmt->fetch()){
				$data[] = $row;
			}

		
		}else  if($compId && $deptId && $divId && $id== null){
			
			$sql = "SELECT * FROM position_list WHERE div_id = '".$divId."' AND sect_id IS NULL";
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute();
			while($row = $stmt->fetch()){
				$data[] = $row;
			}

		
		}else{
			$sql = "SELECT * FROM position_list WHERE comp_id='".$compId."' AND dept_id = '".$deptId."'AND div_id ='".$divId."' AND sect_id = '".$id."' ";
	
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute();
			while($row = $stmt->fetch()){
				$data[] = $row;
			}
		}
	
	}

	echo json_encode($data);

}

function getNumberOfApprovals(){ 
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$empcode = $data['empcode'];
	$rtable = $data['rtable'];
	$isHiring = $data['isHiring'];
	$rno = $data['rno'];
	$position = $data['position'];

	/*$empcode = '02-021';
	$rtable = 'div_code';
	$rno = 21;
	$position = 'dvh';*/

	$otRedirect = getRedirect($empcode, 'ot');
	$cwsRedirect = getRedirect($empcode, 'cws');
	$obRedirect = getRedirect($empcode, 'ob');
	$loaRedirect = getRedirect($empcode, 'loa');
	$susRedirect = getRedirect($empcode, 'sus');
	
	$countLeave = 0;
	$countSuspension = 0;
	$countOT = 0;
	$countOB = 0;
	$countCWS = 0;
	$approvals_profile = 0;
	$approvals_evaluation = 0;
	$countHiring = 0;
	$countPMA = 0;

	$application_leave = 0;
	$application_suspension = 0;
	$application_ot = 0;
	$application_ob = 0;
	$application_cws = 0;
	$application_profile = 0;
	$application_evaluation = 0;
	$application_pma = 0;


	//LEAVE APPROVALS
	//$sql = "SELECT COUNT(*) AS approvals_leave FROM leave_table WHERE lv_status = ? AND approver IN ('" . $empcode . "' " . $loaRedirect. ")";
	$sql = "SELECT COUNT(*) AS approvals_leave FROM leave_table WHERE (approver IN ('" . $empcode . "') OR lv_emp_code IN (''" . $loaRedirect . ")) AND lv_status = ?";
	$db = null;
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array('FA'));
	$row = $stmt->fetch();
	$countLeave = $row['approvals_leave'];

	//SUSPENSION APPROVALS
	//$sql = "SELECT COUNT(*) AS approvals_leave FROM leave_table WHERE lv_status = ? AND approver IN ('" . $empcode . "' " . $loaRedirect. ")";
	$sql = "SELECT COUNT(*) AS approvals_suspension FROM suspension_header WHERE (approver IN ('" . $empcode . "') OR ss_creator_id IN (''" . $susRedirect . ")) AND ss_status = ?";
	$db = null;
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array('FA'));
	$row = $stmt->fetch();
	$countSuspension = $row['approvals_suspension'];

	//CWS APPROVALS
	//$sql = "SELECT COUNT(*) AS approvals_cws FROM cws_header WHERE cws_status = ? AND approver IN ('" . $empcode . "' " . $cwsRedirect. ")";
	$sql = "SELECT COUNT(*) AS approvals_cws FROM cws_header WHERE (approver IN ('" . $empcode . "') OR cws_crt_id IN (''" . $cwsRedirect. ")) AND cws_status = ?";
	$db = null;
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array('FA'));
	$row = $stmt->fetch();
	$countCWS = $row['approvals_cws'];

	//OT APPROVALS
	//$sql = "SELECT COUNT(*) AS approvals_ot FROM ot_header a, ot_details b WHERE a.id = b.ot_hdr_id AND b.ot_status = ? AND a.approver IN ('" . $empcode . "' " . $otRedirect. ")";
	$sql = "SELECT COUNT(*) AS approvals_ot FROM ot_header a, ot_details b WHERE a.id = b.ot_hdr_id AND (a.approver IN ('" . $empcode . "') OR a.ot_crt_id IN (''" . $otRedirect. ")) AND b.ot_status = ?";
	$db = null;
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array('FA'));
	$row = $stmt->fetch();
	$countOT = $row['approvals_ot'];

	//OB APPROVALS
	//$sql = "SELECT COUNT(*) AS approvals_ob FROM ob_header a, ob_details b WHERE a.id = b.ob_hdr_id AND b.ob_status = ? AND a.approver IN ('" . $empcode . "' " . $obRedirect. ")";
	$sql = "SELECT COUNT(*) AS approvals_ob FROM ob_header a, ob_details b WHERE a.id = b.ob_hdr_id AND (a.approver IN ('" . $empcode . "') OR a.ob_crt_id IN (''" . $obRedirect. ")) AND b.ob_status = ?";
	$db = null;
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array('FA'));
	$row = $stmt->fetch();
	$countOB = $row['approvals_ob'];

	//OB APPROVALS
	//$sql = "SELECT COUNT(*) AS approvals_ob FROM ob_header a, ob_details b WHERE a.id = b.ob_hdr_id AND b.ob_status = ? AND a.approver IN ('" . $empcode . "' " . $obRedirect. ")";
	$sql = "SELECT COUNT(*) approvals_hiring FROM app_personal_data a FULL JOIN empsalary_access f ON a.pos_lvl = f.job_level WHERE f.emp_code IN ('" . $empcode . "') AND a.app_status='FA' AND a.applicant_id IS NOT NULL ";
	$db = null;
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array('FA'));
	$row = $stmt->fetch();
	$countHiring = $row['approvals_hiring'];


	//PR APPROVALS
	// if($position == 'ch'){
	// 	//$sql = "SELECT COUNT(*) AS approvals_pr FROM pr_details WHERE pr_status = ? AND approver IN ('" . $empcode . "' " . $obRedirect. ")";
	// 	//$sql = "SELECT COUNT(*) AS approvals_pr FROM pr_details WHERE pr_status = ? or (approver = '" . $empcode . "' and pr_status = 'N')";
	// 	$sql = "SELECT COUNT(*) AS approvals_pr FROM pr_details WHERE (pr_dept IN (SELECT dept_id FROM position_list WHERE head_by = ( SELECT id FROM position_list where ch = 'Y' and comp_id = ".$rno.") AND (dh <> 'Y' OR dh is null)) AND pr_status = 'DPR') OR (approver = '" . $empcode . "' and pr_status = 'N')";
	// 	$db = null;
	// 	$db = getConnection();
	// 	$stmt = $db->prepare($sql);
	// 	$stmt->execute();
	// 	$row = $stmt->fetch();
	// 	$countPR = $row['approvals_pr'];
	// }else if($position == 'dh'){
	// 	//$sql = "SELECT COUNT(*) AS approvals_pr FROM pr_details WHERE (pr_status = 'R' AND pr_dept = ".$rno.") or (approver = '" . $empcode . "' and pr_status = 'N')";
	// 	if($empcode == '86-010'){
	// 		$sql = "SELECT COUNT(*) AS approvals_pr FROM pr_details WHERE (pr_status = 'DPR' AND pr_dept IN (".$rno.", 30, 32) ) or (approver = '" . $empcode . "' and pr_status = 'DPR')";
	// 	}else{
	// 		$sql = "SELECT COUNT(*) AS approvals_pr FROM pr_details WHERE (pr_status = 'DPR' AND pr_dept = ".$rno.") or (approver = '" . $empcode . "' and pr_status = 'DPR')";
	// 	}
	// 	$db = null;
	// 	$db = getConnection();
	// 	$stmt = $db->prepare($sql);
	// 	$stmt->execute();
	// 	$row = $stmt->fetch();
	// 	$countPR = $row['approvals_pr'];
	// }else{
	// 	$sql = "SELECT COUNT(*) AS approvals_pr FROM pr_details WHERE pr_status = ? AND approver IN ('" . $empcode . "')";
	// 	$db = null;
	// 	$db = getConnection();
	// 	$stmt = $db->prepare($sql);
	// 	$stmt->execute(array('N'));
	// 	$row = $stmt->fetch();
	// 	$countPR = $row['approvals_pr'];
	// }

	// First, get the division head information
	$sql1 = "SELECT * 
	FROM division_head 
	WHERE (div_id='64' and dept_id='22') 
	AND (div_head_id = '".$empcode."' OR div_head_id_alt = '".$empcode."')";

	$db1 = getConnection();
	$stmt1 = $db1->query($sql1);  
	$stmt1->execute();
	$row1 = $stmt1->fetch();

	if ($row1) {
	// If the division head information is fetched successfully
	$divHeadID = $row1['div_head_id'];
	$divHead = $row1['div_head'];
	$divHeadIdAlt = $row1['div_head_id_alt'];
	$divHeadAlt = $row1['div_head_alt'];
	$bothApprover = $row1['both_approver'] ? $row1['both_approver'] : '0';

	// Now construct the second query using the division head info
	$sql = "SELECT COUNT(*) AS approvals_pr
	FROM (
		SELECT DISTINCT pr.*, 
			dh.dept_head_id as approver_id,
			dh.dept_head as approver_name,
			dh.dept_head_id_alt as approver_alt_id,
			dh.dept_head_alt as approver_name_alt,
			dh.both_approver
		FROM pr_details pr
		INNER JOIN department_head dh ON pr.pr_dept = dh.dept_id
		WHERE pr.pr_status = 'DPR' 
		AND ((dh.dept_head_id IN ('" . $empcode . "') AND (pr.is_confirmed = '2' OR pr.is_confirmed = '0')) 
		OR 
		(dh.dept_head_id_alt IN ('" . $empcode . "') AND (pr.is_confirmed = '1' OR pr.is_confirmed = '0')))

		UNION

		SELECT DISTINCT pr.*,
			dvh.div_head_id as approver_id,
			dvh.div_head as approver_name,
			dvh.div_head_id_alt as approver_alt_id,
			dvh.div_head_alt as approver_name_alt,
			dvh.both_approver
		FROM pr_details pr
		INNER JOIN division_head dvh ON pr.pr_div = dvh.div_id AND pr.pr_dept = dvh.dept_id
		WHERE pr.pr_status = 'N' 
		AND ((dvh.div_head_id IN ('" . $empcode . "') AND (pr.is_confirmed = '2' OR  pr.is_confirmed = '0'))
		OR 
		(dvh.div_head_id_alt IN ('" . $empcode . "') AND (pr.is_confirmed = '1' OR  pr.is_confirmed = '0')))

		UNION 

		SELECT DISTINCT pr.*, 
		NULL as approver_id,
		NULL as approver_name,
		'".$divHeadIdAlt ."'as approver_alt_id,
		'".$divHeadAlt."' as approver_name_alt,
		'".$bothApprover."' as both_approver

		FROM pr_details pr
		WHERE pr.pr_status = 'R' AND (pr.is_confirmed = '1' OR pr.is_confirmed = '0') AND '".$divHeadIdAlt."' = '" . $empcode . "'


		UNION

		SELECT DISTINCT pr.*, 
		'".$divHeadID."' as approver_id,
		'".$divHead."' as approver_name,
		NULL as approver_alt_id,
		NULL as approver_name_alt,
		'".$bothApprover."' as both_approver

		FROM pr_details pr
		WHERE pr.pr_status = 'R' AND (pr.is_confirmed = '2' OR pr.is_confirmed = '0') AND '".$divHeadID."' ='" . $empcode . "'
					
	) AS combined_query;";

	// Execute the second query to count the rows
	$db = null;
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute();
	$row = $stmt->fetch();
	$countPR = $row['approvals_pr'];
	} else {
		$sql = "SELECT COUNT(*) AS approvals_pr
		FROM (
			SELECT DISTINCT pr.*, 
				dh.dept_head_id as approver_id,
				dh.dept_head as approver_name,
				dh.dept_head_id_alt as approver_alt_id,
				dh.dept_head_alt as approver_name_alt,
				dh.both_approver
			FROM pr_details pr
			INNER JOIN department_head dh ON pr.pr_dept = dh.dept_id
			WHERE pr.pr_status = 'DPR' 
			AND ((dh.dept_head_id IN ('" . $empcode . "') AND (pr.is_confirmed = '2' OR pr.is_confirmed = '0')) 
			OR 
			(dh.dept_head_id_alt IN ('" . $empcode . "') AND (pr.is_confirmed = '1' OR pr.is_confirmed = '0')))
	
			UNION
	
			SELECT DISTINCT pr.*,
				dvh.div_head_id as approver_id,
				dvh.div_head as approver_name,
				dvh.div_head_id_alt as approver_alt_id,
				dvh.div_head_alt as approver_name_alt,
				dvh.both_approver
			FROM pr_details pr
			INNER JOIN division_head dvh ON pr.pr_div = dvh.div_id AND pr.pr_dept = dvh.dept_id
			WHERE pr.pr_status = 'N' 
			AND ((dvh.div_head_id IN ('" . $empcode . "') AND (pr.is_confirmed = '2' OR pr.is_confirmed='0'))
			OR 
			(dvh.div_head_id_alt IN ('" . $empcode . "') AND (pr.is_confirmed = '1' OR pr.is_confirmed='0')))
	
		) AS combined_query;";
	
		// Execute the second query to count the rows
		$db = null;
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute();
		$row = $stmt->fetch();
		$countPR = $row['approvals_pr'];
	}

	//PMA APPROVALS
	$sql = "SELECT COUNT(*) as approvals_pma 
        FROM pma_form 
        WHERE (dept_head_approved_by = '".$empcode."' AND status = '0') OR (requested_by = '".$empcode."' AND status = '5') 
           OR (hr_reviewed_by = '".$empcode."' AND status = '1') 
           OR (vp_finance_approved_by = '".$empcode."' AND status = '2')";

	$db = null;
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array());
	$row = $stmt->fetch();
	$countPMA = $row['approvals_pma'];



	//LEAVE APPLICATIONS
	$sql = "SELECT COUNT(*) AS application_leave FROM leave_table where lv_status = ? AND lv_emp_code = ?";
	$db = null;
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array('FA', $empcode));
	$row = $stmt->fetch();
	$application_leave = $row['application_leave'];

	//SUSPENSION APPLICATIONS
	$sql = "SELECT COUNT(*) AS application_suspension FROM suspension_header where ss_status = ? AND ss_creator_id = ?";
	$db = null;
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array('FA', $empcode));
	$row = $stmt->fetch();
	$application_suspension = $row['application_suspension'];

	//OT APPLICATIONS
	$sql = "SELECT COUNT(*) AS application_ot FROM ot_details where ot_status = ? AND ot_emp_code = ?";
	$db = null;
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array('FA', $empcode));
	$row = $stmt->fetch();
	$application_ot = $row['application_ot'];

	//OB APPLICATIONS
	$sql = "SELECT COUNT(*) AS application_ob FROM ob_details where ob_status = ? AND ob_emp_code = ?";
	$db = null;
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array('FA', $empcode));
	$row = $stmt->fetch();
	$application_ob = $row['application_ob'];

	//PR APPLICATIONS
	$sql = "SELECT COUNT(*) AS application_pr FROM pr_details where pr_status = ? AND pr_req_id = ?";
	$db = null;
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array('N', $empcode));
	$row = $stmt->fetch();
	$application_pr = $row['application_pr'];

	//CWS APPLICATIONS
	$sql = "SELECT COUNT(*) AS application_cws FROM cws_header where cws_status = ? AND cws_crt_id = ?";
	$db = null;
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array('FA', $empcode));
	$row = $stmt->fetch();
	$application_cws = $row['application_cws'];

	//PMA Applications
	$sql = "SELECT COUNT(*) as application_pma 
        FROM pma_form 
        WHERE requested_by = '".$empcode."'  AND type != 'NEW HIRE' AND status < '3'";
	$db = null;
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array());
	$row = $stmt->fetch();
	$application_pma = $row['application_pma'];


	if($position == 'dh' || $position == 'dvh' || $position == 'ch'){
		//APPROVALS PROFILE
		$sql = "SELECT COUNT(*) AS application_profile FROM pmes_position_profile a, pmes_position_profile_series b WHERE a.id = b.profile_id AND b.profile_status = ? AND (a.created_by_id = ? OR b.updated_by_id = ?) and a.status = ?";
		$db = null;
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array('FA', $empcode, $empcode, 'FA'));
		$row = $stmt->fetch();
		$application_profile = $row['application_profile'];

		//APPROVALS EVALUATION
		$sql = "SELECT COUNT(*) AS application_evaluation FROM pmes_evaluation WHERE status = ? AND appraiser_id = ?";
		$db = null;
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array('FA', $empcode, $empcode, 'FA'));
		$row = $stmt->fetch();
		$application_evaluation = $row['application_evaluation'];

		$emps = getMyHeads($rtable, $rno, $empcode);
		
		$sql = "SELECT COUNT(*) AS approvals_profile FROM pmes_position_profile WHERE id IN (SELECT DISTINCT profile_id FROM pmes_position_profile_series WHERE assignee = '" . $empcode . "' and profile_status = 'FA') AND status = 'FA'";
		$stmt = $db->prepare($sql);  
		$stmt->execute();
		$row = $stmt->fetch();
		$approvals_profile = $row['approvals_profile'];

		$sql = "SELECT COUNT(*) AS approvals_evaluation FROM pmes_evaluation WHERE id IN (SELECT DISTINCT evaluation_id FROM pmes_evaluation_series WHERE assignee = '" . $empcode . "' and evaluation_status = 'FA') AND status = 'FA'";
		$stmt = $db->prepare($sql);
		$stmt->execute();
		$row = $stmt->fetch();
		$approvals_evaluation = $row['approvals_evaluation'];

	}else{
		//APPLICATIONS PROFILE
		$sql = "SELECT COUNT(*) AS application_profile FROM pmes_position_profile WHERE status = ? AND created_by_id = ?";
		$db = null;
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array('FA', $empcode));
		$row = $stmt->fetch();
		$application_profile = $row['application_profile'];

		//APPLICATIONS EVALUATION
		$sql = "SELECT COUNT(*) AS application_evaluation FROM pmes_evaluation WHERE appraisee_id  = ? AND status = ?";
		$db = null;
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($empcode, 'X'));
		$row = $stmt->fetch();
		$application_evaluation = $row['application_evaluation'];
	}

	$totalCountApproval = $countPMA + $countLeave + $countSuspension + $countOT + $countOB + $countHiring + $countCWS + $approvals_profile + $approvals_evaluation + $countPR;
	$totalCountApplication = $application_pma +$application_leave + $application_suspension + $application_ot + $application_ob + $application_cws + $application_profile + $application_evaluation + $application_pr;
	$data[] = array(
				'countPMA'=>$countPMA,
				'countLeave'=>$countLeave,
				'countSuspension'=>$countSuspension,
				'countOT' => $countOT, 
				'countOB' => $countOB,
				'countHiring' => $countHiring,
				'countPR' => $countPR, 
				'countCWS' => $countCWS,
				'countProfile' => $approvals_profile,
				'countEval' => $approvals_evaluation,
				'totalApproval' => $totalCountApproval,
				'countAppLeave' => $application_leave, 
				'countAppSuspension' => $application_suspension, 
				'countAppOT' => $application_ot, 
				'countAppOB' => $application_ob,
				'countAppPR' => $application_pr,
				'countAppCWS' => $application_cws,
				'countAppProfile' => $application_profile,
				'countAppEval' => $application_evaluation,
				'countAppPma' => $application_pma,
				'totalApplication' => $totalCountApplication
			);

	echo json_encode($data);
}

function getPRApproval(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);


	$userID = $data['userID'];
	$rtable = $data['rtable'];
	$rno = $data['rno'];
	$status = $data['status'];
	$myemplys = "";
	$isPres = $data['isPres'];
	$sql1 = "SELECT * 
				FROM division_head 
				WHERE (div_id='64' and dept_id='22' ) AND (div_head_id = '".$userID."' OR div_head_id_alt = '".$userID."')";
				
				$db1 = getConnection();
				$stmt1 = $db1->query($sql1);  
				$stmt1->execute();

				$row1 = $stmt1->fetch();
				$divHeadID = $row1['div_head_id'];
				$divHead = $row1['div_head'];
				$divHeadIdAlt = $row1['div_head_id_alt'];
				$divHeadAlt = $row1['div_head_alt'];
				$bothApprover = $row1['both_approver'] ? $row1['both_approver'] : '0';
				

	if($status == 'F'){
		if($row1){
			$sql = "SELECT DISTINCT pr.*, 
					dh.dept_head_id as approver_id,
					dh.dept_head as approver_name,
					dh.dept_head_id_alt as approver_alt_id,
					dh.dept_head_alt as approver_name_alt,
					dh.both_approver
					FROM pr_details pr
					INNER JOIN department_head dh ON pr.pr_dept = dh.dept_id
					WHERE pr.pr_status = 'DPR' 
					AND ((dh.dept_head_id IN ('" . $userID . "') AND (pr.is_confirmed = '2' OR pr.is_confirmed='0')) 
					OR 
					(dh.dept_head_id_alt IN ('" . $userID . "') AND (pr.is_confirmed = '1' OR pr.is_confirmed='0')))

					UNION

					SELECT DISTINCT pr.*,
					dvh.div_head_id as approver_id,
					dvh.div_head as approver_name,
					dvh.div_head_id_alt as approver_alt_id,
					dvh.div_head_alt as approver_name_alt,
					dvh.both_approver
					FROM pr_details pr
					INNER JOIN division_head dvh ON pr.pr_div = dvh.div_id AND pr.pr_dept = dvh.dept_id
					WHERE pr.pr_status = 'N' 
					AND ((dvh.div_head_id IN ('" . $userID . "') AND (pr.is_confirmed = '2' OR pr.is_confirmed = '0'))
					OR 
					(dvh.div_head_id_alt IN ('" . $userID . "') AND (pr.is_confirmed = '1' OR  pr.is_confirmed = '0')))

					UNION 

					SELECT DISTINCT pr.*, 
					NULL as approver_id,
					NULL as approver_name,
					'".$divHeadIdAlt ."'as approver_alt_id,
					'".$divHeadAlt."' as approver_name_alt,
					'".$bothApprover."' as both_approver

					FROM pr_details pr
					WHERE pr.pr_status = 'R' AND (pr.is_confirmed = '1' OR pr.is_confirmed = '0') AND '".$divHeadIdAlt."' = '" . $userID . "'


					UNION

					SELECT DISTINCT pr.*, 
					'".$divHeadID."' as approver_id,
					'".$divHead."' as approver_name,
					NULL as approver_alt_id,
					NULL as approver_name_alt,
					'".$bothApprover."' as both_approver

					FROM pr_details pr
					WHERE pr.pr_status = 'R' AND (pr.is_confirmed = '2' OR pr.is_confirmed = '0') AND '".$divHeadID."' ='" . $userID . "'
					
					ORDER BY pr.id DESC;";

		}else{
			$sql = "SELECT DISTINCT pr.*, 
					dh.dept_head_id as approver_id,
					dh.dept_head as approver_name,
					dh.dept_head_id_alt as approver_alt_id,
					dh.dept_head_alt as approver_name_alt,
					dh.both_approver
					FROM pr_details pr
					INNER JOIN department_head dh ON pr.pr_dept = dh.dept_id
					WHERE pr.pr_status = 'DPR' 
					AND ((dh.dept_head_id IN ('" . $userID . "') AND (pr.is_confirmed = '2' OR pr.is_confirmed = '0')) 
					OR 
					(dh.dept_head_id_alt IN ('" . $userID . "') AND (pr.is_confirmed = '1' OR pr.is_confirmed='0')))

					UNION

					SELECT DISTINCT pr.*,
					dvh.div_head_id as approver_id,
					dvh.div_head as approver_name,
					dvh.div_head_id_alt as approver_alt_id,
					dvh.div_head_alt as approver_name_alt,
					dvh.both_approver
					FROM pr_details pr
					INNER JOIN division_head dvh ON pr.pr_div = dvh.div_id AND pr.pr_dept = dvh.dept_id
					WHERE pr.pr_status = 'N' 
					AND ((dvh.div_head_id IN ('" . $userID . "') AND (pr.is_confirmed = '2' OR pr.is_confirmed='0'))
					OR 
					(dvh.div_head_id_alt IN ('" . $userID . "') AND (pr.is_confirmed = '1' OR pr.is_confirmed='0')))
					ORDER BY pr.id DESC;";
		}
	}else if($status == 'N'){
			$sql = "SELECT DISTINCT pr.*
			FROM pr_details pr
			INNER JOIN division_head dvh ON pr.pr_div = dvh.div_id
			INNER JOIN department_head dh ON pr.pr_dept = dh.dept_id
			WHERE  pr.pr_status = 'N' 
			AND ((dvh.div_head_id IN ('" . $userID . "') OR dvh.div_head_id_alt IN ('" . $userID . "')) OR (dh.dept_head_id IN ('" . $userID . "') OR dh.dept_head_id_alt IN ('" . $userID . "')))";
	
		}else if($status == 'DPR'){
			$sql = "SELECT DISTINCT pr.*
			FROM pr_details pr
			INNER JOIN department_head dh ON pr.pr_dept = dh.dept_id
			WHERE  (pr.pr_status = 'DPR' AND (dh.dept_head_id IN ('" . $userID . "') OR dh.dept_head_id_alt IN ('" . $userID . "')))
			OR (pr.approver IN ('" . $userID . "') AND pr.pr_status = 'DPR') ";
		}else if($status == 'R'){
			$sql = "SELECT DISTINCT pr.*
			FROM pr_details pr
			WHERE pr_status ='R'
			ORDER BY pr_status DESC";
		}else{
			$sql = "SELECT DISTINCT pr.* 
			FROM pr_details pr 
			INNER JOIN department_head dh ON pr.pr_dept = dh.dept_id
			WHERE pr_status IN ('" . $status . "') 
			AND (pr.approver IN ('" . $userID . "') OR (dh.dept_head_id IN ('" . $userID . "') OR dh.dept_head_id_alt IN ('" . $userID . "')))";
		}


		
		
	   
	try{
			$data = array();
			$db = getConnection();
			$stmt = $db->query($sql);  
			$stmt->execute();
	
	
			while($row = $stmt->fetch()){
				$data[] = $row;
		}
		}catch(PDOException $e) {
			echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
		}
	


		echo json_encode($data);


}


function getCompanyHead(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$id = $data['id'];
	
	$data = array();
	$sql = "SELECT *, (SELECT TOP 1 emp_fname + ' ' + emp_lname AS comp_head FROM employee_record WHERE emp_code = comp_head_id) AS comp_head_name, (SELECT TOP 1 emp_fname + ' ' + emp_lname AS comp_head FROM employee_record WHERE emp_code = comp_head_id_alt) AS comp_head_name_alt FROM company_head WHERE comp_id = ?";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array($id));
	while($row = $stmt->fetch()){
		$data[] = $row;
	}

	echo json_encode(utf8ize($data));
}
function getDepartmentHead(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$id = $data['id'];
	$data = array();

	$sql = "SELECT *, (SELECT TOP 1 emp_fname + ' ' + emp_lname AS dept_head FROM employee_record WHERE emp_code = dept_head_id) AS dept_head_name, (SELECT TOP 1 emp_fname + ' ' + emp_lname AS dept_head FROM employee_record WHERE emp_code = dept_head_id_alt) AS dept_head_name_alt FROM department_head WHERE dept_id = ?";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array($id));
	while($row = $stmt->fetch()){
		$data[] = $row;
	}

	echo json_encode(utf8ize($data));
}
function getDivisionHead(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$id = $data['id'];
	$data = array();


	$sql = "SELECT *, (SELECT TOP 1 emp_fname + ' ' + emp_lname AS div_head FROM employee_record WHERE emp_code = div_head_id) AS div_head_name, (SELECT TOP 1 emp_fname + ' ' + emp_lname AS div_head FROM employee_record WHERE emp_code = div_head_id_alt) AS div_head_name_alt FROM division_head WHERE div_id = ?";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array($id));
	while($row = $stmt->fetch()){
		$data[] = $row;
	}

	echo json_encode(utf8ize($data));
}
function getSectionHead(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$id = $data['id'];
	$data = array();

	$sql = "SELECT *, (SELECT TOP 1 emp_fname + ' ' + emp_lname AS sec_head FROM employee_record WHERE emp_code = sec_head_id) AS sec_head_name, (SELECT TOP 1 emp_fname + ' ' + emp_lname AS sec_head FROM employee_record WHERE emp_code = sec_head_id_alt) AS sec_head_name_alt FROM section_head WHERE sec_id = ?";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array($id));
	while($row = $stmt->fetch()){
		$data[] = $row;
	}

	echo json_encode(utf8ize($data));
}

function deleteToHeads(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$id = $data['id'];
	$level = $data['lvl'];

	$data = array();
	try{
		if($level == "company"){
			$sql = "DELETE company_head WHERE id = ?";
		}else if($level == "departments"){
			$sql = "DELETE department_head WHERE id = ?";
		}else if($level == "divisions"){
			$sql = "DELETE division_head WHERE id = ?";
		}else if($level == "sections"){
			$sql = "DELETE section_head WHERE id = ?";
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

function getAllUsersPr(){
	

$data = array();
$sql = "
			SELECT * from comp201;
		";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute();
	while($row = $stmt->fetch()){

		$data[] = $row;
	}
	echo json_encode(utf8ize($data));


}

function saveToHeads(){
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
				$sql = "INSERT INTO company_head(comp_name, comp_head, comp_head_id, comp_id,comp_head_alt, comp_head_id_alt, both_approver) VALUES(?,?,?,?,?,?,?)";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array($newRow->comp_name, $newRow->comp_head, $newRow->comp_head_id, $newRow->comp_id, $newRow->comp_head_alt, $newRow->comp_head_id_alt,$newRow->both_approver));				


			}else{
				$sql = "UPDATE company_head SET comp_head = ?, comp_head_id = ?, comp_head_alt = ?, comp_head_id_alt = ?, both_approver = ? WHERE id = ?";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array($newRow->comp_head, $newRow->comp_head_id,$newRow->comp_head_alt, $newRow->comp_head_id_alt,$newRow->both_approver,$newRow->id));
			}
			
		}else if($level == "departments"){
			if($newRow->id == 0){
				$sql = "INSERT INTO department_head(dept_name, dept_head, dept_head_id,dept_head_alt, dept_head_id_alt, comp_id,dept_id,both_approver) VALUES(?,?,?,?,?,?,?,?)";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array($newRow->dept_name, $newRow->dept_head, $newRow->dept_head_id,$newRow->dept_head_alt, $newRow->dept_head_id_alt, $newRow->comp_id,$newRow->dept_id,$newRow->both_approver));
			}else{
				$sql = "UPDATE department_head SET dept_head = ?, dept_head_id = ?, dept_head_alt = ?, dept_head_id_alt = ?, both_approver = ? WHERE id = ?";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array($newRow->dept_head, $newRow->dept_head_id,$newRow->dept_head_alt, $newRow->dept_head_id_alt,$newRow->both_approver,$newRow->id));
			}	
		}else if($level == "divisions"){
			if($newRow->id == 0){
				$sql = "INSERT INTO division_head(div_name, div_head, div_head_id,div_head_alt, div_head_id_alt, dept_id,div_id,both_approver,comp_id) VALUES(?,?,?,?,?,?,?,?,?)";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array($newRow->div_name, $newRow->div_head, $newRow->div_head_id,$newRow->div_head_alt, $newRow->div_head_id_alt, $newRow->dept_id,$newRow->div_id,$newRow->both_approver,$newRow->comp_id));
			}{
				$sql = "UPDATE division_head SET div_head = ?, div_head_id = ?, div_head_alt = ?, div_head_id_alt = ?, both_approver = ? WHERE id = ?";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array($newRow->div_head, $newRow->div_head_id,$newRow->div_head_alt, $newRow->div_head_id_alt,$newRow->both_approver,$newRow->id));
			}
			
		}else if($level == "sections"){
			if($newRow->id == 0){
				$sql = "INSERT INTO section_head(sec_name, sec_head, sec_head_id, sec_head_alt, sec_head_id_alt, div_id, sec_id, both_approver,comp_id,dept_id) VALUES(?,?,?,?,?,?,?,?,?,?)";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array($newRow->sec_name, $newRow->sec_head, $newRow->sec_head_id,$newRow->sec_head_alt, $newRow->sec_head_id_alt, $newRow->div_id,$newRow->sec_id,$newRow->both_approver,$newRow->comp_id,$newRow->dept_id));
			}{
				$sql = "UPDATE section_head SET sec_head = ?, sec_head_id = ?, sec_head_alt = ?, sec_head_id_alt = ?, both_approver = ? WHERE id = ?";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array($newRow->sec_head, $newRow->sec_head_id,$newRow->sec_head_alt, $newRow->sec_head_id_alt,$newRow->both_approver,$newRow->id));
			}
				
		}
		$data['message'] = "success";
	}catch(Exception $e){
		$data['message'] = $e;
	}
	
	echo json_encode($data);

}




//end of new code for TO code-----











// function getAllUsers(){ 
// 	$data = array();
// 	$sql = "SELECT emp_code, sur_name, given_name, mi_name, emp_status, emp_email, u_code FROM Employee_list ORDER BY emp_code ASC";
// 	$db = getConnection();
// 	$stmt = $db->prepare($sql);
// 	$stmt->execute();
// 	while($row = $stmt->fetch()){
// 		if($row['emp_status'] == 'ACT'){
// 			$row['emp_status'] = true;
// 		}else{
// 			$row['emp_status'] = false;
// 		}

// 		$data[] = $row;
// 	}
// 	echo json_encode(utf8ize($data));
// }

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


function getAllPositions3(){
	$data = array();
	
		$sql2 = "SELECT 
				(SELECT comp_name FROM Company_list WHERE id = p.comp_id) AS comp_name,
				(SELECT d_name FROM department_list WHERE id = p.dept_id) AS dept_name,
				(SELECT di_name FROM division_list WHERE id = p.div_id) AS div_name,
				(SELECT sect_name FROM section_list WHERE id = p.sect_id) AS sect_name,
				p.*
			FROM position_list p
			WHERE 
				p.sect_id IS NULL
				OR p.sect_id IN (
					SELECT id FROM section_list
				)
		
		ORDER BY Post_title ASC";
		$db2 = null;
		$db2 = getConnection();
		$stmt2 = $db2->prepare($sql2);
		$stmt2->execute(array());
		while($row2 = $stmt2->fetch()){
			$data[] = $row2;
		}
	
	
	echo json_encode(utf8ize($data));
}



// function getAllPositions2(){
// 	$data = array();
// 	$sql = "SELECT *, (SELECT di_name FROM division_list WHERE id = div_id) AS div_desc, (SELECT d_name FROM department_list WHERE id = dept_id) AS dept_desc, (SELECT comp_prefix FROM Company_list WHERE id = comp_id) AS comp_desc FROM position_list";
// 	$db = getConnection();
// 	$stmt = $db->prepare($sql);
// 	$stmt->execute();
// 	$row = $stmt->fetchAll();
// 	$data = $row;

// 	echo json_encode($data);
// }



// function createPR(){
// 	$app = Slim::getInstance();
// 	$app->response()->header("Content-Type", "application/json");
// 	$post = json_decode($app->request()->getBody());
// 	$data = get_object_vars($post);

// 	$pr_details = $data['pr'];
// 	$trxno = $pr_details->emp_code . date("YmdHis");
// 	$data = array();

	
// 	try{
// 		$sql = "INSERT INTO pr_details(
// 					pr_status, 
// 					pr_date_need, 
// 					pr_num_rqrd, 
// 					pr_age_range, 
// 					pr_sex, 
// 					pr_emp_status,
// 					pr_emp_oth_status,
// 					pr_reason_rqst, 
// 					pr_reason_rqst_dtl, 
// 					pr_educ1, 
// 					pr_educ2, 
// 					pr_educ3, 
// 					pr_wrk_exp1,
// 					pr_wrk_exp2,
// 					pr_wrk_exp3,
// 					pr_licensing_req1,
// 					pr_licensing_req2,
// 					pr_licensing_req3,
// 					pr_skills,
// 					pr_skills_1,
// 					pr_skills_2,
// 					pr_personal_char,
// 					pr_personal_char_1,
// 					pr_personal_char_2,
// 					pr_dept,
// 					pr_dept_des,
// 					pr_div,
// 					pr_div_des,
// 					pr_position_id,
// 					pr_position_des,
// 					pr_date_created,
// 					pr_req_id,
// 					pr_req_by,
// 					approver,
// 					pr_rcmd_id,
// 					pr_rcmd_by,
// 					pr_trx,
// 					encoded_by,
// 					pr_emp_type,
// 					pr_ass_to_proj,
// 					pr_proj_name,
// 					pr_under_probi
// 				) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?,?,?,?,?)";

// 		$db = getConnection();
// 		$stmt = $db->prepare($sql);
// 		$stmt->execute(array(
// 			(string)'X',
// 			(string)$pr_details->dateNeeded,
// 			(int)$pr_details->noRequired,
// 			(string)$pr_details->ageRange,
// 			(string)$pr_details->sex,
// 			(string)$pr_details->status,
// 			(string)$pr_details->statusOthers,
// 			(string)$pr_details->reason,
// 			(string)$pr_details->reasonRemarks,
// 			(string)$pr_details->educ1,
// 			(string)$pr_details->educ2,
// 			(string)$pr_details->educ3,
// 			(string)$pr_details->exp1,
// 			(string)$pr_details->exp2,
// 			(string)$pr_details->exp3,
// 			(string)$pr_details->license1,
// 			(string)$pr_details->license2,
// 			(string)$pr_details->license3,
// 			(string)$pr_details->skill1,
// 			(string)$pr_details->skill2,
// 			(string)$pr_details->skill3,
// 			(string)$pr_details->char1,
// 			(string)$pr_details->char2,
// 			(string)$pr_details->char3,
// 			(int)$pr_details->deptID,
// 			(string)$pr_details->department,
// 			(int)$pr_details->divID,
// 			(string)$pr_details->division,
// 			(int)$pr_details->posID,
// 			(string)$pr_details->position,
// 			(string)date("Y-m-d"),
// 			(string)$pr_details->requestedByID,
// 			(string)$pr_details->requestedBy,
// 			(string)$pr_details->recommendedByID,
// 			(string)$pr_details->receivedByID,
// 			(string)$pr_details->receivedBy,
// 			(string)$trxno,
// 			(string)$pr_details->emp_code,
// 			(string)$pr_details->eType,
// 			(string)$pr_details->assignedToProj,
// 			(string)$pr_details->projName,
// 			(string)$pr_details->underProbi
// 		));
// 		$db = null;
// 		$sql = "SELECT id FROM pr_details WHERE pr_trx = ?";
// 		$db = getConnection();
// 		$stmt = $db->prepare($sql);
// 		$stmt->execute(array($trxno));
// 		$row = $stmt->fetch();

// 		$prRequestLog = addPRLog(
// 				"Personnel Requisition Created by " . $pr_details->requestedBy . " Date: " . convertDate($pr_details->requestedByDate), 
// 				$pr_details->requestedBy,
// 				date("Y-m-d"),
// 				(int)$row['id']
// 			);

// 		$prRecommendLog = addPRLog(
// 				"Personnel Requisition Recommended by " . $pr_details->recommendedBy . " Date: " . convertDate($pr_details->recommendedByDate), 
// 				$pr_details->recommendedBy,
// 				date("Y-m-d"),
// 				(int)$row['id']
// 			);

// 		$prReceivedLog = addPRLog(
// 				"Personnel Requisition Received by " . $pr_details->receivedBy . " Date: " . convertDate($pr_details->receivedByDate), 
// 				$pr_details->receivedBy,
// 				date("Y-m-d"),
// 				(int)$row['id']
// 			);

// 		$prApprovedLog = addPRLog(
// 				"Personnel Requisition Approved by " . $pr_details->approvedBy . " Date: " . convertDate($pr_details->approvedByDate), 
// 				$pr_details->approvedBy,
// 				date("Y-m-d"),
// 				(int)$row['id']
// 			);

// 		$data['message'] = "success";
// 	}catch(PDOException $e){
// 		$data['message'] = "Error: " . $e;
// 	}
	
// 	echo json_encode($data);
// }

function createPR(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$pr_details = $data['pr'];
	$trxno = $pr_details->emp_code . date("YmdHis");
	$dateToday = date("Y-m-d");
	$isConfirmed = '0';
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
					pr_recv_id,
					pr_recv_by,
					pr_trx,
					encoded_by,
					pr_emp_type,
					pr_ass_to_proj,
					pr_proj_name,
					pr_under_probi,
					is_confirmed,
					pr_rcmd_id, 
					pr_rcmd_by,
					pr_approved_by_id,
					pr_approved_by_name,
					sect_id, 
					sect_name,
					branch_id, 
					pr_rcmd_date, 
					pr_recv_date, 
					pr_approve_date,
					pr_comp_name,
					pr_comp_id
				) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?,?,?,?,?,? ,?,?,?,?,?,?,?,?,?,?,?,?,?)";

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
			(int)$pr_details->posDeptID,
			(string)$pr_details->posDeptName,
			(int)$pr_details->posDivID,
			(string)$pr_details->posDivName,
			(int)$pr_details->posID,
			(string)$pr_details->position,
			(string)date("Y-m-d"),
			(string)$pr_details->requestedByID,
			(string)$pr_details->requestedBy,
			(string)$pr_details->recommendedByID,
			(string)$pr_details->receivedByID,
			(string)$pr_details->receivedBy,
			(string)$trxno,
			(string)$pr_details->emp_code,
			(string)$pr_details->eType,
			(string)$pr_details->assignedToProj,
			(string)$pr_details->projName,
			(string)$pr_details->underProbi,
			(string)$isConfirmed,
			(string)$pr_details->recommendedByID,
			(string)$pr_details->recommendedBy,
			(string)$pr_details->approvedByID,
			(string)$pr_details->approvedBy,
			(string)$pr_details->posSectID,
			(string)$pr_details->posSectName,
			(string)$pr_details->empBranch,
			(string)date("Y-m-d", strtotime($pr_details->recommendedByDate)),
			(string)date("Y-m-d", strtotime($pr_details->receivedByDate)),
			(string)date("Y-m-d", strtotime($pr_details->approvedByDate)),
			(string)$pr_details->posCompName,
			(string)$pr_details->posCompID,
			
			
		));
		$db = null;
		$sql = "SELECT id FROM pr_details WHERE pr_trx = ?";
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($trxno));
		$row = $stmt->fetch();

		$prRequestLog = addPRLog(
				"Personnel Requisition Created by " . $pr_details->requestedBy . " Date: " . convertDate($pr_details->requestedByDate)." ( Manually encoded by HR. )", 
				$pr_details->requestedBy,
				date("Y-m-d"),
				(int)$row['id']
			);

		$prRecommendLog = addPRLog(
				"Personnel Requisition Recommended by " . $pr_details->recommendedBy . " Date: " . convertDate($pr_details->recommendedByDate)." ( Manually encoded by HR. )", 
				$pr_details->recommendedBy,
				date("Y-m-d"),
				(int)$row['id']
			);

		$prApprovedLog = addPRLog(
				"Personnel Requisition Approved by " . $pr_details->approvedBy . " Date: " . convertDate($pr_details->approvedByDate)." ( Manually encoded by HR. )", 
				$pr_details->approvedBy,
				date("Y-m-d"),
				(int)$row['id']
		);

		$prReceivedLog = addPRLog(
				"Personnel Requisition Received by " . $pr_details->receivedBy . " Date: " . convertDate($pr_details->receivedByDate)." ( Manually encoded By HR. )", 
				$pr_details->receivedBy,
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
	error_log($dbname);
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
	$pmaData = $data['pmaData'];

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
	$branch = array();
	$pmaPmes= array();
	$preTraining =array();
	$preAward = array();
	$appID = '';
	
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
		$appID =$comp201['applicant_id'];
		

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

		// $sql = "SELECT 
		// (SELECT course_title from training_courses where  training_courses.course_code =  res_training.course_code) AS course_title, * FROM res_training WHERE id_no = ? ORDER BY train_date DESC";
		// $db = null;
		// // $db = connectPayrollDB($payroll_db);
		// $db = getConnection();
		// $stmt = $db->prepare($sql);
		// $stmt->execute(array($emp_code));
		// while($row = $stmt->fetch()){
		// 	$training[] = $row;
		// }


		// $sql = "SELECT * FROM res_training WHERE id_no = ? ORDER BY train_date DESC"; - 250115

		/* new code for training */
		$sql = "SELECT  * FROM res_training WHERE id_no = ? ORDER BY train_date DESC";
		/* end of new code */ 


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

	
		
		$sql = "SELECT 
			(SELECT id FROM company_list WHERE id = a.company_code) AS comp_des_id,
			(SELECT comp_name FROM company_list WHERE id = a.company_code) AS comp_des,
			(SELECT d_name FROM department_list WHERE id = a.dept_code) AS dept_des,
			(SELECT di_name FROM division_list WHERE id = a.div_code) AS div_des,
			(SELECT sect_name FROM section_list WHERE id = a.sect_code) AS sect_des,
			(SELECT id FROM department_list WHERE id = a.dept_code) AS dept_des_id,
			(SELECT id FROM division_list WHERE id = a.div_code) AS div_des_id,
			(SELECT id FROM section_list WHERE id = a.sect_code) AS sect_des_id,
			(SELECT id FROM position_list WHERE id = a.position) AS post_id , 
			(SELECT Post_title FROM position_list WHERE id = a.position) AS post_des , 
			(SELECT div_head_id FROM division_head WHERE div_id = a.div_code) AS div_head ,
			(SELECT dept_head_id FROM department_head WHERE dept_id = a.dept_code) AS recommender , 
			(SELECT dept_head_id FROM department_head WHERE dept_id = '22') AS approver ,  -- for vp finance---
			(SELECT div_head_id FROM division_head WHERE div_id = '64') AS noter   -- for vp finance---
			
			FROM employee_record a WHERE a.emp_code = '" . $emp_code . "'";	
		$db = null;
		// $db = connectPayrollDB($payroll_db);
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($emp_code));
		while($row = $stmt->fetch()){
			$branch[] = $row;
		}

		
		$sql = "SELECT TOP 1 * FROM emp_salary_history WHERE emp_code = ? ORDER BY id DESC";
		$db = null;
		// $db = connectPayrollDB($payroll_db);
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($emp_code));
		while($row = $stmt->fetch()){
			$salary[] = $row;
		}
		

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


		
		$sql = "SELECT * FROM pmes_evaluation
				WHERE appraisee_id = '".$emp_code."'
				ORDER BY id desc";
		
		$db = null;
		// $db = connectPayrollDB($payroll_db);
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute();
		while($row = $stmt->fetch(PDO::FETCH_ASSOC)){
			$pmaPmes[] = $row;
		}


		$sql = "SELECT * FROM app_awards WHERE applicant_id = ?";
		$db = null;
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($appID));
		while($row = $stmt->fetch()){
			$preAward[] = $row;
		}$sql = "SELECT * FROM app_training WHERE applicant_id = ?";

		$db = null;
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($appID));
		while($row = $stmt->fetch()){
			$row['app_date'] = date('Y-m-d', strtotime($row['app_date']));
			$preTraining[] = $row;
		}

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
		$data['branch'] = $branch[0];
		$data['vl'] = $vl;
		$data['sl'] = $sl;
		if($pmaData == '1'){
		     $data['salary'] = isset($salary[0]) ? $salary[0] : null;

		}else{
			$data['salary'] = null;
		}
	

		$data['pmaPmes'] = $pmaPmes;
		$data['preTraining'] = $preTraining;
		$data['preAward'] = $preAward;

	}catch(PDOException $e) {
		error_log($e);
		$data[] = $e;
	}

	echo json_encode(utf8ize($data));
}
// function getEmpDetailsFromPayroll(){
// 	$app = Slim::getInstance();
// 	$app->response()->header("Content-Type", "application/json");
// 	$post = json_decode($app->request()->getBody());
// 	$data = get_object_vars($post);
	
// 	$hris_code = $data['emp_code'];
// 	$emp_code = $data['emp_code'];
// 	$payroll_db = $data['database'];

// 	error_log($emp_code);
	
// 	$sql = "SELECT *, (SELECT branch_name FROM branch WHERE branch_code = comp201.emp_branch) AS branch_name, (SELECT dept_name FROM department WHERE dept_id = comp201.emp_dept) AS dept_name FROM comp201 WHERE emp_code = ? AND emp_status <> 'Resign'";
// 	$data = array();
// 	$comp201 = array();
// 	$emp201 = array();
// 	$work_schedule = array();
// 	$dependents = array();
// 	$educational_background = array();
// 	$work_experience = array();
// 	$licenses = array();
// 	$pma = array();
// 	$pmes = array();
// 	$training = array();
// 	$da = array();
// 	$award = array();
// 	$salary = array();

// 	try{
// 		//$db = connectPayrollDB($payroll_db);
// 		$db = getConnection();
// 		$stmt = $db->prepare($sql);
// 		$stmt->execute(array($emp_code));
// 		$comp201 = $stmt->fetch();

// 		if(!$comp201){
// 			$sql = "SELECT *, (SELECT branch_name FROM branch WHERE branch_code = comp201.emp_branch) AS branch_name, (SELECT dept_name FROM department WHERE dept_id = comp201.emp_dept) AS dept_name FROM comp201 WHERE emp_barcode = ? AND emp_status <> 'Resign'";
// 			$db = null;
// 			// $db = connectPayrollDB($payroll_db);
// 			$db = getConnection();
// 			$stmt = $db->prepare($sql);
// 			$stmt->execute(array($emp_code));
// 			$comp201 = $stmt->fetch();
// 			$emp_code = $comp201['emp_code'];
// 		}
// 		$comp201['emp_name'] = $comp201['emp_fname'] . ' ' . $comp201['emp_mid'] . ' ' . $comp201['emp_lname'] . ' ' . $comp201['emp_suffix'];
// 		//$comp201['emp_name'] = $comp201['emp_fname'] . ' ' . $comp201['emp_mid'] . ' ' . $comp201['emp_lname'];
// 		$compDetails = array();
// 		$compDetails = getCompanyName($hris_code);
// 		$comp201['emp_company'] = $compDetails['comp_name'];
// 		$comp201['emp_pres'] = $compDetails['emp_pres'];

// 		$work_schedule = getEmpWorkSched($comp201['emp_code']);
// 		/*
// 		$sql = "SELECT b.* FROM comp201 a, group_schedule_hdr b WHERE a.schedule_code = b.group_code AND emp_code = ?";
// 		$db = null;
// 		// $db = connectPayrollDB($payroll_db);
// 		$db = getConnection();
// 		$stmt = $db->prepare($sql);
// 		$stmt->execute(array($comp201['emp_code']));
// 		while($row = $stmt->fetch()){
// 			$work_schedule[] = $row;
// 		}
// 		*/
		
// 		$sql = "SELECT * FROM emp201 WHERE emp_code = ?";
// 		$db = null;
// 		// $db = connectPayrollDB($payroll_db);
// 		$db = getConnection();
// 		$stmt = $db->prepare($sql);
// 		$stmt->execute(array($emp_code));
// 		$emp201 = $stmt->fetch();

// 		$sql = "SELECT * FROM emp_dependents WHERE emp_code = ?";
// 		$db = null;
// 		// $db = connectPayrollDB($payroll_db);
// 		$db = getConnection();
// 		$stmt = $db->prepare($sql);
// 		$stmt->execute(array($emp_code));
// 		while($row = $stmt->fetch()){
// 			$dependents[] = $row;
// 		}

// 		$sql = "SELECT * FROM emp_records WHERE emp_code = ?";
// 		$db = null;
// 		// $db = connectPayrollDB($payroll_db);
// 		$db = getConnection();
// 		$stmt = $db->prepare($sql);
// 		$stmt->execute(array($emp_code));
// 		while($row = $stmt->fetch()){
// 			$work_experience[] = $row;
// 		}

// 		$sql = "SELECT * FROM emp_educ WHERE emp_code = ?";
// 		$db = null;
// 		// $db = connectPayrollDB($payroll_db);
// 		$db = getConnection();
// 		$stmt = $db->prepare($sql);
// 		$stmt->execute(array($emp_code));
// 		while($row = $stmt->fetch()){
// 			$educational_background[] = $row;
// 		}

// 		$sql = "SELECT * FROM emp_license WHERE emp_code = ?";
// 		$db = null;
// 		// $db = connectPayrollDB($payroll_db);
// 		$db = getConnection();
// 		$stmt = $db->prepare($sql);
// 		$stmt->execute(array($emp_code));
// 		while($row = $stmt->fetch()){
// 			$licenses[] = $row;
// 		}

// 		$sql = "SELECT * FROM employee_pma WHERE id_no = ? ORDER BY move_date DESC";
// 		$db = null;
// 		// $db = connectPayrollDB($payroll_db);
// 		$db = getConnection();
// 		$stmt = $db->prepare($sql);
// 		$stmt->execute(array($emp_code));
// 		while($row = $stmt->fetch()){
// 			$pma[] = $row;
// 		}

// 		$sql = "SELECT * FROM employee_pmes WHERE id_no = ? ORDER BY move_date DESC";
// 		$db = null;
// 		// $db = connectPayrollDB($payroll_db);
// 		$db = getConnection();
// 		$stmt = $db->prepare($sql);
// 		$stmt->execute(array($emp_code));
// 		while($row = $stmt->fetch()){
// 			$pmes[] = $row;
// 		}

// 		// $sql = "SELECT * FROM res_training WHERE id_no = ? ORDER BY train_date DESC"; - 250115

// 		/* new code for training */
// 		$sql = "SELECT  * FROM res_training WHERE id_no = ? ORDER BY train_date DESC";
// 		/* end of new code */ 


// 		$db = null;
// 		// $db = connectPayrollDB($payroll_db);
// 		$db = getConnection();
// 		$stmt = $db->prepare($sql);
// 		$stmt->execute(array($emp_code));
// 		while($row = $stmt->fetch()){
// 			$training[] = $row;
// 		}

// 		$sql = "SELECT * FROM res_offense WHERE id_no = ? ORDER BY date_offense DESC";
// 		$db = null;
// 		// $db = connectPayrollDB($payroll_db);
// 		$db = getConnection();
// 		$stmt = $db->prepare($sql);
// 		$stmt->execute(array($emp_code));
// 		while($row = $stmt->fetch()){
// 			$da[] = $row;
// 		}

// 		$sql = "SELECT a.* FROM res_reward a, comp201 b WHERE b.emp_code = a.id_no AND b.emp_status <> 'Resign' AND id_no = ? ORDER BY date_reward DESC";
// 		$db = null;
// 		// $db = connectPayrollDB($payroll_db);
// 		$db = getConnection();
// 		$stmt = $db->prepare($sql);
// 		$stmt->execute(array($emp_code));
// 		while($row = $stmt->fetch()){
// 			$award[] = $row;
// 		}

// 		/* new code 250115 */
			
// 		$sql = "SELECT (SELECT d_name FROM department_list WHERE id = a.dept_code) AS dept_des,
// 			(SELECT di_name FROM division_list WHERE id = a.div_code) AS div_des, (SELECT sect_name FROM section_list WHERE id = a.sect_code) AS sect_des,
			
// 			(SELECT Post_title FROM position_list WHERE id = a.position) AS post_des , 
// 			(SELECT dept_head_id FROM department_head WHERE dept_id = a.dept_code) AS recommender , 
// 			(SELECT dept_head_id FROM department_head WHERE dept_id = '22') AS approver ,  -- for vp finance---
// 			(SELECT div_head_id FROM division_head WHERE div_id = '64') AS noter   -- for vp finance---
			
// 			FROM employee_record a WHERE a.emp_code = '" . $emp_code . "'";
// 		$db = null;
// 		// $db = connectPayrollDB($payroll_db);
// 		$db = getConnection();
// 		$stmt = $db->prepare($sql);
// 		$stmt->execute(array($emp_code));
// 		while($row = $stmt->fetch()){
// 			$branch[] = $row;
// 		}


// 		/* end of new code*/


// 		/*

// 		$sql = "SELECT * FROM emp_salary_history WHERE emp_code = ? ORDER BY updated_dt DESC";
// 		$db = null;
// 		// $db = connectPayrollDB($payroll_db);
// 		$db = getConnection();
// 		$stmt = $db->prepare($sql);
// 		$stmt->execute(array($emp_code));
// 		while($row = $stmt->fetch()){
// 			$salary[] = $row;
// 		}
// 		*/

// 		$sql = "SELECT COUNT(*) AS vl FROM leave_table where lv_emp_code= ? AND lv_type='VL' AND lv_status='X'";
// 		$db = null;
// 		// $db = connectPayrollDB($payroll_db);
// 		$db = getConnection();
// 		$stmt = $db->prepare($sql);
// 		$stmt->execute(array($emp_code));
// 		$vl = $stmt->fetch();



// 		$sql = "SELECT COUNT(*) AS sl FROM leave_table where lv_emp_code= ? AND lv_type='SL' AND lv_status='X'";
// 		$db = null;
// 		// $db = connectPayrollDB($payroll_db);
// 		$db = getConnection();
// 		$stmt = $db->prepare($sql);
// 		$stmt->execute(array($emp_code));
// 		$sl = $stmt->fetch();





// 		//Access Details

// 		$data['comp201'] = $comp201;
// 		$data['work_schedule'] = $work_schedule;
// 		$data['emp201'] = $emp201;
// 		$data['dependents'] = $dependents;
// 		$data['work_experience'] = $work_experience;
// 		$data['educational_background'] = $educational_background;
// 		$data['licenses'] = $licenses;
// 		$data['pma'] = $pma;
// 		$data['pmes'] = $pmes;
// 		$data['training'] = $training;
// 		$data['da'] = $da;
// 		$data['award'] = $award;
// 		$data['salary'] = $salary;
// 		$data['vl'] = $vl;
// 		$data['sl'] = $sl;
		
// 		/* new code 250115*/
// 		$data['branch'] = $branch[0];

// 		/* end of new code */ 


// 	}catch(PDOException $e) {
// 		error_log($e);
// 		$data[] = $e;
// 	}

// 	echo json_encode(utf8ize($data));
// }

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

// function getApplicantDetails(){
// 	$app = Slim::getInstance();
// 	$app->response()->header("Content-Type", "application/json");
// 	$post = json_decode($app->request()->getBody());
// 	$data = get_object_vars($post);

// 	$applicant_id = $data['id'];
// 	$data = array();
// 	$family = array();
// 	$educational_background = array();
// 	$work_experience = array();
// 	$scholarship = array();
// 	$license_exam = array();
// 	$training = array();
// 	$additional_info = array();

// 	$sql = "SELECT * FROM app_personal_data WHERE applicant_id = ?";
// 	try{
// 		$db = getConnection();
// 		$stmt = $db->prepare($sql);
// 		$stmt->execute(array($applicant_id));
// 		while($row = $stmt->fetch()){
// 			$row['app_bday'] = date('Y-m-d', strtotime($row['app_bday']));
// 			$data[] = $row;
// 		}
// 		$sql = "SELECT * FROM app_fam_member WHERE applicant_id = ?";
// 		$db = null;
// 		$db = getConnection();
// 		$stmt = $db->prepare($sql);
// 		$stmt->execute(array($applicant_id));
// 		while($row = $stmt->fetch()){
// 			$row['app_fam_bday'] = date('Y-m-d', strtotime($row['app_fam_bday']));
// 			$family[] = $row;
// 		}
// 		$sql = "SELECT * FROM app_edu_background WHERE applicant_id = ?";
// 		$db = null;
// 		$db = getConnection();
// 		$stmt = $db->prepare($sql);
// 		$stmt->execute(array($applicant_id));
// 		while($row = $stmt->fetch()){
// 			$educational_background[] = $row;
// 		}
// 		$sql = "SELECT * FROM app_work_exp WHERE applicant_id = ?";
// 		$db = null;
// 		$db = getConnection();
// 		$stmt = $db->prepare($sql);
// 		$stmt->execute(array($applicant_id));
// 		while($row = $stmt->fetch()){
// 			$row['app_employ_f'] = date('Y-m-d', strtotime($row['app_employ_f']));
// 			$row['app_employ_t'] = date('Y-m-d', strtotime($row['app_employ_t']));
// 			$work_experience[] = $row;
// 		}
// 		$sql = "SELECT * FROM app_awards WHERE applicant_id = ?";
// 		$db = null;
// 		$db = getConnection();
// 		$stmt = $db->prepare($sql);
// 		$stmt->execute(array($applicant_id));
// 		while($row = $stmt->fetch()){
// 			$scholarship[] = $row;
// 		}
// 		$sql = "SELECT * FROM app_license_exam WHERE applicant_id = ?";
// 		$db = null;
// 		$db = getConnection();
// 		$stmt = $db->prepare($sql);
// 		$stmt->execute(array($applicant_id));
// 		while($row = $stmt->fetch()){
// 			$row['app_exam_date'] = date('Y-m-d', strtotime($row['app_exam_date']));
// 			$license_exam[] = $row;
// 		}
// 		$sql = "SELECT * FROM app_training WHERE applicant_id = ?";
// 		$db = null;
// 		$db = getConnection();
// 		$stmt = $db->prepare($sql);
// 		$stmt->execute(array($applicant_id));
// 		while($row = $stmt->fetch()){
// 			$row['app_date'] = date('Y-m-d', strtotime($row['app_date']));
// 			$training[] = $row;
// 		}
// 		$sql = "SELECT * FROM app_other_detail WHERE applicant_id = ?";
// 		$db = null;
// 		$db = getConnection();
// 		$stmt = $db->prepare($sql);
// 		$stmt->execute(array($applicant_id));
// 		while($row = $stmt->fetch()){
// 			$additional_info[] = $row;
// 		}

// 		$data['family'] = $family;
// 		$data['educational_background'] = $educational_background;
// 		$data['work_experience'] = $work_experience;
// 		$data['scholarship'] = $scholarship;
// 		$data['license_exam'] = $license_exam;
// 		$data['training'] = $training;
// 		$data['additional_info'] = $additional_info;

// 	}catch(PDOException $e) {
// 		$data[] = $e;
// 	}
// 	echo json_encode($data);
// }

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

		// if($applicant->additional_info->id == 0){
	 	// 	$sql = "INSERT INTO app_other_detail(app_languages_a, app_hobbies_a, app_strength_a, app_weakness_a, app_comp_sep, app_comp_sep_dtl, app_drive_year, app_drive_accident,app_drive_accident_dtl, applicant_id) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
	 	// }else{
			
	 	// 	$sql ="UPDATE app_other_detail SET app_languages_a = ?, app_hobbies_a = ?, app_strength_a = ?, app_weakness_a = ?, app_comp_sep = ?, app_comp_sep_dtl = ?, app_drive_year = ?, app_drive_accident = ?, app_drive_accident_dtl = ? WHERE id = ?";
	 	// }

 		// $db = null;
 		// $db = getConnection();
 		// $stmt = $db->prepare($sql);
 		// $stmt->execute(array(
 		// 	$applicant->additional_info->app_languages_a,
 		// 	$applicant->additional_info->app_hobbies_a,
 		// 	$applicant->additional_info->app_strength_a,
 		// 	$applicant->additional_info->app_weakness_a,
 		// 	$applicant->additional_info->app_comp_sep,
 		// 	$applicant->additional_info->app_comp_sep_dtl,
 		// 	$applicant->additional_info->app_drive_year,
 		// 	$applicant->additional_info->app_drive_accident,
 		// 	$applicant->additional_info->app_drive_accident_dtl,
 		// 	$applicant->additional_info->id
 		// ));

		 if($applicant->additional_info->id == 0){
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
				isset($work->app_emp_name) ? $work->app_emp_name : null,
				isset($work->app_last_post) ? $work->app_last_post : null,
				isset($work->app_employ_f) ? $work->app_employ_f : null,
				isset($work->app_employ_t) ? $work->app_employ_t : null,
				isset($work->app_salary) ? $work->app_salary : null,
				isset($work->app_responsibility) ? $work->app_responsibility : null,
				$work->applicant_id
			));
		}else{
			$sql = "UPDATE app_work_exp SET app_emp_name = ?, app_last_post = ?, app_employ_f = ?, app_employ_t = ?, app_salary = ?, app_responsibility = ? WHERE id = ?";
			$db = null;
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute(array(
				isset($work->app_emp_name) ? $work->app_emp_name : null,
				isset($work->app_last_post) ? $work->app_last_post : null,
				isset($work->app_employ_f) ? $work->app_employ_f : null,
				isset($work->app_employ_t) ? $work->app_employ_t : null,
				isset($work->app_salary) ? $work->app_salary : null,
				isset($work->app_responsibility) ? $work->app_responsibility : null,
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


		// Save photo if provided
		if(isset($applicant->app_photo_type) && $applicant->app_photo_type){
			// Use DOCUMENT_ROOT to get the correct base path
			$dir = $_SERVER['DOCUMENT_ROOT'] . "/HRIS-Plus-Version-2.0/contents/images/applicants/";

			if($applicant->app_photo_type == "image/jpeg"){
				$applicant->app_photo = str_replace('data:image/jpeg;base64,', '', $applicant->app_photo);
				$type = ".png";
			}else{
				$applicant->app_photo = str_replace('data:image/png;base64,', '', $applicant->app_photo);
				$type = ".png";
			}
			$applicant->app_photo = str_replace(' ', '+', $applicant->app_photo);
			$photoData = base64_decode($applicant->app_photo);
			
			// Use app_no (applicant code) as filename
			$filename = isset($applicant->app_no) ? $applicant->app_no : $applicant->applicant_id;
			$file = $dir . $filename . $type;
			
			// Delete old photo if it exists
			if(file_exists($file)){
				unlink($file);
			}
			
			$success = file_put_contents($file, $photoData);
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
	
	// Check if file was uploaded
	$hasFile = isset($_FILES["file"]) && !empty($_FILES["file"]["name"]);
	$fileName = $hasFile ? $_FILES["file"]["name"] : '';
	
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
				$fileName,
				'A',
				$emp_code,
				$requested_by,
				$approved_by
		))){
			if($hasFile){
				$uploadDir = $_SERVER['DOCUMENT_ROOT'] . "/HRIS-Plus-Version-2.0/contents/images/announcements/";
				$fileNameBase = basename($fileName);
				$destination = $uploadDir . $fileNameBase;
				if(move_uploaded_file($_FILES["file"]["tmp_name"], $destination)){
					$data['message'] = "success";
				} else {
					$data['message'] = "failed";
				}
			} else {
				$data['message'] = "success";
			}
		} else {
			$data['message'] = "failed";
		}
	} else {
		// Update the announcement including the image attachment
		$sql = "UPDATE announcement SET title = ?, description = ?, event_date = ?, start_date = ?, expiry_date = ?, requested_by = ?, approved_by = ?" . ($hasFile ? ", img_attachment = ?" : "") . " WHERE id = ?";
		$db = null;
		$db = getConnection();
		$stmt = $db->prepare($sql);
		
		$params = array(
				$title,
				$description,
				$event_date,
				$start_date,
				$expiry_date,
				$requested_by,
				$approved_by
		);
		
		if($hasFile){
			$params[] = $fileName;
		}
		$params[] = $id;
		
		if($stmt->execute($params)){
			if($hasFile){
				// Move the new image file
				$uploadDir = $_SERVER['DOCUMENT_ROOT'] . "/HRIS-Plus-Version-2.0/contents/images/announcements/";
				$fileNameBase = basename($fileName);
				$destination = $uploadDir . $fileNameBase;
				if(move_uploaded_file($_FILES["file"]["tmp_name"], $destination)){
					$data['message'] = "success";
				} else {
					$data['message'] = "failed";
				}
			} else {
				$data['message'] = "success";
			}
		} else {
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

// function getHeads(){
// 	$app = Slim::getInstance();
// 	$app->response()->header("Content-Type", "application/json");
// 	$post = json_decode($app->request()->getBody());
// 	$data = get_object_vars($post);

// 	$company = $data['company'];

// 	$data = array();
// 	$sql = "SELECT id, Post_title FROM position_list WHERE (ch = 'Y' OR dh = 'Y' OR dvh = 'Y' OR sh = 'Y') AND comp_id = (SELECT id FROM Company_list WHERE id = " . $company . ") ORDER BY Post_title";
// 	$db = getConnection();
// 	$stmt = $db->prepare($sql);
// 	$stmt->execute();
// 	$data[] = array('id'=>0, 'Post_title'=>'----NONE----');
// 	while($row = $stmt->fetch()){
// 		$data[] = $row;
// 	}

// 	echo json_encode($data);
// }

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
			LEFT JOIN EMP201 b ON a.emp_code = b.emp_code 
			LEFT JOIN EMPLOYEE_RECORD c ON a.emp_code = c.emp_code
			LEFT JOIN COMPANY_LIST d ON c.company_code = d.id
			LEFT JOIN POSITION_LIST e ON c.position = e.id
			LEFT JOIN BRANCH f ON a.emp_branch = f.branch_code
			LEFT JOIN DEPARTMENT_LIST g ON c.dept_code = g.id
			LEFT JOIN DIVISION_LIST h ON c.div_code = h.id
			LEFT JOIN EMPLOYEE_LIST i ON a.emp_code = i.emp_code
			WHERE (a.emp_lname LIKE '%{$name}%' OR a.emp_code LIKE '%{$name}%')
		";
	}else{
		/*
		$sql = "SELECT a.emp_lname + ', ' + a.emp_fname + ' ' + a.emp_mid AS emp_name, a.*, b.*, (SELECT branch_name FROM branch WHERE branch_code = a.emp_branch) AS emp_branch_name, (SELECT dept_name FROM department WHERE dept_id = a.emp_dept) AS emp_department FROM comp201 a, emp201 b WHERE a.emp_code = b.emp_code AND a.emp_status <> 'Resign' AND (a.emp_lname LIKE '%{$name}%' OR a.emp_code LIKE '%{$name}%')";
		*/
		$sql = "
		SELECT e.post_title, c.company_code, d.comp_name, f.branch_name, g.d_name, h.di_name, a.*, b.* 
			FROM COMP201 a 
			LEFT JOIN EMP201 b ON a.emp_code = b.emp_code 
			LEFT JOIN EMPLOYEE_RECORD c ON a.emp_code = c.emp_code
			LEFT JOIN COMPANY_LIST d ON c.company_code = d.id
			LEFT JOIN POSITION_LIST e ON c.position = e.id
			LEFT JOIN BRANCH f ON a.emp_branch = f.branch_code
			LEFT JOIN DEPARTMENT_LIST g ON c.dept_code = g.id
			LEFT JOIN DIVISION_LIST h ON c.div_code = h.id
			LEFT JOIN EMPLOYEE_LIST i ON a.emp_code = i.emp_code
			WHERE (a.emp_status <> 'RESIGNED' and a.emp_status <> 'Resign' and i.emp_status = 'ACT') AND (a.emp_lname LIKE '%{$name}%' OR a.emp_code LIKE '%{$name}%')
		";
	}
	
	try{
		$db = null;
		//$db = connectPayrollDB($datasource);
		error_log('SQL:'.$sql . $companyFilter . ' ORDER BY a.emp_lname, a.emp_fname');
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

// function getPendingPR(){
// 	$data = array();
// 	$sql = "SELECT a.*, b.comp_id, c.comp_name, c.comp_prefix FROM pr_details a, position_list b, Company_list c WHERE a.pr_status = ? AND a.pr_position_id = b.id AND b.comp_id = c.id ORDER BY a.id DESC";
// 	try{
// 		$db = getConnection();
// 		$stmt = $db->prepare($sql);
// 		$stmt->execute(array('X'));
// 		while($row = $stmt->fetch()){
// 			$row['pr_qty_hired'] = (int)$row['pr_qty_hired'];
// 			$data[] = $row;
// 		}
// 	}catch(PDOException $e){
// 		$data['message'] = "Error: " . $e;
// 	}

// 	echo json_encode($data);
// }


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
					sendNotifFAEmployeeRNF($applicant_details->app_fname, $applicant_details->app_mi, $applicant_details->app_lname, $applicant_details->poslvldesc, $prDetails['comp_prefix']);
				}
				else if($poslvl == 7 || $poslvl == 8){
					sendNotifFAEmployeeSS($applicant_details->app_fname, $applicant_details->app_mi, $applicant_details->app_lname, $applicant_details->poslvldesc, $prDetails['comp_prefix']);
				}
				else if($poslvl == 9 || $poslvl == 10 || $poslvl == 11){
					sendNotifFAEmployeeMM($applicant_details->app_fname, $applicant_details->app_mi, $applicant_details->app_lname, $applicant_details->poslvldesc, $prDetails['comp_prefix']);
				}	
				else if($poslvl == 12 || $poslvl == 13 || $poslvl == 14 || $poslvl == 15){
					sendNotifFAEmployeeAGM($applicant_details->app_fname, $applicant_details->app_mi, $applicant_details->app_lname, $applicant_details->poslvldesc, $prDetails['comp_prefix']);
				}
			
		}else{
			$data['message'] = "failed";
		}
	}catch(PDOException $e){
		$data['message'] = "Error: " . $e;
	}

	echo json_encode($data);
}



// function saveApplicantToEmployeeRecord(){
// 	$app = Slim::getInstance();
// 	$app->response()->header("Content-Type", "application/json");
// 	$post = json_decode($app->request()->getBody());
// 	$data = get_object_vars($post);

// 	$applicant_details = $data['applicant_details'];
// 	$prID = $data['prID'];
// 	// $datasource = $data['datasource'];

// 	// $poslvl = $data['poslvl'];
// 	$dateHire = convertDate($data['dateHire']);
// 	$basicPay = $data['basicPay'];
// 	$remarks = $data['remarks'];
// 	$userName = $data['userName'];
// 	$dateNow = convertDate($data['dateNow']);
	
// 	// $dateHire = date('Y-m-d', strtotime($data['dateHire']));
// 	$prDetails = getPRDetSubmit($prID);
// 	// $pr = $prDetails['pr_position_des'];
// 	$emp_code = createNewID($applicant_details->app_fname, $applicant_details->app_mi, $applicant_details->app_lname, $prDetails['comp_prefix']);

// 	try{
// 		if($emp_code != ''){
// 			$data = array();
// 			$data['applicant_status'] = updateHiringApplicantRecord($applicant_details);
// 			$payroll_status = insertToPayrollEmployeeRecord($applicant_details, $emp_code, $prDetails, $applicant_details->datasource, $applicant_details->pos_lvl, $applicant_details->pos_lvldesc, $dateHire, $basicPay, $remarks, $userName, $dateNow);
			
// 			$sql = "INSERT INTO Employee_list(sur_name, given_name, mi_name, u_type, emp_email, emp_code, u_code, u_pass, emp_status) VALUES(?,?,?,?,?,?,?,?,?)";
// 			$db = getConnection();
// 			$stmt = $db->prepare($sql);
// 			$stmt->execute(array(
// 				(string)$applicant_details->app_lname,
// 				(string)$applicant_details->app_fname,
// 				(string)$applicant_details->app_mi,
// 				(string)'user',
// 				(string)$applicant_details->app_email,
// 				(string)$emp_code,
// 				(string)$emp_code,
// 				(string)$emp_code,
// 				(string)'ACT'
// 			));
// 			$db = null;

// 			$sql = "INSERT INTO employee_record(emp_code, emp_fname, emp_mi, emp_lname, emp_name, payroll_db, company_code, dept_code, div_code, sect_code, position) 
// 					VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
// 			$db = getConnection();
// 			$stmt = $db->prepare($sql);
// 			$stmt->execute(array(
// 				(string)$emp_code,
// 				(string)$applicant_details->app_fname,
// 				(string)$applicant_details->app_mi,
// 				(string)$applicant_details->app_lname,
// 				(string)$applicant_details->app_lname . " " . $applicant_details->app_fname . " " . $applicant_details->app_mi,
// 				(string)$applicant_details->datasource,
// 				(int)$prDetails['comp_id'],
// 				(int)$prDetails['pr_dept'],
// 				(int)$prDetails['pr_div'],
// 				(int)$prDetails['sect_id'],
// 				(int)$prDetails['pr_position_id']
// 			));

// 			$sql = "UPDATE app_personal_data SET app_status = ? WHERE id = ?";
// 			$db = getConnection();
// 			$stmt = $db->prepare($sql);
// 			$stmt->execute(array("H", (int)$applicant_details->id));

// 			$data['pr_status'] = updatePRHiring($prID, $applicant_details->applicant_id);
// 			if(file_exists("../contents/images/applicants/".$applicant_details->applicant_id.".png")){
// 				copy("../contents/images/applicants/".$applicant_details->applicant_id.".png","../contents/images/employees/".$emp_code.".jpg");
// 			}
			
// 			$data['message'] = "success";
// 			$data['emp_code'] = $emp_code;
// 			$emp_name = $applicant_details->app_lname . " " . $applicant_details->app_fname . " " . $applicant_details->app_mi;
// 			sendNotifNewEmployee($emp_code, $emp_name, $prDetails['comp_prefix'], (string)$dateHire, (string)$applicant_details->hired_by);
// 		}else{
// 			$data['message'] = "failed";
// 		}
// 	}catch(PDOException $e){
// 		error_log($e);
// 		$data['message'] = "Error: " . $e;
// 	}

// 	echo json_encode($data);
// }










// function updatePRHiring($prID, $applicant_id){
// 	$sql = "UPDATE pr_details SET pr_qty_hired = ISNULL(pr_qty_hired, 0 ) + 1, applicant_id = ISNULL(applicant_id, '') + '" . (string)$applicant_id . "' WHERE pr_position_des = ?";
// 	$db = null;
// 	$db = getConnection();
// 	$stmt = $db->prepare($sql);
// 	$stmt->execute(array((string)$prID));

// 	$sql = "SELECT * FROM pr_details WHERE pr_position_des = ?";
// 	$db = null;
// 	$db = getConnection();
// 	$stmt = $db->prepare($sql);
// 	$stmt->execute(array((string)$prID));
// 	$row = $stmt->fetch();
// 	if((int)$row['pr_qty_hired'] >= (int)$row['pr_num_rqrd']){
// 		//CLOSE THE PR
// 		$sql = "UPDATE pr_details SET pr_status = ? WHERE pr_position_des = ?";
// 		$db = null;
// 		$db = getConnection();
// 		$stmt = $db->prepare($sql);
// 		$stmt->execute(array("CL", (int)$prID));
// 		return "PR #: " . $prID . " <br/> Position Title: " . $row['pr_position_des'] . " <br/> PR Qty: " . $row['pr_qty_hired'] . " / " . $row['pr_num_rqrd'] . " <br/> PR Status: CLOSED";
// 		//return "Personnel Requisition #" . $prID . " has been updated to Closed status";
// 	}else{
// 		return "PR #: " . $prID . " <br/> Position Title: " . $row['pr_position_des'] . " <br/> PR Qty: " . $row['pr_qty_hired'] . " / " . $row['pr_num_rqrd'] . " <br/> PR Status: OPEN";
// 		//return "Required number for this position is " . $row['pr_qty_hired'] . " / " . $row['pr_num_rqrd'];
// 	}

// }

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

// function insertToPayrollEmployeeRecord($applicant_details, $emp_code, $prDetails, $datasource, $poslvl, $poslvldesc, $dateHire, $basicPay, $remarks, $userName, $dateNow){

// 	try{
// 		// comp201
// 		$act ="ACTIVE";
// 		$reg ="REGULAR";
// 		$yes ="YES";
// 		$mon ="MONTHLY";
// 		$dateToday = date("Y-m-d");
// 		$age = dateDiff($dateToday, convertDate($applicant_details->app_bday), "year");

// 		$sql = "INSERT INTO comp201(emp_code, emp_lname, emp_fname, emp_mid, emp_suffix, emp_position, position_lvl, emp_hdate, emp_status, emp_type, emp_sssno, emp_pagno, emp_tinno, emp_probi, emp_rtype, emp_branch) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
// 		$db = null;
// 		$db = getConnection();
// 		$stmt = $db->prepare($sql);
// 		$stmt->execute(array(
// 			(string)$emp_code,
// 			(string)$applicant_details->app_lname,
// 			(string)$applicant_details->app_fname,
// 			(string)$applicant_details->app_mi,			
// 			(string)$applicant_details->app_suffix,
// 			(string)$prDetails['pr_position_des'],
// 			(string)$poslvl,
// 			(string)convertDate($dateHire),
// 			(string)$act,
// 			(string)$reg,
// 			(string)$applicant_details->app_sss,
// 			(string)$applicant_details->app_pagibig,			
// 			(string)$applicant_details->app_tin,
// 			(string)$yes,
// 			(string)$mon,
// 			(string)$applicant_details->emp_branch
// 		));

// 		// emp201		
// 		$sql = "INSERT INTO emp201(emp_email, emp_bday, emp_dplace, emp_religion, emp_nationality, emp_marital_status, emp_gender, emp_age, emp_height, emp_weight, emp_philno,
// 			e_con_name,e_con_num, emp_notes, e_con_name2, e_con_num2, emp_notes2,
// 			emp_city_house_no, emp_city_bldng_name, emp_city_street, emp_city_subd, emp_city_brngy, emp_city_city, emp_city_prov, emp_city_zip,
// 			emp_perm_house_no, emp_perm_bldng_name, emp_perm_street, emp_perm_subd, emp_perm_brngy, emp_perm_city, emp_perm_prov, emp_perm_zip,
// 		 	emp_code) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
// 		$db = null;
// 		$db = getConnection();
// 		$stmt = $db->prepare($sql);
// 		$stmt->execute(array(
// 			(string)$applicant_details->app_email,
// 			(string)convertDate($applicant_details->app_bday),
// 			(string)$applicant_details->app_bday_place,
// 			(string)$applicant_details->app_religion,
// 			(string)$applicant_details->app_nationality,
// 			(string)$applicant_details->app_m_status,
// 			(string)$applicant_details->app_gender,
// 			(int)$age,
// 			(string)$applicant_details->app_height,
// 			(string)$applicant_details->app_weight,
// 			(string)$applicant_details->app_philhealth,
// 			(string)$applicant_details->app_e_name,
// 			(string)$applicant_details->app_e_number,
// 			(string)$applicant_details->app_e_notes,
// 			(string)$applicant_details->app_e_name2,
// 			(string)$applicant_details->app_e_number2,
// 			(string)$applicant_details->app_e_notes2,

// 			(string)$applicant_details->app_city_house_no,
// 			(string)$applicant_details->app_city_bldng_name,
// 			(string)$applicant_details->app_city_street,
// 			(string)$applicant_details->app_city_subd,
// 			(string)$applicant_details->app_city_brngy,
// 			(string)$applicant_details->app_city_city,
// 			(string)$applicant_details->app_city_prov,
// 			(string)$applicant_details->app_city_zip,
// 			(string)$applicant_details->app_perm_house_no,
// 			(string)$applicant_details->app_perm_bldng_name,
// 			(string)$applicant_details->app_perm_street,
// 			(string)$applicant_details->app_perm_subd,
// 			(string)$applicant_details->app_perm_brngy,
// 			(string)$applicant_details->app_perm_city,
// 			(string)$applicant_details->app_perm_prov,
// 			(string)$applicant_details->app_perm_zip, 

// 			(string)$emp_code
// 		));
		
// 		// salary hirstory
// 		$sql = "INSERT INTO emp_salary_history(emp_code, date_effect, basic_pay, remarks, updated_by, updated_dt) VALUES(?, ?, ?, ?, ?, ?)";
// 		$db = null;
// 		$db = getConnection();
// 		$stmt = $db->prepare($sql);
// 		$stmt->execute(array(
// 			(string)$emp_code,
// 			(string)convertDate($dateHire),
// 			(string)$basicPay,
// 			(string)$remarks,
// 			(string)$userName,
// 			(string)convertDate($dateNow)
// 		));

// 		// work experience
// 		foreach($applicant_details->work_experience AS $work){
// 			$sql = "INSERT INTO emp_records(company_name, position, started, ended, emp_code) VALUES(?, ?, ?, ?, ?)";
// 			$db = null;
// 			// $db = connectPayrollDB($datasource);
// 			$db = getConnection();
// 			$stmt = $db->prepare($sql);
// 			$stmt->execute(array(
// 				$work->app_emp_name,
// 				$work->app_last_post,
// 				(string)date('Y-m-d', strtotime($work->app_employ_f)),
// 				(string)date('Y-m-d', strtotime($work->app_employ_t)),
// 				$emp_code
// 			));
// 		}

// 		// education
// 		foreach($applicant_details->educational_background AS $educ){
// 			$sql = "INSERT INTO emp_educ(level, school, dgree_course, year, yrfrom, yrto, emp_code) VALUES(?, ?, ?, ?, ?, ?, ?)";
// 			$db = null;
// 			// $db = connectPayrollDB($datasource);
// 			$db = getConnection();			
// 			$stmt = $db->prepare($sql);
// 			$stmt->execute(array(
// 				$educ->app_edu_level,
// 				$educ->app_edu_name,
// 				$educ->app_course,
// 				$educ->app_grad_year,
// 				$educ->app_year_started,
// 				$educ->app_year_ended,				
// 				$emp_code
// 			));
// 		}

// 		// family
// 		foreach ($applicant_details->family AS $family) {
// 			$sql = "INSERT INTO emp_dependents(name_dep, bdate_dep, rel_dep, occ_dep, add_dep, num_dep, emp_code) VALUES(?, ?, ?, ?, ?, ?, ?)";
// 				$db = null;
// 				// $db = connectPayrollDB($datasource);
// 				$db = getConnection();
// 				$stmt = $db->prepare($sql);
// 				$stmt->execute(array(
// 					(string)$family->app_fam_name,
// 					(string)date('Y-m-d', strtotime($family->app_fam_bday)),
// 					(string)$family->app_relation_to,
// 					(string)$family->app_fam_occupation,					
// 					(string)$family->app_fam_add,
// 					(string)$family->app_contact_no,
// 					(string)$emp_code
// 				));
// 		}

// 		// trainings
// 		foreach($applicant_details->training AS $train){
// 			$sql = "INSERT INTO res_training(id_no, train_date, training) VALUES(?, ?, ?)";
// 			$db = null;
// 			// $db = connectPayrollDB($datasource);
// 			$db = getConnection();
// 			$stmt = $db->prepare($sql);
// 			$stmt->execute(array(
// 					(string)$emp_code,
// 					(string)date('Y-m-d', strtotime($train->app_date)),
// 					(string)$train->app_title
// 				));
// 		}
		
// 		// PAYROLL DB INSERTION //


// 		// comp201
// 		$sql = "INSERT INTO comp201(emp_fname, emp_mid, emp_lname, emp_basic, emp_sssno, emp_tinno, emp_pagno, emp_status, emp_rtype, emp_position, emp_hdate, emp_sss, emp_pagibig, emp_tax, emp_code) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
// 		$db = null;
// 		$db = connectPayrollDB($datasource);
// 		$stmt = $db->prepare($sql);
// 		$stmt->execute(array(
// 			(string)$applicant_details->app_fname,
// 			(string)$applicant_details->app_mi,
// 			(string)$applicant_details->app_lname,
// 			(string)$basicPay,
// 			(string)$applicant_details->app_sss,
// 			(string)$applicant_details->app_tin,
// 			(string)$applicant_details->app_pagibig,
// 			"Probationary",
// 			"Monthly Rate",
// 			(string)$prDetails['pr_position_des'],
// 			(string)$dateHire,
// 			"Y",
// 			"Y",
// 			"Y",
// 			(string)$emp_code
// 		));

// 		// emp201
// 		$res_add_a = $applicant_details->app_city_house_no +" "+ $applicant_details->app_city_bldng_name +" "+ $applicant_details->app_city_street +" "+ $applicant_details->app_city_subd +" "+ $applicant_details->app_city_brngy +" "+ $applicant_details->app_city_city +" "+ $applicant_details->app_city_prov +" "+ $applicant_details->app_city_zip;
// 		$city_add_a = $applicant_details->app_perm_house_no +" "+$applicant_details->app_perm_bldng_name +" "+ $applicant_details->app_perm_street +" "+ $applicant_details->app_perm_subd +" "+ $applicant_details->app_perm_brngy +" "+ $applicant_details->app_perm_city +" "+ $applicant_details->app_perm_prov +" "+$applicant_details->app_perm_zip;

// 		$sql = "INSERT INTO emp201(emp_add, emp_city_add, emp_email, emp_bday, emp_dplace, emp_religion, emp_nationality, emp_marital_status, emp_gender, emp_age, emp_height, emp_weight, emp_philno, e_con_name, e_con_num, emp_notes, emp_code) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
// 		$db = null;
// 		$db = connectPayrollDB($datasource);
// 		$stmt = $db->prepare($sql);
// 		$stmt->execute(array(
// 			(string)$res_add_a,
// 			(string)$city_add_a,
// 			(string)$applicant_details->app_email,
// 			(string)convertDate($applicant_details->app_bday),
// 			(string)$applicant_details->app_bday_place,
// 			(string)$applicant_details->app_religion,
// 			(string)$applicant_details->app_nationality,
// 			(string)$applicant_details->app_m_status,
// 			(string)$applicant_details->app_gender,
// 			(int)$age,
// 			(string)$applicant_details->app_height,
// 			(string)$applicant_details->app_weight,
// 			(string)$applicant_details->app_philhealth,
// 			(string)$applicant_details->app_e_name,
// 			(string)$applicant_details->app_e_number,
// 			(string)$applicant_details->app_e_notes,
// 			(string)$emp_code
// 		));

// 		// work experience
// 		foreach($applicant_details->work_experience AS $work){
// 			$sql = "INSERT INTO emp_records(company_name, position, started, ended, emp_code) VALUES(?, ?, ?, ?, ?)";
// 			$db = null;
// 			$db = connectPayrollDB($datasource);
// 			$stmt = $db->prepare($sql);
// 			$stmt->execute(array(
// 				$work->app_emp_name,
// 				$work->app_last_post,
// 				(string)date('Y-m-d', strtotime($work->app_employ_f)),
// 				(string)date('Y-m-d', strtotime($work->app_employ_t)),
// 				$emp_code
// 			));
// 		}
// 		// educ
// 		foreach($applicant_details->educational_background AS $educ){
// 			$sql = "INSERT INTO emp_educ(level, school, dgree_course, year_graduated, emp_code) VALUES(?, ?, ?, ?, ?)";
// 			$db = null;
// 			$db = connectPayrollDB($datasource);
// 			$stmt = $db->prepare($sql);
// 			$stmt->execute(array(
// 				$educ->app_edu_level,
// 				$educ->app_edu_name,
// 				$educ->app_course,
// 				$educ->app_grad_year,
// 				$emp_code
// 			));
// 		}

// 		// training
// 		foreach($applicant_details->training AS $train){
// 			$sql = "INSERT INTO res_training(id_no, train_date, training) VALUES(?, ?, ?)";
// 			$db = null;
// 			$db = connectPayrollDB($datasource);
// 			$stmt = $db->prepare($sql);
// 			$stmt->execute(array(
// 					(string)$emp_code,
// 					(string)date('Y-m-d', strtotime($train->app_date)),
// 					(string)$train->app_title
// 				));
// 		}


// 		//new code
// 		// family
// 		// foreach ($applicant_details->family AS $family) {
// 		// 	$sql = "INSERT INTO emp_dependents(name_dep, bdate_dep, rel_dep, emp_code) VALUES(?, ?, ?, ?)";
// 		// 		$db = null;
// 		// 		// $db = connectPayrollDB($datasource);
// 		// 		$db = getConnection();
// 		// 		$stmt = $db->prepare($sql);
// 		// 		$stmt->execute(array(
// 		// 			(string)$family->app_fam_name,
// 		// 			(string)date('Y-m-d', strtotime($family->app_fam_bday)),
// 		// 			(string)$family->app_relation_to,
// 		// 			(string)$emp_code
// 		// 		));
// 		// }


// 		return "success";
// 	}catch(PDOException $e){
// 		error_log($e);
// 		return "Error: " . $e;
// 	}
	
// }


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
	$sql = "SELECT TOP 1 a.*, b.comp_id, c.comp_name, c.comp_prefix, b.sect_id FROM pr_details a, position_list b, Company_list c WHERE a.pr_position_id = b.id AND b.comp_id = c.id AND a.id = ?";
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

			$sqlHRIS = "INSERT INTO dtr_log(dtr_id, dtr_name, dtr_date, dtr_time, dtr_mode, dtr_company,dtr_source) VALUES(?, ?, ?, ?, ?, ?,?)";
			// hris mew_2015

			$db = getConnection();
			$stmt = $db->prepare($sqlHRIS);	
			$stmt->execute(array(
				(string)$emp_code, 
				strtoupper($emp_name), 
				$date, 
				$time, 
				strtoupper($mode), 
				strtoupper($identifierCodeForDB),
				"Manual Upload"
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
		else if($app_type == 'Suspension'){

			$sqlSuspension = "SELECT * FROM suspension_header WHERE ss_fdate BETWEEN ? AND ? AND ss_emp_name LIKE '%$emp_name%' ";
			$db = getConnection();
			$stmt = $db->prepare($sqlSuspension);	
			$stmt->execute(array(
				$date_from,
				$date_to
			));
			while($row = $stmt->fetch()){
				$row["id"] = $row["ss_id"];
				$row["type"] = "Suspension";
				$row["emp_code"] = $row["ss_emp_code"];
				$row["emp_name"] = $row["ss_emp_name"];
				$row["status"] = $row["ss_status"];
				$row["suspensionType"] = $row["ss_type"];
				$row["date_from"] = $row["ss_fdate"];
				$row["date_to"] = $row["ss_tdate"];
				$row["reason"] = $row["ss_reason"];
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
			else if($type == 'Suspension'){
				// Update suspension status to cancelled
				$sqlSuspensionHdr = "UPDATE suspension_header SET ss_status = 'C' WHERE ss_id = ?";

				$db = getConnection();
				$stmt = $db->prepare($sqlSuspensionHdr);	
				$stmt->execute(array($id));
				$data['suspension_header_result'] = "Success Suspension Header Update";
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
			$code = isset($employee->code) ? $employee->code : '';
			$classification = isset($employee->classification) ? $employee->classification : '';
			$type = isset($employee->type) ? $employee->type : '';
			$provider = isset($employee->provider) ? $employee->provider : '';
			
			if($id===0){
				$sqlInsert="INSERT INTO res_training(id_no, train_date, training, code, classification, type, provider) VALUES(?, ?, ?, ?, ?, ?, ?)";
				$db3 = getConnection();
				$stmt3 = $db3->prepare($sqlInsert);
				$stmt3->execute(array(
					$emp_code,
					convertDate($train_date),
					$training,
					$code,
					$classification,
					$type,
					$provider
				));
				$data["message"] = "success";
				$db3 = null;
			}
			else{
				$sqlUpd="UPDATE res_training SET train_date=?, training=?, code=?, classification=?, type=?, provider=? WHERE id_no='".$emp_code."' and id='".$id."'";
				$db2 = getConnection();
				$stmt2 = $db2->prepare($sqlUpd);	
				$stmt2->execute(array(
					convertDate($train_date),
					$training,
					$code,
					$classification,
					$type,
					$provider
				));
				$data["message"] = "success";	
				$db2 = null;
			}
			
		}
		$data["message1"] = "Successfully uploaded to HRIS";
	}
	catch(PDOException $e){
		$data["message"] = "Error: " . $e;
	}

	echo json_encode($data);
}




// function updTraining(){
// 	$app = Slim::getInstance();
// 	$app->response()->header("Content-Type", "application/json");
// 	$post = json_decode($app->request()->getBody());
// 	$data = get_object_vars($post);
	
// 	$employee_record = $data['employee_record'];
// 	$emp_code = $data['emp_code'];	
		
// 	try{
// 		$data = array();
		
// 		foreach($employee_record as $employee){
// 			$id = $employee->id;
// 			$train_date = $employee->train_date;
// 			$training = $employee->training;

// 			//new code
// 			$course_code = $employee->course_code;
			
			
// 			if($id===0){
// 				$sqlInsert="INSERT INTO res_training(id_no, train_date, training, course_code) VALUES(?, ?, ?,?)";
// 				$db3 = getConnection();
// 				$stmt3 = $db3->prepare($sqlInsert);
// 				$stmt3->execute(array(
// 					$emp_code,
// 					convertDate($train_date),
// 					$training,
// 					$course_code
// 				));
// 				$data["message"] = "success";
// 				$db3 = null;
// 			}
// 			else{
// 				$sqlUpd="UPDATE res_training SET train_date=?, training=?, course_code=? WHERE id_no='".$emp_code."' and id='".$id."'";
// 				$db2 = getConnection();
// 				$stmt2 = $db2->prepare($sqlUpd);	
// 				$stmt2->execute(array(
// 					convertDate($train_date),
// 					$training,
// 					$course_code
// 				));
// 				$data["message"] = "success";	
// 				$db2 = null;
// 			}
			
// 		}
// 		$data["message1"] = "Successfuly uploaded to HRIS";
// 	}
// 	catch(PDOException $e){
// 		$data["message"] = "Error: " . $e;
// 	}

// 	echo json_encode($data);
// }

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
				$stmt3 = $db3->prepare($sqlInsert);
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
	$sql = "SELECT id, level_des, level_code,rank  FROM position_level";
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


function getPendingApprovalCount(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$empCode = $data['empCode'];
	$oldApproverId = $data['oldApproverId'];
	$approvalType = $data['approvalType']; // 'ot', 'leave', 'ob', 'cws'
	
	// Determine table and column names based on approval type
	$tableConfig = array(
		'ot' => array('table' => 'ot_header', 'crt_id' => 'ot_crt_id', 'status' => 'ot_hdr_status'),
		'leave' => array('table' => 'leave_table', 'crt_id' => 'lv_emp_code', 'status' => 'lv_status'),
		'ob' => array('table' => 'ob_header', 'crt_id' => 'ob_crt_id', 'status' => 'ob_hdr_status'),
		'cws' => array('table' => 'cws_header', 'crt_id' => 'cws_crt_id', 'status' => 'cws_status')
	);
	
	if(!isset($tableConfig[$approvalType])){
		echo json_encode(array('count' => 0, 'error' => 'Invalid approval type'));
		return;
	}
	
	$config = $tableConfig[$approvalType];
	
	$sql = "SELECT COUNT(*) as pending_count 
			FROM " . $config['table'] . " 
			WHERE " . $config['crt_id'] . " = ? 
			AND approver = ? 
			AND " . $config['status'] . " = 'FA'";
	
	try{
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($empCode, $oldApproverId));
		$row = $stmt->fetch();
		
		echo json_encode(array('count' => $row['pending_count']));
	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}
}

function updatePendingApprovers(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$empCode = $data['empCode'];
	$oldApproverId = $data['oldApproverId'];
	$newApproverId = $data['newApproverId'];
	$approvalType = $data['approvalType']; // 'ot', 'leave', 'ob', 'cws'
	
	// Determine table and column names based on approval type
	$tableConfig = array(
		'ot' => array('table' => 'ot_header', 'crt_id' => 'ot_crt_id', 'status' => 'ot_hdr_status'),
		'leave' => array('table' => 'leave_table', 'crt_id' => 'lv_emp_code', 'status' => 'lv_status'),
		'ob' => array('table' => 'ob_header', 'crt_id' => 'ob_crt_id', 'status' => 'ob_hdr_status'),
		'cws' => array('table' => 'cws_header', 'crt_id' => 'cws_crt_id', 'status' => 'cws_status')
	);
	
	if(!isset($tableConfig[$approvalType])){
		echo json_encode(array('message' => 'failed', 'error' => 'Invalid approval type'));
		return;
	}
	
	$config = $tableConfig[$approvalType];
	
	$sql = "UPDATE " . $config['table'] . " 
			SET approver = ? 
			WHERE " . $config['crt_id'] . " = ? 
			AND approver = ? 
			AND " . $config['status'] . " = 'FA'";
	
	try{
		$db = getConnection();
		$stmt = $db->prepare($sql);
		if($stmt->execute(array($newApproverId, $empCode, $oldApproverId))){
			echo json_encode(array('message' => 'success', 'updated' => $stmt->rowCount()));
		}else{
			echo json_encode(array('message' => 'failed'));
		}
	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}
}

?>