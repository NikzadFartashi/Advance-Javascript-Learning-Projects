let citiesData = {
    Tehran : {city : "Tehran" , temp : "20" , weather : "Sunny" , humidity : 23 , windSpeed : 12 , windDirection : "To North" , icon : "sunny.png" , wallpaper : "تهران.jpg"},
    Esfahan : {city : "Esfahan" , temp : "17" , weather : "sunny-cloudy" , humidity : 16 , windSpeed : 32 , windDirection : "To North" , icon : "sunny-cloudy.png" , wallpaper : "اصفهان.jpg"},
    Ahvaz : {city : "Ahvaz" , temp : "45" , weather : "Sunny" , humidity : 20 , windSpeed : 15 , windDirection : "To North" , icon : "sunny.png" , wallpaper : "اهواز.jpg"},
    Boshehr : {city : "Boshehr" , temp : "36" , weather : "Sunny" , humidity : 25 , windSpeed : 17 , windDirection : "To south" , icon : "sunny.png" , wallpaper : "بوشهر.jpg"},
    Tabriz : {city : "Tabriz" , temp : "12" , weather : "Snowy" , humidity : 18 , windSpeed : 20 , windDirection : "To North" , icon : "snow.png" , wallpaper : "تبریز.jpg"},
    Zanjan : {city : "Zanjan" , temp : "10" , weather : "Rainy" , humidity : 24 , windSpeed : 14 , windDirection : "To east" , icon : "rainy.png" , wallpaper : "زنجان.jpg"},
    Sari : {city : "Sari" , temp : "23" , weather : "Rainy" , humidity : 23 , windSpeed : 11 , windDirection : "To west" , icon : "rainy.png" , wallpaper : "ساری.jpg"},
    Shiraz : {city : "Shiraz" , temp : "25" , weather : "sunny-cloudy" , humidity : 23 , windSpeed : 13 , windDirection : "To east" , icon : "sunny-cloudy.png" , wallpaper : "شیراز.jpg"},
    Kerman : {city : "Kerman" , temp : "32" , weather : "windy" , humidity : 30 , windSpeed : 32 , windDirection : "To North" , icon : "windy.webp" , wallpaper : "کرمان.jpg"},
    Mashhad : {city : "Mashhad" , temp : "18" , weather : "cloudy" , humidity : 21 , windSpeed : 32 , windDirection : "To west" , icon : "cloudy.png" , wallpaper : "مشهد.jpg"}
};
let searchBar = document.querySelector(".search-bar");
let searchBtn = document.querySelector("#search");

searchBtn.addEventListener("click" , function(){
    let searchBarValue = searchBar.value;
    let MainCityDatas = citiesData[searchBarValue];

    if(MainCityDatas)
    {
        document.querySelector(".city").innerHTML = "Weather in " + MainCityDatas.city
        document.querySelector(".temp").innerHTML = MainCityDatas.temp + "°C";
        document.querySelector(".description").innerHTML = MainCityDatas.weather;
        document.querySelector(".icon").setAttribute("src" , MainCityDatas.icon);
        document.querySelector(".humidity").innerHTML = "Wind humidity is " + MainCityDatas.humidity;
        document.querySelector(".wind").innerHTML = "wind speed is " + MainCityDatas.windSpeed + "km/h";
        document.querySelector(".windDirection").innerHTML = "wind direction is " + MainCityDatas.windDirection;
        document.body.style.backgroundImage = "url(" + MainCityDatas.wallpaper + ")";
        document.getElementById("msg").style.display = "none";  
    }
    else
    {
        document.querySelector(".enterCity").innerHTML = "Enter your city correctly";
        document.querySelector(".enterCity").style.color = "red";
        document.querySelector(".enterCity").style.fontSize = "25px";
        document.querySelector(".enterCity").style.fontWeight = "bold";
        document.querySelector(".enterCity").style.textAlign = "center";
        document.getElementById("msg").style.display = "none";    
    }
});