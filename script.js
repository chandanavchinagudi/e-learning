function completeCourse() {
    let value = localStorage.getItem("courses") || 0;
    value++;
    localStorage.setItem("courses", value);
    alert("Course Completed!");
}

window.onload = function () {
    let value = localStorage.getItem("courses") || 0;
    let display = document.getElementById("count");

    if (display) {
        display.innerText = value;
    }
};