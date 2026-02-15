const studentList = document.getElementById('students');
const addBtn = document.getElementById('addBtn');

function displayStudents(students) {
  studentList.innerHTML = '';
  students.forEach(s => {
    const div = document.createElement('div');
    div.className = 'card';
    div.innerHTML = `
      <strong>${s.id}. ${s.name}</strong> - ${s.department}
      <button onclick="deleteStudent(${s.id})">Delete</button>
    `;
    studentList.appendChild(div);
  });
}

function loadStudents() {
  api.getStudents().then(displayStudents);
}

addBtn.addEventListener('click', () => {
  const name = document.getElementById('studentName').value;
  const dept = document.getElementById('studentDepartment').value;
  if (!name || !dept) return alert('Fill both fields');
  
  api.addStudent({ name, department: dept }).then(() => {
    loadStudents();
    document.getElementById('studentName').value = '';
    document.getElementById('studentDepartment').value = '';
  });
});

window.deleteStudent = function(id) {
  api.deleteStudent(id).then(() => loadStudents());
};

// Initial load
loadStudents();
