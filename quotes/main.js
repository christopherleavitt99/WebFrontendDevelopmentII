/*
fetch list of quotes from https://type.fit/api/quotes
get distinct list of authors from the quote list
populate thee select with the list of authors
when the get button is clicked:
    get the select author
    filter quotes by the author
    display the quotes


*/
import QuoteGetter from "./QuoteGetter.js";

const quotes = new QuoteGetter('#author', 'output');
quotes.init();
function showQuotes(){
    const author = document.querySelector('#author').value;
    const filteredQuotes = quotes.filterQuotes(author);
    quotes.displayQuotes(filteredQuotes);
}
document.querySelector('#submitButton', showQuotes)

console.log(quotes.quotes);
