// Contact form message
document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Thank you for contacting me! I will get back to you soon.");
    this.reset();
});

// Skill progress functionality
const skills = document.querySelectorAll(".skill");
const progressFill = document.getElementById("progress-fill");
const progressText = document.getElementById("progress-text");
const skillName = document.getElementById("skill-name");

skills.forEach(skill => {
    skill.addEventListener("click", () => {
        const percent = skill.getAttribute("data-percent");
        skillName.textContent = skill.textContent;
        progressFill.style.width = percent + "%";
        progressText.textContent = percent + "% proficiency";
    });
});