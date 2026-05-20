function signup() {

    let username = document.getElementById("username").value;

    let password = document.getElementById("password").value;

    if (username === "" || password === "") {
        return;
    }

    let user = {
        username: username,
        password: password
    };

    localStorage.setItem("user", JSON.stringify(user));

    document.getElementById("message").textContent =
        "Signup Successful!";
}

function login() {

    let username = document.getElementById("username").value;

    let password = document.getElementById("password").value;

    let savedUser =
        JSON.parse(localStorage.getItem("user"));

    if (
        savedUser &&
        username === savedUser.username &&
        password === savedUser.password
    ) {

        document.getElementById("message").textContent =
            "Welcome, " + username + "!";

    } else {

        document.getElementById("message").textContent =
            "Invalid Username or Password";
    }
}

function logout() {
    document.getElementById("message").textContent =
        "Logged Out";
}