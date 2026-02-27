const emailInput = document.getElementById("emaillogin");
const passwordInput = document.getElementById("passwordlogin");
const loginBtn = document.querySelector(".contbtn");
function showError(message) {
    let error = document.querySelector(".error-message");

    if (!error) {
        error = document.createElement("p");
        error.classList.add("error-message");
        error.style.color = "red";
        error.style.marginTop = "10px";
        loginBtn.parentElement.appendChild(error);
    }

    error.textContent = message;
}


function clearError() {
    const error = document.querySelector(".error-message");
    if (error) error.remove();
}

loginBtn.addEventListener("click", function () {

    clearError();

    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    if (email === "" || password === "") {
        showError("Please fill in all fields.");
        return;
    }
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const foundUser = users.find(user => 
        (user.email === email || user.phone === email) && 
        user.password === password
    );

    if (!foundUser) {
        showError("Invalid email/phone or password.");
        return;
    }

  
    localStorage.setItem("currentUser", JSON.stringify(foundUser));

    alert("Login successful!");

 
    window.location.href = "/pages/Home.html";
});