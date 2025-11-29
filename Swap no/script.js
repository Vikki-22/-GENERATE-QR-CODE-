function clk() {
    let Number1 = document.querySelector("#no1");
    let Number2 = document.querySelector("#no2");

    let temp = Number1.value;
    Number1.value = Number2.value;
    Number2.value = temp;
}
