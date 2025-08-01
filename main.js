const awkat = ["Fajr","Sunrise","Dhuhr","Asr","Magrihb","Isha"];
const citys = document.querySelectorAll("aside h3")

// Show Today Date To The User

function getToday() {
    return today = new Date().toISOString().split('T')[0];    
};

function showToday() {
    const date = document.querySelector("main h2");
    date.innerHTML = getToday();
};
showToday();

// Get Salawat Dates Fn

async function getAthanByCity(date, city) {
    const response = await axios.get(`https://api.aladhan.com/v1/timingsByCity/${date}?city=${city}&country=Turkey`);

    result = response.data.data.timings
    return result
}

// Show Salawat Dates To User

async function main(date, city) {
    let fajr = document.getElementById("fajr");
    let sunrise = document.getElementById("sunrise");
    let dhuhr = document.getElementById("dhuhr");
    let asr = document.getElementById("asr");
    let maghrib = document.getElementById("maghrib");
    let isha = document.getElementById("isha");


    const a = await getAthanByCity(date, city);

    fajr.innerHTML = a.Fajr
    sunrise.innerHTML = a.Sunrise
    dhuhr.innerHTML = a.Dhuhr
    asr.innerHTML = a.Asr
    maghrib.innerHTML = a.Maghrib
    isha.innerHTML = a.Isha
}

main(getToday(), "ankara");

// Change The City

citys.forEach((city) => {
    city.addEventListener("click", () => {

        // Add Select Style
        clear()
        city.classList.add("selected")

        // Show Salawat Dates To User

        main(getToday(), city.id);
        
    })
})

function clear() {
    citys.forEach((city) => {
        city.classList.remove("selected")
    })
}