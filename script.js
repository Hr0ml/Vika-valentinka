const messages = [
  "С ТОБОЙ НЕЛЬЗЯ НЕ СМЕЯТЬСЯ ",
  "Ты милаха",
  "Твой голос завораживает",
  "ТЫ ДЕЛАЕШЬ ЭТОТ МИР ЛУЧШЕ",
  "ТЫ ВСЕГДА ПРЕКРАСНА",
"С ДНЕМ СВЯТОГО ВАЛЕНТИНА, УЛЫБНИСЬ)"
];

let currentIndex = 0;

const btn = document.getElementById("surpriseBtn");
const msgDiv = document.getElementById("message");

btn.addEventListener("click", () => {
  msgDiv.textContent = messages[currentIndex];
  msgDiv.classList.remove("hidden");

  currentIndex++;
  if (currentIndex >= messages.length) {
    currentIndex = 0;
  }
});