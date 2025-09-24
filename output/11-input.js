"use strict";
function getInfo() {
    console.log("getInfo function call");
    let nameInput = document.getElementById('username');
    const name = nameInput.value;
    let emailInput = document.getElementById('email');
    const email = emailInput.value;
    let ageInput = document.getElementById('age');
    const age = ageInput.value;
    console.log(name, email, age);
}
