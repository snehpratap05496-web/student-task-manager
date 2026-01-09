<?php
include 'db.php';
$task = $_POST['task'];
mysqli_query($conn,"INSERT INTO tasks (title,status) VALUES ('$task','Pending')");
?>
