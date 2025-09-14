const display = document.querySelector("#display");
const previous = document.querySelector(".previous");
const buttons = document.querySelectorAll("button");

let numberOne = "";
let numberTwo = "";
let operator = "";
let shouldResetDisplay = false;

function operate(operator, valueOne, valueTwo) {
  valueOne = parseFloat(valueOne);
  valueTwo = parseFloat(valueTwo);

  switch (operator) {
    case "+":
      return add(valueOne, valueTwo);
    case "-":
      return subtract(valueOne, valueTwo);
    case "x":
      return multiplay(valueOne, valueTwo);
    case "÷":
      return divide(valueOne, valueTwo);

    default:
      return valueTwo;
  }
}

function add(valueOne, valueTwo) {
  return valueOne + valueTwo;
}
function subtract(valueOne, valueTwo) {
  return valueOne - valueTwo;
}
function multiplay(valueOne, valueTwo) {
  return valueOne * valueTwo;
}
function divide(valueOne, valueTwo) {
  if (valueTwo === 0) return "Error";
  return valueOne / valueTwo;
}

function appendNumber(number) {
  if (shouldResetDisplay) {
    display.value = "";
    shouldResetDisplay = false;
  } else if (number === "." && display.value.includes(".")) return;
  display.value += number;
}

//clear the all value
function clear() {
  numberOne = "";
  numberTwo = "";
  operator = "";
  display.value = "";
  previous.value = "";
}
//backspace the last in delete
function backspace() {
  display.value = display.value.slice(0, -1);
}
//display the previous value
function getOperand(op) {
  if (operator !== "") {
    calculate();
  }
  numberOne = display.value;
  operator = op;
  previous.value = `${numberOne} ${op}`;
  shouldResetDisplay = true;
}

//point value calculate
function calculate() {
  if (operator === "" || shouldResetDisplay) return;

  numberTwo = display.value;
  const result = operate(operator, numberOne, numberTwo);
  display.value =
    typeof result === "number" ? Math.round(result * 1000) / 1000 : result;
  previous.value = `${numberOne} ${operator} ${numberTwo} =`;
  operator = "";
  numberOne = display.value;
  shouldResetDisplay = true;
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (!isNaN(value) || value === ".") {
      appendNumber(value);
    } else if (value === "AC") {
      clear();
    } else if (value === "DEL") {
      backspace();
    } else if (value === "=") {
      calculate();
    } else {
      getOperand(value);
    }
  });
});
