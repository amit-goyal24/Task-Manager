let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let editId = null;

function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function display() {
    list.innerHTML = "";
    tasks.forEach(t => showCard(t));
}

function addTask() {
    let v = taskIn.value.trim();
    if(!v) return alert("Enter a task!");

    let t = { id: Date.now(), title: v, status:"pending" };
    tasks.push(t);
    save();
    showCard(t, true);
    taskIn.value = "";
}

function showCard(t, animate=false) {
    let d = document.createElement("div");
    d.className = "task slide " + (t.status == "completed" ? "completed":"");
    d.id = t.id;

    d.innerHTML = `
        <b>${t.title}</b> <br>
        Status: ${t.status}<br>
        <button onclick="openEdit(${t.id})">Edit</button>
        <button onclick="completeTask(${t.id})">Complete</button>
        <button onclick="deleteTask(${t.id})" style="color:red;">Delete</button>
    `;

    list.appendChild(d);

    setTimeout(() => d.classList.add("show"), 50);
}

function completeTask(id) {
    let t = tasks.find(x => x.id == id);
    t.status = "completed";
    save();

    let el = document.getElementById(id);
    el.classList.add("completed");
}

function deleteTask(id) {
    let el = document.getElementById(id);
    el.classList.add("delete");

    setTimeout(() => {
        tasks = tasks.filter(x => x.id != id);
        save();
        el.remove();
    }, 400);
}

function filterTasks(type) {
    document.querySelectorAll(".fbtn").forEach(b => b.classList.remove("active"));
    event.target.classList.add("active");

    document.querySelectorAll(".task").forEach(t => {
        let obj = tasks.find(x => x.id == t.id);

        if(type == "all") t.style.display = "block";
        else if(type == "pending" && obj.status == "pending") t.style.display = "block";
        else if(type == "completed" && obj.status == "completed") t.style.display = "block";
        else t.style.display = "none";
    });
}

function openEdit(id) {
    editId = id;
    let t = tasks.find(x => x.id == id);
    editIn.value = t.title;

    modalBg.style.display = "flex";
    setTimeout(() => modal.classList.add("show"), 30);
}

function closeModal() {
    modal.classList.remove("show");
    setTimeout(() => modalBg.style.display = "none", 300);
}

function saveEdit() {
    let t = tasks.find(x => x.id == editId);
    t.title = editIn.value;
    save();
    display();
    closeModal();
}

display();
