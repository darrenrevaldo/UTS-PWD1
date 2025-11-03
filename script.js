const target = new Date("Dec 10, 2025 19:00:00"); 
const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

let countdownInterval = null;

function updateCountdown() {
    const now = new Date();
    const diff = target.getTime() - now.getTime();

    if (diff <= 0) {
        clearInterval(countdownInterval);
        daysEl.textContent = "0";
        hoursEl.textContent = "0";
        minutesEl.textContent = "0";
        secondsEl.textContent = "0";
        return;
    }

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / (1000 * 60)) % 60);
    const s = Math.floor((diff / 1000) % 60);

    daysEl.textContent = d;
    hoursEl.textContent = h;
    minutesEl.textContent = m;
    secondsEl.textContent = s;
}

countdownInterval = setInterval(updateCountdown, 1000);
updateCountdown(); 

const backToTopBtn = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
    const y = window.scrollY || document.documentElement.scrollTop;
    backToTopBtn.style.display = y > 400 ? "flex" : "none";
});

backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

function applyValidation(formId, successId) {
    const form = document.getElementById(formId);
    const status = document.getElementById(successId);

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        let valid = true;
        [...form.elements].forEach((el) => {
            if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
                if (!el.checkValidity()) {
                    el.classList.add("is-invalid");
                    valid = false;
                } else {
                    el.classList.remove("is-invalid");
                }
            }
        });

        if (!valid) return;

        status.classList.remove("d-none");
        setTimeout(() => status.classList.add("d-none"), 3000);
        form.reset();
    });
}

applyValidation("registerForm", "registerStatus");
applyValidation("contactForm", "contactStatus");
