// ===============================
// EXERCISE 5: ENROLLMENT LIFECYCLE
// Using Discriminated Union (State Machine)
// ===============================


// -------------------------------
// 1. EACH STATE OF ENROLLMENT
// -------------------------------

// PENDING state
// This is when a student has applied but not approved yet
type PendingEnrollment = {
  state: "PENDING";        // this tells TypeScript: THIS is the PENDING version
  studentId: string;       // ID of student
  courseId: string;        // ID of course
};


// APPROVED state
// Student is approved but not started yet
type ApprovedEnrollment = {
  state: "APPROVED";       // discriminator (important field)
  studentId: string;
  courseId: string;
  approvedBy: string;      // teacher/admin who approved
};


// ACTIVE state
// Student is currently taking the course
type ActiveEnrollment = {
  state: "ACTIVE";
  studentId: string;
  courseId: string;
  startDate: string;       // when course started
};


// COMPLETED state
// Student finished the course
type CompletedEnrollment = {
  state: "COMPLETED";
  studentId: string;
  courseId: string;
  finalGrade: number;      // final score after completion
};


// DROPPED state
// Student left the course
type DroppedEnrollment = {
  state: "DROPPED";
  studentId: string;
  courseId: string;
  reason: string;          // why student dropped
};


// -------------------------------
// 2. UNION TYPE (THE IMPORTANT PART)
// -------------------------------

// This means:
// Enrollment can be ONLY ONE of the 5 states above
type Enrollment =
  | PendingEnrollment
  | ApprovedEnrollment
  | ActiveEnrollment
  | CompletedEnrollment
  | DroppedEnrollment;


// -------------------------------
// 3. FUNCTION THAT HANDLES ALL STATES SAFELY
// -------------------------------

// This function reads the state and returns a message
function getEnrollmentInfo(enrollment: Enrollment): string {

  // We check the "state" field (this is discriminated union magic)
  switch (enrollment.state) {

    case "PENDING":
      // TypeScript now KNOWS it's PendingEnrollment
      return `Pending approval for student ${enrollment.studentId}`;

    case "APPROVED":
      // TypeScript now knows approvedBy exists here
      return `Approved by ${enrollment.approvedBy}`;

    case "ACTIVE":
      return `Course started on ${enrollment.startDate}`;

    case "COMPLETED":
      return `Completed with grade ${enrollment.finalGrade}`;

    case "DROPPED":
      return `Dropped due to ${enrollment.reason}`;
  }
}


// -------------------------------
// 4. TEST DATA (EXAMPLES)
// -------------------------------

// Example 1: student is still waiting approval
const e1: Enrollment = {
  state: "PENDING",
  studentId: "S001",
  courseId: "C101",
};


// Example 2: student finished course
const e2: Enrollment = {
  state: "COMPLETED",
  studentId: "S002",
  courseId: "C102",
  finalGrade: 85,
};


// -------------------------------
// 5. PRINT RESULTS
// -------------------------------

console.log(getEnrollmentInfo(e1));  // shows pending message
console.log(getEnrollmentInfo(e2));  // shows completed message