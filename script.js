
/* =================================
   1. TYPING ANIMATION
================================= */

const typingText = document.getElementById("typing-text");

if (typingText) {

    const roles = [
        "SAP ABAP Developer",
        "Python Developer"
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeEffect() {

        const currentRole = roles[roleIndex];

        // Add or remove characters
        charIndex += deleting ? -1 : 1;

        typingText.textContent = currentRole.substring(0, charIndex);

        let speed = deleting ? 50 : 100;

        // Pause after completing a role
        if (!deleting && charIndex === currentRole.length) {

            deleting = true;
            speed = 1200;

        }

        // Move to the next role
        else if (deleting && charIndex === 0) {

            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            speed = 400;

        }

        setTimeout(typeEffect, speed);
    }

    typeEffect();
}


/* =================================
   2. AUDIO GREETING
================================= */

const greetingBtn = document.getElementById("greetingBtn");

if (greetingBtn) {

    const greetingAudio = new Audio("greeting.mp3");

    greetingAudio.preload = "auto";

    greetingBtn.addEventListener("click", () => {

        // Restart greeting if clicked again
        greetingAudio.pause();
        greetingAudio.currentTime = 0;

        greetingAudio.play().catch(error => {

            console.error("Audio playback failed:", error);

        });

    });

}
