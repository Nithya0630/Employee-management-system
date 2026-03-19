
// STATE
let state = {
  employees: [],
  leaves: [],
  attendance: []
};

// NAVIGATION
function loadPage(page) {
  if (page === "dashboard") loadDashboard();
  if (page === "employees") loadEmployees();
  if (page === "leave") loadLeave();
  if (page === "attendance") loadAttendance();
  if (page === "policies") loadPolicies();
}

// DASHBOARD
function loadDashboard() {
  let total = state.employees.length;
  let pending = state.leaves.filter(l => l.status === "Pending").length;

  document.getElementById("mainContent").innerHTML = `
    <h2>Dashboard</h2>
    <div class="card">Total Employees: ${total}</div>
    <div class="card">Pending Leaves: ${pending}</div>

    <button onclick="loadEmployees()">Add Employee</button>
  `;
}

// EMPLOYEES
function loadEmployees() {
  document.getElementById("mainContent").innerHTML = `
    <h2>Employees</h2>

    <input id="name" placeholder="Name">
    <input id="role" placeholder="Role">
    <input id="dept" placeholder="Department">
    <input id="email" placeholder="Email">

    <button onclick="addEmployee()">Add</button>

    <table>
      <tr>
        <th>Name</th>
        <th>Role</th>
        <th>Dept</th>
        <th>Email</th>
      </tr>

      ${state.employees.map(emp => `
        <tr>
          <td>${emp.name}</td>
          <td>${emp.role}</td>
          <td>${emp.dept}</td>
          <td>${emp.email}</td>
        </tr>
      `).join("")}
    </table>
  `;
}

// ADD EMPLOYEE
function addEmployee() {
  let name = document.getElementById("name").value;
  let role = document.getElementById("role").value;
  let dept = document.getElementById("dept").value;
  let email = document.getElementById("email").value;

  if (!name || !role) {
    alert("Fill all fields");
    return;
  }

  state.employees.push({
    id: Date.now(),
    name,
    role,
    dept,
    email
  });

  loadEmployees();
}

// LEAVE
function loadLeave() {
  document.getElementById("mainContent").innerHTML = `
    <h2>Leave Management</h2>

    <select id="empId">
      <option value="">Select Employee</option>
      ${state.employees.map(emp => `
        <option value="${emp.id}">${emp.name}</option>
      `).join("")}
    </select>

    <select id="type">
      <option>Sick</option>
      <option>Casual</option>
      <option>Earned</option>
    </select>

    <input type="date" id="start">
    <input type="date" id="end">

    <button onclick="addLeave()">Apply Leave</button>

    <table>
      <tr>
        <th>Employee</th>
        <th>Type</th>
        <th>Start</th>
        <th>End</th>
        <th>Status</th>
      </tr>

      ${state.leaves.map(l => {
        let emp = state.employees.find(e => e.id == l.empId);
        return `
          <tr>
            <td>${emp ? emp.name : ""}</td>
            <td>${l.type}</td>
            <td>${l.start}</td>
            <td>${l.end}</td>
            <td>${l.status}</td>
          </tr>
        `;
      }).join("")}
    </table>
  `;
}

// ADD LEAVE
function addLeave() {
  let empId = document.getElementById("empId").value;
  let type = document.getElementById("type").value;
  let start = document.getElementById("start").value;
  let end = document.getElementById("end").value;

  if (!empId) {
    alert("Please select employee");
    return;
  }

  if (!start || !end) {
    alert("Please select dates");
    return;
  }

  state.leaves.push({
    empId,
    type,
    start,
    end,
    status: "Pending"
  });

  loadLeave();
}

// ATTENDANCE
function loadAttendance() {
  document.getElementById("mainContent").innerHTML = `
    <h2>Attendance</h2>

    <select id="attEmpId">
      <option value="">Select Employee</option>
      ${state.employees.map(emp => `
        <option value="${emp.id}">${emp.name}</option>
      `).join("")}
    </select>

    <h3 id="clock"></h3>

    <button onclick="checkIn()">Check-In</button>
    <button onclick="checkOut()">Check-Out</button>

    <table>
      <tr>
        <th>Employee</th>
        <th>Date</th>
        <th>Check-In</th>
        <th>Check-Out</th>
      </tr>

      ${state.attendance.map(a => {
        let emp = state.employees.find(e => e.id == a.empId);
        return `
          <tr>
            <td>${emp ? emp.name : ""}</td>
            <td>${a.date}</td>
            <td>${a.in}</td>
            <td>${a.out}</td>
          </tr>
        `;
      }).join("")}
    </table>
  `;

  // LIVE CLOCK
  setInterval(() => {
    document.getElementById("clock").innerText =
      new Date().toLocaleTimeString();
  }, 1000);
}

// CHECK-IN
function checkIn() {
  let empId = document.getElementById("attEmpId").value;

  if (!empId) {
    alert("Please select employee");
    return;
  }

  state.attendance.push({
    empId,
    date: new Date().toLocaleDateString(),
    in: new Date().toLocaleTimeString(),
    out: ""
  });

  loadAttendance();
}

// CHECK-OUT
function checkOut() {
  let empId = document.getElementById("attEmpId").value;

  if (!empId) {
    alert("Please select employee");
    return;
  }

  let last = state.attendance
    .reverse()
    .find(a => a.empId == empId && !a.out);

  if (last) {
    last.out = new Date().toLocaleTimeString();
  } else {
    alert("No check-in found");
  }

  loadAttendance();
}

// POLICIES
function loadPolicies() {
  document.getElementById("mainContent").innerHTML = `
    <h2>Company Policies</h2>
    <ul>
      <li>📌 Remote Work Policy</li>
      <li>📌 Leave Policy</li>
      <li>📌 Code of Conduct</li>
    </ul>
  `;
}

// DEFAULT LOAD
window.onload = () => loadDashboard();