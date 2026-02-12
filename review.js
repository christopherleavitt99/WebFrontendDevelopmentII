const baseURL = "https://pokeapi.co/api/v2/type"
async function getData(url){
    const response = await fetch(url);
    const data = await response.json();
    console.log(data);
return data;
}

function typeTemplate(type) {
    return `<li data-url="${type.url}">${type.name}</li>`;
}

//console.log(getData(baseURL));
function renderList(list, ListElementId, templateFn){
    const typesListElement = document.getElementById(ListElementId);
    const htmlStrings = list.map(templateFn);
    console.log(htmlStrings);
    typesListElement.innerHTML = htmlStrings.join("");
}

function renderList2(list, ListElementId, templateFn){
    const typesListElement = document.getElementById(ListElementId);
    list.forEach(function(item) {
        const htmlString = templatefn(item);
        typesListElement.innerHTML += htmlString;
    });
}

async function init() {
    const types = await getData(baseURL);
    console.log(types);
    renderList(types.results, "types", typeTemplate);
}

document.getElementById('types').addEventListener('click', (event) => {
    console.log(event.target.dataset.url);
    console.log(event.currentTarget);
});

init();
