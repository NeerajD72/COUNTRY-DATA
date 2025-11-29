const countriesCountainer = document.querySelector('.countries-container')
const filterByRegion = document.querySelector('.filter-by-region')
const searchInput = document.querySelector('.search-container')
let allCountryData
const theamChanger = document.querySelector('.theamchanger')


fetch('./data.json')
.then((res) => res.json())
.then((data) =>{
  data.forEach((country) => {
    // console.log(country.flags.svg);
    const countrycard = document.createElement('a')
    countrycard.classList.add('country-card')
    countrycard.href = `/country.html?name=${country.name}`
    const cardhtml = `
        <img src="${country.flags.svg}" alt="${country.name}" />
            <div class="card-text">
                <h3 class="card-title">${country.name}</h3>
                <p><b>population: </b>${country.population.toLocaleString('en-IN')}</p>
                <p><b>Region: </b>${country.region}</p>
                <p><b>Capital: </b>${country.capital ?? ''}</p>
            </div>
    `
      countrycard.innerHTML=cardhtml
        countriesCountainer.append(countrycard)
        allCountryData = data
  });
})

filterByRegion.addEventListener('change', ()=>{
  fetch('./data.json')
.then((res) => res.json())
.then((data) =>{
  const selectedRegion = filterByRegion.value;
    const countriesInRegion  = data.filter((item) => item.region === selectedRegion);
    rendeCountry(countriesInRegion);
})
})

function rendeCountry(data){
    countriesCountainer.innerHTML =''
  data.forEach((country) => {
    // console.log(country.flags.svg);
    const countrycard = document.createElement('a')
    countrycard.classList.add('country-card')
    countrycard.href = `/country.html?name=${country.name}`
    const cardhtml = `
        <img src="${country.flags.svg}" alt="${country.name.common}" />
            <div class="card-text">
                <h3 class="card-title">${country.name}</h3>
                <p><b>population: </b>${country.population.toLocaleString('en-IN')}</p>
                <p><b>Region: </b>${country.region}</p>
                <p><b>Capital: </b>${country.capital ?? ''}</p>
            </div>
    `
      countrycard.innerHTML=cardhtml
        countriesCountainer.append(countrycard)
        
  });
}


searchInput.addEventListener('input',(e) =>{
  // console.log(e.target.value);
  // console.log(allCountryData);
 const filterCountry = allCountryData.filter((country) => country.name.toLowerCase().includes(e.target.value.toLowerCase()))
 console.log(filterCountry);
 rendeCountry(filterCountry);
})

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
});



 
       // const cardimage = document.createElement('img')
// cardimage.src = 'https://flagcdn.com/af.svg'
// countrycard.append(cardimage)