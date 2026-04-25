const movies = []

function addMovie(title, rating, genre){
    return movies.push({title, rating, genre})
};

addMovie('Harry Potter', 0.7, 'Fantasy')
addMovie('Scary Movie', 0.2, 'Comedy')
addMovie('Scarface', 0.9, 'Drama')
addMovie('Scary Movie 3', 0.4, 'Comedy')

function filterGenre(genre){
    const filterArray = movies.filter((object)=>{return object.genre === genre})
    return filterArray
};

function calculateRating(){
    const filterArray = movies.reduce((accumulator, currentValue)=>{return accumulator + currentValue.rating},0)
    return filterArray / movies.length
};

function listMoviesByName(){
    return movies.map(movie => movie.title)
};

function highetsRatingMovie(){
    const filterArray = movies.reduce((max, movie)=>{return movie.rating > max.rating ? movie : max;})

    return filterArray
};

console.log(movies)
console.log(filterGenre('Fantasy'))
console.log(calculateRating())
console.log(listMoviesByName())
console.log(highetsRatingMovie())