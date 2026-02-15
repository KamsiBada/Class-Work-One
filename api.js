const api = {
  students: [],
  
  getStudents() {
    return Promise.resolve(this.students);
  },

  addStudent(student) {
    student.id = this.students.length + 1;
    this.students.push(student);
    return Promise.resolve(student);
  },

  deleteStudent(id) {
    this.students = this.students.filter(s => s.id !== id);
    return Promise.resolve(true);
  }
};
