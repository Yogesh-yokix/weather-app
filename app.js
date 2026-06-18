const apikey = 'a3c760bd2d0b35677873b0d1d7813017'

async function getWeather(city) {  
    let cityName = city
    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apikey}`)
    var data = await response.json()
    console.log(data)
    console.log(data.weather[0].main,data.weather[0].description)
    let array = [Math.round((data.main.temp)-273.15),Math.round((data.wind.speed)*3.6),Math.round(data.main.humidity),data.weather[0].main,data.weather[0].description]

    return array
}



async function send(){
    
    const inputfield = document.getElementById('search-input')

    console.log(inputfield.value)

    if(inputfield.value == ""){
      
        document.querySelector('.popup-content').style.visibility = 'visible'
        return
    }

    try{
        let [temp,speed,humdity,image,des] = await getWeather(inputfield.value)
        console.log(temp,speed)
        document.getElementById('temp').innerHTML = temp + "°C"
        document.getElementById('speed').innerHTML = speed + " km/h"
        document.getElementById('hum').innerHTML = humdity + " %"
        await imageSelector(image,des)

    }
    catch(error){
        document.getElementById('temp').innerHTML = "--"
        document.getElementById('speed').innerHTML = "--"
        document.getElementById('hum').innerHTML = "--"
        inputfield.value = "invalid city name"
        console.log('try la error varuthu')

    }


}

async function imageSelector(image,des){
    let img = document.querySelector('.png')
    let imageName = image.toLowerCase()
    img.src =`./images/${imageName}.png`
    

    document.querySelector('.temp-description').innerHTML = des
}

document.addEventListener('keydown', (event)=>{
    if(event.key === 'Enter'){
        send()
    }
})



document.querySelector('.popup-close').addEventListener('click',()=>{
    document.querySelector('.popup-content').style.visibility = 'hidden'
})