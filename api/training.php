<?php
// Training Courses API - 251014

// Get all training courses
function getTrainingCourses(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	
	// Check for 'activeOnly' query parameter - 251126
	$activeOnly = $app->request()->get('activeOnly');
	$activeOnly = ($activeOnly === 'true' || $activeOnly === '1');
	
	$datas = array();
	
	try {
		// JOIN to get classification, provider, and type names - 251125
		// Check if course is used in training_plan_details - 251126
		// Filter by status based on activeOnly parameter - 251126
		$sql = "SELECT 
					tc.*,
					tcl.classification,
					tp.provider,
					tt.type,
					CASE WHEN EXISTS (
						SELECT 1 FROM training_plan_details tpd 
						WHERE tpd.training_course_id = tc.id
					) THEN 1 ELSE 0 END as is_used_in_plans
				FROM training_courses tc
				LEFT JOIN training_classification tcl ON tc.classification_id = tcl.id
				LEFT JOIN training_provider tp ON tc.provider_id = tp.id
				LEFT JOIN training_type tt ON tc.type_id = tt.id";
		
		// Add WHERE clause only if activeOnly is true
		if ($activeOnly) {
			$sql .= " WHERE tc.status != 'I' OR tc.status IS NULL";
		}
		
		$sql .= " ORDER BY tc.id ASC";
		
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
		// JOIN to get classification, provider, and type names - 251125
		$sql = "SELECT 
					tc.*,
					tcl.classification,
					tp.provider,
					tt.type
				FROM training_courses tc
				LEFT JOIN training_classification tcl ON tc.classification_id = tcl.id
				LEFT JOIN training_provider tp ON tc.provider_id = tp.id
				LEFT JOIN training_type tt ON tc.type_id = tt.id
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
	$type_id = isset($data['type_id']) && $data['type_id'] ? $data['type_id'] : null; // Training type ID - Optional now - 251126
	$title = $data['title'];
	$description = $data['description'];
	$classification_id = $data['classification_id'];
	$class_hours = $data['class_hours'];
	$cost_per_hour = $data['cost_per_hour'];
	$cost_per_pax = $data['cost_per_pax'];
	$provider_id = $data['provider_id'];
	$required_levels = $data['required_levels']; // This should be an array like [1,2,3]
	
	// Convert required_levels array to comma-separated string
	$required_levels_str = '';
	if(is_array($required_levels) && !empty($required_levels)){
		$required_levels_str = implode(',', $required_levels);
	}
	
	try {
		$response = array();
		$db = getConnection();
		
		$generatedCode = '';
		$nextNum = 1;
		
		// Logic: If type_id is provided, use type-based code; otherwise use classification-based code
		if($type_id){
			// TYPE-BASED CODE (e.g., BAS-001, PRE-001)
			// Get the type code for this type_id
			$sql = "SELECT code FROM training_type WHERE id = ?";
			$stmt = $db->prepare($sql);
			$stmt->execute(array($type_id));
			$typeRow = $stmt->fetch(PDO::FETCH_ASSOC);
			
			if(!$typeRow){
				$response['status'] = 'error';
				$response['message'] = 'Invalid training type selected.';
				echo json_encode($response);
				return;
			}
			
			$typeCode = $typeRow['code'];
			
			// Get the next num for this type
			$sql = "SELECT MAX(num) as max_num FROM training_courses WHERE type_id = ?";
			$stmt = $db->prepare($sql);
			$stmt->execute(array($type_id));
			$numRow = $stmt->fetch(PDO::FETCH_ASSOC);
			
			if($numRow && $numRow['max_num'] !== null){
				$nextNum = (int)$numRow['max_num'] + 1;
			}
			
			// Generate the course code: TYPECODE-XXX (e.g., BAS-001)
			$generatedCode = $typeCode . '-' . str_pad($nextNum, 3, '0', STR_PAD_LEFT);
			
		} else {
			// CLASSIFICATION-BASED CODE (e.g., ITS-001, OTS-001)
			// Get classification name to determine prefix
			$sql = "SELECT classification FROM training_classification WHERE id = ?";
			$stmt = $db->prepare($sql);
			$stmt->execute(array($classification_id));
			$classRow = $stmt->fetch(PDO::FETCH_ASSOC);
			
			if(!$classRow){
				$response['status'] = 'error';
				$response['message'] = 'Invalid classification selected.';
				echo json_encode($response);
				return;
			}
			
			$classificationName = strtolower($classRow['classification']);
			$codePrefix = '';
			
			// Determine code prefix based on classification name
			if(strpos($classificationName, 'in-house') !== false || strpos($classificationName, 'inhouse') !== false){
				$codePrefix = 'IHS';
			} else if(strpos($classificationName, 'outsource') !== false || strpos($classificationName, 'out-source') !== false){
				$codePrefix = 'OTS';
			} else {
				// Default fallback - use first 3 letters of classification
				$codePrefix = strtoupper(substr($classRow['classification'], 0, 3));
			}
			
			// Get the next num for this prefix
			$prefixLen = strlen($codePrefix);
			$sql = "SELECT MAX(CAST(SUBSTRING(CAST(code AS VARCHAR(50)), " . ($prefixLen + 2) . ", 3) AS INT)) as max_num 
			        FROM training_courses 
			        WHERE CAST(code AS VARCHAR(50)) LIKE ?";
			$stmt = $db->prepare($sql);
			$stmt->execute(array($codePrefix . '-%'));
			$numRow = $stmt->fetch(PDO::FETCH_ASSOC);
			
			if($numRow && $numRow['max_num'] !== null){
				$nextNum = (int)$numRow['max_num'] + 1;
			}
			
			// Generate the course code: PREFIX-XXX (e.g., ITS-001, OTS-001)
			$generatedCode = $codePrefix . '-' . str_pad($nextNum, 3, '0', STR_PAD_LEFT);
		}
		
		// SQL insert query - Updated 251126 to handle NULL type_id
		$sql = "INSERT INTO training_courses (
					type_id,
					num,
					code, 
					title, 
					description, 
					classification_id, 
					class_hours, 
					cost_per_hour, 
					cost_per_pax, 
					provider_id, 
					required_levels
				) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
		
		$stmt = $db->prepare($sql);
		
		// Execute the statement
		$stmt->execute(array(
			$type_id ? (int)$type_id : null,
			(int)$nextNum,
			(string)$generatedCode,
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
	// NOTE: type_id and code cannot be changed during edit - 251125
	$title = $data['title'];
	$description = $data['description'];
	$classification_id = $data['classification_id'];
	$class_hours = $data['class_hours'];
	$cost_per_hour = $data['cost_per_hour'];
	$cost_per_pax = $data['cost_per_pax'];
	$provider_id = $data['provider_id'];
	$required_levels = $data['required_levels']; // This should be an array like [1,2,3]
	
	// Convert required_levels array to comma-separated string
	$required_levels_str = '';
	if(is_array($required_levels) && !empty($required_levels)){
		$required_levels_str = implode(',', $required_levels);
	}
	
	try {
		$response = array();
		
		// SQL update query - type_id and code are not updated - 251125
		$sql = "UPDATE training_courses SET 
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

// Get next course code preview for a type - 251125
function getNextCourseCode(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$type_id = $data['type_id'];
	$response = array();
	
	try {
		$db = getConnection();
		
		// Get the type code
		$sql = "SELECT code FROM training_type WHERE id = ?";
		$stmt = $db->prepare($sql);
		$stmt->execute(array($type_id));
		$typeRow = $stmt->fetch(PDO::FETCH_ASSOC);
		
		if(!$typeRow){
			$response['status'] = 'error';
			$response['message'] = 'Invalid training type.';
			echo json_encode($response);
			return;
		}
		
		$typeCode = $typeRow['code'];
		
		// Get the next num for this type - simplified SQL Server compatible approach
		$sql = "SELECT code FROM training_courses WHERE type_id = ? ORDER BY code DESC";
		$stmt = $db->prepare($sql);
		$stmt->execute(array($type_id));
		$courses = $stmt->fetchAll(PDO::FETCH_ASSOC);
		
		$nextNum = 1;
		$maxNum = 0;
		
		// Parse existing codes to find the highest number
		foreach($courses as $course) {
			$code = trim($course['code']);
			if(strpos($code, $typeCode . '-') === 0) {
				$numPart = substr($code, strlen($typeCode) + 1);
				if(is_numeric($numPart)) {
					$currentNum = intval($numPart);
					if($currentNum > $maxNum) {
						$maxNum = $currentNum;
					}
				}
			}
		}
		
		$nextNum = $maxNum + 1;
		
		// Generate the preview code
		$previewCode = $typeCode . '-' . str_pad($nextNum, 3, '0', STR_PAD_LEFT);
		
		$response['status'] = 'success';
		$response['code'] = $previewCode;
		
		$db = null;
		
	} catch(PDOException $e) {
		$response['status'] = 'error';
		$response['message'] = 'Database error: ' . $e->getMessage();
	}
	
	echo json_encode($response);
}

// Get next course code by prefix (for classification-based codes like ITH, OTH) - 251126
function getNextCourseCodeByPrefix(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$prefix = $data['prefix'];
	$response = array();
	
	try {
		$db = getConnection();
		
		// Get the next num for this prefix - simplified SQL Server compatible approach
		$sql = "SELECT code FROM training_courses ORDER BY code DESC";
		$stmt = $db->prepare($sql);
		$stmt->execute();
		$courses = $stmt->fetchAll(PDO::FETCH_ASSOC);
		
		$nextNum = 1;
		$maxNum = 0;
		
		// Parse existing codes to find the highest number for this prefix
		foreach($courses as $course) {
			$code = trim($course['code']);
			if(strpos($code, $prefix . '-') === 0) {
				$numPart = substr($code, strlen($prefix) + 1);
				if(is_numeric($numPart)) {
					$currentNum = intval($numPart);
					if($currentNum > $maxNum) {
						$maxNum = $currentNum;
					}
				}
			}
		}
		
		$nextNum = $maxNum + 1;
		
		// Generate the preview code
		$previewCode = $prefix . '-' . str_pad($nextNum, 3, '0', STR_PAD_LEFT);
		
		$response['status'] = 'success';
		$response['code'] = $previewCode;
		
		$db = null;
		
	} catch(PDOException $e) {
		$response['status'] = 'error';
		$response['message'] = 'Database error: ' . $e->getMessage();
	}
	
	echo json_encode($response);
}

// Update course status - 251126
function updateCourseStatus(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$id = $data['id'];
	$status = $data['status'];
	$response = array();
	
	try {
		$db = getConnection();
		
		$sql = "UPDATE training_courses SET status = ? WHERE id = ?";
		$stmt = $db->prepare($sql);
		$stmt->execute(array($status, $id));
		
		$response['status'] = 'success';
		$response['message'] = 'Course status updated successfully!';
		
		$db = null;
		
	} catch(PDOException $e) {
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
		// Include count of training courses using each classification
		$sql = "SELECT 
					tc.*, 
					COALESCE(course_count.count, 0) as course_count
				FROM training_classification tc
				LEFT JOIN (
					SELECT classification_id, COUNT(*) as count 
					FROM training_courses 
					GROUP BY classification_id
				) course_count ON tc.id = course_count.classification_id
				ORDER BY tc.id ASC";
		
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

// Check if classification is used by training courses - 251204
function checkClassificationUsage(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$id = $data['id'];
	$response = array();
	
	try {
		$sql = "SELECT COUNT(*) as count FROM training_courses WHERE classification_id = ?";
		
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($id));
		$result = $stmt->fetch(PDO::FETCH_ASSOC);
		
		$response['status'] = 'success';
		$response['is_used'] = $result['count'] > 0;
		$response['usage_count'] = $result['count'];
		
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
		// First check if classification is being used by training courses
		$checkSql = "SELECT COUNT(*) as count FROM training_courses WHERE classification_id = ?";
		$db = getConnection();
		$checkStmt = $db->prepare($checkSql);
		$checkStmt->execute(array($id));
		$result = $checkStmt->fetch(PDO::FETCH_ASSOC);
		
		if($result['count'] > 0){
			$response['status'] = 'error';
			$response['message'] = 'Cannot delete classification. It is currently being used by ' . $result['count'] . ' training course(s).';
			$response['usage_count'] = $result['count'];
		} else {
			$sql = "DELETE FROM training_classification WHERE id = ?";
			$stmt = $db->prepare($sql);
			$stmt->execute(array($id));
			
			if($stmt->rowCount() > 0){
				$response['status'] = 'success';
				$response['message'] = 'Classification deleted successfully.';
			} else {
				$response['status'] = 'error';
				$response['message'] = 'Classification not found.';
			}
		}
		
		$db = null;
		
	} catch(PDOException $e) {
		$response['status'] = 'error';
		$response['message'] = 'Database error: ' . $e->getMessage();
	}
	
	echo json_encode($response);
}

// Get training form footers
function getTrainingFormFooters(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	
	$datas = array();
	
	try {
		$sql = "SELECT id, comp_id, name, description FROM training_form_footer ORDER BY comp_id ASC";
		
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

// Update training form footer
function updateTrainingFormFooter(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$id = $data['id'];
	$name = $data['name'];
	$description = $data['description'];
	$response = array();
	
	try {
		$sql = "UPDATE training_form_footer SET name = ?, description = ? WHERE id = ?";
		
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array((string)$name, (string)$description, (int)$id));
		
		if($stmt->rowCount() > 0){
			$response['status'] = 'success';
			$response['message'] = 'Footer updated successfully.';
		} else {
			$response['status'] = 'error';
			$response['message'] = 'No changes made or footer not found.';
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
		// Include count of training courses using each provider
		$sql = "SELECT 
					tp.*, 
					COALESCE(course_count.count, 0) as course_count
				FROM training_provider tp
				LEFT JOIN (
					SELECT provider_id, COUNT(*) as count 
					FROM training_courses 
					WHERE provider_id IS NOT NULL
					GROUP BY provider_id
				) course_count ON tp.id = course_count.provider_id
				ORDER BY tp.provider ASC";
		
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
		// First check if provider is being used by training courses
		$checkSql = "SELECT COUNT(*) as count FROM training_courses WHERE provider_id = ?";
		$db = getConnection();
		$checkStmt = $db->prepare($checkSql);
		$checkStmt->execute(array($id));
		$result = $checkStmt->fetch(PDO::FETCH_ASSOC);
		
		if($result['count'] > 0){
			$response['status'] = 'error';
			$response['message'] = 'Cannot delete provider. It is currently being used by ' . $result['count'] . ' training course(s).';
			$response['usage_count'] = $result['count'];
		} else {
			$sql = "DELETE FROM training_provider WHERE id = ?";
			$stmt = $db->prepare($sql);
			$stmt->execute(array($id));
			
			if($stmt->rowCount() > 0){
				$response['status'] = 'success';
				$response['message'] = 'Provider deleted successfully.';
			} else {
				$response['status'] = 'error';
				$response['message'] = 'Provider not found.';
			}
		}
		
		$db = null;
		
	} catch(PDOException $e) {
		$response['status'] = 'error';
		$response['message'] = 'Database error: ' . $e->getMessage();
	}
	
	echo json_encode($response);
}

// =====================================================
// TRAINING TYPE API - 251125
// =====================================================

// Get all training types
function getTrainingTypes(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	
	$datas = array();
	
	try {
		// Include count of training courses using each type
		$sql = "SELECT 
					tt.*, 
					COALESCE(course_count.count, 0) as course_count
				FROM training_type tt
				LEFT JOIN (
					SELECT type_id, COUNT(*) as count 
					FROM training_courses 
					WHERE type_id IS NOT NULL
					GROUP BY type_id
				) course_count ON tt.id = course_count.type_id
				ORDER BY tt.id ASC";
		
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

// Insert training type - 251125
function insertTrainingType(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$type = $data['type'];
	$code = $data['code'];
	$response = array();
	
	try {
		$sql = "INSERT INTO training_type (type, code) VALUES (?, ?)";
		
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array((string)$type, (string)$code));
		
		if($stmt->rowCount() > 0){
			$response['status'] = 'success';
			$response['message'] = 'Training type added successfully.';
		} else {
			$response['status'] = 'error';
			$response['message'] = 'Failed to add training type.';
		}
		
		$db = null;
		
	} catch(PDOException $e) {
		$response['status'] = 'error';
		$response['message'] = 'Database error: ' . $e->getMessage();
	}
	
	echo json_encode($response);
}

// Update training type - 251125
function updateTrainingType(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$type = $data['type'];
	$code = $data['code'];
	$id = $data['id'];
	$response = array();
	
	try {
		$sql = "UPDATE training_type SET type = ?, code = ? WHERE id = ?";
		
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array((string)$type, (string)$code, (int)$id));
		
		if($stmt->rowCount() > 0){
			$response['status'] = 'success';
			$response['message'] = 'Training type updated successfully.';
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

// Delete training type - 251125
function deleteTrainingType(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$id = $data['id'];
	$response = array();
	
	try {
		// First check if type is being used by training courses
		$checkSql = "SELECT COUNT(*) as count FROM training_courses WHERE type_id = ?";
		$db = getConnection();
		$checkStmt = $db->prepare($checkSql);
		$checkStmt->execute(array($id));
		$result = $checkStmt->fetch(PDO::FETCH_ASSOC);
		
		if($result['count'] > 0){
			$response['status'] = 'error';
			$response['message'] = 'Cannot delete training type. It is currently being used by ' . $result['count'] . ' training course(s).';
			$response['usage_count'] = $result['count'];
		} else {
			$sql = "DELETE FROM training_type WHERE id = ?";
			$stmt = $db->prepare($sql);
			$stmt->execute(array($id));
			
			if($stmt->rowCount() > 0){
				$response['status'] = 'success';
				$response['message'] = 'Training type deleted successfully.';
			} else {
				$response['status'] = 'error';
				$response['message'] = 'Training type not found.';
			}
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
		// UPDATED: November 13, 2025 - Added reverted_by_name
		// UPDATED: November 13, 2025 - Format dates to ISO 8601 for Angular date filter
		$sql = "SELECT 
					tp.id,
					tp.tp_year,
					tp.status,
					tp.prepared_by,
					tp.noted_by,
					tp.vp_approver,
					tp.aspac_approver,
					tp.alkhemy_approver,
					tp.superhawk_approver,
					tp.reverted_by,
					tp.reverted_reason,
					CONVERT(varchar(23), tp.created_at, 126) as created_at,
					CONVERT(varchar(23), tp.updated_at, 126) as updated_at,
					CONVERT(varchar(23), tp.reviewed_date, 126) as reviewed_date,
					CONVERT(varchar(23), tp.noted_date, 126) as noted_date,
					CONVERT(varchar(23), tp.vp_approved_date, 126) as vp_approved_date,
					CONVERT(varchar(23), tp.aspac_approved_date, 126) as aspac_approved_date,
					CONVERT(varchar(23), tp.alkhemy_approved_date, 126) as alkhemy_approved_date,
					CONVERT(varchar(23), tp.superhawk_approved_date, 126) as superhawk_approved_date,
					CONVERT(varchar(23), tp.reverted_date, 126) as reverted_date,
					tpd.submitted_by,
					tpd.dept_approver,
					CONVERT(varchar(23), tpd.submitted_at, 126) as submitted_at,
					CONVERT(varchar(23), tpd.dept_approved_date, 126) as dept_approved_date,
					d.di_name as division_name,
					RTRIM(e1.emp_lname + ', ' + e1.emp_fname + ' ' + CASE WHEN e1.emp_suffix IN ('NA', 'na', 'N/A', 'n/a') OR e1.emp_suffix IS NULL THEN '' ELSE e1.emp_suffix END) as prepared_by_name,
					RTRIM(e2.emp_lname + ', ' + e2.emp_fname + ' ' + CASE WHEN e2.emp_suffix IN ('NA', 'na', 'N/A', 'n/a') OR e2.emp_suffix IS NULL THEN '' ELSE e2.emp_suffix END) as noted_by_name,
					RTRIM(e3.emp_lname + ', ' + e3.emp_fname + ' ' + CASE WHEN e3.emp_suffix IN ('NA', 'na', 'N/A', 'n/a') OR e3.emp_suffix IS NULL THEN '' ELSE e3.emp_suffix END) as vp_approver_name,
					RTRIM(e4.emp_lname + ', ' + e4.emp_fname + ' ' + CASE WHEN e4.emp_suffix IN ('NA', 'na', 'N/A', 'n/a') OR e4.emp_suffix IS NULL THEN '' ELSE e4.emp_suffix END) as aspac_approver_name,
					RTRIM(e5.emp_lname + ', ' + e5.emp_fname + ' ' + CASE WHEN e5.emp_suffix IN ('NA', 'na', 'N/A', 'n/a') OR e5.emp_suffix IS NULL THEN '' ELSE e5.emp_suffix END) as alkhemy_approver_name,
					RTRIM(e6.emp_lname + ', ' + e6.emp_fname + ' ' + CASE WHEN e6.emp_suffix IN ('NA', 'na', 'N/A', 'n/a') OR e6.emp_suffix IS NULL THEN '' ELSE e6.emp_suffix END) as superhawk_approver_name,
					RTRIM(e7.emp_lname + ', ' + e7.emp_fname + ' ' + CASE WHEN e7.emp_suffix IN ('NA', 'na', 'N/A', 'n/a') OR e7.emp_suffix IS NULL THEN '' ELSE e7.emp_suffix END) as submitted_by_name,
					RTRIM(e8.emp_lname + ', ' + e8.emp_fname + ' ' + CASE WHEN e8.emp_suffix IN ('NA', 'na', 'N/A', 'n/a') OR e8.emp_suffix IS NULL THEN '' ELSE e8.emp_suffix END) as dept_approver_name,
					RTRIM(e9.emp_lname + ', ' + e9.emp_fname + ' ' + CASE WHEN e9.emp_suffix IN ('NA', 'na', 'N/A', 'n/a') OR e9.emp_suffix IS NULL THEN '' ELSE e9.emp_suffix END) as reverted_by_name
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
				LEFT JOIN comp201 e9 ON tp.reverted_by = e9.emp_code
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
		// Calculate signup_count by summing up plan_participants counts from training_plan_participants
		// Only count participants from training_plan_div with status 'S' (Submitted) or 'A' (Approved)
		// UPDATED: Join with training_type to get type information for grouping
		$sql = "SELECT 
					tpd.id,
					tpd.training_plan_id,
					tpd.training_course_id,
					tpd.classification_id,
					tpd.class_hours,
					tpd.project_classes_count,
					tpd.signup_count,
					CONVERT(varchar(8), tpd.class_time_from, 108) as class_time_from,
					CONVERT(varchar(8), tpd.class_time_to, 108) as class_time_to,
					tpd.target_participants as participants,
					tpd.plan_dates,
					tpd.actual_plan_dates,
					tpd.schedules,
					tc.code,
					tc.code as course_code,
					tc.title as course_title,
					tc.description as course_description,
					tc.cost_per_hour,
					tc.cost_per_pax as training_cost,
					tc.type_id,
					tt.type as type_name,
					tcl.classification as classification_name,
					(SELECT SUM(
						CASE 
							WHEN tpp.plan_participants IS NOT NULL AND tpp.plan_participants != '' 
							THEN (LEN(tpp.plan_participants) - LEN(REPLACE(tpp.plan_participants, ',', '')) + 1)
							ELSE 0 
						END
					)
					 FROM training_plan_div tpdiv
					 INNER JOIN training_plan_participants tpp ON tpdiv.id = tpp.training_plan_div_id
					 INNER JOIN training_plan_details tpd_div ON tpp.training_plan_details_id = tpd_div.id
					 WHERE tpdiv.training_plan_id = tpd.training_plan_id
					 AND tpdiv.status = 'A'
					 AND tpd_div.training_course_id = tpd.training_course_id) as actual_signup_count
				FROM training_plan_details tpd
				LEFT JOIN training_courses tc ON tpd.training_course_id = tc.id
				LEFT JOIN training_type tt ON tc.type_id = tt.id
				LEFT JOIN training_classification tcl ON tc.classification_id = tcl.id
				WHERE tpd.training_plan_id = ?
				ORDER BY tc.type_id ASC, tpd.id ASC";
		$stmt = $db->prepare($sql);
		$stmt->execute(array($plan_id));
		$details = $stmt->fetchAll(PDO::FETCH_ASSOC);
		
		// Replace signup_count with actual_signup_count (default to 0 if NULL)
		foreach($details as &$detail) {
			$detail['signup_count'] = $detail['actual_signup_count'] !== null ? (int)$detail['actual_signup_count'] : 0;
			unset($detail['actual_signup_count']);
			
			// Override enrolled_count for each schedule by counting from training_enrollment_participants
			if (!empty($detail['schedules'])) {
				// Clean NULL bytes from the schedules JSON string before decoding
				$schedules_json = str_replace("\0", '', $detail['schedules']);
				$schedules = json_decode($schedules_json, true);
				
				if (is_array($schedules) && count($schedules) > 0) {
					// Build new schedules array with updated enrolled_count
					$updated_schedules = array();
					
					foreach ($schedules as $schedule) {
						// Extract schedule ID from training_plan_details.schedules JSON
						$schedule_id = trim($schedule['id']);
						
						// Query training_enrollment_participants where schedule matches
						$sql_count = "SELECT participants 
									  FROM training_enrollment_participants 
									  WHERE training_plan_id = ? 
									  AND training_plan_details_id = ? 
									  AND training_schedule_id = ?";
						$stmt_count = $db->prepare($sql_count);
						$stmt_count->execute(array($plan_id, $detail['id'], $schedule_id));
						$enrollments = $stmt_count->fetchAll(PDO::FETCH_ASSOC);
						
						// Count enrolled participants (comma-separated in participants column)
						$enrolled_count = 0;
						foreach ($enrollments as $enrollment) {
							if (!empty($enrollment['participants'])) {
								$participant_codes = explode(',', $enrollment['participants']);
								$enrolled_count += count($participant_codes);
							}
						}
						
						// Override the enrolled_count
						$schedule['enrolled_count'] = $enrolled_count;
						$updated_schedules[] = $schedule;
					}
					
					// Replace the schedules JSON with updated enrolled_count
					$detail['schedules'] = json_encode($updated_schedules);
				}
			}
		}
		
		// Close database connection after all queries are complete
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
		
		// Check current status
		$sql = "SELECT status FROM training_plan WHERE id = ?";
		$stmt_check = $db->prepare($sql);
		$stmt_check->execute(array((int)$plan['id']));
		$current_row = $stmt_check->fetch(PDO::FETCH_ASSOC);
		$current_status = $current_row ? $current_row['status'] : null;
		$stmt_check->closeCursor();
		
		// Use the status from the request
		$status_to_save = (string)$plan['status'];
		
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
		
		// Get existing detail IDs to determine which to update vs insert
		$sql = "SELECT id, training_course_id FROM training_plan_details WHERE training_plan_id = ?";
		$stmt_existing = $db->prepare($sql);
		$stmt_existing->execute(array($plan['id']));
		$existing_details = $stmt_existing->fetchAll(PDO::FETCH_ASSOC);
		$stmt_existing->closeCursor();
		
		// Create a map of existing details by training_course_id
		$existing_map = array();
		foreach($existing_details as $existing){
			$existing_map[(int)$existing['training_course_id']] = (int)$existing['id'];
		}
		
		// Track which detail IDs we've processed
		$processed_ids = array();
		
		// Update or Insert details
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
			
			$course_id = (int)$detail['training_course_id'];
			
			// Check if this course already exists in the plan
			if(isset($existing_map[$course_id])){
				// UPDATE existing detail
				$detail_id = $existing_map[$course_id];
				
				$sql_update = "UPDATE training_plan_details SET
								classification_id = ?,
								class_hours = ?,
								project_classes_count = ?,
								class_time_from = ?,
								class_time_to = ?,
								target_participants = ?,
								plan_dates = ?,
								actual_plan_dates = ?,
								schedules = ?
							WHERE id = ?";
				$stmt_update = $db->prepare($sql_update);
				$stmt_update->execute(array(
					isset($detail['classification_id']) ? (int)$detail['classification_id'] : null,
					isset($detail['class_hours']) ? (string)$detail['class_hours'] : '0',
					isset($detail['project_classes_count']) ? (int)$detail['project_classes_count'] : 1,
					isset($detail['class_time_from']) ? (string)$detail['class_time_from'] : null,
					isset($detail['class_time_to']) ? (string)$detail['class_time_to'] : null,
					isset($detail['participants']) ? (string)$detail['participants'] : null,
					$plan_dates_str,
					$actual_dates_str,
					$schedules_json,
					$detail_id
				));
				$stmt_update->closeCursor();
				$processed_ids[] = $detail_id;
			} else {
				// INSERT new detail
				$sql_insert = "INSERT INTO training_plan_details (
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
				$stmt_insert = $db->prepare($sql_insert);
				$stmt_insert->execute(array(
					(int)$plan['id'],
					$course_id,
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
				$stmt_insert->closeCursor();
			}
		}
		
		// Delete details that were removed (not in the current submission)
		if(!empty($existing_map)){
			$all_existing_ids = array_values($existing_map);
			$ids_to_delete = array_diff($all_existing_ids, $processed_ids);
			
			if(!empty($ids_to_delete)){
				// Re-index array to ensure sequential keys for binding
				$ids_to_delete = array_values($ids_to_delete);
				$placeholders = implode(',', array_fill(0, count($ids_to_delete), '?'));
				$sql_delete = "DELETE FROM training_plan_details WHERE id IN ($placeholders)";
				$stmt_delete = $db->prepare($sql_delete);
				$stmt_delete->execute($ids_to_delete);
				$stmt_delete->closeCursor();
			}
		}
		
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

// ADDED: January 2, 2026 - Get single employee info by emp_code
function getEmployeeInfoByCode(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$request = $app->request();
	$data = json_decode($request->getBody());
	
	$emp_code = isset($data->emp_code) ? $data->emp_code : '';
	$result = null;
	
	try {
		// UPDATED: January 5, 2026 - Include section information
		$sql = "SELECT 
					c.emp_code, 
					RTRIM(c.emp_lname + ', ' + c.emp_fname + ' ' + CASE WHEN c.emp_suffix IN ('NA', 'na', 'N/A', 'n/a') OR c.emp_suffix IS NULL THEN '' ELSE c.emp_suffix END) as emp_name,
					c.emp_lname,
					c.emp_fname,
					c.position_lvl as position_level,
					pl.level_des as position_level_des,
					er.sect_code,
					er.div_code,
					er.dept_code,
					er.company_code
				FROM comp201 c
				INNER JOIN Employee_list el ON c.emp_code = el.emp_code
				LEFT JOIN position_level pl ON c.position_lvl = pl.level_code
				LEFT JOIN employee_record er ON c.emp_code = er.emp_code
				WHERE c.emp_code = ? AND el.emp_status = 'ACT'";
		
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($emp_code));
		$result = $stmt->fetch(PDO::FETCH_ASSOC);
		
		if (!$result) {
			$result = array('error' => 'Employee not found');
		}
		
		$db = null;
		
	} catch(PDOException $e) {
		$result = array('error' => $e->getMessage());
	}
	
	echo json_encode(utf8ize($result));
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
		
		// Check 1: Is this person a section head?
		$sql = "SELECT sh.dept_id, sh.div_id, sh.sec_id, dl.id, dl.Div_name, dl.di_name, sl.sect_name
				FROM section_head sh
				INNER JOIN division_list dl ON sh.div_id = dl.id
				LEFT JOIN section_list sl ON sh.sec_id = sl.id
				WHERE sh.sec_head_id = ? OR sh.sec_head_id_alt = ?";
		
		$stmt1 = $db->prepare($sql);
		$stmt1->execute(array($emp_code, $emp_code));
		
		$secHeadRows = array();
		while($row = $stmt1->fetch(PDO::FETCH_ASSOC)){
			$secHeadRows[] = array(
				'id' => $row['id'],
				'Div_name' => $row['Div_name'],
				'di_name' => $row['di_name'],
				'dept_id' => $row['dept_id'],
				'div_id' => $row['div_id'],
				'sect_id' => $row['sec_id'],
				'sect_name' => $row['sect_name'],
				'is_section_head' => true
			);
		}
		$stmt1->closeCursor();
		
		if(count($secHeadRows) > 0){
			// User is section head
			$result['isDepartmentHead'] = true;
			$result['divisions'] = $secHeadRows;
			$result['isSectionHead'] = true;
		}
		
		// Check 2: Is this person a department head?
		if(!$result['isDepartmentHead']){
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
				$result['isDepartmentHead'] = true;
				$result['divisions'] = $divisions;
			}
		}
		
		// Check 3: Is this person a division head?
		if(!$result['isDepartmentHead']){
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
				$result['isDepartmentHead'] = true;
				$result['divisions'] = $divHeadRows;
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
	$section_id = isset($data['section_id']) ? $data['section_id'] : null;
	
	$datas = array();
	
	try {
		$db = getConnection();
		
		// UPDATED: January 2, 2026 - Add section filtering if section_id provided
		$sql = "SELECT 
					c.emp_code,
					c.emp_fname,
					c.emp_lname,
					c.emp_suffix,
					c.position_lvl as position_level,
					pl.level_des as position_level_des,
					er.dept_code,
					er.div_code,
					er.sect_code,
					er.dept_des,
					er.div_des,
					er.sect_des,
					dl.Div_name,
					dl.di_name
				FROM comp201 c
				INNER JOIN employee_record er ON c.emp_code = er.emp_code
				INNER JOIN Employee_list el ON c.emp_code = el.emp_code
				LEFT JOIN position_level pl ON c.position_lvl = pl.level_code
				LEFT JOIN division_list dl ON er.div_code = dl.id
				WHERE el.emp_status = 'ACT' 
					AND er.div_code = ?";
		
		// Add section filter if provided (for section heads)
		if($section_id !== null) {
			$sql .= " AND er.sect_code = ?";
		}
		
		$sql .= " ORDER BY c.emp_lname, c.emp_fname";
		
		$stmt = $db->prepare($sql);
		if($section_id !== null) {
			$stmt->execute(array($division_id, $section_id));
		} else {
			$stmt->execute(array($division_id));
		}
		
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
		$sql = "SELECT *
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
					tpd.submitted_by,
					tpd.status,
					tpd.remarks,
					CONVERT(varchar(23), tpd.submitted_at, 126) as submitted_at,
					CONVERT(varchar(23), tpd.created_at, 126) as created_at,
					tpd.dept_approver,
					CONVERT(varchar(23), tpd.dept_approved_date, 126) as dept_approved_date,
					tp.tp_year,
					dh.dept_name,
					dl.Div_name,
					dl.di_name,
					RTRIM(c.emp_lname + ', ' + c.emp_fname + ' ' + CASE WHEN c.emp_suffix IN ('NA', 'na', 'N/A', 'n/a') OR c.emp_suffix IS NULL THEN '' ELSE c.emp_suffix END) as created_by_name,
					RTRIM(sb.emp_lname + ', ' + sb.emp_fname + ' ' + CASE WHEN sb.emp_suffix IN ('NA', 'na', 'N/A', 'n/a') OR sb.emp_suffix IS NULL THEN '' ELSE sb.emp_suffix END) as submitted_by_name,
					RTRIM(da.emp_lname + ', ' + da.emp_fname + ' ' + CASE WHEN da.emp_suffix IN ('NA', 'na', 'N/A', 'n/a') OR da.emp_suffix IS NULL THEN '' ELSE da.emp_suffix END) as dept_approver_name,
					(SELECT COUNT(*) FROM training_plan_participants tpp WHERE tpp.training_plan_div_id = tpd.id) as participant_count
				FROM training_plan_div tpd
				INNER JOIN training_plan tp ON tpd.training_plan_id = tp.id
				LEFT JOIN department_head dh ON tpd.dept_id = dh.dept_id
				LEFT JOIN division_list dl ON tpd.div_id = dl.id
				LEFT JOIN comp201 c ON tpd.created_by = c.emp_code
				LEFT JOIN comp201 sb ON tpd.submitted_by = sb.emp_code
				LEFT JOIN comp201 da ON tpd.dept_approver = da.emp_code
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
 * Get training courses that have schedules AND participants (from training_plan_details)
 * ADDED: December 18, 2025
 * For training enrollment - only show courses with actual schedules and participants
 */
function getTrainingCoursesWithSchedules(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$tp_year = isset($data['tp_year']) ? $data['tp_year'] : date('Y');
	$datas = array();
	
	try {
		$db = getConnection();
		
		// Simple approach: Get training plan details with schedules from approved master plan
		$sql = "SELECT
					tpd.id as training_plan_detail_id,
					tpd.training_plan_id,
					tpd.training_course_id,
					tpd.classification_id,
					tpd.class_hours,
					tpd.schedules,
					tpd.plan_dates,
					tc.id,
					tc.code,
					tc.title,
					tc.description,
					tc.type_id,
					tc.provider_id,
					tc.cost_per_hour,
					tc.cost_per_pax,
					tc.required_levels,
					tcl.classification,
					tp_provider.provider,
					tt.type
				FROM training_plan tpt
				INNER JOIN training_plan_details tpd ON tpt.id = tpd.training_plan_id
				INNER JOIN training_courses tc ON tpd.training_course_id = tc.id
				LEFT JOIN training_classification tcl ON tc.classification_id = tcl.id
				LEFT JOIN training_provider tp_provider ON tc.provider_id = tp_provider.id
				LEFT JOIN training_type tt ON tc.type_id = tt.id
				WHERE tpt.tp_year = ?
				AND tpt.status = 'X'
				AND tpd.schedules IS NOT NULL
				ORDER BY tc.title ASC";
		
		$stmt = $db->prepare($sql);
		$stmt->execute(array($tp_year));
		$datas = $stmt->fetchAll(PDO::FETCH_ASSOC);
		$stmt->closeCursor();
		
		// Convert required_levels string to array for frontend
		foreach($datas as &$row){
			if(!empty($row['required_levels'])){
				$row['required_levels_array'] = explode(',', $row['required_levels']);
			} else {
				$row['required_levels_array'] = array();
			}
		}
		
		$db = null;
		
	} catch(PDOException $e) {
		$datas = array('error' => $e->getMessage());
	}
	
	echo json_encode(utf8ize($datas));
}

// CREATED: December 26, 2025 - Get all enrolled counts for schedules in a training plan
function getAllScheduleEnrolledCounts(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$training_plan_id = isset($data['training_plan_id']) ? $data['training_plan_id'] : '';
	
	try {
		$db = getConnection();
		
		// Get all enrolled counts grouped by course and schedule
		$sql = "SELECT 
					tep.training_plan_details_id,
					tep.training_schedule_id,
					SUM(
						CASE 
							WHEN tep.participants IS NOT NULL AND tep.participants != '' 
							THEN LEN(tep.participants) - LEN(REPLACE(tep.participants, ',', '')) + 1
							ELSE 0 
						END
					) as enrolled_count
				FROM training_enrollment_participants tep
				WHERE tep.training_plan_id = ?
				GROUP BY tep.training_plan_details_id, tep.training_schedule_id";
		
		$stmt = $db->prepare($sql);
		$stmt->execute(array($training_plan_id));
		$results = $stmt->fetchAll(PDO::FETCH_ASSOC);
		
		$db = null;
		
		echo json_encode($results);
		
	} catch(PDOException $e) {
		echo json_encode(array('error' => true, 'message' => $e->getMessage()));
	}
}

// ADDED: January 2, 2026 - Get all enrolled participant emp_codes for a specific course/schedule
function getEnrolledParticipantsByCourseSchedule(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$training_plan_id = isset($data['training_plan_id']) ? $data['training_plan_id'] : '';
	$course_id = isset($data['course_id']) ? $data['course_id'] : '';
	$training_schedule_id = isset($data['training_schedule_id']) ? $data['training_schedule_id'] : '';
	
	$empCodes = array();
	
	try {
		$db = getConnection();
		
		// Get training_plan_details_id
		$detailsSql = "SELECT id FROM training_plan_details 
						WHERE training_plan_id = ? AND training_course_id = ?";
		$detailsStmt = $db->prepare($detailsSql);
		$detailsStmt->execute(array($training_plan_id, $course_id));
		$detailsRow = $detailsStmt->fetch(PDO::FETCH_ASSOC);
		
		if($detailsRow){
			$training_plan_details_id = $detailsRow['id'];
			
			// Get all participants for this course/schedule across ALL enrollment divisions
			$sql = "SELECT participants 
					FROM training_enrollment_participants 
					WHERE training_plan_id = ? 
					AND training_plan_details_id = ? 
					AND training_schedule_id = ? 
					AND status = 'A'";
			
			$stmt = $db->prepare($sql);
			$stmt->execute(array($training_plan_id, $training_plan_details_id, $training_schedule_id));
			
			while($row = $stmt->fetch(PDO::FETCH_ASSOC)){
				if($row['participants']){
					$codes = explode(',', $row['participants']);
					foreach($codes as $code){
						$trimmedCode = trim($code);
						if($trimmedCode){
							$empCodes[] = $trimmedCode;
						}
					}
				}
			}
		}
		
		$db = null;
		
		echo json_encode(array_unique($empCodes));
		
	} catch(PDOException $e) {
		echo json_encode(array('error' => true, 'message' => $e->getMessage()));
	}
}

/**
 * Get all training enrollment divisions created by the user
 * ADDED: December 18, 2025
 */
// ADDED: December 23, 2025 - Get enrollment details by ID with all participants
function getEnrollmentById(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$enrollment_id = isset($data['enrollment_id']) ? $data['enrollment_id'] : '';
	
	try {
		$db = getConnection();
		
		// Get enrollment div record
		$sql = "SELECT 
					ted.id,
					ted.training_plan_id,
					ted.tp_year,
					ted.dept_id,
					ted.div_id,
					ted.created_by,
					CONVERT(varchar(23), ted.created_at, 126) as created_at,
					dh.dept_name,
					dl.Div_name,
					dl.di_name,
					RTRIM(c.emp_lname + ', ' + c.emp_fname + ' ' + CASE WHEN c.emp_suffix IN ('NA', 'na', 'N/A', 'n/a') OR c.emp_suffix IS NULL THEN '' ELSE c.emp_suffix END) as created_by_name
				FROM training_enrollment_div ted
				LEFT JOIN department_head dh ON ted.dept_id = dh.dept_id
				LEFT JOIN division_list dl ON ted.div_id = dl.id
				LEFT JOIN comp201 c ON ted.created_by = c.emp_code
				WHERE ted.id = ?";
		
		$stmt = $db->prepare($sql);
		$stmt->execute(array($enrollment_id));
		$enrollment = $stmt->fetch(PDO::FETCH_ASSOC);
		
		if(!$enrollment){
			echo json_encode(array('error' => true, 'message' => 'Enrollment not found'));
			return;
		}
		
		// Get all participants grouped by course and schedule for this specific enrollment division
		$training_enrollment_div_id = $enrollment['training_plan_id'] . '-' . $enrollment['tp_year'] . '-' . $enrollment['dept_id'] . '-' . $enrollment['div_id'];
		
		$participantsSql = "SELECT 
						tep.id,
						tep.training_plan_details_id,
						tep.training_enrollment_div_id,
						tep.training_schedule_id,
						tep.participants,
						tep.status,
						tc.id as course_id,
						tc.title as course_title
						FROM training_enrollment_participants tep
						LEFT JOIN training_plan_details tpd ON tep.training_plan_details_id = tpd.id
						LEFT JOIN training_courses tc ON tpd.training_course_id = tc.id
						WHERE tep.training_enrollment_div_id = ? 
						AND tep.status = 'A'
						ORDER BY tc.title, tep.training_schedule_id";
		
		$participantsStmt = $db->prepare($participantsSql);
		$participantsStmt->execute(array($enrollment['id']));
		$participantRows = $participantsStmt->fetchAll(PDO::FETCH_ASSOC);
		
		// Expand comma-separated participants into individual records with employee names
		$participants = array();
		foreach($participantRows as $row) {
			$empCodes = explode(',', $row['participants']);
			foreach($empCodes as $empCode) {
				$empCode = trim($empCode);
				if($empCode) {
					// Get employee name and position information
					$empSql = "SELECT 
								RTRIM(c.emp_lname + ', ' + c.emp_fname + ' ' + CASE WHEN c.emp_suffix IN ('NA', 'na', 'N/A', 'n/a') OR c.emp_suffix IS NULL THEN '' ELSE c.emp_suffix END) as emp_name,
								c.position_lvl as position_level,
								pl.level_des as position_level_des
							   FROM comp201 c
							   LEFT JOIN position_level pl ON c.position_lvl = pl.level_code
							   WHERE c.emp_code = ?";
					$empStmt = $db->prepare($empSql);
					$empStmt->execute(array($empCode));
					$empData = $empStmt->fetch(PDO::FETCH_ASSOC);
					
					$participants[] = array(
						'id' => $row['id'],
						'training_plan_details_id' => $row['training_plan_details_id'],
						'training_enrollment_div_id' => $row['training_enrollment_div_id'],
						'training_schedule_id' => $row['training_schedule_id'],
						'emp_code' => $empCode,
						'status' => $row['status'],
						'course_id' => $row['course_id'],
						'course_title' => $row['course_title'],
						'emp_name' => $empData ? $empData['emp_name'] : 'Unknown',
						'position_level' => $empData ? $empData['position_level'] : '',
						'position_level_des' => $empData ? $empData['position_level_des'] : '',
						'position' => $empData ? $empData['position_level_des'] : ''
					);
				}
			}
		}
		
		$enrollment['participants'] = $participants;
		
		echo json_encode($enrollment);
		
	} catch(PDOException $e) {
		echo json_encode(array('error' => true, 'message' => $e->getMessage()));
	}
	
	$db = null;
}

function getMyTrainingEnrollments(){
	$app = Slim::getInstance();
	$request = $app->request();
	$data = json_decode($request->getBody());
	
	$emp_code = isset($data->emp_code) ? $data->emp_code : '';
	$datas = array();
	
	try {
		$db = getConnection();
		
		// Check user's role (department head, division head, or section head)
		$isDepartmentHead = false;
		$isDivisionHead = false;
		$isSectionHead = false;
		$userDeptId = null;
		$userDivId = null;
		
		// Check if department head
		$deptHeadSql = "SELECT dept_id FROM department_head WHERE dept_head_id = ? OR dept_head_id_alt = ?";
		$stmt = $db->prepare($deptHeadSql);
		$stmt->execute(array($emp_code, $emp_code));
		$deptHead = $stmt->fetch(PDO::FETCH_ASSOC);
		if ($deptHead) {
			$isDepartmentHead = true;
			$userDeptId = $deptHead['dept_id'];
		}
		
		// Check if division head
		if (!$isDepartmentHead) {
			$divHeadSql = "SELECT div_id FROM division_head WHERE div_head_id = ?";
			$stmt = $db->prepare($divHeadSql);
			$stmt->execute(array($emp_code));
			$divHead = $stmt->fetch(PDO::FETCH_ASSOC);
			if ($divHead) {
				$isDivisionHead = true;
				$userDivId = $divHead['div_id'];
			}
		}
		
		// Check if section head
		if (!$isDepartmentHead && !$isDivisionHead) {
			$sectHeadSql = "SELECT sec_id FROM section_head WHERE sec_head_id = ?";
			$stmt = $db->prepare($sectHeadSql);
			$stmt->execute(array($emp_code));
			$sectHead = $stmt->fetch(PDO::FETCH_ASSOC);
			if ($sectHead) {
				$isSectionHead = true;
			}
		}
		
		// Build the WHERE clause based on role
		$whereClause = "";
		$params = array();
		
		if ($isDepartmentHead) {
			// Department head: Show all enrollments in their department
			$whereClause = "ted.dept_id = ?";
			$params[] = $userDeptId;
		} elseif ($isDivisionHead) {
			// Division head: Show all enrollments in their division
			$whereClause = "ted.div_id = ?";
			$params[] = $userDivId;
		} else {
			// Section head or regular user: Show only their own created enrollments
			$whereClause = "ted.created_by = CAST(? AS VARCHAR(255))";
			$params[] = $emp_code;
		}
		
		$sql = "SELECT 
					ted.id,
					ted.training_plan_id,
					ted.tp_year,
					ted.dept_id,
					ted.div_id,
					ted.sect_id,
					ted.created_by,
					CONVERT(varchar(23), ted.created_at, 126) as created_at,
					dh.dept_name,
					dl.Div_name,
					dl.di_name,
					sl.sect_name as section_name,
					RTRIM(c.emp_lname + ', ' + c.emp_fname + ' ' + CASE WHEN c.emp_suffix IN ('NA', 'na', 'N/A', 'n/a') OR c.emp_suffix IS NULL THEN '' ELSE c.emp_suffix END) as created_by_name
				FROM training_enrollment_div ted
				LEFT JOIN department_head dh ON ted.dept_id = dh.dept_id
				LEFT JOIN division_list dl ON ted.div_id = dl.id
				LEFT JOIN section_list sl ON ted.sect_id = sl.id
				LEFT JOIN comp201 c ON ted.created_by = c.emp_code
				WHERE " . $whereClause . "
				ORDER BY ted.created_at DESC";
		
		$stmt = $db->prepare($sql);
		$stmt->execute($params);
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
		
		// Check if a training_plan_div entry exists for this plan and division
		// UPDATED: December 1, 2025 - Only block if status is 'S' (Submitted) or 'D' (Draft)
		// Allow creating new plan if existing plan is approved or in approval workflow
		$sql = "SELECT tpd.*, 
				   c.emp_fname + ' ' + c.emp_lname + ' ' + ISNULL(c.emp_suffix, '') as created_by_name
				FROM training_plan_div tpd
				LEFT JOIN comp201 c ON tpd.created_by = c.emp_code
				WHERE CAST(tpd.training_plan_id AS VARCHAR) = ? 
				AND CAST(tpd.div_id AS VARCHAR) = ?
				AND tpd.status IN ('S', 'D')";
		
		$stmt = $db->prepare($sql);
		$stmt->execute(array($training_plan_id, $div_id));
		$existing = $stmt->fetch(PDO::FETCH_ASSOC);
		
		error_log("Query result: " . ($existing ? "Found existing plan with status " . $existing['status'] : "No existing draft/submitted plan"));
		
		if($existing) {
			// Map status codes to full names
			$statusMap = array(
				'D' => 'Draft',
				'S' => 'Submitted',
				'FR' => 'For Review',
				'R' => 'Reviewed',
				'FN' => 'For Noting',
				'FVP' => 'For VP Approval',
				'FAP' => 'For President Approval',
				'X' => 'Approved',
				'A' => 'Approved'
			);
			
			$existing['status_name'] = isset($statusMap[$existing['status']]) ? $statusMap[$existing['status']] : $existing['status'];
			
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
	// FIXED: November 13, 2025 - dept_approved_date should always be NULL on creation
	// It will only be set when the department head approves the plan (status = 'A')
	$dept_approved_date = 'NULL';
	
	// UPDATED: November 10, 2025 - Include dept_approver and dept_approved_date in INSERT
	// Insert training_plan_div
	$sql = "INSERT INTO training_plan_div 
			(training_plan_id, dept_id, div_id, created_by, submitted_by, dept_approver, status, submitted_at, dept_approved_date, created_at, updated_at)
			OUTPUT INSERTED.id
			VALUES (?, ?, ?, ?, ?, ?, ?, " . $submitted_at . ", " . $dept_approved_date . ", GETDATE(), GETDATE())";		$stmt = $db->prepare($sql);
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
		
		// Get dept_approver name to return in response
		$dept_approver_name = null;
		if($dept_approver){
			$db = getConnection();
			$approverSql = "SELECT LTRIM(RTRIM(emp_fname)) + ' ' + LTRIM(RTRIM(emp_lname)) AS approver_name 
							FROM comp201 
							WHERE emp_code = ?";
			$approverStmt = $db->prepare($approverSql);
			$approverStmt->execute(array($dept_approver));
			$approverRow = $approverStmt->fetch(PDO::FETCH_ASSOC);
			if($approverRow){
				$dept_approver_name = $approverRow['approver_name'];
			}
			$approverStmt->closeCursor();
		}
		
		$db = null;
		
		error_log("Training plan div created successfully with ID: $newId");
		echo json_encode(array('success' => true, 'id' => $newId, 'dept_approver_name' => $dept_approver_name));
		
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
		
		// Get dept_approver name to return in response
		$dept_approver_name = null;
		if($dept_approver){
			$approverSql = "SELECT LTRIM(RTRIM(emp_fname)) + ' ' + LTRIM(RTRIM(emp_lname)) AS approver_name 
							FROM comp201 
							WHERE emp_code = ?";
			$approverStmt = $db->prepare($approverSql);
			$approverStmt->execute(array($dept_approver));
			$approverRow = $approverStmt->fetch(PDO::FETCH_ASSOC);
			if($approverRow){
				$dept_approver_name = $approverRow['approver_name'];
			}
			$approverStmt->closeCursor();
		}
		
		$db = null;
		
		error_log("Update completed successfully");
		echo json_encode(array('success' => true, 'dept_approver_name' => $dept_approver_name));
		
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
 * Cancel training plan division submission (change status from Submitted back to Draft)
 * December 4, 2025
 */
function cancelTrainingPlanDivision(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$id = isset($data['id']) ? $data['id'] : '';
	
	try {
		$db = getConnection();
		
		// Check if status is Submitted (S)
		$checkSql = "SELECT status FROM training_plan_div WHERE id = ?";
		$checkStmt = $db->prepare($checkSql);
		$checkStmt->execute(array($id));
		$row = $checkStmt->fetch(PDO::FETCH_ASSOC);
		$checkStmt->closeCursor();
		
		if(!$row){
			echo json_encode(array('success' => false, 'message' => 'Training plan division not found'));
			return;
		}
		
		if($row['status'] != 'S' && $row['status'] != 'Submitted'){
			echo json_encode(array('success' => false, 'message' => 'Only Submitted entries can be cancelled'));
			return;
		}
		
		// Update status from S (Submitted) to D (Draft) and clear submitted_at and submitted_by
		$sql = "UPDATE training_plan_div SET status = 'D', submitted_at = NULL, submitted_by = NULL WHERE id = ?";
		$stmt = $db->prepare($sql);
		$stmt->execute(array($id));
		
		$db = null;
		
		echo json_encode(array('success' => true, 'message' => 'Training plan submission cancelled successfully'));
		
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

// ADDED: December 1, 2025 - Check for duplicate participants
// Validates if employees are already participants in a specific course
// UPDATED: December 1, 2025 - Check training_plan_participants table first
function checkDuplicateParticipants(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$training_plan_details_id = isset($data['training_plan_details_id']) ? $data['training_plan_details_id'] : '';
	$training_plan_div_id = isset($data['training_plan_div_id']) ? $data['training_plan_div_id'] : '';
	$emp_codes = isset($data['emp_codes']) ? $data['emp_codes'] : array();
	
	// FIXED: December 1, 2025 - Use !== '' instead of empty() because 0 is valid for training_plan_div_id
	if($training_plan_details_id === '' || $training_plan_div_id === '' || empty($emp_codes)){
		echo json_encode(array('success' => false, 'message' => 'Missing required parameters'));
		return;
	}
	
	try {
		$db = getConnection();
		
		// UPDATED: December 1, 2025 - Return detailed information about duplicates
		// Check if employee already exists in training_plan_participants 
		// and return details about the training_plan_div where they were found
		
		$duplicates = array();
		
		foreach($emp_codes as $emp_code){
			// Check training_plan_participants for this training_plan_details_id
			$sql = "SELECT tpp.id, tpp.training_plan_div_id, tpp.plan_participants,
					       tpd.status, tpd.created_by, tpd.submitted_by,
					       e.emp_fname, e.emp_lname
					FROM training_plan_participants tpp
					INNER JOIN training_plan_div tpd ON tpp.training_plan_div_id = tpd.id
					LEFT JOIN comp201 e ON tpd.created_by = e.emp_code
					WHERE tpp.training_plan_details_id = ? 
					AND tpp.plan_participants LIKE ?";
			
			$stmt = $db->prepare($sql);
			$stmt->execute(array($training_plan_details_id, '%' . $emp_code . '%'));
			$result = $stmt->fetch(PDO::FETCH_ASSOC);
			$stmt->closeCursor();
			
			if($result){
				// Check if emp_code is actually in the CSV list (not just substring match)
				$participants = array_filter(array_map('trim', explode(',', $result['plan_participants'])));
				if(in_array($emp_code, $participants)){
					// Map status codes to full names
					$statusMap = array(
						'D' => 'Draft',
						'S' => 'Submitted',
						'FR' => 'For Review',
						'R' => 'Reviewed',
						'FN' => 'For Noting',
						'FVP' => 'For VP Approval',
						'FAP' => 'For President Approval',
						'X' => 'Approved',
						'A' => 'Approved'
					);
					
					$statusName = isset($statusMap[$result['status']]) ? $statusMap[$result['status']] : $result['status'];
					$createdByName = trim($result['emp_fname'] . ' ' . $result['emp_lname']);
					
					$duplicates[] = array(
						'emp_code' => $emp_code,
						'training_plan_div_id' => $result['training_plan_div_id'],
						'status' => $result['status'],
						'status_name' => $statusName,
						'created_by' => $result['created_by'],
						'created_by_name' => $createdByName,
						'submitted_by' => $result['submitted_by']
					);
				}
			}
		}
		
		echo json_encode(array(
			'success' => true,
			'existing_participants' => $duplicates
		));
		
		$db = null;
	} catch(Exception $e) {
		echo json_encode(array('success' => false, 'message' => 'Error: ' . $e->getMessage()));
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
 * Excludes D (Disapproved) and FP (For Planning) status
 * Returns plans that need approval action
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
					(tp.status = 'FR' AND tp.noted_by = ?)
					OR (tp.status = 'FVP' AND tp.vp_approver = ?)
					OR (tp.status = 'FAP' AND (
						(tp.aspac_approver = ? AND tp.aspac_approved_date IS NULL)
						OR (tp.alkhemy_approver = ? AND tp.alkhemy_approved_date IS NULL)
						OR (tp.superhawk_approver = ? AND tp.superhawk_approved_date IS NULL)
					))
				)
				ORDER BY tp.created_at DESC";
		
		$stmt = $db->prepare($sql);
		$stmt->execute(array($currentUserId, $currentUserId, $currentUserId, $currentUserId, $currentUserId));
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
					CONVERT(varchar(23), tpd.dept_approved_date, 126) as dept_approved_date,
					CONVERT(varchar(23), tpd.submitted_at, 126) as submitted_at,
					CONVERT(varchar(23), tpd.created_at, 126) as created_at,
					CONVERT(varchar(23), tpd.updated_at, 126) as updated_at,
					tp.tp_year as training_year,
					div.di_name as div_name,
					dh.dept_name,
					RTRIM(submitted_by_emp.emp_lname + ', ' + submitted_by_emp.emp_fname + ' ' + CASE WHEN submitted_by_emp.emp_suffix IN ('NA', 'na', 'N/A', 'n/a') OR submitted_by_emp.emp_suffix IS NULL THEN '' ELSE submitted_by_emp.emp_suffix END) as div_head_name,
					RTRIM(dept_approver_emp.emp_lname + ', ' + dept_approver_emp.emp_fname + ' ' + CASE WHEN dept_approver_emp.emp_suffix IN ('NA', 'na', 'N/A', 'n/a') OR dept_approver_emp.emp_suffix IS NULL THEN '' ELSE dept_approver_emp.emp_suffix END) as dept_approver_name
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
		case 'FR': // For Review -> FVP (For VP Approval)
			// Verify user is the noter (noted_by)
			$stmt = $db->prepare("SELECT noted_by FROM training_plan WHERE id = ?");
			$stmt->execute(array($planId));
			$reviewData = $stmt->fetch(PDO::FETCH_ASSOC);
			$stmt->closeCursor();
			
			if ($currentUser !== $reviewData['noted_by']) {
				throw new Exception('You are not authorized to review this plan.');
			}
			
			$nextStatus = 'FVP';
			// Only update status and reviewed_date, don't change reviewed_by
			$stmt = $db->prepare("UPDATE training_plan 
				SET status = ?, reviewed_date = ?, updated_at = ?
				WHERE id = ?");
			$stmt->execute(array($nextStatus, $currentDateTime, $currentDateTime, $planId));
			break;
			
		case 'FP': // For Planning -> For Review (FR) - handled by frontend savePlan('FR')
			$nextStatus = 'FR';
			$stmt = $db->prepare("UPDATE training_plan 
				SET status = ?, updated_at = ?
				WHERE id = ?");
			$stmt->execute(array($nextStatus, $currentDateTime, $planId));
			$message = 'Master Training Plan submitted for review successfully!';
			break;
			
		case 'VPA': // VP Approval -> For All Approvers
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
			$message = 'Master Training Plan approved by VP successfully!';
			break;			case 'FN': // For Notation -> For VP Approval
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

				// Check which approver roles the current user has and build update fields
				$updateFields = array();
				$isApprover = false;
				$alreadyApproved = true;
				
				// Check ASPAC approver
				if ($currentUser === $planData['aspac_approver']) {
					$isApprover = true;
					if (!$planData['aspac_approved_date']) {
						$updateFields[] = 'aspac_approved_date';
						$alreadyApproved = false;
					}
				}
				
				// Check Alkhemy approver
				if ($currentUser === $planData['alkhemy_approver']) {
					$isApprover = true;
					if (!$planData['alkhemy_approved_date']) {
						$updateFields[] = 'alkhemy_approved_date';
						$alreadyApproved = false;
					}
				}
				
				// Check Superhawk approver
				if ($currentUser === $planData['superhawk_approver']) {
					$isApprover = true;
					if (!$planData['superhawk_approved_date']) {
						$updateFields[] = 'superhawk_approved_date';
						$alreadyApproved = false;
					}
				}
				
				// Validation
				if (!$isApprover) {
					throw new Exception('You are not authorized to approve this plan. Only designated company approvers can approve.');
				}
				
				if ($alreadyApproved) {
					throw new Exception('You have already approved this training plan for all your assigned roles.');
				}
				
				// Build dynamic SQL to update all roles for this user at once
				$setClause = implode(' = ?, ', $updateFields) . ' = ?';
				$params = array_fill(0, count($updateFields), $currentDateTime);
				$params[] = $currentDateTime; // updated_at
				$params[] = $planId; // WHERE id
				
				$stmt = $db->prepare("UPDATE training_plan 
					SET {$setClause}, updated_at = ?
					WHERE id = ?");
				$stmt->execute($params);
				$stmt->closeCursor();
				
				// Check if all approvers have approved
				$stmt = $db->prepare("SELECT aspac_approved_date, alkhemy_approved_date, superhawk_approved_date 
					FROM training_plan WHERE id = ?");
				$stmt->execute(array($planId));
				$row = $stmt->fetch(PDO::FETCH_ASSOC);
				$stmt->closeCursor();
				
				// Build approval message based on how many roles were approved
				$roleCount = count($updateFields);
				$roleMessage = $roleCount > 1 
					? "Your approval has been recorded for all {$roleCount} of your assigned company roles."
					: "Your approval has been recorded.";
				
				if($row['aspac_approved_date'] && $row['alkhemy_approved_date'] && $row['superhawk_approved_date']) {
					// All approved - mark as completed
					$stmt = $db->prepare("UPDATE training_plan 
						SET status = 'X', completed_date = ?, updated_at = ?
						WHERE id = ?");
					$stmt->execute(array($currentDateTime, $currentDateTime, $planId));
					
					echo json_encode(array(
						'status' => 'success',
						'message' => 'Training plan fully approved! All company approvers have signed off.',
						'finalStatus' => 'X',
						'allApproved' => true
					));
					return;
				}
				
				// Not all approved yet
				echo json_encode(array(
					'status' => 'success',
					'message' => $roleMessage . ' Waiting for other approvers.',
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
 * Revert Training Plan (formerly Reject)
 * Sets status back to FP (For Planning) with revert details
 */
function rejectTrainingPlan(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$planId = $data['planId'];
	$reason = isset($data['reason']) ? $data['reason'] : 'Reverted';
	$currentUser = isset($data['currentUser']) ? $data['currentUser'] : null;
	
	try {
		$db = getConnection();
		$currentDateTime = date('Y-m-d H:i:s');
		
		// Update status to FP (For Planning) and save revert details
		$sql = "UPDATE training_plan 
				SET status = 'FP',
					reverted_by = ?,
					reverted_date = ?,
					reverted_reason = ?,
					reviewed_date = NULL,
					noted_date = NULL,
					updated_at = ?
				WHERE id = ?";
		
		$stmt = $db->prepare($sql);
		$stmt->execute(array($currentUser, $currentDateTime, $reason, $currentDateTime, $planId));
		
		$db = null;
		
		// TODO: Send notification to plan creator
		
		echo json_encode(array(
			'status' => 'success',
			'message' => 'Training plan reverted to For Planning status successfully'
		));
		
	} catch(PDOException $e) {
		echo json_encode(array(
			'status' => 'error',
			'message' => 'Error reverting training plan: ' . $e->getMessage()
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

/**
 * Get Signup Details by Department and Division
 * Shows who signed up for a specific training course detail
 */
function getSignupDetails(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$training_plan_id = $data['training_plan_id'];
	$training_course_id = $data['training_course_id'];
	
	try {
		$db = getConnection();
		
		// Get all divisions that signed up for this training course in this master plan
		$sql = "SELECT 
					tpdiv.id as div_plan_id,
					tpdiv.dept_id,
					tpdiv.div_id,
					tpdiv.status as div_status,
					dept.d_name as dept_name,
					div.di_name as div_name,
					tpp.training_plan_details_id,
					tpp.plan_participants,
					tpd.training_course_id
				FROM training_plan_div tpdiv
				INNER JOIN training_plan_participants tpp ON tpdiv.id = tpp.training_plan_div_id
				INNER JOIN training_plan_details tpd ON tpp.training_plan_details_id = tpd.id
				LEFT JOIN department_list dept ON tpdiv.dept_id = dept.id
				LEFT JOIN division_list div ON tpdiv.div_id = div.id
				WHERE tpdiv.training_plan_id = ?
				AND tpd.training_course_id = ?
				AND tpdiv.status = 'A'
				AND tpp.plan_participants IS NOT NULL
				AND tpp.plan_participants != ''
				ORDER BY dept.d_name, div.di_name";
		
		$stmt = $db->prepare($sql);
		$stmt->execute(array($training_plan_id, $training_course_id));
		$results = $stmt->fetchAll(PDO::FETCH_ASSOC);
		
		// Process results to count participants and organize by dept/div
		$signups = array();
		foreach($results as $row){
			$participants = $row['plan_participants'];
			$participantArray = array_filter(array_map('trim', explode(',', $participants)));
			$count = count($participantArray);
			
			// Get employee names from comp201
			$participantDetails = array();
			foreach($participantArray as $empCode){
				if(!empty($empCode)){
					$empSql = "SELECT emp_code, 
								RTRIM(emp_lname + ', ' + emp_fname + ' ' + CASE WHEN emp_suffix IN ('NA', 'na', 'N/A', 'n/a') OR emp_suffix IS NULL THEN '' ELSE emp_suffix END) as emp_name
								FROM comp201
								WHERE emp_code = ?";
					$empStmt = $db->prepare($empSql);
					$empStmt->execute(array($empCode));
					$empData = $empStmt->fetch(PDO::FETCH_ASSOC);
					$empStmt->closeCursor();
					
					if($empData){
						$participantDetails[] = array(
							'emp_code' => $empData['emp_code'],
							'emp_name' => trim($empData['emp_name'])
						);
					} else {
						// Employee not found, add placeholder
						$participantDetails[] = array(
							'emp_code' => $empCode,
							'emp_name' => 'Unknown Employee'
						);
					}
				}
			}
			
			// Better handling of NULL/empty division names
			$deptName = $row['dept_name'];
			$divName = $row['div_name'];
			
			// If division name is empty/null but we have a div_id, show the ID
			if (empty($divName) && !empty($row['div_id'])) {
				$divName = 'Division ID: ' . $row['div_id'];
			} else if (empty($divName)) {
				$divName = 'No Division Assigned';
			}
			
			// Same for department
			if (empty($deptName) && !empty($row['dept_id'])) {
				$deptName = 'Department ID: ' . $row['dept_id'];
			} else if (empty($deptName)) {
				$deptName = 'No Department Assigned';
			}
			
			$signups[] = array(
				'dept_id' => $row['dept_id'],
				'dept_name' => $deptName,
				'div_id' => $row['div_id'],
				'div_name' => $divName,
				'participant_count' => $count,
				'participants' => $participantDetails,
				'status' => $row['div_status']
			);
		}
		
		$db = null;
		
		echo json_encode(array(
			'status' => 'success',
			'signups' => $signups
		));
		
	} catch(PDOException $e) {
		echo json_encode(array(
			'status' => 'error',
			'message' => 'Database error: ' . $e->getMessage()
		));
	}
}

/**
 * Get Enrolled Participants for a Specific Schedule
 * Returns list of participants enrolled in a specific training schedule
 */
function getEnrolledParticipants(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$training_plan_id = $data['training_plan_id'];
	$training_plan_details_id = $data['training_plan_details_id'];
	$training_schedule_id = $data['training_schedule_id'];
	
	try {
		$db = getConnection();
		
		// Get all enrolled participants for this specific schedule
		$sql = "SELECT 
					tep.participants,
					ted.dept_id,
					ted.div_id,
					dept.d_name as dept_name,
					div.di_name as div_name
				FROM training_enrollment_participants tep
				LEFT JOIN training_enrollment_div ted ON tep.training_enrollment_div_id = ted.id
				LEFT JOIN department_list dept ON ted.dept_id = dept.id
				LEFT JOIN division_list div ON ted.div_id = div.id
				WHERE tep.training_plan_id = ?
				AND tep.training_plan_details_id = ?
				AND tep.training_schedule_id = ?
				AND tep.participants IS NOT NULL
				AND tep.participants != ''";
		
		$stmt = $db->prepare($sql);
		$stmt->execute(array($training_plan_id, $training_plan_details_id, $training_schedule_id));
		$results = $stmt->fetchAll(PDO::FETCH_ASSOC);
		
		// Process results to get participant details
		$participants = array();
		foreach($results as $row){
			$participantCodes = array_filter(array_map('trim', explode(',', $row['participants'])));
			
			// Get employee details for each participant
			foreach($participantCodes as $empCode){
				if(!empty($empCode)){
					$empSql = "SELECT 
								emp_code, 
								RTRIM(emp_lname + ', ' + emp_fname + ' ' + CASE WHEN emp_suffix IN ('NA', 'na', 'N/A', 'n/a') OR emp_suffix IS NULL THEN '' ELSE emp_suffix END) as emp_name
							   FROM comp201
							   WHERE emp_code = ?";
					$empStmt = $db->prepare($empSql);
					$empStmt->execute(array($empCode));
					$empData = $empStmt->fetch(PDO::FETCH_ASSOC);
					$empStmt->closeCursor();
					
					if($empData){
						$participants[] = array(
							'emp_code' => $empData['emp_code'],
							'emp_name' => trim($empData['emp_name']),
							'dept_name' => !empty($row['dept_name']) ? $row['dept_name'] : 'N/A',
							'div_name' => !empty($row['div_name']) ? $row['div_name'] : 'N/A'
						);
					}
				}
			}
		}
		
		$db = null;
		
		echo json_encode(array(
			'status' => 'success',
			'participants' => $participants
		));
		
	} catch(PDOException $e) {
		echo json_encode(array(
			'status' => 'error',
			'message' => 'Database error: ' . $e->getMessage()
		));
	}
}

// Get participants for a specific training plan detail - 251126
function getTrainingPlanParticipants(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	
	$detailId = $app->request()->get('detailId');
	
	try {
		$db = getConnection();
		
		// Get the plan_participants CSV from training_plan_participants table
		$sql = "SELECT tpp.plan_participants, tpp.actual_participants, tpd.created_at
				FROM training_plan_participants tpp
				LEFT JOIN training_plan_div tpd ON tpp.training_plan_div_id = tpd.id
				WHERE tpp.training_plan_details_id = ?";
		
		$stmt = $db->prepare($sql);
		$stmt->execute(array($detailId));
		$result = $stmt->fetch(PDO::FETCH_ASSOC);
		$stmt->closeCursor();
		
		$participants = array();
		
		if ($result && !empty($result['plan_participants'])) {
			// Split the CSV of employee codes
			$empCodes = explode(',', $result['plan_participants']);
			
			foreach ($empCodes as $empCode) {
				$empCode = trim($empCode);
				if (!empty($empCode)) {
					// Get employee details from comp201
					$empSql = "SELECT 
								c.emp_code,
								LTRIM(RTRIM(c.emp_fname)) + ' ' + LTRIM(RTRIM(c.emp_lname)) + ' ' + ISNULL(LTRIM(RTRIM(c.emp_suffix)), '') as emp_name,
								dl.Div_name as division
							FROM comp201 c
							LEFT JOIN employee_record er ON c.emp_code = er.emp_code
							LEFT JOIN division_list dl ON er.div_code = dl.id
							WHERE c.emp_code = ?";
					
					$empStmt = $db->prepare($empSql);
					$empStmt->execute(array($empCode));
					$empData = $empStmt->fetch(PDO::FETCH_ASSOC);
					$empStmt->closeCursor();
					
					if ($empData) {
						$participants[] = array(
							'emp_code' => $empData['emp_code'],
							'emp_name' => $empData['emp_name'],
							'division' => !empty($empData['division']) ? $empData['division'] : 'N/A',
							'date_enrolled' => $result['created_at'] ? date('Y-m-d H:i:s', strtotime($result['created_at'])) : 'N/A'
						);
					}
				}
			}
		}
		
		$db = null;
		
		echo json_encode(array(
			'status' => 'success',
			'participants' => $participants
		));
		
	} catch(PDOException $e) {
		echo json_encode(array(
			'status' => 'error',
			'message' => 'Database error: ' . $e->getMessage()
		));
	}
}

// ADDED: November 27, 2025 - Get all employees by division ID (for training requests - no filtering)
// ADDED: November 27, 2025 - Save training plan requests
function saveTrainingPlanRequests(){
	$data = json_decode(file_get_contents("php://input"), true);
	
	$training_plan_id = isset($data['training_plan_id']) ? $data['training_plan_id'] : null;
	$training_plan_div_id = isset($data['training_plan_div_id']) ? $data['training_plan_div_id'] : null;
	$requests = isset($data['requests']) ? $data['requests'] : array();
	
	if (empty($training_plan_id) || empty($training_plan_div_id)) {
		echo json_encode(array('success' => false, 'error' => 'training_plan_id and training_plan_div_id are required'));
		return;
	}
	
	try {
		$db = getConnection();
		$db->beginTransaction();
		
		// Delete existing requests for this plan_div_id
		$sqlDelete = "DELETE FROM training_plan_request WHERE training_plan_div_id = ?";
		$stmtDelete = $db->prepare($sqlDelete);
		$stmtDelete->execute(array($training_plan_div_id));
		
		// Insert new requests
		if (!empty($requests)) {
			$sqlInsert = "INSERT INTO training_plan_request 
						(name, description, class_hours, cost_per_hour, cost_per_pax, participants, training_plan_id, training_plan_div_id) 
						VALUES (?, ?, ?, ?, ?, ?, ?, ?)";
			$stmtInsert = $db->prepare($sqlInsert);
			
			foreach ($requests as $request) {
				$name = isset($request['name']) ? $request['name'] : '';
				$description = isset($request['description']) ? $request['description'] : '';
				$class_hours = isset($request['class_hours']) ? $request['class_hours'] : 0;
				$cost_per_hour = isset($request['cost_per_hour']) ? $request['cost_per_hour'] : 0;
				$cost_per_pax = isset($request['cost_per_pax']) ? $request['cost_per_pax'] : 0;
				// Participants is already a comma-separated string like "05-083,12-081,A24021"
				$participants = isset($request['participants']) ? $request['participants'] : '';
				
				$stmtInsert->execute(array(
					$name,
					$description,
					$class_hours,
					$cost_per_hour,
					$cost_per_pax,
					$participants,
					$training_plan_id,
					$training_plan_div_id
				));
			}
		}
		
		$db->commit();
		$db = null;
		
		echo json_encode(array('success' => true, 'message' => 'Training requests saved successfully'));
		
	} catch(PDOException $e) {
		if(isset($db)){
			$db->rollBack();
		}
		echo json_encode(array('success' => false, 'error' => $e->getMessage()));
	}
}

// ADDED: November 27, 2025 - Get training requests for a training plan division
function getTrainingPlanRequests(){
	$data = json_decode(file_get_contents("php://input"), true);
	
	$training_plan_div_id = isset($data['training_plan_div_id']) ? $data['training_plan_div_id'] : null;
	
	if (empty($training_plan_div_id)) {
		echo json_encode(array('success' => false, 'error' => 'training_plan_div_id is required'));
		return;
	}
	
	try {
		$db = getConnection();
		
		$sql = "SELECT id, name, description, class_hours, cost_per_hour, cost_per_pax, participants, training_plan_id, training_plan_div_id 
				FROM training_plan_request 
				WHERE training_plan_div_id = ?";
		$stmt = $db->prepare($sql);
		$stmt->execute(array($training_plan_div_id));
		$requests = $stmt->fetchAll(PDO::FETCH_ASSOC);
		
		// Process each request to get employee names for participants
		foreach($requests as &$request) {
			if (!empty($request['participants'])) {
				$participantCodes = array_filter(array_map('trim', explode(',', $request['participants'])));
				$participantDetails = array();
				
				foreach($participantCodes as $empCode) {
					if (!empty($empCode)) {
						$empSql = "SELECT emp_code, 
									RTRIM(emp_lname + ', ' + emp_fname + ' ' + CASE WHEN emp_suffix IN ('NA', 'na', 'N/A', 'n/a') OR emp_suffix IS NULL THEN '' ELSE emp_suffix END) as emp_name
									FROM comp201
									WHERE emp_code = ?";
						$empStmt = $db->prepare($empSql);
						$empStmt->execute(array($empCode));
						$empData = $empStmt->fetch(PDO::FETCH_ASSOC);
						$empStmt->closeCursor();
						
						if ($empData) {
							$participantDetails[] = array(
								'emp_code' => $empData['emp_code'],
								'emp_name' => trim($empData['emp_name'])
							);
						} else {
							$participantDetails[] = array(
								'emp_code' => $empCode,
								'emp_name' => $empCode
							);
						}
					}
				}
				
				// Store as array of objects with emp_code and emp_name
				$request['participants_with_names'] = $participantDetails;
			} else {
				$request['participants_with_names'] = array();
			}
		}
		
		$db = null;
		
		echo json_encode(array('success' => true, 'requests' => $requests));
		
	} catch(PDOException $e) {
		echo json_encode(array('success' => false, 'error' => $e->getMessage()));
	}
}

// ADDED: November 27, 2025 - Get all training requests for a master training plan (across all divisions)
function getMasterTrainingPlanRequests(){
	$data = json_decode(file_get_contents("php://input"), true);
	
	$training_plan_id = isset($data['training_plan_id']) ? $data['training_plan_id'] : null;
	
	if (empty($training_plan_id)) {
		echo json_encode(array('success' => false, 'error' => 'training_plan_id is required'));
		return;
	}
	
	try {
		$db = getConnection();
		
		$sql = "SELECT 
					r.id, 
					r.name, 
					r.description, 
					r.class_hours, 
					r.cost_per_hour, 
					r.cost_per_pax, 
					r.participants, 
					r.training_plan_id, 
					r.training_plan_div_id,
					div.di_name as division_name,
					dept.d_name as department_name
				FROM training_plan_request r
				LEFT JOIN training_plan_div tpd ON r.training_plan_div_id = tpd.id
				LEFT JOIN division_list div ON tpd.div_id = div.id
				LEFT JOIN department_list dept ON tpd.dept_id = dept.id
				WHERE r.training_plan_id = ?
					AND tpd.status = 'A'
				ORDER BY div.di_name, dept.d_name, r.name";
		$stmt = $db->prepare($sql);
		$stmt->execute(array($training_plan_id));
		$requests = $stmt->fetchAll(PDO::FETCH_ASSOC);
		
		// Process each request to get employee names for participants
		foreach($requests as &$request) {
			if (!empty($request['participants'])) {
				$participantCodes = array_filter(array_map('trim', explode(',', $request['participants'])));
				$participantDetails = array();
				
				foreach($participantCodes as $empCode) {
					if (!empty($empCode)) {
						$empSql = "SELECT emp_code, 
									RTRIM(emp_lname + ', ' + emp_fname + ' ' + CASE WHEN emp_suffix IN ('NA', 'na', 'N/A', 'n/a') OR emp_suffix IS NULL THEN '' ELSE emp_suffix END) as emp_name
									FROM comp201
									WHERE emp_code = ?";
						$empStmt = $db->prepare($empSql);
						$empStmt->execute(array($empCode));
						$empData = $empStmt->fetch(PDO::FETCH_ASSOC);
						$empStmt->closeCursor();
						
						if ($empData) {
							$participantDetails[] = $empData['emp_code'] . ' - ' . trim($empData['emp_name']);
						} else {
							$participantDetails[] = $empCode;
						}
					}
				}
				
				// Store as comma-separated string with names
				$request['participants_display'] = implode(', ', $participantDetails);
			} else {
				$request['participants_display'] = '';
			}
		}
		
		$db = null;
		
		echo json_encode(array('success' => true, 'requests' => $requests));
		
	} catch(PDOException $e) {
		echo json_encode(array('success' => false, 'error' => $e->getMessage()));
	}
}

// UPDATED: November 27, 2025 - Support hierarchical filtering: section > division > department
// UPDATED: November 27, 2025 - Use current user's emp_code to get their section/div/dept
function getAllEmployeesByDivisionId(){
	$data = json_decode(file_get_contents("php://input"), true);
	$emp_code = isset($data['emp_code']) ? $data['emp_code'] : null;
	$datas = array();
	
	try {
		$db = getConnection();
		
		// Get current user's dept_code, div_code, sect_code from employee_record
		$userSql = "SELECT dept_code, div_code, sect_code FROM employee_record WHERE emp_code = ?";
		$userStmt = $db->prepare($userSql);
		$userStmt->execute(array($emp_code));
		$userData = $userStmt->fetch(PDO::FETCH_ASSOC);
		
		if (!$userData) {
			$db = null;
			echo json_encode(array('error' => 'User not found'));
			return;
		}
		
		$userDeptCode = $userData['dept_code'];
		$userDivCode = $userData['div_code'];
		$userSectCode = $userData['sect_code'];
		
		// Build query based on hierarchical filtering
		$sql = "SELECT 
					c.emp_code, 
					c.emp_fname, 
					c.emp_lname,
					c.emp_suffix,
					c.position_lvl as position_level,
					er.div_code,
					er.div_des,
					er.dept_code,
					er.dept_des,
					er.sect_code,
					er.sect_des
				FROM comp201 c
				INNER JOIN employee_record er ON c.emp_code = er.emp_code
				INNER JOIN Employee_list el ON c.emp_code = el.emp_code
				WHERE el.emp_status = 'ACT'";
		
		$params = array();
		
		// Priority 1: Filter by section (most specific) - if user has sect_code
		if (!empty($userSectCode)) {
			$sql .= " AND er.sect_code = ?";
			$params[] = $userSectCode;
		}
		// Priority 2: Filter by division (if no section)
		else if (!empty($userDivCode)) {
			$sql .= " AND er.div_code = ?";
			$params[] = $userDivCode;
		}
		// Priority 3: Filter by department (if no section and no division)
		else if (!empty($userDeptCode)) {
			$sql .= " AND er.dept_code = ?";
			$params[] = $userDeptCode;
		}
		
		$sql .= " ORDER BY c.emp_lname, c.emp_fname";
		
		$stmt = $db->prepare($sql);
		$stmt->execute($params);
		
		while($row = $stmt->fetch(PDO::FETCH_ASSOC)){
			$datas[] = $row;
		}
		
		$db = null;
		
	} catch(PDOException $e) {
		$datas = array('error' => $e->getMessage());
	}
	
	echo json_encode(utf8ize($datas));
}

// Get participants for enrollment (by course and training plan division)
// CREATED: December 18, 2025
function getEnrollmentParticipants(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$request = $app->request();
	$data = json_decode($request->getBody());
	
	$training_plan_id = isset($data->training_plan_id) ? $data->training_plan_id : '';
	$course_id = isset($data->course_id) ? $data->course_id : '';
	$div_id = isset($data->div_id) ? $data->div_id : '';
	$section_id = isset($data->section_id) ? $data->section_id : null;
	
	$datas = array();
	
	try {
		$db = getConnection();
		
		// Get the training_plan_div_id first
		$divSql = "SELECT id FROM training_plan_div WHERE training_plan_id = ? AND div_id = ?";
		$divStmt = $db->prepare($divSql);
		$divStmt->execute(array($training_plan_id, $div_id));
		$divRow = $divStmt->fetch(PDO::FETCH_ASSOC);
		$divStmt->closeCursor();
		
		if(!$divRow){
			echo json_encode(array('error' => 'Training plan division not found'));
			return;
		}
		
		$training_plan_div_id = $divRow['id'];
		
		// Get the training_plan_details_id
		$detailsSql = "SELECT id FROM training_plan_details 
						WHERE training_plan_id = ? AND training_course_id = ?";
		$detailsStmt = $db->prepare($detailsSql);
		$detailsStmt->execute(array($training_plan_id, $course_id));
		$detailsRow = $detailsStmt->fetch(PDO::FETCH_ASSOC);
		$detailsStmt->closeCursor();
		
		if(!$detailsRow){
			echo json_encode(array('error' => 'Course not found in training plan'));
			return;
		}
		
		$training_plan_details_id = $detailsRow['id'];
		
		// Get participants from training_plan_participants
		$sql = "SELECT plan_participants 
				FROM training_plan_participants 
				WHERE training_plan_div_id = ? 
				AND training_plan_details_id = ?";
		
		$stmt = $db->prepare($sql);
		$stmt->execute(array($training_plan_div_id, $training_plan_details_id));
		$row = $stmt->fetch(PDO::FETCH_ASSOC);
		$stmt->closeCursor();
		
		if($row && !empty($row['plan_participants'])){
			$empCodes = explode(',', $row['plan_participants']);
			
			// Get employee details for each emp_code
			foreach($empCodes as $empCode){
				$empCode = trim($empCode);
				if(!empty($empCode)){
					$empSql = "SELECT 
								c.emp_code, 
								LTRIM(RTRIM(c.emp_fname)) + ' ' + LTRIM(RTRIM(c.emp_lname)) + ' ' + ISNULL(LTRIM(RTRIM(c.emp_suffix)), '') as emp_name, 
								c.emp_position as position,
								c.position_lvl as position_level,
								pl.level_des as position_level_des,
								er.sect_code
								FROM comp201 c
								LEFT JOIN position_level pl ON c.position_lvl = pl.level_code
								LEFT JOIN employee_record er ON c.emp_code = er.emp_code
								WHERE c.emp_code = ?";
					
					// Add section filter if section_id provided
					if($section_id !== null) {
						$empSql .= " AND er.sect_code = ?";
					}
					
					$empStmt = $db->prepare($empSql);
					if($section_id !== null) {
						$empStmt->execute(array($empCode, $section_id));
					} else {
						$empStmt->execute(array($empCode));
					}
					$empData = $empStmt->fetch(PDO::FETCH_ASSOC);
					$empStmt->closeCursor();
					
					if($empData){
						$datas[] = $empData;
					}
				}
			}
		}
		
		$db = null;
		
	} catch(PDOException $e) {
		$datas = array('error' => $e->getMessage());
	}
	
	echo json_encode(utf8ize($datas));
}

// ADDED: December 19, 2025 - Save Training Enrollment Participants
// ADDED: December 23, 2025 - Check if enrollment div already exists
function checkExistingEnrollmentDiv(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$training_plan_id = isset($data['training_plan_id']) ? strval($data['training_plan_id']) : '';
	$div_id = isset($data['div_id']) ? strval($data['div_id']) : '';
	$tp_year = isset($data['tp_year']) ? strval($data['tp_year']) : '';
	
	error_log("Checking existing enrollment - Plan ID: $training_plan_id, Div ID: $div_id, Year: $tp_year");
	
	try {
		$db = getConnection();
		
		// Check if a training_enrollment_div entry exists for this plan, year, and division
		$sql = "SELECT ted.*, 
				   c.emp_fname + ' ' + c.emp_lname + ' ' + ISNULL(c.emp_suffix, '') as created_by_name
				FROM training_enrollment_div ted
				LEFT JOIN comp201 c ON ted.created_by = c.emp_code
				WHERE CAST(ted.training_plan_id AS VARCHAR) = ? 
				AND CAST(ted.div_id AS VARCHAR) = ?
				AND ted.tp_year = ?";
		
		$stmt = $db->prepare($sql);
		$stmt->execute(array($training_plan_id, $div_id, $tp_year));
		$existing = $stmt->fetch(PDO::FETCH_ASSOC);
		
		error_log("Query result: " . ($existing ? "Found existing enrollment" : "No existing enrollment"));
		
		if($existing) {
			echo json_encode(array(
				'exists' => true,
				'enrollment' => $existing
			));
		} else {
			echo json_encode(array(
				'exists' => false
			));
		}
		
	} catch(PDOException $e) {
		echo json_encode(array('error' => true, 'message' => $e->getMessage()));
	}
	
	$db = null;
}

function saveEnrollmentParticipants(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	
	$request = json_decode($app->request()->getBody());
	
	$training_plan_id = isset($request->training_plan_id) ? $request->training_plan_id : null;
	$tp_year = isset($request->tp_year) ? $request->tp_year : null;
	$dept_id = isset($request->dept_id) ? $request->dept_id : null;
	$div_id = isset($request->div_id) ? $request->div_id : null;
	$course_id = isset($request->course_id) ? $request->course_id : null;
	$schedule_index = isset($request->schedule_index) ? $request->schedule_index : null;
	$participants = isset($request->participants) ? $request->participants : array();
	$created_by = isset($request->created_by) ? $request->created_by : null;
	
	$result = array();
	
	try {
		$db = getConnection();
		$db->beginTransaction();
		
		// First, get the training_plan_details record and extract schedule ID
		$detailSql = "SELECT id, schedules FROM training_plan_details 
					  WHERE training_plan_id = :training_plan_id 
					  AND training_course_id = :course_id";
		$detailStmt = $db->prepare($detailSql);
		$detailStmt->bindParam(':training_plan_id', $training_plan_id);
		$detailStmt->bindParam(':course_id', $course_id);
		$detailStmt->execute();
		$detail = $detailStmt->fetch(PDO::FETCH_ASSOC);
		
		if(!$detail){
			$result = array('error' => true, 'message' => 'Training plan detail not found');
			echo json_encode($result);
			return;
		}
		
		$training_plan_details_id = $detail['id'];
		
		// Parse schedules JSON to get the actual schedule ID
		// Clean null bytes and other invisible characters that might corrupt JSON
		$schedulesJson = str_replace("\0", "", $detail['schedules']);
		$schedules = json_decode($schedulesJson, true);
		$training_schedule_id = null;
		
		if($schedules && is_array($schedules)){
			// schedule_index is 1-based, array is 0-based
			$scheduleArrayIndex = $schedule_index - 1;
			if(isset($schedules[$scheduleArrayIndex]) && isset($schedules[$scheduleArrayIndex]['id'])){
				$training_schedule_id = $schedules[$scheduleArrayIndex]['id'];
			}
		}
		
		if(!$training_schedule_id){
			$result = array(
				'error' => true, 
				'message' => 'Schedule ID not found for schedule index ' . $schedule_index,
				'debug' => array(
					'schedule_index' => $schedule_index,
					'scheduleArrayIndex' => isset($scheduleArrayIndex) ? $scheduleArrayIndex : null,
					'schedules_raw' => $detail['schedules'],
					'schedules_parsed' => $schedules,
					'schedules_is_array' => is_array($schedules),
					'schedules_count' => is_array($schedules) ? count($schedules) : 0
				)
			);
			echo json_encode($result);
			return;
		}
		
		// Check if training_enrollment_div record exists, if not create it
		$divCheckSql = "SELECT id FROM training_enrollment_div 
						WHERE CAST(training_plan_id AS VARCHAR) = CAST(:training_plan_id AS VARCHAR)
						AND tp_year = :tp_year 
						AND dept_id = :dept_id
						AND div_id = :div_id";
		$divCheckStmt = $db->prepare($divCheckSql);
		$divCheckStmt->bindParam(':training_plan_id', $training_plan_id);
		$divCheckStmt->bindParam(':tp_year', $tp_year);
		$divCheckStmt->bindParam(':dept_id', $dept_id);
		$divCheckStmt->bindParam(':div_id', $div_id);
		$divCheckStmt->execute();
		$divRecord = $divCheckStmt->fetch(PDO::FETCH_ASSOC);
		
		if(!$divRecord){
			// Get sect_code of the created_by user
			$sect_id = null;
			if($created_by){
				$userSql = "SELECT sect_code FROM employee_record WHERE emp_code = :emp_code";
				$userStmt = $db->prepare($userSql);
				$userStmt->bindParam(':emp_code', $created_by);
				$userStmt->execute();
				$userRow = $userStmt->fetch(PDO::FETCH_ASSOC);
				if($userRow && isset($userRow['sect_code'])){
					$sect_id = $userRow['sect_code'];
				}
			}
			
		// Create training_enrollment_div record - exclude sect_id if it's 0 or null
		if ($sect_id && $sect_id != 0) {
			$divInsertSql = "INSERT INTO training_enrollment_div 
							 (training_plan_id, tp_year, dept_id, div_id, sect_id, created_by, created_at) 
							 OUTPUT INSERTED.id
							 VALUES 
							 (:training_plan_id, :tp_year, :dept_id, :div_id, :sect_id, :created_by, GETDATE())";
			$divInsertStmt = $db->prepare($divInsertSql);
			$divInsertStmt->bindParam(':training_plan_id', $training_plan_id);
			$divInsertStmt->bindParam(':tp_year', $tp_year);
			$divInsertStmt->bindParam(':dept_id', $dept_id);
			$divInsertStmt->bindParam(':div_id', $div_id);
			$divInsertStmt->bindParam(':sect_id', $sect_id);
			$divInsertStmt->bindParam(':created_by', $created_by);
			$divInsertStmt->execute();
		} else {
			$divInsertSql = "INSERT INTO training_enrollment_div 
							 (training_plan_id, tp_year, dept_id, div_id, created_by, created_at) 
							 OUTPUT INSERTED.id
							 VALUES 
							 (:training_plan_id, :tp_year, :dept_id, :div_id, :created_by, GETDATE())";
			$divInsertStmt = $db->prepare($divInsertSql);
			$divInsertStmt->bindParam(':training_plan_id', $training_plan_id);
			$divInsertStmt->bindParam(':tp_year', $tp_year);
			$divInsertStmt->bindParam(':dept_id', $dept_id);
			$divInsertStmt->bindParam(':div_id', $div_id);
			$divInsertStmt->bindParam(':created_by', $created_by);
			$divInsertStmt->execute();
		}
			
			// Get the newly inserted ID
			$insertedRow = $divInsertStmt->fetch(PDO::FETCH_ASSOC);
			$training_enrollment_div_id = $insertedRow['id'];
		} else {
			// Use existing record ID
			$training_enrollment_div_id = $divRecord['id'];
		}
		
		// training_schedule_id is already extracted from the schedules JSON above
		
		// Delete existing participants for this schedule
		// Note: Using = instead of LIKE for exact match
		$deleteSql = "DELETE FROM training_enrollment_participants 
					  WHERE training_schedule_id = :training_schedule_id 
					  AND training_enrollment_div_id = :training_enrollment_div_id";
		$deleteStmt = $db->prepare($deleteSql);
		$deleteStmt->bindParam(':training_schedule_id', $training_schedule_id);
		$deleteStmt->bindParam(':training_enrollment_div_id', $training_enrollment_div_id);
		$deleteStmt->execute();
		
		// Insert one row with all participants as comma-separated string
		$participantsString = implode(',', $participants);
		
		$insertSql = "INSERT INTO training_enrollment_participants 
					  (training_plan_id, training_plan_details_id, training_enrollment_div_id, 
					   training_schedule_id, participants, status) 
					  VALUES 
					  (:training_plan_id, :training_plan_details_id, :training_enrollment_div_id, 
					   :training_schedule_id, :participants, 'A')";
		
		$insertStmt = $db->prepare($insertSql);
		$insertStmt->bindParam(':training_plan_id', $training_plan_id);
		$insertStmt->bindParam(':training_plan_details_id', $training_plan_details_id);
		$insertStmt->bindParam(':training_enrollment_div_id', $training_enrollment_div_id);
		$insertStmt->bindParam(':training_schedule_id', $training_schedule_id);
		$insertStmt->bindParam(':participants', $participantsString);
		$insertStmt->execute();
		
		// ADDED: January 12, 2026 - Insert into training_accountability table per enrollee
		// Get training course title from training_plan_details
		$courseTitleSql = "SELECT tc.title 
						   FROM training_plan_details tpd
						   JOIN training_courses tc ON tpd.training_course_id = tc.id
						   WHERE tpd.id = :training_plan_details_id";
		$courseTitleStmt = $db->prepare($courseTitleSql);
		$courseTitleStmt->bindParam(':training_plan_details_id', $training_plan_details_id);
		$courseTitleStmt->execute();
		$courseTitleRow = $courseTitleStmt->fetch(PDO::FETCH_ASSOC);
		$courseTitle = $courseTitleRow ? $courseTitleRow['title'] : null;
		$courseTitleStmt->closeCursor();
		
		// Get company ID (comp_id) from division
		$compIdSql = "SELECT dl.comp_id 
					  FROM division_list dl
					  WHERE dl.id = :div_id";
		$compIdStmt = $db->prepare($compIdSql);
		$compIdStmt->bindParam(':div_id', $div_id);
		$compIdStmt->execute();
		$compIdRow = $compIdStmt->fetch(PDO::FETCH_ASSOC);
		$comp_id = $compIdRow ? $compIdRow['comp_id'] : null;
		$compIdStmt->closeCursor();
		
		// Get section ID from training_enrollment_div if available
		$sectIdSql = "SELECT sect_id FROM training_enrollment_div WHERE id = :enrollment_div_id";
		$sectIdStmt = $db->prepare($sectIdSql);
		$sectIdStmt->bindParam(':enrollment_div_id', $training_enrollment_div_id);
		$sectIdStmt->execute();
		$sectIdRow = $sectIdStmt->fetch(PDO::FETCH_ASSOC);
		$sect_id = ($sectIdRow && $sectIdRow['sect_id']) ? $sectIdRow['sect_id'] : null;
		$sectIdStmt->closeCursor();
		
		// Get noted_by (div_head_id where dept_id=22, div_id=64, comp_id=9)
		$notedBySql = "SELECT div_head_id FROM division_head WHERE dept_id = 22 AND div_id = 64 AND comp_id = 9";
		$notedByStmt = $db->prepare($notedBySql);
		$notedByStmt->execute();
		$notedByRow = $notedByStmt->fetch(PDO::FETCH_ASSOC);
		$noted_by = $notedByRow ? $notedByRow['div_head_id'] : null;
		$notedByStmt->closeCursor();
		
		// Get department head ID for approval fields
		$deptHeadSql = "SELECT dept_head_id FROM department_head WHERE dept_id = :dept_id";
		$deptHeadStmt = $db->prepare($deptHeadSql);
		$deptHeadStmt->bindParam(':dept_id', $dept_id);
		$deptHeadStmt->execute();
		$deptHeadRow = $deptHeadStmt->fetch(PDO::FETCH_ASSOC);
		$dept_head_id = $deptHeadRow ? $deptHeadRow['dept_head_id'] : null;
		$deptHeadStmt->closeCursor();
		
		// Get existing participants who already have accountability records
		$existingAccountabilitySql = "SELECT DISTINCT trainee_id 
									   FROM training_accountability 
									   WHERE training_enrollment_div_id = :training_enrollment_div_id 
									   AND training_schedule_id = :training_schedule_id";
		$existingAccountabilityStmt = $db->prepare($existingAccountabilitySql);
		$existingAccountabilityStmt->bindParam(':training_enrollment_div_id', $training_enrollment_div_id);
		$existingAccountabilityStmt->bindParam(':training_schedule_id', $training_schedule_id);
		$existingAccountabilityStmt->execute();
		$existingAccountabilityTrainees = $existingAccountabilityStmt->fetchAll(PDO::FETCH_COLUMN, 0);
		$existingAccountabilityStmt->closeCursor();
		
		// Get existing participants who already have effectiveness records
		$existingEffectivenessSql = "SELECT DISTINCT trainee_id 
									 FROM training_effectiveness 
									 WHERE training_enrollment_div_id = :training_enrollment_div_id 
									 AND training_schedule_id = :training_schedule_id";
		$existingEffectivenessStmt = $db->prepare($existingEffectivenessSql);
		$existingEffectivenessStmt->bindParam(':training_enrollment_div_id', $training_enrollment_div_id);
		$existingEffectivenessStmt->bindParam(':training_schedule_id', $training_schedule_id);
		$existingEffectivenessStmt->execute();
		$existingEffectivenessTrainees = $existingEffectivenessStmt->fetchAll(PDO::FETCH_COLUMN, 0);
		$existingEffectivenessStmt->closeCursor();
		
		// Build dynamic SQL based on whether sec_id exists
		if ($sect_id && $sect_id != 0) {
			$accountabilityInsertSql = "INSERT INTO training_accountability 
										(trainee_id, training_plan_details_id, training_plan_id, 
										 training_enrollment_div_id, div_head_id, sec_id, div_id, dept_id, comp_id, 
										 class_name_1, tp_year, training_schedule_id, 
										 acc_status, dr_status, dr_received_by, acc_received_by, dr_approved_by, acc_approved_by, acc_evaluated_by) 
										VALUES 
										(:trainee_id, :training_plan_details_id, :training_plan_id, 
										 :training_enrollment_div_id, :div_head_id, :sec_id, :div_id, :dept_id, :comp_id, 
										 :class_name_1, :tp_year, :training_schedule_id, 
										 'D', 'D', :dr_received_by, :acc_received_by, :dr_approved_by, :acc_approved_by, :acc_evaluated_by)";
		} else {
			$accountabilityInsertSql = "INSERT INTO training_accountability 
										(trainee_id, training_plan_details_id, training_plan_id, 
										 training_enrollment_div_id, div_head_id, div_id, dept_id, comp_id, 
										 class_name_1, tp_year, training_schedule_id, 
										 acc_status, dr_status, dr_received_by, acc_received_by, dr_approved_by, acc_approved_by, acc_evaluated_by) 
										VALUES 
										(:trainee_id, :training_plan_details_id, :training_plan_id, 
										 :training_enrollment_div_id, :div_head_id, :div_id, :dept_id, :comp_id, 
										 :class_name_1, :tp_year, :training_schedule_id, 
										 'D', 'D', :dr_received_by, :acc_received_by, :dr_approved_by, :acc_approved_by, :acc_evaluated_by)";
		}
		
		$accountabilityStmt = $db->prepare($accountabilityInsertSql);
		
		// Insert for each participant - ONLY NEW ONES
		foreach($participants as $participant_emp_code) {
			// Skip if this participant already has an accountability record
			if (in_array($participant_emp_code, $existingAccountabilityTrainees)) {
				continue;
			}
			
			$accountabilityStmt->bindParam(':trainee_id', $participant_emp_code);
			$accountabilityStmt->bindParam(':training_plan_details_id', $training_plan_details_id);
			$accountabilityStmt->bindParam(':training_plan_id', $training_plan_id);
			$accountabilityStmt->bindParam(':training_enrollment_div_id', $training_enrollment_div_id);
			$accountabilityStmt->bindParam(':div_head_id', $created_by);
			if ($sect_id && $sect_id != 0) {
				$accountabilityStmt->bindParam(':sec_id', $sect_id);
			}
			$accountabilityStmt->bindParam(':div_id', $div_id);
			$accountabilityStmt->bindParam(':dept_id', $dept_id);
			$accountabilityStmt->bindParam(':comp_id', $comp_id);
			$accountabilityStmt->bindParam(':class_name_1', $courseTitle);
			$accountabilityStmt->bindParam(':tp_year', $tp_year);
			$accountabilityStmt->bindParam(':training_schedule_id', $training_schedule_id);
			$accountabilityStmt->bindParam(':dr_received_by', $noted_by);
			$accountabilityStmt->bindParam(':acc_received_by', $noted_by);
			$accountabilityStmt->bindParam(':dr_approved_by', $dept_head_id);
			$accountabilityStmt->bindParam(':acc_approved_by', $dept_head_id);
			$accountabilityStmt->bindParam(':acc_evaluated_by', $created_by);
			$accountabilityStmt->execute();
		}
		
		// ADDED: January 21, 2026 - Insert into training_effectiveness table per enrollee
		// Build dynamic SQL based on whether sec_id exists
		if ($sect_id && $sect_id != 0) {
			$effectivenessInsertSql = "INSERT INTO training_effectiveness 
										(trainee_id, div_head_id, sec_id, div_id, dept_id, comp_id, 
										 class_name_1, training_plan_id, training_plan_details_id, tp_year, 
										 training_schedule_id, training_enrollment_div_id, submitted_by, status) 
										VALUES 
										(:trainee_id, :div_head_id, :sec_id, :div_id, :dept_id, :comp_id, 
										 :class_name_1, :training_plan_id, :training_plan_details_id, :tp_year, 
										 :training_schedule_id, :training_enrollment_div_id, :submitted_by, 'D')";
		} else {
			$effectivenessInsertSql = "INSERT INTO training_effectiveness 
										(trainee_id, div_head_id, div_id, dept_id, comp_id, 
										 class_name_1, training_plan_id, training_plan_details_id, tp_year, 
										 training_schedule_id, training_enrollment_div_id, submitted_by, status) 
										VALUES 
										(:trainee_id, :div_head_id, :div_id, :dept_id, :comp_id, 
										 :class_name_1, :training_plan_id, :training_plan_details_id, :tp_year, 
										 :training_schedule_id, :training_enrollment_div_id, :submitted_by, 'D')";
		}
		
		$effectivenessStmt = $db->prepare($effectivenessInsertSql);
		
		// Insert for each participant - ONLY NEW ONES
		foreach($participants as $participant_emp_code) {
			// Skip if this participant already has an effectiveness record
			if (in_array($participant_emp_code, $existingEffectivenessTrainees)) {
				continue;
			}
			
			$effectivenessStmt->bindParam(':trainee_id', $participant_emp_code);
			$effectivenessStmt->bindParam(':div_head_id', $created_by);
			if ($sect_id && $sect_id != 0) {
				$effectivenessStmt->bindParam(':sec_id', $sect_id);
			}
			$effectivenessStmt->bindParam(':div_id', $div_id);
			$effectivenessStmt->bindParam(':dept_id', $dept_id);
			$effectivenessStmt->bindParam(':comp_id', $comp_id);
			$effectivenessStmt->bindParam(':class_name_1', $courseTitle);
			$effectivenessStmt->bindParam(':training_plan_id', $training_plan_id);
			$effectivenessStmt->bindParam(':training_plan_details_id', $training_plan_details_id);
			$effectivenessStmt->bindParam(':tp_year', $tp_year);
			$effectivenessStmt->bindParam(':training_schedule_id', $training_schedule_id);
			$effectivenessStmt->bindParam(':training_enrollment_div_id', $training_enrollment_div_id);
			$effectivenessStmt->bindParam(':submitted_by', $participant_emp_code);
			$effectivenessStmt->execute();
		}
		
		$db->commit();
		
		$result = array(
			'success' => true,
			'message' => 'Enrollment saved successfully',
			'enrolled_count' => count($participants)
		);
		
	} catch(PDOException $e) {
		if($db){
			$db->rollBack();
		}
		$result = array('error' => true, 'message' => $e->getMessage());
	}
	
	$db = null;
	echo json_encode($result);
}

// Training Request CRUD Functions - 251229

// Get all training requests
function getTrainingRequests(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	
	$datas = array();
	
	try {
		$sql = "SELECT 
			tr.*,
			dh.dept_name,
			dl.Div_name,
			dl.di_name
		FROM training_request tr
		LEFT JOIN department_head dh ON tr.dept_id = dh.dept_id
		LEFT JOIN division_list dl ON tr.div_id = dl.id
		ORDER BY tr.id DESC";
		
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

// Get single training request by ID
function getTrainingRequestById(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$id = $data['id'];
	$response = array();
	
	try {
		$sql = "SELECT 
					tr.*,
					rec_er.emp_fname + ' ' + rec_er.emp_lname AS recommended_by_name,
					end_er.emp_fname + ' ' + end_er.emp_lname AS endorsed_by_name,
					app_er.emp_fname + ' ' + app_er.emp_lname AS approved_by_name,
					cr_er.emp_fname + ' ' + cr_er.emp_lname AS created_by_name,
					rev_er.emp_fname + ' ' + rev_er.emp_lname AS reverted_by_name
				FROM training_request tr
				LEFT JOIN employee_record rec_er ON tr.recommended_by = rec_er.emp_code
				LEFT JOIN employee_record end_er ON tr.endorsed_by = end_er.emp_code
				LEFT JOIN employee_record app_er ON tr.approved_by = app_er.emp_code
				LEFT JOIN employee_record cr_er ON tr.created_by = cr_er.emp_code
				LEFT JOIN employee_record rev_er ON tr.reverted_by = rev_er.emp_code
				WHERE tr.id = ?";
		
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($id));
		$row = $stmt->fetch(PDO::FETCH_ASSOC);
		
		if($row){
			$response = $row;
		} else {
			$response['error'] = 'Training request not found';
		}
		
		$db = null;
		
	} catch(PDOException $e) {
		$response = array('error' => $e->getMessage());
	}
	
	echo json_encode(utf8ize($response));
}

// Insert new training request
function insertTrainingRequest(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$response = array();
	
	try {
		$db = getConnection();
		
		// Format dates and time (HH:MM format only for time)
		$training_date = isset($data['training_date']) && !empty($data['training_date']) ? date('Y-m-d', strtotime($data['training_date'])) : null;
		$date_from = isset($data['date_from']) && !empty($data['date_from']) ? date('Y-m-d', strtotime($data['date_from'])) : null;
		$date_to = isset($data['date_to']) && !empty($data['date_to']) ? date('Y-m-d', strtotime($data['date_to'])) : null;
		$training_time = isset($data['training_time']) && !empty($data['training_time']) ? date('H:i', strtotime($data['training_time'])) : null;
		
		// Check status to determine if recommended_date should be set
		$status = isset($data['status']) ? $data['status'] : 'S';
		$isRecommended = ($status === 'R');
		
		$sql = "INSERT INTO training_request (
			created_by, created_at, training_course, comp_id, dept_id, div_id, sect_id,
			training_date, no_hours, classification, resource_person, objectives,
			date_from, date_to, venue, reg_fee, transportation, food, training_time,
			payable_to, bank_account_no, participants, justification, status,
			recommended_by, recommended_date, endorsed_by, approved_by,
			training_agreement, training_certificate, training_effectiveness,
			echo_seminar, post_examination, other
		) VALUES (
			?, GETDATE(), ?, ?, ?, ?, ?,
			?, ?, ?, ?, ?,
			?, ?, ?, ?, ?, ?, ?,
			?, ?, ?, ?, ?,
			?, " . ($isRecommended ? "GETDATE()" : "NULL") . ", ?, ?,
			?, ?, ?,
			?, ?, ?
		)";
		
		$stmt = $db->prepare($sql);
		$stmt->execute(array(
			$data['created_by'],
			$data['training_course'],
			isset($data['comp_id']) ? $data['comp_id'] : null,
			isset($data['dept_id']) && !empty($data['dept_id']) ? $data['dept_id'] : null,
			isset($data['div_id']) && !empty($data['div_id']) ? $data['div_id'] : null,
			isset($data['sect_id']) && !empty($data['sect_id']) ? $data['sect_id'] : null,
			$training_date,
			$data['no_hours'],
			$data['classification'],
			$data['resource_person'],
			$data['objectives'],
			$date_from,
			$date_to,
			$data['venue'],
			$data['reg_fee'],
			$data['transportation'],
			$data['food'],
			$training_time,
			$data['payable_to'],
			$data['bank_account_no'],
			$data['participants'],
			$data['justification'],
			$status,
			isset($data['recommended_by']) ? $data['recommended_by'] : null,
			isset($data['endorsed_by']) ? $data['endorsed_by'] : null,
			isset($data['approved_by']) ? $data['approved_by'] : null,
			$data['training_agreement'],
			$data['training_certificate'],
			$data['training_effectiveness'],
			$data['echo_seminar'],
			$data['post_examination'],
			$data['other']
		));
		
		$response['success'] = true;
		$response['message'] = 'Training request created successfully.';
		$db = null;
		
	} catch(PDOException $e) {
		$response['success'] = false;
		$response['error'] = $e->getMessage();
	}
	
	echo json_encode($response);
}
// Update training request
function updateTrainingRequest(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$response = array();
	
	try {
		$db = getConnection();
		
		// Get current status to check if transitioning from Draft to Recommended
		$currentStatusSql = "SELECT status FROM training_request WHERE id = ?";
		$currentStmt = $db->prepare($currentStatusSql);
		$currentStmt->execute(array($data['id']));
		$currentRecord = $currentStmt->fetch(PDO::FETCH_ASSOC);
		$currentStatus = $currentRecord ? $currentRecord['status'] : null;
		
		// Handle null/empty values and format dates for SQL Server (HH:MM format only for time)
		$training_date = isset($data['training_date']) && !empty($data['training_date']) ? date('Y-m-d', strtotime($data['training_date'])) : null;
		$date_from = isset($data['date_from']) && !empty($data['date_from']) ? date('Y-m-d', strtotime($data['date_from'])) : null;
		$date_to = isset($data['date_to']) && !empty($data['date_to']) ? date('Y-m-d', strtotime($data['date_to'])) : null;
		$training_time = isset($data['training_time']) && !empty($data['training_time']) ? date('H:i', strtotime($data['training_time'])) : null;
		$recommended_date = isset($data['recommended_date']) && !empty($data['recommended_date']) ? date('Y-m-d', strtotime($data['recommended_date'])) : null;
		$endorsed_date = isset($data['endorsed_date']) && !empty($data['endorsed_date']) ? date('Y-m-d', strtotime($data['endorsed_date'])) : null;
		$approved_date = isset($data['approved_date']) && !empty($data['approved_date']) ? date('Y-m-d', strtotime($data['approved_date'])) : null;
		
		// Handle approval fields - they may not be present for Draft status
		$recommended_by = isset($data['recommended_by']) ? $data['recommended_by'] : null;
		$endorsed_by = isset($data['endorsed_by']) ? $data['endorsed_by'] : null;
		$approved_by = isset($data['approved_by']) ? $data['approved_by'] : null;
		
		// Check if transitioning from Draft to Recommended
		$newStatus = $data['status'];
		$shouldSetRecommendedDate = ($currentStatus === 'D' && $newStatus === 'R');
		
		$sql = "UPDATE training_request SET
			training_course = ?,
			training_date = ?,
			no_hours = ?,
			classification = ?,
			resource_person = ?,
			objectives = ?,
			date_from = ?,
			date_to = ?,
			venue = ?,
			reg_fee = ?,
			transportation = ?,
			food = ?,
			training_time = ?,
			payable_to = ?,
			bank_account_no = ?,
			participants = ?,
			justification = ?,
			status = ?,
			recommended_by = ?,
			recommended_date = " . ($shouldSetRecommendedDate ? "GETDATE()" : "recommended_date") . ",
			endorsed_by = ?,
			endorsed_date = ?,
			approved_by = ?,
			approved_date = ?,
			training_agreement = ?,
			training_certificate = ?,
			training_effectiveness = ?,
			echo_seminar = ?,
			post_examination = ?,
			other = ?
		WHERE id = ?";
		
		$stmt = $db->prepare($sql);
		
		$stmt->execute(array(
			$data['training_course'],
			$training_date,
			$data['no_hours'],
			$data['classification'],
			$data['resource_person'],
			$data['objectives'],
			$date_from,
			$date_to,
			$data['venue'],
			$data['reg_fee'],
			$data['transportation'],
			$data['food'],
			$training_time,
			$data['payable_to'],
			$data['bank_account_no'],
			$data['participants'],
			$data['justification'],
			$data['status'],
			$recommended_by,
			// recommended_date handled in SQL - GETDATE() if D->R transition, else preserve existing
			$endorsed_by,
			$endorsed_date,
			$approved_by,
			$approved_date,
			$data['training_agreement'],
			$data['training_certificate'],
			$data['training_effectiveness'],
			$data['echo_seminar'],
			$data['post_examination'],
			$data['other'],
			$data['id']
		));
		
		$response['success'] = true;
		$response['message'] = 'Training request updated successfully';
		
		$db = null;
		
	} catch(PDOException $e) {
		$response = array('error' => $e->getMessage());
	}
	
	echo json_encode($response);
}

// Delete training request
function deleteTrainingRequest(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$id = $data['id'];
	$response = array();
	
	try {
		$sql = "DELETE FROM training_request WHERE id = ?";
		
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($id));
		
		$response['success'] = true;
		$response['message'] = 'Training request deleted successfully';
		
		$db = null;
		
	} catch(PDOException $e) {
		$response = array('error' => $e->getMessage());
	}
	
	echo json_encode($response);
}

// Update training request status
function updateTrainingRequestStatus(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$response = array();
	
	try {
		$setClause = "status = :status";
		$params = array(':id' => $data['id'], ':status' => $data['status']);
		
		// Add date fields based on status or if provided
		if (isset($data['endorsed_date'])) {
			$setClause .= ", endorsed_date = :endorsed_date";
			$params[':endorsed_date'] = $data['endorsed_date'];
		}
		
		if (isset($data['approved_date'])) {
			$setClause .= ", approved_date = :approved_date";
			$params[':approved_date'] = $data['approved_date'];
		}
		
		// Handle revert operations - clear approval dates and add revert information
		if (isset($data['revert_reason'])) {
			$setClause .= ", revert_reason = :revert_reason, reverted_by = :reverted_by, reverted_date = :reverted_date";
			$setClause .= ", endorsed_date = NULL, approved_date = NULL";
			$params[':revert_reason'] = $data['revert_reason'];
			$params[':reverted_by'] = $data['reverted_by'];
			$params[':reverted_date'] = $data['reverted_date'];
		}
		
		$sql = "UPDATE training_request SET " . $setClause . " WHERE id = :id";
		
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute($params);
		
		$response['success'] = true;
		$response['message'] = isset($data['revert_reason']) ? 'Request reverted to draft successfully' : 'Status updated successfully';
		
		$db = null;
		
	} catch(PDOException $e) {
		$response = array('error' => $e->getMessage());
	}
	
	echo json_encode($response);
}

// Get training requests for approval by current user
function getTrainingRequestsForApproval(){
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
	
	$userAccount = isset($data['currentUserId']) ? $data['currentUserId'] : '';
	
	// Debug logging
	error_log("getTrainingRequestsForApproval - userAccount: " . $userAccount);
	error_log("getTrainingRequestsForApproval - data: " . print_r($data, true));
	
	if (!$userAccount) {
		echo json_encode(array('error' => 'User account is required'));
		return;
	}
	
	try {
		$sql = "SELECT tr.*,
					dept.d_name as department_name,
					dl.di_name as division_name,
					cb.emp_fname + ' ' + cb.emp_lname as created_by_name
				FROM training_request tr
				LEFT JOIN department_list dept ON tr.dept_id = dept.id
				LEFT JOIN division_list dl ON tr.div_id = dl.id
				LEFT JOIN employee_record cb ON tr.created_by = cb.emp_code
				WHERE (
					(tr.status = 'R' AND tr.endorsed_by = :userAccount1) OR 
					(tr.status = 'E' AND tr.approved_by = :userAccount2)
				)
				ORDER BY tr.created_at DESC";
		
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->bindParam(':userAccount1', $userAccount);
		$stmt->bindParam(':userAccount2', $userAccount);
		
		// Debug the actual SQL and parameters
		error_log("SQL Query: " . $sql);
		error_log("Parameter userAccount1: " . $userAccount);
		error_log("Parameter userAccount2: " . $userAccount);
		
		$stmt->execute();
		
		$results = $stmt->fetchAll(PDO::FETCH_ASSOC);
		
		// Debug the results
		error_log("Results count: " . count($results));
		error_log("Results: " . print_r($results, true));
		
		echo json_encode($results);
		
		$db = null;
		
	} catch(PDOException $e) {
		echo json_encode(array('error' => $e->getMessage()));
	}
}

// Approve training request (endorse or approve based on status)
function approveTrainingRequest(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$response = array();
	
	try {
		$id = $data['id'];
		$userAccount = $data['userAccount'];
		$action = $data['action']; // 'endorse' or 'approve'
		
		if ($action === 'endorse') {
			$sql = "UPDATE training_request SET 
					status = 'E', 
					endorsed_date = GETDATE() 
					WHERE id = :id AND endorsed_by = :userAccount AND status = 'R'";
		} else if ($action === 'approve') {
			$sql = "UPDATE training_request SET 
					status = 'A', 
					approved_date = GETDATE() 
					WHERE id = :id AND approved_by = :userAccount AND status = 'E'";
		} else {
			throw new Exception('Invalid action specified');
		}
		
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->bindParam(':id', $id);
		$stmt->bindParam(':userAccount', $userAccount);
		$stmt->execute();
		
		$rowsAffected = $stmt->rowCount();
		
		if ($rowsAffected > 0) {
			$response['success'] = true;
			$response['message'] = $action === 'endorse' ? 'Training request endorsed successfully' : 'Training request approved successfully';
		} else {
			$response['error'] = 'Unable to ' . $action . ' training request. Please check your permissions.';
		}
		
		$db = null;
		
	} catch(Exception $e) {
		$response = array('error' => $e->getMessage());
	}
	
	echo json_encode($response);
}

// Revert training request to draft status
function revertTrainingRequest(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$response = array();
	
	try {
		$id = intval($data['id']);  // Cast to integer
		$userAccount = $data['userAccount'];
		$revertReason = $data['revert_reason'];
		
		// Debug logging
		error_log("Revert Training Request - ID: " . $id);
		error_log("Revert Training Request - User: " . $userAccount);
		error_log("Revert Training Request - Reason: " . $revertReason);
		
		$sql = "UPDATE training_request SET 
				status = 'D',
				reverted_reason = ?,
				reverted_by = ?,
				reverted_date = GETDATE(),
				endorsed_date = NULL,
				approved_date = NULL
				WHERE id = ?";
		
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($revertReason, $userAccount, $id));
		
		$rowsAffected = $stmt->rowCount();
		
		if ($rowsAffected > 0) {
			$response['success'] = true;
			$response['message'] = 'Training request reverted to draft successfully';
		} else {
			$response['error'] = 'Unable to revert training request. Please check your permissions.';
		}
		
		$db = null;
		
	} catch(PDOException $e) {
		$response = array('error' => $e->getMessage());
	}
	
	echo json_encode($response);
}

// ADDED: January 2, 2026 - Delete Training Enrollment Division and its participants
function deleteTrainingEnrollment(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	
	$request = json_decode($app->request()->getBody());
	$enrollment_div_id = isset($request->enrollment_div_id) ? $request->enrollment_div_id : null;
	
	$result = array();
	
	if(!$enrollment_div_id) {
		echo json_encode(array('error' => true, 'message' => 'Enrollment ID is required'));
		return;
	}
	
	try {
		$db = getConnection();
		$db->beginTransaction();
		
		// First, delete all accountability records associated with this enrollment_div_id
		$deleteAccountabilitySql = "DELETE FROM training_accountability 
									WHERE training_enrollment_div_id = :enrollment_div_id";
		$stmt = $db->prepare($deleteAccountabilitySql);
		$stmt->bindParam(':enrollment_div_id', $enrollment_div_id);
		$stmt->execute();
		$deletedAccountability = $stmt->rowCount();
		
		// Second, delete all effectiveness records associated with this enrollment_div_id
		$deleteEffectivenessSql = "DELETE FROM training_effectiveness 
								   WHERE training_enrollment_div_id = :enrollment_div_id";
		$stmt = $db->prepare($deleteEffectivenessSql);
		$stmt->bindParam(':enrollment_div_id', $enrollment_div_id);
		$stmt->execute();
		$deletedEffectiveness = $stmt->rowCount();
		
		// Third, delete all participants associated with this enrollment_div_id
		$deleteParticipantsSql = "DELETE FROM training_enrollment_participants 
								  WHERE training_enrollment_div_id = :enrollment_div_id";
		$stmt = $db->prepare($deleteParticipantsSql);
		$stmt->bindParam(':enrollment_div_id', $enrollment_div_id);
		$stmt->execute();
		$deletedParticipants = $stmt->rowCount();
		
		// Then, delete the training_enrollment_div record
		$deleteEnrollmentSql = "DELETE FROM training_enrollment_div 
								WHERE id = :enrollment_div_id";
		$stmt = $db->prepare($deleteEnrollmentSql);
		$stmt->bindParam(':enrollment_div_id', $enrollment_div_id);
		$stmt->execute();
		$deletedEnrollment = $stmt->rowCount();
		
		$db->commit();
		
		if($deletedEnrollment > 0) {
			$result = array(
				'success' => true,
				'message' => 'Training enrollment deleted successfully',
				'deleted_accountability' => $deletedAccountability,
				'deleted_effectiveness' => $deletedEffectiveness,
				'deleted_participants' => $deletedParticipants,
				'deleted_enrollment' => $deletedEnrollment
			);
		} else {
			$result = array(
				'error' => true,
				'message' => 'Training enrollment not found'
			);
		}
		
	} catch(PDOException $e) {
		if($db){
			$db->rollBack();
		}
		$result = array('error' => true, 'message' => $e->getMessage());
	}
	
	$db = null;
	echo json_encode($result);
}

// Get my accountability records - 260112
// Get all training_accountability where trainee_id equals the current user
function getMyAccountability(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$empCode = $data['empCode'];
	$result = array();
	
	try {
		$sql = "SELECT 
					ta.*,
					e.emp_fname,
					e.emp_lname,
					e.emp_lname + ', ' + e.emp_fname + ' ' + ISNULL(e.emp_suffix, '') as trainee_name,
					COALESCE(d.di_name, d.Div_name, '') as div_name,
					COALESCE(dept.d_name, '') as dept_name,
					tpd.schedules as training_schedules
				FROM training_accountability ta
				LEFT JOIN comp201 e ON ta.trainee_id = e.emp_code
				LEFT JOIN division_list d ON ta.div_id = d.id
				LEFT JOIN department_list dept ON ta.dept_id = dept.id
				LEFT JOIN training_plan_details tpd ON ta.training_plan_details_id = tpd.id
				WHERE ta.trainee_id = :empCode
				ORDER BY ta.id DESC";
		
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->bindParam(':empCode', $empCode);
		$stmt->execute();
		
		while($row = $stmt->fetch(PDO::FETCH_ASSOC)){
			// Parse schedules JSON to get training dates
			$row['training_dates'] = null; // Raw dates string for frontend formatting
			
			if(!empty($row['training_schedules']) && !empty($row['training_schedule_id'])){
				// Remove control characters (null bytes, etc.) that cause JSON parsing errors
				$cleanJson = preg_replace('/[\x00-\x1F\x80-\xFF]/', '', $row['training_schedules']);
				$schedules = json_decode($cleanJson, true);
				
				if($schedules && is_array($schedules)){
					// Find the matching schedule by training_schedule_id
					$matchingSchedule = null;
					foreach($schedules as $schedule){
						if(isset($schedule['id']) && $schedule['id'] === $row['training_schedule_id']){
							$matchingSchedule = $schedule;
							break;
						}
					}
					
					if($matchingSchedule){
						// Check actual_dates first, then fall back to plan_dates
						$actualDates = isset($matchingSchedule['actual_dates']) ? trim($matchingSchedule['actual_dates']) : '';
						$planDates = isset($matchingSchedule['plan_dates']) ? trim($matchingSchedule['plan_dates']) : '';
						
						if($actualDates !== ''){
							$row['training_dates'] = $actualDates;
						} else if($planDates !== ''){
							$row['training_dates'] = $planDates;
						}
					}
				}
			}
			
			// Set default status if not set
			if(empty($row['status'])){
				$row['status'] = 'pending';
			}
			
			$result[] = $row;
		}
		
		$db = null;
		
	} catch(PDOException $e) {
		$result = array('error' => $e->getMessage());
	}
	
	echo json_encode(utf8ize($result));
}

// Get personnel accountability records - 260112
// Get all training_accountability where div_head_id equals the current user
function getPersonnelAccountability(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$empCode = $data['empCode'];
	$result = array();
	
	try {
		$sql = "SELECT 
					ta.*,
					e.emp_fname,
					e.emp_lname,
					e.emp_lname + ', ' + e.emp_fname + ' ' + ISNULL(e.emp_suffix, '') as trainee_name,
					COALESCE(d.di_name, d.Div_name, '') as div_name,
					COALESCE(dept.d_name, '') as dept_name,
					tpd.schedules as training_schedules
				FROM training_accountability ta
				LEFT JOIN comp201 e ON ta.trainee_id = e.emp_code
				LEFT JOIN division_list d ON ta.div_id = d.id
				LEFT JOIN department_list dept ON ta.dept_id = dept.id
				LEFT JOIN training_plan_details tpd ON ta.training_plan_details_id = tpd.id
				WHERE ta.div_head_id = :empCode
				ORDER BY ta.id DESC";
		
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->bindParam(':empCode', $empCode);
		$stmt->execute();
		
		while($row = $stmt->fetch(PDO::FETCH_ASSOC)){
			// Parse schedules JSON to get training dates
			$row['training_dates'] = null; // Raw dates string for frontend formatting
			
			if(!empty($row['training_schedules']) && !empty($row['training_schedule_id'])){
				// Remove control characters (null bytes, etc.) that cause JSON parsing errors
				$cleanJson = preg_replace('/[\x00-\x1F\x80-\xFF]/', '', $row['training_schedules']);
				$schedules = json_decode($cleanJson, true);
				
				if($schedules && is_array($schedules)){
					// Find the matching schedule by training_schedule_id
					$matchingSchedule = null;
					foreach($schedules as $schedule){
						if(isset($schedule['id']) && $schedule['id'] === $row['training_schedule_id']){
							$matchingSchedule = $schedule;
							break;
						}
					}
					
					if($matchingSchedule){
						// Check actual_dates first, then fall back to plan_dates
						$actualDates = isset($matchingSchedule['actual_dates']) ? trim($matchingSchedule['actual_dates']) : '';
						$planDates = isset($matchingSchedule['plan_dates']) ? trim($matchingSchedule['plan_dates']) : '';
						
						// Debug values
						$row['_debug_actual'] = $actualDates;
						$row['_debug_plan'] = $planDates;
						
						if($actualDates !== ''){
							$row['training_dates'] = $actualDates;
						} else if($planDates !== ''){
							$row['training_dates'] = $planDates;
						}
					}
				}
			}
			
			// Set default status if not set
			if(empty($row['status'])){
				$row['status'] = 'pending';
			}
			
			$result[] = $row;
		}
		
		$db = null;
		
	} catch(PDOException $e) {
		$result = array('error' => $e->getMessage());
	}
	
	echo json_encode(utf8ize($result));
}

// Get my training effectiveness records - 260121
// Get all training_effectiveness where trainee_id equals the current user
function getMyEffectiveness(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$empCode = $data['empCode'];
	$result = array();
	
	try {
		$sql = "SELECT 
					te.id,
					te.trainee_id,
					te.div_head_id,
					te.sec_id,
					te.div_id,
					te.dept_id,
					te.comp_id,
					te.class_name_1,
					te.training_plan_id,
					te.training_plan_details_id,
					te.tp_year,
					te.training_schedule_id,
					te.training_enrollment_div_id,
					te.submitted_by,
					te.status,
					te.received_by,
					te.received_date,
					te.submitted_date,
					te.created_at,
					e.emp_fname,
					e.emp_lname,
					e.emp_lname + ', ' + e.emp_fname + ' ' + ISNULL(e.emp_suffix, '') as trainee_name,
					COALESCE(d.di_name, d.Div_name, '') as div_name,
					COALESCE(dept.d_name, '') as dept_name,
					tpd.schedules as training_schedules
				FROM training_effectiveness te
				LEFT JOIN comp201 e ON te.trainee_id = e.emp_code
				LEFT JOIN division_list d ON te.div_id = d.id
				LEFT JOIN department_list dept ON te.dept_id = dept.id
				LEFT JOIN training_plan_details tpd ON te.training_plan_details_id = tpd.id
				WHERE te.trainee_id = :empCode
				ORDER BY te.id DESC";
		
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->bindParam(':empCode', $empCode);
		$stmt->execute();
		
		while($row = $stmt->fetch(PDO::FETCH_ASSOC)){
			// Parse schedules JSON to get training dates
			$row['training_dates'] = null; // Raw dates string for frontend formatting
			
			if(!empty($row['training_schedules']) && !empty($row['training_schedule_id'])){
				// Remove control characters (null bytes, etc.) that cause JSON parsing errors
				$cleanJson = preg_replace('/[\x00-\x1F\x80-\xFF]/', '', $row['training_schedules']);
				$schedules = json_decode($cleanJson, true);
				
				if($schedules && is_array($schedules)){
					// Find the matching schedule by training_schedule_id
					$matchingSchedule = null;
					foreach($schedules as $schedule){
						if(isset($schedule['id']) && $schedule['id'] === $row['training_schedule_id']){
							$matchingSchedule = $schedule;
							break;
						}
					}
					
					if($matchingSchedule){
						// Check actual_dates first, then fall back to plan_dates
						$actualDates = isset($matchingSchedule['actual_dates']) ? trim($matchingSchedule['actual_dates']) : '';
						$planDates = isset($matchingSchedule['plan_dates']) ? trim($matchingSchedule['plan_dates']) : '';
						
						if($actualDates !== ''){
							$row['training_dates'] = $actualDates;
						} else if($planDates !== ''){
							$row['training_dates'] = $planDates;
						}
					}
				}
			}
			
			// Set default status if not set
			if(empty($row['status'])){
				$row['status'] = 'D';
			}
			
			$result[] = $row;
		}
		
		$db = null;
		
	} catch(PDOException $e) {
		$result = array('error' => $e->getMessage());
	}
	
	echo json_encode(utf8ize($result));
}

// Get training accountability details by ID with all related information
// Added: January 15, 2026
function getAccountabilityDetails(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$accountabilityId = $data['accountabilityId'];
	$result = array();
	
	try {
		$sql = "SELECT 
					ta.*,
					e.emp_fname as trainee_fname,
					e.emp_mid as trainee_mname,
					e.emp_lname as trainee_lname,
					e.emp_suffix as trainee_suffix,
					e.emp_fname + 
						CASE 
							WHEN e.emp_mid IS NOT NULL 
							AND e.emp_mid != '' 
							AND UPPER(e.emp_mid) NOT IN ('NA', 'N/A')
							THEN ' ' + LEFT(e.emp_mid, 1) + '.' 
							ELSE '' 
						END + ' ' + e.emp_lname +
						CASE 
							WHEN e.emp_suffix IS NOT NULL 
							AND e.emp_suffix != '' 
							AND UPPER(e.emp_suffix) NOT IN ('NA', 'N/A')
							THEN ' ' + e.emp_suffix 
							ELSE '' 
						END as trainee_name,
					COALESCE(d.di_name, d.Div_name, '') as div_name,
					COALESCE(dept.d_name, '') as dept_name,
					dh.emp_fname as div_head_fname,
					dh.emp_mid as div_head_mname,
					dh.emp_lname as div_head_lname,
					dh.emp_suffix as div_head_suffix,
					dh.emp_fname + 
						CASE 
							WHEN dh.emp_mid IS NOT NULL 
							AND dh.emp_mid != '' 
							AND UPPER(dh.emp_mid) NOT IN ('NA', 'N/A')
							THEN ' ' + LEFT(dh.emp_mid, 1) + '.' 
							ELSE '' 
						END + ' ' + dh.emp_lname +
						CASE 
							WHEN dh.emp_suffix IS NOT NULL 
							AND dh.emp_suffix != '' 
							AND UPPER(dh.emp_suffix) NOT IN ('NA', 'N/A')
							THEN ' ' + dh.emp_suffix 
							ELSE '' 
						END as div_head_name,
					approver.emp_fname + 
						CASE 
							WHEN approver.emp_mid IS NOT NULL 
							AND approver.emp_mid != '' 
							AND UPPER(approver.emp_mid) NOT IN ('NA', 'N/A')
							THEN ' ' + LEFT(approver.emp_mid, 1) + '.' 
							ELSE '' 
						END + ' ' + approver.emp_lname +
						CASE 
							WHEN approver.emp_suffix IS NOT NULL 
							AND approver.emp_suffix != '' 
							AND UPPER(approver.emp_suffix) NOT IN ('NA', 'N/A')
							THEN ' ' + approver.emp_suffix 
							ELSE '' 
						END as dr_approver_name,
					receiver.emp_fname + 
						CASE 
							WHEN receiver.emp_mid IS NOT NULL 
							AND receiver.emp_mid != '' 
							AND UPPER(receiver.emp_mid) NOT IN ('NA', 'N/A')
							THEN ' ' + LEFT(receiver.emp_mid, 1) + '.' 
							ELSE '' 
						END + ' ' + receiver.emp_lname +
						CASE 
							WHEN receiver.emp_suffix IS NOT NULL 
							AND receiver.emp_suffix != '' 
							AND UPPER(receiver.emp_suffix) NOT IN ('NA', 'N/A')
							THEN ' ' + receiver.emp_suffix 
							ELSE '' 
						END as dr_receiver_name,
					dr_reverted.emp_fname + 
						CASE 
							WHEN dr_reverted.emp_mid IS NOT NULL 
							AND dr_reverted.emp_mid != '' 
							AND UPPER(dr_reverted.emp_mid) NOT IN ('NA', 'N/A')
							THEN ' ' + LEFT(dr_reverted.emp_mid, 1) + '.' 
							ELSE '' 
						END + ' ' + dr_reverted.emp_lname +
						CASE 
							WHEN dr_reverted.emp_suffix IS NOT NULL 
							AND dr_reverted.emp_suffix != '' 
							AND UPPER(dr_reverted.emp_suffix) NOT IN ('NA', 'N/A')
							THEN ' ' + dr_reverted.emp_suffix 
							ELSE '' 
						END as dr_reverted_by_name,
					acc_reverted.emp_fname + 
						CASE 
							WHEN acc_reverted.emp_mid IS NOT NULL 
							AND acc_reverted.emp_mid != '' 
							AND UPPER(acc_reverted.emp_mid) NOT IN ('NA', 'N/A')
							THEN ' ' + LEFT(acc_reverted.emp_mid, 1) + '.' 
							ELSE '' 
						END + ' ' + acc_reverted.emp_lname +
						CASE 
							WHEN acc_reverted.emp_suffix IS NOT NULL 
							AND acc_reverted.emp_suffix != '' 
							AND UPPER(acc_reverted.emp_suffix) NOT IN ('NA', 'N/A')
							THEN ' ' + acc_reverted.emp_suffix 
							ELSE '' 
						END as acc_reverted_by_name,
					tpd.schedules as training_schedules
				FROM training_accountability ta
				LEFT JOIN comp201 e ON ta.trainee_id = e.emp_code
				LEFT JOIN comp201 dh ON ta.div_head_id = dh.emp_code
				LEFT JOIN comp201 approver ON ta.dr_approved_by = approver.emp_code
				LEFT JOIN comp201 receiver ON ta.dr_received_by = receiver.emp_code
				LEFT JOIN comp201 dr_reverted ON ta.dr_reverted_by = dr_reverted.emp_code
				LEFT JOIN comp201 acc_reverted ON ta.acc_reverted_by = acc_reverted.emp_code
				LEFT JOIN division_list d ON ta.div_id = d.id
				LEFT JOIN department_list dept ON ta.dept_id = dept.id
				LEFT JOIN training_plan_details tpd ON ta.training_plan_details_id = tpd.id
				WHERE ta.id = :accountabilityId";
		
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->bindParam(':accountabilityId', $accountabilityId);
		$stmt->execute();
		
		$row = $stmt->fetch(PDO::FETCH_ASSOC);
		
		if($row){
			// Parse schedules JSON to get training dates and schedule details
			$row['training_dates'] = null;
			$row['schedule_details'] = array();
			
			if(!empty($row['training_schedules']) && !empty($row['training_schedule_id'])){
				// Remove control characters that cause JSON parsing errors
				$cleanJson = preg_replace('/[\x00-\x1F\x80-\xFF]/', '', $row['training_schedules']);
				$schedules = json_decode($cleanJson, true);
				
				if($schedules && is_array($schedules)){
					$row['schedule_details'] = $schedules;
					
					// Find the matching schedule by training_schedule_id
					$matchingSchedule = null;
					foreach($schedules as $schedule){
						if(isset($schedule['id']) && $schedule['id'] === $row['training_schedule_id']){
							$matchingSchedule = $schedule;
							break;
						}
					}
					
					if($matchingSchedule){
						// Check actual_dates first, then fall back to plan_dates
						$actualDates = isset($matchingSchedule['actual_dates']) ? trim($matchingSchedule['actual_dates']) : '';
						$planDates = isset($matchingSchedule['plan_dates']) ? trim($matchingSchedule['plan_dates']) : '';
						
						if($actualDates !== ''){
							$row['training_dates'] = $actualDates;
						} else if($planDates !== ''){
							$row['training_dates'] = $planDates;
						}
					}
				}
			}
			
			// Set default status if not set
			if(empty($row['status'])){
				$row['status'] = 'pending';
			}
			
			$result = $row;
		} else {
			$result = array('error' => 'Accountability record not found');
		}
		
		$db = null;
		
	} catch(PDOException $e) {
		$result = array('error' => $e->getMessage());
	}
	
	echo json_encode(utf8ize($result));
}

// Get accountability records for approval
// Returns records where user is the approver based on dr_status
function getAccountabilityForApproval(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$emp_code = $data['emp_code'];
	$result = array();
	
	try {
		$db = getConnection();
		
		// Get accountability records where:
		// - dr_status = 'FA' AND user is dr_approved_by, OR
		// - dr_status = 'FR' AND user is dr_received_by
		$sql = "SELECT 
					ta.id,
					ta.trainee_id,
					ta.tp_year,
					ta.class_name_1,
					ta.dr_status,
					ta.acc_status,
					ta.dr_remarks,
					ta.dr_created_at,
					ta.dr_approved_by,
					ta.dr_received_by,
					RTRIM(c.emp_lname + ', ' + c.emp_fname + ' ' + CASE WHEN c.emp_suffix IN ('NA', 'na', 'N/A', 'n/a') OR c.emp_suffix IS NULL THEN '' ELSE c.emp_suffix END) as trainee_name,
					dh.dept_name,
					COALESCE(d.di_name, d.Div_name, '') as div_name,
					tpd.schedules as training_schedules
				FROM training_accountability ta
				LEFT JOIN comp201 c ON ta.trainee_id = c.emp_code
				LEFT JOIN department_head dh ON ta.dept_id = dh.dept_id
				LEFT JOIN division_list d ON ta.div_id = d.id
				LEFT JOIN training_plan_details tpd ON ta.training_plan_details_id = tpd.id
				WHERE (
					(ta.dr_status = 'FA' AND ta.dr_approved_by = ?)
					OR
					(ta.dr_status = 'FR' AND ta.dr_received_by = ?)
					OR
					(ta.dr_status = 'X' AND ta.acc_status = 'FA' AND ta.acc_approved_by = ?)
					OR
					(ta.dr_status = 'X' AND ta.acc_status = 'FR' AND ta.acc_received_by = ?)
					
				)
				ORDER BY ta.dr_created_at DESC";
		
		$stmt = $db->prepare($sql);
		$stmt->execute(array($emp_code, $emp_code, $emp_code, $emp_code));
		$result = $stmt->fetchAll(PDO::FETCH_ASSOC);
		
		// Parse schedules JSON to get training dates
		foreach($result as &$row){
			$row['training_dates'] = null;
			
			if(!empty($row['training_schedules']) && !empty($row['training_schedule_id'])){
				// Remove control characters that cause JSON parsing errors
				$cleanJson = preg_replace('/[\x00-\x1F\x80-\xFF]/', '', $row['training_schedules']);
				$schedules = json_decode($cleanJson, true);
				
				if($schedules && is_array($schedules)){
					// Find the matching schedule by training_schedule_id
					$matchingSchedule = null;
					foreach($schedules as $schedule){
						if(isset($schedule['id']) && $schedule['id'] === $row['training_schedule_id']){
							$matchingSchedule = $schedule;
							break;
						}
					}
					
					if($matchingSchedule){
						// Check actual_dates first, then fall back to plan_dates
						$actualDates = isset($matchingSchedule['actual_dates']) ? trim($matchingSchedule['actual_dates']) : '';
						$planDates = isset($matchingSchedule['plan_dates']) ? trim($matchingSchedule['plan_dates']) : '';
						
						if($actualDates !== ''){
							$row['training_dates'] = $actualDates;
						} else if($planDates !== ''){
							$row['training_dates'] = $planDates;
						}
					}
				}
			}
		}
		unset($row); // Break reference
		
		$stmt->closeCursor();
		
		$db = null;
		
	} catch(PDOException $e) {
		$result = array('error' => $e->getMessage());
	}
	
	echo json_encode(utf8ize($result));
}

// Count accountability records for approval
function countAccountabilityForApproval(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$emp_code = $data['emp_code'];
	$count = 0;
	
	try {
		$db = getConnection();
		
		$sql = "SELECT COUNT(*) as count
					FROM training_accountability ta
					WHERE (
						(ta.dr_status = 'FA' AND ta.dr_approved_by = ?)
						OR
						(ta.dr_status = 'FR' AND ta.dr_received_by = ?)
						OR
						(ta.dr_status = 'X' AND ta.acc_status = 'FA' AND ta.acc_approved_by = ?)
						OR
						(ta.dr_status = 'X' AND ta.acc_status = 'FR' AND ta.acc_received_by = ?)
					)";
		
		$stmt = $db->prepare($sql);
		$stmt->execute(array($emp_code, $emp_code, $emp_code, $emp_code));
		$result = $stmt->fetch(PDO::FETCH_ASSOC);
		$count = $result['count'];
		$stmt->closeCursor();
		
		$db = null;
		
	} catch(PDOException $e) {
		$count = 0;
	}
	
	echo json_encode(array('count' => $count));
}

// Submit accountability for discussion (update status to 'FD' - For Discussion)
// Update DR status (unified status update function)
function updateDRstatus(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$accountabilityId = $data['accountabilityId'];
	$newStatus = $data['newStatus']; // FA, FR, X, DR, FE
	$drRemarks = isset($data['drRemarks']) ? $data['drRemarks'] : '';
	$drRevertedRemarks = isset($data['drRevertedRemarks']) ? $data['drRevertedRemarks'] : '';
	$updatedBy = isset($data['updatedBy']) ? $data['updatedBy'] : '';
	$updateAccStatus = isset($data['updateAccStatus']) ? $data['updateAccStatus'] : false;
	$newAccStatus = isset($data['newAccStatus']) ? $data['newAccStatus'] : '';
	$result = array();
	
	try {
		$db = getConnection();
		
		// Build SQL based on whether we're updating dr_status or acc_status
		if ($updateAccStatus && !empty($newAccStatus)) {
			// Update acc_status
			$sql = "UPDATE training_accountability SET acc_status = :newAccStatus";
		} else {
			// Update dr_status (default behavior)
			$sql = "UPDATE training_accountability SET dr_status = :newStatus";
		}
		
		// Add appropriate date/user fields based on status
		switch($newStatus) {
		case 'FD': // For Discussion (submitted)
			$sql .= ", dr_remarks = :drRemarks, dr_created_at = GETDATE()";
			$message = 'Accountability plan submitted for discussion successfully';
			break;
		case 'FA': // For Approval (agreed)
			$sql .= ", dr_agree_date = GETDATE(), dr_approved_date = GETDATE()";
			$message = 'Accountability agreed and submitted for approval';
			break;
		case 'FR': // For Receiving (approved by reviewer)
			$sql .= ", dr_received_date = GETDATE()";
			$message = 'Accountability approved successfully';
			break;
		case 'X': // Completed (received by trainee)
			$sql .= ", dr_received_date = GETDATE()";
			$message = 'Accountability completed successfully';
			break;
		case 'DR': // Draft (saved or reverted)
			$sql .= ", dr_remarks = :drRemarks";
			if(!empty($updatedBy)) {
				// This is a revert action
				$sql .= ", dr_reverted_by = :updatedBy, dr_reverted_at = GETDATE(), dr_reverted_remarks = :drRevertedRemarks";
				$message = 'Accountability reverted to draft successfully';
			} else {
				// This is a regular draft save
				$message = 'Draft saved successfully';
			}
			break;
		case 'FE': // For Evaluation (reverted from FA)
			if ($updateAccStatus) {
				if(!empty($updatedBy)) {
					$sql .= ", dr_reverted_by = :updatedBy, dr_reverted_at = GETDATE(), dr_reverted_remarks = :drRevertedRemarks";
				}
				$message = 'Accountability reverted to For Evaluation successfully';
			} else {
				$message = 'Status updated successfully';
			}
			break;
		default:
			$message = 'Status updated successfully';
	}
	
	$sql .= " WHERE id = :accountabilityId";
	
	$stmt = $db->prepare($sql);
	
	if ($updateAccStatus && !empty($newAccStatus)) {
		$stmt->bindParam(':newAccStatus', $newAccStatus);
	} else {
		$stmt->bindParam(':newStatus', $newStatus);
	}
	
	$stmt->bindParam(':accountabilityId', $accountabilityId);
	
	if($newStatus === 'DR' || $newStatus === 'FD') {
		$stmt->bindParam(':drRemarks', $drRemarks);
	}
	
	if(($newStatus === 'DR' || $newStatus === 'FE') && !empty($updatedBy)) {
		$stmt->bindParam(':updatedBy', $updatedBy);
		$stmt->bindParam(':drRevertedRemarks', $drRevertedRemarks);
	}
	
	if($stmt->execute()){
		$result = array(
			'status' => 'success',
			'message' => $message
		);
		}
		
		$db = null;
		
	} catch(PDOException $e) {
		$result = array(
			'status' => 'error',
			'message' => $e->getMessage()
		);
	}
	
	echo json_encode(utf8ize($result));
}

// Update training accountability assessment
function updateTrainingAccountability(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	
	$accountabilityId = $data['accountabilityId'];
	$desired_result = isset($data['desired_result']) ? $data['desired_result'] : '';
	$desired_result_remarks = isset($data['desired_result_remarks']) ? $data['desired_result_remarks'] : '';
	$guidelines = isset($data['guidelines']) ? $data['guidelines'] : '';
	$guideline_remarks = isset($data['guideline_remarks']) ? $data['guideline_remarks'] : '';
	$resources = isset($data['resources']) ? $data['resources'] : '';
	$resources_remarks = isset($data['resources_remarks']) ? $data['resources_remarks'] : '';
	$accountability = isset($data['accountability']) ? $data['accountability'] : '';
	$accountability_remarks = isset($data['accountability_remarks']) ? $data['accountability_remarks'] : '';
	$consequence = isset($data['consequence']) ? $data['consequence'] : '';
	$consequence_remarks = isset($data['consequence_remarks']) ? $data['consequence_remarks'] : '';
	$negative = isset($data['negative']) ? $data['negative'] : '';
	$negative_remarks = isset($data['negative_remarks']) ? $data['negative_remarks'] : '';
	$overall_comments = isset($data['overall_comments']) ? $data['overall_comments'] : '';
	$acc_status = isset($data['status']) ? $data['status'] : 'FE';
	$acc_reverted_remarks = isset($data['acc_reverted_remarks']) ? $data['acc_reverted_remarks'] : null;
	$acc_reverted_by = isset($data['acc_reverted_by']) ? $data['acc_reverted_by'] : null;
	
	$result = array();
	
	try {
		$db = getConnection();
		
		// Build SQL dynamically based on whether revert fields are provided
		if ($acc_reverted_remarks !== null && $acc_reverted_by !== null) {
			$sql = "UPDATE training_accountability SET 
					desired_result = :desired_result,
					desired_result_remarks = :desired_result_remarks,
					guidelines = :guidelines,
					guideline_remarks = :guideline_remarks,
					resources = :resources,
					resources_remarks = :resources_remarks,
					accountability = :accountability,
					accountability_remarks = :accountability_remarks,
					consequence = :consequence,
					consequence_remarks = :consequence_remarks,
					negative = :negative,
					negative_remarks = :negative_remarks,
					overall_comments = :overall_comments,
					acc_status = :acc_status,
					acc_reverted_remarks = :acc_reverted_remarks,
					acc_reverted_by = :acc_reverted_by,
					acc_reverted_at = GETDATE()
					WHERE id = :accountabilityId";
		} else {
			$sql = "UPDATE training_accountability SET 
					desired_result = :desired_result,
					desired_result_remarks = :desired_result_remarks,
					guidelines = :guidelines,
					guideline_remarks = :guideline_remarks,
					resources = :resources,
					resources_remarks = :resources_remarks,
					accountability = :accountability,
					accountability_remarks = :accountability_remarks,
					consequence = :consequence,
					consequence_remarks = :consequence_remarks,
					negative = :negative,
					negative_remarks = :negative_remarks,
					overall_comments = :overall_comments,
					acc_status = :acc_status
					WHERE id = :accountabilityId";
		}
		
		$stmt = $db->prepare($sql);
		$stmt->bindParam(':desired_result', $desired_result);
		$stmt->bindParam(':desired_result_remarks', $desired_result_remarks);
		$stmt->bindParam(':guidelines', $guidelines);
		$stmt->bindParam(':guideline_remarks', $guideline_remarks);
		$stmt->bindParam(':resources', $resources);
		$stmt->bindParam(':resources_remarks', $resources_remarks);
		$stmt->bindParam(':accountability', $accountability);
		$stmt->bindParam(':accountability_remarks', $accountability_remarks);
		$stmt->bindParam(':consequence', $consequence);
		$stmt->bindParam(':consequence_remarks', $consequence_remarks);
		$stmt->bindParam(':negative', $negative);
		$stmt->bindParam(':negative_remarks', $negative_remarks);
		$stmt->bindParam(':overall_comments', $overall_comments);
		$stmt->bindParam(':acc_status', $acc_status);
		if ($acc_reverted_remarks !== null && $acc_reverted_by !== null) {
			$stmt->bindParam(':acc_reverted_remarks', $acc_reverted_remarks);
			$stmt->bindParam(':acc_reverted_by', $acc_reverted_by);
		}
		$stmt->bindParam(':accountabilityId', $accountabilityId);
		
		if($stmt->execute()){
			$result = array(
				'status' => 'success',
				'message' => 'Accountability assessment updated successfully'
			);
		} else {
			$result = array(
				'status' => 'error',
				'message' => 'Failed to update accountability assessment'
			);
		}
		
		$db = null;
		
	} catch(PDOException $e) {
		$result = array(
			'status' => 'error',
			'message' => $e->getMessage()
		);
	}
	
	echo json_encode(utf8ize($result));
}

// Get accountability notification counts - January 20, 2026
function getAccountabilityNotificationCounts(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	
	$emp_code = $app->request()->get('emp_code');
	
	try {
		$db = getConnection();
		
		// Count 1: My accountability (dr_status = 'FD' OR (dr_status = 'X' AND acc_status IN ('D', 'DR')) AND trainee_id = user)
		$myAccSql = "SELECT COUNT(*) as count 
					FROM training_accountability 
					WHERE (dr_status = 'FD' OR (dr_status = 'X' AND acc_status IN ('D', 'DR'))) 
					AND trainee_id = ?";
		$myAccStmt = $db->prepare($myAccSql);
		$myAccStmt->execute(array($emp_code));
		$myAccCount = $myAccStmt->fetch(PDO::FETCH_ASSOC)['count'];
		
		// Count 2: My personnel accountability (dr_status IN ('D', 'DR') OR acc_status = 'FE' AND div_head_id = user)
		$myPersonnelAccSql = "SELECT COUNT(*) as count 
							FROM training_accountability 
							WHERE (dr_status IN ('D', 'DR') OR acc_status = 'FE') 
							AND div_head_id = ?";
		$myPersonnelAccStmt = $db->prepare($myPersonnelAccSql);
		$myPersonnelAccStmt->execute(array($emp_code));
		$myPersonnelAccCount = $myPersonnelAccStmt->fetch(PDO::FETCH_ASSOC)['count'];
		
		// Total count = my accountability + my personnel accountability (FE already included in personnel count)
		$totalCount = $myAccCount + $myPersonnelAccCount;
		
		$result = array(
			'status' => 'success',
			'my_accountability_count' => (int)$myAccCount,
			'my_personnel_accountability_count' => (int)$myPersonnelAccCount,
			'total_count' => (int)$totalCount
		);
		
		$db = null;
		
	} catch(PDOException $e) {
		$result = array(
			'status' => 'error',
			'message' => $e->getMessage()
		);
	}
	
	echo json_encode($result);
}