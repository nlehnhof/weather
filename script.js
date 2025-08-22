console.log("JS is running!");

const apiKey = "c3e36a790055a5c5b61e2ffd33dfcfc2";

document.getElementById("search").addEventListener("click", () => {
    const city = document.getElementById("cityInput").value;
    console.log("Button clicked, city:", city); // ✅ Debug
    getWeather(city);
});

async function getWeather(city) {
    const resultDiv = document.getElementById("weatherResult");

    try {
        console.log("Fetching weather for:", city); // ✅ Debug
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=imperial`
        );

        console.log("Response status:", response.status); // ✅ Debug

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();
        console.log("Weather data:", data); // ✅ Debug
        displayWeather(data);
    } catch (error) {
        console.error("Error:", error); // ✅ Debug
        document.getElementById("weatherResult").innerText = error.message;
    }
}

function displayWeather(data) {
    const {name, main, weather} = data;
    document.getElementById("weatherResult").innerHTML =
    `    City: ${name}<br>
        Temperature: ${main.temp} °F<br>
    💧 Humidity: ${main.humidity}%<br>
    ☁️ Condition: ${weather[0].description}
    `
    ;
}