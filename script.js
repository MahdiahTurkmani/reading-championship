console.log("Welcome to the Reading Championship!");


// Step 1: Competitors Data

const competitors = [

  {

    name: "Fatima",

    books: ["Atomic Habits", "Deep Work"],

    totalPages: [320, 280],

    pagesRead: [300, 250]

  },

  {

    name: "Pari",

    books: ["Rich Dad Poor Dad", "Clean Code"],

    totalPages: [200, 400],

    pagesRead: [200, 380]

  },

  {

    name: "Sara",

    books: ["Start With Why", "Think Fast"],

    totalPages: [250, 300],

    pagesRead: [200, 150]

  },

  {

    name: "Zari",

    books: ["The Alchemist", "Zero to One"],

    totalPages: [180, 220],

    pagesRead: [180, 120]

  }

];

// Step 2: Functions
// 1. Progress of one book

function calculateProgress(read, total) {

  return (read / total) * 100;

}

// 2. Total pages read

function calculateTotalPagesRead(pagesArray) {

  let total = 0;

  for (let page of pagesArray) {

    total += page;

  }

  return total;

}

// 3. Average completion rate

function calculateCompletionRate(readArr, totalArr) {

  let sum = 0;

  for (let i = 0; i < readArr.length; i++) {

    sum += calculateProgress(readArr[i], totalArr[i]);

  }

  return sum / readArr.length;

}

// 4. Award points

function awardPoints(totalPages, completionRate) {

  return Math.round(totalPages + completionRate * 2);

}


// Step 3: Loop Through Competitors
let scores = [];

for (let person of competitors) {

  let totalRead = calculateTotalPagesRead(person.pagesRead);

  let completion = calculateCompletionRate(person.pagesRead, person.totalPages);

  let score = awardPoints(totalRead, completion);

  scores.push(score);

  // Assign title

  let title = "";

  if (totalRead >= 400) {

    title = "Reading Star ";

  } else if (totalRead >= 250) {

    title = "Dedicated Reader ";

  } else {

    title = "Rising Reader ";

  }

  console.log("----------------------");

  console.log(`${person.name}`);

  console.log(` Total Pages Read: ${totalRead}`);

  console.log(` Completion Rate: ${completion.toFixed(1)}%`);

  console.log(` Score: ${score}`);

  console.log(`Title: ${title}`);

}

// Step 4: Find Champion


let maxScore = Math.max(...scores);

let winnerIndex = scores.indexOf(maxScore);

let champion = competitors[winnerIndex].name;
console.log("************************************************");

console.log(` Champion: ${champion} with ${maxScore} points!`);
console.log("************************************************");