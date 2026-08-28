const CareerManager = require('./CareerManager.js');
const fs = require('fs');
const path = 'notas.txt';
const data = fs.readFileSync(path, 'utf-8');

console.log(data.toString());

const texto = 'La nota fue modificada';
fs.writeFileSync(path, texto);
const manager = new CareerManager();
manager.addSubject({ id: 1, name: 'Programación', semester: 1, hours: 2});
manager.addSubject({ id: 2, name: 'PWA', semester: 1, hours: 2});

const materias = manager.getSubjects();
console.table(materias);

const materia = manager.getSubjectsById(2);
console.log(materia);