const code = "Good Morning";

const reverseString = (code) => {
  const arr = code.split("");

  console.log("sting arr", arr);

  const reverseArr = arr.reverse();

  console.log("reverseArr", reverseArr);

  const reverseString = reverseArr.join("");

  console.log("reverseString", reverseString);
};

reverseString(code);
