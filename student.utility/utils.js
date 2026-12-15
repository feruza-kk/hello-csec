
const students = [
  { name: "Hana", score: 90, track: "Frontend" },
  { name: "Dawit", score: 72, track: "Backend" },
  { name: "Sara", score: 85, track: "Frontend" },
  { name: "Samuel", score: 58, track: "Backend" }
];


const calculateGrade = (score) => {
  if (score >= 90) {
    return "A";
  } else if (score >= 80) {
    return "B";
  } else if (score >= 70) {
    return "C";
  } else {
    return "F";
  }
};


const filterStudents = (students, minScore) => {
  return students.filter(student => student.score >= minScore);
};


const averageScore = (students) => {
  if (students.length === 0) {
    return 0;
  }

  const scores = students.map(student => student.score);
  const total = scores.reduce((sum, score) => sum + score, 0);

  return Number((total / students.length).toFixed(2));
};


const searchByName = (students, query) => {
  return students.filter(student =>
    student.name.toLowerCase().includes(query.toLowerCase())
  );
};


const getSummary = (students) => {
  if (students.length === 0) {
    return {
      total: 0,
      average: 0,
      highest: 0,
      lowest: 0
    };
  }

  const scores = students.map(student => student.score);

  return {
    total: students.length,
    average: averageScore(students),
    highest: Math.max(...scores),
    lowest: Math.min(...scores)
  };
};


console.log("Student Grade:");
console.log(calculateGrade(85));

console.log("Students with score 80 and above:");
console.log(filterStudents(students, 80));

console.log("Average Score:");
console.log(averageScore(students));

console.log("Search Student:");
console.log(searchByName(students, "sam"));

console.log("Student Summary:");
console.log(getSummary(students));
