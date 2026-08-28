const nombre = 'Ricardo';
console.log('Hola ' + nombre);

const persona = {
  nombre: 'Ricardo',
  email: 'ricardo@example.com',
  edad: 29,
  mostrarEdad: function() {
    console.log('Mi edad es:' + this.edad);
  }
};
persona.edad = 30;

console.log(persona.nombre);
console.table(persona);
persona.mostrarEdad()