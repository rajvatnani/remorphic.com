// Remorphic site scripts
(function () {
  var WHATSAPP_NUMBER = "919993905565";

  // Mobile menu
  var toggle = document.querySelector(".nav-toggle");
  var links = document.getElementById("nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Footer year
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Contact form: opens WhatsApp with the details filled in (no server needed)
  var form = document.getElementById("contact-form");
  if (form) {
    // Pre-select interest and business type from the link (?interest=...&type=...)
    var params = new URLSearchParams(window.location.search);
    var interest = params.get("interest");
    var type = params.get("type");
    if (interest && form.interest) form.interest.value = interest;
    if (type && form.business) form.business.value = type;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var lines = [
        "Hi Remorphic, I'd like to know more.",
        "Name: " + form.name.value.trim(),
        "Mobile: " + form.mobile.value.trim()
      ];
      if (form.email.value.trim()) lines.push("Email: " + form.email.value.trim());
      if (form.business.value) lines.push("Business type: " + form.business.value);
      lines.push("Interested in: " + form.interest.value);
      if (form.message.value.trim()) lines.push("Message: " + form.message.value.trim());
      var url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(lines.join("\n"));
      window.open(url, "_blank", "noopener");
    });
  }
})();
