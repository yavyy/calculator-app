const inputEl = document.getElementById("input-el");
const buttons = document.querySelectorAll("button");


buttons.forEach((button) => {
  button.addEventListener('click', function(e) {
    const buttonValue = e.target.textContent;
    if(e.target.classList.contains("delete")) {
      e.target.addEventListener('click', backspace);
    } else if(buttonValue === 'C') {
      clearInput();
    } else if(buttonValue === '=') {
      calculateResult();
    } else {
      appendValue(buttonValue);
    }
  })
})

function clearInput() {
  inputEl.value = "";
}

function calculateResult() {
  if(!inputEl.value) return;
  inputEl.value = eval(inputEl.value);
}

function appendValue(value) {
  inputEl.value += value;
}

function backspace() {
  inputEl.value = inputEl.value.slice(0, -1);
}