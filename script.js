const apiKey = "679a7e17e121245a507ed50dfc5074ee";

async function getWeather() {

    const city = document.getElementById("city").value;

    if(city === ""){
        alert("Please enter a city name.");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try{

        const response = await fetch(url);

        if(!response.ok){
            throw new Error("City not found");
        }

        const data = await response.json();

        document.getElementById("cityName").innerHTML =
            data.name + ", " + data.sys.country;

        document.getElementById("temperature").innerHTML =
            "🌡 Temperature: " + data.main.temp + " °C";

        document.getElementById("description").innerHTML =
            "🌥 Weather: " + data.weather[0].description;

        document.getElementById("humidity").innerHTML =
            "💧 Humidity: " + data.main.humidity + "%";

        document.getElementById("wind").innerHTML =
            "💨 Wind Speed: " + data.wind.speed + " m/s";

        document.getElementById("icon").src =
            "https://openweathermap.org/img/wn/" +
            data.weather[0].icon +
            "@2x.png";

    }

    catch(error){

        alert(error.message);

    }

}
document.getElementById("city").addEventListener("keypress", function(event) {

    if (event.key === "Enter") {
        getWeather();
    }

});