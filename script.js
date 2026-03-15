class Weather {
  constructor(
    address,
    date,
    temp,
    feelsLike,
    conditions,
    windSpeed,
    sunrise,
    sunset,
  ) {
    this.address = address;
    this.date = date;
    this.temp = temp;
    this.feelsLike = feelsLike;
    this.conditions = conditions;
    this.windSpeed = windSpeed;
    this.sunrise = sunrise;
    this.sunset = sunset;
  }

  getData() {
    return {
      address: this.address,
      date: this.date,
      temp: this.temp,
      feelsLike: this.feelsLike,
      conditions: this.conditions,
      windSpeed: this.windSpeed,
      sunrise: this.sunrise,
      sunset: this.sunset,
    };
  }
}

async function fetchData(location, unit) {
  const API_KEY = "AQ4USMNGBFC8QYKDCHWTJMQ6M";
  const URL = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=${unit}&key=${API_KEY}&contentType=json`;

  try {
    const response = await fetch(URL);

    if (!response.ok) {
      throw new Error("Failed to fetch weather data");
    }

    const data = await response.json();
    const today = data.days[0];

    const weather = new Weather(
      data.resolvedAddress,
      today.datetime,
      today.temp,
      today.feelslike,
      today.conditions,
      today.windspeed,
      today.sunrise,
      today.sunset,
    );

    return weather.getData();
  } catch (error) {
    console.error(error);
  }
}

function render() {
  const form = document.querySelector("#form");
  const loading = document.querySelector("#loading");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    loading.classList.remove("hidden");

    const formData = new FormData(form);
    const location = formData.get("location");
    const unit = formData.get("unit");

    const data = await fetchData(location, unit);

    loading.classList.add("hidden");

    const tempSymbol = unit === "metric" ? "°C" : "°F";
    const windSymbol = unit === "metric" ? "km/h" : "mph";

    document.querySelector("#address").textContent = `Location: ${data.address}`;
    document.querySelector("#date").textContent = `Date: ${data.date}`;
    document.querySelector("#temp").textContent = `Temperature: ${data.temp}${tempSymbol}`;
    document.querySelector("#feelsLike").textContent =
      `Feels like: ${data.feelsLike}${tempSymbol}`;
    document.querySelector("#conditions").textContent =
      `Conditions: ${data.conditions}`;
    document.querySelector("#windSpeed").textContent =
      `Wind: ${data.windSpeed} ${windSymbol}`;
    document.querySelector("#sunrise").textContent =
      `Sunrise: ${data.sunrise}`;
    document.querySelector("#sunset").textContent =
      `Sunset: ${data.sunset}`;
  });
}

render();