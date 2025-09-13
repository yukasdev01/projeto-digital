const apiKey = "6961181b7549d2bfa30d768673595313"; 

function getWeather() {
  const city = document.getElementById("cityInput").value;
  const weatherBox = document.getElementById("weatherResult");

  if (!city) {
    weatherBox.innerHTML = "Por favor, digite o nome de uma cidade.";
    return;
  }

const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=pt_br`;

  fetch(apiUrl)
    .then(response => {
      if (!response.ok) {
        throw new Error("Cidade não encontrada");
      }
      return response.json();
    })
    .then(data => {
      const temp = data.main.temp;
      const desc = data.weather[0].description;
      const icon = data.weather[0].icon;
      const imgURL = `https://openweathermap.org/img/wn/${icon}@2x.png`;

      weatherBox.innerHTML = `
        <h2>${data.name}</h2>
        <img src="${imgURL}" alt="Ícone do clima">
        <p><strong>${temp}°C</strong></p>
        <p>${desc}</p>
      `;
    })
    .catch(error => {
      weatherBox.innerHTML = `Erro: ${error.message}`;
    });
}
