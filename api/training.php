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
		// UPDATED: October 27, 2025 - Join with training_plan_div to get submitted_by and dept_approver
		// UPDATED: October 27, 2025 - Join with division_list table to get division_name
		$sql = "SELECT 
					tp.*,
					tpd.submitted_by,
					tpd.dept_approver,
					tpd.submitted_at,
					tpd.dept_approved_date,
					d.di_name as division_name,
					e1.emp_lname + ', ' + e1.emp_fname + ' ' + ISNULL(e1.emp_mid, '') + ' ' + ISNULL(e1.emp_suffix, '') as prepared_by_name,
					e2.emp_lname + ', ' + e2.emp_fname + ' ' + ISNULL(e2.emp_mid, '') + ' ' + ISNULL(e2.emp_suffix, '') as noted_by_name,
					e3.emp_lname + ', ' + e3.emp_fname + ' ' + ISNULL(e3.emp_mid, '') + ' ' + ISNULL(e3.emp_suffix, '') as vp_approver_name,
					e4.emp_lname + ', ' + e4.emp_fname + ' ' + ISNULL(e4.emp_mid, '') + ' ' + ISNULL(e4.emp_suffix, '') as aspac_approver_name,
					e5.emp_lname + ', ' + e5.emp_fname + ' ' + ISNULL(e5.emp_mid, '') + ' ' + ISNULL(e5.emp_suffix, '') as alkhemy_approver_name,
					e6.emp_lname + ', ' + e6.emp_fname + ' ' + ISNULL(e6.emp_mid, '') + ' ' + ISNULL(e6.emp_suffix, '') as superhawk_approver_name,
					e7.emp_lname + ', ' + e7.emp_fname + ' ' + ISNULL(e7.emp_mid, '') + ' ' + ISNULL(e7.emp_suffix, '') as submitted_by_name,
					e8.emp_lname + ', ' + e8.emp_fname + ' ' + ISNULL(e8.emp_mid, '') + ' ' + ISNULL(e8.emp_suffix, '') as dept_approver_name
				FROM training_plan tp
				LEFT JOIN training_plan_div tpd ON tp.id = tpd.training_plan_id
				LEFT JOIN division_list d ON tpd.div_id = d.id
				LEFT JOIN comp201 e1 ON tp.prepared_by = e1.emp_code
				LEFT JOIN comp201 e2 ON tp.noted_by = e2.emp_code
				LEFT JOIN comp201 e3 ON tp.vp_approver = e3.emp_code
				LEFT JOIN comp201 e4 ON tp.aspac_approver = e4.emp_code
				LEFT JOIN comp201 e5 ON tp.alkhemy_approver = e5.emp_code
				LEFT JOIN comp201 e6 ON tp.superhawk_approver = e6.emp_code
				LEFT JOIN comp201 e7 ON tpd.submitted_by = e7.emp_code
				LEFT JOIN comp201 e8 ON tpd.dept_approver = e8.emp_code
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
					tpd.schedules,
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
		
		// Don't parse schedules here - let the frontend handle it
		// Frontend will parse the JSON string
		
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
					status, prepared_by, noted_by, reviewed_by, vp_approver, 
					aspac_approver, alkhemy_approver, superhawk_approver,
					tp_year
				) 
				OUTPUT INSERTED.id
				VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)";
		
		// Set reviewed_by: if status is D (Draft) or FR (For Review), use noted_by, otherwise use provided value
		$reviewed_by = isset($plan['reviewed_by']) ? $plan['reviewed_by'] : null;
		if (($plan['status'] === 'D' || $plan['status'] === 'FR') && $noted_by) {
			$reviewed_by = $noted_by;
		}
		
		$stmt_plan = $db->prepare($sql);
		$stmt_plan->execute(array(
			(string)$plan['status'],
			(string)$plan['prepared_by'],
			$noted_by,
			$reviewed_by,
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
					actual_plan_dates,
					schedules
				) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
		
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
			
			// Convert schedules array to JSON string
			$schedules_json = null;
			if(isset($detail['schedules']) && is_array($detail['schedules']) && !empty($detail['schedules'])){
				$schedules_json = json_encode($detail['schedules']);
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
				$actual_dates_str,
				$schedules_json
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
		
		// Check if we should update status (don't update if current status is 'R')
		// Get current status first
		$sql = "SELECT status FROM training_plan WHERE id = ?";
		$stmt_check = $db->prepare($sql);
		$stmt_check->execute(array((int)$plan['id']));
		$current_row = $stmt_check->fetch(PDO::FETCH_ASSOC);
		$current_status = $current_row ? $current_row['status'] : null;
		$stmt_check->closeCursor();
		
		// Determine which status to use: keep current status if it's 'R', otherwise use the new status
		$status_to_save = ($current_status === 'R') ? 'R' : (string)$plan['status'];
		
		// Update plan - DO NOT update reviewed_by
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
			$status_to_save,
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
					actual_plan_dates,
					schedules
				) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
		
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
			
			// Convert schedules array to JSON string
			$schedules_json = null;
			if(isset($detail['schedules']) && is_array($detail['schedules']) && !empty($detail['schedules'])){
				$schedules_json = json_encode($detail['schedules']);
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
				$actual_dates_str,
				$schedules_json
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
		
		// UPDATED: October 22, 2025 - Join with division_list to get Div_name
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
					er.div_des,
					dl.Div_name,
					dl.di_name
				FROM comp201 c
				INNER JOIN employee_record er ON c.emp_code = er.emp_code
				INNER JOIN Employee_list el ON c.emp_code = el.emp_code
				LEFT JOIN position_level pl ON c.position_lvl = pl.level_code
				LEFT JOIN division_list dl ON er.div_code = dl.id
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

// ============================================================================================
// TRAINING PLAN DIVISION MANAGEMENT - October 22, 2025
// ============================================================================================

/**
 * Get training plan divisions created by current user
 * Returns list of training plans with division participation
 * October 22, 2025
 */
function getMyTrainingPlanDivisions(){
	$app = Slim::getInstance();
	$request = $app->request();
	$data = json_decode($request->getBody());
	
	$emp_code = isset($data->emp_code) ? $data->emp_code : '';
	$datas = array();
	
	try {
		$db = getConnection();
		
		$sql = "SELECT 
					tpd.id,
					tpd.training_plan_id,
					tpd.dept_id,
					tpd.div_id,
					tpd.created_by,
					tpd.status,
					tpd.remarks,
					tpd.submitted_at,
					tpd.created_at,
					tpd.dept_approver,
					tpd.dept_approved_date,
					tp.tp_year,
					dh.dept_name,
					dl.Div_name,
					dl.di_name,
					c.emp_fname + ' ' + c.emp_lname + ' ' + ISNULL(c.emp_suffix, '') as created_by_name,
					(SELECT COUNT(*) FROM training_plan_participants tpp WHERE tpp.training_plan_div_id = tpd.id) as participant_count
				FROM training_plan_div tpd
				INNER JOIN training_plan tp ON tpd.training_plan_id = tp.id
				LEFT JOIN department_head dh ON tpd.dept_id = dh.dept_id
				LEFT JOIN division_list dl ON tpd.div_id = dl.id
				LEFT JOIN comp201 c ON tpd.created_by = c.emp_code
				WHERE (tpd.dept_approver = CAST(? AS VARCHAR(255)) OR tpd.created_by = CAST(? AS VARCHAR(255)))
				ORDER BY tpd.created_at DESC";
		
		$stmt = $db->prepare($sql);
		$stmt->execute(array($emp_code,$emp_code));
		$datas = $stmt->fetchAll(PDO::FETCH_ASSOC);
		$stmt->closeCursor();
		
		$db = null;
		
	} catch(PDOException $e) {
		$datas = array('error' => $e->getMessage());
	}
	
	echo json_encode(utf8ize($datas));
}

/**
 * Check if a training plan division already exists for a given master plan and division
 */
function checkExistingTrainingPlanDiv(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$training_plan_id = isset($data['training_plan_id']) ? strval($data['training_plan_id']) : '';
	$div_id = isset($data['div_id']) ? strval($data['div_id']) : '';
	
	error_log("Checking existing training plan - Plan ID: $training_plan_id, Div ID: $div_id");
	
	try {
		$db = getConnection();
		
		// Check if a training_plan_div entry exists for this plan and division (any status)
		$sql = "SELECT tpd.*, 
				   c.emp_fname + ' ' + c.emp_lname + ' ' + ISNULL(c.emp_suffix, '') as created_by_name
				FROM training_plan_div tpd
				LEFT JOIN comp201 c ON tpd.created_by = c.emp_code
				WHERE CAST(tpd.training_plan_id AS VARCHAR) = ? 
				AND CAST(tpd.div_id AS VARCHAR) = ?";
		
		$stmt = $db->prepare($sql);
		$stmt->execute(array($training_plan_id, $div_id));
		$existing = $stmt->fetch(PDO::FETCH_ASSOC);
		
		error_log("Query result: " . ($existing ? "Found existing plan" : "No existing plan"));
		
		if($existing) {
			echo json_encode(array(
				'exists' => true,
				'plan' => $existing
			));
		} else {
			echo json_encode(array(
				'exists' => false
			));
		}
		
		$db = null;
		
	} catch(PDOException $e) {
		echo json_encode(array(
			'error' => true,
			'message' => 'Error checking existing training plan: ' . $e->getMessage()
		));
	}
}

/**
 * Create new training plan division entry with participants in one transaction
 * UPDATED: October 22, 2025 - Combined insert to handle both plan_div and participants atomically
 */
function createTrainingPlanDivision(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$training_plan_id = isset($data['training_plan_id']) ? $data['training_plan_id'] : '';
	$dept_id = isset($data['dept_id']) ? $data['dept_id'] : '';
	$div_id = isset($data['div_id']) ? $data['div_id'] : '';
	$created_by = isset($data['created_by']) ? $data['created_by'] : '';
	$status = isset($data['status']) ? $data['status'] : 'D'; // D = Draft
	$submitted_by = isset($data['submitted_by']) ? $data['submitted_by'] : $created_by;
	
	// Handle participants - convert from object to array if needed
	$participants = array();
	if(isset($data['participants'])){
		if(is_array($data['participants'])){
			$participants = $data['participants'];
		} else if(is_object($data['participants'])){
			$participants = get_object_vars($data['participants']);
			// Convert indexed object to array
			$participants = array_values($participants);
		}
	}
	
	try {
		$db = getConnection();
		
		// UPDATED: November 10, 2025 - Fetch dept_approver from department_head table based on dept_id
		$dept_approver = null;
		if($dept_id){
			$deptHeadSql = "SELECT dept_head_id FROM department_head WHERE dept_id = ?";
			$deptHeadStmt = $db->prepare($deptHeadSql);
			$deptHeadStmt->execute(array($dept_id));
			$deptHeadRow = $deptHeadStmt->fetch(PDO::FETCH_ASSOC);
			if($deptHeadRow){
				$dept_approver = $deptHeadRow['dept_head_id'];
			}
			$deptHeadStmt->closeCursor();
		}
		
		// Log incoming data for debugging
		error_log("createTrainingPlanDivision called");
		error_log("Participants count: " . count($participants));
		
		// Set submitted_at if status is not Draft (D)
		$submitted_at = ($status != 'D') ? 'GETDATE()' : 'NULL';
		$dept_approved_date = ($dept_approver && $status != 'D') ? 'GETDATE()' : 'NULL';
		
		// UPDATED: November 10, 2025 - Include dept_approver and dept_approved_date in INSERT
		// Insert training_plan_div
		$sql = "INSERT INTO training_plan_div 
				(training_plan_id, dept_id, div_id, created_by, submitted_by, dept_approver, status, submitted_at, dept_approved_date, created_at, updated_at)
				OUTPUT INSERTED.id
				VALUES (?, ?, ?, ?, ?, ?, ?, " . $submitted_at . ", " . $dept_approved_date . ", GETDATE(), GETDATE())";
		
		$stmt = $db->prepare($sql);
		$stmt->execute(array($training_plan_id, $dept_id, $div_id, $created_by, $submitted_by, $dept_approver, $status));
		
		// Get the inserted ID from OUTPUT clause
		$row = $stmt->fetch();
		if(!$row || !isset($row['id'])){
			echo json_encode(array('success' => false, 'message' => 'Failed to get inserted ID from training_plan_div'));
			return;
		}
		$newId = $row['id'];
		$stmt->closeCursor();
		
		// Insert participants if provided
		if(!empty($participants)){
			error_log("Inserting " . count($participants) . " participant entries");
			$participantSql = "INSERT INTO training_plan_participants 
							(training_plan_details_id, training_plan_div_id, plan_participants, actual_participants)
							OUTPUT INSERTED.id
							VALUES (?, ?, ?, ?)";
			$participantStmt = $db->prepare($participantSql);
			
			$insertedCount = 0;
			foreach($participants as $participant){
				// Convert participant object to array if needed
				if(is_object($participant)){
					$participant = get_object_vars($participant);
				}
				
				$training_plan_details_id = isset($participant['training_plan_details_id']) ? $participant['training_plan_details_id'] : '';
				$plan_participants = isset($participant['plan_participants']) ? $participant['plan_participants'] : '';
				$actual_participants = isset($participant['actual_participants']) ? $participant['actual_participants'] : '';
				
				error_log("Inserting participant for detail_id: $training_plan_details_id, participants: $plan_participants");
				
				$participantStmt->execute(array($training_plan_details_id, $newId, $plan_participants, $actual_participants));
				$participantRow = $participantStmt->fetch();
				
				if(!$participantRow || !isset($participantRow['id'])){
					error_log("ERROR: Failed to get participant ID after insert");
					echo json_encode(array('success' => false, 'message' => 'Failed to insert participant entry'));
					return;
				}
				
				$insertedCount++;
				error_log("Participant inserted successfully with ID: " . $participantRow['id']);
			}
			$participantStmt->closeCursor();
			error_log("Total participants inserted: $insertedCount");
		}
		
		$db = null;
		
		error_log("Training plan div created successfully with ID: $newId");
		echo json_encode(array('success' => true, 'id' => $newId));
		
	} catch(PDOException $e) {
		error_log("ERROR in createTrainingPlanDivision: " . $e->getMessage());
		// Return detailed error message
		echo json_encode(array('success' => false, 'message' => $e->getMessage(), 'code' => $e->getCode()));
	}
}

/**
 * Update training plan division entry
 * October 22, 2025
 */
// UPDATED: October 22, 2025 - Update training plan division with participants
function updateTrainingPlanDivision(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$id = isset($data['id']) ? $data['id'] : '';
	$status = isset($data['status']) ? $data['status'] : '';
	$submitted_by = isset($data['submitted_by']) ? $data['submitted_by'] : '';
	$participants = isset($data['participants']) ? $data['participants'] : array();
	
	error_log("Updating training plan div ID: $id with status: $status");
	
	try {
		$db = getConnection();
		
		// UPDATED: November 10, 2025 - Fetch dept_approver from department_head table based on dept_id
		// Get the dept_id for this training_plan_div
		$getDeptSql = "SELECT dept_id FROM training_plan_div WHERE id = ?";
		$getDeptStmt = $db->prepare($getDeptSql);
		$getDeptStmt->execute(array($id));
		$getDeptRow = $getDeptStmt->fetch(PDO::FETCH_ASSOC);
		$dept_id = $getDeptRow ? $getDeptRow['dept_id'] : null;
		$getDeptStmt->closeCursor();
		
		// Fetch the department head based on dept_id
		$dept_approver = null;
		if($dept_id){
			$deptHeadSql = "SELECT dept_head_id FROM department_head WHERE dept_id = ?";
			$deptHeadStmt = $db->prepare($deptHeadSql);
			$deptHeadStmt->execute(array($dept_id));
			$deptHeadRow = $deptHeadStmt->fetch(PDO::FETCH_ASSOC);
			if($deptHeadRow){
				$dept_approver = $deptHeadRow['dept_head_id'];
			}
			$deptHeadStmt->closeCursor();
		}
		
		error_log("Fetched dept_approver: $dept_approver for dept_id: $dept_id");
		
		// UPDATED: November 10, 2025 - Handle dept_approver and status properly
		if($status === 'Draft' || $status === 'D'){
			// Draft: Don't update submitted_at or submitted_by, but update dept_approver if provided
			if($dept_approver){
				$sql = "UPDATE training_plan_div 
						SET status = 'D', 
							dept_approver = ?,
							updated_at = GETDATE()
						WHERE id = ?";
				$stmt = $db->prepare($sql);
				$stmt->execute(array($dept_approver, $id));
			} else {
				$sql = "UPDATE training_plan_div 
						SET status = 'D', 
							updated_at = GETDATE()
						WHERE id = ?";
				$stmt = $db->prepare($sql);
				$stmt->execute(array($id));
			}
		} else {
			// Submitted (S/Approved) or other: Update submitted_at, submitted_by, and dept_approver
			if($dept_approver){
				$sql = "UPDATE training_plan_div 
						SET status = ?, 
							submitted_by = ?,
							dept_approver = ?,
							dept_approved_date = GETDATE(),
							submitted_at = GETDATE(), 
							updated_at = GETDATE()
						WHERE id = ?";
				$stmt = $db->prepare($sql);
				$stmt->execute(array($status, $submitted_by, $dept_approver, $id));
			} else {
				$sql = "UPDATE training_plan_div 
						SET status = ?, 
							submitted_by = ?,
							submitted_at = GETDATE(), 
							updated_at = GETDATE()
						WHERE id = ?";
				$stmt = $db->prepare($sql);
				$stmt->execute(array($status, $submitted_by, $id));
			}
		}
		$stmt->closeCursor();
		
		error_log("Training plan div updated successfully");
		
		// Delete existing participants
		$deleteSql = "DELETE FROM training_plan_participants WHERE training_plan_div_id = ?";
		$deleteStmt = $db->prepare($deleteSql);
		$deleteStmt->execute(array($id));
		$deleteStmt->closeCursor();
		
		error_log("Deleted existing participants");
		
		// Insert new participants
		if(!empty($participants)){
			error_log("Inserting " . count($participants) . " participant entries");
			$participantSql = "INSERT INTO training_plan_participants 
							(training_plan_details_id, training_plan_div_id, plan_participants, actual_participants)
							VALUES (?, ?, ?, ?)";
			$participantStmt = $db->prepare($participantSql);
			
			foreach($participants as $participant){
				if(is_object($participant)){
					$participant = get_object_vars($participant);
				}
				
				$training_plan_details_id = isset($participant['training_plan_details_id']) ? $participant['training_plan_details_id'] : '';
				$plan_participants = isset($participant['plan_participants']) ? $participant['plan_participants'] : '';
				$actual_participants = isset($participant['actual_participants']) ? $participant['actual_participants'] : '';
				
				error_log("Inserting participant for detail_id: $training_plan_details_id, participants: $plan_participants");
				
				$participantStmt->execute(array($training_plan_details_id, $id, $plan_participants, $actual_participants));
			}
			$participantStmt->closeCursor();
			error_log("Participants inserted successfully");
		}
		
		$db = null;
		
		error_log("Update completed successfully");
		echo json_encode(array('success' => true));
		
	} catch(PDOException $e) {
		error_log("Update error: " . $e->getMessage());
		echo json_encode(array('success' => false, 'message' => $e->getMessage()));
	}
}

/**
 * Delete training plan division entry and all its participants
 * October 22, 2025
 */
function deleteTrainingPlanDivision(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$id = isset($data['id']) ? $data['id'] : '';
	
	try {
		$db = getConnection();
		
		// UPDATED: November 10, 2025 - Check if status is Draft (D)
		$checkSql = "SELECT status FROM training_plan_div WHERE id = ?";
		$checkStmt = $db->prepare($checkSql);
		$checkStmt->execute(array($id));
		$row = $checkStmt->fetch(PDO::FETCH_ASSOC);
		$checkStmt->closeCursor();
		
		if($row && $row['status'] != 'D' && $row['status'] != 'Draft'){
			echo json_encode(array('success' => false, 'message' => 'Only Draft entries can be deleted'));
			return;
		}
		
		// Delete participants first
		$sql1 = "DELETE FROM training_plan_participants WHERE training_plan_div_id = ?";
		$stmt1 = $db->prepare($sql1);
		$stmt1->execute(array($id));
		
		// Delete division entry
		$sql2 = "DELETE FROM training_plan_div WHERE id = ?";
		$stmt2 = $db->prepare($sql2);
		$stmt2->execute(array($id));
		
		$db = null;
		
		echo json_encode(array('success' => true));
		
	} catch(PDOException $e) {
		echo json_encode(array('success' => false, 'message' => $e->getMessage()));
	}
}

/**
 * Submit training plan division (change status from Draft to Submitted)
 * October 22, 2025
 */
function submitTrainingPlanDivision(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$id = isset($data['id']) ? $data['id'] : '';
	
	try {
		$db = getConnection();
		
		$sql = "UPDATE training_plan_div 
				SET status = 'S', submitted_at = GETDATE(), updated_at = GETDATE()
				WHERE id = ?";
		
		$stmt = $db->prepare($sql);
		$stmt->execute(array($id));
		
		$db = null;
		
		echo json_encode(array('success' => true));
		
	} catch(PDOException $e) {
		echo json_encode(array('success' => false, 'message' => $e->getMessage()));
	}
}

// ADDED: October 22, 2025 - Get participants for a specific training_plan_div
function getTrainingPlanDivParticipants(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$training_plan_div_id = isset($data['training_plan_div_id']) ? $data['training_plan_div_id'] : '';
	
	try {
		$db = getConnection();
		
		// UPDATED: October 22, 2025 - Get participant records with course info
		// Note: emp names will be fetched separately since plan_participants is comma-separated CSV
		$sql = "SELECT 
					tpp.*,
					tc.code as course_code,
					tc.title as course_title
				FROM training_plan_participants tpp
				INNER JOIN training_plan_details tpd ON tpp.training_plan_details_id = tpd.id
				LEFT JOIN training_courses tc ON tpd.training_course_id = tc.id
				WHERE tpp.training_plan_div_id = ?
				ORDER BY tpd.id ASC";
		
		$stmt = $db->prepare($sql);
		$stmt->execute(array($training_plan_div_id));
		$participants = $stmt->fetchAll(PDO::FETCH_ASSOC);
		$stmt->closeCursor();
		
		// ADDED: October 22, 2025 - Expand participant CSV and get employee names
		$expandedParticipants = array();
		foreach($participants as $participant){
			if(!empty($participant['plan_participants'])){
				$empCodes = explode(',', $participant['plan_participants']);
				$empDetails = array();
				
				// Get employee details for each emp_code
				foreach($empCodes as $empCode){
					$empCode = trim($empCode);
					if(!empty($empCode)){
						// FIXED: October 22, 2025 - Use comp201 table with correct column names
						$empSql = "SELECT emp_code, 
									LTRIM(RTRIM(emp_fname)) + ' ' + LTRIM(RTRIM(emp_lname)) + ' ' + ISNULL(LTRIM(RTRIM(emp_suffix)), '') as emp_name, 
									emp_position as position
									FROM comp201
									WHERE emp_code = ?";
						$empStmt = $db->prepare($empSql);
						$empStmt->execute(array($empCode));
						$empData = $empStmt->fetch(PDO::FETCH_ASSOC);
						$empStmt->closeCursor();
						
						if($empData){
							$empDetails[] = $empData;
						} else {
							// Employee not found, add placeholder
							$empDetails[] = array(
								'emp_code' => $empCode,
								'emp_name' => 'Unknown Employee',
								'position' => ''
							);
						}
					}
				}
				
				$expandedParticipants[] = array(
					'training_plan_details_id' => $participant['training_plan_details_id'],
					'course_code' => $participant['course_code'],
					'course_title' => $participant['course_title'],
					'participants' => $empDetails
				);
			}
		}
		
		$db = null;
		
		echo json_encode(array('success' => true, 'participants' => $expandedParticipants));
		
	} catch(PDOException $e) {
		echo json_encode(array('success' => false, 'message' => $e->getMessage()));
	}
}

// ADDED: October 22, 2025 - Save training plan participants in bulk
function saveTrainingPlanParticipants(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$participants = isset($data['participants']) ? $data['participants'] : array();
	
	if(empty($participants)){
		echo json_encode(array('success' => false, 'message' => 'No participants provided'));
		return;
	}
	
	try {
		$db = getConnection();
		
		$successCount = 0;
		$errors = array();
		
		foreach($participants as $participant){
			$training_plan_details_id = isset($participant['training_plan_details_id']) ? $participant['training_plan_details_id'] : '';
			$training_plan_div_id = isset($participant['training_plan_div_id']) ? $participant['training_plan_div_id'] : '';
			$plan_participants = isset($participant['plan_participants']) ? $participant['plan_participants'] : '';
			$actual_participants = isset($participant['actual_participants']) ? $participant['actual_participants'] : '';
			
			// Check if entry already exists
			$checkSql = "SELECT id FROM training_plan_participants 
						WHERE training_plan_details_id = ? AND training_plan_div_id = ?";
			$checkStmt = $db->prepare($checkSql);
			$checkStmt->execute(array($training_plan_details_id, $training_plan_div_id));
			$exists = $checkStmt->fetch(PDO::FETCH_ASSOC);
			$checkStmt->closeCursor();
			
			if($exists){
				// Update existing entry
				$sql = "UPDATE training_plan_participants 
						SET plan_participants = ?, actual_participants = ?
						WHERE training_plan_details_id = ? AND training_plan_div_id = ?";
				$stmt = $db->prepare($sql);
				$stmt->execute(array($plan_participants, $actual_participants, $training_plan_details_id, $training_plan_div_id));
				$stmt->closeCursor();
			} else {
				// Insert new entry - using OUTPUT INSERTED.id for SQL Server
				$sql = "INSERT INTO training_plan_participants 
						(training_plan_details_id, training_plan_div_id, plan_participants, actual_participants)
						OUTPUT INSERTED.id
						VALUES (?, ?, ?, ?)";
				$stmt = $db->prepare($sql);
				$stmt->execute(array($training_plan_details_id, $training_plan_div_id, $plan_participants, $actual_participants));
				
				// Fetch the inserted ID - use same pattern as master plan
				$row = $stmt->fetch();
				$stmt->closeCursor();
			}
			
			$successCount++;
		}
		
		$db = null;
		
		echo json_encode(array('success' => true, 'count' => $successCount));
		
	} catch(PDOException $e) {
		echo json_encode(array('success' => false, 'message' => $e->getMessage()));
	}
}

// ============================================
// TRAINING PLAN APPROVAL WORKFLOW - November 4, 2025
// Multi-level approval system: FR → R → FN → FVP → FAP → X
// ============================================

/**
 * Get Training Plans for Approval
 * Excludes D (Disapproved) and R (Reviewed) status
a * Returns plans that need approval action
 */
function getTrainingPlansForApproval(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	
	// Parse request body - handle both JSON and form-urlencoded
	$requestBody = $app->request()->getBody();
	$post = json_decode($requestBody);
	
	// If JSON decode fails, try parsing as form data
	if ($post === null) {
		parse_str($requestBody, $data);
	} else {
		$data = get_object_vars($post);
	}
	
	$currentUserId = isset($data['currentUserId']) ? $data['currentUserId'] : '';
	
	// Debug logging
	error_log("getTrainingPlansForApproval - currentUserId: " . $currentUserId);
	error_log("getTrainingPlansForApproval - data: " . print_r($data, true));
	
	try {
		$db = getConnection();
		
		// Get training plans that need approval by current user
		$sql = "SELECT 
					tp.id,
					tp.tp_year,
					tp.status,
					tp.prepared_by,
					tp.noted_by,
					tp.reviewed_by,
					tp.vp_approver,
					tp.aspac_approver,
					tp.alkhemy_approver,
					tp.superhawk_approver,
					tp.reviewed_date,
					tp.noted_date,
					tp.vp_approved_date,
					tp.aspac_approved_date,
					tp.alkhemy_approved_date,
					tp.superhawk_approved_date,
					tp.completed_date,
					tp.cancelled_date,
					tp.cancelled_by,
					tp.created_at,
					tp.updated_at,
					preparer.emp_fname + ' ' + preparer.emp_lname as prepared_by_name,
					noter_emp.emp_fname + ' ' + noter_emp.emp_lname as noted_by_name,
					reviewer.emp_fname + ' ' + reviewer.emp_lname as reviewed_by_name
				FROM training_plan tp
				LEFT JOIN comp201 preparer ON tp.prepared_by = preparer.emp_code
				LEFT JOIN comp201 noter_emp ON tp.noted_by = noter_emp.emp_code
				LEFT JOIN comp201 reviewer ON tp.reviewed_by = reviewer.emp_code
				WHERE (
					(tp.status = 'FR' AND tp.reviewed_by = ?)
					OR (tp.status = 'FN' AND tp.noted_by = ?)
					OR (tp.status = 'FVP' AND tp.vp_approver = ?)
					OR (tp.status = 'FAP' AND (
						(tp.aspac_approver = ? AND tp.aspac_approved_date IS NULL)
						OR (tp.alkhemy_approver = ? AND tp.alkhemy_approved_date IS NULL)
						OR (tp.superhawk_approver = ? AND tp.superhawk_approved_date IS NULL)
					))
				)
				ORDER BY tp.created_at DESC";
		
		$stmt = $db->prepare($sql);
		$stmt->execute(array($currentUserId, $currentUserId, $currentUserId, $currentUserId, $currentUserId, $currentUserId));
		$plans = $stmt->fetchAll(PDO::FETCH_ASSOC);
		
		// Debug logging
		error_log("getTrainingPlansForApproval - plans count: " . count($plans));
		if (count($plans) > 0) {
			error_log("getTrainingPlansForApproval - first plan: " . print_r($plans[0], true));
		}
		
		$db = null;
		
		echo json_encode(array(
			'status' => 'success',
			'data' => utf8ize($plans)
		));
		
	} catch(PDOException $e) {
		echo json_encode(array(
			'status' => 'error',
			'message' => 'Error fetching training plans: ' . $e->getMessage()
		));
	}
}

/**
 * Get Training Plan Divisions for Department Head Approval
 * Returns training_plan_div records where status='S' (Submitted) 
 * and dept_approver matches the current user
 */
function getTrainingPlanDivForApproval(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$currentUserId = isset($data['currentUserId']) ? $data['currentUserId'] : '';
	
	try {
		$db = getConnection();
		
		// Get training plan divisions that need department head approval
		$sql = "SELECT 
					tpd.id,
					tpd.training_plan_id,
					tpd.div_id,
					tpd.dept_id,
					tpd.status,
					tpd.created_by,
					tpd.submitted_by,
					tpd.dept_approver,
					tpd.dept_approved_date,
					tpd.submitted_at,
					tpd.created_at,
					tpd.updated_at,
					tp.tp_year as training_year,
					div.di_name as div_name,
					dh.dept_name,
					submitted_by_emp.emp_fname + ' ' + submitted_by_emp.emp_lname as div_head_name,
					dept_approver_emp.emp_fname + ' ' + dept_approver_emp.emp_lname as dept_approver_name
				FROM training_plan_div tpd
				INNER JOIN training_plan tp ON tpd.training_plan_id = tp.id
				LEFT JOIN division_list div ON tpd.div_id = div.id
				LEFT JOIN department_head dh ON tpd.dept_id = dh.dept_id
				LEFT JOIN comp201 submitted_by_emp ON tpd.submitted_by = submitted_by_emp.emp_code
				LEFT JOIN comp201 dept_approver_emp ON tpd.dept_approver = dept_approver_emp.emp_code
				WHERE tpd.status = 'S'
				AND tpd.dept_approver = ?
				ORDER BY tpd.submitted_at DESC, tpd.created_at DESC";
		
		$stmt = $db->prepare($sql);
		$stmt->execute(array($currentUserId));
		$plans = $stmt->fetchAll(PDO::FETCH_ASSOC);
		
		$db = null;
		
		echo json_encode(array(
			'status' => 'success',
			'data' => utf8ize($plans)
		));
		
	} catch(PDOException $e) {
		echo json_encode(array(
			'status' => 'error',
			'message' => 'Error loading training plan divisions for approval: ' . $e->getMessage()
		));
	}
}

/**
 * Approve Training Plan
 * Handles multi-level approval workflow
 */
function approveTrainingPlan(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$planId = $data['planId'];
	// Use currentUserId from payload if available, fallback to session
	$currentUser = isset($data['currentUserId']) ? $data['currentUserId'] : (isset($_SESSION['emp_code']) ? $_SESSION['emp_code'] : 'SYSTEM');
	
	try {
		$db = getConnection();
		$currentDateTime = date('Y-m-d H:i:s'); // For all datetime fields
		
		// Get current status
		$stmt = $db->prepare("SELECT status FROM training_plan WHERE id = ?");
		$stmt->execute(array($planId));
		$planRow = $stmt->fetch(PDO::FETCH_ASSOC);
		$stmt->closeCursor(); // Must close cursor before next prepare
		
		if (!$planRow) {
			throw new Exception('Training plan not found');
		}
		
		$currentStatus = $planRow['status'];
		$nextStatus = '';
		$message = 'Training plan approved successfully!';
		
		// Determine next status and execute update
		switch($currentStatus) {
			case 'FR': // For Review -> Reviewed
				// Verify user is the reviewer
				$stmt = $db->prepare("SELECT reviewed_by FROM training_plan WHERE id = ?");
				$stmt->execute(array($planId));
				$reviewData = $stmt->fetch(PDO::FETCH_ASSOC);
				$stmt->closeCursor();
				
				if ($currentUser !== $reviewData['reviewed_by']) {
					throw new Exception('You are not authorized to review this plan.');
				}
				
				$nextStatus = 'R';
				// Only update status and reviewed_date, don't change reviewed_by
				$stmt = $db->prepare("UPDATE training_plan 
					SET status = ?, reviewed_date = ?, updated_at = ?
					WHERE id = ?");
				$stmt->execute(array($nextStatus, $currentDateTime, $currentDateTime, $planId));
				break;
				
			case 'R': // Rejected/Reviewed -> For Notation
				$nextStatus = 'FN';
				$stmt = $db->prepare("UPDATE training_plan 
					SET status = ?, updated_at = ?
					WHERE id = ?");
				$stmt->execute(array($nextStatus, $currentDateTime, $planId));
				$message = 'Master Training Plan marked for notation successfully!';
				break;
				
			case 'FN': // For Notation -> For VP Approval
				// Verify user is the noter
				$stmt = $db->prepare("SELECT noted_by FROM training_plan WHERE id = ?");
				$stmt->execute(array($planId));
				$noteData = $stmt->fetch(PDO::FETCH_ASSOC);
				$stmt->closeCursor();
				
				if ($currentUser !== $noteData['noted_by']) {
					throw new Exception('You are not authorized to note this plan.');
				}
				
				$nextStatus = 'FVP';
				// Only update status and noted_date, don't change noted_by
				$stmt = $db->prepare("UPDATE training_plan 
					SET status = ?, noted_date = ?, updated_at = ?
					WHERE id = ?");
				$stmt->execute(array($nextStatus, $currentDateTime, $currentDateTime, $planId));
				break;
				
			case 'FVP': // For VP Approval -> For All Approvers
				// Verify user is the VP approver
				$stmt = $db->prepare("SELECT vp_approver FROM training_plan WHERE id = ?");
				$stmt->execute(array($planId));
				$vpData = $stmt->fetch(PDO::FETCH_ASSOC);
				$stmt->closeCursor();
				
				if ($currentUser !== $vpData['vp_approver']) {
					throw new Exception('You are not authorized to approve this plan as VP.');
				}
				
				$nextStatus = 'FAP';
				// Only update status and vp_approved_date, don't change vp_approver
				$stmt = $db->prepare("UPDATE training_plan 
					SET status = ?, vp_approved_date = ?, updated_at = ?
					WHERE id = ?");
				$stmt->execute(array($nextStatus, $currentDateTime, $currentDateTime, $planId));
				break;
				
			case 'FAP': // For All Approvers
				// First, get current plan data to determine which approver this user is
				$stmt = $db->prepare("SELECT aspac_approver, alkhemy_approver, superhawk_approver, 
					aspac_approved_date, alkhemy_approved_date, superhawk_approved_date 
					FROM training_plan WHERE id = ?");
				$stmt->execute(array($planId));
				$planData = $stmt->fetch(PDO::FETCH_ASSOC);
				$stmt->closeCursor();

				// Determine which approver type the current user is
				// Check all roles - user can approve multiple times if assigned to multiple roles
				$approverType = null;
				$isApprover = false;
				$allApproved = true;
				
				// Check ASPAC approver
				if ($currentUser === $planData['aspac_approver']) {
					$isApprover = true;
					if (!$planData['aspac_approved_date']) {
						$approverType = 'aspac';
						$allApproved = false;
					}
				}
				
				// Check Alkhemy approver (don't use elseif - same person can be multiple approvers)
				if ($currentUser === $planData['alkhemy_approver']) {
					$isApprover = true;
					if (!$planData['alkhemy_approved_date'] && !$approverType) {
						$approverType = 'alkhemy';
						$allApproved = false;
					}
				}
				
				// Check Superhawk approver (don't use elseif - same person can be multiple approvers)
				if ($currentUser === $planData['superhawk_approver']) {
					$isApprover = true;
					if (!$planData['superhawk_approved_date'] && !$approverType) {
						$approverType = 'superhawk';
						$allApproved = false;
					}
				}
				
				// Better error messages
				if (!$isApprover) {
					throw new Exception('You are not authorized to approve this plan. Only designated company approvers can approve.');
				}
				
				if (!$approverType) {
					throw new Exception('You have already approved this training plan for all your assigned roles.');
				}
				
				// Update only this approver's approval date
				$stmt = $db->prepare("UPDATE training_plan 
					SET {$approverType}_approved_date = ?, updated_at = ?
					WHERE id = ?");
				$stmt->execute(array($currentDateTime, $currentDateTime, $planId));
				$stmt->closeCursor();
				
				// Check if all approvers have approved
				$stmt = $db->prepare("SELECT aspac_approved_date, alkhemy_approved_date, superhawk_approved_date 
					FROM training_plan WHERE id = ?");
				$stmt->execute(array($planId));
				$row = $stmt->fetch(PDO::FETCH_ASSOC);
				$stmt->closeCursor();
				
				if($row['aspac_approved_date'] && $row['alkhemy_approved_date'] && $row['superhawk_approved_date']) {
					// All approved - mark as completed
					$stmt = $db->prepare("UPDATE training_plan 
						SET status = 'X', completed_date = ?, updated_at = ?
						WHERE id = ?");
					$stmt->execute(array($currentDateTime, $currentDateTime, $planId));
					
					echo json_encode(array(
						'status' => 'success',
						'message' => 'Training plan fully approved! All approvers have signed off.',
						'finalStatus' => 'X',
						'allApproved' => true
					));
					return;
				}
				
				// Not all approved yet
				echo json_encode(array(
					'status' => 'success',
					'message' => 'Your approval has been recorded. Waiting for other approvers.',
					'finalStatus' => 'FAP',
					'allApproved' => false
				));
				return;
				
			default:
				throw new Exception('Invalid status for approval: ' . $currentStatus);
		}
		
		echo json_encode(array(
			'status' => 'success',
			'message' => $message,
			'finalStatus' => $nextStatus
		));
		
	} catch(PDOException $e) {
		echo json_encode(array(
			'status' => 'error',
			'message' => 'Error approving training plan: ' . $e->getMessage()
		));
	} catch(Exception $e) {
		echo json_encode(array(
			'status' => 'error',
			'message' => $e->getMessage()
		));
	}
}

/**
 * Reject Training Plan
 * Sets status to D (Disapproved) with reason
 */
function rejectTrainingPlan(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$planId = $data['planId'];
	$reason = isset($data['reason']) ? $data['reason'] : 'Rejected';
	
	try {
		$db = getConnection();
		$currentDateTime = date('Y-m-d H:i:s');
		
		// Note: rejection_reason column needs to be added to table if not exists
		$sql = "UPDATE training_plan 
				SET status = 'D',
					updated_at = ?
				WHERE id = ?";
		
		$stmt = $db->prepare($sql);
		$stmt->execute(array($currentDateTime, $planId));
		
		$db = null;
		
		// TODO: Send notification to plan creator
		
		echo json_encode(array(
			'status' => 'success',
			'message' => 'Training plan rejected successfully'
		));
		
	} catch(PDOException $e) {
		echo json_encode(array(
			'status' => 'error',
			'message' => 'Error rejecting training plan: ' . $e->getMessage()
		));
	}
}

/**
 * Cancel Training Plan
 * Sets status to C (Cancelled) with reason
 */
function cancelTrainingPlan(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$planId = $data['planId'];
	$reason = isset($data['reason']) ? $data['reason'] : 'Cancelled';
	$currentUser = isset($_SESSION['emp_code']) ? $_SESSION['emp_code'] : 'SYSTEM';
	
	try {
		$db = getConnection();
		$currentDateTime = date('Y-m-d H:i:s');
		
		$sql = "UPDATE training_plan 
				SET status = 'C',
					cancelled_by = ?,
					cancelled_date = ?,
					updated_at = ?
				WHERE id = ?";
		
		$stmt = $db->prepare($sql);
		$stmt->execute(array($currentUser, $currentDateTime, $currentDateTime, $planId));
		
		$db = null;
		
		// TODO: Send notification to stakeholders
		
		echo json_encode(array(
			'status' => 'success',
			'message' => 'Training plan cancelled successfully'
		));
		
	} catch(PDOException $e) {
		echo json_encode(array(
			'status' => 'error',
			'message' => 'Error cancelling training plan: ' . $e->getMessage()
		));
	}
}

/**
 * Approve Training Plan Division (Department Head Approval)
 * Changes status from S (Submitted) to A (Approved)
 * Sets dept_approved_date
 */
function approveTrainingPlanDiv(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$planDivId = isset($data['planDivId']) ? $data['planDivId'] : '';
	$currentUserId = isset($data['currentUserId']) ? $data['currentUserId'] : '';
	
	try {
		$db = getConnection();
		$currentDateTime = date('Y-m-d H:i:s');
		
		// Verify the current user is the dept_approver
		$verifySql = "SELECT dept_approver FROM training_plan_div WHERE id = ?";
		$verifyStmt = $db->prepare($verifySql);
		$verifyStmt->execute(array($planDivId));
		$planRow = $verifyStmt->fetch(PDO::FETCH_ASSOC);
		
		if (!$planRow) {
			throw new Exception('Training plan division not found');
		}
		
		if ($planRow['dept_approver'] !== $currentUserId) {
			throw new Exception('You are not authorized to approve this training plan');
		}
		
		// Update status to A (Approved) and set approval date
		$sql = "UPDATE training_plan_div 
				SET status = 'A',
					dept_approved_date = ?,
					updated_at = ?
				WHERE id = ?";
		
		$stmt = $db->prepare($sql);
		$stmt->execute(array($currentDateTime, $currentDateTime, $planDivId));
		
		$db = null;
		
		echo json_encode(array(
			'status' => 'success',
			'message' => 'Training plan division approved successfully'
		));
		
	} catch(PDOException $e) {
		echo json_encode(array(
			'status' => 'error',
			'message' => 'Error approving training plan division: ' . $e->getMessage()
		));
	} catch(Exception $e) {
		echo json_encode(array(
			'status' => 'error',
			'message' => $e->getMessage()
		));
	}
}

/**
 * Revert Training Plan Division (Department Head Revert to Draft)
 * Changes status from S (Submitted) back to D (Draft)
 * Stores revert reason in remarks field
 */
function revertTrainingPlanDiv(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$planDivId = isset($data['planDivId']) ? $data['planDivId'] : '';
	$currentUserId = isset($data['currentUserId']) ? $data['currentUserId'] : '';
	$reason = isset($data['reason']) ? $data['reason'] : 'Reverted by Department Head';
	
	try {
		$db = getConnection();
		$currentDateTime = date('Y-m-d H:i:s');
		
		// Verify the current user is the dept_approver
		$verifySql = "SELECT dept_approver FROM training_plan_div WHERE id = ?";
		$verifyStmt = $db->prepare($verifySql);
		$verifyStmt->execute(array($planDivId));
		$planRow = $verifyStmt->fetch(PDO::FETCH_ASSOC);
		
		if (!$planRow) {
			throw new Exception('Training plan division not found');
		}
		
		if ($planRow['dept_approver'] !== $currentUserId) {
			throw new Exception('You are not authorized to revert this training plan');
		}
		
		// Update status to D (Draft) - reverting back for revision
		// Store the revert comment/reason in remarks field
		$sql = "UPDATE training_plan_div 
				SET status = 'D',
					remarks = ?,
					updated_at = ?
				WHERE id = ?";
		
		$stmt = $db->prepare($sql);
		$stmt->execute(array($reason, $currentDateTime, $planDivId));
		
		$db = null;
		
		// TODO: Send notification to division head about revert
		
		echo json_encode(array(
			'status' => 'success',
			'message' => 'Training plan division reverted to draft successfully'
		));
		
	} catch(PDOException $e) {
		echo json_encode(array(
			'status' => 'error',
			'message' => 'Error reverting training plan division: ' . $e->getMessage()
		));
	} catch(Exception $e) {
		echo json_encode(array(
			'status' => 'error',
			'message' => $e->getMessage()
		));
	}
}

?>
