class CareerManager {
  subjects = [];
  /* { id: 1, name: 'Programación', semester: 1, hours: 2} */
  constructor() {
    this.subjects = [];
  }
  addSubject(subjects) {
    if (!subjects.id || !subjects.name || !subjects.semester || !subjects.hours) {
      console.log('Faltan parametros obligatorios');
      return;
    }
    this.subjects.push(subjects);
  }
  getSubjects() {
    return this.subjects;
  }

  getSubjectsById(id) {
    const subjects = this.subjects.find(s => s.id === id);
    if (!subjects) {
      console.error('Not Found');
      return {};
    }
    return subjects;
  }
}

module.exports = CareerManager;