// Welcome player
let playerName = prompt("Welcome to Bear Ninja Hunter! Please enter your name to get started:");

// Cancel or empty name check
if (playerName === null || playerName.trim() === "") {
    alert("Please Press F5 to Play Again.");
} else {

    alert("Hi " + playerName + "! Let's play!!");

    // Ask for user choice
    let userChoice = prompt("Who are you: Bear, Ninja, or Hunter?");

    if (userChoice === null || userChoice.trim() === "") {
        alert("Cancelled! Please Press F5 to Play Again.");
    } else {

        userChoice = userChoice.toLowerCase();
        let computerChoice = "bear"; // Hardcoded for Part 1 🔥
        let result = "";

        // Check valid input
        if (userChoice === "bear" || userChoice === "ninja" || userChoice === "hunter") {

            // Game logic - conditionals only ✅
            if (userChoice === computerChoice) {
                result = "It's a tie!";
            } else if (userChoice === "bear" && computerChoice === "ninja") {
                result = "You win! Bear beats Ninja!";
            } else if (userChoice === "ninja" && computerChoice === "hunter") {
                result = "You win! Ninja beats Hunter!";
            } else if (userChoice === "hunter" && computerChoice === "bear") {
                result = "You win! Hunter beats Bear!";
            } else {
                result = "Computer wins!";
            }

            // Output results BOTH on page + console ✅
            document.write(playerName + ", you chose " + userChoice + "!<br>");
            document.write("The computer chose " + computerChoice + "!<br>");
            document.write(result);

            console.log(playerName + ", you chose " + userChoice + "!");
            console.log("The computer chose " + computerChoice + "!");
            console.log(result);

        } else {
            alert("Invalid Entry\nPlease Press F5 to Play Again.");
        }
    }
}
