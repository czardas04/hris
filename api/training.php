<?php
// Training Courses API - 251014

// Get all training courses
function getTrainingCourses(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	
	$datas = array();
	
	try {
		// JOIN to get classification and provider names - 251015
		$sql = "SELECT 
					tc.*,
					tcl.classification,
					tp.provider
				FROM training_courses tc
				LEFT JOIN training_classification tcl ON tc.classification_id = tcl.id
				LEFT JOIN training_provider tp ON tc.provider_id = tp.id
				ORDER BY tc.title ASC";
		
		$db = getConnection();
		$stmt = $db->query($sql);
		$stmt->execute();
		
		while($row = $stmt->fetch(PDO::FETCH_ASSOC)){
			// Convert required_levels string back to array for frontend
			if(!empty($row['required_levels'])){
				$row['required_levels_array'] = explode(',', $row['required_levels']);
			} else {
				$row['required_levels_array'] = array();
			}
			$datas[] = $row;
		}
		
		$db = null;
		
	} catch(PDOException $e) {
		$datas = array('error' => $e->getMessage());
	}
	
	echo json_encode(utf8ize($datas));
}

// Get single training course by ID
function getTrainingCourseById(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$id = $data['id'];
	$response = array();
	
	try {
		// JOIN to get classification and provider names - 251015
		$sql = "SELECT 
					tc.*,
					tcl.classification,
					tp.provider
				FROM training_courses tc
				LEFT JOIN training_classification tcl ON tc.classification_id = tcl.id
				LEFT JOIN training_provider tp ON tc.provider_id = tp.id
				WHERE tc.id = ?";
		
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($id));
		$row = $stmt->fetch(PDO::FETCH_ASSOC);
		
		if($row){
			// Convert required_levels string back to array for frontend
			if(!empty($row['required_levels'])){
				$row['required_levels_array'] = explode(',', $row['required_levels']);
			} else {
				$row['required_levels_array'] = array();
			}
			$response = $row;
		} else {
			$response['error'] = 'Training course not found';
		}
		
		$db = null;
		
	} catch(PDOException $e) {
		$response['error'] = $e->getMessage();
	}
	
	echo json_encode(utf8ize($response));
}

// Insert new training course
function insertTrainingCourse(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	// Extract values from the request
	$code = $data['code'];
	$title = $data['title'];
	$description = $data['description'];
	$classification_id = $data['classification_id']; // Changed to ID - 251015
	$class_hours = $data['class_hours'];
	$cost_per_hour = $data['cost_per_hour'];
	$cost_per_pax = $data['cost_per_pax'];
	$provider_id = $data['provider_id']; // Changed to ID - 251015
	$required_levels = $data['required_levels']; // This should be an array like [1,2,3]
	
	// Convert required_levels array to comma-separated string
	$required_levels_str = '';
	if(is_array($required_levels) && !empty($required_levels)){
		$required_levels_str = implode(',', $required_levels);
	}
	
	try {
		$response = array();
		
		// SQL insert query - using IDs instead of names - 251015
		$sql = "INSERT INTO training_courses (
					code, 
					title, 
					description, 
					classification_id, 
					class_hours, 
					cost_per_hour, 
					cost_per_pax, 
					provider_id, 
					required_levels
				) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)";
		
		// Database connection
		$db = getConnection();
		$stmt = $db->prepare($sql);
		
		// Execute the statement
		$stmt->execute(array(
			(string)$code,
			(string)$title,
			(string)$description,
			(int)$classification_id,
			(string)$class_hours,
			(string)$cost_per_hour,
			(string)$cost_per_pax,
			(int)$provider_id,
			(string)$required_levels_str
		));
		
		// Prepare success response
		$response['status'] = 'success';
		$response['message'] = 'Training course inserted successfully.';
		
		$db = null;
		
	} catch(PDOException $e) {
		// Handle database errors
		$response['status'] = 'error';
		$response['message'] = 'Database error: ' . $e->getMessage();
	}
	
	// Return response as JSON
	echo json_encode($response);
}

// Update existing training course
function updateTrainingCourse(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	// Extract values from the request
	$id = $data['id'];
	$code = $data['code'];
	$title = $data['title'];
	$description = $data['description'];
	$classification_id = $data['classification_id']; // Changed to ID - 251015
	$class_hours = $data['class_hours'];
	$cost_per_hour = $data['cost_per_hour'];
	$cost_per_pax = $data['cost_per_pax'];
	$provider_id = $data['provider_id']; // Changed to ID - 251015
	$required_levels = $data['required_levels']; // This should be an array like [1,2,3]
	
	// Convert required_levels array to comma-separated string
	$required_levels_str = '';
	if(is_array($required_levels) && !empty($required_levels)){
		$required_levels_str = implode(',', $required_levels);
	}
	
	try {
		$response = array();
		
		// SQL update query - using IDs instead of names - 251015
		$sql = "UPDATE training_courses SET 
					code = ?, 
					title = ?, 
					description = ?, 
					classification_id = ?, 
					class_hours = ?, 
					cost_per_hour = ?, 
					cost_per_pax = ?, 
					provider_id = ?, 
					required_levels = ?
				WHERE id = ?";
		
		// Database connection
		$db = getConnection();
		$stmt = $db->prepare($sql);
		
		// Execute the statement
		$stmt->execute(array(
			(string)$code,
			(string)$title,
			(string)$description,
			(int)$classification_id,
			(string)$class_hours,
			(string)$cost_per_hour,
			(string)$cost_per_pax,
			(int)$provider_id,
			(string)$required_levels_str,
			(int)$id
		));
		
		// Check if any row was affected
		if($stmt->rowCount() > 0){
			$response['status'] = 'success';
			$response['message'] = 'Training course updated successfully.';
		} else {
			$response['status'] = 'error';
			$response['message'] = 'No training course found with the provided ID or no changes made.';
		}
		
		$db = null;
		
	} catch(PDOException $e) {
		// Handle database errors
		$response['status'] = 'error';
		$response['message'] = 'Database error: ' . $e->getMessage();
	}
	
	// Return response as JSON
	echo json_encode($response);
}

// Delete training course
function deleteTrainingCourse(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$id = $data['id'];
	$response = array();
	
	try {
		$sql = "DELETE FROM training_courses WHERE id = ?";
		
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($id));
		
		// Check if any row was affected
		if($stmt->rowCount() > 0){
			$response['status'] = 'success';
			$response['message'] = 'Training course deleted successfully.';
		} else {
			$response['status'] = 'error';
			$response['message'] = 'No training course found with the provided ID.';
		}
		
		$db = null;
		
	} catch(PDOException $e) {
		// Handle database errors
		$response['status'] = 'error';
		$response['message'] = 'Database error: ' . $e->getMessage();
	}
	
	echo json_encode($response);
}

// Get all position levels for the checkboxes
function getPositionLevels(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	
	$datas = array();
	
	try {
		$sql = "SELECT * FROM position_level ORDER BY CAST(level_code AS INT) ASC";
		
		$db = getConnection();
		$stmt = $db->query($sql);
		$stmt->execute();
		
		while($row = $stmt->fetch(PDO::FETCH_ASSOC)){
			$datas[] = $row;
		}
		
		$db = null;
		
	} catch(PDOException $e) {
		$datas = array('error' => $e->getMessage());
	}
	
	echo json_encode(utf8ize($datas));
}

// Get all training classifications - 251014
function getTrainingClassifications(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	
	$datas = array();
	
	try {
		$sql = "SELECT * FROM training_classification ORDER BY classification ASC";
		
		$db = getConnection();
		$stmt = $db->query($sql);
		$stmt->execute();
		
		while($row = $stmt->fetch(PDO::FETCH_ASSOC)){
			$datas[] = $row;
		}
		
		$db = null;
		
	} catch(PDOException $e) {
		$datas = array('error' => $e->getMessage());
	}
	
	echo json_encode(utf8ize($datas));
}

// Insert training classification - 251014
function insertTrainingClassification(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$classification = $data['classification'];
	$response = array();
	
	try {
		// Don't specify id column - let SQL Server auto-generate it (IDENTITY)
		$sql = "INSERT INTO training_classification (classification) VALUES (?)";
		
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array((string)$classification));
		
		$response['status'] = 'success';
		$response['message'] = 'Classification added successfully.';
		
		$db = null;
		
	} catch(PDOException $e) {
		$response['status'] = 'error';
		$response['message'] = 'Database error: ' . $e->getMessage();
	}
	
	echo json_encode($response);
}

// Update training classification - 251014
function updateTrainingClassification(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$id = $data['id'];
	$classification = $data['classification'];
	$response = array();
	
	try {
		$sql = "UPDATE training_classification SET classification = ? WHERE id = ?";
		
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array((string)$classification, (int)$id));
		
		if($stmt->rowCount() > 0){
			$response['status'] = 'success';
			$response['message'] = 'Classification updated successfully.';
		} else {
			$response['status'] = 'error';
			$response['message'] = 'No changes made.';
		}
		
		$db = null;
		
	} catch(PDOException $e) {
		$response['status'] = 'error';
		$response['message'] = 'Database error: ' . $e->getMessage();
	}
	
	echo json_encode($response);
}

// Delete training classification - 251014
function deleteTrainingClassification(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$id = $data['id'];
	$response = array();
	
	try {
		$sql = "DELETE FROM training_classification WHERE id = ?";
		
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($id));
		
		if($stmt->rowCount() > 0){
			$response['status'] = 'success';
			$response['message'] = 'Classification deleted successfully.';
		} else {
			$response['status'] = 'error';
			$response['message'] = 'Classification not found.';
		}
		
		$db = null;
		
	} catch(PDOException $e) {
		$response['status'] = 'error';
		$response['message'] = 'Database error: ' . $e->getMessage();
	}
	
	echo json_encode($response);
}

// Get all training providers - 251014
function getTrainingProviders(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	
	$datas = array();
	
	try {
		$sql = "SELECT * FROM training_provider ORDER BY provider ASC";
		
		$db = getConnection();
		$stmt = $db->query($sql);
		$stmt->execute();
		
		while($row = $stmt->fetch(PDO::FETCH_ASSOC)){
			$datas[] = $row;
		}
		
		$db = null;
		
	} catch(PDOException $e) {
		$datas = array('error' => $e->getMessage());
	}
	
	echo json_encode(utf8ize($datas));
}

// Insert training provider - 251014
function insertTrainingProvider(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$provider = $data['provider'];
	$response = array();
	
	try {
		// Don't specify id column - let SQL Server auto-generate it (IDENTITY)
		$sql = "INSERT INTO training_provider (provider) VALUES (?)";
		
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array((string)$provider));
		
		$response['status'] = 'success';
		$response['message'] = 'Provider added successfully.';
		
		$db = null;
		
	} catch(PDOException $e) {
		$response['status'] = 'error';
		$response['message'] = 'Database error: ' . $e->getMessage();
	}
	
	echo json_encode($response);
}

// Update training provider - 251014
function updateTrainingProvider(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$id = $data['id'];
	$provider = $data['provider'];
	$response = array();
	
	try {
		$sql = "UPDATE training_provider SET provider = ? WHERE id = ?";
		
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array((string)$provider, (int)$id));
		
		if($stmt->rowCount() > 0){
			$response['status'] = 'success';
			$response['message'] = 'Provider updated successfully.';
		} else {
			$response['status'] = 'error';
			$response['message'] = 'No changes made.';
		}
		
		$db = null;
		
	} catch(PDOException $e) {
		$response['status'] = 'error';
		$response['message'] = 'Database error: ' . $e->getMessage();
	}
	
	echo json_encode($response);
}

// Delete training provider - 251014
function deleteTrainingProvider(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$id = $data['id'];
	$response = array();
	
	try {
		$sql = "DELETE FROM training_provider WHERE id = ?";
		
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($id));
		
		if($stmt->rowCount() > 0){
			$response['status'] = 'success';
			$response['message'] = 'Provider deleted successfully.';
		} else {
			$response['status'] = 'error';
			$response['message'] = 'Provider not found.';
		}
		
		$db = null;
		
	} catch(PDOException $e) {
		$response['status'] = 'error';
		$response['message'] = 'Database error: ' . $e->getMessage();
	}
	
	echo json_encode($response);
}

// =====================================================
// TRAINING PLAN API - 251016
// =====================================================

// Get all training plans
function getTrainingPlans(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	
	$datas = array();
	
	try {
		$db = getConnection();
		
		// Get all training plans with employee details from comp201
		$sql = "SELECT 
					tp.*,
					e.emp_lname + ', ' + e.emp_fname + ' ' + ISNULL(e.emp_suffix, '') as prepared_by_name,
					CONVERT(varchar, tp.created_at, 120) as created_at_formatted
				FROM training_plan tp
				LEFT JOIN comp201 e ON tp.prepared_by = e.emp_code
				ORDER BY tp.tp_year DESC, tp.created_at DESC";
		$stmt = $db->query($sql);
		$stmt->execute();
		$plans = $stmt->fetchAll(PDO::FETCH_ASSOC);
		
		// For each plan, get the training course details
		foreach($plans as &$plan){
			// Format created_at to ISO format for Angular date filter
			if(isset($plan['created_at_formatted'])){
				$plan['created_at'] = $plan['created_at_formatted'];
				unset($plan['created_at_formatted']);
			}
			
			// Get course titles for this plan
			$sql_details = "SELECT 
								tc.title,
								tc.code
							FROM training_plan_details tpd
							INNER JOIN training_courses tc ON tpd.training_course_id = tc.id
							WHERE tpd.training_plan_id = ?
							ORDER BY tpd.id ASC";
			$stmt_details = $db->prepare($sql_details);
			$stmt_details->execute(array($plan['id']));
			$courses = $stmt_details->fetchAll(PDO::FETCH_ASSOC);
			
			// Create a comma-separated list of course titles
			$course_titles = array();
			foreach($courses as $course){
				$course_titles[] = $course['code'] . ' - ' . $course['title'];
			}
			
			$plan['training_courses'] = implode('; ', $course_titles);
			$plan['course_count'] = count($courses);
		}
		
		$datas = $plans;
		
		$db = null;
		
		$response['status'] = 'success';
		$response['data'] = $datas;
		
	} catch(PDOException $e) {
		$response['status'] = 'error';
		$response['message'] = $e->getMessage();
	}
	
	echo json_encode(utf8ize($response));
}

// Get training plan by ID with details
function getTrainingPlanById(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$plan_id = $data['plan_id'];
	$response = array();
	
	try {
		$db = getConnection();
		
		// Get plan with full names from comp201 table
		$sql = "SELECT 
					tp.*,
					e1.emp_lname + ', ' + e1.emp_fname + ' ' + ISNULL(e1.emp_mid, '') + ' ' + ISNULL(e1.emp_suffix, '') as prepared_by_name,
					e2.emp_lname + ', ' + e2.emp_fname + ' ' + ISNULL(e2.emp_mid, '') + ' ' + ISNULL(e2.emp_suffix, '') as noted_by_name,
					e3.emp_lname + ', ' + e3.emp_fname + ' ' + ISNULL(e3.emp_mid, '') + ' ' + ISNULL(e3.emp_suffix, '') as vp_approver_name,
					e4.emp_lname + ', ' + e4.emp_fname + ' ' + ISNULL(e4.emp_mid, '') + ' ' + ISNULL(e4.emp_suffix, '') as aspac_approver_name,
					e5.emp_lname + ', ' + e5.emp_fname + ' ' + ISNULL(e5.emp_mid, '') + ' ' + ISNULL(e5.emp_suffix, '') as alkhemy_approver_name,
					e6.emp_lname + ', ' + e6.emp_fname + ' ' + ISNULL(e6.emp_mid, '') + ' ' + ISNULL(e6.emp_suffix, '') as superhawk_approver_name
				FROM training_plan tp
				LEFT JOIN comp201 e1 ON tp.prepared_by = e1.emp_code
				LEFT JOIN comp201 e2 ON tp.noted_by = e2.emp_code
				LEFT JOIN comp201 e3 ON tp.vp_approver = e3.emp_code
				LEFT JOIN comp201 e4 ON tp.aspac_approver = e4.emp_code
				LEFT JOIN comp201 e5 ON tp.alkhemy_approver = e5.emp_code
				LEFT JOIN comp201 e6 ON tp.superhawk_approver = e6.emp_code
				WHERE tp.id = ?";
		$stmt = $db->prepare($sql);
		$stmt->execute(array($plan_id));
		$plan = $stmt->fetch(PDO::FETCH_ASSOC);
		
		if(!$plan){
			$response['status'] = 'error';
			$response['message'] = 'Training plan not found';
			echo json_encode($response);
			return;
		}
		
		// Get details with course information
		$sql = "SELECT 
					tpd.id,
					tpd.training_plan_id,
					tpd.training_course_id,
					tpd.classification_id,
					tpd.class_hours,
					tpd.project_classes_count,
					tpd.signup_count,
					tpd.class_time_from,
					tpd.class_time_to,
					tpd.target_participants as participants,
					tpd.plan_dates,
					tpd.actual_plan_dates,
					tc.code as course_code,
					tc.title as course_title,
					tc.cost_per_hour,
					tc.cost_per_pax as training_cost,
					tcl.classification as classification_name
				FROM training_plan_details tpd
				LEFT JOIN training_courses tc ON tpd.training_course_id = tc.id
				LEFT JOIN training_classification tcl ON tpd.classification_id = tcl.id
				WHERE tpd.training_plan_id = ?
				ORDER BY tcl.id ASC, tpd.id ASC";
		$stmt = $db->prepare($sql);
		$stmt->execute(array($plan_id));
		$details = $stmt->fetchAll(PDO::FETCH_ASSOC);
		
		$db = null;
		
		$response['status'] = 'success';
		$response['plan'] = $plan;
		$response['details'] = $details;
		
	} catch(PDOException $e) {
		$response['status'] = 'error';
		$response['message'] = $e->getMessage();
	}
	
	echo json_encode(utf8ize($response));
}

// Insert new training plan
function insertTrainingPlan(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$plan = get_object_vars($data['plan']);
	$details = array();
	foreach($data['details'] as $detail){
		$details[] = get_object_vars($detail);
	}
	$response = array();
	
	try {
		$db = getConnection();
		$db->beginTransaction();
		
		// Auto-fetch approvers from database - 251016
		// Get noted_by (div_head_id where dept_id=22, div_id=64, comp_id=9)
		$sql = "SELECT div_head_id FROM division_head WHERE dept_id = 22 AND div_id = 64 AND comp_id = 9";
		$stmt1 = $db->prepare($sql);
		$stmt1->execute();
		$row = $stmt1->fetch(PDO::FETCH_ASSOC);
		$noted_by = $row ? $row['div_head_id'] : null;
		$stmt1->closeCursor();
		
		// Get VP Finance approver (dept_head_id where dept_id = 22)
		$sql = "SELECT dept_head_id FROM department_head WHERE dept_id = 22";
		$stmt1 = $db->prepare($sql);
		$stmt1->execute();
		$row = $stmt1->fetch(PDO::FETCH_ASSOC);
		$vp_approver = $row ? $row['dept_head_id'] : null;
		$stmt1->closeCursor();
		
		// Get ASPAC approver (comp_head_id where comp_id = 9)
		$sql = "SELECT comp_head_id FROM company_head WHERE comp_id = 9";
		$stmt1 = $db->prepare($sql);
		$stmt1->execute();
		$row = $stmt1->fetch(PDO::FETCH_ASSOC);
		$aspac_approver = $row ? $row['comp_head_id'] : null;
		$stmt1->closeCursor();
		
		// Get Alkhemy approver (comp_head_id where comp_id = 11)
		$sql = "SELECT comp_head_id FROM company_head WHERE comp_id = 11";
		$stmt1 = $db->prepare($sql);
		$stmt1->execute();
		$row = $stmt1->fetch(PDO::FETCH_ASSOC);
		$alkhemy_approver = $row ? $row['comp_head_id'] : null;
		$stmt1->closeCursor();
		
		// Get Superhawk approver (comp_head_id where comp_id = 10)
		$sql = "SELECT comp_head_id FROM company_head WHERE comp_id = 10";
		$stmt1 = $db->prepare($sql);
		$stmt1->execute();
		$row = $stmt1->fetch(PDO::FETCH_ASSOC);
		$superhawk_approver = $row ? $row['comp_head_id'] : null;
		$stmt1->closeCursor();
		
		// Insert plan with OUTPUT clause to get the inserted ID
		$sql = "INSERT INTO training_plan (
					status, prepared_by, noted_by, vp_approver, 
					aspac_approver, alkhemy_approver, superhawk_approver,
					tp_year
				) 
				OUTPUT INSERTED.id
				VALUES (?, ?, ?, ?, ?, ?, ?, ?)";
		
		$stmt_plan = $db->prepare($sql);
		$stmt_plan->execute(array(
			(string)$plan['status'],
			(string)$plan['prepared_by'],
			$noted_by,
			$vp_approver, // VP Finance - dept_head_id from department_head where dept_id = 22
			$aspac_approver,
			$alkhemy_approver,
			$superhawk_approver,
			(int)$plan['tp_year']
		));
		
		// Get the inserted ID from OUTPUT clause
		$row = $stmt_plan->fetch();
		$plan_id = $row['id'];
		$stmt_plan->closeCursor(); // Close cursor before next prepare
		
		// Insert details
		$sql = "INSERT INTO training_plan_details (
					training_plan_id, 
					training_course_id,
					classification_id, 
					class_hours,
					project_classes_count, 
					signup_count, 
					class_time_from,
					class_time_to, 
					target_participants, 
					plan_dates, 
					actual_plan_dates
				) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
		
		$stmt2 = $db->prepare($sql);
		
		foreach($details as $detail){
			// Convert plan_dates array to comma-separated string if it's an array
			$plan_dates_str = null;
			if(isset($detail['plan_dates']) && is_array($detail['plan_dates']) && !empty($detail['plan_dates'])){
				$plan_dates_str = implode(',', $detail['plan_dates']);
			} elseif(isset($detail['plan_dates']) && !empty($detail['plan_dates'])){
				$plan_dates_str = $detail['plan_dates'];
			}
			
			// Convert actual_plan_dates array to comma-separated string if it's an array
			$actual_dates_str = null;
			if(isset($detail['actual_plan_dates']) && is_array($detail['actual_plan_dates']) && !empty($detail['actual_plan_dates'])){
				$actual_dates_str = implode(',', $detail['actual_plan_dates']);
			} elseif(isset($detail['actual_plan_dates']) && !empty($detail['actual_plan_dates'])){
				$actual_dates_str = $detail['actual_plan_dates'];
			}
			
			$stmt2->execute(array(
				(int)$plan_id,
				(int)$detail['training_course_id'],
				isset($detail['classification_id']) ? (int)$detail['classification_id'] : null,
				isset($detail['class_hours']) ? (string)$detail['class_hours'] : '0',
				isset($detail['project_classes_count']) ? (int)$detail['project_classes_count'] : 1,
				0, // signup_count - always 0, will be auto-computed later
				isset($detail['class_time_from']) ? (string)$detail['class_time_from'] : null,
				isset($detail['class_time_to']) ? (string)$detail['class_time_to'] : null,
				isset($detail['participants']) ? (string)$detail['participants'] : null,
				$plan_dates_str,
				$actual_dates_str
			));
		}
		
		$stmt2->closeCursor(); // Close after loop
		
		$db->commit();
		$db = null;
		
		$response['status'] = 'success';
		$response['message'] = 'Training plan created successfully.';
		$response['plan_id'] = $plan_id;
		
	} catch(PDOException $e) {
		if(isset($db)){
			$db->rollBack();
		}
		$response['status'] = 'error';
		$response['message'] = 'Database error: ' . $e->getMessage();
	}
	
	echo json_encode($response);
}

// Update training plan
function updateTrainingPlan(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$plan = get_object_vars($data['plan']);
	$details = array();
	foreach($data['details'] as $detail){
		$details[] = get_object_vars($detail);
	}
	$response = array();
	
	try {
		$db = getConnection();
		$db->beginTransaction();
		
		// Auto-fetch approvers from database - 251016
		// Get noted_by (div_head_id where dept_id=22, div_id=64, comp_id=9)
		$sql = "SELECT div_head_id FROM division_head WHERE dept_id = 22 AND div_id = 64 AND comp_id = 9";
		$stmt1 = $db->prepare($sql);
		$stmt1->execute();
		$row = $stmt1->fetch(PDO::FETCH_ASSOC);
		$noted_by = $row ? $row['div_head_id'] : null;
		$stmt1->closeCursor();
		
		// Get VP Finance approver (dept_head_id where dept_id = 22)
		$sql = "SELECT dept_head_id FROM department_head WHERE dept_id = 22";
		$stmt1 = $db->prepare($sql);
		$stmt1->execute();
		$row = $stmt1->fetch(PDO::FETCH_ASSOC);
		$vp_approver = $row ? $row['dept_head_id'] : null;
		$stmt1->closeCursor();
		
		// Get ASPAC approver (comp_head_id where comp_id = 9)
		$sql = "SELECT comp_head_id FROM company_head WHERE comp_id = 9";
		$stmt1 = $db->prepare($sql);
		$stmt1->execute();
		$row = $stmt1->fetch(PDO::FETCH_ASSOC);
		$aspac_approver = $row ? $row['comp_head_id'] : null;
		$stmt1->closeCursor();
		
		// Get Alkhemy approver (comp_head_id where comp_id = 11)
		$sql = "SELECT comp_head_id FROM company_head WHERE comp_id = 11";
		$stmt1 = $db->prepare($sql);
		$stmt1->execute();
		$row = $stmt1->fetch(PDO::FETCH_ASSOC);
		$alkhemy_approver = $row ? $row['comp_head_id'] : null;
		$stmt1->closeCursor();
		
		// Get Superhawk approver (comp_head_id where comp_id = 10)
		$sql = "SELECT comp_head_id FROM company_head WHERE comp_id = 10";
		$stmt1 = $db->prepare($sql);
		$stmt1->execute();
		$row = $stmt1->fetch(PDO::FETCH_ASSOC);
		$superhawk_approver = $row ? $row['comp_head_id'] : null;
		$stmt1->closeCursor();
		
		// Update plan
		$sql = "UPDATE training_plan SET
					status = ?,
					noted_by = ?,
					vp_approver = ?,
					aspac_approver = ?,
					alkhemy_approver = ?,
					superhawk_approver = ?,
					tp_year = ?,
					updated_at = GETDATE()
				WHERE id = ?";
		
		$stmt_upd = $db->prepare($sql);
		$stmt_upd->execute(array(
			(string)$plan['status'],
			$noted_by,
			$vp_approver, // VP Finance - dept_head_id from department_head where dept_id = 22
			$aspac_approver,
			$alkhemy_approver,
			$superhawk_approver,
			(int)$plan['tp_year'],
			(int)$plan['id']
		));
		
		// Delete existing details
		$sql = "DELETE FROM training_plan_details WHERE training_plan_id = ?";
		$stmt_del = $db->prepare($sql);
		$stmt_del->execute(array($plan['id']));
		$stmt_del->closeCursor();
		
		// Insert new details
		$sql = "INSERT INTO training_plan_details (
					training_plan_id, 
					training_course_id,
					classification_id, 
					class_hours,
					project_classes_count, 
					signup_count, 
					class_time_from,
					class_time_to, 
					target_participants, 
					plan_dates, 
					actual_plan_dates
				) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
		
		$stmt2 = $db->prepare($sql);
		
		foreach($details as $detail){
			// Convert plan_dates array to comma-separated string if it's an array
			$plan_dates_str = null;
			if(isset($detail['plan_dates']) && is_array($detail['plan_dates']) && !empty($detail['plan_dates'])){
				$plan_dates_str = implode(',', $detail['plan_dates']);
			} elseif(isset($detail['plan_dates']) && !empty($detail['plan_dates'])){
				$plan_dates_str = $detail['plan_dates'];
			}
			
			// Convert actual_plan_dates array to comma-separated string if it's an array
			$actual_dates_str = null;
			if(isset($detail['actual_plan_dates']) && is_array($detail['actual_plan_dates']) && !empty($detail['actual_plan_dates'])){
				$actual_dates_str = implode(',', $detail['actual_plan_dates']);
			} elseif(isset($detail['actual_plan_dates']) && !empty($detail['actual_plan_dates'])){
				$actual_dates_str = $detail['actual_plan_dates'];
			}
			
			$stmt2->execute(array(
				(int)$plan['id'],
				(int)$detail['training_course_id'],
				isset($detail['classification_id']) ? (int)$detail['classification_id'] : null,
				isset($detail['class_hours']) ? (string)$detail['class_hours'] : '0',
				isset($detail['project_classes_count']) ? (int)$detail['project_classes_count'] : 1,
				0, // signup_count - always 0, will be auto-computed later
				isset($detail['class_time_from']) ? (string)$detail['class_time_from'] : null,
				isset($detail['class_time_to']) ? (string)$detail['class_time_to'] : null,
				isset($detail['participants']) ? (string)$detail['participants'] : null,
				$plan_dates_str,
				$actual_dates_str
			));
		}
		
		$stmt2->closeCursor();
		
		$db->commit();
		$db = null;
		
		$response['status'] = 'success';
		$response['message'] = 'Training plan updated successfully.';
		
	} catch(PDOException $e) {
		if(isset($db)){
			$db->rollBack();
		}
		$response['status'] = 'error';
		$response['message'] = 'Database error: ' . $e->getMessage();
	}
	
	echo json_encode($response);
}

// Delete training plan
function deleteTrainingPlan(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$plan_id = $data['plan_id'];
	$response = array();
	
	try {
		$db = getConnection();
		
		// First, delete all training plan details associated with this plan
		$sql_details = "DELETE FROM training_plan_details WHERE training_plan_id = ?";
		$stmt_details = $db->prepare($sql_details);
		$stmt_details->execute(array($plan_id));
		
		// Then delete the training plan itself
		$sql = "DELETE FROM training_plan WHERE id = ?";
		$stmt = $db->prepare($sql);
		$stmt->execute(array($plan_id));
		
		if($stmt->rowCount() > 0){
			$response['status'] = 'success';
			$response['message'] = 'Training plan and associated details deleted successfully.';
		} else {
			$response['status'] = 'error';
			$response['message'] = 'Training plan not found.';
		}
		
		$db = null;
		
	} catch(PDOException $e) {
		$response['status'] = 'error';
		$response['message'] = 'Database error: ' . $e->getMessage();
	}
	
	echo json_encode($response);
}

// Get employees list
function getEmployees(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	
	$datas = array();
	
	try {
		$sql = "SELECT 
					er.emp_code, 
					er.emp_fname, 
					er.emp_lname,
					er.emp_fname + ' ' + er.emp_lname AS emp_name
				FROM employee_record er
				INNER JOIN Employee_list el ON er.emp_code = el.emp_code
				WHERE el.emp_status = 'ACT'
				ORDER BY er.emp_lname, er.emp_fname";
		
		$db = getConnection();
		$stmt = $db->query($sql);
		$stmt->execute();
		
		while($row = $stmt->fetch(PDO::FETCH_ASSOC)){
			$datas[] = $row;
		}
		
		$db = null;
		
	} catch(PDOException $e) {
		$datas = array('error' => $e->getMessage());
	}
	
	echo json_encode(utf8ize($datas));
}

// Get employees by current user's department and division for training participants
function getEmployeesByDepartmentDivision(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$current_emp_code = $data['emp_code']; // Current user's emp_code
	$datas = array();
	
	try {
		$db = getConnection();
		
		// First, get current user's dept_code and div_code
		$sqlUser = "SELECT dept_code, div_code FROM employee_record WHERE emp_code = ?";
		$stmtUser = $db->prepare($sqlUser);
		$stmtUser->execute(array($current_emp_code));
		$userData = $stmtUser->fetch(PDO::FETCH_ASSOC);
		
		if($userData){
			$userDeptCode = $userData['dept_code'];
			$userDivCode = $userData['div_code'];
			
			// Get all active employees from same dept_code and div_code
			$sql = "SELECT 
						c.emp_code, 
						c.emp_fname, 
						c.emp_lname,
						c.emp_suffix,
						c.position_lvl as position_level,
						er.div_des,
						er.dept_des
					FROM comp201 c
					INNER JOIN employee_record er ON c.emp_code = er.emp_code
					INNER JOIN Employee_list el ON c.emp_code = el.emp_code
					WHERE el.emp_status = 'ACT'
						AND er.dept_code = ?
						AND er.div_code = ?
					ORDER BY c.emp_lname, c.emp_fname";
			
			$stmt = $db->prepare($sql);
			$stmt->execute(array($userDeptCode, $userDivCode));
			
			while($row = $stmt->fetch(PDO::FETCH_ASSOC)){
				$datas[] = $row;
			}
		}
		
		$db = null;
		
	} catch(PDOException $e) {
		$datas = array('error' => $e->getMessage());
	}
	
	echo json_encode(utf8ize($datas));
}

// Get employee's department and division information for training module
function getEmployeeDeptDivForTraining(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$emp_code = $data['emp_code'];
	$result = array();
	
	try {
		$db = getConnection();
		
		// Get employee's dept_des, div_des, dept_code, div_code from employee_record
		// Note: dept_id is NOT in employee_record table
		$sql = "SELECT 
					er.dept_des, 
					er.div_des,
					er.dept_code,
					er.div_code
				FROM employee_record er
				WHERE er.emp_code = ?";
		
		$stmt = $db->prepare($sql);
		$stmt->execute(array($emp_code));
		$row = $stmt->fetch(PDO::FETCH_ASSOC);
		
		if($row){
			$result = $row;
		} else {
			$result = array(
				'dept_des' => 'Department',
				'div_des' => 'Division',
				'dept_code' => '',
				'div_code' => ''
			);
		}
		
		$db = null;
		
	} catch(PDOException $e) {
		$result = array(
			'error' => $e->getMessage(),
			'dept_des' => 'Department',
			'div_des' => 'Division'
		);
	}
	
	echo json_encode(utf8ize($result));
}

// Check if employee is a department head or division head
// UPDATED: October 21, 2025 - Check division_head table if not department head
function checkDepartmentHead(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$emp_code = $data['emp_code'];
	$result = array('isDepartmentHead' => false, 'divisions' => array());
	
	try {
		$db = getConnection();
		
		// Check 1: Is this person a department head?
		$sql = "SELECT dh.dept_id, dh.dept_name, dl.id, dl.Div_name, dl.di_name
				FROM department_head dh
				INNER JOIN division_list dl ON dh.dept_id = dl.dept_id
				WHERE dh.dept_head_id = ? OR dh.dept_head_id_alt = ?
				ORDER BY dl.Div_name";
		
		$stmt1 = $db->prepare($sql);
		$stmt1->execute(array($emp_code, $emp_code));
		
		$divisions = array();
		while($row = $stmt1->fetch(PDO::FETCH_ASSOC)){
			$divisions[] = $row;
		}
		$stmt1->closeCursor();
		
		if(count($divisions) > 0){
			// User is department head - return all divisions
			$result = array(
				'isDepartmentHead' => true,
				'divisions' => $divisions
			);
		} else {
			// Check 2: Is this person a division head? Check division_head table
			$sql = "SELECT dv.dept_id, dv.div_id, dl.id, dl.Div_name, dl.di_name
					FROM division_head dv
					INNER JOIN division_list dl ON dv.div_id = dl.id
					WHERE dv.div_head_id = ?";
			
			$stmt1 = $db->prepare($sql);
			$stmt1->execute(array($emp_code));
			
			$divHeadRows = array();
			while($row = $stmt1->fetch(PDO::FETCH_ASSOC)){
				$divHeadRows[] = $row;
			}
			$stmt1->closeCursor();
			
			if(count($divHeadRows) > 0){
				// User is division head - return their division(s)
				$result = array(
					'isDepartmentHead' => true,
					'divisions' => $divHeadRows
				);
			}
		}
		
		$db = null;
		
	} catch(PDOException $e) {
		$result = array(
			'isDepartmentHead' => false,
			'error' => $e->getMessage()
		);
	}
	
	echo json_encode(utf8ize($result));
}

// Get divisions by department
function getDivisionsByDepartment(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$dept_id = $data['dept_id'];
	$datas = array();
	
	try {
		$db = getConnection();
		
		// Get all divisions for this department
		$sql = "SELECT id, Div_name, di_name 
				FROM division_list 
				WHERE dept_id = ?
				ORDER BY Div_name";
		
		$stmt = $db->prepare($sql);
		$stmt->execute(array($dept_id));
		
		while($row = $stmt->fetch(PDO::FETCH_ASSOC)){
			$datas[] = $row;
		}
		
		$db = null;
		
	} catch(PDOException $e) {
		$datas = array('error' => $e->getMessage());
	}
	
	echo json_encode(utf8ize($datas));
}

// Get employees by department and specific division
function getEmployeesByDeptAndDivision(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$div_id = $data['div_id']; // Use div_id to filter
	$datas = array();
	
	try {
		$db = getConnection();
		
		// Get all active employees from specific div_id
		// Get employee details from comp201, filter by div_id in employee_record
		$sql = "SELECT 
					c.emp_code, 
					c.emp_fname, 
					c.emp_lname,
					c.emp_suffix,
					c.position_lvl as position_level,
					er.div_des,
					er.dept_des
				FROM comp201 c
				INNER JOIN employee_record er ON c.emp_code = er.emp_code
				INNER JOIN Employee_list el ON c.emp_code = el.emp_code
				WHERE el.emp_status = 'ACT'
					AND er.div_id = ?
				ORDER BY c.emp_lname, c.emp_fname";
		
		$stmt = $db->prepare($sql);
		$stmt->execute(array($div_id));
		
		while($row = $stmt->fetch(PDO::FETCH_ASSOC)){
			$datas[] = $row;
		}
		
		$db = null;
		
	} catch(PDOException $e) {
		$datas = array('error' => $e->getMessage());
	}
	
	echo json_encode(utf8ize($datas));
}

// ============================================================================
// ADDED: October 21, 2025
// Get employees by division ID from division_list table
// UPDATED: employee_record.div_code stores the division_list.id value
// ============================================================================
function getEmployeesByDivisionId() {
	$data = json_decode(file_get_contents("php://input"), true);
	$division_id = $data['division_id'];
	
	$datas = array();
	
	try {
		$db = getConnection();
		
		// UPDATED: October 21, 2025 - Join with position_level table for description
		// position_level table: level_code matches comp201.position_lvl, get level_des
		$sql = "SELECT 
					c.emp_code,
					c.emp_fname,
					c.emp_lname,
					c.emp_suffix,
					c.position_lvl as position_level,
					pl.level_des as position_level_des,
					er.dept_code,
					er.div_code,
					er.dept_des,
					er.div_des
				FROM comp201 c
				INNER JOIN employee_record er ON c.emp_code = er.emp_code
				INNER JOIN Employee_list el ON c.emp_code = el.emp_code
				LEFT JOIN position_level pl ON c.position_lvl = pl.level_code
				WHERE el.emp_status = 'ACT' 
					AND er.div_code = ?
				ORDER BY c.emp_lname, c.emp_fname";
		
		$stmt = $db->prepare($sql);
		$stmt->execute(array($division_id));
		
		while($row = $stmt->fetch(PDO::FETCH_ASSOC)){
			$datas[] = $row;
		}
		
		$db = null;
		
	} catch(PDOException $e) {
		$datas = array('error' => $e->getMessage());
	}
	
	echo json_encode(utf8ize($datas));
}

// ============================================================================
// ADDED: October 21, 2025
// Get employee training history from res_training table
// ============================================================================
function getEmployeeTrainingHistory() {
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$emp_code = $data['emp_code'];
	$datas = array();
	
	try {
		$db = getConnection();
		
		// Get training history from res_training table
		// id_no column matches emp_code
		$sql = "SELECT 
					id,
					id_no,
					train_date,
					training
				FROM res_training
				WHERE id_no = ?
				ORDER BY train_date DESC";
		
		$stmt = $db->prepare($sql);
		$stmt->execute(array($emp_code));
		
		while($row = $stmt->fetch(PDO::FETCH_ASSOC)){
			$datas[] = $row;
		}
		
		$db = null;
		
	} catch(PDOException $e) {
		$datas = array('error' => $e->getMessage());
	}
	
	echo json_encode(utf8ize($datas));
}

?>
