var isPasswordExpired = false;

function resetForm() {
  document.form1.RACFID.value = "";
  document.form1.Password.value = "";
  document.form1.NewPassword.value = "";
  document.form1.VerifyPassword.value = "";
  document.getElementById("idVerifyPassword").style.display = "none";
  return false;
}

function submitForm() {
  var alertText = "";
  var racf = document.form1.RACFID.value;
  var password = document.form1.Password.value;
  var newPassword = document.form1.NewPassword.value;
  var verifyPassword = document.form1.VerifyPassword.value;

  if (racf.length < 3 || racf.length > 15) {
    alertText += "RACF ID must be 3–15 characters.\n";
  }
  if (password.length < 3 || password.length > 15) {
    alertText += "Password must be 3–15 characters.\n";
  }
  if (newPassword !== verifyPassword) {
    alertText += "Verify password does not match the new password.\n";
  }
  if (newPassword && (newPassword.length < 3 || newPassword.length > 15)) {
    alertText += "New password must be 3–15 characters.\n";
  }
  if (newPassword === "" && isPasswordExpired) {
    alertText += "Your password is expired. Enter a new password to reset.\n";
  }

  if (alertText !== "") {
    alert(alertText);
    return false;
  }

  alert(
    "Demo login accepted for " +
      racf.toUpperCase() +
      ".\n(No backend — hosted demo for Horizon Financial VCARS.)"
  );
  return false;
}

function setFocus() {
  if (document.forms.length > 0) {
    var field = document.forms[0];
    for (var i = 0; i < field.length; i++) {
      if (field.elements[i].type !== "hidden" && field.elements[i].type !== "submit") {
        field.elements[i].focus();
        break;
      }
    }
  }
}

function initFocus() {
  setFocus();
}