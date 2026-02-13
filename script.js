const envelope = document.getElementById("envelope");
const toggleBtn = document.getElementById("toggleBtn");

toggleBtn.addEventListener("click", () => {
    envelope.classList.toggle("open");

    if (envelope.classList.contains("open")) {
        toggleBtn.textContent = "Close 💌";
    } else {
        toggleBtn.textContent = "Open 💌";
    }
});