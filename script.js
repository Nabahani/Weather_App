const apiKey = "3369b8c7f73ec3e11bd813cb352fc53d";
const formEl = document.querySelector("form");
const cityInputEl = document.getElementById("city-input");
const weatherDataEl = document.querySelector(".weather-data");

formEl.addEventListener("submit", (event) => {
    event.preventDefault();
    const cityValue = cityInputEl.value;
    getWeatherData(cityValue);
})

async function getWeatherData(cityValue) {
    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityValue}&appid=${apiKey}&units=metric`);

        if (!response.ok) {
            console("Network response was not ok");
        }

        const data = await response.json();

        const icon = data.weather[0].icon;
        const temprature = Math.round(data.main.temp);
        const description = data.weather[0].description;

        const details = [
            `Feels like: ${Math.round(data.main.feels_like)}℃`,
            `Humidty: ${data.main.humidity}%`,
            `Wind Speed: ${Math.round(data.wind.speed)} m/s`
        ]

        weatherDataEl.querySelector(".icon").innerHTML = `<img src="http://openweathermap.org/img/wn/${icon}.png" alt="Weather Icon">`;
        weatherDataEl.querySelector("#temprature").textContent = `${temprature}℃`;
        weatherDataEl.querySelector("#description").textContent = description;
        weatherDataEl.querySelector(".details").innerHTML = details.map((detail) =>
            `<div>${detail}</div>`
        ).join("");

    } catch (error) {
        weatherDataEl.querySelector(".icon").innerHTML = "";
        weatherDataEl.querySelector("#temprature").textContent = "";
        weatherDataEl.querySelector("#description").textContent = "An error happened, please try again later.";
        weatherDataEl.querySelector(".details").innerHTML = "";
    }
}