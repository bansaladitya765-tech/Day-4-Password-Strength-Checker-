// Password Strength Checker Logic

// Define special characters to check
const SPECIAL_CHARACTERS = "!@#$%^&*";

/**
 * Check if password meets length requirement (8 or more characters)
 * @param {string} password - The password to check
 * @returns {boolean} - True if length is 8 or more
 */
function hasMinimumLength(password) {
    return password.length >= 8;
}

/**
 * Check if password contains at least one number
 * @param {string} password - The password to check
 * @returns {boolean} - True if contains at least one number
 */
function hasNumber(password) {
    // Loop through each character to find a digit
    for (let i = 0; i < password.length; i++) {
        if (password[i] >= '0' && password[i] <= '9') {
            return true;
        }
    }
    return false;
}

/**
 * Check if password contains at least one special character
 * @param {string} password - The password to check
 * @returns {boolean} - True if contains at least one special character
 */
function hasSpecialCharacter(password) {
    // Loop through each character in the password
    for (let i = 0; i < password.length; i++) {
        // Check if character exists in special characters string
        if (SPECIAL_CHARACTERS.includes(password[i])) {
            return true;
        }
    }
    return false;
}

/**
 * Determine password strength based on criteria
 * Strong: All three conditions met
 * Medium: At least two conditions met
 * Weak: Less than two conditions met
 * @param {string} password - The password to check
 * @returns {string} - 'Strong', 'Medium', or 'Weak'
 */
function determineStrength(password) {
    // Check all three criteria
    const passesLength = hasMinimumLength(password);
    const passesNumber = hasNumber(password);
    const passesSpecial = hasSpecialCharacter(password);

    // Count how many criteria are met
    let criteriaCount = 0;
    if (passesLength) criteriaCount++;
    if (passesNumber) criteriaCount++;
    if (passesSpecial) criteriaCount++;

    // Determine strength based on number of criteria met
    if (criteriaCount === 3) {
        return 'Strong';
    } else if (criteriaCount === 2) {
        return 'Medium';
    } else {
        return 'Weak';
    }
}

/**
 * Update the UI to show which criteria are met
 * @param {string} password - The password to check
 */
function updateCriteriaUI(password) {
    // Check each criterion
    const lengthMet = hasMinimumLength(password);
    const numberMet = hasNumber(password);
    const specialMet = hasSpecialCharacter(password);

    // Update length criterion
    const lengthIcon = document.getElementById('lengthIcon');
    if (lengthMet) {
        lengthIcon.classList.remove('unchecked');
        lengthIcon.classList.add('checked');
    } else {
        lengthIcon.classList.remove('checked');
        lengthIcon.classList.add('unchecked');
    }

    // Update number criterion
    const numberIcon = document.getElementById('numberIcon');
    if (numberMet) {
        numberIcon.classList.remove('unchecked');
        numberIcon.classList.add('checked');
    } else {
        numberIcon.classList.remove('checked');
        numberIcon.classList.add('unchecked');
    }

    // Update special character criterion
    const specialIcon = document.getElementById('specialIcon');
    if (specialMet) {
        specialIcon.classList.remove('unchecked');
        specialIcon.classList.add('checked');
    } else {
        specialIcon.classList.remove('checked');
        specialIcon.classList.add('unchecked');
    }
}

/**
 * Update the strength indicator display
 * @param {string} strength - 'Strong', 'Medium', or 'Weak'
 */
function updateStrengthIndicator(strength) {
    const indicator = document.getElementById('strengthIndicator');
    const strengthText = document.getElementById('strengthText');
    const barFill = document.getElementById('strengthBarFill');

    // Remove all strength classes
    indicator.classList.remove('weak', 'medium', 'strong');
    barFill.classList.remove('weak', 'medium', 'strong');

    // Add appropriate strength class and text
    if (strength === 'Strong') {
        indicator.classList.add('strong');
        barFill.classList.add('strong');
        strengthText.textContent = '✓ Strong Password';
    } else if (strength === 'Medium') {
        indicator.classList.add('medium');
        barFill.classList.add('medium');
        strengthText.textContent = '⚠ Medium Password';
    } else {
        indicator.classList.add('weak');
        barFill.classList.add('weak');
        strengthText.textContent = '✗ Weak Password';
    }

    // Show the indicator
    indicator.classList.add('show');
}

/**
 * Main function to check password strength
 * Called when user clicks the Check Strength button
 */
function checkPassword() {
    const passwordInput = document.getElementById('password');
    const password = passwordInput.value;

    // If password is empty, show all criteria as unchecked
    if (password === '') {
        updateCriteriaUI('');
        const indicator = document.getElementById('strengthIndicator');
        indicator.classList.remove('show');
        return;
    }

    // Update criteria UI
    updateCriteriaUI(password);

    // Determine strength
    const strength = determineStrength(password);

    // Update strength indicator
    updateStrengthIndicator(strength);

    // Log results to console for verification
    console.log('Password:', password);
    console.log('Strength:', strength);
    console.log('Length >= 8:', hasMinimumLength(password));
    console.log('Has Number:', hasNumber(password));
    console.log('Has Special Character:', hasSpecialCharacter(password));
}

// Toggle password visibility
document.getElementById('togglePassword').addEventListener('change', function() {
    const passwordInput = document.getElementById('password');
    if (this.checked) {
        passwordInput.type = 'text';
    } else {
        passwordInput.type = 'password';
    }
});

// Real-time password checking as user types
document.getElementById('password').addEventListener('input', function() {
    // Update criteria UI in real-time
    updateCriteriaUI(this.value);

    // Determine and display strength in real-time
    if (this.value !== '') {
        const strength = determineStrength(this.value);
        updateStrengthIndicator(strength);
    } else {
        const indicator = document.getElementById('strengthIndicator');
        indicator.classList.remove('show');
    }
});

// Allow checking password with Enter key
document.getElementById('password').addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        checkPassword();
    }
});