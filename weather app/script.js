
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");

searchBtn.addEventListener("click", getWeather);


cityInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        getWeather();
    }
});

async function getWeather() {
    const city = cityInput.value.trim();

    const message = document.getElementById("message");

    if (city === "") {
        message.textContent = "Please enter a city name!";
        return;
    }

    message.textContent = "Loading weather data...";

    try {
       
        const geoURL =
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

        const geoResponse = await fetch(geoURL);

        if (!geoResponse.ok) {
            throw new Error("Unable to search for the city.");
        }

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City not found. Please try again.");
        }

        const location = geoData.results[0];

        const latitude = location.latitude;
        const longitude = location.longitude;

       
        const weatherURL =
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m`;

        const weatherResponse = await fetch(weatherURL);

        if (!weatherResponse.ok) {
            throw new Error("Unable to fetch weather data.");
        }

        const weatherData = await weatherResponse.json();

        const current = weatherData.current;

        
        document.getElementById("cityName").textContent =
            `${location.name}, ${location.country}`;

        document.getElementById("temperature").textContent =
            `${current.temperature_2m} °C`;

        document.getElementById("windSpeed").textContent =
            `${current.wind_speed_10m} km/h`;

        document.getElementById("tempDetails").textContent =
            `${current.temperature_2m} °C`;

        document.getElementById("description").textContent =
            "Current Weather";

        
        const icon = document.querySelector(".weather-icon");

        if (current.temperature_2m >= 30) {
            icon.textContent = "☀️";
        } else if (current.temperature_2m >= 20) {
            icon.textContent = "🌤️";
        } else if (current.temperature_2m >= 10) {
            icon.textContent = "☁️";
        } else {
            icon.textContent = "❄️";
        }

        message.textContent = "";

    } catch (error) {
        message.textContent = error.message;
    }
}
