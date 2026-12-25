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

  // Leak calculator on the home page
  var leak = document.getElementById("leak-form");
  if (leak) {
    var rupees = function (n) { return "\u20B9" + Math.round(n).toLocaleString("en-IN"); };
    var updateLeak = function () {
      var v = {};
      leak.querySelectorAll("input").forEach(function (input) {
        v[input.id] = Number(input.value);
        leak.querySelector('output[for="' + input.id + '"]').textContent =
          input.id === "bill" ? rupees(v.bill) : input.value;
      });
      var old = v.lost * v.visits * v.bill;
      var enquiries = v.enq * v.buy / 10 * 12 * v.bill;
      var oldText = "Old customers: " + v.lost + " \u00D7 " + v.visits + " visits \u00D7 " + rupees(v.bill) + " = " + rupees(old);
      var enqText = "Enquiries: " + v.enq + " \u00D7 " + v.buy + " out of 10 \u00D7 12 months \u00D7 " + rupees(v.bill) + " = " + rupees(enquiries);
      document.getElementById("leak-total").textContent = rupees(old + enquiries);
      document.getElementById("leak-old").textContent = oldText;
      document.getElementById("leak-enq").textContent = enqText;
      document.getElementById("leak-link").href = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(
        ["Hi Remorphic, I used the lost sales calculator on your website.", oldText, enqText,
          "Possible sales lost in a year: " + rupees(old + enquiries), "I'd like a free Business Check-up."].join("\n"));
    };
    leak.addEventListener("input", updateLeak);
    leak.addEventListener("submit", function (e) { e.preventDefault(); });
    updateLeak();
  }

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
