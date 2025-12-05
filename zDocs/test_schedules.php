<?php
// Simple test to check schedules data directly from database

$serverName = "localhost\\SQLEXPRESS"; // Your SQL Server instance
$database = "hrisplus"; // Your database name
$uid = "sa"; // Your username
$pwd = "p@ssw0rd"; // Your password

try {
    $conn = new PDO("sqlsrv:Server=$serverName;Database=$database", $uid, $pwd);
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    // Get the record
    $sql = "SELECT id, training_plan_id, training_course_id, schedules FROM training_plan_details WHERE id = 83";
    $stmt = $conn->prepare($sql);
    $stmt->execute();
    $row = $stmt->fetch(PDO::FETCH_ASSOC);
    
    echo "<h2>Record ID 83:</h2>";
    echo "<pre>";
    print_r($row);
    echo "</pre>";
    
    if ($row && $row['schedules']) {
        echo "<h3>Raw Schedules String:</h3>";
        echo "<pre>" . htmlspecialchars($row['schedules']) . "</pre>";
        
        echo "<h3>After JSON Decode:</h3>";
        $decoded = json_decode($row['schedules'], true);
        echo "<pre>";
        print_r($decoded);
        echo "</pre>";
        
        if ($decoded) {
            echo "<p style='color:green;'>✓ JSON decoded successfully! Found " . count($decoded) . " schedule(s)</p>";
        } else {
            echo "<p style='color:red;'>✗ JSON decode failed: " . json_last_error_msg() . "</p>";
        }
    } else {
        echo "<p style='color:red;'>✗ Schedules column is NULL or empty</p>";
    }
    
} catch(PDOException $e) {
    echo "<p style='color:red;'>Error: " . $e->getMessage() . "</p>";
}
?>
