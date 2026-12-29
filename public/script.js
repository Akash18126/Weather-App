let ser_input = document.querySelector("form input");
let form_button = document.querySelector("form button");
let city_title = document.querySelector(".card #city-name");
let temperature = document.querySelector(".temp-box #temperature");
let weather = document.querySelector(".temp-box #weather-cond");
let humidity = document.querySelector(".detail #humidity");
let wind_speed = document.querySelector(".detail #wind-speed");
let loading = document.querySelector("#loading");
let error_msg = document.querySelector("#error-message");
let weather_card = document.querySelector(".card");


let city;

getWeather("Delhi");

function getWeather(city) {
    error_msg.hidden = true;
    loading.hidden = false;
    form_button.disabled = true;
    weather_card.hidden = true;
    fetch(`/weather?city=${encodeURIComponent(city)}`)
        .then(res => {
            if (!res.ok) {
                
                    throw new Error(res.status === 404 ? "City not found" : "Something went wrong, try again");
                
            }
            return res.json();
        })
        .then(data => {
            weather_card.hidden = false;
            ser_input.value = "";
            city = data.name;
            let temp_c = data.main.temp - 273.15;
            let weather_cond = data.weather[0].main;
            let humidity_value = data.main.humidity;
            let w_speed = (data.wind.speed * 3.6).toFixed(1);

            city_title.textContent = city;
            temperature.textContent = temp_c.toFixed(0) + "°C";
            weather.textContent = weather_cond;
            humidity.textContent = humidity_value + "%";
            wind_speed.textContent = w_speed + " km/h";
        })
        .catch(error => {
            error_msg.hidden = false;
            error_msg.textContent = error.message;
        })
        .finally(() => {
            loading.hidden = true;
            form_button.disabled = false;
        });
}

form_button.addEventListener("click", (event) => {
    event.preventDefault();
    city = ser_input.value.trim();
    if (!city) return;
    else getWeather(city);
});

