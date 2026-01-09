function addTask() {
    let task = document.getElementById("task").value;
    fetch("add_task.php", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: "task=" + task
    }).then(() => loadTasks());
}
function loadTasks() {
    fetch("fetch_tasks.php")
        .then(res => res.text())
        .then(data => document.getElementById("taskList").innerHTML = data);
}
function deleteTask(id) {
    fetch("delete_task.php?id=" + id)
        .then(() => loadTasks());
}
loadTasks();
