// ==========================
// Demo Data
// ==========================
let students = [
  {
    id: 1,
    name: "Rahul Sharma",
    course: "BCA 2nd Year",
    attendance: 88,
    performance: 84,
    math: 86,
    programming: 82,
    dbms: 79,
    english: 75,
  },
  {
    id: 2,
    name: "Priya Verma",
    course: "BTech CSE",
    attendance: 94,
    performance: 91,
    math: 90,
    programming: 95,
    dbms: 88,
    english: 82,
  },
  {
    id: 3,
    name: "Aditya Singh",
    course: "BCom 1st Year",
    attendance: 62,
    performance: 58,
    math: 55,
    programming: 60,
    dbms: 57,
    english: 59,
  },
  {
    id: 4,
    name: "Neha Joshi",
    course: "BA 3rd Year",
    attendance: 76,
    performance: 74,
    math: 72,
    programming: 70,
    dbms: 75,
    english: 78,
  },
  {
    id: 5,
    name: "Aman Mehta",
    course: "BBA",
    attendance: 85,
    performance: 81,
    math: 79,
    programming: 84,
    dbms: 80,
    english: 83,
  },
];

let selectedStudent = null;

// ==========================
// DOM
// ==========================
const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");
const navItems = document.querySelectorAll(".nav-item");
const contentSections = document.querySelectorAll(".content-section");
const pageTitle = document.getElementById("pageTitle");

const studentCardsContainer = document.getElementById("studentCards");
const dashboardStudentTableBody = document.querySelector(
  "#dashboardStudentTable tbody",
);
const studentsTableBody = document.querySelector("#studentsTable tbody");
const attendanceTableBody = document.querySelector("#attendanceTable tbody");

const totalStudentsEl = document.getElementById("totalStudents");
const avgPerformanceEl = document.getElementById("avgPerformance");
const riskStudentsEl = document.getElementById("riskStudents");
const topStudentsEl = document.getElementById("topStudents");

const topPerformersList = document.getElementById("topPerformersList");
const riskStudentsList = document.getElementById("riskStudentsList");
const overallReportBox = document.getElementById("overallReportBox");

const studentForm = document.getElementById("studentForm");
const clearStudentFormBtn = document.getElementById("clearStudentForm");

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

// Dashboard prediction elements
const predictedName = document.getElementById("predictedName");
const predictionScore = document.getElementById("predictionScore");
const predictionTag = document.getElementById("predictionTag");
const insightList = document.getElementById("insightList");

// Progress bars
const mathBar = document.getElementById("mathBar");
const programmingBar = document.getElementById("programmingBar");
const dbmsBar = document.getElementById("dbmsBar");
const englishBar = document.getElementById("englishBar");

const mathValue = document.getElementById("mathValue");
const programmingValue = document.getElementById("programmingValue");
const dbmsValue = document.getElementById("dbmsValue");
const englishValue = document.getElementById("englishValue");

// Prediction section
const predictionsSelectedName = document.getElementById(
  "predictionsSelectedName",
);
const predictionsSelectedCourse = document.getElementById(
  "predictionsSelectedCourse",
);
const predictionsCurrentScore = document.getElementById(
  "predictionsCurrentScore",
);
const predictionsPredictedScore = document.getElementById(
  "predictionsPredictedScore",
);
const predictionsRiskLevel = document.getElementById("predictionsRiskLevel");
const predictionRecommendation = document.getElementById(
  "predictionRecommendation",
);

// ==========================
// Helpers
// ==========================
function getRiskLevel(student) {
  if (student.performance < 60 || student.attendance < 70) return "High";
  if (student.performance < 75 || student.attendance < 80) return "Medium";
  if (student.performance >= 90 && student.attendance >= 90) return "Excellent";
  return "Low";
}

function getScoreClass(score) {
  if (score >= 90) return "excellent";
  if (score >= 75) return "good";
  if (score >= 60) return "medium";
  return "warning";
}

function getBadgeClass(risk) {
  if (risk === "Excellent") return "excellent";
  if (risk === "Low") return "low";
  if (risk === "Medium") return "medium";
  return "high";
}

function getPredictedScore(student) {
  let predicted = student.performance;

  if (student.attendance >= 90) predicted += 3;
  else if (student.attendance >= 80) predicted += 2;
  else if (student.attendance < 70) predicted -= 2;

  if (student.performance < 60) predicted += 2;
  else if (student.performance >= 85) predicted += 1;

  predicted = Math.max(0, Math.min(98, predicted));
  return predicted;
}

function getRecommendation(student, risk, predictedScore) {
  if (risk === "High") {
    return `${student.name} needs immediate academic support. Focus on attendance improvement, weekly doubt sessions, and subject revision plan. Predicted score can improve to ${predictedScore}% with structured mentoring.`;
  }
  if (risk === "Medium") {
    return `${student.name} is in the medium-risk zone. Regular practice, assignment tracking, and subject-specific support can push performance higher. Predicted score: ${predictedScore}%.`;
  }
  if (risk === "Excellent") {
    return `${student.name} is performing exceptionally well. Encourage advanced projects, leadership opportunities, and higher-level practice. Predicted score: ${predictedScore}%.`;
  }
  return `${student.name} is on a stable track. Continue consistent attendance and revision to maintain or improve the predicted score of ${predictedScore}%.`;
}

// ==========================
// Sidebar Toggle
// ==========================
menuBtn.addEventListener("click", () => {
  sidebar.classList.toggle("show");
});

// ==========================
// Sidebar Navigation
// ==========================
navItems.forEach((item) => {
  item.addEventListener("click", () => {
    navItems.forEach((nav) => nav.classList.remove("active"));
    item.classList.add("active");

    const sectionId = item.dataset.section;
    contentSections.forEach((section) =>
      section.classList.remove("active-section"),
    );

    const activeSection = document.getElementById(sectionId);
    if (activeSection) activeSection.classList.add("active-section");

    pageTitle.textContent = item.textContent.trim();

    if (window.innerWidth <= 992) {
      sidebar.classList.remove("show");
    }

    revealOnScroll();
  });
});

// ==========================
// Render Dashboard Cards
// ==========================
function renderStudentCards() {
  studentCardsContainer.innerHTML = "";

  students.forEach((student) => {
    const risk = getRiskLevel(student);
    const scoreClass = getScoreClass(student.performance);

    const card = document.createElement("div");
    card.className = "student-card";
    card.innerHTML = `
      <h4>${student.name}</h4>
      <p>Class/Course: ${student.course}</p>
      <span class="score ${scoreClass}">${student.performance}%</span>
      <small>Prediction: ${risk} Risk</small>
    `;

    card.addEventListener("click", () => {
      selectStudent(student.id);
      // dashboard section pe lao agar koi dusri section me ho
      openSection("dashboardSection", "Dashboard");
    });

    studentCardsContainer.appendChild(card);
  });
}

// ==========================
// Render Dashboard Table
// ==========================
function renderDashboardTable() {
  dashboardStudentTableBody.innerHTML = "";

  students.forEach((student) => {
    const risk = getRiskLevel(student);
    const badgeClass = getBadgeClass(risk);

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${student.name}</td>
      <td>${student.course}</td>
      <td>${student.attendance}%</td>
      <td>${student.performance}%</td>
      <td><span class="badge ${badgeClass}">${risk === "Excellent" ? "Excellent" : risk + " Risk"}</span></td>
    `;
    dashboardStudentTableBody.appendChild(row);
  });
}

// ==========================
// Render Students Table
// ==========================
function renderStudentsTable() {
  studentsTableBody.innerHTML = "";

  students.forEach((student) => {
    const risk = getRiskLevel(student);
    const badgeClass = getBadgeClass(risk);

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${student.name}</td>
      <td>${student.course}</td>
      <td>${student.attendance}%</td>
      <td>${student.performance}%</td>
      <td><span class="badge ${badgeClass}">${risk === "Excellent" ? "Excellent" : risk + " Risk"}</span></td>
      <td>
        <button class="secondary-btn view-btn" data-id="${student.id}">View</button>
        <button class="delete-btn" data-id="${student.id}">Delete</button>
      </td>
    `;
    studentsTableBody.appendChild(row);
  });

  // View buttons
  document.querySelectorAll(".view-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.id);
      selectStudent(id);
      openSection("predictionsSection", "Predictions");
    });
  });

  // Delete buttons
  document.querySelectorAll(".delete-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.id);
      deleteStudent(id);
    });
  });
}

// ==========================
// Render Attendance Table
// ==========================
function renderAttendanceTable() {
  attendanceTableBody.innerHTML = "";

  students.forEach((student) => {
    const status = student.attendance < 70 ? "Needs Attention" : "Good";
    const statusClass =
      student.attendance < 70 ? "low-attendance" : "good-attendance";

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${student.name}</td>
      <td>${student.course}</td>
      <td class="${statusClass}">${student.attendance}%</td>
      <td class="${statusClass}">${status}</td>
    `;
    attendanceTableBody.appendChild(row);
  });
}

// ==========================
// Render Reports
// ==========================
function renderReports() {
  topPerformersList.innerHTML = "";
  riskStudentsList.innerHTML = "";
  overallReportBox.innerHTML = "";

  const sortedTop = [...students]
    .sort((a, b) => b.performance - a.performance)
    .slice(0, 3);
  const riskList = students.filter((student) => {
    const risk = getRiskLevel(student);
    return risk === "High" || risk === "Medium";
  });

  sortedTop.forEach((student) => {
    const item = document.createElement("div");
    item.className = "report-item";
    item.innerHTML = `
      <h4>${student.name}</h4>
      <p>${student.course}</p>
      <p>Performance: ${student.performance}%</p>
    `;
    topPerformersList.appendChild(item);
  });

  if (riskList.length === 0) {
    riskStudentsList.innerHTML = `<div class="report-item"><h4>No at-risk students</h4><p>Great job! No student currently falls in the risk zone.</p></div>`;
  } else {
    riskList.forEach((student) => {
      const risk = getRiskLevel(student);
      const item = document.createElement("div");
      item.className = "report-item";
      item.innerHTML = `
        <h4>${student.name}</h4>
        <p>${student.course}</p>
        <p>Risk: ${risk}</p>
      `;
      riskStudentsList.appendChild(item);
    });
  }

  const total = students.length;
  const avgPerformance = total
    ? Math.round(students.reduce((sum, s) => sum + s.performance, 0) / total)
    : 0;
  const avgAttendance = total
    ? Math.round(students.reduce((sum, s) => sum + s.attendance, 0) / total)
    : 0;
  const highRiskCount = students.filter(
    (s) => getRiskLevel(s) === "High",
  ).length;

  overallReportBox.innerHTML = `
    <div class="report-box"><strong>Total Students:</strong> ${total}</div>
    <div class="report-box"><strong>Average Performance:</strong> ${avgPerformance}%</div>
    <div class="report-box"><strong>Average Attendance:</strong> ${avgAttendance}%</div>
    <div class="report-box"><strong>High Risk Students:</strong> ${highRiskCount}</div>
  `;
}

// ==========================
// Update Summary Cards
// ==========================
function updateSummaryCards() {
  const total = students.length;
  const avgPerformance = total
    ? Math.round(students.reduce((sum, s) => sum + s.performance, 0) / total)
    : 0;

  const riskCount = students.filter(
    (student) => getRiskLevel(student) === "High",
  ).length;
  const topCount = students.filter(
    (student) => student.performance >= 85,
  ).length;

  totalStudentsEl.textContent = total;
  avgPerformanceEl.textContent = avgPerformance + "%";
  riskStudentsEl.textContent = riskCount;
  topStudentsEl.textContent = topCount;
}

// ==========================
// Select Student
// ==========================
function selectStudent(studentId) {
  const student = students.find((s) => s.id === studentId);
  if (!student) return;

  selectedStudent = student;

  const risk = getRiskLevel(student);
  const predicted = getPredictedScore(student);
  const recommendation = getRecommendation(student, risk, predicted);

  // Dashboard prediction box
  predictedName.textContent = student.name;
  predictionScore.textContent = predicted + "%";
  predictionTag.textContent =
    risk === "Excellent" ? "Excellent Performer" : `${risk} Risk`;

  // Subject progress
  updateProgressBar(mathBar, mathValue, student.math);
  updateProgressBar(programmingBar, programmingValue, student.programming);
  updateProgressBar(dbmsBar, dbmsValue, student.dbms);
  updateProgressBar(englishBar, englishValue, student.english);

  // Insights
  insightList.innerHTML = `
    <div class="insight-item">
      <strong>Prediction for ${student.name}</strong>
      <p>${recommendation}</p>
    </div>
    <div class="insight-item">
      <strong>Attendance Insight</strong>
      <p>${
        student.attendance < 70
          ? "Attendance is below 70%. This is impacting overall performance."
          : "Attendance is in a healthy range and supports better outcomes."
      }</p>
    </div>
    <div class="insight-item">
      <strong>Performance Status</strong>
      <p>Current performance is ${student.performance}%. Risk category: ${risk}.</p>
    </div>
  `;

  // Predictions section update
  predictionsSelectedName.textContent = student.name;
  predictionsSelectedCourse.textContent = student.course;
  predictionsCurrentScore.textContent = student.performance + "%";
  predictionsPredictedScore.textContent = predicted + "%";
  predictionsRiskLevel.textContent =
    risk === "Excellent" ? "Excellent" : `${risk} Risk`;
  predictionRecommendation.textContent = recommendation;
}

function updateProgressBar(barEl, textEl, value) {
  barEl.style.width = value + "%";
  textEl.textContent = value + "%";
}

// ==========================
// Add Student
// ==========================
studentForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("studentName").value.trim();
  const course = document.getElementById("studentCourse").value.trim();
  const attendance = Number(document.getElementById("studentAttendance").value);
  const performance = Number(
    document.getElementById("studentPerformance").value,
  );
  const math = Number(document.getElementById("studentMath").value);
  const programming = Number(
    document.getElementById("studentProgramming").value,
  );
  const dbms = Number(document.getElementById("studentDbms").value);
  const english = Number(document.getElementById("studentEnglish").value);

  if (!name || !course) {
    alert("Please fill student name and course.");
    return;
  }

  const values = [attendance, performance, math, programming, dbms, english];
  const invalid = values.some((v) => isNaN(v) || v < 0 || v > 100);

  if (invalid) {
    alert("Please enter valid marks/attendance between 0 and 100.");
    return;
  }

  const newStudent = {
    id: Date.now(),
    name,
    course,
    attendance,
    performance,
    math,
    programming,
    dbms,
    english,
  };

  students.push(newStudent);
  studentForm.reset();
  renderAll();
  alert("Student added successfully!");
});

// ==========================
// Clear Form
// ==========================
clearStudentFormBtn.addEventListener("click", () => {
  studentForm.reset();
});

// ==========================
// Delete Student
// ==========================
function deleteStudent(id) {
  const student = students.find((s) => s.id === id);
  if (!student) return;

  const confirmDelete = confirm(`Delete ${student.name}?`);
  if (!confirmDelete) return;

  students = students.filter((s) => s.id !== id);

  if (selectedStudent && selectedStudent.id === id) {
    selectedStudent = null;
    resetPredictionArea();
  }

  renderAll();
}

// ==========================
// Reset Prediction Area
// ==========================
function resetPredictionArea() {
  predictedName.textContent = "Select Student";
  predictionScore.textContent = "--%";
  predictionTag.textContent = "Prediction Pending";

  updateProgressBar(mathBar, mathValue, 0);
  updateProgressBar(programmingBar, programmingValue, 0);
  updateProgressBar(dbmsBar, dbmsValue, 0);
  updateProgressBar(englishBar, englishValue, 0);

  insightList.innerHTML = `
    <div class="insight-item">
      <strong>Dashboard Insight</strong>
      <p>Select a student card to view personalized prediction and subject progress.</p>
    </div>
  `;

  predictionsSelectedName.textContent = "Select a Student";
  predictionsSelectedCourse.textContent = "Course will appear here";
  predictionsCurrentScore.textContent = "--%";
  predictionsPredictedScore.textContent = "--%";
  predictionsRiskLevel.textContent = "--";
  predictionRecommendation.textContent =
    "Select a student from Dashboard cards or Students table to see prediction details.";
}

// ==========================
// Search
// ==========================
function performSearch() {
  const query = searchInput.value.trim().toLowerCase();
  if (!query) return;

  const student = students.find(
    (s) =>
      s.name.toLowerCase().includes(query) ||
      s.course.toLowerCase().includes(query),
  );

  if (!student) {
    alert("No student found.");
    return;
  }

  selectStudent(student.id);
  openSection("predictionsSection", "Predictions");
}

searchBtn.addEventListener("click", performSearch);
searchInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    performSearch();
  }
});

// ==========================
// Open Section Helper
// ==========================
function openSection(sectionId, titleText) {
  contentSections.forEach((section) =>
    section.classList.remove("active-section"),
  );
  document.getElementById(sectionId).classList.add("active-section");

  navItems.forEach((item) => {
    item.classList.remove("active");
    if (item.dataset.section === sectionId) {
      item.classList.add("active");
    }
  });

  pageTitle.textContent = titleText;
  revealOnScroll();
}

// ==========================
// Render All
// ==========================
function renderAll() {
  updateSummaryCards();
  renderStudentCards();
  renderDashboardTable();
  renderStudentsTable();
  renderAttendanceTable();
  renderReports();

  // अगर selected student ab bhi list me hai to update karo
  if (selectedStudent) {
    const stillExists = students.find((s) => s.id === selectedStudent.id);
    if (stillExists) {
      selectStudent(stillExists.id);
    } else {
      resetPredictionArea();
    }
  }
}

// ==========================
// Reveal Animation
// ==========================
const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll() {
  const windowHeight = window.innerHeight;

  revealElements.forEach((el) => {
    const elementTop = el.getBoundingClientRect().top;
    const revealPoint = 100;

    if (elementTop < windowHeight - revealPoint) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

// ==========================
// Initial Load
// ==========================
renderAll();
resetPredictionArea();
if (students.length > 0) {
  selectStudent(students[0].id);
}
