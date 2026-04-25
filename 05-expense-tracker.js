const expenses = []

function addExpenses(description, amount, date){
    expenses.push({description, amount, date})  
};

addExpenses('Car', 8000, '22-04-26')
addExpenses('Supermarket', 2500, '20-04-26')
addExpenses('Clothes', 800, '10-03-26')

function filterByMonth(description, month){
    return expenses.filter((description)=>{return description.date.split("-")[1] === month})
}

function totalMontly(description, month){
    const monthToFilter = filterByMonth(description, month)

    return monthToFilter.reduce((accumulator, currentValue)=>{return accumulator + currentValue.amount}, 0)
}

function highestMonth(expenses, month){
    const monthToFilter = filterByMonth(expenses, month);

    return monthToFilter.reduce((max, exp)=>{return exp.amount > max.amount ? exp : max;},)
};

console.log(filterByMonth('expenses', '04'))
console.log(totalMontly(expenses, '04'))
console.log(highestMonth(expenses, "04"));