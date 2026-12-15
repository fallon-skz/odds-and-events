const odd = [];
const even = [];
const bank = [];

function render() {
  const $app = document.querySelector("#app");
  $app.innerHTML = `
    <h1>Odds and Events</h1>
    <form id="numberInput">
    <label>Add a number to the bank <input type="number" name="number" required /></label>
    <button type="submit" id="addBank">Add Number</button>
    <button type="button" id= "sortOne">Sort 1</button>
     <button type="button" id="sortAll">Sort All</button>
    </form>
    <h3> Bank</h3>
    <div id="bank"></div>
    <h3> Odds</h3>
    <div id="oddNumberBank"></div>
    <h3> Evens</h3>
    <div id="evenNumberBank"></div>
  `;
  const numBank = document.querySelector("#bank");
  const oddNumbers = document.querySelector("#oddNumberBank");
  const evenNumbers = document.querySelector("#evenNumberBank");
  const bankHtml = bank.map((ele) => {
    return `<li>${ele}</li>`;
  });
  numBank.innerHTML = bankHtml.join("");
  const evenHtml = even.map((ele) => {
    return `<li>${ele}</li>`;
  });
  evenNumbers.innerHTML = evenHtml.join("");
  const oddHtml = odd.map((ele) => {
    return `<li>${ele}</li>`;
  });
  oddNumbers.innerHTML = oddHtml.join("");
  const form = document.querySelector("#numberInput");
  const sortOneButton = document.querySelector("#sortOne");
  const sortAllButton = document.querySelector("#sortAll");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const num = data.get("number");
    bank.push(num);
    form.reset();
    render();
  });
  sortOneButton.addEventListener("click", () => {
    const num = bank.shift();
    if (num % 2 === 0) {
      even.push(num);
    } else {
      odd.push(num);
    }
    render();
  });
  sortAllButton.addEventListener("click", () => {
    while (bank.length > 0) {
      const num = bank.shift();

      if (num % 2 === 0) {
        even.push(num);
      } else {
        odd.push(num);
      }
    }
    render();
  });
}

render();
