let count = 1;

function val(id){
return document.getElementById(id).value;
}

function addData(){

let annual10 = Number(val("a10"));
let annual12 = Number(val("a12"));
let pass = Number(val("passscore"));

let result =
(annual10 >= pass && annual12 >= pass)
? "PASS ✅"
: "FAIL ❌";

let row = document.getElementById("table").insertRow();

row.insertCell(0).innerHTML = count++;
row.insertCell(1).innerHTML = val("name");
row.insertCell(2).innerHTML = val("dob");
row.insertCell(3).innerHTML = val("gender");
row.insertCell(4).innerHTML = val("age");
row.insertCell(5).innerHTML = val("state");
row.insertCell(6).innerHTML = val("district");
row.insertCell(7).innerHTML = val("address");
row.insertCell(8).innerHTML = val("grade69");
row.insertCell(9).innerHTML = val("grade1012");
row.insertCell(10).innerHTML = val("q10");
row.insertCell(11).innerHTML = val("h10");
row.insertCell(12).innerHTML = annual10;
row.insertCell(13).innerHTML = val("q12");
row.insertCell(14).innerHTML = val("h12");
row.insertCell(15).innerHTML = annual12;
row.insertCell(16).innerHTML = pass;
row.insertCell(17).innerHTML = result;

calculateAnalytics();
}

function calculateAnalytics(){

let table=document.getElementById("table");

let students=table.rows.length-1;

let pass=0;
let fail=0;

for(let i=1;i<table.rows.length;i++){

let result=table.rows[i].cells[17].innerHTML;

if(result.includes("PASS"))
pass++;
else
fail++;
}

let percent=
students>0
? ((pass/students)*100).toFixed(2)
: 0;

document.getElementById("totalStudents").innerHTML=students;
document.getElementById("passStudents").innerHTML=pass;
document.getElementById("failStudents").innerHTML=fail;
document.getElementById("passPercent").innerHTML=percent+"%";
}

function signup() {

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if(email === "" || password === ""){

        alert("Please enter Email and Password");
        return;
    }

    localStorage.setItem("email", email);
    localStorage.setItem("password", password);

    alert("Signup Successful!");

    document.getElementById("email").value = "";
    document.getElementById("password").value = "";
}

function login() {

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let storedEmail = localStorage.getItem("email");
    let storedPassword = localStorage.getItem("password");

    if(email === storedEmail && password === storedPassword){

        alert("Login Successful");

        window.location.href = "dashboard.html";

    } else {

        alert("Invalid Email or Password");
    }
}