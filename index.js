const url = `./data/destinations.json`
const mainWrapper = document.querySelector("#main-wrapper")


fetch(url)
    .then((respons) => respons.json())
    .then((data) => {
        
        createPage(data)
    })
    
function createPage(data){
    // console.log(data.destinations);
    const pageString = data.destinations.map((destination)=>{
        return `
            <li><a href="detaljer.html?id=${destination.id}">Næste side</a></li>
        `
    }).join("")
    console.log(pageString);

    const ulDom =document.createElement("ul")
    ulDom.classList.add("link-list")


mainWrapper.insertAdjacentElement("afterbegin", ulDom)
ulDom.insertAdjacentHTML("afterbegin", pageString)

}