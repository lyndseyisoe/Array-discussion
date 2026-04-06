 //Types of Array Looping

  // For Loop

  

let students = [
  { name: "Jane", marks: 80 },
  { name: "Ciara", marks: 77 },
  { name: "Smith", marks: 88 },
  { name: "Thomas", marks: 95 },
  { name: "Shelby", marks: 68 }
];

function getGrade(marks) {
  if (marks < 60) return "F";
  else if (marks < 70) return "D";
  else if (marks < 80) return "C";
  else if (marks < 90) return "B";
  else return "A";
}

let sum = 0;

for (let i = 0; i < students.length; i++) {
  let grade = getGrade(students[i].marks);

  console.log(students[i].name + ": " + students[i].marks + " → Grade: " + grade);

  sum += students[i].marks; // inside loop
}

let average = sum / students.length;
let overallGrade = getGrade(average);

console.log("Class average: " + average);
console.log("Overall Grade: " + overallGrade);





