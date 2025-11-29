function fakeLogin(event) {
    event.preventDefault();

    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    // Fake testing credentials
    if (user === "admin" && pass === "1234") {
        document.getElementById("message").style.color = "green";
        document.getElementById("message").innerText = "Login successful!";
    } else {
        document.getElementById("message").style.color = "red";
        document.getElementById("message").innerText = "Invalid username or password!";
    }
}
