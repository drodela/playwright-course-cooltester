// const = valor que NO cambia. Lo recomendado por defecto.
const suiteName: string = "Smoke Test Suite";
const totalTests: number = 5;
 
console.log(`Starting: ${suiteName}`);
console.log(`Total tests to run: ${totalTests}`);
 
// let para valores que SÍ cambian durante la prueba.
let testsExecuted: number = 0;
testsExecuted = testsExecuted + 2;
console.log(`Tests ejecutados: ${testsExecuted}`);