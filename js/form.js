const form = document.querySelector(".auth__form");
const phone = document.querySelector("#phone");
const password = document.querySelector("#password");

[phone, password].forEach(input => {
  input.addEventListener("input", () => input.setCustomValidity(""));
});

form.addEventListener("submit", event => {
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
