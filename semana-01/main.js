const CareerManager = require('./CareerManager.js');
const fs = require('fs');
const path = 'notas.txt';
console.log('Inicio del script')
const texto = 'La nota fue modificada 2';

fs.readFile(path, 'utf-8', (err, data) => {
  if (err) {
    console.error(err);
    return;
  }
  console.log(data);

  fs.writeFile(path, texto, (err )=> {
    if(err){
      console.error(err);
      return;
    }
  })
});
console.log('Fin del script')
/*

const manager = new CareerManager();
manager.addSubject({id: 1, name: 'Programación', semester: 1, hours: 2});
manager.addSubject({id: 2, name: 'PWA', semester: 1, hours: 2});

const materias = manager.getSubjects();
console.table(materias);

const materia = manager.getSubjectsById(2);
console.log(materia);*/
