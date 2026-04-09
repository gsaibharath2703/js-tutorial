// Lesson 32: Mini Project Thinking In JavaScript
// Goal: Combine many JavaScript ideas to solve a realistic small problem.
// Slide coverage: practical confidence end state for the course.

const participants = [
  { name: "Asha", score: 8, submitted: true },
  { name: "Ravi", score: 5, submitted: false },
  { name: "Meera", score: 9, submitted: true },
  { name: "Kunal", score: 6, submitted: true },
];

function getQualifiedParticipants(list) {
  return list.filter((participant) => participant.submitted && participant.score >= 6);
}

function printSummary(list) {
  list.forEach((person) => {
    console.log(`${person.name} scored ${person.score}`);
  });
}

const qualified = getQualifiedParticipants(participants);
printSummary(qualified);
// Expected output:
// Asha scored 8
// Meera scored 9
// Kunal scored 6

// Common mistake:
// Trying to solve the whole mini project in one big block makes code harder to debug.

// Practice:
// 1. Add one more participant.
// 2. Change the qualification rule to score >= 8.
// 3. Print the total number of qualified participants.

// Learn more on W3Schools:
// W3Schools JavaScript Tutorial: https://www.w3schools.com/js/
