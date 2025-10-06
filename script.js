document.addEventListener("DOMContentLoaded", function () {
  // Toggle Artefact Buttons
  document.querySelectorAll(".toggle-artefact").forEach((button) => {
    button.textContent = "Open Artefact";
    button.addEventListener("click", function () {
      const artefactRow = this.closest("tr").nextElementSibling;
      if (artefactRow && artefactRow.classList.contains("artefact-row")) {
        const isOpen = artefactRow.style.display === "table-row";
        artefactRow.style.display = isOpen ? "none" : "table-row";
        this.textContent = isOpen ? "Open Artefact" : "Close Artefact";
      }
    });
  });

  // GLO Link Redirects
  document.querySelectorAll("a.glo-link").forEach(link => {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      const targetId = this.getAttribute("href").substring(1);
      const hiddenLink = document.getElementById(targetId);
      if (hiddenLink && hiddenLink.href) {
        window.open(hiddenLink.href, "_blank", "noopener");
      }
    });
  });

  document.querySelectorAll(".toggle-artefact").forEach(button => {
  button.addEventListener("click", () => {
    const view = button.nextElementSibling;
    const isOpen = !view.hasAttribute("hidden");
    view.toggleAttribute("hidden");
    button.textContent = isOpen ? "View Artefact" : "Hide Artefact";
  });
});


  // ULO Link Redirects
  document.querySelectorAll("a.ulo-link").forEach(link => {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      const targetId = this.getAttribute("href").substring(1);
      const hiddenLink = document.getElementById(targetId);
      if (hiddenLink && hiddenLink.href) {
        window.open(hiddenLink.href, "_blank", "noopener");
      }
    });
  });
});