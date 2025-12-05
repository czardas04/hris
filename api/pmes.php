<?php


function getPMESCompetencies(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$app_level = $data['app_level'];
	$id = $data['id'];

	$data = array();
	if($id == 0){
		$sql = "SELECT * FROM pmes_competencies WHERE app_level = ? ORDER BY ordering ASC";
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($app_level));

		while($row = $stmt->fetch()){
			//$data[] = $row;
			$data[] = array('id' => $row['id'], 'title' => $row['title'], 'remarks' => $row['remarks'], 'app_level' => $row['app_level'], 'selected' => false, 'weight' => 0, 'competency_id' => $row['id']);
		}
	}else{
		$sql = "SELECT a.id, b.title, b.remarks, b.remarks2, b.app_level, a.profile_id, a.competency_id, a.weight FROM pmes_profile_comp_weight a, pmes_competencies b WHERE a.competency_id = b.id AND a.profile_id = ? ORDER BY b.ordering ASC";
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($id));

		while($row = $stmt->fetch()){
			$data[] = $row;
		}
	}
	
	echo json_encode($data);
}

function getPMESRoles(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);
	$app_level = $data['app_level'];
	
	$data = array();
	$sql = "SELECT * FROM pmes_roles WHERE app_level = ? ORDER BY ordering ASC";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array($app_level));

	while($row = $stmt->fetch()){
		$data[] = $row;
		//$data[] = array('id' => $row['id'], 'title' => $row['title'], 'app_level' => $row['app_level'], 'selected' => false);
	}
	echo json_encode($data);
}

function getCompanyID($rtable, $rno){
	if($rtable == 'dept_code'){
		$table = "department_list";
	}else if($rtable == 'div_code'){
		$table = "division_list";
	}else if($rtable == 'sect_code'){
		$table = "section_list";
	}

	$sql = "SELECT comp_id FROM " . $table . " WHERE id = " . $rno;
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute();
	$row = $stmt->fetch();
	return $row['comp_id'];
}

// function getDepartmentList(){
// 	$app = Slim::getInstance();
// 	$app->response()->header("Content-Type", "application/json");
// 	$post = json_decode($app->request()->getBody());
// 	$data = get_object_vars($post);

// 	$rtable = $data['rtable'];
// 	$rno = $data['rno'];
// 	$id = $data['id'];

// 	$data = array();
// 	if($rtable == "company_code"){
// 		$comp_id = $rno;
// 	}else{
// 		$comp_id = getCompanyID($rtable, $rno);
// 	}
// 	//$sql = "SELECT id, d_name AS dept_name FROM department_list WHERE comp_id = ?";
// 	$sql = "SELECT id, dept_name FROM pmes_department WHERE comp_id LIKE '%" . $comp_id . "%'";
// 	$db = getConnection();
// 	$stmt = $db->prepare($sql);
// 	$stmt->execute(array($comp_id));
// 	$selectDepartment = false;

// 	if($id != 0){
// 		$selectDepartment = true;
// 	}

// 	if($stmt->rowCount() != 0) {
// 		$x = 0;
// 		while($row = $stmt->fetch()){
// 			if($selectDepartment){
// 				if($id == $row['id']){
// 					$data[] = array('id' => $row['id'], 'dept_name' => $row['dept_name'], 'selected' => true);
// 				}else{
// 					$data[] = array('id' => $row['id'], 'dept_name' => $row['dept_name'], 'selected' => false);
// 				}
// 			}else{
// 				if($x == 0){
// 					$data[] = array('id' => $row['id'], 'dept_name' => $row['dept_name'], 'selected' => true);
// 				}else{
// 					$data[] = array('id' => $row['id'], 'dept_name' => $row['dept_name'], 'selected' => false);
// 				}
				
// 			}
// 			$x++;
// 		}
// 	}
// 	echo json_encode($data);
// }

// function getDivisionList(){
// 	$app = Slim::getInstance();
// 	$app->response()->header("Content-Type", "application/json");
// 	$post = json_decode($app->request()->getBody());
// 	$data = get_object_vars($post);

// 	$dept_id = $data['id'];
// 	$div_id = $data['div_id'];
// 	$selectedDivision = false;
// 	$data = array();

// 	if($div_id != 0){
// 		$selectedDivision = true;
// 	}

// 	//$sql = "SELECT id, di_name AS div_name FROM division_list WHERE dept_id = " . $dept_id;
// 	$sql = "SELECT id, div_name FROM pmes_division WHERE dept_id = ?";
// 	$db = getConnection();
// 	$stmt = $db->prepare($sql);
// 	$stmt->execute(array($dept_id));

// 	if($stmt->rowCount() != 0) {
// 		$x = 0;
// 		while($row = $stmt->fetch()){
// 			if($selectedDivision){
// 				if($div_id == $row['id']){
// 					$data[] = array('id' => $row['id'], 'div_name' => $row['div_name'], 'selected' => true);
// 				}else{
// 					$data[] = array('id' => $row['id'], 'div_name' => $row['div_name'], 'selected' => false);
// 				}
// 			}else{
// 				if($x == 0){
// 					$data[] = array('id' => $row['id'], 'div_name' => $row['div_name'], 'selected' => true);
// 				}else{
// 					$data[] = array('id' => $row['id'], 'div_name' => $row['div_name'], 'selected' => false);
// 				}
// 			}
// 			$x++;
// 		}
// 	}
// 	echo json_encode($data);
// }

function getDepartmentList(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$rtable = $data['rtable'];
	$rno = $data['rno'];
	$id = $data['id'];

	$data = array();
	if($rtable == "company_code"){
		$comp_id = $rno;
	}else{
		$comp_id = getCompanyID($rtable, $rno);
	}
	//$sql = "SELECT id, d_name AS dept_name FROM department_list WHERE comp_id = ?";
	$sql = "SELECT id, d_name as dept_name FROM department_list WHERE comp_id LIKE '%" . $comp_id . "%'";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array($comp_id));
	$selectDepartment = false;

	if($id != 0){
		$selectDepartment = true;
	}

	if($stmt->rowCount() != 0) {
		$x = 0;
		while($row = $stmt->fetch()){
			if($selectDepartment){
				if($id == $row['id']){
					$data[] = array('id' => $row['id'], 'dept_name' => $row['dept_name'], 'selected' => true);
				}else{
					$data[] = array('id' => $row['id'], 'dept_name' => $row['dept_name'], 'selected' => false);
				}
			}else{
				if($x == 0){
					$data[] = array('id' => $row['id'], 'dept_name' => $row['dept_name'], 'selected' => true);
				}else{
					$data[] = array('id' => $row['id'], 'dept_name' => $row['dept_name'], 'selected' => false);
				}
				
			}
			$x++;
		}
	}
	echo json_encode($data);
}

function getDivisionList(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$dept_id = $data['id'];
	$div_id = $data['div_id'];
	$selectedDivision = false;
	$data = array();

	if($div_id != 0){
		$selectedDivision = true;
	}

	//$sql = "SELECT id, di_name AS div_name FROM division_list WHERE dept_id = " . $dept_id;
	$sql = "SELECT id, di_name as div_name FROM division_list WHERE dept_id = ?";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array($dept_id));

	if($stmt->rowCount() != 0) {
		$x = 0;
		while($row = $stmt->fetch()){
			if($selectedDivision){
				if($div_id == $row['id']){
					$data[] = array('id' => $row['id'], 'div_name' => $row['div_name'], 'selected' => true);
				}else{
					$data[] = array('id' => $row['id'], 'div_name' => $row['div_name'], 'selected' => false);
				}
			}else{
				if($x == 0){
					$data[] = array('id' => $row['id'], 'div_name' => $row['div_name'], 'selected' => true);
				}else{
					$data[] = array('id' => $row['id'], 'div_name' => $row['div_name'], 'selected' => false);
				}
			}
			$x++;
		}
	}
	echo json_encode($data);
}

function getDepartmentList2(){
	

	$data = array();

	//$sql = "SELECT id AS dept_id, d_name AS dept_name FROM department_list ORDER BY d_name ASC";
	//$sql = "SELECT id, dept_name FROM pmes_department ORDER BY dept_name ASC";

	$sql = "SELECT * FROM Company_list";

	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute();
	while($row = $stmt->fetch()){
		$db2 = null;
		$db2 = getConnection();
		$sql2 = "SELECT * FROM department_list WHERE comp_id LIKE '%" . $row['id'] . "%' ORDER BY d_name ASC";
		$stmt2 = $db2->prepare($sql2);
		$stmt2->execute();
		while($row2 = $stmt2->fetch()){
			$data[] = array(
				'id' => $row2['id'],
				'dept_name' => $row2['d_name'],
				'comp_prefix' => $row['comp_prefix']
			);
		}
	}

	echo json_encode($data);
}

function getDivisionList2(){
	/*$data = array();

	$sql = "SELECT id, div_name FROM pmes_division ORDER BY div_name ASC";

	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute();
	while($row = $stmt->fetch()){
		$data[] = $row;
	}*/

	$data = array();

	$sql = "SELECT * FROM Company_list";

	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute();
	while($row = $stmt->fetch()){
		$db2 = null;
		$db2 = getConnection();
		$sql2 = "SELECT a.* FROM division_list a, department_list b WHERE a.dept_id = b.id AND b.comp_id LIKE '%" . $row['id'] . "%' ORDER BY di_name ASC";
		$stmt2 = $db2->prepare($sql2);
		$stmt2->execute();
		while($row2 = $stmt2->fetch()){
			$data[] = array(
				'id' => $row2['id'],
				'dept_name' => $row2['di_name'],
				'comp_prefix' => $row['comp_prefix']
			);
		}
	}
	echo json_encode($data);
}


function getPositionList(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	//$div_id	= $data['id'];
	$dept_id = $data['id'];
	$pos_id = $data['pos_id'];
	$selectedPosition = false;
	$data = array();

	if($pos_id != 0){
		$selectedPosition = true;
	}

	//$sql = "SELECT id, Post_title as pos_title, dh, dvh, sh, dept_id, div_id FROM position_list WHERE dept_id = " . $dept_id;
	$sql = "SELECT id, Post_title as pos_title, dh, dvh, sh, dept_id, div_id FROM position_list ORDER BY pos_title ASC";

	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute();

	if($stmt->rowCount() != 0) {
		$x = 0;
		while($row = $stmt->fetch()){
			$level = 0;
			if($row['dh'] == 'Y' || $row['dvh'] == 'Y' || $row['sh'] == 'Y'){
				$level = 1;
			}
			if($selectedPosition){
				if($pos_id == $row['id']){
					$data[] = array('id' => $row['id'], 'pos_title' => $row['pos_title'], 'level' => $level, 'selected' => true, 'dept_id' => $row['dept_id'], 'div_id' => $row['div_id']);
				}else{
					$data[] = array('id' => $row['id'], 'pos_title' => $row['pos_title'], 'level' => $level, 'selected' => false, 'dept_id' => $row['dept_id'], 'div_id' => $row['div_id']);
				}
			}else{
				if($x == 0){
					$data[] = array('id' => $row['id'], 'pos_title' => $row['pos_title'], 'level' => $level, 'selected' => true, 'dept_id' => $row['dept_id'], 'div_id' => $row['div_id']);
				}else{
					$data[] = array('id' => $row['id'], 'pos_title' => $row['pos_title'], 'level' => $level, 'selected' => false, 'dept_id' => $row['dept_id'], 'div_id' => $row['div_id']);
				}
			}
			$x++;
		}
	}
	echo json_encode($data);
}



function getPositionList2(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	//$div_id	= $data['id'];
	$dept_id = $data['dept_id'];
	$div_id = $data['div_id'];
	$pos_id = $data['pos_id'];
	$selectedPosition = false;
	$data = array();

	// Get positions, but exclude those with sect_id that doesn't have a dept_id in section_list
	$sql = "SELECT pl.id, pl.Post_title as pos_title, pl.dh, pl.dvh, pl.sh, pl.dept_id, pl.div_id 
	        FROM position_list pl
	        WHERE pl.dept_id = ? AND pl.div_id = ?
	        AND (pl.sect_id IS NULL 
	             OR pl.sect_id IN (SELECT id FROM section_list WHERE dept_id IS NOT NULL))
	        ORDER BY pl.Post_title ASC";
	
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array($dept_id, $div_id));

	if($stmt->rowCount() != 0) {
			$x = 0;
			while($row = $stmt->fetch()){
				$level = 0;
				if($row['dh'] == 'Y' || $row['dvh'] == 'Y' || $row['sh'] == 'Y'){
					$level = 1;
				}
				if($selectedPosition){
					if($pos_id == $row['id']){
						$data[] = array('id' => $row['id'], 'pos_title' => $row['pos_title'], 'level' => $level, 'selected' => true, 'dept_id' => $row['dept_id'], 'div_id' => $row['div_id']);
					}else{
						$data[] = array('id' => $row['id'], 'pos_title' => $row['pos_title'], 'level' => $level, 'selected' => false, 'dept_id' => $row['dept_id'], 'div_id' => $row['div_id']);
					}
				}else{
					if($x == 0){
						$data[] = array('id' => $row['id'], 'pos_title' => $row['pos_title'], 'level' => $level, 'selected' => true, 'dept_id' => $row['dept_id'], 'div_id' => $row['div_id']);
					}else{
						$data[] = array('id' => $row['id'], 'pos_title' => $row['pos_title'], 'level' => $level, 'selected' => false, 'dept_id' => $row['dept_id'], 'div_id' => $row['div_id']);
					}
				}
			$x++;
		}
	}
	echo json_encode($data);
}
function saveProfile(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$profile = $data['profile'];
	$roles = $data['roles'];
	$competenciesList = $data['competenciesList'];

	date_default_timezone_set('Asia/Kuala_Lumpur');
	$timeNow = date("H:i:s");
	$dateNow = date("Y-m-d");
	$status = 'A';
	$data = array();
	$trxNo = "";
	foreach ($profile as $p) {
		$sql = "INSERT INTO pmes_position_profile(dept_id, dept_name, div_id, div_name, position_id, position_name, position_summary, app_level, created_by_id, created_by_name, created_date, created_time, status, transaction_no, dcrf) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
		$db = getConnection();
		$stmt = $db->prepare($sql);

		$dept_id = (int)$p->dept_id;
		$dept_name = $p->dept_name;
		$div_id = (int)$p->div_id;
		$div_name = $p->div_name;
		$pos_id = (int)$p->pos_id;
		$pos_title = $p->pos_title;
		$position_summary = $p->position_summary;
		$level = (int)$p->level;
		$created_by_id = $p->created_by_id;
		$created_by_name = $p->created_by_name;
		$trxNo = $p->created_by_id . date("YmdHis");
		$dcrf = $p->dcrf;

		try{
			if($stmt->execute(array($dept_id, $dept_name, $div_id, $div_name, $pos_id, $pos_title, $position_summary, $level, $created_by_id, $created_by_name, $dateNow, $timeNow, 'A', $trxNo, $dcrf))){
				//proceed to next insert
				$roleIndex = 0;
				foreach ($roles as $role) {
					$role_id = (int)$role->id;
					$roleIndex = $roleIndex + 1;
					$activityIndex = 0;
					$activities = $role->activities;
					foreach ($activities as $activity) {
						$sql = "INSERT INTO pmes_profile_activities(role_id, work_activity, enabling_output, terminal_output, transaction_no, activity_reference) VALUES(?, ?, ?, ?, ?, ?)";
						$db = null;
						$db = getConnection();
						$stmt = $db->prepare($sql);

						$activityIndex = $activityIndex + 1;
						$work_activity = $activity->workActivity;
						$enabling_output = $activity->enablingOutput;
						$terminal_output = $activity->terminalOutput;
						$activity_reference = $trxNo . '-' . $role_id . $activityIndex;
						
						if($stmt->execute(array($role_id, $work_activity, $enabling_output, $terminal_output, $trxNo, $activity_reference))){
							//proceed to next insert
							$competencies = $activity->competencies;
							foreach($competencies as $competency){
								$sql = "INSERT INTO pmes_profile_competencies(competency_id, selected, activity_reference) VALUES(?, ?, ?)";
								$db = null;
								$db = getConnection();
								$stmt = $db->prepare($sql);

								$competency_id = (int)$competency->competency_id;
								$selected = 0;
								if($competency->selected){
									$selected = 1;
								}
								
								$stmt->execute(array($competency_id, $selected, $activity_reference));
							}
						}
					}

				}
			}

			/*Insert competency weights*/
			$sql = "SELECT id FROM pmes_position_profile WHERE transaction_no = ?";
			$db = null;
			$db = getConnection();
			$stmt = $db->prepare($sql);
			if($stmt->execute(array($trxNo))){
				if ($stmt->rowCount() != 0) {
					$row = $stmt->fetch();
					$pmesID = (int)$row["id"];
					foreach ($competenciesList as $compList) {
						$sql = "INSERT INTO pmes_profile_comp_weight(profile_id, competency_id, weight) VALUES(?, ?, ?)";
						$db = null;
						$db = getConnection();
						$stmt = $db->prepare($sql);
						$competency_id = (int)$compList->competency_id;
						$weight = floatval($compList->weight);
						$stmt->execute(array($pmesID, $competency_id, $weight));
					}
				}
			}

			$sql = "SELECT id FROM pmes_position_profile WHERE transaction_no = ?";
			$db = null;
			$db = getConnection();
			$stmt = $db->prepare($sql);
			if($stmt->execute(array($trxNo))){
				$row = $stmt->fetch();
				$data[] = array('message' => 'success', 'profileID' => $row['id'], 'trxNo' => $trxNo);
			}
		}catch(PDOException $e){
			$data[] = array('message' => 'Error: ' . $e);
		}
		
	}

	echo json_encode($data);
}

function submitProfile(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$profile = $data['profile'];
	$roles = $data['roles'];
	$competenciesList = $data['competenciesList'];

	date_default_timezone_set('Asia/Kuala_Lumpur');
	$timeNow = date("H:i:s");
	$dateNow = date("Y-m-d");
	$status = 'FA';
	$data = array();
	$trxNo = "";
	foreach ($profile as $p) {
		$sql = "INSERT INTO pmes_position_profile(dept_id, dept_name, div_id, div_name, position_id, position_name, position_summary, app_level, created_by_id, created_by_name, created_date, created_time, status, transaction_no, dcrf) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
		$db = getConnection();
		$stmt = $db->prepare($sql);

		$dept_id = (int)$p->dept_id;
		$dept_name = $p->dept_name;
		$div_id = (int)$p->div_id;
		$div_name = $p->div_name;
		$pos_id = (int)$p->pos_id;
		$pos_title = $p->pos_title;
		$position_summary = $p->position_summary;
		$level = (int)$p->level;
		$created_by_id = $p->created_by_id;
		$created_by_name = $p->created_by_name;
		$trxNo = $p->created_by_id . date("YmdHis");
		$dcrf = $p->dcrf;

		try{
			if($stmt->execute(array($dept_id, $dept_name, $div_id, $div_name, $pos_id, $pos_title, $position_summary, $level, $created_by_id, $created_by_name, $dateNow, $timeNow, 'FA', $trxNo, $dcrf))){
				//proceed to next insert
				$roleIndex = 0;
				foreach ($roles as $role) {
					$role_id = (int)$role->id;
					$roleIndex = $roleIndex + 1;
					$activityIndex = 0;
					$activities = $role->activities;
					foreach ($activities as $activity) {
						$sql = "INSERT INTO pmes_profile_activities(role_id, work_activity, enabling_output, terminal_output, transaction_no, activity_reference) VALUES(?, ?, ?, ?, ?, ?)";
						$db = null;
						$db = getConnection();
						$stmt = $db->prepare($sql);

						$activityIndex = $activityIndex + 1;
						$work_activity = $activity->workActivity;
						$enabling_output = $activity->enablingOutput;
						$terminal_output = $activity->terminalOutput;
						$activity_reference = $trxNo . '-' . $role_id . $activityIndex;
						
						if($stmt->execute(array($role_id, $work_activity, $enabling_output, $terminal_output, $trxNo, $activity_reference))){
							//proceed to next insert
							$competencies = $activity->competencies;
							foreach($competencies as $competency){
								$sql = "INSERT INTO pmes_profile_competencies(competency_id, selected, activity_reference) VALUES(?, ?, ?)";
								$db = null;
								$db = getConnection();
								$stmt = $db->prepare($sql);

								$competency_id = (int)$competency->competency_id;
								$selected = 0;
								if($competency->selected){
									$selected = 1;
								}
								
								if($stmt->execute(array($competency_id, $selected, $activity_reference))){
									$data = array('message' => 'Success');
								}
							}
						}
					}

				}
			}

			/*Insert competency weights*/
			$sql = "SELECT id FROM pmes_position_profile WHERE transaction_no = ?";
			$db = null;
			$db = getConnection();
			$stmt = $db->prepare($sql);
			if($stmt->execute(array($trxNo))){
				if ($stmt->rowCount() != 0) {
					$row = $stmt->fetch();
					$pmesID = (int)$row["id"];
					foreach ($competenciesList as $compList) {
						$sql = "INSERT INTO pmes_profile_comp_weight(profile_id, competency_id, weight) VALUES(?, ?, ?)";
						$db = null;
						$db = getConnection();
						$stmt = $db->prepare($sql);
						$competency_id = (int)$compList->competency_id;
						$weight = floatval($compList->weight);
						$stmt->execute(array($pmesID, $competency_id, $weight));
					}
				}
			}

		}catch(PDOException $e){
			$data[] = array('message' => 'Error: ' . $e);
		}
		
	}

	echo json_encode($data);
}

function getPMESList(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$emp_code = $data['emp_code'];
	$status = $data['status'];
	$data = array();
	//$sql = "SELECT * FROM pmes_position_profile WHERE created_by_id = ? and status = ? ORDER BY id DESC";
	$sql = "SELECT DISTINCT a.* FROM pmes_position_profile a, pmes_position_profile_series b WHERE a.id = b.profile_id AND b.profile_status = ? AND (a.created_by_id = ? OR b.updated_by_id = ?) and a.status = ? ORDER BY a.id DESC";
	$db = null;
	$db = getConnection();
	$stmt = $db->prepare($sql);

	try{
		if($stmt->execute(array($status, $emp_code, $emp_code, $status))){
			if ($stmt->rowCount() != 0) {
				while ($row = $stmt->fetch()) {
					$sql2 = "SELECT * FROM pmes_position_profile_series WHERE profile_id = ? AND remarks <> '' ORDER BY id DESC";
					$db2 = null;
					$db2 = getConnection();
					$stmt2 = $db2->prepare($sql2);
					$stmt2->execute(array($row['id']));
					$remarks = "";
					if ($stmt2->rowCount() != 0) {
						$row2 = $stmt2->fetch();
						$remarks = $row2['remarks'];
					}
					//$data[] = $row;
					$data[] = array(
								'id' => $row['id'], 
								'position_id' => $row['position_id'], 
								'position_name' => $row['position_name'], 
								'created_date' => $row['created_date'], 
								'status' => $row['status'], 
								'app_level' => $row['app_level'],
								'dcrf' => $row['dcrf'],
								'remarks' => $remarks,
							);
				}
			}
		}
	}catch(PDOException $e){
		$data[] = array('message' => 'Error: ' . $e);
	}
	
	echo json_encode($data);
}

function getProfileAssignee(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$id = $data['id'];
	$data = array();
	$sql = "SELECT TOP 1 * FROM pmes_position_profile_series WHERE profile_id = ? ORDER BY id DESC";
	$db = null;
	$db = getConnection();
	$stmt = $db->prepare($sql);
	try{
		$stmt->execute(array($id));
		$row = $stmt->fetch();
		$data[] = $row;

	}catch(PDOException $e){
		$data[] = array('message' => 'Error: ' . $e);
	}

	echo json_encode($data);
}

// function getDeptPosProfile(){
// 	$app = Slim::getInstance();   
// 	$app->response()->header("Content-Type", "application/json");
// 	$post = json_decode($app->request()->getBody());
// 	$data = get_object_vars($post);

// 	$emp_code = $data['emp_code'];
// 	$status = $data['status'];
// 	$data = array();

// 	try{
// 		$sql = "SELECT pmes_dept FROM employee_record WHERE emp_code = ?";
// 		$db = null;
// 		$db = getConnection();
// 		$stmt = $db->prepare($sql);
// 		if($stmt->execute(array($emp_code))){
// 			$row = $stmt->fetch();
// 			//$sql = "SELECT * FROM pmes_position_profile WHERE dept_id = ? and status = ? ORDER BY id DESC";
// 			$sql = "SELECT a.*, b.updated_date, b.updated_time, a.position_name + ' ' + CAST(b.updated_date AS varchar(10)) + ' | ' + CAST(b.updated_time AS varchar(10)) AS positionTitle FROM pmes_position_profile a, pmes_position_profile_series b WHERE a.id = b.profile_id AND b.profile_status = ? AND a.dept_id = ? and a.status = ? ORDER BY id DESC";
// 			$db = null;
// 			$db = getConnection();
// 			$stmt = $db->prepare($sql);
// 			if($stmt->execute(array($status, $row['pmes_dept'], $status))){
// 				if ($stmt->rowCount() != 0) {
// 					while ($row = $stmt->fetch()) {
// 						$data[] = $row;
// 					}
// 				}
// 			}
// 		}

// 	}catch(PDOException $e){
// 		$data[] = array('message' => 'Error: ' . $e);
// 	}
	
// 	echo json_encode($data);
// }

function getDeptPosProfile(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$emp_code = $data['emp_code'];
	$status = $data['status'];
	$data = array();

	try{
		$sql = "SELECT pmes_dept,dept_code FROM employee_record WHERE emp_code = ?";
		$db = null;
		$db = getConnection();
		$stmt = $db->prepare($sql);
		if($stmt->execute(array($emp_code))){
			$row = $stmt->fetch();
			//$sql = "SELECT * FROM pmes_position_profile WHERE dept_id = ? and status = ? ORDER BY id DESC";
			$sql = "SELECT a.*, b.updated_date, b.updated_time, a.position_name + ' ' + CAST(b.updated_date AS varchar(10)) + ' | ' + CAST(b.updated_time AS varchar(10)) AS positionTitle FROM pmes_position_profile a, pmes_position_profile_series b WHERE a.id = b.profile_id AND b.profile_status = ? AND a.dept_id IN (?, ?) AND a.status = ? ORDER BY id DESC";
			$db = null;
			$db = getConnection();
			$stmt = $db->prepare($sql);
			if($stmt->execute(array($status, $row['pmes_dept'], $row['dept_code'], $status))){
				if ($stmt->rowCount() != 0) {
					while ($row = $stmt->fetch()) {
						$data[] = $row;
					}
				}
			}
		}

	}catch(PDOException $e){
		$data[] = array('message' => 'Error: ' . $e);
	}
	
	echo json_encode($data);
}

function getPMESPositionProfile(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$id = $data['id'];
	$data = array();

	$sql = "SELECT * FROM pmes_position_profile WHERE id = ?";
	$db = null;
	$db = getConnection();
	$stmt = $db->prepare($sql);

	try{
		if($stmt->execute(array($id))){
			$row = $stmt->fetch();
			$data[] = $row;
		}
	}catch(PDOException $e){
		$data[] = array('message' => 'Error: ' . $e);
	}
	
	echo json_encode($data);
}

function getPMESProfileWorkActivity(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$role_id = $data['role_id'];
	$transaction_no = $data['transaction_no'];

	$data = array();

	$sql = "SELECT * FROM pmes_profile_activities WHERE role_id = ? AND transaction_no = ?";
	$db = null;
	$db = getConnection();
	$stmt = $db->prepare($sql);

	try{
		if($stmt->execute(array($role_id, $transaction_no))){
			if ($stmt->rowCount() != 0) {
				while ($row = $stmt->fetch()) {
					$sql2 = "SELECT a.id, a.selected, a.activity_reference, b.title, b.remarks, a.competency_id FROM pmes_profile_competencies a, pmes_competencies b WHERE a.competency_id = b.id AND a.activity_reference = ? ORDER BY b.ordering ASC";
					$db2 = null;
					$db2 = getConnection();
					$stmt2 = $db2->prepare($sql2);
					$stmt2->execute(array($row['activity_reference']));
					$competencies = array();
					while($row2 = $stmt2->fetch()){
						$selected = false;
						if($row2['selected'] == 1){
							$selected = true;
						}
						$competencies[] = array('id' => $row2['id'], 'selected' => $selected, 'activity_reference' => $row2['activity_reference'], 'title' => $row2['title'], 'remarks' => $row2['remarks'], 'competency_id' => $row2['competency_id']);
					}

					$data[] = array('id' => $row['id'], 'role_id' => $row['role_id'], 'work_activity' => $row['work_activity'], 'enabling_output' => $row['enabling_output'], 'terminal_output' => $row['terminal_output'], 'competencies' => $competencies);
				}
			}
		}
	}catch(PDOException $e){
		$data[] = array('message' => 'Error: ' . $e);
	}

	echo json_encode($data);
}

function saveCurrentProfile(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$profile_id = $data['profile_id'];
	$profile = $data['profile'];
	$roles = $data['roles'];
	$competenciesList = $data['competenciesList'];

	date_default_timezone_set('Asia/Kuala_Lumpur');
	$timeNow = date("H:i:s");
	$dateNow = date("Y-m-d");
	$data = array();
	
	foreach ($profile as $p) {
		$sql = "UPDATE pmes_position_profile SET dept_id = ?, dept_name = ?, div_id = ?, div_name = ?, position_id = ?, position_name = ?, position_summary = ?, app_level = ?, dcrf = ? WHERE id = ?";
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$dept_id = (int)$p->dept_id;
		$dept_name = $p->dept_name;
		$div_id = (int)$p->div_id;
		$div_name = $p->div_name;
		$pos_id = (int)$p->pos_id;
		$pos_title = $p->pos_title;
		$position_summary = $p->position_summary;
		$level = (int)$p->level;
		$trxNo = $p->transaction_no;
		$dcrf = $p->dcrf;
		try{
			if($stmt->execute(array($dept_id, $dept_name, $div_id, $div_name, $pos_id, $pos_title, $position_summary, $level, $dcrf, $profile_id))){
				//proceed to next insert
				$roleIndex = 0;
				foreach ($roles as $role) {
					$role_id = (int)$role->id;
					$roleIndex = $roleIndex + 1;
					$activityIndex = 0;
					$activities = $role->activities;
					foreach ($activities as $activity) {
						$activityIndex = $activityIndex + 1;
						$work_activity = $activity->workActivity;
						$enabling_output = $activity->enablingOutput;
						$terminal_output = $activity->terminalOutput;
						$activity_reference = $trxNo . '-' . $role_id . $activityIndex;
						$activity_id = $activity->id;

						$sql = "SELECT COUNT(*) AS countExist FROM pmes_profile_activities WHERE activity_reference = ?";
						$db = null;
						$db = getConnection();
						$stmt = $db->prepare($sql);
						$stmt->execute(array($activity_reference));
						$checkActivity = $stmt->fetch();
						if($checkActivity['countExist'] == 0){
							$sql = "INSERT INTO pmes_profile_activities(role_id, work_activity, enabling_output, terminal_output, transaction_no, activity_reference) VALUES(?, ?, ?, ?, ?, ?)";
							$db = null;
							$db = getConnection();
							$stmt = $db->prepare($sql);

							if($stmt->execute(array($role_id, $work_activity, $enabling_output, $terminal_output, $trxNo, $activity_reference))){
								//proceed to next insert
								$competencies = $activity->competencies;
								foreach($competencies as $competency){
									$sql = "INSERT INTO pmes_profile_competencies(competency_id, selected, activity_reference) VALUES(?, ?, ?)";
									$db = null;
									$db = getConnection();
									$stmt = $db->prepare($sql);

									$competency_id = (int)$competency->competency_id;
									$selected = 0;
									if($competency->selected){
										$selected = 1;
									}
									$stmt->execute(array($competency_id, $selected, $activity_reference));
								}
							}else{

							}
						}else{
							$sql = "UPDATE pmes_profile_activities SET role_id = ?, work_activity =?, enabling_output = ?, terminal_output = ? WHERE activity_reference = ?";
							$db = null;
							$db = getConnection();
							$stmt = $db->prepare($sql);
							
							if($stmt->execute(array($role_id, $work_activity, $enabling_output, $terminal_output, $activity_reference))){
								//proceed to next update
								$competencies = $activity->competencies;
								foreach($competencies as $competency){

									$sql = "UPDATE pmes_profile_competencies SET selected = ? WHERE competency_id = ? AND activity_reference = ?";
									$db = null;
									$db = getConnection();
									$stmt = $db->prepare($sql);

									$competency_id = (int)$competency->competency_id;
									$selected = 0;
									if($competency->selected){
										$selected = 1;
									}
									$stmt->execute(array($selected, $competency_id, $activity_reference));
								}
							}
						}
						/*if($activity_id == 0){
							$sql = "INSERT INTO pmes_profile_activities(role_id, work_activity, enabling_output, terminal_output, transaction_no, activity_reference) VALUES(?, ?, ?, ?, ?, ?)";
							$db = null;
							$db = getConnection();
							$stmt = $db->prepare($sql);

							if($stmt->execute(array($role_id, $work_activity, $enabling_output, $terminal_output, $trxNo, $activity_reference))){
								//proceed to next insert
								$competencies = $activity->competencies;
								foreach($competencies as $competency){
									$sql = "INSERT INTO pmes_profile_competencies(competency_id, selected, activity_reference) VALUES(?, ?, ?)";
									$db = null;
									$db = getConnection();
									$stmt = $db->prepare($sql);

									$competency_id = (int)$competency->id;
									$selected = 0;
									if($competency->selected){
										$selected = 1;
									}
									$stmt->execute(array($competency_id, $selected, $activity_reference));
								}
							}else{

							}
						}else{
							$sql = "UPDATE pmes_profile_activities SET role_id = ?, work_activity =?, enabling_output = ?, terminal_output = ? WHERE id = ?";
							$db = null;
							$db = getConnection();
							$stmt = $db->prepare($sql);
							
							if($stmt->execute(array($role_id, $work_activity, $enabling_output, $terminal_output, $activity_id))){
								//proceed to next update
								$competencies = $activity->competencies;
								foreach($competencies as $competency){

									$sql = "UPDATE pmes_profile_competencies SET selected = ? WHERE id = ?";
									$db = null;
									$db = getConnection();
									$stmt = $db->prepare($sql);

									$competency_id = (int)$competency->id;
									$selected = 0;
									if($competency->selected){
										$selected = 1;
									}
									$stmt->execute(array($selected, $competency_id));
								}
							}
						}*/
						
						
					}

				}
			}

			/*Insert competency weights*/
			foreach ($competenciesList as $compList) {
				$sql = "UPDATE pmes_profile_comp_weight SET weight = ? WHERE profile_id = ? AND competency_id = ?";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$competency_id = (int)$compList->competency_id;

				$weight = floatval($compList->weight);
				$stmt->execute(array($weight, $profile_id, $competency_id));
			}
			$data[] = array('message' => 'success', 'profileID' => $profile_id);

		}catch(PDOException $e){
			$data[] = array('message' => 'Error: ' . $e);
		}
		
	}

	echo json_encode($data);
}

/*function PMESProfileChangeStatus(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$profile_id = $data['profile_id'];
	$status = $data['status'];
	$updated_by_id = $data['updated_by_id'];
	$updated_by_name = $data['updated_by_name'];
	$remarks = $data['remarks'];

	$category = ['category'];
	$assignee = "";

	date_default_timezone_set('Asia/Kuala_Lumpur');
	$timeNow = date("H:i:s");
	$dateNow = date("Y-m-d");
	$status2 = "";
	$subject = "";
	$message = "";
	$data = array();
	$sql = "UPDATE pmes_position_profile SET status = ?, updated_by_id = ?, updated_by_name = ? WHERE id = ?";
	try{
		$db = null;
		$db = getConnection();
		$stmt = $db->prepare($sql);
		if($status == 'D'){
			$status2 = 'A';
		}else{
			$status2 = $status;
		}
		if($stmt->execute(array($status2, $updated_by_id, $updated_by_name, $profile_id))){

			if($status == "FA"){
				$assignee = getHead($updated_by_id);
			}else{
				$assignee = $updated_by_id;
			}
			$sql = "SELECT TOP 1 updated_by_id FROM pmes_position_profile_series WHERE profile_id = ? ORDER BY id DESC";
			$db = null;
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute(array($profile_id));
			$row = $stmt->fetch();
			$lastUpdate = $row['updated_by_id'];

			$sql = "INSERT INTO pmes_position_profile_series(profile_id, profile_status, updated_by_id, updated_by_name, updated_date, updated_time, remarks, assignee) VALUES(?, ?, ?, ?, ?, ?, ?, ?)";
			$db = null;
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute(array($profile_id, $status2, $updated_by_id, $updated_by_name, $dateNow, $timeNow, $remarks, $assignee));

			//email notification
			$sql = "SELECT position_name, created_by_name, dept_name, status FROM pmes_position_profile WHERE id = ?";
			$db = null;
			$db = getConnection();
			$stmt = $db->prepare($sql);
			if($stmt->execute(array($profile_id))){
				$row = $stmt->fetch();
				if($category == "position-profile"){
					if($status == "FA"){
						$subject = "PMES: Approval Required for a Position Profile";
						$message = "<html>
										<body>
											<h3><strong>Hi, there!</strong></h3>
											<p>Your approval is required for the following position profile: </p><br/>
											<strong>Requester: </strong> &nbsp; " . $updated_by_name . " <br/>
											<strong>Position Title: </strong> &nbsp; " . $row['position_name'] . " <br/>
											<strong>Department: </strong> &nbsp; " . $row['dept_name'] . " <br/><br/>
											The details of the Position Profile can be viewed at <a href='http://192.168.1.11/HRIS-Plus-Version-2.0/#/pmes/position-profile'>HRIS+ PMES Position Profile</a><br/><br/>
											<i>This is a system-generated notice. No need to reply.</i>
										</body>
									</html>";
					}else{
						$subject = "PMES: Action Taken on Position Profile";
						$message = "<html>
										<body>
											<h3><strong>Hi, there!</strong></h3>
											<p>FYI, action was taken in the approval request for the following Position Profile:</p><br/>
											<strong>Position Title: </strong> &nbsp; " . $row['position_name'] . " <br/>
											<strong>Department: </strong> &nbsp; " . $row['dept_name'] . " <br/><br/>
											<strong>Approval Sent To: </strong> &nbsp; " . $updated_by_name . " <br/>
											<strong>Action Approval: </strong> &nbsp; " . statusDescription($status) . " <br/>
											<strong>Action Date: </strong> &nbsp; " . $dateNow . " - " . $timeNow . " <br/>
											<strong>Comments: </strong> &nbsp; " . $remarks . " <br/>
											The details of the Position Profile can be viewed at <a href='http://192.168.1.11/HRIS-Plus-Version-2.0/#/pmes/position-profile'>HRIS+ PMES Position Profile</a><br/><br/>
											<i>This is a system-generated notice. No need to reply.</i>
										</body>
									</html>";
						$updated_by_id = $lastUpdate;
					}
				}else{
					$subject = "PMES: Approval Required for a Performance Evaluation";
				}

				if(PMESEmailNotification($updated_by_id, $subject, $message, $status) == "success"){
					$data[] = array('message' => 'success');
				}else{
					$data[] = array('message' => 'failed');
				}
				
			}
		}

	}catch(PDOException $e){
		$data[] = array('message' => 'Error: ' . $e);
	}

	echo json_encode($data);
}*/

function PMESProfileChangeStatus(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$profile_id = $data['profile_id'];
	$status = $data['status'];
	$updated_by_id = $data['updated_by_id'];
	$updated_by_name = $data['updated_by_name'];
	$remarks = $data['remarks'];

	$category = $data['category'];

	$assignee = $data['approver'];

	date_default_timezone_set('Asia/Kuala_Lumpur');
	$timeNow = date("H:i:s");
	$dateNow = date("Y-m-d");
	$status2 = "";
	$subject = "";
	$message = "";
	$data = array();
	$sql = "UPDATE pmes_position_profile SET status = ?, updated_by_id = ?, updated_by_name = ? WHERE id = ?";
	try{
		$db = null;
		$db = getConnection();
		$stmt = $db->prepare($sql);
		if($status == 'D'){
			$status2 = 'A';
		}else{
			$status2 = $status;
		}
		if($stmt->execute(array($status2, $updated_by_id, $updated_by_name, $profile_id))){

			/*if($status == "FA"){
				$assignee = getHead($updated_by_id);
			}else{
				$assignee = $updated_by_id;
			}*/
			//update last FA status
			if($status == 'FA' || $status == 'D' || $status == 'X'){
				$sql = "UPDATE pmes_position_profile_series SET profile_status = '' WHERE profile_id = ? AND profile_status = 'FA'";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$stmt->execute(array($profile_id));
			}
			

			$sql = "SELECT TOP 1 updated_by_id FROM pmes_position_profile_series WHERE profile_id = ? ORDER BY id DESC";
			$db = null;
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute(array($profile_id));
			$row = $stmt->fetch();
			$lastUpdate = $row['updated_by_id'];

			$sql = "INSERT INTO pmes_position_profile_series(profile_id, profile_status, updated_by_id, updated_by_name, updated_date, updated_time, remarks, assignee) VALUES(?, ?, ?, ?, ?, ?, ?, ?)";
			$db = null;
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute(array($profile_id, $status2, $updated_by_id, $updated_by_name, $dateNow, $timeNow, $remarks, $assignee));

			//email notification
			$sql = "SELECT position_name, created_by_name, dept_name, status FROM pmes_position_profile WHERE id = ?";
			$db = null;
			$db = getConnection();
			$stmt = $db->prepare($sql);
			if($stmt->execute(array($profile_id))){
				$row = $stmt->fetch();
				if($category == "position-profile"){
					if($status == "FA"){
						$subject = "HRIS+ PMES: Approval Required for a Position Profile";
						$message = "<html>
										<body>
											<h3><strong>Hi, there!</strong></h3>
											<p>Your approval is required for the following position profile: </p><br/>
											<strong>Requester: </strong> &nbsp; " . $updated_by_name . " <br/>
											<strong>Position Title: </strong> &nbsp; " . $row['position_name'] . " <br/>
											<strong>Department: </strong> &nbsp; " . $row['dept_name'] . " <br/><br/>
											The details of the Position Profile can be viewed at <a href='http://hris.aspacphils.com.ph/HRIS-Plus-Version-2.0/#/pmes/position-profile'>HRIS+ PMES Position Profile</a><br/><br/>
											<i>This is a system-generated notice. No need to reply.</i>
										</body>
									</html>";
					}else{
						$subject = "HRIS+ PMES: Action Taken on Position Profile";
						$message = "<html>
										<body>
											<h3><strong>Hi, there!</strong></h3>
											<p>FYI, action was taken in the approval request for the following Position Profile:</p><br/>
											<strong>Position Title: </strong> &nbsp; " . $row['position_name'] . " <br/>
											<strong>Department: </strong> &nbsp; " . $row['dept_name'] . " <br/><br/>
											<strong>Approval Sent To: </strong> &nbsp; " . $updated_by_name . " <br/>
											<strong>Action Approval: </strong> &nbsp; " . statusDescription($status) . " <br/>
											<strong>Action Date: </strong> &nbsp; " . $dateNow . " - " . $timeNow . " <br/>
											<strong>Comments: </strong> &nbsp; " . $remarks . " <br/>
											The details of the Position Profile can be viewed at <a href='http://hris.aspacphils.com.ph/HRIS-Plus-Version-2.0/#/pmes/position-profile'>HRIS+ PMES Position Profile</a><br/><br/>
											<i>This is a system-generated notice. No need to reply.</i>
										</body>
									</html>";
						$updated_by_id = $lastUpdate;
					}
				}else{
					$subject = "HRIS+ PMES: Approval Required for a Performance Evaluation";
				}

				if(PMESEmailNotification($updated_by_id, $subject, $message, $status, '', $assignee) == "success"){
					$data[] = array('message' => 'success');
				}else{
					$data[] = array('message' => 'failed');
				}
				
			}
		}

	}catch(PDOException $e){
		$data[] = array('message' => 'Error: ' . $e);
	}

	echo json_encode($data);
}

function statusDescription($status_type){
	if($status_type == 'FA'){
		return "FOR APPROVAL";
	}else if($status_type == 'A'){
		return "DRAFT";
	}else if($status_type == 'D'){
		return "DISAPPROVED";
	}else if($status_type == 'FD'){
		return "APPROVED - FOR DISCUSSION";
	}else if($status_type == 'X'){
		return "APPROVED - DISCUSSED";
	}else if($status_type == 'F'){
		return "FINALIZED";
	}else{
		return "";
	}

}

function deletePMESWorkActivity(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$activity_reference = $data['activity_reference'];
	$data = array();
	$sql = "DELETE pmes_profile_activities WHERE activity_reference = ?";
	try{
		$db = null;
		$db = getConnection();
		$stmt = $db->prepare($sql);
		if($stmt->execute(array($activity_reference))){
			$sql = "DELETE pmes_profile_competencies WHERE activity_reference = ?";
			$db = null;
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute(array($activity_reference));
			$data[] = array('message' => 'success');
		}
	}catch(PDOException $e){
		$data[] = array('message' => 'Error: ' . $e);
	}
	echo json_encode($data);
}

function deleteWorkActivity(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$id = $data['id'];
	$data = array();
	$sql = "SELECT activity_reference FROM pmes_profile_activities WHERE id = ?";
	try{
		$db = null;
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($id));
		$row = $stmt->fetch();
		$activity_reference = $row['activity_reference'];

		$sql = "DELETE pmes_profile_activities where activity_reference = ?";
		$db = null;
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($activity_reference));

		$sql = "DELETE pmes_profile_competencies where activity_reference = ?";
		$db = null;
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($activity_reference));
		$data[] = array('message' => 'success');
	}catch(PDOException $e){
		$data[] = array('message' => 'Error: ' . $e);
	}

	echo json_encode($data);
}


function getPMESMyApproval(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$rtable = $data['rtable'];
	$rno = $data['rno'];
	$userID = $data['userID'];
	$status = $data['status'];
	//$emps = getMyHeads($rtable, $rno, $userID);
	$data = array();
	//$sql = "SELECT * FROM pmes_position_profile WHERE updated_by_id IN (" . $emps  . ") AND status = '" . $status . "' ORDER BY id DESC";
	$sql = "SELECT DISTINCT b.* FROM pmes_position_profile_series a, pmes_position_profile b WHERE a.profile_id = b.id AND a.profile_status = 'FA' AND b.status = 'FA' AND a.assignee = ?";
	try{
		$db = null;
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($userID));
		while($row = $stmt->fetch()){
			$data[] = $row;
		}
	}catch(PDOException $e){
		$data[] = array('message' => 'Error: ' . $e);
	}
	echo json_encode($data);

}

// function getApprovedPositionProfiles(){
// 	$app = Slim::getInstance();
// 	$app->response()->header("Content-Type", "application/json");
// 	$post = json_decode($app->request()->getBody());
// 	$data = get_object_vars($post);

// 	$userID = $data['userID'];
// 	$status = $data['status'];

// 	$data = array();
// 	$sql = "SELECT pmes_dept FROM employee_record WHERE emp_code = ?";

// 	try{
// 		$db = null;
// 		$db = getConnection();
// 		$stmt = $db->prepare($sql);
// 		$stmt->execute(array($userID));
// 		$row = $stmt->fetch();
// 		$dept_id = $row['pmes_dept'];

// 		$sql = "SELECT * FROM pmes_position_profile WHERE dept_id = ? AND status= ?";
// 		$db = null;
// 		$db = getConnection();
// 		$stmt = $db->prepare($sql);
// 		$stmt->execute(array($dept_id, $status));
// 		while($row = $stmt->fetch()){
// 			$data[] = $row;
// 		}
// 	}catch(PDOException $e){
// 		$data[] = array('message' => 'Error: ' . $e);
// 	}

// 	echo json_encode($data);
// }

function getApprovedPositionProfiles(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$userID = $data['userID'];
	$status = $data['status'];

	$data = array();
	$sql = "SELECT dept_code, pmes_dept FROM employee_record WHERE emp_code = ?";

	try{
		$db = null;
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($userID));
		$row = $stmt->fetch();
		$dept_id = $row['dept_code'];
		$pmes_dept = $row['pmes_dept'];

		$sql = "SELECT * FROM pmes_position_profile WHERE dept_id IN (?, ?) AND status= ? ORDER BY id DESC";
		$db = null;
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($dept_id, $pmes_dept, $status));
		while($row = $stmt->fetch()){
			$data[] = $row;
		}
	}catch(PDOException $e){
		$data[] = array('message' => 'Error: ' . $e);
	}

	echo json_encode($data);
}

function getMyHeads($rtable, $rno, $userID){
	$sql = "SELECT a.emp_code FROM employee_record a, position_list b WHERE (a." . $rtable . "=" . $rno . " or a.report_to_id = '" . $userID . "') and (a.position = b.id) AND (a.position = b.id) AND (dvh = 'Y' OR dh = 'Y' OR sh = 'Y') AND a.emp_code <> '" . $userID . "'";
	try 
	{
		$emps = "";
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		while ( $row = $stmt->fetch()) {
			$emps = $emps . "'" . $row['emp_code'] . "',";
		}
	} catch(PDOException $e) {
		$emps =  '{"error":{"text":"'. $e->getMessage() .'"}}';
	}
	return substr($emps, 0, -1);
}

/*function PMESEmailNotification($updated_by_id, $subject, $message, $status){

	$response = "";
	try{
		date_default_timezone_set('Asia/Kuala_Lumpur');
		$dateToday = date('Y-m-d');
		$time = date("H:i:s");
		
		if($status == 'FA'){
			//getHeadEmail
			$emailTo = getHeadsEmail($updated_by_id);
		}else{
			//getDivisionEmail
			$emailTo = getMyEmail($updated_by_id);
		}
		$bcc = "no-reply@aspacphils.com.ph";

		if(!$emailTo){
			$emailTo = "no-reply@aspacphils.com.ph";
		}
		
		$headers = "From: no-reply@aspacphils.com.ph" . "\r\n";
		$headers .= "Reply-To: ". $emailTo . "\r\n";
		$headers .= "MIME-Version: 1.0\r\n";
		$headers .= "Content-Type: text/html; charset=ISO-8859-1\r\n";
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
}*/

function PMESEmailNotification($updated_by_id, $subject, $message, $status, $approver){

	$response = "";
	try{
		date_default_timezone_set('Asia/Kuala_Lumpur');
		$dateToday = date('Y-m-d');
		$time = date("H:i:s");
		
		if($status == 'FA'){
			//getHeadEmail
			//if($approver == ""){
			//	$emailTo = getHeadsEmail($updated_by_id);
			//}else{
				$emailTo = getMyEmail($approver);
			//}
		}else{
			//getDivisionEmail
			$emailTo = getMyEmail($updated_by_id);
		}
		$bcc = "no-reply@aspacphils.com.ph";

		if(!$emailTo){
			$emailTo = "no-reply@aspacphils.com.ph";
		}
		
		$headers = "From: no-reply@aspacphils.com.ph" . "\r\n";
		$headers .= "Reply-To: ". $emailTo . "\r\n";
		$headers .= "MIME-Version: 1.0\r\n";
		$headers .= "Content-Type: text/html; charset=ISO-8859-1\r\n";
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

function getmyHead(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$id = $data['emp_code'];

	$data = array();
	$sql = "SELECT TOP 1 b.emp_code, b.given_name + ' ' + b.sur_name AS emp_name, b.emp_email FROM employee_record a, Employee_list b WHERE a.emp_code = '" . $id . "' and a.re_id = b.emp_code";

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


function getHead($id){

	$emp_code = "";
	$sql = "SELECT TOP 1 b.emp_code FROM employee_record a, Employee_list b WHERE a.emp_code = '" . $id . "' and a.re_id = b.emp_code";

	try{
		$data = array();
		$db = getConnection();
		$stmt = $db->query($sql);  
		$stmt->execute();
		$row = $stmt->fetch();
		if($row["emp_code"]){
			$emp_code = $row["emp_code"];
		}
		
	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	return $emp_code;
}

function getProfileWorkActivities(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$transaction_no = $data['transaction_no'];
	$competency_id = $data['competency_id'];
	$data = array();

	$sql = "SELECT b.id, b.role_id, b.work_activity, b.enabling_output, b.terminal_output FROM pmes_profile_competencies a, pmes_profile_activities b WHERE LEFT(a.activity_reference, LEN(a.activity_reference) - 3) LIKE '%" . $transaction_no . "%' AND a.competency_id = ? AND a.selected = 1 AND a.activity_reference = b.activity_reference";
	try{
		$data = array();
		$db = getConnection();  
		$stmt = $db->prepare($sql);
		$stmt->execute(array($competency_id));
		while($row = $stmt->fetch()){
			$data[] = $row;
		}
		
	}catch(PDOException $e) {
		echo '{"error":{"text":"'. $e->getMessage() .'"}}'; 
	}

	echo json_encode($data);
}

function saveEvaluation(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$evaluation = $data['evaluation'];
	$competencies = $data['competencies'];
	$section3 = $data['section3'];

	$evaluation_id = 0;
	$competencyRating = 0;

	date_default_timezone_set('Asia/Kuala_Lumpur');
	$timeNow = date("H:i:s");
	$dateNow = date("Y-m-d");
	$trxNo = $evaluation->appraiser_id . date("YmdHis");

	$sql = "INSERT INTO pmes_evaluation(profile_id, position_name, appraiser_id, appraiser_name, appraisee_id, appraisee_name, status, review_type, period_from, period_to, created_date, created_time, transaction_no, notable, strength, opportunity, overall_comment, weighted_score, adjectival, remarks, review_type_others, purpose) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";

	try{
		if($evaluation->review_type == 1){
			$review_type = 'A';
		}else if($evaluation->review_type == 0){
			$review_type = 'SA';
		}else{
			$review_type = 'O';
		}
		$remarks = "FAILED";
		if(floatval($evaluation->overAllRating) >= 3.00){
			$remarks = "PASSED";
		}
		$data = array();
		$db = getConnection();  
		$stmt = $db->prepare($sql);
		if($stmt->execute(array(
			$evaluation->position->id, 
			$evaluation->position->position_name, 
			$evaluation->appraiser_id, 
			$evaluation->appraiser_name,
			$evaluation->employee->emp_code,
			$evaluation->employee->emp_name,
			'A',
			$review_type,
			date("Y-m-d", strtotime($evaluation->period_from)),
			date("Y-m-d", strtotime($evaluation->period_to)),
			$dateNow,
			$timeNow,
			$trxNo,
			$section3->notable,
			$section3->strength,
			$section3->opportunity,
			$section3->overallComments,
			floatval($evaluation->overAllRating),
			$evaluation->ratingDescription,
			$remarks,
			$evaluation->others,
			$evaluation->purpose
		))){

			$sql = "SELECT id FROM pmes_evaluation WHERE transaction_no = '" . $trxNo . "'";
			$db = null;
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute();
			$row = $stmt->fetch();
			$evaluation_id = $row['id'];

			foreach ($competencies as $competency) {
				$sql = "INSERT INTO pmes_evaluation_competencies(evaluation_id, profile_id, competency_id, rating, comment) VALUES(?, ?, ?, ?, ?)";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$competencyRating = floatval($competency->rating2);
				$stmt->execute(array(
					(int)$evaluation_id,
					(int)$competency->profile_id,
					(int)$competency->competency_id,
					$competencyRating,
					$competency->comment
				));

				if($competency->work_activities->hasData){
					foreach ($competency->work_activities->individualRoles as $individual) {
						$sql = "INSERT INTO pmes_evaluation_activities(evaluation_id, competency_id, rating, remarks, activity_id, role_id) VALUES(?, ?, ?, ?, ?, ?)";
						$db = null;
						$db = getConnection();
						$stmt = $db->prepare($sql);
						$stmt->execute(array(
							$evaluation_id,
							$competency->competency_id,
							floatval($individual->rating2),
							$individual->remarks,
							$individual->id,
							$individual->role_id,
						));
					}
					foreach ($competency->work_activities->teamRoles as $team) {
						$sql = "INSERT INTO pmes_evaluation_activities(evaluation_id, competency_id, rating, remarks, activity_id, role_id) VALUES(?, ?, ?, ?, ?, ?)";
						$db = null;
						$db = getConnection();
						$stmt = $db->prepare($sql);
						$stmt->execute(array(
							$evaluation_id,
							$competency->competency_id,
							floatval($team->rating2),
							$team->remarks,
							$team->id,
							$team->role_id,
						));
					}

					foreach ($competency->work_activities->supervisoryRoles as $supervisory) {
						$sql = "INSERT INTO pmes_evaluation_activities(evaluation_id, competency_id, rating, remarks, activity_id, role_id) VALUES(?, ?, ?, ?, ?, ?)";
						$db = null;
						$db = getConnection();
						$stmt = $db->prepare($sql);
						$stmt->execute(array(
							$evaluation_id,
							$competency->competency_id,
							floatval($supervisory->rating2),
							$supervisory->remarks,
							$supervisory->id,
							$supervisory->role_id,
						));
					}
				}
			}

			$data[] = array('message' => 'success', 'evaluation_id' => $evaluation_id);
		}else{
			$data[] = array('message' => 'Error here');
		}
	}catch(PDOException $e) {
		$data[] = array('message' => 'Error: ' . $e, 'data' => $competencyRating);
	}

	echo json_encode($data);
}

function updateEvaluation(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$evaluation = $data['evaluation'];
	$competencies = $data['competencies'];
	$section3 = $data['section3'];

	$evaluation_id = $data['evaluation_id'];
	$competencyRating = 0;

	date_default_timezone_set('Asia/Kuala_Lumpur');
	$timeNow = date("H:i:s");
	$dateNow = date("Y-m-d");

	$sql = "UPDATE pmes_evaluation SET appraisee_id = ?, appraisee_name = ?, review_type = ?, period_from = ?, period_to = ?, notable = ?, strength = ?, opportunity = ?, overall_comment = ?, weighted_score = ?, adjectival = ?, remarks = ?, review_type_others = ?, purpose = ? WHERE id = ?";

	try{
		if($evaluation->review_type == 1){
			$review_type = 'A';
		}else if($evaluation->review_type == 0){
			$review_type = 'SA';
		}else{
			$review_type = 'O';
		}
		$remarks = "FAILED";
		if(floatval($evaluation->overAllRating) >= 3.00){
			$remarks = "PASSED";
		}

		$data = array();
		$db = getConnection();  
		$stmt = $db->prepare($sql);
		if($stmt->execute(array(
			$evaluation->employee->emp_code,
			$evaluation->employee->emp_name,
			$review_type,
			date("Y-m-d", strtotime($evaluation->period_from)),
			date("Y-m-d", strtotime($evaluation->period_to)),
			$section3->notable,
			$section3->strength,
			$section3->opportunity,
			$section3->overallComments,
			floatval($evaluation->overAllRating),
			$evaluation->ratingDescription,
			$remarks,
			$evaluation->others,
			$evaluation->purpose,
			$evaluation_id
		))){

			foreach ($competencies as $competency) {
				$sql = "UPDATE pmes_evaluation_competencies SET rating = ?, comment = ? WHERE competency_id = ? AND evaluation_id = ?";
				$db = null;
				$db = getConnection();
				$stmt = $db->prepare($sql);
				$competencyRating = floatval($competency->rating2);
				$stmt->execute(array(
					$competencyRating,
					$competency->comment,
					(int)$competency->competency_id,
					(int)$evaluation_id
				));

				if($competency->work_activities->hasData){
					foreach ($competency->work_activities->individualRoles as $individual) {
						$sql = "UPDATE pmes_evaluation_activities SET rating = ?, remarks = ? WHERE evaluation_id = ? AND competency_id = ? AND activity_id = ? AND role_id = ?";
						$db = null;
						$db = getConnection();
						$stmt = $db->prepare($sql);
						$stmt->execute(array(
							floatval($individual->rating2),
							$individual->remarks,
							$evaluation_id,
							$competency->competency_id,
							$individual->id,
							$individual->role_id
						));
					}
					foreach ($competency->work_activities->teamRoles as $team) {
						$sql = "UPDATE pmes_evaluation_activities SET rating = ?, remarks = ? WHERE evaluation_id = ? AND competency_id = ? AND activity_id = ? AND role_id = ?";
						$db = null;
						$db = getConnection();
						$stmt = $db->prepare($sql);
						$stmt->execute(array(
							floatval($team->rating2),
							$team->remarks,
							$evaluation_id,
							$competency->competency_id,
							$team->id,
							$team->role_id
						));
					}

					foreach ($competency->work_activities->supervisoryRoles as $supervisory) {
						$sql = "UPDATE pmes_evaluation_activities SET rating = ?, remarks = ? WHERE evaluation_id = ? AND competency_id = ? AND activity_id = ? AND role_id = ?";
						$db = null;
						$db = getConnection();
						$stmt = $db->prepare($sql);
						$stmt->execute(array(
							floatval($supervisory->rating2),
							$supervisory->remarks,
							$evaluation_id,
							$competency->competency_id,
							$supervisory->id,
							$supervisory->role_id
						));
					}
				}
			}

			$data[] = array('message' => 'success', 'evaluation_id' => $evaluation_id);
		}else{
			$data[] = array('message' => 'Error here');
		}
	}catch(PDOException $e) {
		$data[] = array('message' => 'Error: ' . $e, 'data' => $competencyRating);
	}

	echo json_encode($data);

}

/*function changeEvaluationStatus(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$evaluation_id = $data['evaluation_id'];
	$emp_code = $data['emp_code'];
	$emp_name = $data['emp_name'];
	$remarks = $data['remarks'];
	$status = $data['status'];
	$status2 = $data['status'];
	$approver = $data['approver'];

	date_default_timezone_set('Asia/Kuala_Lumpur');
	$timeNow = date("H:i:s");
	$dateNow = date("Y-m-d");

	$data = array();
	if($status2 == 'D'){
		$status2 = 'A';
	}
	$sql = "UPDATE pmes_evaluation SET status = ? WHERE id = ?";

	try{
		$db = getConnection();
		$stmt = $db->prepare($sql);
		if($stmt->execute(array($status2, $evaluation_id))){
			$sql = "SELECT a.*, b.dept_name FROM pmes_evaluation a, pmes_position_profile b WHERE a.profile_id = b.id AND a.id = ?";
			$db = null;
			$db = getConnection();  
			$stmt = $db->prepare($sql);
			if($stmt->execute(array($evaluation_id))){
				$row = $stmt->fetch();
				$review_type = "ANNUAL";
				if($row['review_type'] != 'A'){
					$review_type = "SEMI-ANNUAL";
				}

				if($status == 'FA'){
					$subject = "PMES: Approval Required for a Performance Evaluation";
					$message = "<html>
								<body>
									<h3><strong>Hi, there!</strong></h3>
									<p>Your approval is required for the following Performance Evaluation: </p><br/>
									<table>
										<tr>
											<td><strong>Appraisee: </strong> &nbsp; " . $row['appraisee_name'] . "</td>
											<td><strong>Employee No: </strong> &nbsp; " . $row['appraisee_id'] . "</td>
										</tr>
										<tr>
											<td><strong>Position Title: </strong> &nbsp; " . $row['position_name'] . "</td>
											<td><strong>Review Period: </strong> &nbsp; " . $row['period_from'] . " TO " . $row['period_to'] . "</td>
										</tr>
										<tr>
											<td><strong>Appraiser: </strong> &nbsp; " . $row['appraiser_name'] . "</td>
											<td><strong>Type of Review: </strong> &nbsp; " . $review_type . "</td>
										</tr>
									</table><br/>
									The details of the Performance Evaluation can be viewed at <a href='http://192.168.1.11/HRIS-Plus-Version-2.0/#/pmes/performance-evaluation'>HRIS+ PMES Performance Evaluation</a><br/><br/>
									<i>This is a system-generated notice. No need to reply.</i>
								</body>
							</html>";

					if(PMESEmailNotification($emp_code, $subject, $message, $status) == "success"){
						$sql = "SELECT TOP 1 b.emp_code, b.given_name + ' ' + b.sur_name AS emp_name, b.emp_email FROM employee_record a, Employee_list b WHERE a.emp_code = ? and a.re_id = b.emp_code";
						$db = null;
						$db = getConnection();  
						$stmt = $db->prepare($sql);
						$stmt->execute(array($emp_code));
						$row2 = $stmt->fetch();

						insertEvaluationSeries($evaluation_id, $status, $emp_code, $emp_name, $remarks, $row2['emp_code']);
						
						$data[] = array('message' => true);
					}else{
						$data[] = array('message' => false);
					}
				}else if($status == 'F'){
					$subject = "PMES: Finalized Performance Evaluation";
					$message = "<html>
								<body>
									<h3><strong>Hi, there!</strong></h3>
									<p>The following Performance Evaluation has been finalized: </p><br/>
									<table>
										<tr>
											<td><strong>Appraisee: </strong> &nbsp; " . $row['appraisee_name'] . "</td>
											<td><strong>Employee No: </strong> &nbsp; " . $row['appraisee_id'] . "</td>
										</tr>
										<tr>
											<td><strong>Position Title: </strong> &nbsp; " . $row['position_name'] . "</td>
											<td><strong>Review Period: </strong> &nbsp; " . $row['period_from'] . " TO " . $row['period_to'] . "</td>
										</tr>
										<tr>
											<td><strong>Approval Sent To: </strong> &nbsp; " . $emp_name . "</td>
											<td><strong>Type of Review: </strong> &nbsp; " . $review_type . "</td>
										</tr>
										<tr>
											<td><strong>Action on Approval: </strong> &nbsp; " . statusDescription($status) . "</td>
											<td></td>
										</tr>
										<tr>
											<td><strong>Action Date: </strong> &nbsp; " . $dateNow . "</td>
											<td></td>
										</tr>
										<tr>
											<td colspan='2'><strong>Comments: </strong> &nbsp; " . $remarks . "</td>
										</tr>
									</table><br/>
									The details of the Performance Evaluation can be viewed at <a href='http://192.168.1.11/HRIS-Plus-Version-2.0/#/pmes/performance-evaluation'>HRIS+ PMES Performance Evaluation</a><br/><br/>
									<i>This is a system-generated notice. No need to reply.</i>
								</body>
							</html>";
					//$row['appraiser_id'] 
					if(PMESEmailNotification('17-029', $subject, $message, $status) == "success"){
						
						insertEvaluationSeries($evaluation_id, $status, $emp_code, $emp_name, $remarks, '');
						
						$data[] = array('message' => true);
					}else{
						$data[] = array('message' => false);
					}

					//Update concur remarks
					$sql = "UPDATE pmes_evaluation SET concur = ? WHERE id = ?";
					$db = getConnection();
					$stmt = $db->prepare($sql);
					$stmt->execute(array($remarks, $evaluation_id));

				}else{
					$commentTable = "";
					$discuss = "Please ensure that this evaluation has been discussed with the Appraisee.";
					if($status != 'X'){
						$commentTable = "<tr>
											<td colspan='2'><strong>Comments: </strong> &nbsp; " . $remarks . "</td>
										</tr>";
						$discuss = "";
					}
					$subject = "PMES: Action Taken on Performance Evaluation";
					$message = "<html>
								<body>
									<h3><strong>Hi, there!</strong></h3>
									<p>FYI, action was taken on the approval request for the following Performance Evaluation: </p><br/>
									<table>
										<tr>
											<td><strong>Appraisee: </strong> &nbsp; " . $row['appraisee_name'] . "</td>
											<td><strong>Employee No: </strong> &nbsp; " . $row['appraisee_id'] . "</td>
										</tr>
										<tr>
											<td><strong>Position Title: </strong> &nbsp; " . $row['position_name'] . "</td>
											<td><strong>Review Period: </strong> &nbsp; " . $row['period_from'] . " TO " . $row['period_to'] . "</td>
										</tr>
										<tr>
											<td><strong>Approval Sent To: </strong> &nbsp; " . $emp_name . "</td>
											<td><strong>Type of Review: </strong> &nbsp; " . $review_type . "</td>
										</tr>
										<tr>
											<td><strong>Action on Approval: </strong> &nbsp; " . statusDescription($status) . "</td>
											<td></td>
										</tr>
										<tr>
											<td><strong>Action Date: </strong> &nbsp; " . $dateNow . "</td>
											<td></td>
										</tr>
										" . $commentTable . "
									</table><br/>
									" . $discuss . "
									<br/>
									The details of the Performance Evaluation can be viewed at <a href='http://192.168.1.11/HRIS-Plus-Version-2.0/#/pmes/performance-evaluation'>HRIS+ PMES Performance Evaluation</a><br/><br/>
									<i>This is a system-generated notice. No need to reply.</i>
								</body>
							</html>";
					//$row['appraiser_id'] = '15-029'; temp only
					if(PMESEmailNotification('15-029', $subject, $message, $status) == "success"){
						
						insertEvaluationSeries($evaluation_id, $status, $emp_code, $emp_name, $remarks, '');
						
						if($status == 'X'){
							//send email for concurrence
							$subject = "PMES: Concurrence Required for the Performance Evaluation";
							$message = "<html>
										<body>
											<h3><strong>Hi, there!</strong></h3>
											<p>Your concurrence is required for the following Performance Evaluation: </p><br/>
											<table>
												<tr>
													<td><strong>Appraisee: </strong> &nbsp; " . $row['appraisee_name'] . "</td>
													<td><strong>Employee No: </strong> &nbsp; " . $row['appraisee_id'] . "</td>
												</tr>
												<tr>
													<td><strong>Position Title: </strong> &nbsp; " . $row['position_name'] . "</td>
													<td><strong>Review Period: </strong> &nbsp; " . $row['period_from'] . " TO " . $row['period_to'] . "</td>
												</tr>
												<tr>
													<td><strong>Appraiser: </strong> &nbsp; " . $row['appraiser_name'] . "</td>
													<td><strong>Department: </strong> &nbsp; " . $row['dept_name'] . "</td>
												</tr>
												<tr>
													<td><strong>Type of Review: </strong> &nbsp; " . $review_type . "</td>
												</tr>
											</table><br/>
											Please ensure that this evaluation has been discussed with you by the Appraiser.
											<br/>
											The details of the Performance Evaluation can be viewed at <a href='http://192.168.1.11/HRIS-Plus-Version-2.0/#/pmes/performance-evaluation'>HRIS+ PMES Performance Evaluation</a><br/><br/>
											<i>This is a system-generated notice. No need to reply.</i>
										</body>
									</html>";
							PMESEmailNotification($row['appraisee_id'], $subject, $message, $status);
							pmesToPayroll($row['appraisee_id'], $row['position_name'], $row['period_from'], $row['period_to'], $row['weighted_score'], $row['remarks']);
						}
						$data[] = array('message' => true);
					}else{
						$data[] = array('message' => false);
					}
				}
			}
			
		}
	}catch(PDOException $e) {
		$data[] = array('message' => 'Error: ' . $e);
	}

	echo json_encode($data);
}*/

function changeEvaluationStatus1(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$evaluation_id = $data['evaluation_id'];
	$emp_code = $data['emp_code'];
	$emp_name = $data['emp_name'];
	$remarks = $data['remarks'];
	$status = $data['status'];
	$status2 = $data['status'];
	$approver = $data['approver'];

	date_default_timezone_set('Asia/Kuala_Lumpur');
	$timeNow = date("H:i:s");
	$dateNow = date("Y-m-d");

	$data = array();
	if($status2 == 'D'){
		$status2 = 'A';
	}
	$sql = "UPDATE pmes_evaluation SET status = ? WHERE id = ?";

	try{
		$db = getConnection();
		$stmt = $db->prepare($sql);
		if($stmt->execute(array($status2, $evaluation_id))){
			$sql = "SELECT a.*, b.dept_name FROM pmes_evaluation a, pmes_position_profile b WHERE a.profile_id = b.id AND a.id = ?";
			$db = null;
			$db = getConnection();  
			$stmt = $db->prepare($sql);
			if($stmt->execute(array($evaluation_id))){
				$row = $stmt->fetch();
				$review_type = "ANNUAL";
				if($row['review_type'] != 'A'){
					$review_type = "SEMI-ANNUAL";
				}

				if($status == 'FA'){
					$subject = "HRIS+ PMES: Approval Required for a Performance Evaluation";
					$message = "<html>
								<body>
									<h3><strong>Hi, there!</strong></h3>
									<p>Your approval is required for the following Performance Evaluation: </p><br/>
									<table>
										<tr>
											<td><strong>Appraisee: </strong> &nbsp; " . $row['appraisee_name'] . "</td>
											<td><strong>Employee No: </strong> &nbsp; " . $row['appraisee_id'] . "</td>
										</tr>
										<tr>
											<td><strong>Position Title: </strong> &nbsp; " . $row['position_name'] . "</td>
											<td><strong>Review Period: </strong> &nbsp; " . $row['period_from'] . " TO " . $row['period_to'] . "</td>
										</tr>
										<tr>
											<td><strong>Appraiser: </strong> &nbsp; " . $row['appraiser_name'] . "</td>
											<td><strong>Type of Review: </strong> &nbsp; " . $review_type . "</td>
										</tr>
									</table><br/>
									The details of the Performance Evaluation can be viewed at <a href='http://hris.aspacphils.com.ph/HRIS-Plus-Version-2.0/#/pmes/performance-evaluation'>HRIS+ PMES Performance Evaluation</a><br/><br/>
									<i>This is a system-generated notice. No need to reply.</i>
								</body>
							</html>";

					if(PMESEmailNotification($emp_code, $subject, $message, $status, $approver) == "success"){
						/*$sql = "SELECT TOP 1 b.emp_code, b.given_name + ' ' + b.sur_name AS emp_name, b.emp_email FROM employee_record a, Employee_list b WHERE a.emp_code = ? and a.re_id = b.emp_code";
						$db = null;
						$db = getConnection();  
						$stmt = $db->prepare($sql);
						$stmt->execute(array($emp_code));
						$row2 = $stmt->fetch();*/

						insertEvaluationSeries($evaluation_id, $status, $emp_code, $emp_name, $remarks, $approver);
						
						$data[] = array('message' => true, 'remarks' => 'Evaluation has been submitted to: ' . $approver);
					}else{
						$data[] = array('message' => false);
					}
				}else if($status == 'F'){
					$subject = "HRIS+ PMES: Finalized Performance Evaluation";
					$message = "<html>
								<body>
									<h3><strong>Hi, there!</strong></h3>
									<p>The following Performance Evaluation has been finalized: </p><br/>
									<table>
										<tr>
											<td><strong>Appraisee: </strong> &nbsp; " . $row['appraisee_name'] . "</td>
											<td><strong>Employee No: </strong> &nbsp; " . $row['appraisee_id'] . "</td>
										</tr>
										<tr>
											<td><strong>Position Title: </strong> &nbsp; " . $row['position_name'] . "</td>
											<td><strong>Review Period: </strong> &nbsp; " . $row['period_from'] . " TO " . $row['period_to'] . "</td>
										</tr>
										<tr>
											<td><strong>Approval Sent To: </strong> &nbsp; " . $emp_name . "</td>
											<td><strong>Type of Review: </strong> &nbsp; " . $review_type . "</td>
										</tr>
										<tr>
											<td><strong>Action on Approval: </strong> &nbsp; " . statusDescription($status) . "</td>
											<td></td>
										</tr>
										<tr>
											<td><strong>Action Date: </strong> &nbsp; " . $dateNow . "</td>
											<td></td>
										</tr>
										<tr>
											<td colspan='2'><strong>Comments: </strong> &nbsp; " . $remarks . "</td>
										</tr>
									</table><br/>
									The details of the Performance Evaluation can be viewed at <a href='http://hris.aspacphils.com.ph/HRIS-Plus-Version-2.0/#/pmes/performance-evaluation'>HRIS+ PMES Performance Evaluation</a><br/><br/>
									<i>This is a system-generated notice. No need to reply.</i>
								</body>
							</html>";
					//$row['appraisee_id'] 
					if(PMESEmailNotification($row['appraiser_id'], $subject, $message, $status, $approver) == "success"){
						
						insertEvaluationSeries($evaluation_id, $status, $emp_code, $emp_name, $remarks, '');
						
						$data[] = array('message' => true);
					}else{
						$data[] = array('message' => false);
					}

					//Update concur remarks
					$sql = "UPDATE pmes_evaluation SET concur = ? WHERE id = ?";
					$db = getConnection();
					$stmt = $db->prepare($sql);
					$stmt->execute(array($remarks, $evaluation_id));

				}else{
					
					$commentTable = "";
					$discuss = "Please ensure that this evaluation has been discussed with the Appraisee.";
					if($status != 'X'){
						$commentTable = "<tr>
											<td colspan='2'><strong>Comments: </strong> &nbsp; " . $remarks . "</td>
										</tr>";
						$discuss = "";
					}
					$subject = "HRIS+ PMES: Action Taken on Performance Evaluation";
					$message = "<html>
								<body>
									<h3><strong>Hi, there!</strong></h3>
									<p>FYI, action was taken on the approval request for the following Performance Evaluation: </p><br/>
									<table>
										<tr>
											<td><strong>Appraisee: </strong> &nbsp; " . $row['appraisee_name'] . "</td>
											<td><strong>Employee No: </strong> &nbsp; " . $row['appraisee_id'] . "</td>
										</tr>
										<tr>
											<td><strong>Position Title: </strong> &nbsp; " . $row['position_name'] . "</td>
											<td><strong>Review Period: </strong> &nbsp; " . $row['period_from'] . " TO " . $row['period_to'] . "</td>
										</tr>
										<tr>
											<td><strong>Approval Sent To: </strong> &nbsp; " . $emp_name . "</td>
											<td><strong>Type of Review: </strong> &nbsp; " . $review_type . "</td>
										</tr>
										<tr>
											<td><strong>Action on Approval: </strong> &nbsp; " . statusDescription($status) . "</td>
											<td></td>
										</tr>
										<tr>
											<td><strong>Action Date: </strong> &nbsp; " . $dateNow . "</td>
											<td></td>
										</tr>
										" . $commentTable . "
									</table><br/>
									" . $discuss . "
									<br/>
									The details of the Performance Evaluation can be viewed at <a href='http://hris.aspacphils.com.ph/HRIS-Plus-Version-2.0/#/pmes/performance-evaluation'>HRIS+ PMES Performance Evaluation</a><br/><br/>
									<i>This is a system-generated notice. No need to reply.</i>
								</body>
							</html>";

					if(PMESEmailNotification($row['appraiser_id'], $subject, $message, $status, $approver) == "success"){
						
						insertEvaluationSeries($evaluation_id, $status, $emp_code, $emp_name, $remarks, '');
						
						if($status == 'X'){
							//send email for concurrence
							$subject = "HRIS+ PMES: Certification Required for the Performance Evaluation";
							$message = "<html>
										<body>
											<h3><strong>Hi, there!</strong></h3>
											<p>Your certification is required for the following Performance Evaluation: </p><br/>
											<table>
												<tr>
													<td><strong>Appraisee: </strong> &nbsp; " . $row['appraisee_name'] . "</td>
													<td><strong>Employee No: </strong> &nbsp; " . $row['appraisee_id'] . "</td>
												</tr>
												<tr>
													<td><strong>Position Title: </strong> &nbsp; " . $row['position_name'] . "</td>
													<td><strong>Review Period: </strong> &nbsp; " . $row['period_from'] . " TO " . $row['period_to'] . "</td>
												</tr>
												<tr>
													<td><strong>Appraiser: </strong> &nbsp; " . $row['appraiser_name'] . "</td>
													<td><strong>Department: </strong> &nbsp; " . $row['dept_name'] . "</td>
												</tr>
												<tr>
													<td><strong>Type of Review: </strong> &nbsp; " . $review_type . "</td>
												</tr>
											</table><br/>
											Please ensure that this evaluation has been discussed with you by the Appraiser.
											<br/>
											The details of the Performance Evaluation can be viewed at <a href='http://hris.aspacphils.com.ph/HRIS-Plus-Version-2.0/#/pmes/performance-evaluation'>HRIS+ PMES Performance Evaluation</a><br/><br/>
											<i>This is a system-generated notice. No need to reply.</i>
										</body>
									</html>";
							PMESEmailNotification($row['appraisee_id'], $subject, $message, $status, $approver);
							pmesToPayroll($row['appraisee_id'], $row['position_name'], $row['period_from'], $row['period_to'], $row['weighted_score'], $row['remarks']);
						}
						$data[] = array('message' => true);
					}else{
						$data[] = array('message' => false);
					}
				}
			}
			
		}
	}catch(PDOException $e) {
		$data[] = array('message' => 'Error: ' . $e);
	}

	echo json_encode($data);
}
function changeEvaluationStatus(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$evaluation_id = $data['evaluation_id'];
	$emp_code = $data['emp_code'];
	$emp_name = $data['emp_name'];
	$remarks = $data['remarks'];
	$status = $data['status'];
	$status2 = $data['status'];
	$approver = $data['approver'];

	date_default_timezone_set('Asia/Kuala_Lumpur');
	$timeNow = date("H:i:s");
	$dateNow = date("Y-m-d");

	$data = array();
	if($status2 == 'D'){
		$status2 = 'A';
	}
	$sql = "UPDATE pmes_evaluation SET status = ? WHERE id = ?";

	try{
		$db = getConnection();
		$stmt = $db->prepare($sql);
		if($stmt->execute(array($status2, $evaluation_id))){
			$sql = "SELECT a.*, b.dept_name FROM pmes_evaluation a, pmes_position_profile b WHERE a.profile_id = b.id AND a.id = ?";
			$db = null;
			$db = getConnection();  
			$stmt = $db->prepare($sql);
			if($stmt->execute(array($evaluation_id))){
				$row = $stmt->fetch();
				$review_type = "ANNUAL";
				if($row['review_type'] != 'A'){
					$review_type = "SEMI-ANNUAL";
				}

				if($status == 'FA'){
					$subject = "HRIS+ PMES: Approval Required for a Performance Evaluation";
					$message = "<html>
								<body>
									<h3><strong>Hi, there!</strong></h3>
									<p>Your approval is required for the following Performance Evaluation: </p><br/>
									<table>
										<tr>
											<td><strong>Appraisee: </strong> &nbsp; " . $row['appraisee_name'] . "</td>
											<td><strong>Employee No: </strong> &nbsp; " . $row['appraisee_id'] . "</td>
										</tr>
										<tr>
											<td><strong>Position Title: </strong> &nbsp; " . $row['position_name'] . "</td>
											<td><strong>Review Period: </strong> &nbsp; " . $row['period_from'] . " TO " . $row['period_to'] . "</td>
										</tr>
										<tr>
											<td><strong>Appraiser: </strong> &nbsp; " . $row['appraiser_name'] . "</td>
											<td><strong>Type of Review: </strong> &nbsp; " . $review_type . "</td>
										</tr>
									</table><br/>
									The details of the Performance Evaluation can be viewed at <a href='http://hris.aspacphils.com.ph/HRIS-Plus-Version-2.0/#/pmes/performance-evaluation'>HRIS+ PMES Performance Evaluation</a><br/><br/>
									<i>This is a system-generated notice. No need to reply.</i>
								</body>
							</html>";
					insertEvaluationSeries($evaluation_id, $status, $emp_code, $emp_name, $remarks, $approver);		

					if(PMESEmailNotification($emp_code, $subject, $message, $status, $approver) == "success"){
						/*$sql = "SELECT TOP 1 b.emp_code, b.given_name + ' ' + b.sur_name AS emp_name, b.emp_email FROM employee_record a, Employee_list b WHERE a.emp_code = ? and a.re_id = b.emp_code";
						$db = null;
						$db = getConnection();  
						$stmt = $db->prepare($sql);
						$stmt->execute(array($emp_code));
						$row2 = $stmt->fetch();*/

					
						
						$data[] = array('message' => true, 'remarks' => 'Evaluation has been submitted to: ' . $approver);
					}else{
						$data[] = array('message' => false);
					}
				}else if($status == 'F'){
					$subject = "HRIS+ PMES: Finalized Performance Evaluation";
					$message = "<html>
								<body>
									<h3><strong>Hi, there!</strong></h3>
									<p>The following Performance Evaluation has been finalized: </p><br/>
									<table>
										<tr>
											<td><strong>Appraisee: </strong> &nbsp; " . $row['appraisee_name'] . "</td>
											<td><strong>Employee No: </strong> &nbsp; " . $row['appraisee_id'] . "</td>
										</tr>
										<tr>
											<td><strong>Position Title: </strong> &nbsp; " . $row['position_name'] . "</td>
											<td><strong>Review Period: </strong> &nbsp; " . $row['period_from'] . " TO " . $row['period_to'] . "</td>
										</tr>
										<tr>
											<td><strong>Approval Sent To: </strong> &nbsp; " . $emp_name . "</td>
											<td><strong>Type of Review: </strong> &nbsp; " . $review_type . "</td>
										</tr>
										<tr>
											<td><strong>Action on Approval: </strong> &nbsp; " . statusDescription($status) . "</td>
											<td></td>
										</tr>
										<tr>
											<td><strong>Action Date: </strong> &nbsp; " . $dateNow . "</td>
											<td></td>
										</tr>
										<tr>
											<td colspan='2'><strong>Comments: </strong> &nbsp; " . $remarks . "</td>
										</tr>
									</table><br/>
									The details of the Performance Evaluation can be viewed at <a href='http://hris.aspacphils.com.ph/HRIS-Plus-Version-2.0/#/pmes/performance-evaluation'>HRIS+ PMES Performance Evaluation</a><br/><br/>
									<i>This is a system-generated notice. No need to reply.</i>
								</body>
							</html>";
					//$row['appraisee_id'] 
					insertEvaluationSeries($evaluation_id, $status, $emp_code, $emp_name, $remarks, '');
					if(PMESEmailNotification($row['appraiser_id'], $subject, $message, $status, $approver) == "success"){
						
						
						
						$data[] = array('message' => true);
					}else{
						$data[] = array('message' => false);
					}

					//Update concur remarks
					$sql = "UPDATE pmes_evaluation SET concur = ? WHERE id = ?";
					$db = getConnection();
					$stmt = $db->prepare($sql);
					$stmt->execute(array($remarks, $evaluation_id));

				}else{
					
					$commentTable = "";
					$discuss = "Please ensure that this evaluation has been discussed with the Appraisee.";
					if($status != 'X'){
						$commentTable = "<tr>
											<td colspan='2'><strong>Comments: </strong> &nbsp; " . $remarks . "</td>
										</tr>";
						$discuss = "";
					}
					$subject = "HRIS+ PMES: Action Taken on Performance Evaluation";
					$message = "<html>
								<body>
									<h3><strong>Hi, there!</strong></h3>
									<p>FYI, action was taken on the approval request for the following Performance Evaluation: </p><br/>
									<table>
										<tr>
											<td><strong>Appraisee: </strong> &nbsp; " . $row['appraisee_name'] . "</td>
											<td><strong>Employee No: </strong> &nbsp; " . $row['appraisee_id'] . "</td>
										</tr>
										<tr>
											<td><strong>Position Title: </strong> &nbsp; " . $row['position_name'] . "</td>
											<td><strong>Review Period: </strong> &nbsp; " . $row['period_from'] . " TO " . $row['period_to'] . "</td>
										</tr>
										<tr>
											<td><strong>Approval Sent To: </strong> &nbsp; " . $emp_name . "</td>
											<td><strong>Type of Review: </strong> &nbsp; " . $review_type . "</td>
										</tr>
										<tr>
											<td><strong>Action on Approval: </strong> &nbsp; " . statusDescription($status) . "</td>
											<td></td>
										</tr>
										<tr>
											<td><strong>Action Date: </strong> &nbsp; " . $dateNow . "</td>
											<td></td>
										</tr>
										" . $commentTable . "
									</table><br/>
									" . $discuss . "
									<br/>
									The details of the Performance Evaluation can be viewed at <a href='http://hris.aspacphils.com.ph/HRIS-Plus-Version-2.0/#/pmes/performance-evaluation'>HRIS+ PMES Performance Evaluation</a><br/><br/>
									<i>This is a system-generated notice. No need to reply.</i>
								</body>
							</html>";
					insertEvaluationSeries($evaluation_id, $status, $emp_code, $emp_name, $remarks, '');
					if(PMESEmailNotification($row['appraiser_id'], $subject, $message, $status, $approver) == "success"){
						
					
						
						if($status == 'X'){
							//send email for concurrence
							$subject = "HRIS+ PMES: Certification Required for the Performance Evaluation";
							$message = "<html>
										<body>
											<h3><strong>Hi, there!</strong></h3>
											<p>Your certification is required for the following Performance Evaluation: </p><br/>
											<table>
												<tr>
													<td><strong>Appraisee: </strong> &nbsp; " . $row['appraisee_name'] . "</td>
													<td><strong>Employee No: </strong> &nbsp; " . $row['appraisee_id'] . "</td>
												</tr>
												<tr>
													<td><strong>Position Title: </strong> &nbsp; " . $row['position_name'] . "</td>
													<td><strong>Review Period: </strong> &nbsp; " . $row['period_from'] . " TO " . $row['period_to'] . "</td>
												</tr>
												<tr>
													<td><strong>Appraiser: </strong> &nbsp; " . $row['appraiser_name'] . "</td>
													<td><strong>Department: </strong> &nbsp; " . $row['dept_name'] . "</td>
												</tr>
												<tr>
													<td><strong>Type of Review: </strong> &nbsp; " . $review_type . "</td>
												</tr>
											</table><br/>
											Please ensure that this evaluation has been discussed with you by the Appraiser.
											<br/>
											The details of the Performance Evaluation can be viewed at <a href='http://hris.aspacphils.com.ph/HRIS-Plus-Version-2.0/#/pmes/performance-evaluation'>HRIS+ PMES Performance Evaluation</a><br/><br/>
											<i>This is a system-generated notice. No need to reply.</i>
										</body>
									</html>";
							PMESEmailNotification($row['appraisee_id'], $subject, $message, $status, $approver);
							pmesToPayroll($row['appraisee_id'], $row['position_name'], $row['period_from'], $row['period_to'], $row['weighted_score'], $row['remarks']);
						}
						$data[] = array('message' => true);
					}else{
						$data[] = array('message' => false);
					}
				}
			}
			
		}
	}catch(PDOException $e) {
		$data[] = array('message' => 'Error: ' . $e);
	}

	echo json_encode($data);
}

function pmesToPayroll($emp_code, $position_name, $period_from, $period_to, $weighted_score, $remarks){
	$response = "";
	date_default_timezone_set('Asia/Kuala_Lumpur');
	$dateNow = date("Y-m-d");
	/*if($emp_code[0] == 'A' || $emp_code[0] == 'S' || $emp_code[0] == 'K'){
		$emp_code = substr($emp_code, 1, 6);
	}*/
	$hris_code = $emp_code;
	$emp_code = convertID($emp_code);
	$pmesData = "PMES: " . $period_from . " - " . $period_to . " RATING: " . $weighted_score . " - " . $remarks . " " . $position_name;

	$sql = "INSERT INTO employee_pmes(id_no, remarks, move_date) VALUES(?, ?, ?)";
	$db = null;
	//$db = getConnectionDTR();
	// $db = getPayrollDataSource($hris_code);
	$db = getConnection();
	$stmt = $db->prepare($sql);
	if($stmt->execute(array($emp_code, $pmesData, $dateNow))){
		$response = "success";
	}else{
		$response = "failed";
	}

	return $response;
}

function insertEvaluationSeries($evaluation_id, $status, $emp_code, $emp_name, $remarks, $assignee){
	$response = "";
	date_default_timezone_set('Asia/Kuala_Lumpur');
	$timeNow = date("H:i:s");
	$dateNow = date("Y-m-d");

	$sql = "INSERT INTO pmes_evaluation_series(evaluation_id, evaluation_status, updated_by_id, updated_by_name, updated_date, updated_time, remarks, assignee) VALUES(?, ?, ?, ?, ?, ?, ?, ?)";
	$db = null;
	$db = getConnection();  
	$stmt = $db->prepare($sql);
	if($stmt->execute(array($evaluation_id, $status, $emp_code, $emp_name, $dateNow, $timeNow, $remarks, $assignee))){
		$response = "success";
	}else{
		$response = "failed";	
	}

	return $response;
}

function getPMESMyApprovalEvaluation(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$rtable = $data['rtable'];
	$rno = $data['rno'];
	$userID = $data['userID'];
	$status = $data['status'];
	//$emps = getMyHeads($rtable, $rno, $userID);
	$data = array();
	//$sql = "SELECT * FROM pmes_evaluation WHERE appraiser_id IN (" . $emps  . ") AND status = '" . $status . "' ORDER BY id DESC";
	$sql = "SELECT DISTINCT b.* FROM pmes_evaluation_series a, pmes_evaluation b WHERE a.evaluation_id = b.id AND a.evaluation_status = 'FA' AND b.status = 'FA' AND a.assignee = ?";
	try{
		$db = null;
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($userID));
		while($row = $stmt->fetch()){
			$data[] = $row;
		}
	}catch(PDOException $e){
		$data[] = array('message' => 'Error: ' . $e);
	}
	echo json_encode($data);

}

function getEvaluationList(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$emp_code = $data['emp_code'];
	$status = $data['status'];
	$data = array();

	$sql = "SELECT * FROM pmes_evaluation WHERE (appraiser_id = '".$emp_code."' OR appraisee_id = '".$emp_code."') AND status ='".$status."' ORDER BY id DESC";

	try{
		$db = getConnection();  
		$stmt = $db->prepare($sql);
		if($stmt->execute()){
			while($row = $stmt->fetch()){
				//$data[] = $row;
				$sql2 = "SELECT * FROM pmes_evaluation_series WHERE evaluation_id = ? AND remarks <> '' ORDER BY id DESC";
					$db2 = null;
					$db2 = getConnection();
					$stmt2 = $db2->prepare($sql2);
					$stmt2->execute(array($row['id']));
					$remarks = "";
					if ($stmt2->rowCount() != 0) {
						$row2 = $stmt2->fetch();
						$remarks = $row2['remarks'];
					}
					//$data[] = $row;
					$data[] = array(
								'id' => $row['id'], 
								'profile_id' => $row['profile_id'], 
								'appraisee_id' => $row['appraisee_id'], 
								'appraisee_name' => $row['appraisee_name'], 
								'position_name' => $row['position_name'], 
								'created_date' => $row['created_date'], 
								'status' => $row['status'], 
								'review_type' => $row['review_type'],
								'period_from' => $row['period_from'],
								'period_to' => $row['period_to'],
								'weighted_score' => $row['weighted_score'],
								'remarks' => $remarks
							);
			}
		}
	}catch(PDOException $e) {
		$data[] = array('message' => 'Error: ' . $e);
	}

	echo json_encode(utf8ize($data));
}

function getEvaluationDetails(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$evaluation_id = $data['evaluation_id'];
	$evaluation = array();
	$competencies = array();
	$section3 = array();

	$individual = array();
	$team = array();
	$supervisory = array();
	$data = array();

	//$sql = "SELECT * FROM pmes_evaluation WHERE id = ?";
	$sql = "SELECT TOP 1 a.*, b.app_level, b.dept_id, b.dept_name, b.position_id, b.position_name, b.position_name + ' ' + CAST(c.updated_date AS varchar(10)) + ' | ' + CAST(c.updated_time AS varchar(10)) AS positionTitle FROM pmes_evaluation a, pmes_position_profile b, pmes_position_profile_series c WHERE a.id = ? AND a.profile_id = b.id AND b.id = c.profile_id ORDER BY c.id DESC";

	try{
		$db = getConnection(); 
		$stmt = $db->prepare($sql);
		if($stmt->execute(array($evaluation_id))){
			$row = $stmt->fetch();
			$review_type = 1;
			if($row['review_type'] == 'A'){
				$review_type = 1;
			}else if($row['review_type'] == 'SA'){
				$review_type = 0;
			}else if($row['review_type'] == 'O'){
				$review_type = 2;
			}
			$evaluation[] = array(
				'appraiser_id'=>$row['appraiser_id'],
				'appraiser_name'=>$row['appraiser_name'],
				'profile_id'=>$row['profile_id'],
				'position'=> array('positionTitle'=> $row['positionTitle'], 'app_level'=> $row['app_level'], 'dept_id'=> $row['dept_id'], 'dept_name'=> $row['dept_name'], 'position_id'=> $row['position_id'], 'position_name'=> $row['position_name']),
				'review_type'=>$review_type,
				'period_from'=>$row['period_from'],
				'period_to'=>$row['period_to'],
				'employee'=> array('emp_code'=> $row['appraisee_id'], 'emp_name'=> $row['appraisee_name'], 'emp_name2'=> $row['appraisee_id'] . '     ' . $row['appraisee_name']),
				'created_date'=>$row['created_date'],
				'created_time'=>$row['created_time'],
				'transaction_no'=>$row['transaction_no'],
				'evaluation_id'=>$evaluation_id,
				'status'=>$row['status'],
				'app_level'=>$row['app_level'],
				'others'=>$row['review_type_others'],
				'purpose'=>$row['purpose']
			);

			$section3[] = array(
				'notable'=>$row['notable'],
				'strength'=>$row['strength'],
				'opportunity'=>$row['opportunity'],
				'overallComments'=>$row['overall_comment'],
				'concur'=>$row['concur'],
				'weighted_score'=>$row['weighted_score'],
				'adjectival'=>$row['adjectival']
			);
		}

		$sql3 = "SELECT a.*, b.title, b.remarks, b.remarks2, c.weight FROM pmes_evaluation_competencies a, pmes_competencies b, pmes_profile_comp_weight c WHERE a.competency_id = b.id AND a.profile_id = c.profile_id AND a.competency_id = c.competency_id AND a.competency_id = b.id AND a.evaluation_id = ?";

		$db = null;
		$db = getConnection(); 
		$stmt = $db->prepare($sql3);
		if($stmt->execute(array($evaluation_id))){
			while($row = $stmt->fetch()){
				$sql2 = "SELECT a.*, b.title, b.app_level, c.work_activity, c.enabling_output, c.terminal_output FROM pmes_evaluation_activities a, pmes_roles b, pmes_profile_activities c WHERE a.role_id = b.id AND a.evaluation_id = ? AND a.competency_id = ? AND a.activity_id = c.id";
				$db2 = null;
				$db2 = getConnection();
				$stmt2 = $db2->prepare($sql2);
				$stmt2->execute(array($evaluation_id, $row['competency_id']));

				$individual = array();
				$team = array();
				$supervisory = array();

				while($row2 = $stmt2->fetch()){
					

					if($row2["title"] == "Individual Contributor Role"){
						$individual[] = array( 
							'id'=> $row2['activity_id'],
							'role_id'=> $row2['role_id'],
							'work_activity'=> $row2['work_activity'],
							'enabling_output'=> $row2['enabling_output'],
							'terminal_output'=> $row2['terminal_output'],
							'rating'=> floatval($row2['rating']),
							'rating2'=> floatval($row2['rating']),
							'remarks'=> $row2['remarks']
						);
					}else if($row2["title"] == "Team Contributor Role"){
						$team[] = array( 
							'id'=> $row2['activity_id'],
							'role_id'=> $row2['role_id'],
							'work_activity'=> $row2['work_activity'],
							'enabling_output'=> $row2['enabling_output'],
							'terminal_output'=> $row2['terminal_output'],
							'rating'=> floatval($row2['rating']),
							'rating2'=> floatval($row2['rating']),
							'remarks'=> $row2['remarks']
						);
					}else{
						$supervisory[] = array(
							'id'=> $row2['activity_id'],
							'role_id'=> $row2['role_id'],
							'work_activity'=> $row2['work_activity'],
							'enabling_output'=> $row2['enabling_output'],
							'terminal_output'=> $row2['terminal_output'],
							'rating'=> floatval($row2['rating']),
							'rating2'=> floatval($row2['rating']),
							'remarks'=> $row2['remarks']
						);
					}
				}

				$competencies[] = array(
					'title'=> $row['title'],
					'remarks'=> $row['remarks'],
					'remarks2'=> $row['remarks2'],
					'rating'=> $row['rating'],
					'rating2'=> $row['rating'],
					'weight'=> $row['weight'],
					'profile_id'=> $row['profile_id'],
					'competency_id'=> $row['competency_id'],
					'comment'=> $row['comment'],
					'work_activities'=> array(
						'hasData'=> true,
						'individualRoles'=> $individual,
						'teamRoles'=> $team,
						'supervisoryRoles'=> $supervisory
					)
				);

			}

			$data[] = array(
				'evaluation'=> $evaluation,
				'competencies'=> $competencies,
				'section3'=> $section3
			);
		}
	}catch(PDOException $e) {
		$data[] = array('message' => 'Error: ' . $e);
	}

	echo json_encode($data);
}

function getMyEmployees(){
	$app = Slim::getInstance();   
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$emp_code = $data['emp_code'];
	$data = array();
	/*
	if($emp_code == '' || $emp_code == '86-008' || $emp_code == 'S86-008'){
		$sql = "SELECT a.emp_code, a.emp_fname + ' ' + a.emp_lname AS emp_name, b.emp_status FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT'";
	}else{
		$sql = "SELECT a.emp_code, a.emp_fname + ' ' + a.emp_lname AS emp_name, b.emp_status FROM employee_record a, Employee_list b WHERE a.dept_code = (SELECT dept_code FROM employee_record WHERE emp_code = '" . $emp_code . "') AND a.emp_code = b.emp_code AND b.emp_status = 'ACT'";
	}
	*/
	if($emp_code == '' || $emp_code == '86-008' || $emp_code == 'S86-008'){
		// $sql = "SELECT a.emp_code, a.emp_fname + ' ' + a.emp_lname AS emp_name, b.emp_status FROM employee_record a, Employee_list b WHERE a.emp_code = b.emp_code AND b.emp_status = 'ACT'";
		$sql = "SELECT a.emp_code, a.emp_fname + ' ' + a.emp_lname AS emp_name, b.emp_status FROM employee_record a, Employee_list b, comp201 c WHERE a.emp_code = b.emp_code AND a.emp_code = c.emp_code and b.emp_status = 'ACT' and c.emp_status = 'ACTIVE'";
	}else{
		$sql = "SELECT a.emp_code, a.emp_fname + ' ' + a.emp_lname AS emp_name, b.emp_status FROM employee_record a, Employee_list b, comp201 c WHERE a.dept_code = (SELECT dept_code FROM employee_record WHERE emp_code = '" . $emp_code . "') AND a.emp_code = b.emp_code AND a.emp_code = c.emp_code AND b.emp_status = 'ACT' and c.emp_status = 'ACTIVE'";
	}

	try{
		$db = getConnection();  
		$stmt = $db->prepare($sql);
		if($stmt->execute()){
			while($row = $stmt->fetch()){
				$data[] = array('emp_code' => $row['emp_code'], 'emp_name' => $row['emp_name'], 'emp_name2' => $row['emp_code'] . '     ' . $row['emp_name']);
			}
		}
	}catch(PDOException $e) {
		$data[] = array('message' => 'Error: ' . $e);
	}

	echo json_encode(utf8ize($data));
}

function getApprovedEvaluation(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$emp_code = $data['emp_code'];
	$status = $data['status'];
	$poslvl = $data['poslvl'];

	$data = array();
	$sql = "SELECT pmes_dept FROM employee_record WHERE emp_code = ?";

	try{
		$db = null;
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($emp_code));
		$row = $stmt->fetch();
		$dept_id = $row['pmes_dept'];
		if($poslvl == 'dh' || $poslvl == 'ch'){
			$sql = "SELECT a.*, b.dept_id, b.dept_name FROM pmes_evaluation a, pmes_position_profile b WHERE a.profile_id = b.id AND a.status = ? AND b.dept_id = ? ORDER BY a.id DESC";
			$db = null;
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute(array($status, $dept_id));
			while($row = $stmt->fetch()){
				$data[] = $row;
			}
		}else{
			$sql = "SELECT a.*, b.dept_id, b.dept_name FROM pmes_evaluation a, pmes_position_profile b WHERE a.profile_id = b.id AND a.status = ? AND a.appraiser_id = ? ORDER BY a.id DESC";
			$db = null;
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute(array($status, $emp_code));
			while($row = $stmt->fetch()){
				$data[] = $row;
			}
		}
		
	}catch(PDOException $e){
		$data[] = array('message' => 'Error: ' . $e);
	}

	echo json_encode($data);

}

function getMyApprovedEvaluation(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$emp_code = $data['emp_code'];
	$status = $data['status'];

	$data = array();
	$sql = "SELECT a.*, b.dept_id, b.dept_name FROM pmes_evaluation a, pmes_position_profile b WHERE a.profile_id = b.id AND a.status = ? AND a.appraisee_id = ? ORDER BY a.id DESC";

	try{
		$db = null;
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($status, $emp_code));

		while($row = $stmt->fetch()){
			$data[] = $row;
		}
	}catch(PDOException $e){
		$data[] = array('message' => 'Error: ' . $e);
	}

	echo json_encode($data);

}

function getEvaluationConcur(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$emp_code = $data['emp_code'];

	$data = array();
	$sql = "SELECT * FROM pmes_evaluation WHERE status = 'X' AND appraisee_id = ? ORDER BY id DESC";
	try{
		$db = null;
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($emp_code));
		while($row = $stmt->fetch()){
			$data[] = $row;
		}

	}catch(PDOException $e){
		$data[] = array('message' => 'Error: ' . $e);
	}

	echo json_encode($data);
}

function getEvaluationDiscussion(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$emp_code = $data['emp_code'];

	$data = array();
	$sql = "SELECT * FROM pmes_evaluation WHERE status = 'X' AND appraisee_id = ? ORDER BY id DESC";
	try{
		$db = null;
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($emp_code));
		while($row = $stmt->fetch()){
			$data[] = $row;
		}

	}catch(PDOException $e){
		$data[] = array('message' => 'Error: ' . $e);
	}

	echo json_encode($data);
}

function getEvaluators(){

	$data = array();
	$sql = "SELECT DISTINCT appraiser_id, appraiser_name FROM pmes_evaluation";
	try{
		$db = null;
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute();
		while($row = $stmt->fetch()){
			$data[] = array('emp_code' => $row['appraiser_id'], 'emp_name' => $row['appraiser_name'], 'emp_name2' => $row['appraiser_id'] . '     ' . $row['appraiser_name']);
		}

	}catch(PDOException $e){
		$data[] = array('message' => 'Error: ' . $e);
	}

	echo json_encode($data);
}

function getPMESApprovers(){

	$data = array();
	$sql = "SELECT DISTINCT updated_by_id, updated_by_name FROM pmes_evaluation_series WHERE evaluation_status = 'X'";
	try{
		$db = null;
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute();
		while($row = $stmt->fetch()){
			$data[] = array('emp_code' => $row['updated_by_id'], 'emp_name' => $row['updated_by_name'], 'emp_name2' => $row['updated_by_id'] . '     ' . $row['updated_by_name']);
		}

	}catch(PDOException $e){
		$data[] = array('message' => 'Error: ' . $e);
	}

	echo json_encode($data);
}

function ePMESReport(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$search = $data['search'];
	/*$search = array(
		'period_from'=> '2018-01-01',
		'period_to'=> '2019-01-01',
		'filter'=>1,
		'position'=>232
	);*/
	/*$data = array();
	$filterBy = "c.id";
	$value = "";*/

	$data = array();
	$filterBy = "";
	$value = "";
	if($search->filter == 0){
		$filterBy = "a.appraisee_id";
		if($search->employee){
			$value = $search->employee->emp_code;
		}
	}else if($search->filter == 1){
		$filterBy = "d.position_id";
		$value = $search->position;
	}else if($search->filter == 2){
		$filterBy = "c.id";
		$value = $search->company;
	}else if($search->filter == 3){
		$filterBy = "d.dept_id";
		$value = $search->department;
	}
	else if($search->filter == 4){
		$filterBy = "d.div_id";
		$value = $search->division;
	}else if($search->filter == 5){
		$filterBy = "a.review_type";
		$value = $search->review_type;
	}else if($search->filter == 6){
		$filterBy = "a.adjectival";
		$value = $search->adjectival;
	}else if($search->filter == 7){
		$filterBy = "a.appraiser_id";
		if($search->evaluated_by){
			$value = $search->evaluated_by->emp_code;
		}
	}else if($search->filter == 8){
		$filterBy = "updated_by_id";
		if($search->approved_by){
			$value = $search->approved_by->emp_code;
		}
	}else if($search->filter == 9){
		$filterBy = "a.remarks";
		$value = $search->remarks;
	}else if($search->filter == 10){
		$filterBy = "a.status";
		$value = $search->status;
	}

	if($filterBy == "a.status"){
		if($value == "ALL"){
			$sql = "SELECT a.id, a.appraisee_id, b.emp_lname, b.emp_fname, b.emp_mi, a.position_name, c.comp_prefix, d.div_name, d.dept_name, a.review_type, a.period_from, a.period_to, a.weighted_score, a.status, a.appraiser_name, (SELECT TOP 1 updated_by_name FROM pmes_evaluation_series WHERE evaluation_id = a.id AND evaluation_status = 'FD' ORDER BY id DESC) AS approved_by, a.adjectival, a.remarks FROM pmes_evaluation a, employee_record b, Company_list c, pmes_position_profile d WHERE a.appraisee_id = b.emp_code AND b.company_code = c.id AND a.profile_id = d.id AND a.period_from BETWEEN '" . $search->period_from . "' AND '" . $search->period_to . "'";
		}else{
			$sql = "SELECT a.id, a.appraisee_id, b.emp_lname, b.emp_fname, b.emp_mi, a.position_name, c.comp_prefix, d.div_name, d.dept_name, a.review_type, a.period_from, a.period_to, a.weighted_score, a.status, a.appraiser_name, (SELECT TOP 1 updated_by_name FROM pmes_evaluation_series WHERE evaluation_id = a.id AND evaluation_status = 'FD' ORDER BY id DESC) AS approved_by, a.adjectival, a.remarks FROM pmes_evaluation a, employee_record b, Company_list c, pmes_position_profile d WHERE a.appraisee_id = b.emp_code AND b.company_code = c.id AND a.profile_id = d.id AND a.period_from BETWEEN '" . $search->period_from . "' AND '" . $search->period_to . "' AND " . $filterBy . " = '" . $value . "'";
		}
	}else if($value != ""){
		$sql = "SELECT a.id, a.appraisee_id, b.emp_lname, b.emp_fname, b.emp_mi, a.position_name, c.comp_prefix, d.div_name, d.dept_name, a.review_type, a.period_from, a.period_to, a.weighted_score, a.status, a.appraiser_name, (SELECT TOP 1 updated_by_name FROM pmes_evaluation_series WHERE evaluation_id = a.id AND evaluation_status = 'FD' ORDER BY id DESC) AS approved_by, a.adjectival, a.remarks FROM pmes_evaluation a, employee_record b, Company_list c, pmes_position_profile d WHERE a.appraisee_id = b.emp_code AND b.company_code = c.id AND a.profile_id = d.id AND a.period_from BETWEEN '" . $search->period_from . "' AND '" . $search->period_to . "' AND a.status = 'F' AND " . $filterBy . " = '" . $value . "'";
	}else{
		$sql = "SELECT a.id, a.appraisee_id, b.emp_lname, b.emp_fname, b.emp_mi, a.position_name, c.comp_prefix, d.div_name, d.dept_name, a.review_type, a.period_from, a.period_to, a.weighted_score, a.status, a.appraiser_name, (SELECT TOP 1 updated_by_name FROM pmes_evaluation_series WHERE evaluation_id = a.id AND evaluation_status = 'FD' ORDER BY id DESC) AS approved_by, a.adjectival, a.remarks FROM pmes_evaluation a, employee_record b, Company_list c, pmes_position_profile d WHERE a.appraisee_id = b.emp_code AND b.company_code = c.id AND a.profile_id = d.id AND a.period_from BETWEEN '" . $search->period_from . "' AND '" . $search->period_to . "' AND a.status = 'F'";

		//'" . $search->period_from . "' AND '" . $search->period_to . "'
	}
	
	/*$sql = "SELECT a.appraisee_id, b.emp_lname, b.emp_fname, b.emp_mi, a.position_name, c.comp_prefix, d.div_name, d.dept_name, a.review_type, a.period_from, a.period_to, a.weighted_score, a.status, a.appraiser_name, (SELECT TOP 1 updated_by_name FROM pmes_evaluation_series WHERE evaluation_id = a.id AND evaluation_status = 'X' ORDER BY id DESC) AS approved_by, a.adjectival, a.remarks FROM pmes_evaluation a, employee_record b, Company_list c, pmes_position_profile d WHERE a.appraisee_id = b.emp_code AND b.company_code = c.id AND a.profile_id = d.id AND a.period_from BETWEEN '2018-01-01' AND '2019-01-01' AND a.status = 'F' AND " . $filterBy . " = '" . $value . "'";*/
	$db = getConnection();
	//$stmt = $db->prepare($sql);
	$stmt = $db->prepare($sql); 

	//$stmt->bindValue(1, $value, PDO::PARAM_STR);
	$stmt->execute();
	while($row = $stmt->fetch()){
		if(!$row['approved_by']){
			$sql2 = "SELECT TOP 1 * FROM pmes_evaluation_series WHERE evaluation_status = 'X' AND evaluation_id = " . $row['id'];
			$db2 = getConnection();
			$stmt2 = $db2->prepare($sql2);
			$stmt2->execute();
			$row2 = $stmt2->fetch();
			$row['approved_by'] = $row2['updated_by_name'];
		}
		$data[] = $row;
		
	}


	echo json_encode(utf8ize($data));
}

function PMESReport1(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$search = $data['search'];
	$data = array();
	$filterBy = "";
	$value = "";
	if($search->filter == 0){
		$filterBy = "a.appraisee_id";
		if($search->employee){
			$value = $search->employee->emp_code;
		}
	}else if($search->filter == 1){
		$filterBy = "b.position_id";
		$value = $search->position;
	}else if($search->filter == 4){
		$filterBy = "b.div_id";
		$value = $search->division;
	}else if($search->filter == 5){
		$filterBy = "a.review_type";
		$value = $search->review_type;
	}else if($search->filter == 9){
		$filterBy = "a.remarks";
		$value = $search->remarks;
	}else if($search->filter == 10){
		$filterBy = "a.status";
		$value = $search->status;
	}

	if($value){
		$sql = "SELECT a.*, b.div_name FROM pmes_evaluation a, pmes_position_profile b WHERE a.profile_id = b.id AND period_from BETWEEN ? AND ? AND " . $filterBy . " = ?";
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($search->period_from, $search->period_to, $value));
	}else{
		$sql = "SELECT a.*, b.div_name FROM pmes_evaluation a, pmes_position_profile b WHERE a.profile_id = b.id AND period_from BETWEEN ? AND ?";
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($search->period_from, $search->period_to));
	}
	
	while($row = $stmt->fetch()){
		$sql2 = "SELECT a.*, b.title from pmes_evaluation_competencies a, pmes_competencies b WHERE a.competency_id = b.id AND evaluation_id = ?";
		$db2 = null;
		$db2 = getConnection();
		$stmt2 = $db2->prepare($sql2);
		$stmt2->execute(array($row['id']));
		$c1 = 0;
		$c2 = 0;
		$c3 = 0;
		$c4 = 0;
		$c5 = 0;
		$c6 = 0;
		$c7 = 0;
		$c8 = 0;
		$c9 = 0;
		$c10 = 0;
		$c11 = 0;
		$c12 = 0;
		$c13 = 0;
		$c14 = 0;
		$c15 = 0;
		$c16 = 0;

		while($row2 = $stmt2->fetch()){
			if($row2['title'] == 'Customer Focus'){
				$c1 = $row2['rating'];
			}else if($row2['title'] == 'Accountability'){
				$c2 = $row2['rating'];
			}else if($row2['title'] == 'Professional Knowledge'){
				$c3 = $row2['rating'];
			}else if($row2['title'] == 'Adaptability'){
				$c4 = $row2['rating'];
			}else if($row2['title'] == 'Stress Management'){
				$c5 = $row2['rating'];
			}else if($row2['title'] == 'Effective Communication'){
				$c6 = $row2['rating'];
			}else if($row2['title'] == 'Teamwork'){
				$c7 = $row2['rating'];
			}else if($row2['title'] == 'Analytic/Critical Thinking/Sound Judgement'){
				$c8 = $row2['rating'];
			}else if($row2['title'] == 'Innovation/Creativity'){
				$c9 = $row2['rating'];
			}else if($row2['title'] == 'Values and Ethics'){
				$c10 = $row2['rating'];
			}else if($row2['title'] == 'Self-Management/Self- Development'){
				$c11 = $row2['rating'];
			}else if($row2['title'] == 'Compliance'){
				$c12 = $row2['rating'];
			}else if($row2['title'] == 'Planning and Organizing'){
				$c13 = $row2['rating'];
			}else if($row2['title'] == 'Leadership/ Management Skills'){
				$c14 = $row2['rating'];
			}else if($row2['title'] == 'Strategic Thinking'){
				$c15 = $row2['rating'];
			}else if($row2['title'] == 'Entrepreneurial Thinking'){
				$c16 = $row2['rating'];
			}
		}
		$status = "";
		if($row['status'] == 'A'){
			$status = "DRAFT";
		}else if($row['status'] == 'FA'){
			$status = "SUBMITTED";
		}else if($row['status'] == 'X'){
			$status = "APPROVED";
		}else if($row['status'] == 'F'){
			$status = "FINALIZED";
		}
		$data[] = array(
			'id'=> $row['id'],
			'appraisee_id'=> $row['appraisee_id'],
			'appraisee_name'=> $row['appraisee_name'],
			'status'=> $status,
			'position_name'=> $row['position_name'],
			'transaction_no'=> $row['transaction_no'],
			'div_name'=> $row['div_name'],
			'weighted_score'=> $row['weighted_score'],
			'c1'=> $c1,
			'c2'=> $c2,
			'c3'=> $c3,
			'c4'=> $c4,
			'c5'=> $c5,
			'c6'=> $c6,
			'c7'=> $c7,
			'c8'=> $c8,
			'c9'=> $c9,
			'c10'=> $c10,
			'c11'=> $c11,
			'c12'=> $c12,
			'c13'=> $c13,
			'c14'=> $c14,
			'c15'=> $c15,
			'c16'=> $c16
		);
	}

	echo json_encode($data);
}

function PMESReport2(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$search = $data['search'];
	$emps = $data['emps'];

	$data = array();
	$filterBy = "";
	$value = "";
	if($search->filter == 0){
		$filterBy = "a.appraisee_id";
		if($search->employee){
			$value = $search->employee->emp_code;
		}
	}else if($search->filter == 1){
		$filterBy = "b.position_id";
		$value = $search->position;
	}else if($search->filter == 4){
		$filterBy = "b.div_id";
		$value = $search->division;
	}else if($search->filter == 5){
		$filterBy = "a.review_type";
		$value = $search->review_type;
	}else if($search->filter == 9){
		$filterBy = "a.remarks";
		$value = $search->remarks;
	}else if($search->filter == 10){
		$filterBy = "a.status";
		$value = $search->status;
	}

	if($value){
		$sql = "SELECT a.*, b.div_name FROM pmes_evaluation a, pmes_position_profile b WHERE a.profile_id = b.id AND a.appraisee_id IN (" . $emps . ") AND period_from BETWEEN ? AND ? AND " . $filterBy . " = ?";
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($search->period_from, $search->period_to, $value));
	}else{
		$sql = "SELECT a.*, b.div_name FROM pmes_evaluation a, pmes_position_profile b WHERE a.profile_id = b.id AND a.appraisee_id IN (" . $emps . ") AND period_from BETWEEN ? AND ?";
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($search->period_from, $search->period_to));
	}
	
	while($row = $stmt->fetch()){
		$sql2 = "SELECT a.*, b.title from pmes_evaluation_competencies a, pmes_competencies b WHERE a.competency_id = b.id AND evaluation_id = ?";
		$db2 = null;
		$db2 = getConnection();
		$stmt2 = $db2->prepare($sql2);
		$stmt2->execute(array($row['id']));
		$c1 = 0;
		$c2 = 0;
		$c3 = 0;
		$c4 = 0;
		$c5 = 0;
		$c6 = 0;
		$c7 = 0;
		$c8 = 0;
		$c9 = 0;
		$c10 = 0;
		$c11 = 0;
		$c12 = 0;
		$c13 = 0;
		$c14 = 0;
		$c15 = 0;
		$c16 = 0;

		while($row2 = $stmt2->fetch()){
			if($row2['title'] == 'Customer Focus'){
				$c1 = $row2['rating'];
			}else if($row2['title'] == 'Accountability'){
				$c2 = $row2['rating'];
			}else if($row2['title'] == 'Professional Knowledge'){
				$c3 = $row2['rating'];
			}else if($row2['title'] == 'Adaptability'){
				$c4 = $row2['rating'];
			}else if($row2['title'] == 'Stress Management'){
				$c5 = $row2['rating'];
			}else if($row2['title'] == 'Effective Communication'){
				$c6 = $row2['rating'];
			}else if($row2['title'] == 'Teamwork'){
				$c7 = $row2['rating'];
			}else if($row2['title'] == 'Analytical/Critical Thinking & Sound Judgement'){
				$c8 = $row2['rating'];
			}else if($row2['title'] == 'Innovation/Creativity'){
				$c9 = $row2['rating'];
			}else if($row2['title'] == 'Values & Ethics'){
				$c10 = $row2['rating'];
			}else if($row2['title'] == 'Self-Management/Self- Development'){
				$c11 = $row2['rating'];
			}else if($row2['title'] == 'Compliance'){
				$c12 = $row2['rating'];
			}else if($row2['title'] == 'Planning and Organizing'){
				$c13 = $row2['rating'];
			}else if($row2['title'] == 'Leadership/ Management Skills'){
				$c14 = $row2['rating'];
			}else if($row2['title'] == 'Strategic Thinking'){
				$c15 = $row2['rating'];
			}else if($row2['title'] == 'Entrepreneurial Thinking'){
				$c16 = $row2['rating'];
			}
		}
		$status = "";
		if($row['status'] == 'A'){
			$status = "DRAFT";
		}else if($row['status'] == 'FA'){
			$status = "SUBMITTED";
		}else if($row['status'] == 'X'){
			$status = "APPROVED";
		}else if($row['status'] == 'F'){
			$status = "FINALIZED";
		}
		$data[] = array(
			'id'=> $row['id'],
			'appraisee_id'=> $row['appraisee_id'],
			'appraisee_name'=> $row['appraisee_name'],
			'status'=> $status,
			'position_name'=> $row['position_name'],
			'transaction_no'=> $row['transaction_no'],
			'div_name'=> $row['div_name'],
			'weighted_score'=> $row['weighted_score'],
			'c1'=> $c1,
			'c2'=> $c2,
			'c3'=> $c3,
			'c4'=> $c4,
			'c5'=> $c5,
			'c6'=> $c6,
			'c7'=> $c7,
			'c8'=> $c8,
			'c9'=> $c9,
			'c10'=> $c10,
			'c11'=> $c11,
			'c12'=> $c12,
			'c13'=> $c13,
			'c14'=> $c14,
			'c15'=> $c15,
			'c16'=> $c16
		);
	}

	echo json_encode($data);
}

function getCompetencyData(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$evaluation_id = $data['evaluation_id'];

	$data = array();

	$sql = "SELECT a.rating, b.title FROM pmes_evaluation_competencies a, pmes_competencies b WHERE a.competency_id = b.id AND a.evaluation_id = ?";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array($evaluation_id));
	while($row = $stmt->fetch()){
		$data[] = $row;
	}
	echo json_encode($data);
}

function getEvalHdr(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$evaluation_id = $data['evaluation_id'];
	
	$data = array();

	$sql = "SELECT a.*, b.dept_name FROM pmes_evaluation a, pmes_position_profile b WHERE a.profile_id = b.id AND a.id = ?";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array($evaluation_id));
	while($row = $stmt->fetch()){
		$data[] = $row;
	}
	echo json_encode(utf8ize($data));
}

function getPositionTitles(){

	//$sql = "SELECT DISTINCT position_id, position_name FROM pmes_position_profile WHERE status = 'X'";
	$sql = "SELECT a.id AS position_id, a.Post_title AS position_name, b.comp_prefix, a.dh, a.dvh, a.sh FROM position_list a, Company_list b WHERE a.comp_id = b.id ORDER BY a.Post_title";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute();
	while($row = $stmt->fetch()){
		$level = 0;
		if($row['dh'] == 'Y' || $row['dvh'] == 'Y' || $row['sh'] == 'Y'){
			$level = 1;
		}
		//$data[] = $row;
		$data[] = array(
			'position_id'=> $row['position_id'], 
			'position_name' => $row['position_name'], 
			'comp_prefix' => $row['comp_prefix'], 
			'level' => $level);
	}

	echo json_encode($data);
}

function deletePositionProfile(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$id = $data['id'];
	//$id = 30082;
	$data = array();
	$sql = "SELECT transaction_no FROM pmes_position_profile WHERE id = ?";
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array($id));

	$row = $stmt->fetch();

	try{
		if($row['transaction_no']){
			$transaction_no = $row['transaction_no'];
			$sql = "SELECT activity_reference FROM pmes_profile_activities WHERE transaction_no = ?";
			$db = null;
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute(array($transaction_no));
			while($row = $stmt->fetch()){
				$activity_reference = $row['activity_reference'];
				$sql2 = "DELETE pmes_profile_competencies WHERE activity_reference = '" . $activity_reference . "'";
				$db2 = null;
				$db2 = getConnection();
				$stmt2 = $db2->prepare($sql2);
				$stmt2->execute();
			}
			
			$sql = "DELETE pmes_profile_activities WHERE transaction_no = ?";
			$db = null;
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute(array($transaction_no));

			$sql = "DELETE pmes_position_profile WHERE id = ?";
			$db = null;
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute(array($id));

			$sql = "DELETE pmes_profile_comp_weight WHERE profile_id = ?";
			$db = null;
			$db = getConnection();
			$stmt = $db->prepare($sql);
			$stmt->execute(array($id));

			$data[] = array('message'=>'success');
		}else{
			$data[] = array('message'=>'failed');
		}
	}catch(PDOException $e){
		$data[] = array('message'=>'failed');
	}

	echo json_encode($data);
}

function deleteEvaluation(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$id = $data['id'];
	//$id = 27;
	$data = array();

	try{
		$sql = "DELETE pmes_evaluation WHERE id = ?";
		$db = null;
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($id));

		$sql = "DELETE pmes_evaluation_competencies WHERE evaluation_id = ?";
		$db = null;
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($id));

		$sql = "DELETE pmes_evaluation_activities WHERE evaluation_id = ?";
		$db = null;
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($id));
		$data[] = array('message'=>'success');

	}catch(PDOException $e){
		$data[] = array('message'=>'failed');
	}

	echo json_encode($data);
}

function bellChartData(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$array = $data['array'];

	//$array = array(1.95, 3.12, 4.74, 4.62, 2.90);
	$scale = array(1, 2, 3, 4, 5);
	$mean = array_sum($array)/count($array);
	$stdev = sd($array);
	$data = array();
	while(sizeof($scale) > sizeof($data)){
		$dist = ($scale[sizeof($data)] / sqrt(2*3.14) / $stdev / exp( pow(($scale[sizeof($data)] - $mean),2) / (2 * pow($stdev , 2)) ));
		$data[] = array('scale' => $scale[sizeof($data)], 'distribution' => $dist);
	}
	echo json_encode($data);
}

function sd_square($x, $mean) { return pow($x - $mean,2); }
	
function sd($array) {
	// square root of sum of squares devided by N-1
	return sqrt(array_sum(array_map("sd_square", $array, array_fill(0,count($array), (array_sum($array) / count($array)) ) ) ) / (count($array)-1) );
}

function getPMESDoc(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$company = $data['company'];
	$level = $data['level'];
	$data = array();

	try{
		$sql = "SELECT * FROM pmes_document_no WHERE company = ? AND app_level = ?";
		$db = null;
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array($company, $level));
		$row = $stmt->fetch();
		$data[] = $row;

	}catch(PDOException $e){
		$data[] = array('message'=>$e);
	}

	echo json_encode($data);
}

function insertNotification(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$message = $data['message'];
	$type = $data['type'];
	$emp_code = $data['emp_code'];
	$attention_to = $data['attention_to'];
	$evaluation_id = $data['evaluation_id'];

	try{
		$sql = "INSERT INTO notification_table(message, type, emp_code, attention_to, evaluation_id, flag) VALUES(?, ?, ?, ?, ?, ?)";
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array(
			(string)$message,
			(string)$type,
			(string)$emp_code,
			(string)$attention_to,
			(int)$evaluation_id,
			(string)'N'
		));
	}catch(PDOException $e){
		$data["message"] = "Error: " . $e;
	}

	echo json_encode($data);
}

function updatePMESNotif(){
	$app = Slim::getInstance();
	$app->response()->header("Content-Type", "application/json");
	$post = json_decode($app->request()->getBody());
	$data = get_object_vars($post);

	$evaluation_id = $data['evaluation_id'];
	$type = $data['type'];

	try{	
		$sql = "UPDATE notification_table SET flag = ?, date_flag = ? WHERE evaluation_id = ? AND type = ?";
		$db = getConnection();
		$stmt = $db->prepare($sql);
		$stmt->execute(array(
			(string)'Y',
			(string)date("Y-m-d H:i:s"),
			(int)$evaluation_id,
			(string)$type
		));
	}catch(PDOException $e){
		$data["message"] = "Error: " . $e;
	}

	echo json_encode($data);
}

?>