const city = document.querySelector("#city");
const searchWeatherBtn = document.querySelector("#search-weather");
const weatherCity = document.querySelector("#weather-city");
const temperature = document.querySelector("#temperature");
const wind = document.querySelector("#wind");
const precipitation = document.querySelector("#precipitation");
const weatherAdvice = document.querySelector("#weather-advice");
const weatherLoading = document.querySelector("#weather-loading");
const weatherError = document.querySelector("#weather-error");
const weatherResult = document.querySelector("#weather-result")


const cityURL = "https://geocoding-api.open-meteo.com/v1/search?name=";
async function getUserData(cityName) {

    // Masquer les anciens résultats météo avant une nouvelle recherche
    weatherResult.classList.add("hidden"); 
    // Masquer le message d'erreur si la ville est trouvée
    weatherError.classList.add("hidden");

   // Afficher le loader
  weatherLoading.textContent = "Chargement de la météo...";
  weatherLoading.classList.remove("hidden");

  try {
    const response = await fetch(
      `${cityURL}${encodeURIComponent(cityName)}&count=1&language=fr&format=json&countryCode=MA`,
    );
    if (!response.ok) {
      throw new Error(`http error : ${response.status}`);
    }
    const data = await response.json();
     // Vérifier si la ville existe
    if (!data.results || data.results.length === 0) {
      weatherError.textContent = "ville introuvable";
      weatherError.classList.remove("hidden");
      return;
    }

    const latitude = data.results[0].latitude;
    const longitude = data.results[0].longitude;

    const weatherURL = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,precipitation,wind_speed_10m`;
    const weatherResponse = await fetch(weatherURL);
    if (!weatherResponse.ok) {
      throw new Error(`HTTP error : ${weatherResponse.status}`);
    }
    const weatherData = await weatherResponse.json();

     // Récupérer les données météo actuelles
    const current = weatherData.current;

    const temperatureValue = current.temperature_2m;
    const windValue = current.wind_speed_10m;
    const precipitationValue = current.precipitation;

     // Afficher les données météo
    temperature.textContent = `${temperatureValue} °C`;
    wind.textContent = `${windValue} km/h`;
    precipitation.textContent = `${precipitationValue} mm`;

    weatherCity.textContent = data.results[0].name;

    let advice;

    if (precipitationValue > 0) {
      advice = "Précipitations en cours : réduisez l'arrosage extérieur.";
    } else if (temperatureValue >= 30) {
      advice =
        "Température élevée : vérifiez l'humidité du sol et arrosez tôt le matin.";
    } else {
      advice =
        "Conditions modérées : maintenez un arrosage adapté aux besoins des plantes.";
    }

    weatherAdvice.textContent = advice;

    // Afficher les nouvelles données après le succès
    weatherResult.classList.remove("hidden");

  } catch (error) {
    weatherError.textContent = "Erreur lors du chargement de la météo ";
    weatherError.classList.remove("hidden");
  } finally {
    weatherLoading.classList.add("hidden");
  }
}

searchWeatherBtn.addEventListener("click", () => {
  const cityName = city.value.trim();

  if (cityName === "") {
    weatherError.textContent = "Veuillez saisir une ville";
    weatherError.classList.remove("hidden");
    weatherResult.classList.add("hidden");
    return;
  }
  getUserData(cityName);
});
