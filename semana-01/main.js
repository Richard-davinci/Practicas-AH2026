const fs = require('fs');
const os = require('os');

console.log('Plataforma ' + os.platform());
console.log('Sistema ' + os.arch());
console.log('CPU ' + os.cpus()[0].model);
console.log('CPU ' + os.cpus().length);
console.table(os.cpus())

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
const CareerManager = require('./CareerManager.js');

const manager = new CareerManager();
manager.addSubject({id: 1, name: 'Programación', semester: 1, hours: 2});
manager.addSubject({id: 2, name: 'PWA', semester: 1, hours: 2});

const materias = manager.getSubjects();
console.table(materias);

const materia = manager.getSubjectsById(2);
console.log(materia);*/
