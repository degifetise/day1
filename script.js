const apiKey = "9753d55ebc57d66e7e56862dd59db632";
const msg = document.getElementById("msg");

const loading = document.getElementById("loading");

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const weatherCard = document.getElementById("weatherCard");
const cityEl = document.getElementById("city");
const tempEl = document.getElementById("temp");
const descEl = document.getElementById("description");
const humidityEl = document.getElementById("humidity");
const windEl = document.getElementById("wind");
const iconEl = document.getElementById("icon");

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.toLowerCase().trim();
  if (city == "") {
    msg.textContent = "Enter city name...";
    loading.style.display = "none";
    setTimeout(() => {
      msg.textContent = " ";
    }, 2000);
  } else {
searchBtn.disabled = true;
loading.style.display = "block";
setTimeout(() => {
  loading.style.display = "none";
}, 100);

    getweather(city);
    cityInput.value = "";
  }
});

async function getweather(city) {
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;
    const res = await fetch(url);
    const data = await res.json();

    if (Number(data.cod) !== 200) {
      msg.textContent = "City not found";
      setTimeout(() => {
        msg.textContent = "";
      }, 2000);
      return;
    }
   

    weatherCard.style.display = "block";
    cityEl.textContent = data.name;
    tempEl.textContent = `${Math.round(data.main.temp)}°C`;
    descEl.textContent = data.weather[0].description;
    humidityEl.textContent = `${data.main.humidity}%`;
    windEl.textContent = `${(data.wind.speed * 3.6).toFixed(1)} km/h`;

    const condition = data.weather[0].main.toLowerCase();

document.body.className = ""; // reset previous
document.body.classList.add(
  condition in
    {
      clear: 1,
      clouds: 1,
      rain: 1,
      snow: 1,
    }
    ? condition
    : "default",
);

    if (condition === "clear") {
      iconEl.src = "image/clear.png";
    } else if (condition === "clouds") {
      iconEl.src = "image/clouds.png";
    } else if (condition === "rain") {
      iconEl.src = "image/rain.png";
    } else if (condition === "snow") {
      iconEl.src = "image/snow.png";
    } else {
      iconEl.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
    }
  } catch (error) {
    msg.textContent = "Try again ...";

    setTimeout(() => {
      msg.textContent = "";
    }, 2000);
  }
}

//auto detect user location
function getUserLocation() {
  if (!navigator.geolocation)
    return;

  navigator.geolocation.getCurrentPosition(async (position) => {
    const { latitude, longitude } = position.coords;
const locUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=metric&appid=${apiKey}`;
    const res = await fetch(locUrl);
    const data = await res.json();

    updateUI(data);
  });

}




