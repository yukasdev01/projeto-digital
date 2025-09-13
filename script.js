const apiKey = "6961181b7549d2bfa30d768673595313"; 

function getWeather() {
  const city = document.getElementById("cityInput").value;
  if (!city) {
    alert("Digite uma cidade!");
    return;
  }

  const tempEl = document.querySelector(".temp");
  const locationEl = document.querySelector(".location");
  const descEl = document.querySelector(".desc");
  const minmaxEl = document.querySelector(".minmax");
  const iconEl = document.getElementById("weatherIcon");
  const sunriseEl = document.getElementById("sunrise");
  const sunsetEl = document.getElementById("sunset");
  const airQualityEl = document.getElementById("airQuality");
  const airStatusEl = document.getElementById("airStatus");
  const forecastEl = document.getElementById("forecast");

  // 1. Buscar clima atual
  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=pt_br`;

  fetch(apiUrl)
    .then(response => {
      if (!response.ok) throw new Error("Cidade não encontrada");
      return response.json();
    })
    .then(data => {
      const temp = Math.round(data.main.temp);
      const desc = data.weather[0].description;
      const icon = data.weather[0].icon;
      const min = Math.round(data.main.temp_min);
      const max = Math.round(data.main.temp_max);
      const sunrise = new Date(data.sys.sunrise * 1000).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
      const sunset = new Date(data.sys.sunset * 1000).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });

      // Atualiza UI
      tempEl.textContent = `${temp}°C`;
      locationEl.textContent = data.name;
      descEl.textContent = desc.charAt(0).toUpperCase() + desc.slice(1);
      minmaxEl.textContent = `${max}° / ${min}°`;
      iconEl.src = `https://openweathermap.org/img/wn/${icon}@2x.png`;
      iconEl.style.display = "inline";
      sunriseEl.textContent = `🌅 ${sunrise}`;
      sunsetEl.textContent = `🌇 ${sunset}`;

      // 2. Buscar qualidade do ar
      getAirQuality(data.coord.lat, data.coord.lon);

      // 3. Buscar previsão semanal
      getForecast(data.coord.lat, data.coord.lon);
    })
    .catch(error => {
      locationEl.textContent = `Erro: ${error.message}`;
      tempEl.textContent = "--°C";
      descEl.textContent = "Descrição";
      minmaxEl.textContent = "--° / --°";
      iconEl.style.display = "none";
      sunriseEl.textContent = "🌅 --:--";
      sunsetEl.textContent = "🌇 --:--";
      airQualityEl.textContent = "--";
      airStatusEl.textContent = "Indisponível";
      forecastEl.innerHTML = "";
    });
}

// Qualidade do ar
function getAirQuality(lat, lon) {
  const apiUrl = `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${apiKey}`;
  fetch(apiUrl)
    .then(res => res.json())
    .then(data => {
      const aqi = data.list[0].main.aqi;
      const aqiLevels = ["", "Boa", "Razoável", "Moderada", "Ruim", "Muito Ruim"];
      document.getElementById("airQuality").textContent = aqi;
      document.getElementById("airStatus").textContent = aqiLevels[aqi];
    })
    .catch(() => {
      document.getElementById("airQuality").textContent = "--";
      document.getElementById("airStatus").textContent = "Indisponível";
    });
}

// Previsão semanal (5 dias)
function getForecast(lat, lon) {
  const apiUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric&lang=pt_br`;
  fetch(apiUrl)
    .then(res => res.json())
    .then(data => {
      const forecastEl = document.getElementById("forecast");
      forecastEl.innerHTML = "";

      // pegar previsão 1x por dia (12h00)
      const daily = data.list.filter(item => item.dt_txt.includes("12:00:00"));

      daily.slice(0, 5).forEach(day => {
        const date = new Date(day.dt * 1000);
        const weekday = date.toLocaleDateString("pt-BR", { weekday: "long" });
        const tempMin = Math.round(day.main.temp_min);
        const tempMax = Math.round(day.main.temp_max);
        const icon = day.weather[0].icon;

        const card = `
          <div class="day">
            <p>${weekday.charAt(0).toUpperCase() + weekday.slice(1)}</p>
            <img src="https://openweathermap.org/img/wn/${icon}.png" alt="">
            <p>${tempMax}° / ${tempMin}°</p>
          </div>
        `;
        forecastEl.innerHTML += card;
      });
    })
    .catch(() => {
      document.getElementById("forecast").innerHTML = "<p>Previsão indisponível</p>";
    });
}
