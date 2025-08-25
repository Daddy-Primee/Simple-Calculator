const display = document.querySelector(".showcase");
const buttons = document.querySelectorAll(".keys button");

let currentInput = "";

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.value;

    if (value === "AC") {
      currentInput = "";
      display.value = "";
    } 
    else if (value === "Delete") {
      currentInput = currentInput.slice(0, -1);
      display.value = currentInput;
    } 
    else if (value === "=") {
      try {
       
        currentInput = Function("return " + currentInput)();
        display.value = currentInput;
      } catch {
        display.value = "Error";
        currentInput = "";
      }
      
    } 
    else if (value === "%") {
  const m = currentInput.match(/(.+?)(\d+\.?\d*)$/);
  if (m) {
    const head = m[1]; const num = parseFloat(m[2]);
    currentInput = head + (num / 100);
    display.value = currentInput;
  }
}

    else {
      currentInput += value;
      display.value = currentInput;
    }
    
  });
});
