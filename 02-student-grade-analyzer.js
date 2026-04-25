const students = []

function newStudent(name, grades){
    return students.push({'name': name, 'grades': grades})
};

newStudent('Marcos', [8,9,10])
newStudent('Juan', [1,7,9])
newStudent('Nicolas', [5,6,4])

const calculateGrade = new Map()

for(value of students){
   const studentAverage = value.grades.reduce((accumulator, currentValue)=>{return (accumulator + currentValue)}, 0)
   calculateGrade.set(value.name, (studentAverage / value.grades.length))
};

let totalSum = students.reduce((accumulator, currentValue)=>{return accumulator + currentValue.grades.reduce((a, b)=>{return a + b},0)},0)
let totalGrades = students.reduce((accumulator, currentValue) => {return accumulator + currentValue.grades.length}, 0)
let totalClassAverage = totalSum / totalGrades

let bestStudent;
let bestName;
let worstStudent;
let worstName;
for(const [name, grades] of calculateGrade){
    if(worstStudent === undefined || grades < worstStudent){
    worstStudent = grades
    worstName = name
    }
    if(bestStudent===undefined || grades > bestStudent){
        bestStudent = grades
        bestName = name
    }
}

console.log(calculateGrade)
console.log(totalClassAverage)
console.log(`The student with lowest average is: ${worstName} with ${worstStudent}`)
console.log(`The student with highest average is: ${bestName} with ${bestStudent}`)






