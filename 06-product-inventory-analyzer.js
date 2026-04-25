const products = []

function addProduct(name, category, price, stock){
    return products.push({name, category, price, stock})
};

addProduct('New Balance','Shoes', 800 ,10)
addProduct('PS5','Electronic', 6000 ,3)
addProduct('Yeezy','Shoes', 1500 ,5)
addProduct('Bose','Electronic', 3000 ,1)

function filterCategory(insertCategory){
   return products.filter((object)=>{return object.category === insertCategory})
};

const mapForNames = new Map()
function filterByName(name){
   const arrayFilter = products.filter((object)=>{return object.name === name})
   return mapForNames.set(name, arrayFilter)
};

function calculateTotal(){
    return products.reduce((accumulator, currentValue)=>{return accumulator + currentValue.price}, 0 )
   
};

function findLowStock(){
    const filterStock = products.filter((object)=>{return object.stock <= 4})

    if(filterStock.length > 0){
        return filterStock
    } else{
        return 'You do not have products with low stock '
    }
};

console.log(filterCategory('Shoes'))
console.log(filterByName('New Balance'))
console.log(calculateTotal())
console.log(findLowStock())