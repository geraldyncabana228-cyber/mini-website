document.addEventListener("DOMContentLoaded", function () {
  const timeBox = document.querySelector("[data-time]");
  if (timeBox) {
    const now = new Date();
    const options = { weekday: "long", hour: "numeric", minute: "2-digit" };
    timeBox.textContent =
      "Lorem salve, hodie est " + now.toLocaleDateString("la", options);
  }
  const heroBtn = document.querySelector("[data-hero-button]");
  const heroMsg = document.getElementById("hero-message");
  if (heroBtn && heroMsg) {
    heroBtn.addEventListener("click", function () {
      if (heroMsg.classList.contains("hide")) {
        heroMsg.classList.remove("hide");
        heroBtn.textContent = "hide";
      } else {
        heroMsg.classList.add("hide");
        heroBtn.textContent = "toggle";
      }
    });
  }
  const factBtn = document.querySelector("[data-fact-button]");
  const factText = document.getElementById("fun-fact");
  if (factBtn && factText) {
    factBtn.addEventListener("click", function () {
      factText.classList.toggle("hide");
      factBtn.textContent = factText.classList.contains("hide")
        ? "Show Fact"
        : "Hide Fact";
    });
  }
  const form = document.getElementById("contact-form");
  const note = document.getElementById("form-note");
  if (form && note) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();
      if (!name || !email || !message) {
        note.textContent = "Lorem implere omnia campos.";
        note.style.color = "#d7263d";
        return;
      }
      if (!email.includes("@") || !email.includes(".")) {
        note.textContent = "Lorem insere verum ipsum.";
        note.style.color = "#d7263d";
        return;
      }
      note.textContent = "Lorem missum est. Ipsum mox respondebit.";
      note.style.color = "#1b998b";
      form.reset();
    });
  }
});
