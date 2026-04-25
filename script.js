const textarea = document.getElementById("textarea");
const counter = document.getElementById("counter");

function updateCarcter(carc) {
  if (carc > 50) {
    // Optional: Truncate text if it's over 50
    textarea.value = textarea.value.substring(0, 50);
    carc = 50;
    counter.style.color = "red";
  }
  counter.textContent = `Character Count : ${carc}/50`;
}

textarea.addEventListener("input", () => {
  const caracter = textarea.value;
  let count = 0;
  for (let char of caracter) {
    count++;
  }
  updateCarcter(count);
});
