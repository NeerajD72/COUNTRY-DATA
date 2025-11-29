const countryName = new URLSearchParams(window.location.search).get("name");
const flagImag = document.querySelector(".country-details img");
const headingCountryName = document.querySelector(".details-text h1");
const AboutCountry = document.querySelector(".country-info");
const countryBorder = document.querySelector(".border-country");
const Backbutton = document.querySelector('.back-button')
const theamChanger = document.querySelector('.theamchanger')
Backbutton.addEventListener('click', ()=>{
  history.back()
})

fetch("./data.json") // ✅ only the file
  .then((res) => res.json()) // ✅ call json()
  .then((data) => {
    const country = data.find((item) => item.name === countryName);
    // console.log(country);
        // const borders =  borders.find((items) => items.name === borders);
        country.borders?.forEach((border) => {
        const borderc = data.find(nk => nk.alpha3Code === border)
          const countrybordertag =document.createElement('a')
          countrybordertag.innerHTML = borderc.name
          countrybordertag.href = `/country.html?name=${borderc.name}`
          countryBorder.append(countrybordertag)
        });

    headingCountryName.innerHTML = country.name;
    flagImag.src = country.flags.svg;
    const innerHtml = `
    <div class=" country-info">
            <p><b>Native Name: </b>${country.nativeName}</p>
            <p><b>population: </b>${country.population.toLocaleString(
              "en-IN"
            )}</p>
            <p><b>Region: </b>${country.region}</p>
            <p><b>Sub Region: </b>${country.subregion}</p>
            <p><b>Capital: </b>${country.capital}</p>
            <p><b>Top Level Domain: </b>${country.topLevelDomain}</p>
            <p><b>Currencies: </b>${Object.values(country.currencies)
              .map((currency) => currency.name)
              .join(", ")}</p>
            <p><b>Languages: </b>${Object.values(country.languages)
              .map((lang) => lang.name)
              .join(", ")}</p>
          </div>
    `;
    AboutCountry.innerHTML = innerHtml;
  }).catch((err) => console.error(err));



  if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark');
}
// Toggle theme
theamChanger.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  localStorage.setItem('theme',document.body.classList.contains('dark') ? 'dark' : 'light');
if(document.body.classList.contains('dark')){
    theamChanger.innerHTML =`<i class="fa-solid fa-sun"></i>&nbsp;&nbsp;Light Mode`;
  }
  else{
    theamChanger.innerHTML = `<i class="fa-regular fa-moon"></i>&nbsp;&nbsp;Dark Mode`;
  }
})
  
