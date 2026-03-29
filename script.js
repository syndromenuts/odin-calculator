function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    return a / b;
}

function operate(num1, operator, num2) {
    if (operator === "+") {
        return add(num1, num2);
    } else if (operator === "-") {
        return subtract(num1, num2);
    } else if (operator === "*") {
        return multiply(num1, num2);
    } else if (operator === "/") {
        return divide(num1, num2);
    }
}

function setDisplayText(num1, operator, num2) {
    let text = "";
    text += num1;
    if (operator !== undefined) {
        text += operator;
    }
    text += num2;

    const expression = document.querySelector("#expression");
    const containerWidth = expression.clientWidth
    expression.innerHTML = text;

    let fontSize = 96; // Starting size
    expression.style.fontSize = fontSize + 'px';
    
    while (expression.scrollWidth > containerWidth && fontSize > 40) {
        console.log(expression.scrollWidth);
        fontSize--;
        expression.style.fontSize = fontSize + 'px';
    }

    expression.scrollLeft = expression.scrollWidth;
}

function disableDecimal() {
    const decimalButton = document.querySelector("#decimal");
    decimalButton.disabled = true;
}

function enableDecimal() {
    const decimalButton = document.querySelector("#decimal");
    decimalButton.disabled = false;
}

function roundTwoDecimals(num) {
    return Math.round(num * 100) / 100;
}

function setDisplayHistory(num1, operator, num2) {
    const history = document.querySelector("#history");
    history.textContent = `${num1} ${operator} ${num2}`;
}

let num1 = "";
let operator;
let num2 = "";
let evaluated = false;

const numberButtons = document.querySelector("#numbers");
numberButtons.addEventListener("click", event => {
    if (event.target.id === "numbers") {
        return;
    }

    if (evaluated && operator === undefined) {
        // Replace evaluated number
        num1 = event.target.textContent;
        evaluated = false;
    } else if (operator === undefined) {
        num1 += event.target.textContent;
    } else {
        num2 += event.target.textContent;
    }

    setDisplayText(num1, operator, num2);

    if (event.target.textContent === ".") {
        disableDecimal();
    }
});

const operatorButtons = document.querySelector("#operators");
operatorButtons.addEventListener("click", event => {
    if (event.target.id === "operators") {
        return;
    }

    if (num1 !== "" && num1 !== "-" && operator === undefined) {
        // Only use operator is there is a num1
        operator = event.target.textContent;
        enableDecimal();
    } else if (num1 === "" && operator === undefined && num2 === "" && event.target.textContent === "-") {
        // Only change num1 if "-" is selected and num1 is empty
        num1 += event.target.textContent;
    } else if (num1 !== "" && num1 !== "-" && operator !== undefined && num2 === "" && event.target.textContent === "-") {
        // Only change num2 if "-" is selected and num2 is empty
        num2 += event.target.textContent;
    } else if (num1 !== "" && num1 !== "-" && operator !== undefined && num2 !== "" && num2 !== "-") {
        // Evaluate expression if num1, operator, and num2 are all chosen correctly
        setDisplayHistory(num1, operator, num2);
        num1 = roundTwoDecimals(operate(+num1, operator, +num2));
        operator = event.target.textContent;
        num2 = "";
        enableDecimal();
    }
    setDisplayText(num1, operator, num2);
});

const evaluateButton = document.querySelector("#evaluate");
evaluateButton.addEventListener("click", () => {
    if (operator === "/" && num2 === "0") {
        num1 = "";
        operator = undefined;
        num2 = "";
        alert("Cannot divide by zero");
        setDisplayText("", "", "");
    } else if (num1 !== "" && operator !== undefined && num2 !== "") {
        setDisplayHistory(num1, operator, num2);
        num1 = roundTwoDecimals(operate(+num1, operator, +num2));
        operator = undefined;
        num2 = "";
        evaluated = true;
        setDisplayText(num1, operator, num2);
    }
    enableDecimal();
});

const clearButton = document.querySelector("#clear");
clearButton.addEventListener("click", () => {
    num1 = "";
    operator = undefined;
    num2 = "";
    enableDecimal();
    setDisplayText(num1, operator, num2);
    setDisplayHistory("", "", "");
});
