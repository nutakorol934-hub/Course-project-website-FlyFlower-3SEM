"use strict";

var form = document.querySelector(".auth__form");
var phone = document.querySelector("#phone");
var password = document.querySelector("#password");
[phone, password].forEach(function (input) {
  input.addEventListener("input", function () {
    return input.setCustomValidity("");
  });
});
form.addEventListener("submit", function (event) {
  event.preventDefault();

  if (!/^375\d{9}$/.test(phone.value.replace(/\D/g, ""))) {
    phone.setCustomValidity("Введите номер телефона в формате +375 (29) 123-45-67");
    phone.reportValidity();
  } else if (password.value.length < 8) {
    password.setCustomValidity("Пароль должен содержать не менее 8 символов");
    password.reportValidity();
  } else {
    alert("Данные введены корректно.");
  }
});