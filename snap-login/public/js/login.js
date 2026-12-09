function handleLogin(event) {
  event.preventDefault();
  var racf = document.getElementById("theForm_racfId").value.trim();
  var password = document.getElementById("theForm_passwordId").value;
  var newPw = document.getElementById("theForm_newPasswordId").value;
  var confirmPw = document.getElementById("theForm_confirmPasswordId").value;
  var errors = [];

  if (racf.length < 3 || racf.length > 15) {
    errors.push("RACF Id must be 3–15 characters.");
  }
  if (password.length < 3 || password.length > 15) {
    errors.push("RACF Password must be 3–15 characters.");
  }
  if (newPw && newPw !== confirmPw) {
    errors.push("Confirm password does not match the new password.");
  }

  if (errors.length) {
    alert(errors.join("\n"));
    return false;
  }

  alert(
    "Demo login accepted for " +
      racf.toUpperCase() +
      ".\n(No backend — hosted demo for Horizon Financial SNAP.)"
  );
  return false;
}

document.addEventListener("DOMContentLoaded", function () {
  var racfField = document.getElementById("theForm_racfId");
  if (racfField) racfField.focus();
});