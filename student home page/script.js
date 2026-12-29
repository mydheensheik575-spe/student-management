function showPage(pageId) {

    let pages = document.querySelectorAll(".content-page");

    pages.forEach(function(page) {
        page.style.display = "none";
    });

    document.getElementById(pageId).style.display = "block";

}
function editProfile() {

    document.getElementById("student-details").style.display = "none";

    document.getElementById("edit-profile-form").style.display = "block";

    document.getElementById("edit-name").value =
        document.getElementById("student-name").textContent;

    document.getElementById("edit-register").value =
        document.getElementById("student-register").textContent;

    document.getElementById("edit-email").value =
        document.getElementById("student-email").textContent;

    document.getElementById("edit-dob").value =
        document.getElementById("student-dob").textContent;

    document.getElementById("edit-department").value =
        document.getElementById("student-department").textContent;

    document.getElementById("edit-advisor").value =
        document.getElementById("student-advisor").textContent;
}
   




function cancelEdit() {
    document.getElementById("edit-profile-form").style.display = "none";


    document.getElementById("edit-profile-form").style.display = "none";

    document.getElementById("student-details").style.display = "block";

    
}

function saveProfile() {

    document.getElementById("student-name").textContent =
        document.getElementById("edit-name").value;

    document.getElementById("student-register").textContent =
        document.getElementById("edit-register").value;

    document.getElementById("student-email").textContent =
        document.getElementById("edit-email").value;

    document.getElementById("student-dob").textContent =
        document.getElementById("edit-dob").value;

    document.getElementById("student-department").textContent =
        document.getElementById("edit-department").value;

    document.getElementById("student-advisor").textContent =
        document.getElementById("edit-advisor").value;

    document.getElementById("edit-profile-form").style.display = "none";
    document.getElementById("edit-profile-form").style.display = "none";
    document.getElementById("student-details").style.display = "block";

}
