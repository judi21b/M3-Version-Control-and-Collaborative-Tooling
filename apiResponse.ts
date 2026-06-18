// ==========================================
// EXERCISE 6: GENERICS (Reusable API Response)
// ==========================================

// -------------------------------
// 1. First, we define sample data types
// -------------------------------

// Example Student type (like from API)
type Student = {
  id: string;
  name: string;
  gpa: number;
};

// Example Course type (like from API)
type Course = {
  id: string;
  title: string;
  credits: number;
};


// -------------------------------
// 2. WITHOUT GENERICS (repetition problem)
// -------------------------------

// This response is ONLY for Student data
type StudentResponse =
  | { status: "loading" }
  | { status: "success"; data: Student; fetchedAt: string }
  | { status: "error"; message: string; statusCode: number };

// This response is ONLY for Course data
type CourseListResponse =
  | { status: "loading" }
  | { status: "success"; data: Course[]; fetchedAt: string }
  | { status: "error"; message: string; statusCode: number };


// ❌ Problem:
// Both types are almost identical
// Only "data" type changes
// This violates DRY (Don't Repeat Yourself)


// -------------------------------
// 3. WITH GENERICS (clean reusable solution)
// -------------------------------

// Generic API response wrapper
// T = placeholder for ANY data type
type ApiResponse<T> =
  | { status: "loading" }
  | { status: "success"; data: T; fetchedAt: string }
  | { status: "error"; message: string; statusCode: number };


// -------------------------------
// 4. USING THE GENERIC
// -------------------------------

// Now we reuse ONE type for everything

// Student API response using generic
const studentResponse: ApiResponse<Student> = {
  status: "success",
  data: {
    id: "S001",
    name: "Abebe",
    gpa: 3.8,
  },
  fetchedAt: new Date().toISOString(),
};


// Course API response using generic
const courseResponse: ApiResponse<Course[]> = {
  status: "success",
  data: [
    {
      id: "C101",
      title: "TypeScript Basics",
      credits: 3,
    },
    {
      id: "C102",
      title: "Git & GitHub",
      credits: 2,
    },
  ],
  fetchedAt: new Date().toISOString(),
};


// -------------------------------
// 5. FUNCTION TO HANDLE RESPONSE SAFELY
// -------------------------------

// This function works for ANY ApiResponse<T>
function handleResponse<T>(response: ApiResponse<T>) {

  // Check if loading
  if (response.status === "loading") {
    console.log("Loading data...");
  }

  // Check success case
  else if (response.status === "success") {
    console.log("Data received:", response.data);
  }

  // Check error case
  else {
    console.log("Error:", response.message);
  }
}


// -------------------------------
// 6. TESTING THE FUNCTION
// -------------------------------

handleResponse(studentResponse);
handleResponse(courseResponse);