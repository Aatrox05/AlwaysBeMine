
// State variables
let currentScreen = 1;
const totalScreens = 5;

// Elements
const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const bgDecor = document.querySelector('.background-decor');

// Messages to cycle through on 'No' click
const noTexts = [
    "Are you sure?", 
    "Really sure?", 
    "Think again!", 
    "Last chance!", 
    "Surely not?", 
    "You might regret this!", 
    "Give it another thought!", 
    "Are you absolutely certain?", 
    "Have a heart!", 
    "Don't be so cold!", 
    "Change of heart?", 
    "I wouldn't ask if I wasn't checkin'!"
];

let noClickCount = 0;

/**
 * Transition to the next screen.
 * @param {number} screenNumber 
 */
function nextScreen(screenNumber) {
    // Hide current screen
    const currentElement = document.getElementById(`screen-${currentScreen}`);
    if (currentElement) {
        currentElement.classList.remove('active-screen');
        currentElement.classList.add('hidden');
    }

    // Show next screen
    const nextElement = document.getElementById(`screen-${screenNumber}`);
    if (nextElement) {
        nextElement.classList.remove('hidden');
        nextElement.classList.add('active-screen');
        currentScreen = screenNumber;
    }

    // Special effects for specific screens
    if (screenNumber === 5) {
        launchConfetti();
    }
}

/**
 * Handle the logic when 'No' is clicked.
 * It makes the 'Yes' button grow larger and changes the 'No' button text.
 */
function handleNo() {
    noClickCount++;

    // Change No button text
    const textIndex = Math.min(noClickCount, noTexts.length - 1);
    noBtn.innerHTML = noTexts[textIndex];

    // Grow Yes button
    const currentSize = parseFloat(window.getComputedStyle(yesBtn).fontSize);
    const newSize = currentSize * 1.5;
    yesBtn.style.fontSize = `${newSize}px`;

    // Visual feedback on No button
    noBtn.style.transform = `translateX(${Math.random() * 50 - 25}px)`; 
    
    // If they persist too long, maybe make Yes take over
    if (noClickCount > 5) {
        // grow padding too
        const currentPad = parseFloat(window.getComputedStyle(yesBtn).paddingTop);
        yesBtn.style.padding = `${currentPad * 1.5}px ${currentPad * 3}px`;
    }
}

/**
 * Optional: Move the No button on hover to make it hard to click
 */
function dodgeNo() {
    // Only dodge if we are on a large screen (mouse) to avoid mobile frustration
    if (window.innerWidth > 768) {
        // Simple little shake or move
        const x = Math.random() * 100 - 50; 
        const y = Math.random() * 100 - 50;
        noBtn.style.transform = `translate(${x}px, ${y}px)`;
    }
}

/**
 * Quick implementation of a simple confetti effect for the success screen
 */
function launchConfetti() {
    const colors = ['#ff4d6d', '#ffccd5', '#fff0f3', '#c9184a'];
    
    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        
        // Random properties
        const bg = colors[Math.floor(Math.random() * colors.length)];
        const left = Math.random() * 100;
        const animDuration = Math.random() * 3 + 2;
        const size = Math.random() * 10 + 5;
        
        confetti.style.position = 'absolute';
        confetti.style.top = '-10px';
        confetti.style.left = `${left}%`;
        confetti.style.width = `${size}px`;
        confetti.style.height = `${size}px`;
        confetti.style.backgroundColor = bg;
        confetti.style.borderRadius = '50%';
        confetti.style.opacity = '0.7';
        confetti.style.zIndex = '0';
        
        // Inline animation
        confetti.animate([
            { transform: `translateY(0) rotate(0deg)`, opacity: 1 },
            { transform: `translateY(100vh) rotate(${Math.random() * 360}deg)`, opacity: 0 }
        ], {
            duration: animDuration * 1000,
            easing: 'ease-out',
            iterations: 1 // Single burst
        });
        
        document.body.appendChild(confetti);
        
        // Cleanup
        setTimeout(() => {
            confetti.remove();
        }, animDuration * 1000);
    }
}

/**
 * Reset the experience
 */
function restart() {
    // Reset buttons
    noClickCount = 0;
    yesBtn.style.fontSize = '1.2rem';
    yesBtn.style.padding = '12px 40px';
    noBtn.innerHTML = "No";
    noBtn.style.transform = 'none';

    // Go back to start
    nextScreen(1);
    
    // Remove old confetti if any remains (though they remove themselves)
}
