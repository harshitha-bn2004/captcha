let number1;
let number2;

function generateCaptcha() {
    number1 = Math.floor(Math.random() * 20);
    number2 = Math.floor(Math.random() * 20);

    document.getElementById("num1").textContent = number1;
    document.getElementById("num2").textContent = number2;
}

function validateEmail(email) {
    let pattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    return pattern.test(email);
}

function showMessage(text, color) {
    let message = document.getElementById("message");
    message.textContent = text;
    message.style.color = color;
}

function checkForm() {
    let name = document.getElementById("fname").value.trim();
    let email = document.getElementById("email").value.trim();
    let captchaValue = document.getElementById("captchaInput").value.trim();

    if (name === "") {
        showMessage("Please enter your name!", "yellow");
        return;
    }

    if (!validateEmail(email)) {
        showMessage("Please enter valid email!", "yellow");
        return;
    }

    if (parseInt(captchaValue) !== number1 + number2) {
        showMessage("Wrong captcha. Try again!", "orange");
        generateCaptcha();
        return;
    }

    showMessage("Registration Successful 🎉", "lightgreen");
}

document.getElementById("submitBtn").addEventListener("click", checkForm);
document.getElementById("refreshBtn").addEventListener("click", generateCaptcha);

generateCaptcha();