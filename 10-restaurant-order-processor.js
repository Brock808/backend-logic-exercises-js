const arrayOfOrders = []

let order1 = {
    table: 1,
    items: [{
        name: 'Beef',
        price: 500
    }],
    paid: 'unpaid'
}

let order2 = {
    table: 2,
    items: [{
        name: 'pizza',
        price: 250
    }],
    paid: 'paid'
}



function newOrder(order){
    arrayOfOrders.push(order)
};

newOrder(order1)
newOrder(order2)

function costPerTable(table){
    const order = arrayOfOrders.reduce((acc, order) => {
        return order.table === table ? order : acc;
    }, null);

    if (order === null) return "Table not found";

    return order.items.reduce((sum, item) => sum + item.price, 0);
}

function unpaidOrders(paid){
    return arrayOfOrders.filter((object)=>{return object.paid === paid})
}

function listItems(){
    return arrayOfOrders.reduce((acc, order) => {
        return acc.concat(order.items.map(item => item.name));
    }, []);
}

function totalRevenue(){
    return arrayOfOrders.reduce((acc, order) => {
        const orderTotal = order.items.reduce((sum, item) => sum + item.price, 0);
        return acc + orderTotal;
    }, 0);
}


console.log(arrayOfOrders)
console.log(costPerTable(1))
console.log(unpaidOrders('unpaid'))
console.log(listItems())
console.log(totalRevenue())