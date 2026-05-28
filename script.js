/* SunVault Solar — lead gen page interactions */
(function () {
  "use strict";

  // Current year in footer
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Savings calculator ---------- */
  var slider = document.getElementById("bill-slider");
  var billValue = document.getElementById("bill-value");
  var save25 = document.getElementById("savings-25");
  var saveMonth = document.getElementById("savings-month");
  var saveYear = document.getElementById("savings-year");
  var co2El = document.getElementById("co2-offset");

  var OFFSET = 0.8;        // share of bill offset by solar
  var RATE_GROWTH = 0.03;  // annual utility rate increase
  var YEARS = 25;
  var CO2_PER_DOLLAR = 0.0009; // tons CO2 offset per $ of bill/yr (illustrative)

  function money(n) {
    return "$" + Math.round(n).toLocaleString("en-US");
  }

  function computeSavings(monthlyBill) {
    var monthly = monthlyBill * OFFSET;
    var year1 = monthly * 12;
    // Sum of a growing annuity over YEARS
    var total = 0;
    var annual = year1;
    for (var y = 0; y < YEARS; y++) {
      total += annual;
      annual *= (1 + RATE_GROWTH);
    }
    var co2 = year1 * CO2_PER_DOLLAR * YEARS;
    return { monthly: monthly, year: year1, total: total, co2: co2 };
  }

  function renderCalc(bill) {
    if (billValue) billValue.textContent = money(bill);
    var r = computeSavings(bill);
    if (save25) save25.textContent = money(r.total);
    if (saveMonth) saveMonth.textContent = money(r.monthly);
    if (saveYear) saveYear.textContent = money(r.year);
    if (co2El) co2El.textContent = r.co2.toFixed(1) + " tons";
  }

  if (slider) {
    slider.addEventListener("input", function () {
      renderCalc(Number(slider.value));
    });
    renderCalc(Number(slider.value));
  }

  /* ---------- Lead form validation + submit ---------- */
  var form = document.getElementById("lead-form");
  var successEl = document.getElementById("quote-success");

  function setError(name, msg) {
    var small = form.querySelector('.error[data-for="' + name + '"]');
    var field = form.elements[name];
    if (small) small.textContent = msg || "";
    if (field && field.classList) field.classList.toggle("invalid", !!msg);
  }

  var validators = {
    name: function (v) {
      return v.trim().length >= 2 ? "" : "Please enter your name.";
    },
    email: function (v) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? "" : "Enter a valid email address.";
    },
    phone: function (v) {
      var digits = v.replace(/\D/g, "");
      return digits.length >= 10 ? "" : "Enter a valid phone number.";
    },
    zip: function (v) {
      return /^\d{5}$/.test(v.trim()) ? "" : "Enter a 5-digit ZIP code.";
    },
    bill: function (v) {
      return v ? "" : "Select your monthly bill range.";
    },
    owner: function (v, field) {
      return field.checked ? "" : "Home ownership is required.";
    }
  };

  function validateField(name) {
    var field = form.elements[name];
    if (!field) return true;
    var msg = validators[name](field.value, field);
    setError(name, msg);
    return !msg;
  }

  if (form) {
    // Live-clear errors as the user fixes them
    Object.keys(validators).forEach(function (name) {
      var field = form.elements[name];
      if (!field) return;
      var evt = field.type === "checkbox" || field.tagName === "SELECT" ? "change" : "input";
      field.addEventListener(evt, function () {
        if (field.classList.contains("invalid")) validateField(name);
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var valid = true;
      Object.keys(validators).forEach(function (name) {
        if (!validateField(name)) valid = false;
      });
      if (!valid) {
        var firstInvalid = form.querySelector(".invalid");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      // Gather lead data (in a real app, POST this to your CRM / endpoint)
      var lead = {
        name: form.elements.name.value.trim(),
        email: form.elements.email.value.trim(),
        phone: form.elements.phone.value.trim(),
        zip: form.elements.zip.value.trim(),
        bill: Number(form.elements.bill.value),
        owner: form.elements.owner.checked,
        submittedAt: new Date().toISOString()
      };
      console.log("Lead captured:", lead);

      // Show success state with a tailored estimate
      var firstName = lead.name.split(" ")[0] || "there";
      var est = computeSavings(lead.bill);
      var nameSpan = document.getElementById("success-name");
      var estSpan = document.getElementById("success-estimate");
      if (nameSpan) nameSpan.textContent = firstName;
      if (estSpan) {
        estSpan.textContent =
          "Based on your bill, you could save around " + money(est.total) +
          " over 25 years.";
      }
      form.hidden = true;
      if (successEl) {
        successEl.hidden = false;
        successEl.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  }
})();
