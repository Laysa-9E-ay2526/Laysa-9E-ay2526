function checkLogin() {
    let username = document.getElementById("userInput").value;
    let password = document.getElementById("passInput").value;
    let status = ""; 

    if (username === "" || password === "") {
        alert("Please fill in all fields!");
        return;
    }

    // 3. Logic for authentication (Example Credentials: admin / 1234)
    if (username === "dejan" && password === "1234") {
        status = "success";
    } else {
        status = "failed";
    }

    // 4. Switch Statement: Evaluates the login status as per instructions
    switch (status) {
        case "success":
            alert("Login Successful! Welcome to your Notebook.");
            window.location.href = "notebooks.html"; // Redirects to next page
            break;
        case "failed":
            alert("Invalid Username or Password. Try again.");
            break;
        default:
            alert("Error: Something went wrong.");
    }
}

for (let i = 1; i <= 3; i++) {
    console.log("System Check " + i + ": Ready");
}