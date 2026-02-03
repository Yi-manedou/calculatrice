const numbers = document.querySelectorAll(".number");
const operators = document.querySelectorAll(".operator");
const display = document.getElementById("display");
const equal = document.querySelector(".equal");
const clear = document.querySelector(".clear");

let firstNumber = "";
let secondNumber = "";
let currentOperator = "";

// numbers
numbers.forEach((button) => {
  button.addEventListener("click", () => {
    display.value += button.textContent;
  });
});

// operators
operators.forEach((button) => {
  button.addEventListener("click", () => {
    firstNumber = display.value;
    currentOperator = button.textContent;
    display.value = "";
  });
});

// equal
equal.addEventListener("click", () => {
  secondNumber = display.value;
  let result;

  if (currentOperator === "+") {
    result = parseFloat(firstNumber) + parseFloat(secondNumber);
  } else if (currentOperator === "-") {
    result = parseFloat(firstNumber) - parseFloat(secondNumber);
  } else if (currentOperator === "*") {
    result = parseFloat(firstNumber) * parseFloat(secondNumber);
  } else if (currentOperator === "/") {
    result = parseFloat(firstNumber) / parseFloat(secondNumber);
  }

  display.value = result;
  firstNumber = result;
});

// clear
clear.addEventListener("click", () => {
  display.value = "";
  firstNumber = "";
  secondNumber = "";
  currentOperator = "";
});
