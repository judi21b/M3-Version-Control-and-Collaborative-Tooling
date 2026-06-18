// Quiz type
type Quiz = {
  kind: "quiz";
  title: string;
  score: number;
  maxScore: number;
};

// Lab Assignment type
type LabAssignment = {
  kind: "lab";
  title: string;
  score: number;
  maxScore: number;
  latePenalty: number;
};

// Union type
type AssessmentItem = Quiz | LabAssignment;
function calculateGrade(item: AssessmentItem): number {
  let base = (item.score / item.maxScore) * 100;

  if (item.kind === "lab") {
    base = base - item.latePenalty;
  }

  return base;
}

const quiz: Quiz = {
  kind: "quiz",
  title: "Midterm Quiz",
  score: 18,
  maxScore: 20,
};

const lab: LabAssignment = {
  kind: "lab",
  title: "Lab 1",
  score: 45,
  maxScore: 50,
  latePenalty: 5,
};

console.log(calculateGrade(quiz));
console.log(calculateGrade(lab));