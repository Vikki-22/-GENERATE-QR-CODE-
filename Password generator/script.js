let inputSlider = document.querySelector("#inputSlider");
let sliderValue = document.querySelector("#sliderValue");

// Set initial value
sliderValue.textContent = inputSlider.value;

// Update when slider moves
inputSlider.addEventListener("input", () => {
    sliderValue.textContent = inputSlider.value;
});

// Password Generator Elements
let PassBox = document.querySelector("#passbox");
let lowerCase = document.querySelector("#lowercase");
let upperCase = document.querySelector("#uppercase");
let Numbers = document.querySelector("#numbers");
let Symbols = document.querySelector("#symbols");
let GenBtn = document.querySelector("#gnbtn");

let LowerChars = "abcdefghijklmnopqrstuvwxyz";
let UpperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let NumberChars = "0123456789";
let SymbolChars = "~!@#$%^&*()";

// Generate Button Event
GenBtn.addEventListener('click', () => {
    PassBox.value = generatePassword();
});

// Password Function
function generatePassword() {
    let allChars = "";
    let genPass = "";
    let passLength = inputSlider.value;

    if (lowerCase.checked) allChars += LowerChars;
    if (upperCase.checked) allChars += UpperChars;
    if (Numbers.checked) allChars += NumberChars;
    if (Symbols.checked) allChars += SymbolChars;

    if (allChars.length === 0) {
        return "Please select options!";
    }

    for (let i = 0; i < passLength; i++) {
        let rand = Math.floor(Math.random() * allChars.length);
        genPass += allChars[rand];
    }

    return genPass;
}
