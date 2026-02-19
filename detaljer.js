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


function page(data){
    console.log(data);
    console.log(mainWrapperDom);
}


console.log(pageSearch);
console.log(params.get("id"));