let students = JSON.parse(localStorage.getItem("students")) || [];

const studentForm = document.getElementById("studentForm");
const studentTableBody = document.getElementById("studentTableBody");
const searchInput = document.getElementById("searchInput");
const emptyMessage = document.getElementById("emptyMessage");

function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}

function displayStudents(studentList = students) {

    studentTableBody.innerHTML = "";

    if (studentList.length === 0) {
        emptyMessage.style.display = "block";
        return;
    }

    emptyMessage.style.display = "none";

    studentList.forEach((student, index) => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.course}</td>
            <td>${student.marks}</td>

            <td>
                <button
                    class="edit-btn"
                    onclick="editStudent(${index})">
                    Edit
                </button>

                <button
                    class="delete-btn"
                    onclick="deleteStudent(${index})">
                    Delete
                </button>
            </td>
        `;

        studentTableBody.appendChild(row);
    });
}

studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const id = document.getElementById("studentId").value;
    const name = document.getElementById("studentName").value;
    const course = document.getElementById("course").value;
    const marks = document.getElementById("marks").value;

    const existingStudent = students.find(
        student => student.id === id
    );

    if (existingStudent) {
        alert("Student ID already exists!");
        return;
    }

    students.push({
        id: id,
        name: name,
        course: course,
        marks: marks
    });

    saveStudents();

    displayStudents();

    studentForm.reset();

    alert("Student added successfully!");
});

function deleteStudent(index) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this student?"
    );

    if (confirmDelete) {

        students.splice(index, 1);

        saveStudents();

        displayStudents();
    }
}

function editStudent(index) {

    const student = students[index];

    const newName = prompt(
        "Enter student name:",
        student.name
    );

    if (newName === null) {
        return;
    }

    const newCourse = prompt(
        "Enter course:",
        student.course
    );

    if (newCourse === null) {
        return;
    }

    const newMarks = prompt(
        "Enter marks:",
        student.marks
    );

    if (newMarks === null) {
        return;
    }

    students[index].name = newName;
    students[index].course = newCourse;
    students[index].marks = newMarks;

    saveStudents();

    displayStudents();

    alert("Student updated successfully!");
}

searchInput.addEventListener("input", function() {

    const searchText = searchInput.value.toLowerCase();

    const filteredStudents = students.filter(student =>
        student.name.toLowerCase().includes(searchText)
    );

    displayStudents(filteredStudents);
});

displayStudents();