<?php
include 'db.php';
$result = mysqli_query($conn,"SELECT * FROM tasks");
while($row = mysqli_fetch_assoc($result)){
    echo "<li>".$row['title']." <button onclick='deleteTask(".$row['id'].")'>❌</button></li>";
}
?>
