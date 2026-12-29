function showStudent() {
    document.querySelector(".header").style.display = "none";
    document.querySelector(".button1").style.display = "none";
    document.querySelector(".button2").style.display = "none";

    document.querySelector(".student-login").style.display = "block";
    document.querySelector(".staff-login").style.display = "none";
}

function showStaff() {
    document.querySelector(".header").style.display = "none";
    document.querySelector(".button1").style.display = "none";
    document.querySelector(".button2").style.display = "none";

    document.querySelector(".staff-login").style.display = "block";
    document.querySelector(".student-login").style.display = "none";
}

function goHome() {
    document.querySelector(".header").style.display = "block";
    document.querySelector(".button1").style.display = "block";
    document.querySelector(".button2").style.display = "block";

    document.querySelector(".student-login").style.display = "none";
    document.querySelector(".staff-login").style.display = "none";
}