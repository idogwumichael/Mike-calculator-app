function clearDisplay() {
    document.getElementById("inputText").value = "";
}

function deleteLastCharacter() {
    var input = document.getElementById("inputText");
    input.value = input.value.slice(0, -1);
}

function appendToDisplay(value) {
    document.getElementById("inputText").value += value;
}

function calculate() {
    var input = document.getElementById("inputText");
    try {
        input.value = eval(input.value);
    } catch (e) {
        input.value = "Error";
    }
}