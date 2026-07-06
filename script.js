let display = document.getElementById('display');
let currentValue = '0';

function updateDisplay(value) {
    display.textContent = value;
}

function appendValue(value){
    if(currentValue==='0'&& value !=='.'){
        currentValue=value;
    } else {
        currentValue += value ;
    }
    updateDisplay(currentValue);
}

function clearDisplay() {
    currentValue ='0';
    updateDisplay('0');
}

function deleteLast() {
    if (currentValue.length > 1) {
        currentValue = currentValue.slice(0, -1);
    } else {
        currentValue ='0';
    }
    updateDisplay(currentValue);
}

function calculate() {
    try {
        currentValue =String(eval(currentValue));
        updateDisplay(currentValue);
    } catch {
        updateDisplay('error');
        currentValue = '0' ;
    }
}

