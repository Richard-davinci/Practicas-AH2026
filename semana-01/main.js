const CareerManager = require('./CareerManager.js');

const manager = new CareerManager();
manager.addSubject({ id: 1, name: 'Programación', semester: 1, hours: 2});
manager.addSubject({ id: 2, name: 'PWA', semester: 1, hours: 2});
manager.addSubject({ id: 3, name: 'POO', semesterw: 1, hours: 2})

const materias = manager.getSubjects();
console.table(materias);

const materia = manager.getSubjectsById(2);
console.log(materia);