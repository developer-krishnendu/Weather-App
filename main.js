const inputBox=document.querySelector('.input-box');
const searchBtn=document.getElementById('searchBtn');
const weather_img =document.querySelector('.weather-image');
const temperature =document.querySelector('.temperature');
const description=document.querySelector('.description');
const humidity=document.getElementById('humidity');
const wind_speed=document.getElementById('wind-speed');
const location_not_found=document.querySelector('.location-not-found');
const weather_body=document.querySelector('.weather-body');
const dark_mode =document.getElementById('dark-mode');




async function checkWeather(city){
    const api_key="9b09de945479a3ddfb96563518ef8034";
    const url =`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}`;
    const weather_data= await fetch(`${url}`)
    .then(a=>a.json());

    if (weather_data.cod===`404`) {
        location_not_found.style.display="flex";
        weather_body.style.display="none";
        console.log("error");
        return;
    }
    location_not_found.style.display="none";
    weather_body.style.display="flex";
    temperature.innerHTML=`${Math.round(weather_data.main.temp-273.15)}°C`;
    description.innerHTML=`${weather_data.weather[0].description}`;
    humidity.innerHTML=`${weather_data.main.humidity}%`;
    wind_speed.innerHTML=`${weather_data.wind.speed}Km/H`;


    // switch (weather_data.weather[0].main) {
    //     case 'Clouds':
    //         weather_img.src = "/images/cloud.png";
    //         break;
    //     case 'Clear':
    //         weather_img.src = "/images/clear.png";
    //         break;
    //     case 'Rain':
    //         weather_img.src= "/images/rain.png";
    //         break;
    //     case 'Mist':
    //         weather_img.src="/images/mist.png";
    //         break;
    //     case 'Snow':
    //         weather_img.src="/images/snow.png";
    //         break;
    // }

    const data= weather_data.weather[0].main
        if (data=="Clouds") {
            weather_img.src="/images/cloud.png";
        }else if (data=="Clear") {
             weather_img.src="/images/clear.png";
        }else if (data=="Rain") {
             weather_img.src="/images/rain.png";
        }else if (data=="Mist") {
             weather_img.src="/images/mist.png";
        }else if (data=="Snow") {
             weather_img.src="/images/snow.png";
        }


    
      console.log(weather_data);   
    }
searchBtn.addEventListener('click',()=>{
    checkWeather(inputBox.value);
});
dark_mode.addEventListener("click",()=>{
    let body=document.body;
    body.classList.toggle("dark-mode");
    if (body.classList.contains("dark-mode")) {
        dark_mode.classList="fa-solid fa-circle-half-stroke";
    }else{
        dark_mode.classList="fa-solid fa-circle-half-stroke";
    }
})