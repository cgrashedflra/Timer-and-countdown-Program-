// Default values for the range
let start = 0, end = 100; // Default start and end values

// Event listener for when the 'start' input changes
document.querySelector(".start").addEventListener("input", (event) => {
    // Update the 'start' value with the input from the user
    start = Number(event.target.value);
})

// Event listener for when the 'end' input changes
document.querySelector(".end").addEventListener("input", (event) => {
    // Update the 'end' value with the input from the user
    end = Number(event.target.value);
})

// Event listener for the "Generate" button click
document.querySelector(".btn").addEventListener("click", () => {
    // Generate a random number between 'start' and 'end'
    const randomNumber = Math.floor(Math.random() * (end - start + 1)) + start;
    const audio = new Audio("./click sounds/hard-typewriter-click.wav"); // Replace with your file path
    audio.play();
    // Display the generated random number inside the '.cnttxt' element
    document.querySelector(".cnttxt").innerHTML = randomNumber;
});

// Event listener for the "Reset" button click
document.querySelector(".reset").addEventListener("click", () => {
    // Reset the displayed random number to 0
    document.querySelector(".cnttxt").innerHTML = "0";
    const audio = new Audio("./click sounds/ui-zoom-out.wav"); // Replace with your file path
    audio.play();
    // Clear the input fields for both start and end values
    document.querySelector(".end").value = "";  // Clear the 'end' input field
    document.querySelector(".start").value = "";  // Clear the 'start' input field

    // Reset the placeholders for both start and end inputs
    document.querySelector(".end").placeholder = "end";  // Reset 'end' placeholder
    document.querySelector(".start").placeholder = "start";  // Reset 'start' placeholder

    // Reset the start and end variables to their default values
    start = 0;
    end = 100;
});
