// Create a Multi-dimensional Array with Nine Books/Movies
const shelf = [
  ['The Great Gatsby', '1984', 'To Kill a Mockingbird'],  // Shelf 1
  ['The Dark Knight', 'Inception', 'Interstellar'],        // Shelf 2
  ['The Hobbit', 'Harry Potter', 'The Lord of the Rings']   // Shelf 3
];

// Access and Log All the Elements Using Bracket Notation with Numbers

console.log(shelf[0][0]); // "The Great Gatsby"
console.log(shelf[0][1]); // "1984"
console.log(shelf[0][2]); // "To Kill a Mockingbird"
console.log(shelf[1][0]); // "The Dark Knight"
console.log(shelf[1][1]); // "Inception"
console.log(shelf[1][2]); // "Interstellar"
console.log(shelf[2][0]); // "The Hobbit"
console.log(shelf[2][1]); // "Harry Potter"
console.log(shelf[2][2]); // "The Lord of the Rings"

// Access and Log All the Elements Using Bracket Notation with Variables as Indices

let row = 0;
let item = 0;

console.log(shelf[row][item]); // "The Great Gatsby"

row = 1;
item = 1;

console.log(shelf[row][item]); // "Inception"

row = 2;
item = 2;

console.log(shelf[row][item]); // "The Lord of the Rings"

// Write a Loop to Print All Items on the Second Shelf

for (let i = 0; i < shelf[1].length; i++) {
  console.log(shelf[1][i]); // Prints each item on the second shelf
}


