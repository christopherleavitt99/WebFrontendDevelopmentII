function authorList(list){
    const authors = list.map(item => item.author).sort();
    const authorsSet = new Set(authors);
    return [...authorsSet];
}

function authorTemplate(author){
    return '<option value="${author}>${author}</option>';
}

function renderList(list, element, authorTemplate){
    element.innerHTML = list.map(authorTemplate).join("");
}

export default class QuoteGetter {
    constructor(authorSelectId, outputId){
        this.authorSelect = document.querySelector(authorSelectId);
        this.output = document.querySelector(outputId);
        this.quotes =[];
        this.authors =[];
    }
    async init() {
        this.quotes = await this.getQuotes();
        this.authors = authorList(this.quotes);
        renderList(this.authorSelect)
        console.log(this.authors);
    }
    async getQuotes(){
        const res = await fetch('https://type.fit/api/quotes');
        const data = await res.json();
        return data;
    }
    filterQuotes(author){

    }
    displayQuotes(list){

    }
}
