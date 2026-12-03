let age = document.getElementById ("age");

let birthdate = prompt("in which year were u born?");

let theage = 2026 - (birthdate);

age.innerHTML = "u are " + theage + " years old"

console.log(age);
