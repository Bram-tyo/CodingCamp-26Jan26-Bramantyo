// JavaScript to display a welcome message to the user
welcomeMessage();

// Function to display a welcome message to the user
function welcomeMessage() {
    // Prompt the user for their name
    let userResponse = prompt("Welcome to Bramantyo Website! What is your name?");

    // Handle case where user cancels or enters an empty name
    if (userResponse === null || userResponse.trim() === "") {
        userResponse = "Guest";
    }

    // Display the welcome message
    document.getElementById("welcome-speech").innerText = `Hi, ${userResponse}! Welcome to Bramantyo Website.`;

}

// Function to handle message submission (currently empty)
function submitMessage() { 
    
}


// Submit Message
function submitMessage() {

    // Ambil data
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    // Validasi
    if (name === "" || email === "" || message === "") {
        alert("Please fill in all fields!");
        return false;
    }

    // Waktu sekarang
    let now = new Date();
    let timeString = now.toLocaleString();

    // Tampilkan ke output
    document.getElementById("time").innerText = timeString;
    document.getElementById("out-name").innerText = name;
    document.getElementById("out-email").innerText = email;
    document.getElementById("out-message").innerText = message;

    // Reset form
    document.querySelector(".message-form").reset();

    return false; // Supaya tidak reload
}