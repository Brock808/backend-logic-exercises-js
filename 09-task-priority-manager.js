const tasks = []

function addTasks(title, priority){
    return tasks.push({title, priority})
};

addTasks('Wash the car', 'medium')
addTasks('Do exercice today', 'low')
addTasks('Go to the supermarket', 'high')

function filterTasks(tellMePriority){
   return tasks.filter((task)=>{
    return task.priority === tellMePriority})
};


function sortTasks(tellPriority){
    priorityOrder = {
        'high': 3,
        'medium': 2,
        'low': 1,
    }
    return tasks.sort((a, b)=>{
        return priorityOrder[b.priority] - priorityOrder[a.priority]
    })
};


let storeTasks = new Map()

for(const value of tasks){
    console.log(value.title)
    console.log(value.priority)
    storeTasks.set(value.title, value.priority)
};


console.log(filterTasks('low'))
console.log(sortTasks('high'))
console.log(storeTasks)
