const registros = [
  { persona: "Manuel P.", categoria: "Prestamo", dia: 3, valor: 14 },
  { persona: "Juan C.", categoria: "Prestamo", dia: 5, valor: 22 },
  { persona: "Carlos R.", categoria: "Prestamo", dia: 1, valor: 8 },
  { persona: "Raúl G.", categoria: "Prestamo", dia: 7, valor: 30 },
  { persona: "Manuel P.", categoria: "Prestamo", dia: 2, valor: 12 },
  { persona: "María F.", categoria: "Prestamo", dia: 4, valor: 19 },
  { persona: "Camila S.", categoria: "Prestamo", dia: 6, valor: 3 },
  { persona: "Manuel P.", categoria: "Prestamo", dia: 1, valor: 25 },
  { persona: "Susana V.", categoria: "Prestamo", dia: 5, valor: 11 },
  { persona: "Pedro A.", categoria: "Prestamo", dia: 3, valor: 27 },
  { persona: "Juan C.", categoria: "Prestamo", dia: 2, valor: 6 },
  { persona: "Claudia D.", categoria: "Prestamo", dia: 7, valor: 15 },
  { persona: "Daniel H.", categoria: "Prestamo", dia: 4, valor: 9 },
  { persona: "Carlos R.", categoria: "Prestamo", dia: 6, valor: 20 },
  { persona: "Mónica B.", categoria: "Prestamo", dia: 1, valor: 4 },
  { persona: "Manuel P.", categoria: "Prestamo", dia: 5, valor: 28 },
  { persona: "Andrés G.", categoria: "Prestamo", dia: 3, valor: 17 },
  { persona: "Valentina R.", categoria: "Prestamo", dia: 2, valor: 10 },
  { persona: "Raúl G.", categoria: "Prestamo", dia: 6, valor: 23 },
  { persona: "Sebastián M.", categoria: "Prestamo", dia: 7, valor: 1 },
  { persona: "Sofía L.", categoria: "Prestamo", dia: 4, valor: 26 },
  { persona: "Diego N.", categoria: "Prestamo", dia: 1, valor: 13 },
  { persona: "Mateo Q.", categoria: "Prestamo", dia: 5, valor: 7 },
  { persona: "Isabella C.", categoria: "Prestamo", dia: 3, valor: 29 },
  { persona: "Lucas T.", categoria: "Prestamo", dia: 2, valor: 16 },
  { persona: "Mariana Z.", categoria: "Prestamo", dia: 6, valor: 21 },
  { persona: "Gabriel K.", categoria: "Prestamo", dia: 7, valor: 5 }
  // ... completen hasta tener mínimo 24 registros
];


const colaDeAtencion = [];


// Agregar una persona al final de la cola.
// Esta función sirve para poder agregar nuevas persona, sin tocar la lista de registro, en un sistema actual, este es el que se actualizaría
function llegar(persona) {

    colaDeAtencion.push(persona);

    return colaDeAtencion.length;

}

console.log(
  "Agregar al final de la cola:",
  llegar({ persona: "Sofía L.", categoria: "Prestamo", dia: 4, valor: 26 })
);
console.log(
  "Agregar al final de la cola:",
  llegar({ persona: "Diego N.", categoria: "Prestamo", dia: 1, valor: 13 })
);

console.log("Persona para agregar al final de la cola", colaDeAtencion) 
// Este console.log nos esta mostrando el registro completo ya que llama a la constante, el anterior solo los enumera. 

// Atender a la primera persona que llegó.
// Bsado en la función llegar, esta nos devolvería quien de los agregados, nos tocaría atender de primero. 
function atender() {

    if (colaDeAtencion.length === 0) {
        return null;
    }

    return colaDeAtencion.shift();

}

console.log("Persona al inicio o primera persona que llegó", atender())

// PILA DE HISTORIAL (LIFO).
//Aquí se almacenará (sumará al registro)
const historial = [];


// Agregar un registro y guardarlo en el historial.
function agregarRegistro(datos, registro) {

    datos.push(registro);

    historial.push(registro);

    return registro;

}
console.log("Se agrega esta persona al registro: ",  agregarRegistro(registros, {
    persona: "Elena R.",
    categoria: "venta",
    dia: 7,
    valor: 18,
  }));

console.log("Se agrega esta persona al registro: ",  agregarRegistro(registros, {
    persona: "Agusto R.",
    categoria: "venta",
    dia: 1,
    valor: 36,
 }));
console.log("Se agrega esta persona al registro: ", agregarRegistro(registros, {
    persona: "Stephanie D.",
    categoria: "venta",
    dia: 3,
    valor: 40,
  }));

// console.log("Se agrega esta persona al registro: ", agregarRegistro(registros, {
 //   persona: "Stephanie D.",
 //   categoria: "venta",
 //   dia: 3,
 //   valor: 40,}
//    {persona: "Stephanie D2.",
//    categoria: "venta",
//    dia: 5,
//    valor: 60,}
//    {persona: "Carlos Z.",
//    categoria: "venta",
//    dia: 5,
//    valor:23,}
// ));  --- Con este se hizo la prubea para comprobar que se debe de agregar uno por console.log





// Deshacer el último registro agregado.
function deshacer(datos) {

    if (historial.length === 0) {
        return null;
    }

    const ultimoRegistro = historial.pop();

    const indice = datos.lastIndexOf(ultimoRegistro);

    if (indice !== -1) {
        datos.splice(indice, 1);
    }

    return ultimoRegistro;

}
//Se borrrá la ultima perosna agregada, de la intervención anterior
console.log("Borramos al ultimo: ", deshacer(registros));