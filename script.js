const apiKey = "3a31009a7927c0dd91c532a7c34f40a6";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchButton = document.querySelector(".searchbtn button");
const weatherIcon = document.querySelector(".weatherImg");

async function apiCall(city){
    const response = await fetch (apiUrl + city + `&appid=${apiKey}`);

      if (response.status == 404) {
        alert("City not found");
        return;
    }
    var data = await response.json();

    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
    document.querySelector(".percentage").innerHTML = data.main.humidity + "%";
    document.querySelector(".speed").innerHTML = data.wind.speed + " km/h";
    console.log(data);
    
   if (weatherIcon) {
    if (data.weather[0].main === "Clouds") {
        weatherIcon.src = "clouds.png";
    } else if (data.weather[0].main === "Clear") {
        weatherIcon.src = "clear.png";
    } else if (data.weather[0].main === "Rain") {
        weatherIcon.src = "rain.png";
    } else if (data.weather[0].main === "Drizzle") {
        weatherIcon.src = "drizzle.png";
    } else if (data.weather[0].main === "Mist") {
        weatherIcon.src = "mist.png";
    }

}
}

searchButton.addEventListener("click", ()=>{
    apiCall(searchBox.value);
})