function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  const sheets = document.querySelectorAll(".section-shell");
  sheets.forEach((sheet) => {
    sheet.classList.add("sheet");
    sheet.setAttribute("data-stagger","");
    if (!sheet.parentElement.querySelector(":scope > .section-divider")) {
      const divider = document.createElement("img");
      divider.className = "section-divider";
      divider.src = "assets/icons/star-divider.svg";
      divider.alt = "";
      divider.loading = "lazy";
      divider.setAttribute("aria-hidden", "true");
      sheet.parentElement.appendChild(divider);
    }
  });
  document.querySelectorAll("[data-stagger]").forEach((element) => {
    [...element.children].forEach((child, index) => {
      if (index < 8) child.style.setProperty("--stagger-delay", `${index * 80}ms`);
    });
  });
  if (!("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("in"));
    sheets.forEach((sheet) => sheet.classList.add("in"));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  elements.forEach((element) => observer.observe(element));
  sheets.forEach((sheet) => observer.observe(sheet));
}
