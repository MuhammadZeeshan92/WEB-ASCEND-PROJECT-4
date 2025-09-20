const userInput = document.getElementById('city');
const resultDiv = document.getElementById('result');

async function getWheather() {
    const geoApi = `https://geocoding-api.open-meteo.com/v1/search?name=${userInput.value}`;

    if(!userInput.value!="") {
        resultDiv.innerHTML = `<p class="error">Please enter a city name.</p>`;
        return;
    }

    try{
        const response = await fetch(geoApi);
        const data = await response.json();
        if(!data.results) {
            resultDiv.innerHTML = `<p class="error">City not found. Please try again.</p>`;
            return;
        }
        userInput.value = "";
        resultDiv.innerHTML = `<p>Fetching weather data...</p>`;
        const latitude = data.results[0].latitude;
        const longitude = data.results[0].longitude;
        fetchWheather(latitude, longitude);
    } catch (error) {
        resultDiv.innerHTML = `<p class="error">Error fetching location data. Please try again.</p>`;
    }
}

async function fetchWheather(lat, lon) {
    const weatherApi = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;
    try {
        const response = await fetch(weatherApi);
        const data = await response.json();
        console.log(data);
        const temperature = data.current_weather.temperature;
        const windspeed = data.current_weather.windspeed;
        const weathercode = data.current_weather.weathercode;
        resultDiv.innerHTML = `
            <h2>Current Weather</h2>
            <p>Temperature: ${temperature}°C</p>
            <p>Windspeed: ${windspeed} km/h</p>
            <p>Weather Code: ${weathercode}</p>
        `;
    }
    catch (error) {
        resultDiv.innerHTML = `<p class="error">Error fetching weather data. Please try again.</p>`;
    }
}