<?php

function toPositions(){
	$data = array();
	$departments = array();
	$divisions = array();

	$comp_id = 9;
	$sql = "SELECT * FROM pmes_department WHERE comp_id LIKE '%" . $comp_id . "%'";
	$db = null;
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute();

	while($row = $stmt->fetch()){
		$data[] = $row;

	}

	echo json_encode($data);
}

function diff($v1, $v2) {
    return ($v1-$v2) < 0 ? (-1)*($v1-$v2) : ($v1-$v2);
}
function test111(){
	$id = 9;
	$data = array();
	$sql = "SELECT a.*, b.dept_name, c.div_name FROM organization_table a, pmes_department b, pmes_division c WHERE a.head_by = ? AND a.dept_id = b.id AND a.div_id = c.id";
	$db = null;
	$db = getConnection();
	$stmt = $db->prepare($sql);
	$stmt->execute(array($id));

	while($row = $stmt->fetch()){
		//$data[] = $row;
		if((int)$row['pseudo'] >= 1 && $row['agency'] == 'Y'){
			$x = array();
			$qty = (int)$row['qty'];
			while($qty > 0){
				$x[] = array(
							'text'=>array(
								'name'=>$row['position_title'],
								'title'=>$row['div_name']
							),
							'connectors'=>array(
								'stroke-dasharray'=>'- '
							),
							'image'=>'contents/images/employees/'. empPic($row['assignee']),
							'HTMLclass'=>'agency-color',
							'childrenDropLevel'=>dropLevel($row['drop_level']),
							'children'=>loopPosition($row['id'])
						);
				$qty--;
			}
			$y = 0;
			$pseudo = array();
			$pseudo = array(
						'pseudo'=>true,
						'children'=>$pseudo
					);
			while((int)$row['pseudo'] > $y){
				$y++;
				echo (diff((int)$row['pseudo'], (int)$y));
				if((diff((int)$row['pseudo'], (int)$y)) == 0){
					if($y == 2){
						$pseudo['children']['children'] = $x;
					}else if($y == 3){
						$pseudo['children']['children']['children'] = $x;
					}else if($y == 4){
						$pseudo['children']['children']['children']['children'] = $x;
					}else if($y == 5){
						$pseudo['children']['children']['children']['children']['children'] = $x;
					}else{
						$pseudo['children']['children']['children']['children']['children']['children'] = $x;
					}
					
				}else{
					$pseudo['children'] = $pseudo;
				}
			}
			
			//echo json_encode($pseudo[0]['children']);
			echo json_encode($pseudo);
			/*$data[] = array(
							'pseudo'=>true,
							'children'=>$x
						);*/
		}else{
			$qty = (int)$row['qty'];
			while($qty > 0){
				$data[] = array(
							'text'=>array(
								'name'=>$row['position_title'],
								'title'=>$row['div_name']
							),
							'image'=>'contents/images/employees/'. empPic($row['assignee']),
							'childrenDropLevel'=>dropLevel($row['drop_level']),
							'children'=>loopPosition($row['id'])
						);
				$qty--;
			}
		}
	}

	//echo json_encode($data);
}


?>