const fs = require('fs');

class CareerManager {
  subjects = [];
  /* { id: 1, name: 'Programación', semester: 1, hours: 2} */
  constructor() {
    this.subjects = [];
    this.path = './subjects.json';
    this.loadSubjects();
  }
  addSubject(subjects) {
    if (!subjects.id || !subjects.name || !subjects.semester || !subjects.hours) {
      console.log('Faltan parametros obligatorios');
      return;
    }
    this.subjects.push(subjects);
    this.saveSubjects();
  }
  saveSubjects() {
    const data = JSON.stringify(  this.subjects, null, 2 );
    fs.writeFileSync(this.path, data, 'utf-8');
  }
  loadSubjects() {
    // Validamos que exista el JSON
    if (!fs.existsSync(this.path)) {
      this.subjects = [];
      return;
    }
    const data = fs.readFileSync(this.path, 'utf-8');
    this.subjects = JSON.parse(data);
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