const display = document.getElementById('display');
function appendval(value) {
    display.value += value;
}
function ClearDisplay() {
    display.value = '';
}
function calculate() {
    try {   
        display.value = eval(display.value);
    }       catch (e) {                     
        display.value = 'Error';
    }
}
function ClearLast() {
    display.value = display.value.slice(0, -1);
}
function appendPercentage() {
 if (display.value === "") return;

  display.value = Number(display.value) / 100;
}
