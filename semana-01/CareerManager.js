class CareerManager {
  subject = [];
  /* { id: 1, name: 'Programación', semester: 1, hours: 2} */
  constructor() {
    this.subject = [];
  }
  addSubject(subject) {
    this.subject.push(subject);
  }
  getSubjects() {
    return this.subject;
  }
}
const careerManager = new CareerManager();
careerManager.addSubject({ id: 1, name: 'Programación', semester: 1, hours: 2});
careerManager.addSubject({ id: 2, name: 'PWA', semester: 1, hours: 2});

const materias = careerManager.getSubjects();
console.table(materias);