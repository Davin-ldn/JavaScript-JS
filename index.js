let student = false;
let teacher = true;
let unemployed = true;

if (student || teacher) {
    document.getElementById("box").textContent = "Yes It is True";
} else {
    document.getElementById("box").textContent = "No It is False";
}

if (student && teacher) {
    document.getElementById("box").textContent = "Both are true";
} else {
    document.getElementById("box").textContent = "Both are not true";
}

if (!unemployed) {
    document.getElementById("box").textContent = "Now, I'm a student!";
} else {
    document.getElementById("box").textContent = "I'm unemployed.";
}