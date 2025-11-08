let students = [];
let editIndex = -1;

document.getElementById("studentForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const age = document.getElementById("age").value.trim();
  const grade = document.getElementById("grade").value.trim();

  const student = { name, age, grade };

  if (editIndex === -1) {
    // Add new student
    students.push(student);
  } else {
    // Update student
    students[editIndex] = student;
    editIndex = -1;
    document.getElementById("submitBtn").innerText = "Add Student";
  }

  this.reset();
  displayStudents();
});

function displayStudents() {
  const tableBody = document.getElementById("studentTableBody");
  tableBody.innerHTML = "";

  students.forEach((student, index) => {
    const row = `
            <tr>
                <td>${student.name}</td>
                <td>${student.age}</td>
                <td>${student.grade}</td>
                <td>
                    <button class="action-btn edit-btn" onclick="editStudent(${index})">Edit</button>
                    <button class="action-btn delete-btn" onclick="deleteStudent(${index})">Delete</button>
                </td>
            </tr>
        `;
    tableBody.innerHTML += row;
  });
}

function editStudent(index) {
  const student = students[index];
  document.getElementById("name").value = student.name;
  document.getElementById("age").value = student.age;
  document.getElementById("grade").value = student.grade;

  editIndex = index;
  document.getElementById("submitBtn").innerText = "Update Student";
}

function deleteStudent(index) {
  if (confirm("Delete this student?")) {
    students.splice(index, 1);
    displayStudents();
  }
}
