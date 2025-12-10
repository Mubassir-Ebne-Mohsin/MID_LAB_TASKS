let userType = document.getElementById("userType");
let rollField = document.getElementById("rollField");
let departmentField = document.getElementById("departmentField");

rollField.style.display="none";
departmentField.style.display="none";



userType.addEventListener("change", function (e) {
e.preventDefault;

    if (userType.value === "student") {
        rollField.style.display = "block";  

        departmentField.style.display = "none";  
        return;  
    } 
    else if (userType.value === "teacher") {

        departmentField.style.display = "block";   
        rollField.style.display = "none";    
        return;
    } else{

        rollField.style.display = "none";

        deptField.style.display = "none";
        return;
    }

});

