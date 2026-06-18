// ==========================================
// EXERCISE 4: ASSESSMENT TYPES
// (Discriminated Unions)
// ==========================================


// ------------------------------------------
// QUIZ TYPE
// ------------------------------------------

// A quiz has:
// - kind
// - title
// - score
// - maxScore

type Quiz = {
  kind: "quiz"; // discriminant field
  title: string;
  score: number;
  maxScore: number;
};


// ------------------------------------------
// LAB ASSIGNMENT TYPE
// ------------------------------------------

// A lab has all quiz properties PLUS
// a late penalty.

type LabAssignment = {
  kind: "lab"; // discriminant field
  title: string;
  score: number;
  maxScore: number;
  latePenalty: number;
};


// ------------------------------------------
// UNION TYPE
// ------------------------------------------

// AssessmentItem can be:
// - Quiz
// OR
// - LabAssignment

type AssessmentItem = Quiz | LabAssignment;


// ------------------------------------------
// CALCULATE GRADE FUNCTION
// ------------------------------------------

// This function accepts ANY AssessmentItem.
// TypeScript will automatically determine
// whether it is a Quiz or LabAssignment.

function calculateGrade(item: AssessmentItem): number {

  // Calculate percentage grade
  let grade = (item.score / item.maxScore) * 100;

  // If it is a lab,
  // subtract late penalty.
  if (item.kind === "lab") {

    // TypeScript now knows:
    // item is LabAssignment

    grade = grade - item.latePenalty;
  }

  return grade;
}


// ------------------------------------------
// CREATE QUIZ OBJECT
// ------------------------------------------

const quiz: Quiz = {
  kind: "quiz",
  title: "Midterm Quiz",
  score: 18,
  maxScore: 20
};


// ------------------------------------------
// CREATE LAB OBJECT
// ------------------------------------------

const lab: LabAssignment = {
  kind: "lab",
  title: "Lab 1",
  score: 45,
  maxScore: 50,
  latePenalty: 5
};


// ------------------------------------------
// DISPLAY RESULTS
// ------------------------------------------

console.log("Quiz Grade:", calculateGrade(quiz));

console.log("Lab Grade:", calculateGrade(lab));


// ------------------------------------------
// WHAT SHOULD HAPPEN?
// ------------------------------------------

// Quiz:
// (18 / 20) * 100
// = 90

// Lab:
// (45 / 50) * 100
// = 90
// minus 5 late penalty
// = 85