// Get elements
const emailInput = document.getElementById("emaillogin");
const passwordInput = document.getElementById("passwordlogin");
const loginBtn = document.querySelector(".contbtn");

// Create error message element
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

// Clear error
function clearError() {
    const error = document.querySelector(".error-message");
    if (error) error.remove();
}

// Login function
loginBtn.addEventListener("click", function () {

    clearError();

    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    if (email === "" || password === "") {
        showError("Please fill in all fields.");
        return;
    }

    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem("users")) || [];

    // Check if user exists
    const foundUser = users.find(user => 
        (user.email === email || user.phone === email) && 
        user.password === password
    );

    if (!foundUser) {
        showError("Invalid email/phone or password.");
        return;
    }

    // Save logged in user
    localStorage.setItem("currentUser", JSON.stringify(foundUser));

    alert("Login successful!");

    // Redirect to explore page
    window.location.href = "/pages/Home.html";
});