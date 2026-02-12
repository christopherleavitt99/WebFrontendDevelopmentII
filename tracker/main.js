/*
when the enter button is clicked:
    get input out of description and amount and store in a variable
    add new values to a list of expenses
    calculate a running total
    clear out inputs
    output list of expenses


*/

import * as utils from './utils.mjs';
import  ExpenseTracker from './ExpenseTracker.mjs';

const expenses = new ExpenseTracker("Jan", "#output");


function addExpense(e) {
    const description = document.querySelector('#description');
    const amount = document.querySelector('#amount');
    expenses.addExpense({amount: amount.value, description: description.value});
}

document.querySelector("#submitButton").addEventListener('click', addExpense);
