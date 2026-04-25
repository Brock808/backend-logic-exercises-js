const products = []

function addProduct(name, price){
    products.push({name, price})
};

addProduct('MacBook', 1100)
addProduct('PS5', 300)
addProduct('SmartWatch', 500)

const pricesUp400 = products.filter((Object)=>{return Object.price > 400})

const applyDiscount = products.map((Object)=>{return {name: Object.name, price: Object.price * 0.8}})

const totalCost = products.reduce((accumulator, currentValue)=>{return accumulator + currentValue.price}, 0)

addProduct('SmartWatch', 500)
 
const avoidDuplicated = new Map()

for(const value of products){
    avoidDuplicated.set(value.name, value.price)
};

console.log(pricesUp400)
console.log(applyDiscount)
console.log(totalCost)
console.log(avoidDuplicated)
