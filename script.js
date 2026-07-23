let display = document.getElementById("display");

let buttons = document.querySelectorAll("button");

let firstNumber = "";
let secondNumber = "";
let operator = "";
let result = "";


buttons.forEach(function(button){

    button.addEventListener("click", function(){

        let value = button.innerText;


        // Numbers and decimal
        if(value >= "0" && value <= "9" || value === "."){

            display.value += value;

        }


        // Operators
        else if(value === "+" || value === "-" || value === "*" || value === "/"){

            firstNumber = display.value;
            operator = value;
            display.value = "";

        }


        // Equal
        else if(value === "="){

            secondNumber = display.value;

            let num1 = parseFloat(firstNumber);
            let num2 = parseFloat(secondNumber);


            if(operator === "+"){
                result = num1 + num2;
            }

            else if(operator === "-"){
                result = num1 - num2;
            }

            else if(operator === "*"){
                result = num1 * num2;
            }

            else if(operator === "/"){

                if(num2 === 0){
                    display.value = "Error";
                    return;
                }

                result = num1 / num2;
            }


            display.value = result;

        }


        // Clear
        else if(value === "C"){

            display.value = "";
            firstNumber = "";
            secondNumber = "";
            operator = "";

        }


        // Backspace
        else if(value === "⌫"){

            display.value = display.value.slice(0,-1);

        }

    });

});