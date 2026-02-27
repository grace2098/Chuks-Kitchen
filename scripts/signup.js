
const emailInput = document.getElementById("emailsignup");
const phoneInput = document.getElementById("phonesignup");
const passwordInput = document.getElementById("passwordsignup");
const confirmInput = document.getElementById("confirm");
const signupBtn = document.querySelector(".contbtn");
const termsCheckbox = document.querySelector(".terms input");

function showError(message) {
    let error = document.querySelector(".error-message");

    if (!error) {
        error = document.createElement("p");
        error.classList.add("error-message");
        error.style.color = "red";
        error.style.marginTop = "10px";
        error.style.fontSize = "15px"
        signupBtn.parentElement.appendChild(error);
    }

    error.textContent = message;
}

function clearError() {
    const error = document.querySelector(".error-message");
    if (error) error.remove();
}

signupBtn.addEventListener("click", function () {

    clearError();

    const email = emailInput.value.trim();
    const phone = phoneInput.value.trim();
    const password = passwordInput.value.trim();
    const confirmPassword = confirmInput.value.trim();

    if (!email || !phone || !password || !confirmPassword) {
        showError("All fields are required.");
        return;
    }

    if (password.length < 6) {
        showError("Password must be at least 6 characters.");
        return;
    }

    if (password !== confirmPassword) {
        showError("Passwords do not match.");
        return;
    }

    if (!termsCheckbox.checked) {
        showError("You must agree to the Terms & Conditions.");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const userExists = users.some(user => user.email === email);

    if (userExists) {
        showError("Email already registered.");
        return;
    }

    const newUser = {
        id: Date.now(),
        email: email,
        phone: phone,
        password: password,
        cart: []
    };

    users.push(newUser);


    localStorage.setItem("users", JSON.stringify(users));

    alert("Account created successfully!");
    window.location.href = "/pages/signin.html";
});