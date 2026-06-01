const container = document.querySelector(".container");
const btn = document.querySelector("#btn");
const input = document.querySelector("#input");

// Fetch function
const getCountry = async function (name) {
  try {
    const res = await fetch(`https://restcountries.com/v3.1/name/${name}`);

    if (!res.ok) throw new Error("Country not found");

    const data = await res.json();
    const country = data[0];

    // Dynamic data extraction
    const languages = Object.values(country.languages).join(", ");
    const currencies = Object.values(country.currencies)
      .map((cur) => cur.name)
      .join(", ");

    const html = `
      <div class="card">
        <img src="${country.flags.svg}" />
        <h3>${country.name.common}</h3>
        <p><strong></strong> ${country.region}</p>
        <p><strong>👫</strong> ${(country.population / 1_000_000).toFixed(1)}M</p>
        <p><strong>🗣️</strong> ${languages}</p>
        <p><strong>💰</strong> ${currencies}</p>
      </div>
    `;

    container.insertAdjacentHTML("beforeend", html);
  } catch (err) {
    alert(err.message);
  }
};

// Button click
// btn.addEventListener("click", () => {
//   const value = input.value.trim();
//   if (!value) return;
//   getCountry(value);
//   input.value = "";
// });

// // Enter key support
// input.addEventListener("keypress", (e) => {
//   if (e.key === "Enter") btn.click();
// });

// Default load

// Fetch API using json and promise
// Then , catch and finally is a call back function of promise
// which is used according to situation , then is use when data fetch successfully,
// catch is used to catch error while fetching data and finally is used both the times
const renderCountry = function (data, className = "") {
  const languages = Object.values(data.languages).join(", ");
  const currencies = Object.values(data.currencies)
    .map((cur) => cur.name)
    .join(", ");

  const html = `
      <div class="card">
        <img src="${data.flags.svg}" />
        <h3>${data.name.common}</h3>
        <p><strong></strong> ${data.region}</p>
        <p><strong>👫</strong> ${(data.population / 1_000_000).toFixed(1)}M</p>
        <p><strong>🗣️</strong> ${languages}</p>
        <p><strong>💰</strong> ${currencies}</p>
      </div>
    `;
  container.insertAdjacentHTML("beforeend", html);
};
// Using simple promise....
// const getCountryData = function (country) {
//   fetch(`https://restcountries.com/v3.1/name/${country}`)
//     .then((response) => response.json())
//     .then((data) => renderCountry(data[0]))
//     .catch((err) => console.log(err));
// };

// getCountryData("aacdcd");

// Using Asyn/Await ...
const getCountrys = async function (country) {
  const res = await fetch(`https://restcountries.com/v3.1/name/${country}`);

  const data = await res.json();
  renderCountry(data[0]);

  console.log(data);
};

getCountrys("india");

// const input = document.querySelector("#id");

btn.addEventListener("click", function () {
  value = input.value.trim();
  if (value === "") return;
  getCountrys(value);
  input.value = "";
});

input.addEventListener("keypress", function (e) {
  if (e.key === "Enter") btn.click();
});
