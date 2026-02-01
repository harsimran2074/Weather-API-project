const apiKey = "0338b1b3b4d19b274fe9f6e27eb61de7";
const apiUrl =
  "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const Input = document.querySelector(".myInput");
const button = document.querySelector(".btn");
const weather = document.querySelector(".weather");
const nothing = document.querySelectorAll(".nothing");


  if(Input.value === ""){
    nothing.textContent = "---";
  }

async function getData(city) {
  const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

  const data = await response.json();
  console.log(data);
  if(response.status == 404){
    alert("INVALID CITYNAME ⚠️⚠️⚠️");
  }


  document.querySelector(".city").innerHTML = data.name;
  document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
  document.querySelector(".percent").innerHTML = data.main.humidity + "%";
  document.querySelector(".windSpeed").innerHTML = data.wind.speed + "km/h";

  if (data.weather[0].main == "Clear") {
    weather.src = "clear.png";
  }
  else if(data.weather[0].main == "Clouds") {
    weather.src = "clouds.png";
  }
  else if(data.weather[0].main == "Drizzle") {
    weather.src = "drizzle.png";
  }
  else if(data.weather[0].main == "Mist") {
    weather.src = "mist.png";
  }
  else if(data.weather[0].main == "Rain") {
    weather.src = "rain.png";
  }
  else if(data.weather[0].main == "Snow") {
    weather.src = "snow.png";
  }
}

button.addEventListener("click", () => {
  const cityName = Input.value;
  getData(cityName);
  console.log("clicked");
});
// getData(cityName);
