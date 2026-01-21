// ---------- CONFIG ----------
const API_URL = "https://8pwy6ra2li.execute-api.eu-north-1.amazonaws.com/prod"; // ✅ Replace with your actual API Gateway URL

// ---------- SIGNUP (with role) ----------
async function signUp() {
  const email = document.getElementById("signup-email").value.trim();
  const password = document.getElementById("signup-password").value.trim();
  const role = document.querySelector('input[name="role"]:checked').value;

  if (!email || !password) {
    alert("⚠️ Please fill all fields");
    return;
  }

  try {
    const res = await fetch(`${API_URL}/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, role }),
    });

    const data = await res.json();

    if (res.ok) {
      alert(`✅ Signup successful as ${role}! Please login.`);
      window.location.href =
        role === "student" ? "student-login.html" : "faculty-login.html";
    } else {
      alert("❌ Error: " + (data.error || "Signup failed"));
    }
  } catch (e) {
    console.error(e);
    alert("🌐 Network error, try again later.");
  }
}

// ---------- LOGIN ----------
async function studentlogin() {
  const emailInput = document.getElementById("login-email");
  const passwordInput = document.getElementById("login-password");

  const email = emailInput ? emailInput.value.trim() : "";
  const password = passwordInput ? passwordInput.value.trim() : "";

  if (!email || !password) {
    alert("⚠️ Please enter both email and password");
    return;
  }

  try {
    const res = await fetch(`${API_URL}/student-login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (res.ok) {
      localStorage.setItem("userEmail", email);
      localStorage.setItem("userRole", "student");

      alert("✅ Login successful!");
      window.location.href = "student-dashboard.html";
    } else {
      alert("❌ Login failed: " + (data.error || "Invalid credentials"));
    }
  } catch (error) {
    console.error("Login error:", error);
    alert("🌐 Network or server error. Please try again later.");
  }
}

async function facultylogin() {
  const email = document.getElementById("faculty-email")?.value.trim();
  const password = document.getElementById("faculty-password")?.value.trim();

  if (!email || !password) {
    alert("⚠️ Please enter both email and password");
    return;
  }

  try {
    const res = await fetch(`${API_URL}/faculty-login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (res.ok) {
      alert("✅ Login successful!");
      localStorage.setItem("userEmail", email);
      localStorage.setItem("userRole", "faculty");
      window.location.href = "faculty-dashboard.html";
    } else {
      alert("❌ Login failed: " + (data.error || "Invalid credentials"));
    }
  } catch (e) {
    console.error(e);
    alert("🌐 Network error, please try again later.");
  }
}

// ---------- LOGOUT ----------
function logout() {
  localStorage.removeItem("userEmail");
  localStorage.removeItem("userRole");
  window.location.href = "home.html";
}

// ---------- STUDENT: LOAD COURSES ----------
let coursesCache = [];

async function loadAllCourses() {
  try {
    const res = await fetch(`${API_URL}/courses`);
    const data = await res.json();
    coursesCache = data.courses || [];
    renderCourseList();
  } catch (e) {
    console.error(e);
    alert("❌ Unable to load courses");
  }
}

function renderCourseList() {
  const search = (document.getElementById("course-search")?.value || "").toLowerCase();
  const ul = document.getElementById("course-list");
  if (!ul) return;
  ul.innerHTML = "";

  const filtered = coursesCache.filter(
    (c) => c.name.toLowerCase().includes(search) || c.courseId.toLowerCase().includes(search)
  );

  if (filtered.length === 0) {
    ul.innerHTML = "<li>No courses found</li>";
    return;
  }

  filtered.forEach((c) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <strong>${c.name}</strong> (${c.courseId}) <br> ${c.description || ""}
      <div>
        <button onclick="enroll('${c.courseId}')">Enroll</button>
        <button onclick="deleteEnrollment('${c.courseId}')">Unenroll</button>
      </div>`;
    ul.appendChild(li);
  });
}

// ---------- STUDENT: ENROLL ----------
async function enroll(courseId) {
  const email = localStorage.getItem("userEmail");
  if (!email) {
    alert("⚠️ Please login first");
    window.location.href = "student-login.html";
    return;
  }

  try {
    const res = await fetch(`${API_URL}/enroll`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, courseId }),
    });

    const data = await res.json();
    if (res.ok) {
      alert("✅ " + data.message);
      viewMyCourses();
    } else alert("❌ " + (data.error || "Enrollment failed"));
  } catch (e) {
    console.error(e);
    alert("🌐 Network error");
  }
}

// ---------- STUDENT: UNENROLL ----------
async function deleteEnrollment(courseId) {
  const email = localStorage.getItem("userEmail");
  if (!email) return alert("Login first");

  if (!confirm("Are you sure you want to unenroll?")) return;

  try {
    const res = await fetch(`${API_URL}/unenroll`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, courseId }),
    });

    const data = await res.json();
    if (res.ok) {
      alert("🗑️ Unenrolled successfully");
      viewMyCourses();
    } else alert(data.error || "Unenroll failed");
  } catch (e) {
    console.error(e);
  }
}

// ---------- STUDENT: VIEW MY COURSES ----------
async function viewMyCourses() {
  const email = localStorage.getItem("userEmail");
  if (!email) {
    alert("Login first");
    window.location.href = "student-login.html";
    return;
  }

  try {
    const res = await fetch(`${API_URL}/mycourses?email=${encodeURIComponent(email)}`);
    const data = await res.json();
    const ul = document.getElementById("my-courses");
    ul.innerHTML = "";

    if (!data.courses || data.courses.length === 0) {
      ul.innerHTML = "<li>No courses enrolled yet</li>";
    } else {
      data.courses.forEach((c) => {
        const li = document.createElement("li");
        li.textContent = `${c.name} (${c.courseId})`;
        ul.appendChild(li);
      });
    }
  } catch (e) {
    console.error(e);
  }
}

// ---------- FACULTY: ADD / UPDATE COURSE ----------
async function addOrUpdateCourse() {
  const courseId = document.getElementById("course-id").value.trim();
  const name = document.getElementById("course-name").value.trim();
  const desc = document.getElementById("course-desc").value.trim();
  const facultyEmail = localStorage.getItem("userEmail");

  if (!courseId || !name) {
    alert("Enter Course ID and Name");
    return;
  }

  try {
    const res = await fetch(`${API_URL}/addcourse`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ courseId, name, description: desc, facultyEmail }),
    });

    const data = await res.json();
    if (res.ok) {
      alert("✅ Course added/updated");
      loadFacultyCourses();
    } else alert("❌ " + (data.error || "Failed"));
  } catch (e) {
    console.error(e);
  }
}

// ---------- FACULTY: LOAD FACULTY COURSES ----------
async function loadFacultyCourses() {
  const email = localStorage.getItem("userEmail");
  const ul = document.getElementById("faculty-courses");
  if (!ul) return;

  try {
    const res = await fetch(`${API_URL}/coursesbyfaculty?facultyEmail=${encodeURIComponent(email)}`);
    const data = await res.json();
    ul.innerHTML = "";

    (data.courses || []).forEach((c) => {
      const li = document.createElement("li");
      li.innerHTML = `
        <strong>${c.name}</strong> (${c.courseId})
        <button onclick="viewCourseStudents('${c.courseId}')">View Students</button>`;
      ul.appendChild(li);
    });
  } catch (e) {
    console.error(e);
  }
}

// ---------- FACULTY: VIEW COURSE STUDENTS ----------
async function viewCourseStudents(courseId) {
  try {
    const res = await fetch(`${API_URL}/coursestudents?courseId=${encodeURIComponent(courseId)}`);
    const data = await res.json();

    const ul = document.getElementById("course-students");
    ul.innerHTML = "";
    (data.students || []).forEach((s) => {
      const li = document.createElement("li");
      li.textContent = s;
      ul.appendChild(li);
    });
  } catch (e) {
    console.error(e);
  }
}
// --- Admin Login Script ---
const ADMIN_EMAIL = "rajamurugesan546@gmail.com";  // set your admin email
const ADMIN_PASSWORD = "Raja*#143";            // set your admin password

function adminLogin() {
  const email = document.getElementById("admin-email")?.value.trim();
  const password = document.getElementById("admin-password")?.value.trim();

  if (!email || !password) {
    alert("⚠️ Please enter both email and password.");
    return;
  }

  // Hardcoded validation
  if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    localStorage.setItem("userRole", "admin");
    localStorage.setItem("userEmail", email);
    alert("✅ Admin login successful!");
    window.location.href = "admin-dashboard.html"; // redirect after login
  } else {
    alert("❌ Invalid admin credentials!");
  }
}

// ---------- ADMIN: LOAD FACULTY + COURSES ----------
async function loadAdminData() {
  try {
    const [facRes, courseRes] = await Promise.all([
      fetch(`${API_URL}/listfaculty`),
      fetch(`${API_URL}/courses`),
    ]);

    const fac = await facRes.json();
    const courses = await courseRes.json();

    const fl = document.getElementById("faculty-list");
    const cl = document.getElementById("admin-courses");
    fl.innerHTML = "";
    cl.innerHTML = "";

    (fac.faculty || []).forEach((f) => {
      const li = document.createElement("li");
      li.textContent = f;
      fl.appendChild(li);
    });

    (courses.courses || []).forEach((c) => {
      const li = document.createElement("li");
      li.textContent = `${c.name} (${c.courseId}) — ${c.facultyEmail}`;
      cl.appendChild(li);
    });
  } catch (e) {
    console.error(e);
  }
}

// ---------- ADMIN: BLOCK USER ----------
async function blockUser() {
  const email = document.getElementById("block-email").value.trim();
  const role = document.getElementById("block-role").value;

  if (!email) {
    alert("Enter user email");
    return;
  }

  try {
    const res = await fetch(`${API_URL}/blockuser`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, blockedRole: role }),
    });

    const data = await res.json();
    if (res.ok) alert("✅ User block toggled");
    else alert("❌ " + (data.error || "Failed"));
  } catch (e) {
    console.error(e);
  }
}
