document.getElementById("addBtn").addEventListener("click", function () {
    
    let name = document.getElementById("name").value.trim();
    let roll = document.getElementById("roll").value.trim();
    let dept = document.getElementById("department").value.trim();

    if (name === "" || roll === "" || dept === "") {
        alert("Please fill all fields before adding!");
        return;
    }

    let tbody = document.querySelector("#studentTable tbody");

    let row = document.createElement("tr");

    let nameTd = document.createElement("td");
    let rollTd = document.createElement("td");
    let deptTd = document.createElement("td");
    let actionTd = document.createElement("td");

    nameTd.textContent = name;
    rollTd.textContent = roll;
    deptTd.textContent = dept;

    let delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.className = "deleteBtn";

    delBtn.addEventListener("click", function () {
        row.remove();
    });

    actionTd.appendChild(delBtn);

    row.appendChild(nameTd);
    row.appendChild(rollTd);
    row.appendChild(deptTd);
    row.appendChild(actionTd);

    tbody.appendChild(row);


});
