let apiKey = 'YQC6FY7M4K83AW58YNZWZQAM7';
let lugarBase = 'San Jeronimo Norte';
let centigrado = true;
let unidad = centigrado ? 'metric' : 'us';
let urlBase = getUrlBase(lugarBase, unidad, apiKey);

function getUrlBase(l, u, a){
    let lugar = encodeURIComponent(l);
    let unidad = u;
    let apiKey = a;
    return `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${lugar}?unitGroup=${unidad}&key=${apiKey}`;
}

//DOM
//HEADER

let inputLugar = document.getElementById('input-lugar');
let buttonBuscar = document.getElementById('button-buscar');
let buttonCambiarUnidad = document.getElementById('button-cambiar-unidad');

//HOY
let localidadHoy = document.getElementById('localidad');
let hoyFecha = document.getElementById('hoy-fecha');
let hoyImagen = document.getElementById('hoy-imagen');
let hoyTemperatura = document.getElementById('hoy-temperatura');
let hoyTemperaturaMaxMin = document.getElementById('hoy-max-min');
let hoyHumedad = document.getElementById('hoy-humedad');
let hoySensacionTermica = document.getElementById('hoy-sensacion');
let hoyViento = document.getElementById('hoy-viento');

//PROXIMOS DIAS
let proximosDiasContainer = document.getElementById('clima-proximos-dias');



renderDatos(urlBase);

async function renderDatos(url){
    //datos servidor
    let dataURL = await getDataServidor(url);
    
    if (!dataURL) return;
    
    let dias = [1,2,3,4,5,6];
    
    //render HTML
    renderProximosDias(dataURL, dias);
    renderHoy(dataURL);
}


async function getDataServidor(url){    
    try{
        console.log(url);        
        let response = await fetch(url);

        if (!response.ok) {
            throw new Error("Error en la API");
        }

        let dataJSON = await response.json();
        return dataJSON;       
    } catch(e) {
        console.log('Error en servidor', e);
        return null;       
    }    
}

buttonBuscar.addEventListener('click', buscarLocalidad);
buttonCambiarUnidad.addEventListener('click', cambiarUnidad);

function buscarLocalidad(){
    lugarBase = inputLugar.value;    
    urlBase = getUrlBase(lugarBase, unidad, apiKey);
    renderDatos(urlBase);
}

function cambiarUnidad(){

    //boton
    let cButton = document.getElementById('c');
    let fButton = document.getElementById('f');

    centigrado = !centigrado;
    unidad = centigrado ? 'metric' : 'us';

    if (centigrado) {
        cButton.classList.add('temperature-active');
        fButton.classList.remove('temperature-active');
    } else {
        fButton.classList.add('temperature-active');
        cButton.classList.remove('temperature-active');
    }

    urlBase = getUrlBase(lugarBase, unidad, apiKey);  
    renderDatos(urlBase);
}


function renderHoy(data){
    localidadHoy.innerText = data.address;
    hoyFecha.innerText = renderFecha(data, 0);
    hoyImagen.src = renderImg(data.days[0].icon);
    hoyTemperatura.innerText = `Temperatura actual: ${data.currentConditions.temp} ${centigrado ? '°C' : '°F'}`;
    
    hoyTemperaturaMaxMin.children[0].innerText = `${data.days[0].tempmax} ${centigrado ? '°C' : '°F'}`;
    hoyTemperaturaMaxMin.children[1].innerText = `${data.days[0].tempmin} ${centigrado ? '°C' : '°F'}`;

    hoyHumedad.innerText = `Humedad: ${data.currentConditions.humidity}%`;
    hoySensacionTermica.innerText = `Sensación térmica: ${data.currentConditions.feelslike} ${centigrado ? '°C' : '°F'}`;
    hoyViento.innerText = `Viento: ${data.currentConditions.windspeed} km/h`;
}

function renderProximosDias(dataURL, dias){
    proximosDiasContainer.innerHTML = '';

    dias.forEach(dia => {
        let diaContainer = document.createElement('div');
        diaContainer.innerHTML += `
            <img src=${renderImg(dataURL.days[dia].icon)} alt="">
            <h4>${renderFecha(dataURL, dia)}</h4>
            <div class="temp">
                <p>${dataURL.days[dia].tempmax} ${centigrado ? '°C' : '°F'}</p>/
                <p>${dataURL.days[dia].tempmin} ${centigrado ? '°C' : '°F'}</p>
            </div>
        `
        proximosDiasContainer.append(diaContainer);       
    });
}

function renderImg(data) {
    let imagen;
    switch (data) {        
        case 'snow':
            imagen = './assets/snow.svg';
            break;
        case 'rain':
            imagen = './assets/rain.svg';
            break;
        case 'fog':
            imagen = './assets/fog.svg';
            break;
        case 'wind':
            imagen = './assets/wind.svg';
            break;
        case 'cloudy':
            imagen = './assets/cloudy.svg';
            break;
        case 'partly-cloudy-day':
            imagen = './assets/partly-cloudy-day.svg';
            break;
        case 'partly-cloudy-night':
            imagen = './assets/partly-cloudy-night.svg';
            break;
        case 'clear-day':
            imagen = './assets/clear-day.svg';
            break;
        case 'clear-night':
            imagen = './assets/clear-night.svg';
            break;
        default:
            // diaImg.src = './assets/snow.svg';
            break;
    }
    return imagen;
}

function renderFecha(data, dia) {
    let diaUrl = new Date(data.days[dia].datetime).getDay() + 1;
    let mesUrl = new Date(data.days[dia].datetime).getMonth() + 1;
    let fechaUrl = new Date(data.days[dia].datetime).getDate() + 1;
    let diaTexto = '';    
    switch (diaUrl) {
        case 1:
            diaTexto = 'Lunes';
            break;
        case 2:
            diaTexto = 'Martes';
            break;
        case 3:
            diaTexto = 'Miércoles';
            break;
        case 4:
            diaTexto = 'Jueves';
            break;
        case 5:
            diaTexto = 'Viernes';
            break;
        case 6:
            diaTexto = 'Sábado';
            break;
        case 7:
            diaTexto = 'Domingo';
            break;
        default:
            diaTexto = 'Error';
    }

    let mesTexto = '';
    switch(mesUrl){
        case '1':
            mesTexto = 'Enero';
            break;
        case '2':
            mesTexto = 'Febrero';
            break;
        case '3':
            mesTexto = 'Marzo';
            break;
        case 4:
            mesTexto = 'Abril';
            break;
        case '5':
            mesTexto = 'Mayo';
            break;
        case '6':
            mesTexto = 'Junio';
            break;
        case '7':
            mesTexto = 'Julio';
            break;
        case '8':
            mesTexto = 'Agosto';
            break;
        case '9':
            mesTexto = 'Septiembre';
            break;
        case '10':
            mesTexto = 'Octubre';
            break;
        case '11':
            mesTexto = 'Noviembre';
            break;
        case '12':
            mesTexto = 'Diciembre';
            break;
        default:
            mesTexto = 'Error';
            break;
    }
    return diaTexto = `${diaTexto} ${fechaUrl} de ${mesTexto}`;
}


