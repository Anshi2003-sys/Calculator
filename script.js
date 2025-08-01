const display = document.querySelector(".display");
let currentInput = "";

const buttons = document.querySelectorAll(".button p");

function updateDisplay(value) {
    display.textContent = value;
}

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.textContent;

        if (value === "AC") {
            currentInput = "";
        } else if (value === "=") {
            try {
                currentInput = eval(currentInput).toString();
            } catch (error) {
                currentInput = "Error";
            }
        } else if (value === "^") {
            if (currentInput) {
                if (currentInput.charAt(0) === "^") {
                    currentInput = currentInput.slice(1);
                } else {
                    currentInput +="**";
                }
            }
        } else if (value === "✖") {
            // Backspace button
            currentInput = currentInput.slice(0, -1);
        }
        else if(value=="÷"){
            currentInput+="/";
        }
        else {
            currentInput += value;
        }

        updateDisplay(currentInput);
    });
});
