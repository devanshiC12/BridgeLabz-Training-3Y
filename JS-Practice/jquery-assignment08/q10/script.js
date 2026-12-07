$(function () {
  // Simulated "database" of existing emails for the uniqueness check
  const existingEmails = ["aarav@gmail.com", "priya@gmail.com", "rohan@gmail.com", "sneha@gmail.com", "karan@gmail.com"];
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  // Mark field valid/invalid: red border class + message under it
  function setState($field, msg) {
    $field.toggleClass("invalid", !!msg).toggleClass("valid", !msg);
    $('.error[data-for="' + $field.attr("id") + '"]').text(msg || "");
    return !msg;
  }

  // Each validator returns true/false and updates the UI
  const validators = {
    name: () => setState($("#name"), $.trim($("#name").val()) ? "" : "Name is required."),
    email: () => {
      const v = $.trim($("#email").val()).toLowerCase();
      if (!emailRe.test(v)) return setState($("#email"), "Enter a valid email address.");
      if (existingEmails.indexOf(v) !== -1) return setState($("#email"), "Email already registered.");
      return setState($("#email"), "");
    },
    password: () => setState($("#password"), $("#password").val().length >= 8 ? "" : "Password must be at least 8 characters.")
  };

  // Validate live as the user leaves / edits a field
  $("#name").on("blur input", validators.name);
  $("#email").on("blur input", validators.email);
  $("#password").on("blur input", validators.password);

  $("#regForm").on("submit", function (e) {
    e.preventDefault();
    // run ALL validators (no short-circuit) so every bad field gets highlighted
    const results = [validators.name(), validators.email(), validators.password()];
    const allValid = results.every(Boolean);

    if (allValid) {
      existingEmails.push($.trim($("#email").val()).toLowerCase()); // "save" the user
      $("#success").fadeIn();
      this.reset();
      $("input").removeClass("valid invalid");
    } else {
      $("#success").hide();
    }
  });
});
