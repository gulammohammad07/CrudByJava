// Select all important elements
const form = document.getElementById("student-form");
const studentList = document.getElementById("student-list");

const firstName = document.getElementById("first-name");
const middleName = document.getElementById("middle-name");
const lastName = document.getElementById("last-name");
const studentId = document.getElementById("student-id");
const studentAge = document.getElementById("student-age");
const studentContact = document.getElementById("student-contact");
const studentAddress = document.getElementById("student-address");

let students = JSON.parse(localStorage.getItem("students")) || [];
let editIndex = null;

// Display saved students on load
displayStudents();

// Form submit (Add or Update)
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const student = {
    firstName: firstName.value.trim(),
    middleName: middleName.value.trim(),
    lastName: lastName.value.trim(),
    id: studentId.value.trim(),
    age: studentAge.value.trim(),
    contact: studentContact.value.trim(),
    address: studentAddress.value.trim(),
  };

  if (editIndex === null) {
    // Add new student
    students.push(student);
  } else {
    // Update existing
    students[editIndex] = student;
    editIndex = null;
    form.querySelector("button").textContent = "Add Details";
  }

  saveAndRender();
  form.reset();
});

// Display all students
function displayStudents() {
  studentList.innerHTML = "";
  students.forEach((s, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <div>
        <strong>${s.firstName} ${s.middleName} ${s.lastName}</strong> <br>
        ID: ${s.id} | Age: ${s.age} | Contact: ${s.contact} <br>
        Address: ${s.address}
      </div>
      <div>
        <button class="edit-btn">Edit</button>
        <button class="dlt-btn">Delete</button>
      </div>
    `;

    // Edit button
    li.querySelector(".edit-btn").addEventListener("click", () => editStudent(index));

    // Delete button
    li.querySelector(".dlt-btn").addEventListener("click", () => deleteStudent(index));

    studentList.appendChild(li);
  });
}

// Edit student
function editStudent(index) {
  const s = students[index];
  firstName.value = s.firstName;
  middleName.value = s.middleName;
  lastName.value = s.lastName;
  studentId.value = s.id;
  studentAge.value = s.age;
  studentContact.value = s.contact;
  studentAddress.value = s.address;

  editIndex = index;
  form.querySelector("button").textContent = "Update Details";
}

// Delete student
function deleteStudent(index) {
  if (confirm("Are you sure you want to delete this student?")) {
    students.splice(index, 1);
    saveAndRender();
  }
}

// Save to localStorage + Re-render
function saveAndRender() {
  localStorage.setItem("students", JSON.stringify(students));
  displayStudents();
}
