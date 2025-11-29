let inpText = document.querySelector("#inpp");
let Sizes = document.querySelector("#Sizes");
let genBtn = document.querySelector("#gnbtn");
let DwlBtn = document.querySelector("#dlbtn");
let QRCon = document.querySelector("#qrbody");

genBtn.addEventListener('click', (e) => {
  e.preventDefault();
  genBtnQRCode();
});

function genBtnQRCode() {
  QRCon.innerHTML = ""; // clear previous QR

  // Apply styles correctly
  QRCon.style.padding = "10px 12px";
  QRCon.style.border = "0.5px solid white";
  QRCon.style.borderRadius = "3px";
//   QRCon.style.maxWidth = "50%";
//   QRCon.style.maxHeight = "50%";
  QRCon.style.boxShadow = "2px 2px 1px #1b7ea9a9, 2px 2px 0px #53a14c";

  new QRCode(QRCon, {
    text: inpText.value.trim(),
    width: Number(Sizes.value),
    height: Number(Sizes.value),
    colorLight: "#ffffff",
    colorDark: "#000000"
  });
}
