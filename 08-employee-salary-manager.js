const employees = []

function newEmployee(name, role, salary){
    employees.push({name, role, salary})
};

newEmployee('Marcos', 'Manager', 5000)
newEmployee('Lucas', 'Shift Leader', 3850)
newEmployee('Martino', 'Operator', 3000)

function filterByRole(role){
    return employees.filter((object)=>{return object.role === role})
}

function increaseSalary(porcentage){
    return employees.map((salary)=>{return ((salary.salary * porcentage) / 100) + salary.salary})
    
};

function totalPayroll(name){
    return employees.reduce((accumulator, currentValue)=>{return accumulator + currentValue.salary}, 0)
    
};

function highestSalary(){
    return employees.reduce((startSalary, nowSalary)=>{return nowSalary.salary > startSalary.salary ? nowSalary : startSalary})
}

console.log(filterByRole('Manager'))
console.log(increaseSalary(5))
console.log(totalPayroll())
console.log(highestSalary())