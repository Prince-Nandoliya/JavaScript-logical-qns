document.getElementById("form").addEventListener("submit", (e) => {
  e.preventDefault();

  let test = document.getElementById("test").value;

  let uppercase = false;
  let lowercase = false;
  let number = false;
  let Special = false;

  for (let pass of test) {
    if (pass >= "A" && pass <= "Z") {
      uppercase = true;
    } else if (pass >= "a" && pass <= "z") {
      lowercase = true;
    } else if (pass >= "0" && pass <= "9") {
      number = true;
    } else if ("!@#$%^&*".includes(pass)) {
      Special = true;
    }
  }
  if (test.length >= 6 && uppercase && lowercase && number && Special) {
    document.getElementById("result").innerText =
      `${test} "is a strong password"`;
  } else {
    document.getElementById("result").innerText =
      `${test} "is a weak password"`;
  }
});
