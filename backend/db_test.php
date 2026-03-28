<?php
$mysqli = new mysqli("localhost", "root", "", "teacher_management");

if ($mysqli->connect_errno) {
    echo "Failed to connect to MySQL: " . $mysqli->connect_error;
    exit();
}

$res = $mysqli->query("SHOW TABLES");
echo "Connected successfully. Tables: ";
while ($row = $res->fetch_array()) {
    echo $row[0] . " ";
}
?>
