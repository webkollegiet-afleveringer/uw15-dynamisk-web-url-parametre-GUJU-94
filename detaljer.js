const pageSearch = window.location.search
const params = new URLSearchParams(pageSearch)
const id = params.get("id")

const mainWrapperDom = document.querySelector("#main-wrapper")



const url = `./data/${id}.json`
console.log(url);



fetch(url)
    .then((respons) => respons.json())
    .then((data) => {
        page(data)
    })


function page(data) {
    console.log(data);
    const { id, image, destination, title, subtitle, text, facilities } = data
    const pageString = /*html*/
        `
       <section class="places">
                <img src="img/${image}" alt="billede af ${destination}">
            <h1>${destination}</h1>
            <h2>${title}</h2>
            <h3>${subtitle}</h3>
            <p>${text}</p>
            <ul>${facilities.map(facility => `<li>${facility}</li>`).join('')}</ul>
            <a href = index.html> Gå til forsiden</a>
        </section>
    `
    mainWrapperDom.insertAdjacentHTML("afterbegin", pageString);
    console.log(pageString);
    
    // const image = data.image
    // const destination = data.destination


    console.log(pageString);
    // mainWrapperDom.insertAdjacentHTML("afterbegin", pageString)
    // console.log(destination);


    // console.log(mainWrapperDom);
}


console.log(pageSearch);
console.log(params.get("id"));