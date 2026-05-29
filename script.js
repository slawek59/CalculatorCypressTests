const addButton = document.getElementById("add");
const subtractButton = document.getElementById("subtract");
const multiplyButton = document.getElementById("multiply");
const divideButton = document.getElementById("divide");
const resultField = document.getElementById("result");

addButton.addEventListener("click", function () {
	calculate("+");
});

subtractButton.addEventListener("click", function () {
	calculate("-");
});

multiplyButton.addEventListener("click", function () {
	calculate("*");
});
divideButton.addEventListener("click", function () {
	calculate("/");
});

function calculate(operation) {
	const firstNumber = Number(document.getElementById("number1").value);

	const secondNumber = Number(document.getElementById("number2").value);

	let result;

	switch (operation) {
		case "+":
			result = firstNumber + secondNumber;
			break;
		case "-":
			result = firstNumber - secondNumber;
			break;
		case "*":
			result = firstNumber * secondNumber;
			break;
		case "/":
			if (secondNumber === 0) {
				result = "Nie mozna dzielic przez 0.";
				break;
			}
			result = firstNumber / secondNumber;
			break;
	}

	resultField.value = result;
}
