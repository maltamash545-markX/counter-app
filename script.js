let count = 0;
const countEl = document.getElementById("count");
function increment() {
  count += 1;
  countEl.innerText = count;
  
}
function decrement() {
  count -= 1;
  countEl.innerText = count;
  
}
