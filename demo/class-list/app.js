const form = document.querySelector("#entry");
const input = document.querySelector("#name");
const list = document.querySelector("#names");
const count = document.querySelector("#count");

function updateCount() {
  count.textContent = "Students: " + list.children.length;
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const name = input.value.trim();
  if (!name) {
    input.focus();
    return;
  }
  const row = document.createElement("li");
  row.textContent = name;
  const remove = document.createElement("button");
  remove.type = "button";
  remove.textContent = "Delete";
  remove.addEventListener("click", () => {
    row.remove();
    updateCount();
  });
  row.append(remove);
  list.append(row);
  input.value = "";
  input.focus();
  updateCount();
});
