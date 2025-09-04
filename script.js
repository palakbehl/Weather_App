async function getWeather() {
    const location = document.getElementById('locationInput').value.trim();
    const resultDiv = document.getElementById('weatherResult');
    const body = document.getElementById('body');
    const apiKey = "55b4593d8753411ea9b200253250309";

    if(location === "") {
        resultDiv.innerHTML = "<p>Please enter a location!</p>";
        return;
    }

    try {
        // Current weather
        const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${location}&aqi=yes`;
        const response = await fetch(url);
        if(!response.ok) throw new Error("Location not found");
        const data = await response.json();

        // 3-day forecast
        const forecastUrl = `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${location}&days=3&aqi=no&alerts=no`;
        const forecastResp = await fetch(forecastUrl);
        const forecastData = await forecastResp.json();

        // Extract data
        const tempC = data.current.temp_c;
        const condition = data.current.condition.text.toLowerCase();
        const icon = data.current.condition.icon;
        const humidity = data.current.humidity;
        const wind = data.current.wind_kph;
        const aqi = data.current.air_quality.pm2_5.toFixed(1);
        const feelsLike = data.current.feelslike_c;
        const uv = data.current.uv;
        const visibility = data.current.vis_km;

        // Weather Quotes
        const quotes = [
            "Don't forget your umbrella today! ☔",
            "Sunny day! Perfect for a walk 😎",
            "Snowfall incoming! Stay warm ❄️",
            "Cloudy skies ahead, stay cozy ☁️",
            "Fresh air today! Enjoy the breeze 🌬️"
        ];
        const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

        // Display weather card
        let forecastHTML = '<div class="forecast">';
        forecastData.forecast.forecastday.forEach(day => {
            forecastHTML += `
                <div class="day">
                    <p>${day.date}</p>
                    <img src="${day.day.condition.icon}" alt="${day.day.condition.text}">
                    <p>${day.day.maxtemp_c}°C / ${day.day.mintemp_c}°C</p>
                </div>
            `;
        });
        forecastHTML += '</div>';

        resultDiv.innerHTML = `
            <h2>${data.location.name}, ${data.location.country}</h2>
            <img src="${icon}" alt="${condition}">
            <p><strong>${data.current.condition.text}</strong></p>
            <p style="font-size:22px;">🌡 ${tempC}°C</p>
            <div class="details">
                <span><i class="fas fa-tint"></i> ${humidity}%</span>
                <span><i class="fas fa-wind"></i> ${wind} km/h</span>
                <span><i class="fas fa-smog"></i> ${aqi}</span>
            </div>
            <div class="extra-details">
                <span>🌡 Feels like: ${feelsLike}°C</span>
                <span>☀️ UV Index: ${uv}</span>
                <span>👁️ Visibility: ${visibility} km</span>
            </div>
            ${forecastHTML}
            <p class="quote">${randomQuote}</p>
        `;

        // Dynamic background
        if(condition.includes('sun') || condition.includes('clear')) body.className = 'sunny';
        else if(condition.includes('cloud')) body.className = 'cloudy';
        else if(condition.includes('rain') || condition.includes('drizzle')) body.className = 'rainy';
        else if(condition.includes('snow')) body.className = 'snowy';
        else if(condition.includes('mist') || condition.includes('fog')) body.className = 'mist';
        else body.className = '';

    } catch (error) {
        resultDiv.innerHTML = `<p>Error: ${error.message}</p>`;
        body.className = '';
    }
}

// Auto location
document.getElementById('autoLocationBtn').addEventListener('click', () => {
    navigator.geolocation.getCurrentPosition(position => {
        const { latitude, longitude } = position.coords;
        document.getElementById('locationInput').value = `${latitude},${longitude}`;
        getWeather();
    }, error => {
        alert("Geolocation failed. Please enter location manually.");
    });
});
