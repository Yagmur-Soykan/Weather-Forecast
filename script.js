
const apiKey = "YOUR_API_KEY_HERE";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

/* const searchBtn = document.querySelector(".search button");
Bu satır ile JavaScript tarafından "search" sınıfına sahip bir buton elementine erişim sağlanmış olur.
Bu erişim sayesinde butona tıklanıldığında belirli bir fonksiyonun çağrılması mümkün olur*/


async function checkWeather(city)
{
    /* Format --> https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key} */
const response = await fetch(apiUrl+ city + `&appid=${apiKey}`);


if(response.status === 404)
{
    document.querySelector(".error").style.display = "block";
    document.querySelector(".weather").style.display = "none";
}

else{
var data = await response.json();
console.log(data);

document.querySelector(".city").innerHTML = data.name;
document.querySelector(".temperature").innerHTML = Math.round(data.main.temp) + "°C";
document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";


    if(data.weather[0].main == "Clouds")
    {
    weatherIcon.src ="clouds.png";
    }

    else if(data.weather[0].main == "Clear")
    {
    weatherIcon.src ="sunny.png";
    }

    else if(data.weather[0].main == "Rain")
    {
    weatherIcon.src ="rainy.png";
    }

    else  if(data.weather[0].main == "Drizzle")
    {
    weatherIcon.src ="drizzle.png";
    }

    else if(data.weather[0].main == "Mist")
    {
    weatherIcon.src ="mist.png";
    }

    else if(data.weather[0].main == "Snow")
    {
    weatherIcon.src ="snowy.png";
    }

    document.querySelector(".error").style.display = "none";
    document.querySelector(".weather").style.display = "block";

}
} 

searchBtn.addEventListener("click", ()=>{
checkWeather(searchBox.value);
/*Butonlar genellikle kullanıcıdan giriş almazlar; bu nedenle, bu durumda bir value özelliği bulunmaz.*/

})   
