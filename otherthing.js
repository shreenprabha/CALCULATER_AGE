function calculateAge() {
    // Get the value from the date input field
    const birthdateInput = document.getElementById('birthdate').value;
    const resultDiv = document.getElementById('result');

    // Check if a date was actually selected
    if (!birthdateInput) {
        resultDiv.textContent = "Please select your birth date.";
        return;
    }

    // Convert the input string to a Date object
    const birthDate = new Date(birthdateInput);
    const currentDate = new Date();

    // Check for future date selection
    if (birthDate > currentDate) {
        resultDiv.textContent = "You haven't been born yet! 😉";
        return;
    }

    // --- Age Calculation Logic ---
    let age = currentDate.getFullYear() - birthDate.getFullYear();
    const monthDifference = currentDate.getMonth() - birthDate.getMonth();
    
    // Adjust the age if the current month/day is before the birth month/day
    if (monthDifference < 0 || (monthDifference === 0 && currentDate.getDate() < birthDate.getDate())) {
        age--;
    }

    // Display the result
    resultDiv.innerHTML = `Your age is **${age}** years old.`;
}