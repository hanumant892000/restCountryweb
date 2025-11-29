
let modeChanger = document.querySelector(".modeChanger")

modeChanger.addEventListener("click", () => {

    // document.body
    let body = document.querySelector("body")

    if (body.classList.contains("light")) {
        // body.classList.replace("light", "dark")
        body.classList.remove("light")
        body.classList.add("dark")
    }
    else {
        // body.classList.replace("dark", "light")
        body.classList.remove("dark")
        body.classList.add("light")
    }

})

let toparrow = document.querySelector(".toparrow")
toparrow.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    })
})

let filter = document.querySelector(".filter");
filter.addEventListener("click", () => {
    let filterlist = document.querySelector(".filterlist");
    filterlist.classList.toggle("hidden");
    let icon = document.querySelector(".subfilter > i");
    if (filterlist.classList.contains("hidden")) {
        icon.style.transform = "rotate(90deg)"
    }
    else {
        icon.style.transform = "rotate(0deg)"
    }
})

let country;

async function fetchCountry() {
    let response = await fetch("https://backend-projects-bqbd.onrender.com/api.restcountry/v3/all");
    console.log(response)
    let data = await response.json()
    country = data.results

    displayCountry(country)
}

fetchCountry()
let container = document.querySelector(".container")

let page = 1;
let pageItem = 16;

let totalPage;

function displayCountry(country) {

    totalPage = Math.ceil(country.length / pageItem)
    let strIndex = (page - 1) * pageItem;
    let endIndex = page * pageItem;

    let newCountry = country.slice(strIndex, endIndex)
    console.log(newCountry)

    container.innerHTML = ""
    newCountry.forEach(element => {
        // console.log(element)


        let div = document.createElement("div")
        div.classList.add("card")
        div.innerHTML = `<a href="./countryDetails.html?country=${element.name.common}"><div><img src="${element.flags.png}" alt="loading..."></div></a> 
            <h1>${element.name.common}</h1>
            <p>Population: <span>${element.population}</span></p>
            <p>Region: <span>${element.region}</span></p>
            <p>Capital:<span>${element.capital}</span></p>`


        container.appendChild(div)
    });
}

let search = document.querySelector('.inputninidata')


search.addEventListener("input", (e) => {
    console.log(e.target.value)

    let searchCountry = country.filter((elm) => {
        // console.log(elm.name.common)

        return elm.name.common.toLowerCase().includes(e.target.value.toLowerCase())
    })

    // console.log(searchCountry)

    displayCountry(searchCountry)

})

let region = document.querySelectorAll('.region');

region.forEach((filterList) => {
    console.log(filterList)

    filterList.addEventListener("click", (e) => {
        console.log(e.target.innerText.toLowerCase())

        let filterElm = country.filter((elment) => {
            return elment.region.toLowerCase().includes(e.target.innerText.toLowerCase())
        })

        displayCountry(filterElm)
    })
})

let allCountry = document.querySelector('.allCountry')
allCountry.addEventListener("click", () => {
    displayCountry(country)
    // fetchCountry()
}
)


let prev = document.querySelector("#prev")
prev.disabled = true;
let next = document.querySelector("#next")


next.addEventListener('click', () => {
    if (totalPage > page) {
        page++;
        prev.disabled = false;
        prev.style.cursor = "pointer"
    }
    if (page == totalPage) {
        next.disabled = true;
        next.style.cursor = "not-allowed"
    }
    console.log(page)
    displayCountry(country)
})

prev.addEventListener('click', () => {
    if (page > 1) {
        page--;
        next.disabled = false;
        next.style.cursor = "pointer"
    }
    if (page == 1) {
        prev.disabled = true;
        prev.style.cursor = "not-allowed"
    }
    displayCountry(country)
})


