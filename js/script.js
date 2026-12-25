const actionBtn = document.getElementById("actionBtn");
const statusText = document.getElementById("statusText");
count = 0;
actionBtn.addEventListener("click", (e) => {
  count = count + 1;
  statusText.textContent = "Clicked " + count + " times";
});
