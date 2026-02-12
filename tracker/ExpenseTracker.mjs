function outputList(list, outputElement){
    outputElement.innerHTML = list.map(expenseTemplate);
}

function expenseTemplate(expense){
    return '${expense.description} ${expense.amount}';
}

export default class ExpenseTracker {
    constructor(month, outputID) {
        this.list = [];
        this.month = month;
        this.outputElement = document.querySelector(outputID);
    }
    addExpense(expense){
        console.log(expense);
       // const total = calculateTotal(expense);
        this.list.push(expense);
        outputList(this.list, this.outputElement);
    }
}
