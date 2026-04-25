let message = prompt('Write the names:')
let workWithMessage = message.replace(/[\s+]/g, ",")
let messageIntoArray = workWithMessage.split(",")

console.log(messageIntoArray)

function shuffleArray(array){
    let shuffle = array.sort(()=>{return Math.random() - 0.5})
    

    let teamSize = shuffle.length % 3 === 0 ? 3 : 2;

    let teams = []

    for (let i = 0; i < shuffle.length; i += teamSize){
        teams.push(shuffle.slice(i, i + teamSize))
    }
    console.log(teams)
};

shuffleArray(messageIntoArray)
