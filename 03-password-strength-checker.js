let message = prompt('Insert a password:')

function checkPassword(checkMessage){
     
    
    let points = 0
     function countingPoints(count){
    points += 1
    };



    let checkLength = checkMessage.split("")
    let checkUpperCase = checkMessage.match(/[A-Z]/g)
    let checkLowerCase = checkMessage.match(/[a-z]/g)
    let checkNumbers = checkMessage.match(/[\d]/g)
    let checkSymbols = checkMessage.match(/[!@#$%^&*]/g)
    
    if(checkLength.length > 8){countingPoints()}
    if(checkUpperCase){countingPoints()}
    if(checkLowerCase){countingPoints()}
    if(checkNumbers){countingPoints()}
    if(checkSymbols){countingPoints()}


    let showResult = {}
    showResult.password = checkMessage
    if(points === 5){
        showResult.strength = 'Strong'
    }else if(points >= 3 && points <=4){
        showResult.strength = 'Medium'
    }else {
        showResult.strength = 'Weak'
    }

    console.log(showResult)

};

checkPassword(message)