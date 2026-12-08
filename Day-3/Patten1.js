for (let i = 1; i <= 5; i++) {
  let code = "";

  for (let j = 1; j <= 5 - i; j++) {
    code += " ";
  }

  for (let k = 1; k <= 2 * i - 1; k++) {
    code += "*";
  }
  console.log(code);
}

for (let i = 4; i >= 1; i--) {
  let code = "";

  for (let j = 1; j <= 5 - i; j++) {
    code += " ";
  }
  for (let k = 1; k <= 2 * i - 1; k++) {
    code += "*";
  }
  console.log(code);
}
